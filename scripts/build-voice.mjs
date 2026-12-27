// Tạo giọng đọc đóng gói sẵn từ mọi câu trong content (DEC-019). Chỉ chạy lúc phát triển; app không tự tạo giọng.
//   npm run build:voice             -> chỉ tạo câu mới hoặc đã đổi chữ, xóa file không còn dùng
//   npm run build:voice -- --all    -> tạo lại hết, ví dụ khi đổi giọng, tốc độ hoặc cách phát âm
// Chuẩn bị một lần (docs/12 §5): build/voice/env có piper-tts, build/voice/voice.onnx(.json), và ffmpeg trong PATH.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import { voiceFile } from "./voice-file.js";

const out = path.resolve("public/audio/vi");
const python = path.resolve("build/voice/env", process.platform === "win32" ? "Scripts/python.exe" : "bin/python");
if (!existsSync(python)) throw new Error("Chưa có build/voice/env, xem docs/12 §5");

const vite = await createServer({ logLevel: "error", server: { middlewareMode: true, ws: false }, appType: "custom" });
const { spokenLines } = await vite.ssrLoadModule("/src/content/index.ts");
await vite.close();

const manifest = {};
const lines = {};
for (const [id, text] of Object.entries(spokenLines)) {
  manifest[id] = voiceFile(text);
  lines[manifest[id]] = text; // câu giống nhau dùng chung một file
}
mkdirSync(out, { recursive: true });
for (const file of readdirSync(out)) if (!(file in lines)) rmSync(path.join(out, file));
const todo = Object.fromEntries(Object.entries(lines).filter(([file]) => process.argv.includes("--all") || !existsSync(path.join(out, file))));
execFileSync(python, ["-X", "utf8", "scripts/voice.py", out], { input: JSON.stringify(todo), stdio: ["pipe", "inherit", "inherit"] });
writeFileSync("src/assets/voice.json", JSON.stringify(manifest, null, 1) + "\n");
console.log(`${Object.keys(manifest).length} câu, ${Object.keys(lines).length} file, vừa tạo ${Object.keys(todo).length}`);
