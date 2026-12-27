import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";
import boundaries from "./scripts/boundaries.js";

export default defineConfig([
  globalIgnores(["dist", "build", "coverage"]),
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["**/*.test.{ts,tsx}"], // test được phép đối chiếu nhiều module
    plugins: { boundaries },
    rules: { "boundaries/imports": "error" },
  },
]);
