import { expect, test } from "vitest";
import { createSession, sessionSupport } from "./session";

test("mức hỗ trợ của phiên: lỡ một trong bốn lượt thì bỏ qua, cần làm mẫu thì không", () => {
  expect(sessionSupport(["some", "none", "none", "none"])).toBe("none");
  expect(sessionSupport(["some", "some", "none", "none", "none"])).toBe("some");
  expect(sessionSupport(["some", "none", "none"])).toBe("some");
  expect(sessionSupport(["much", "none", "none", "none"])).toBe("much");
});

test("phiên chỉ báo kết quả một lần", () => {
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
