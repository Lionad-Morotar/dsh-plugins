/**
 * `createInputMethodRound` against a fake runner.
 *
 * The real runner posts a Shift tap, which would flip this machine's input
 * method; every case here injects a stub, so no test can ever reach the
 * system-wide input method.
 *
 * A runner call is recorded as its argument list. The toggle is the same call
 * in both directions — that symmetry is the whole safety argument, so the
 * cases assert call *counts* rather than targets.
 */
import { describe, expect, it } from "vitest";

import {
  createInputMethodRound,
  IME_TOGGLE_SCRIPT,
  ROUND_LIMIT_MS,
  type ImeRunner,
} from "../src/host/ime-switch.ts";

/** Collects every call and answers with a scripted outcome. */
function scriptedRunner(script: { readonly ok?: boolean; readonly fails?: boolean }, calls: string[][]): ImeRunner {
  return async (command, args) => {
    calls.push([command, ...args]);
    if (script.fails) throw new Error("spawn failed");
    return { ok: script.ok ?? true, stdout: "" };
  };
}

describe("createInputMethodRound", () => {
  it("begin toggles once and end toggles back with the same call", async () => {
    const calls: string[][] = [];
    const round = createInputMethodRound(scriptedRunner({}, calls), "darwin");
    await expect(round.begin()).resolves.toBe(true);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.[0]).toBe("osascript");
    expect(calls[0]?.[4]).toBe(IME_TOGGLE_SCRIPT);
    await expect(round.end()).resolves.toBe(true);
    expect(calls).toHaveLength(2);
    expect(calls[1]).toEqual(calls[0]);
  });

  it("keeps a second begin from toggling again, only refreshing the clock", async () => {
    const calls: string[][] = [];
    let clock = 1_000;
    const round = createInputMethodRound(scriptedRunner({}, calls), "darwin", { now: () => clock });
    await round.begin();
    clock += 30_000;
    await expect(round.begin()).resolves.toBe(true);
    // A second toggle here would hand the user Chinese back mid-command.
    expect(calls).toHaveLength(1);
  });

  it("does not close a round that never opened", async () => {
    const calls: string[][] = [];
    const round = createInputMethodRound(scriptedRunner({}, calls), "darwin");
    await expect(round.end()).resolves.toBe(true);
    // Nothing was flipped on the way in, so nothing may be flipped on the way
    // out: a stray end would leave the user in English.
    expect(calls).toHaveLength(0);
  });

  it("leaves the round open when the toggle fails, so the next end retries", async () => {
    const calls: string[][] = [];
    let fail = false;
    const runner: ImeRunner = async (command, args) => {
      calls.push([command, ...args]);
      return { ok: !fail, stdout: "" };
    };
    const round = createInputMethodRound(runner, "darwin");
    await expect(round.begin()).resolves.toBe(true);
    fail = true;
    await expect(round.end()).resolves.toBe(false);
    fail = false;
    await expect(round.end()).resolves.toBe(true);
    expect(calls).toHaveLength(3);
  });

  it("reports a throwing runner as a failed toggle", async () => {
    const calls: string[][] = [];
    const round = createInputMethodRound(scriptedRunner({ fails: true }, calls), "darwin");
    await expect(round.begin()).resolves.toBe(false);
    // A round that never opened must not be closable later.
    await expect(round.end()).resolves.toBe(true);
    expect(calls).toHaveLength(1);
  });

  it("sweeps a round only once it has held past the limit", async () => {
    const calls: string[][] = [];
    let clock = 0;
    const round = createInputMethodRound(scriptedRunner({}, calls), "darwin", { now: () => clock });
    await round.begin();
    clock = ROUND_LIMIT_MS - 1;
    await round.sweep();
    expect(calls).toHaveLength(1);
    clock = ROUND_LIMIT_MS;
    await round.sweep();
    expect(calls).toHaveLength(2);
    // The swept round is closed: a later end has nothing left to do.
    await round.end();
    expect(calls).toHaveLength(2);
  });

  it("serialises concurrent calls into one toggle at a time", async () => {
    const calls: string[][] = [];
    let live = 0;
    let peak = 0;
    const runner: ImeRunner = async (command, args) => {
      live += 1;
      peak = Math.max(peak, live);
      calls.push([command, ...args]);
      await new Promise(resolve => setTimeout(resolve, 5));
      live -= 1;
      return { ok: true, stdout: "" };
    };
    const round = createInputMethodRound(runner, "darwin");
    await Promise.all([round.begin(), round.begin(), round.end()]);
    expect(peak).toBe(1);
    // begin, the second begin folded into it, end: two process runs.
    expect(calls).toHaveLength(2);
  });

  it("runs nothing on a platform without an input method to toggle", async () => {
    const calls: string[][] = [];
    const round = createInputMethodRound(scriptedRunner({}, calls), "linux");
    await expect(round.begin()).resolves.toBe(true);
    await expect(round.end()).resolves.toBe(true);
    expect(calls).toHaveLength(0);
  });
});
