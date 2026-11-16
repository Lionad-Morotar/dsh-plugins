/**
 * The automatic restart behind a terminal whose process died with the host.
 *
 * DSH keeps the terminal association under the panel's content id, but the
 * processes themselves do not survive a restart: the first view the dock opens
 * after a restart reports `missingTerminal`. Showing that as an error asks the
 * reader to press a button that the dock can press itself, once, without losing
 * anything — nothing is running to lose.
 *
 * What these cases protect is the "once": a host that cannot rebuild the process
 * must not be hammered in a loop, and a second restart later in the same page
 * must still recover.
 */
import { describe, expect, it } from "vitest";

import { createTerminalRecovery } from "../src/client/recovery.ts";

describe("terminal auto recovery", () => {
  it("restarts a process the host no longer has", () => {
    const recovery = createTerminalRecovery();
    expect(recovery.observe({ phase: "failed", issue: "missingTerminal" })).toBe(true);
  });

  it("asks once, then waits for the outcome instead of retrying forever", () => {
    const recovery = createTerminalRecovery();
    expect(recovery.observe({ phase: "failed", issue: "missingTerminal" })).toBe(true);
    expect(recovery.observe({ phase: "failed", issue: "missingTerminal" })).toBe(false);
    expect(recovery.observe({ phase: "failed", issue: "missingTerminal" })).toBe(false);
  });

  it("re-arms once the panel is healthy again", () => {
    const recovery = createTerminalRecovery();
    expect(recovery.observe({ phase: "failed", issue: "missingTerminal" })).toBe(true);
    expect(recovery.observe({ phase: "connected" })).toBe(false);
    expect(recovery.observe({ phase: "failed", issue: "missingTerminal" })).toBe(true);
  });

  it("leaves the errors a reader has to decide about alone", () => {
    const recovery = createTerminalRecovery();
    expect(recovery.observe({ phase: "connected", issue: "terminalLimit" })).toBe(false);
    expect(recovery.observe({ phase: "connected", issue: "inputFull" })).toBe(false);
    expect(recovery.observe({ phase: "connected" })).toBe(false);
  });

  it("restarts a view that failed while resuming the saved process", () => {
    const recovery = createTerminalRecovery();
    expect(recovery.observe({ phase: "failed", issue: undefined })).toBe(true);
  });

  it("restarts a process the host reports as failed rather than exited", () => {
    const recovery = createTerminalRecovery();
    expect(recovery.observe({ phase: "connected", info: { cols: 80, rows: 24, state: "failed" } })).toBe(true);
    expect(recovery.observe({ phase: "connected", info: { cols: 80, rows: 24, state: "exited", exitCode: 0 } })).toBe(false);
  });
});
