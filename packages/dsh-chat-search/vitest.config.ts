import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // This slice ships no browser code, and the manifest case only reads files
    // off disk, so nothing here needs a DOM.
    environment: "node",
    include: ["test/**/*.test.ts"],
  },
});
