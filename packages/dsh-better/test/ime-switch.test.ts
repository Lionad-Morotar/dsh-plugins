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
  LATIN_SOURCES,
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
    expect(exec).toHaveBeenCalledWith("im-select", [LATIN_SOURCES[0]]);
  });

  it("stops at the first enabled source and never calls the rest", async () => {
    // 本机启用哪个英文布局不可预知，候选必须按序退让，命中即停。
    const exec = vi.fn(async (_command: string, _args: readonly string[]) => true);
    const result = await createInputSourceSwitch(exec, "darwin").switch();
    expect(result).toBe(true);
    expect(exec).toHaveBeenCalledTimes(1);
    expect(exec).toHaveBeenCalledWith("im-select", [LATIN_SOURCES[0]]);
  });

  it("falls through to the next source when the first is not enabled", async () => {
    const exec = vi.fn(
      async (_command: string, args: readonly string[]) => args[0] === LATIN_SOURCES[1],
    );
    const result = await createInputSourceSwitch(exec, "darwin").switch();
    expect(result).toBe(true);
    expect(exec).toHaveBeenCalledTimes(2);
    expect(exec).toHaveBeenNthCalledWith(2, "im-select", [LATIN_SOURCES[1]]);
  });

  it("resolves false when no candidate source is enabled", async () => {
    const exec = vi.fn(async (_command: string, _args: readonly string[]) => false);
    const result = await createInputSourceSwitch(exec, "darwin").switch();
    expect(result).toBe(false);
    expect(exec).toHaveBeenCalledTimes(LATIN_SOURCES.length);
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
