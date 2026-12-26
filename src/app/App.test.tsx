import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { App } from "./App";

test("App render được", () => {
  expect(renderToString(<App />)).toContain("Little Wonder World");
});
