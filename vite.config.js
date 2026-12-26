import { defineConfig } from "vite";
import { configDefaults } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: { outDir: "build" },
  server: { port: 3000 },
  test: {
    environment: "jsdom",
    exclude: [...configDefaults.exclude, ".claude/worktrees/**"],
  },
});
