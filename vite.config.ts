import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { pwa } from "./scripts/pwa.js";

export default defineConfig({
  base: "./", // chạy được ở thư mục con của static hosting
  plugins: [react(), pwa()],
  test: { include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.js"] },
});
