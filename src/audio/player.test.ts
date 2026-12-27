import { afterEach, beforeEach, expect, test, vi } from "vitest";
import type { SfxId } from "../contracts";
import { createAudioPlayer } from "./player";

function setup() {
  const playing = new Set<string>();
  const log: string[] = [];
  let finish = () => {};
  let music = -1;
  const player = createAudioPlayer(
    {
      unlock: () => {},
      playVoice(path, volume, onDone) {
        playing.add(path);
        log.push(`${path}@${volume}`);
        finish = () => {
          playing.delete(path);
          onDone();
        };
        return () => playing.delete(path);
      },
      playSfx: (id: SfxId, volume) => log.push(`${id}@${volume}`),
      setMusicVolume: (volume) => (music = volume),
      setSuspended: () => {},
    },
    (lineId) => (lineId.startsWith("missing") ? null : lineId),
  );
  player.setVolume({ voice: 0.8, music: 0.5, sfx: 0.6 });
  return { player, playing, log, finish: () => finish(), music: () => music };
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

test("câu mới dừng câu cũ, không bao giờ có hai giọng", () => {
  const { player, playing } = setup();
  player.speak("a");
  player.speak("b");
  expect([...playing]).toEqual(["b"]);
  expect(player.getCaption()).toEqual(["b"]);
});

test("đọc nhiều câu lần lượt, nhạc nhỏ lại rồi trở về, phụ đề tự ẩn", () => {
  const { player, playing, finish, music } = setup();
  player.speak("a", "missing", "b");
  expect(music()).toBeCloseTo(0.15);
  finish();
  expect([...playing]).toEqual(["b"]);
  finish();
  expect(playing.size).toBe(0);
  expect(music()).toBe(0.5);
  expect(player.getCaption()).toEqual(["a", "missing", "b"]);
  vi.advanceTimersByTime(1500);
  expect(player.getCaption()).toBeNull();
});

test("thiếu file giọng thì vẫn có phụ đề; nghe lại đọc câu gần nhất", () => {
  const { player, log } = setup();
  const seen: unknown[] = [];
  player.replay();
  player.subscribe(() => seen.push(player.getCaption()));
  player.speak("missing");
  vi.advanceTimersByTime(4000);
  player.replay();
  expect(seen).toEqual([["missing"], null, ["missing"]]);
  expect(log).toEqual([]);
});

test("ba âm lượng độc lập, SFX tắt thì không phát", () => {
  const { player, log } = setup();
  player.playSfx("pop");
  player.speak("a");
  player.setVolume({ voice: 0.8, music: 0.5, sfx: 0 });
  player.playSfx("pop");
  expect(log).toEqual(["pop@0.6", "a@0.8"]);
});

test("speak báo xong khi thật sự yên lặng: chờ đủ mọi câu, kể cả câu chen vào; bị dừng cũng báo", async () => {
  const { player, finish } = setup();
  const done = vi.fn();
  void player.speak("a", "b").then(done);
  finish();
  await vi.advanceTimersByTimeAsync(10_000);
  expect(done).not.toHaveBeenCalled(); // còn câu b
  player.replay();
  await vi.advanceTimersByTimeAsync(0);
  expect(done).not.toHaveBeenCalled(); // bé bấm nghe lại
  finish();
  finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(done).toHaveBeenCalledTimes(1);

  void player.speak("a").then(done);
  player.stopVoice();
  await vi.advanceTimersByTimeAsync(0);
  expect(done).toHaveBeenCalledTimes(2);

  void player.speak("missing").then(done);
  await vi.advanceTimersByTimeAsync(1300);
  expect(done).toHaveBeenCalledTimes(3);
  expect(player.getCaption()).toEqual(["missing"]);
});

test("xuống nền thì dừng hết và im lặng cho tới khi quay lại; nghe lại vẫn được", () => {
  const { player, playing, log } = setup();
  player.speak("a");
  player.suspend();
  player.speak("b");
  player.playSfx("tap");
  expect(playing.size).toBe(0);
  expect(player.getCaption()).toBeNull();
  player.resume();
  expect(playing.size).toBe(0);
  player.replay();
  expect(log).toEqual(["a@0.8", "b@0.8"]);
});
