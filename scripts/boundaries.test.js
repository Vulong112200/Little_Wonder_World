import { ESLint } from "eslint";
import { expect, test } from "vitest";

// Chạy qua eslint.config.js thật, trên file ảo.
const eslint = new ESLint();
async function violations(file, code) {
  const [result] = await eslint.lintText(code, { filePath: `src/${file}` });
  expect(result.messages.filter((m) => m.fatal)).toEqual([]);
  return result.messages.filter((m) => m.ruleId === "boundaries/imports").length;
}

test.each([
  ["main.tsx", `import "./app/App";`],
  ["app/App.tsx", `import "react"; import "../ui"; import "../minigames/runtime"; import "./navigation";`],
  ["adventure/view/SceneView.tsx", `import "react"; import "../domain/world"; import "../../content"; import "../../ui";`],
  ["adventure/index.ts", `export * from "./domain/world";`],
  ["adventure/domain/world.ts", `import "./movement"; import type {} from "../../contracts";`],
  ["minigames/runtime/registry.ts", `export const load = () => import("../games/count-carrots");`],
  ["minigames/games/count-carrots/index.ts", `import "./rules"; import "../../../ui/index.ts"; import "../../../content";`],
  ["library/Library.tsx", `import "../minigames/runtime";`],
  ["minigames/games/count-carrots/rules.test.ts", `import "../../../adventure";`],
])("cho phép: %s %s", async (file, code) => {
  expect(await violations(file, code)).toBe(0);
});

test.each([
  ...["adventure", "progress", "rewards", "persistence", "app", "minigames/runtime"].map((m) => [
    "minigames/games/count-carrots/Game.tsx", `import "../../../${m}";`]),
  ["minigames/games/count-carrots/Game.tsx", `import "../find-objects";`],
  ["minigames/games/count-carrots/Game.tsx", `import type { A } from "../../../adventure";`],
  ["minigames/games/count-carrots/Game.tsx", `export * from "../../../progress";`],
  ["minigames/games/count-carrots/Game.tsx", `export { a } from "../../../progress";`],
  ["minigames/games/count-carrots/Game.tsx", `void import("../../../persistence");`],
  ["minigames/games/count-carrots/Game.tsx", `export type A = import("../../../rewards").A;`],
  ["minigames/games/count-carrots/Game.tsx", "void import(`../../../${name}`);"],
  ["minigames/games/count-carrots/Game.tsx", `import "/src/adventure";`],
  ["adventure/domain/world.ts", `import "react";`],
  ["adventure/domain/world.ts", `import "../view/SceneView";`],
  ["adventure/domain/world.ts", `import "../../ui";`],
  ["adventure/view/SceneView.tsx", `import "../../minigames/runtime";`],
  ["adventure/view/SceneView.tsx", `import "../../persistence";`],
  ["library/Library.tsx", `import "../minigames/games/count-carrots";`],
  ["content/index.ts", `import "../ui";`],
  ["ui/Card.tsx", `import "../app/App";`],
  ["app/App.tsx", `import "../audio/player";`],
  ["app/App.tsx", `import "../adventure/view/SceneView";`],
  ["helpers/x.ts", `import "react";`],
])("chặn: %s %s", async (file, code) => {
  expect(await violations(file, code)).toBe(1);
});
