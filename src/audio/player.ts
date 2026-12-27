import type { AudioPort, SfxId, Volume } from "../contracts";

/** Phần chạm vào trình duyệt; test thay bằng bản giả. */
export interface AudioBackend {
  /** Gọi trong xử lý cú chạm đầu tiên. */
  unlock(): void;
  /** Trả về hàm dừng. `onDone` được gọi khi đọc xong hoặc lỗi, không gọi khi bị dừng. */
  playVoice(path: string, volume: number, onDone: () => void): () => void;
  playSfx(id: SfxId, volume: number): void;
  setMusicVolume(volume: number): void;
  setSuspended(suspended: boolean): void;
}

export interface AudioPlayer extends AudioPort {
  unlock(): void;
  replay(): void;
  setVolume(volume: Volume): void;
  /** Dừng tất cả khi app xuống nền; resume chỉ bật lại nhạc, không đọc tiếp câu dở. */
  suspend(): void;
  resume(): void;
  /** Phụ đề đang hiện: các lineId của lần speak gần nhất, null khi đã ẩn. */
  getCaption(): readonly string[] | null;
  subscribe(listener: () => void): () => void;
}

const DUCKING = 0.3;
const CAPTION_AFTER_VOICE_MS = 1500;
const CAPTION_PER_LINE_MS = 4000; // khi không có file giọng
const READ_PER_LINE_MS = 1300; // không có giọng: coi như đọc xong sau chừng này, phụ đề vẫn ở lại

export function createAudioPlayer(backend: AudioBackend, voicePath: (lineId: string) => string | null): AudioPlayer {
  let volume: Volume = { voice: 1, music: 0, sfx: 1 };
  let last: string[] = [];
  let caption: readonly string[] | null = null;
  let stopCurrent: (() => void) | null = null;
  let captionTimer: ReturnType<typeof setTimeout> | undefined;
  let readTimer: ReturnType<typeof setTimeout> | undefined;
  let waiting: (() => void)[] = [];
  let suspended = false;
  const listeners = new Set<() => void>();

  const applyMusic = () => backend.setMusicVolume(volume.music * (stopCurrent ? DUCKING : 1));
  const setCaption = (next: readonly string[] | null) => {
    clearTimeout(captionTimer);
    caption = next;
    listeners.forEach((listener) => listener());
  };
  const quiet = () => {
    const done = waiting;
    waiting = [];
    done.forEach((resolve) => resolve());
  };
  const halt = () => {
    clearTimeout(readTimer);
    stopCurrent?.();
    stopCurrent = null;
  };

  function playNext(paths: string[]) {
    const [path, ...rest] = paths;
    if (path === undefined) {
      stopCurrent = null;
      captionTimer = setTimeout(() => setCaption(null), CAPTION_AFTER_VOICE_MS);
      quiet();
    } else {
      stopCurrent = backend.playVoice(path, volume.voice, () => playNext(rest));
    }
    applyMusic();
  }

  function speak(...lineIds: string[]): Promise<void> {
    last = lineIds;
    if (suspended) return Promise.resolve();
    const done = new Promise<void>((resolve) => waiting.push(resolve));
    halt();
    setCaption(lineIds);
    const paths = lineIds.map(voicePath).filter((path) => path !== null);
    if (paths.length > 0) playNext(paths);
    else {
      captionTimer = setTimeout(() => setCaption(null), CAPTION_PER_LINE_MS * lineIds.length);
      readTimer = setTimeout(quiet, READ_PER_LINE_MS * lineIds.length);
    }
    return done;
  }

  function stopVoice() {
    halt();
    applyMusic();
    setCaption(null);
    quiet();
  }

  return {
    speak,
    stopVoice,
    replay: () => {
      if (last.length > 0) void speak(...last);
    },
    playSfx: (id) => {
      if (!suspended && volume.sfx > 0) backend.playSfx(id, volume.sfx);
    },
    unlock: () => backend.unlock(),
    setVolume(next) {
      volume = next; // câu đang đọc giữ âm lượng cũ, câu sau dùng mức mới
      applyMusic();
    },
    suspend() {
      suspended = true;
      stopVoice();
      backend.setSuspended(true);
    },
    resume() {
      suspended = false;
      backend.setSuspended(false);
    },
    getCaption: () => caption,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
