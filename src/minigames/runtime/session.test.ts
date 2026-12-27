import { expect, test } from "vitest";
import { createSession } from "./session";

test("kết quả giữ mức hỗ trợ cao nhất và chỉ báo một lần", () => {
  const session = createSession("s1", "count-carrots", "easy");
  session.roundComplete({ support: "some" });
  session.roundComplete({ support: "none" });
  expect(session.finish()).toEqual({
    sessionId: "s1", gameId: "count-carrots", level: "easy", outcome: "completed", roundsCompleted: 2, support: "some",
  });
  expect(session.finish()).toBeNull();
  expect(session.exit()).toBeNull();
});

test("thoát giữa chừng", () => {
  const session = createSession("s2", "g", "intro");
  session.roundComplete({ support: "much" });
  expect(session.exit()).toMatchObject({ outcome: "exited", roundsCompleted: 1, support: "much" });
});
