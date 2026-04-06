import { defineConfig } from "eslint/config";

export default defineConfig({
  root: true,
  extends: ["../../eslint.config.mjs"], // herda regras da raiz
  ignorePatterns: ["dist", "node_modules"],
});