import { existsSync, readdirSync, statSync } from "node:fs";
import { expect, test } from "vitest";
import { voiceManifest } from "../src/assets";
import { spokenLines } from "../src/content";
import { voiceFile } from "./voice-file.js";

test("mọi câu có file giọng đúng với chữ hiện tại (lệch thì chạy npm run build:voice)", () => {
  const expected = Object.fromEntries(Object.entries(spokenLines).map(([id, text]) => [id, `audio/vi/${voiceFile(text)}`]));
  expect(Object.fromEntries(Object.entries(voiceManifest).map(([id, { path }]) => [id, path]))).toEqual(expected);
  const files = new Set(Object.values(expected));
  files.forEach((file) => expect(existsSync(`public/${file}`) && statSync(`public/${file}`).size > 1000, file).toBe(true));
  expect(readdirSync("public/audio/vi").length).toBe(files.size); // không giữ file thừa
});
