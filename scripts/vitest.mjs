// VSCode mở dự án bằng "d:\", Vite lại dùng "D:\"; Node coi là hai bản vitest khác nhau và test lỗi
// "failed to find the current suite". Chuẩn hóa đường dẫn trước khi nạp vitest.
import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

const root = realpathSync.native(".");
process.chdir(root);
await import(pathToFileURL(`${root}/node_modules/vitest/vitest.mjs`).href);
