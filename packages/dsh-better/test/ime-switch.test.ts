/**
 * `createInputSourceRound` against a fake runner.
 *
 * The real runner would run `im-select` and change this machine's input
 * source; every case here injects a stub, so no test can ever reach the
 * system-wide input method.
 *
 * A runner call is recorded as its joined args: `""` is a read (which source
 * is current), anything else is a select of that source id.
 */
import { describe, expect, it, vi } from "vitest";

import {
  createInputSourceRound,
  IME_SWITCH_TIMEOUT_MS,
  LATIN_SOURCES,
  ROUND_LIMIT_MS,
  type ImeRunner,
} from "../src/host/ime-switch.ts";

/** The source a fake machine reports as current before any test touches it. */
const PINYIN = "com.apple.keylayout.Pinyin";

/** A fixed script: what reads answer and which selects succeed. */
interface RunnerScript {
  readonly current?: string;
  readonly currentFails?: boolean;
  readonly accepts?: readonly string[];
}

function scriptedRunner(script: RunnerScript, calls: string[]): ImeRunner {
  return async (_command, args) => {
    calls.push(args.join(" "));
    if (args.length === 0) {
      if (script.currentFails) return { ok: false, stdout: "" };
      return { ok: true, stdout: script.current ?? "" };
    }
    const target = args[0] ?? "";
    if (script.accepts?.includes(target)) return { ok: true, stdout: "" };
    return { ok: false, stdout: "" };
  };
}

describe("createInputSourceRound", () => {
  it("begin reads the current source, lands on latin, and remembers it", async () => {
    const calls: string[] = [];
    const round = createInputSourceRound(
      // The fake machine applies latin candidates and also lets the user's
      // own source back, so the closing `end` can succeed like the real one.
      scriptedRunner({ current: PINYIN, accepts: [LATIN_SOURCES[0] ?? "", PINYIN] }, calls),
      "darwin",
    );
    await expect(round.begin()).resolves.toBe(true);
    expect(calls).toEqual(["", LATIN_SOURCES[0]]);
    await expect(round.end()).resolves.toBe(true);
    expect(calls).toEqual(["", LATIN_SOURCES[0], PINYIN]);
  });

  it("walks the candidates in order and stops at the first that applies", async () => {
    const calls: string[] = [];
    const round = createInputSourceRound(
      scriptedRunner({ current: PINYIN, accepts: [LATIN_SOURCES[1] ?? ""] }, calls),
      "darwin",
    );
    await expect(round.begin()).resolves.toBe(true);
    expect(calls).toEqual(["", LATIN_SOURCES[0], LATIN_SOURCES[1]]);
  });

  it("begin fails and records nothing when the current source cannot be read", async () => {
    const calls: string[] = [];
    const round = createInputSourceRound(
      scriptedRunner({ currentFails: true }, calls),
      "darwin",
    );
    await expect(round.begin()).resolves.toBe(false);
    expect(calls).toEqual([""]);
    // Nothing was saved, so end closes nothing and runs no process.
    await expect(round.end()).resolves.toBe(true);
    expect(calls).toEqual([""]);
  });

  it("treats a blank read as unreadable", async () => {
    const calls: string[] = [];
    const round = createInputSourceRound(scriptedRunner({ current: "   " }, calls), "darwin");
    await expect(round.begin()).resolves.toBe(false);
    expect(calls).toEqual([""]);
  });

  it("begin fails when every candidate is rejected, and the next begin retries", async () => {
    const calls: string[] = [];
    const round = createInputSourceRound(scriptedRunner({ current: PINYIN }, calls), "darwin");
    await expect(round.begin()).resolves.toBe(false);
    expect(calls).toEqual(["", LATIN_SOURCES[0], LATIN_SOURCES[1]]);
    // No round opened, so the next begin starts from scratch instead of
    // refreshing a phantom round.
    await expect(round.begin()).resolves.toBe(false);
    expect(calls).toEqual(["", LATIN_SOURCES[0], LATIN_SOURCES[1], "", LATIN_SOURCES[0], LATIN_SOURCES[1]]);
  });

  it("a duplicate begin only refreshes the round", async () => {
    const calls: string[] = [];
    const round = createInputSourceRound(
      scriptedRunner({ current: PINYIN, accepts: [LATIN_SOURCES[0] ?? ""] }, calls),
      "darwin",
    );
    await expect(round.begin()).resolves.toBe(true);
    await expect(round.begin()).resolves.toBe(true);
    // No second read, no second select: the machine is already on latin.
    expect(calls).toEqual(["", LATIN_SOURCES[0]]);
  });

  it("end keeps the saved source when a restore fails and retries on the next end", async () => {
    const calls: string[] = [];
    let restoreFails = true;
    const runner: ImeRunner = async (_command, args) => {
      calls.push(args.join(" "));
      if (args.length === 0) return { ok: true, stdout: PINYIN };
      const target = args[0] ?? "";
      if (target === PINYIN && restoreFails) return { ok: false, stdout: "" };
      return { ok: true, stdout: "" };
    };
    const round = createInputSourceRound(runner, "darwin");
    await round.begin();
    await expect(round.end()).resolves.toBe(false);
    // The failed restore is still an open round: a begin now must not re-read
    // the machine, it just refreshes what is already open.
    calls.length = 0;
    await expect(round.begin()).resolves.toBe(true);
    expect(calls).toEqual([]);
    restoreFails = false;
    await expect(round.end()).resolves.toBe(true);
    expect(calls).toEqual([PINYIN]);
  });

  it("sweep leaves a round alone before the limit elapses", async () => {
    const calls: string[] = [];
    let clock = 0;
    const round = createInputSourceRound(
      scriptedRunner({ current: PINYIN, accepts: [LATIN_SOURCES[0] ?? "", PINYIN] }, calls),
      "darwin",
      { now: () => clock, limitMs: 1000 },
    );
    await round.begin();
    clock = 999;
    await round.sweep();
    // Only the begin's own select is on the wire: the round is still young.
    expect(calls).toEqual(["", LATIN_SOURCES[0]]);
  });

  it("sweep restores once the round has held past the limit", async () => {
    const calls: string[] = [];
    let clock = 0;
    const round = createInputSourceRound(
      scriptedRunner({ current: PINYIN, accepts: [LATIN_SOURCES[0] ?? "", PINYIN] }, calls),
      "darwin",
      { now: () => clock, limitMs: 1000 },
    );
    await round.begin();
    clock = 1000;
    await round.sweep();
    expect(calls).toEqual(["", LATIN_SOURCES[0], PINYIN]);
    // The round is closed, so sweeping again has nothing to restore.
    await round.sweep();
    expect(calls.length).toBe(3);
  });

  it("runs no process off macOS", async () => {
    const runner = vi.fn(async (_command: string, _args: readonly string[]) => ({ ok: true, stdout: "" }));
    const round = createInputSourceRound(runner, "linux");
    await expect(round.begin()).resolves.toBe(true);
    await expect(round.end()).resolves.toBe(true);
    expect(runner).not.toHaveBeenCalled();
  });

  it("runs at most one process chain for concurrent begins", async () => {
    const calls: string[] = [];
    let releaseRead: (() => void) | undefined;
    const runner: ImeRunner = async (_command, args) => {
      calls.push(args.join(" "));
      if (args.length === 0) {
        await new Promise<void>(resolve => {
          releaseRead = resolve;
        });
        return { ok: true, stdout: PINYIN };
      }
      return { ok: true, stdout: "" };
    };
    const round = createInputSourceRound(runner, "darwin");
    const first = round.begin();
    const second = round.begin();
    // `enqueue` starts its task on a microtask; these two awaits let the
    // first read reach the runner while the second begin is still parked
    // behind it, proving nothing extra is on the wire.
    await new Promise<void>(resolve => queueMicrotask(resolve));
    await Promise.resolve();
    expect(calls).toEqual([""]);
    releaseRead?.();
    await expect(first).resolves.toBe(true);
    await expect(second).resolves.toBe(true);
    // One read plus one select: the second open only refreshed the round
    // instead of issuing its own process pair.
    expect(calls).toEqual(["", LATIN_SOURCES[0]]);
  });

  it("folds a throwing runner into a failed command", async () => {
    const runner: ImeRunner = async () => {
      throw new Error("spawn im-select ENOENT");
    };
    const round = createInputSourceRound(runner, "darwin");
    await expect(round.begin()).resolves.toBe(false);
    // The failed begin opened nothing, so end is a quiet true.
    await expect(round.end()).resolves.toBe(true);
  });

  it("declares the constants the wiring and the sweep rely on", () => {
    expect(IME_SWITCH_TIMEOUT_MS).toBe(1500);
    expect(ROUND_LIMIT_MS).toBe(120_000);
    expect(LATIN_SOURCES).toEqual(["com.apple.keylayout.ABC", "com.apple.keylayout.US"]);
  });
});
