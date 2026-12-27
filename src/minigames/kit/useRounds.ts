import { useEffect, useEffectEvent, useState } from "react";
import type { MiniGameProps } from "../../contracts";
import { helpFor, supportFor } from "./support";

const NEXT_ROUND_MS = 2600;
const IDLE_MS = 15_000;

/** Chạy `callback` sau `ms`; null là không hẹn. Đổi `key` thì đếm lại. */
export function useDelay(callback: () => void, ms: number | null, key: unknown = null) {
  const run = useEffectEvent(callback);
  useEffect(() => {
    if (ms === null) return;
    const timer = setTimeout(() => run(), ms);
    return () => clearTimeout(timer);
  }, [ms, key]);
}

/**
 * Nhịp chung của mọi trò: đọc đề đầu mỗi lượt, đếm số lần chưa đúng, tự sang lượt sau, và nhắc khi bé dừng lâu.
 * `prompts[i]` là các câu đọc ở lượt i; số lượt bằng số phần tử.
 */
export function useRounds({ audio, paused, onRoundComplete, onFinish }: MiniGameProps, prompts: string[][]) {
  const [round, setRound] = useState(0);
  const [misses, setMisses] = useState(0);
  const [done, setDone] = useState(false);
  const [idle, setIdle] = useState(0);
  const [actions, setActions] = useState(0);
  const help = done ? "none" : helpFor(Math.max(misses, idle));

  const ask = useEffectEvent(() => audio.speak(...prompts[round]!));
  useEffect(() => ask(), [round]);

  useDelay(() => {
    if (round + 1 >= prompts.length) return onFinish();
    setRound(round + 1);
    setMisses(0);
    setIdle(0);
    setDone(false);
  }, done && !paused ? NEXT_ROUND_MS : null);

  // Dừng lâu: đọc lại đề, lần sau thì làm nổi bật, rồi thôi. Không tự chọn thay bé.
  useDelay(() => {
    setIdle(idle + 1);
    audio.speak(...prompts[round]!);
  }, !done && !paused && idle < 2 ? IDLE_MS : null, `${round}/${actions}/${idle}`);

  return {
    round, help, done,
    /** Gọi ở mỗi cú chạm có nghĩa, để không nhắc khi bé đang làm. */
    act: () => setActions((n) => n + 1),
    /** Chưa đúng: nói nhẹ nhàng, tăng mức gợi ý. */
    miss(...lineIds: string[]) {
      if (done) return;
      setActions((n) => n + 1);
      setMisses((n) => n + 1);
      audio.playSfx("soft");
      audio.speak(...lineIds);
    },
    complete(...lineIds: string[]) {
      if (done) return;
      setDone(true);
      audio.playSfx("success");
      audio.speak(...lineIds);
      onRoundComplete({ support: supportFor(misses, helpFor(idle)) });
    },
  };
}
