/**
 * `createInputSourceSwitch` against a fake executor.
 *
 * The real executor would run `im-select` and change this machine's input
 * source; every case here injects a stub, so no test can ever reach the
 * system-wide input method.
 */
import { describe, expect, it, vi } from "vitest";

import {
  createInputSourceSwitch,
  IME_SWITCH_TIMEOUT_MS,
  LATIN_SOURCE,
  type ImeExecutor,
} from "../src/host/ime-switch.ts";

describe("createInputSourceSwitch", () => {
  it("does not call the executor off macOS", async () => {
    const exec = vi.fn(async (_command: string, _args: readonly string[]) => true);
    const result = await createInputSourceSwitch(exec, "linux").switch();
    expect(result).toBe(false);
    expect(exec).not.toHaveBeenCalled();
  });

  it("resolves true and selects the latin source when the switch succeeds", async () => {
    const exec = vi.fn(async (_command: string, _args: readonly string[]) => true);
    const result = await createInputSourceSwitch(exec, "darwin").switch();
    expect(result).toBe(true);
    expect(exec).toHaveBeenCalledWith("im-select", [LATIN_SOURCE]);
  });

  it("resolves false when the process fails or the executor throws", async () => {
    const failing = createInputSourceSwitch(async () => false, "darwin");
    await expect(failing.switch()).resolves.toBe(false);
    const throwing = createInputSourceSwitch(
      async () => {
        throw new Error("spawn im-select ENOENT");
      },
      "darwin",
    );
    await expect(throwing.switch()).resolves.toBe(false);
  });

  it("reuses one in-flight attempt for concurrent switches", async () => {
    let release: ((value: boolean) => void) | undefined;
    const exec = vi.fn(
      async (_command: string, _args: readonly string[]) =>
        new Promise<boolean>(resolve => {
          release = resolve;
        }),
    );
    const sw = createInputSourceSwitch(exec, "darwin");
    const first = sw.switch();
    const second = sw.switch();
    expect(exec).toHaveBeenCalledTimes(1);
    release?.(true);
    await expect(first).resolves.toBe(true);
    await expect(second).resolves.toBe(true);
    expect(exec).toHaveBeenCalledTimes(1);
  });

  it("starts a new attempt only after the previous one settled", async () => {
    const exec = vi.fn(async (_command: string, _args: readonly string[]) => true);
    const sw = createInputSourceSwitch(exec, "darwin");
    await sw.switch();
    await sw.switch();
    expect(exec).toHaveBeenCalledTimes(2);
  });

  it("declares the timeout the wiring must hand to the process", () => {
    expect(IME_SWITCH_TIMEOUT_MS).toBe(1500);
  });
});
