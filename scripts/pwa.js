import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const CSP = [
  "default-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

/**
 * Chèn CSP và tạo sw.js precache mọi file trong bản build. Dev server không dùng cả hai.
 * @returns {import("vite").Plugin}
 */
export function pwa() {
  let outDir = "dist";
  return {
    name: "little-wonder-pwa",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: () => [
      { tag: "meta", attrs: { "http-equiv": "Content-Security-Policy", content: CSP }, injectTo: "head-prepend" },
    ],
    closeBundle() {
      const files = readdirSync(outDir, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name !== "sw.js")
        .map((entry) => path.relative(outDir, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))
        .sort();
      const hash = createHash("sha256");
      for (const file of files) hash.update(file).update(readFileSync(path.join(outDir, file)));
      const template = readFileSync(new URL("./sw.js", import.meta.url), "utf8");
      hash.update(template);
      const worker = template
        .replace("self.__FILES__", JSON.stringify(files))
        .replace("self.__VERSION__", JSON.stringify(hash.digest("hex").slice(0, 12)));
      writeFileSync(path.join(outDir, "sw.js"), worker);
    },
  };
}
