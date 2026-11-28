import { defineConfig } from "vitest/config";

/**
 * The opt-in sandbox suite.
 *
 * These tests need a live PostgreSQL container because they create materialized
 * views, procedures and triggers; the runner (`scripts/sandbox.mjs`) starts it
 * and passes the DSN in `PG_CONSOLE_SANDBOX_URL`. The file is separate from the
 * default config because a plain `pnpm test` must not require Docker.
 */
export default defineConfig({
  test: {
    environment: "node",
    include: ["test/sandbox/**/*.test.ts"],
    // Container startup and the first catalog queries are slower than the unit
    // suite; the runner already waited for readiness, so this only covers test
    // execution.
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
