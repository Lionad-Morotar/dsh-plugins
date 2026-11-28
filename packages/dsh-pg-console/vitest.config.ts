import { configDefaults, defineConfig } from "vitest/config";

/**
 * Vitest does not run the package's esbuild plugin, so a `.scss` import would be
 * handed to Vite's CSS pipeline — which needs a DOM and a stylesheet injector the
 * node-environment suites do not have. The suite only ever needs the import to
 * resolve; the compiled text is asserted on the built bundle instead.
 */
const scssStub = {
  name: "scss-text-stub",
  enforce: "pre" as const,
  load(id: string) {
    if (id.split("?")[0]?.endsWith(".scss") === true) return 'export default "";';
    return null;
  },
};

export default defineConfig({
  plugins: [scssStub],
  test: {
    environment: "node",
    include: ["test/**/*.test.ts", "test/**/*.test.tsx"],
    // The sandbox suite needs a Docker container and lives behind its own opt-in
    // config; a plain `pnpm test` must not require Docker.
    exclude: [...configDefaults.exclude, "test/sandbox/**"],
    // The view suite drives jsdom and a probe with fake timers. It passes in a
    // couple of seconds alone, but the same suite also runs as one project of a
    // full monorepo run, where the event loop is shared; 15s keeps a loaded
    // machine from turning scheduling noise into a red board.
    testTimeout: 15_000,
  },
});
