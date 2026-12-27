/** Nhắc nghỉ sau khi bé làm xong việc đang làm; không cắt ngang (docs/04 §9). Đồng hồ chạy theo thời gian app được mở. */
export function createBreakReminder(now: () => number) {
  let since = now();
  let hiddenAt: number | null = null;
  return {
    restart: () => (since = now()),
    hide: () => (hiddenAt = now()),
    show() {
      if (hiddenAt !== null) since += now() - hiddenAt;
      hiddenAt = null;
    },
    isDue: (minutes: number | null) => minutes !== null && now() - since >= minutes * 60_000,
  };
}
