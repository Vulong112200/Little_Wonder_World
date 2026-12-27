import type { SfxId } from "../contracts";

// SFX và nhạc nền được tổng hợp tại chỗ: không cần file, không vướng license. P6-05 có thể thay bằng file thu.

/** [tần số đầu, tần số cuối, bắt đầu (giây), dài (giây)] */
type Tone = [from: number, to: number, at: number, length: number];

const SFX: Record<SfxId, Tone[]> = {
  tap: [[520, 620, 0, 0.08]],
  pop: [[320, 760, 0, 0.12]],
  success: [[523, 523, 0, 0.16], [659, 659, 0.12, 0.16], [784, 784, 0.24, 0.3]],
  sparkle: [[1047, 1047, 0, 0.12], [1319, 1319, 0.08, 0.12], [1568, 1568, 0.16, 0.25]],
  soft: [[392, 349, 0, 0.25]],
  water: [[700, 300, 0, 0.12], [500, 900, 0.1, 0.1], [800, 400, 0.2, 0.15]],
  door: [[220, 300, 0, 0.18], [392, 440, 0.18, 0.2]],
  bell: [[880, 880, 0, 0.4], [698, 698, 0.25, 0.5]],
  paper: [[900, 1200, 0, 0.06], [1100, 800, 0.08, 0.08]],
  leaf: [[500, 420, 0, 0.07], [560, 460, 0.09, 0.07], [520, 640, 0.18, 0.1]],
};

function playTones(context: AudioContext, output: AudioNode, tones: Tone[], level: number, attack = 0.015) {
  for (const [from, to, at, length] of tones) {
    const start = context.currentTime + at;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.linearRampToValueAtTime(to, start + length);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    oscillator.connect(gain).connect(output);
    oscillator.start(start);
    oscillator.stop(start + length);
  }
}

export const playSynthSfx = (context: AudioContext, id: SfxId, volume: number) =>
  playTones(context, context.destination, SFX[id], volume * 0.4);

// Ngũ cung chậm, mỗi đoạn khoảng 9 giây rồi nghỉ 9 giây (docs/12 §5: có khoảng nghỉ).
const PHRASES = [
  [523, 659, 784, 659, 587, 523],
  [440, 523, 587, 784, 659, 587],
  [392, 523, 659, 587, 523, 440],
];
const NOTE_S = 1.5;
const PHRASE_GAP_MS = 18_000;

/** Bật nhạc nền, trả về nút âm lượng. */
export function startMusic(context: AudioContext): GainNode {
  const gain = context.createGain();
  gain.gain.value = 0;
  gain.connect(context.destination);
  let index = 0;
  const play = () => {
    if (context.state !== "running" || gain.gain.value === 0) return;
    const notes = PHRASES[index++ % PHRASES.length]!;
    playTones(context, gain, notes.map((f, i): Tone => [f / 2, f / 2, i * NOTE_S, NOTE_S * 1.6]), 0.3, 0.25);
  };
  setTimeout(play, 1500);
  setInterval(play, PHRASE_GAP_MS);
  return gain;
}
