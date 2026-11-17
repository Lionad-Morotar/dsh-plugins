import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    // The wiring and data-layer contracts are plain TS; the view test opts into
    // jsdom per file, so no second window is installed for the whole suite.
    include: ["test/**/*.test.ts", "test/**/*.test.tsx"],
  },
});