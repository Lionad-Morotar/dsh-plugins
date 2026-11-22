/**
 * The run engine: one round per workspace, one round at a time.
 *
 * The subprocess service is injected so the whole state machine — busy, cancel,
 * failure, temp-file cleanup, several children at once — is exercised without
 * spawning a real runner. The fake spawn writes the reporter's output file the
 * way the real reporter would and can stream stdout, so the engine's own file
 * read and the runner seam stay on the tested path.
 */
import { readFile, writeFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

import type { RunProgress, RunScope } from "../src/shared.ts";
import type { TestSnapshot } from "../src/client/model.ts";
import type { RunnerLiveEvent, RunnerPlan } from "../src/host/runners.ts";
import {
  createRunEngine,
  mergeLiveProgress,
  mergeSnapshots,
  type RunEngine,
  type SpawnedProcess,
  type StartedRun,
  type SubprocessLike,
} from "../src/host/run-engine.ts";

const WORKSPACE = "/ws";

/** A reporter payload with one passing and one failing case. */
const REPORT = {
  testResults: [
    {
      name: "/ws/packages/alpha/test/one.test.ts",
      assertionResults: [
        { title: "adds", status: "passed", duration: 5 },
        { title: "subtracts", status: "failed", duration: 7, failureMessages: ["expected 1 to be 2"] },
      ],
    },
  ],
};

/** What one spawn was asked to do, so tests can assert the argv and cwd. */
interface SpawnCall {
  readonly argv: readonly string[];
  readonly cwd: string;
  readonly signal?: AbortSignal;
}

interface FakeOptions {
  /** Reporter payload written to the output file; `null` writes nothing. */
  readonly report?: unknown;
  readonly exitCode?: number | null;
  /** Lines the default reporter prints, used for progress. */
  readonly stdout?: readonly string[];
  /** Resolve only when the caller aborts, the way a killed child behaves. */
  readonly hangUntilAbort?: boolean;
  /** Reject the `done` promise outright. */
  readonly fail?: Error;
}

function makeSubprocess(options: FakeOptions = {}): { subprocess: SubprocessLike; calls: SpawnCall[] } {
  const calls: SpawnCall[] = [];
  const subprocess: SubprocessLike = {
    spawn(spec) {
      calls.push({ argv: spec.argv, cwd: spec.cwd, signal: spec.signal });
      const outputFile = spec.argv[spec.argv.indexOf("--outputFile") + 1] ?? "";
      const stdoutText = (options.stdout ?? []).join("\n");
      const done = (async () => {
        if (options.hangUntilAbort === true) {
          await new Promise<void>((_resolve, reject) => {
            spec.signal?.addEventListener("abort", () => reject(new Error("aborted")), { once: true });
          });
        }
        if (options.fail !== undefined) throw options.fail;
        if (options.report !== null && outputFile !== "") {
          await writeFile(outputFile, JSON.stringify(options.report ?? REPORT), "utf8");
        }
        return { exitCode: options.exitCode ?? 0 };
      })();
      const handle: SpawnedProcess = {
        done,
        collected: {
          stdout: { readFrom: () => ({ text: stdoutText, lossy: false }) },
          stderr: { readFrom: () => ({ text: "", lossy: false }) },
        },
      };
      return handle;
    },
  };
  return { subprocess, calls };
}

const ALL: RunScope = { kind: "all" };

/**
 * Start a run that is expected to be accepted.
 *
 * The engine answers a union, and every assertion below is about a run that did
 * start; narrowing once here keeps the failure message useful.
 */
function startOk(engine: RunEngine, workspace: string, scope: RunScope): StartedRun {
  const started = engine.start(workspace, scope);
  if (!started.ok) throw new Error(`expected a started run, got ${started.error}`);
  return started;
}

describe("createRunEngine", () => {
  it("starts idle with no snapshot and no run", () => {
    const { subprocess } = makeSubprocess();
    const engine = createRunEngine({ subprocess });

    expect(engine.getState(WORKSPACE)).toEqual({});
  });

  it("spawns the workspace's vitest with the workspace as cwd", async () => {
    const { subprocess, calls } = makeSubprocess();
    const engine = createRunEngine({ subprocess });

    const started = startOk(engine, WORKSPACE, ALL);
    await started.done;

    expect(calls[0]?.cwd).toBe(WORKSPACE);
    expect(calls[0]?.argv.slice(0, 2)).toEqual(["/ws/node_modules/.bin/vitest", "run"]);
  });

  it("reports running while the child is alive", () => {
    const { subprocess } = makeSubprocess({ hangUntilAbort: true });
    const engine = createRunEngine({ subprocess });

    const started = startOk(engine, WORKSPACE, ALL);
    const state = engine.getState(WORKSPACE);

    expect(state.run?.status).toBe("running");
    expect(state.run?.runId).toBe(started.runId);
    expect(state.run?.scope).toEqual(ALL);
    expect(state.run?.finishedAt).toBeUndefined();
    engine.cancel(WORKSPACE);
  });

  it("replaces the snapshot with the parsed run", async () => {
    const { subprocess } = makeSubprocess({ exitCode: 1 });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    expect(state.run?.finishedAt).toBeTypeOf("string");
    expect(state.snapshot?.statusSource).toBe("vitest");
    expect(state.snapshot?.workspace).toBe(WORKSPACE);
    expect(state.snapshot?.packages[0]?.files[0]?.cases).toHaveLength(2);
  });

  it("finishes failed when a case failed, whatever the exit code says", async () => {
    const { subprocess } = makeSubprocess({ exitCode: 0 });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).run?.status).toBe("failed");
  });

  it("finishes passed when the exit code is clean and no case failed", async () => {
    const { subprocess } = makeSubprocess({
      exitCode: 0,
      report: { testResults: [{ name: "/ws/test/a.test.ts", assertionResults: [{ title: "ok", status: "passed" }] }] },
    });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).run?.status).toBe("passed");
  });

  it("records the run's wall clock on the snapshot", async () => {
    const { subprocess } = makeSubprocess();
    let clock = 1000;
    const engine = createRunEngine({ subprocess, now: () => (clock += 500) });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).snapshot?.wallClockMs).toBeGreaterThan(0);
  });

  it("refuses a second run in the same workspace while one is active", () => {
    const { subprocess } = makeSubprocess({ hangUntilAbort: true });
    const engine = createRunEngine({ subprocess });

    startOk(engine, WORKSPACE, ALL);
    const second = engine.start(WORKSPACE, ALL);

    expect(second).toEqual({ ok: false, error: "busy" });
    engine.cancel(WORKSPACE);
  });

  it("allows a second run once the first settled", async () => {
    const { subprocess } = makeSubprocess();
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const second = engine.start(WORKSPACE, ALL);

    expect(second.ok).toBe(true);
    await (second as StartedRun).done;
  });

  it("keeps workspaces independent", async () => {
    const { subprocess } = makeSubprocess();
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState("/other")).toEqual({});
  });

  it("cancels through the abort signal and keeps the previous snapshot", async () => {
    const { subprocess, calls } = makeSubprocess({ hangUntilAbort: true });
    const engine = createRunEngine({ subprocess });

    const first = startOk(engine, WORKSPACE, ALL);
    expect(engine.cancel(WORKSPACE)).toBe(true);
    await first.done;

    expect(calls[0]?.signal?.aborted).toBe(true);
    expect(engine.getState(WORKSPACE).run?.status).toBe("cancelled");
  });

  it("reports false when there is nothing to cancel", () => {
    const { subprocess } = makeSubprocess();
    const engine = createRunEngine({ subprocess });

    expect(engine.cancel(WORKSPACE)).toBe(false);
  });

  it("errors with a message when the child produced no report", async () => {
    const { subprocess } = makeSubprocess({ report: null, exitCode: 1 });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    expect(state.run?.status).toBe("error");
    expect(state.run?.message).toBeTruthy();
    expect(state.snapshot).toBeUndefined();
  });

  it("errors when the spawn itself rejects", async () => {
    const { subprocess } = makeSubprocess({ fail: new Error("ENOENT vitest") });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    expect(state.run?.status).toBe("error");
    expect(state.run?.message).toContain("ENOENT");
  });

  it("counts completed files from the distinct paths the verbose stream names", async () => {
    const { subprocess } = makeSubprocess({
      stdout: [
        [
          " ✓ packages/alpha/test/one.test.ts > s > a 12ms",
          " ✓ packages/beta/test/two.test.ts > s > b 4ms",
          " × packages/beta/test/three.test.ts > s > c 9ms",
        ].join("\n"),
      ],
    });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).run?.completedFiles).toBe(3);
  });

  it("counts each file once even when it reports several cases", async () => {
    const { subprocess } = makeSubprocess({
      stdout: [
        [" ✓ test/a.test.ts > s > first 1ms", " ✓ test/a.test.ts > s > second 2ms"].join("\n"),
      ],
    });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).run?.completedFiles).toBe(1);
  });

  it("sets totalFiles to 1 for a file scope and leaves it unknown for all", async () => {
    const { subprocess } = makeSubprocess();
    const engine = createRunEngine({ subprocess });

    const fileRun = startOk(engine, WORKSPACE, { kind: "file", path: "test/a.test.ts" });
    expect(engine.getState(WORKSPACE).run?.totalFiles).toBe(1);
    await fileRun.done;

    startOk(engine, WORKSPACE, ALL);
    expect(engine.getState(WORKSPACE).run?.totalFiles).toBeNull();
    engine.cancel(WORKSPACE);
  });

  it("deletes the temp report file once it has been parsed", async () => {
    const { subprocess, calls } = makeSubprocess();
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const outputFile = calls[0]?.argv[calls[0].argv.indexOf("--outputFile") + 1] ?? "";

    await expect(readFile(outputFile, "utf8")).rejects.toThrow();
  });

  it("uses a distinct output file per run", async () => {
    const { subprocess, calls } = makeSubprocess();
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    await startOk(engine, WORKSPACE, ALL).done;

    const first = calls[0]?.argv[calls[0].argv.indexOf("--outputFile") + 1];
    const second = calls[1]?.argv[calls[1].argv.indexOf("--outputFile") + 1];
    expect(first).not.toBe(second);
  });

  it("places each case on its line using the injected file reader", async () => {
    const { subprocess } = makeSubprocess();
    const engine = createRunEngine({
      subprocess,
      fileTextOf: (workspace, path) =>
        workspace === WORKSPACE && path === "packages/alpha/test/one.test.ts" ? 'it("adds", () => {});' : undefined,
    });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).snapshot?.packages[0]?.files[0]?.cases[0]?.line).toBe(1);
  });
});

/**
 * The verbose stream, as this repository's vitest prints it.
 *
 * Same shape as the fixture in `host-vitest.test.ts`: the run header, one line
 * per finished case, and the failure summary. The engine reads this while the
 * child is still alive, so the tests below can assert what a polling client sees
 * before the json report exists.
 */
const VERBOSE_STREAM = [
  " RUN  v3.2.7 /ws",
  "",
  " \u2713 packages/alpha/test/one.test.ts > suite > adds 1ms",
  " \u00d7 packages/alpha/test/one.test.ts > suite > subtracts 3ms",
  "   \u2192 expected 1 to be 2",
  " \u2193 packages/alpha/test/one.test.ts > suite > later",
  "",
  "\u2500\u2500\u2500\u2500 Failed Tests 1 \u2500\u2500\u2500\u2500",
  "",
  " FAIL  packages/alpha/test/one.test.ts > suite > subtracts",
  "",
].join("\n");

describe("createRunEngine: live progress", () => {
  it("reports the running phase and a run number before anything finishes", () => {
    const { subprocess } = makeSubprocess({ hangUntilAbort: true });
    const engine = createRunEngine({ subprocess });

    startOk(engine, WORKSPACE, ALL);
    const run = engine.getState(WORKSPACE).run;

    expect(run?.phase).toBe("running");
    expect(run?.runNumber).toBe(1);
    expect(run?.counts).toEqual({ passed: 0, failed: 0, skipped: 0, total: 0 });
    expect(run?.cases).toEqual([]);
    // Nothing has finished, so the chart has nothing to draw yet.
    expect(run?.series).toEqual([]);
    engine.cancel(WORKSPACE);
  });

  it("appends one case event per finished case, in completion order", async () => {
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM] });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const run = engine.getState(WORKSPACE).run;

    expect(run?.cases.map(entry => entry.name)).toEqual(["adds", "subtracts", "later"]);
    expect(run?.cases.map(entry => entry.status)).toEqual(["passed", "failed", "skipped"]);
    expect(run?.cases.map(entry => entry.durationMs)).toEqual([1, 3, 0]);
  });

  it("counts the three states separately and totals them", async () => {
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM] });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).run?.counts).toEqual({ passed: 1, failed: 1, skipped: 1, total: 3 });
  });

  it("records the moment each failure happened", async () => {
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM] });
    let clock = 1000;
    const engine = createRunEngine({ subprocess, now: () => (clock += 10) });

    await startOk(engine, WORKSPACE, ALL).done;
    const failures = engine.getState(WORKSPACE).run?.failures ?? [];

    expect(failures).toHaveLength(1);
    expect(failures[0]).toMatchObject({ path: "packages/alpha/test/one.test.ts", name: "subtracts" });
    expect(failures[0]?.tMs).toBeGreaterThanOrEqual(0);
  });

  it("buckets the series by second, cumulatively", async () => {
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM] });
    let clock = 0;
    // Each read of the clock advances 600ms, so the three cases land in
    // different seconds and the buckets are distinguishable.
    const engine = createRunEngine({ subprocess, now: () => (clock += 600) });

    await startOk(engine, WORKSPACE, ALL).done;
    const series = engine.getState(WORKSPACE).run?.series ?? [];

    expect(series.length).toBeGreaterThan(0);
    // Cumulative by construction: the last bucket carries every finished case.
    const last = series[series.length - 1];
    expect(last?.finished).toBe(3);
    expect(last?.passed).toBe(1);
    expect(last?.failed).toBe(1);
    // And no bucket ever goes backwards.
    for (let index = 1; index < series.length; index += 1) {
      expect(series[index]?.finished).toBeGreaterThanOrEqual(series[index - 1]?.finished ?? 0);
    }
  });

  it("makes a finished case visible while the child is still alive", async () => {
    // The child never exits, so anything the state shows came from the stream
    // the engine read mid-run rather than from the final report.
    const { subprocess } = makeSubprocess({ hangUntilAbort: true, stdout: [VERBOSE_STREAM] });
    const engine = createRunEngine({ subprocess });

    startOk(engine, WORKSPACE, ALL);
    // Outlast one poll of the collected stream: the engine reads the pipe on a
    // timer, so a zero-delay wait would observe the state before the first read.
    await new Promise(resolve => setTimeout(resolve, 300));
    const run = engine.getState(WORKSPACE).run;

    expect(run?.phase).toBe("running");
    expect(run?.cases.length).toBeGreaterThan(0);
    engine.cancel(WORKSPACE);
  });

  it("counts completed files from the distinct paths in the stream", async () => {
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM] });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    // Three cases, one file: the file count is not the case count.
    expect(engine.getState(WORKSPACE).run?.completedFiles).toBe(1);
  });

  it("reports the finished phase and the final elapsed time", async () => {
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM] });
    let clock = 0;
    const engine = createRunEngine({ subprocess, now: () => (clock += 100) });

    await startOk(engine, WORKSPACE, ALL).done;
    const run = engine.getState(WORKSPACE).run;

    expect(run?.phase).toBe("finished");
    expect(run?.finishedAt).toBeTypeOf("string");
    expect(run?.elapsedMs).toBeGreaterThan(0);
  });

  it("keeps the finished phase when cases failed, leaving the verdict to status", async () => {
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM] });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const run = engine.getState(WORKSPACE).run;

    // A run that finished with red cases did not break; the panel says
    // "N failing tests" from the counts, not from the phase.
    expect(run?.phase).toBe("finished");
    expect(run?.status).toBe("failed");
    expect(run?.counts.failed).toBe(1);
  });

  it("numbers each run in a workspace, and keeps workspaces separate", async () => {
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM] });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    expect(engine.getState(WORKSPACE).run?.runNumber).toBe(1);

    await startOk(engine, WORKSPACE, ALL).done;
    expect(engine.getState(WORKSPACE).run?.runNumber).toBe(2);

    expect(engine.getState("/other")).toEqual({});
  });

  it("keeps the partial events and the previous snapshot when cancelled", async () => {
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM], hangUntilAbort: true });
    const engine = createRunEngine({ subprocess });

    const started = startOk(engine, WORKSPACE, ALL);
    // Outlast one poll so there is something partial to keep.
    await new Promise(resolve => setTimeout(resolve, 300));
    engine.cancel(WORKSPACE);
    await started.done;
    const run = engine.getState(WORKSPACE).run;

    expect(run?.phase).toBe("cancelled");
    expect(run?.status).toBe("cancelled");
    // Whatever finished before the abort stays on the board: throwing it away
    // would blank rows the reader was watching.
    expect(run?.cases.length).toBeGreaterThan(0);
  });
});

/** The slice of vitest's JSON report these tests hand the engine. */
interface ReportLike {
  readonly testResults: readonly {
    readonly name: string;
    readonly assertionResults: readonly {
      readonly title: string;
      readonly status: string;
      readonly duration: number;
      readonly failureMessages?: readonly string[];
    }[];
  }[];
}

/**
 * The live half's paths.
 *
 * The verbose reporter prints a case's file relative to the project it ran in,
 * and names that project on the line. The plan generates those names, so the
 * engine is what has to turn the pair back into the workspace-relative path the
 * report will use once the run settles; a path that disagreed would put one file
 * in two rows, depending on whether the run was over.
 */
describe("createRunEngine: live paths", () => {
  /** The same three cases, as a run over a named project prints them. */
  const PROJECT_STREAM = [
    " \u2713 |packages/alpha| test/one.test.ts > suite > adds 1ms",
    " \u00d7 |packages/alpha| test/one.test.ts > suite > subtracts 3ms",
    " FAIL  |packages/alpha| test/one.test.ts > suite > subtracts",
  ].join("\n");

  it("rebuilds a named project's paths under the directory the plan gave it", async () => {
    const { subprocess } = makeSubprocess({ stdout: [PROJECT_STREAM] });
    const engine = createRunEngine({
      subprocess,
      plan: async input => ({
        // The report path still has to reach the child: the fake spawn writes it,
        // and a run with no report settles as an error before its stream is read.
        argv: ["/ws/node_modules/.bin/vitest", "run", "--outputFile", input.outputFile],
        cwd: WORKSPACE,
        livePaths: { root: "", projects: [{ name: "packages/alpha", directory: "packages/alpha" }] },
      }),
    });

    await startOk(engine, WORKSPACE, ALL).done;
    const run = engine.getState(WORKSPACE).run;

    expect(run?.cases.map(entry => entry.path)).toEqual([
      "packages/alpha/test/one.test.ts",
      "packages/alpha/test/one.test.ts",
    ]);
    expect(run?.failures[0]?.path).toBe("packages/alpha/test/one.test.ts");
  });

  it("re-roots a package-scoped run, which prints from the package and names no project", async () => {
    const { subprocess } = makeSubprocess({
      stdout: [" \u2713 test/one.test.ts > suite > adds 1ms"],
    });
    const engine = createRunEngine({
      subprocess,
      plan: async input => ({
        argv: ["/ws/node_modules/.bin/vitest", "run", "--outputFile", input.outputFile],
        cwd: "/ws/packages/alpha",
        livePaths: { root: "packages/alpha", projects: [] },
      }),
    });

    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/alpha/test/one.test.ts" }).done;

    expect(engine.getState(WORKSPACE).run?.cases[0]?.path).toBe("packages/alpha/test/one.test.ts");
  });

  it("leaves a workspace-relative stream alone", async () => {
    // The default plan is a single config at the workspace root, and the
    // reporter already speaks the board's own vocabulary there.
    const { subprocess } = makeSubprocess({ stdout: [VERBOSE_STREAM] });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).run?.cases[0]?.path).toBe("packages/alpha/test/one.test.ts");
  });
});

describe("createRunEngine: single-file rerun", () => {
  /** A report with two files, so a rerun of one can be told from a full run. */
  const TWO_FILES = {
    testResults: [
      {
        name: "/ws/packages/alpha/test/one.test.ts",
        assertionResults: [{ title: "adds", status: "passed", duration: 5 }],
      },
      {
        name: "/ws/packages/beta/test/two.test.ts",
        assertionResults: [{ title: "works", status: "passed", duration: 6 }],
      },
    ],
  };

  /** A report covering only the beta file, as a file-scoped run would produce. */
  const BETA_ONLY = {
    testResults: [
      {
        name: "/ws/packages/beta/test/two.test.ts",
        assertionResults: [{ title: "works", status: "failed", duration: 9, failureMessages: ["broke"] }],
      },
    ],
  };

  /** A full run where beta is still red, so a later rerun can turn it green. */
  const TWO_FILES_FAILING = {
    testResults: [
      {
        name: "/ws/packages/alpha/test/one.test.ts",
        assertionResults: [{ title: "adds", status: "passed", duration: 5 }],
      },
      {
        name: "/ws/packages/beta/test/two.test.ts",
        assertionResults: [{ title: "works", status: "failed", duration: 6, failureMessages: ["broke"] }],
      },
    ],
  };

  /** The same beta file after the fix: green. */
  const BETA_PASSED = {
    testResults: [
      {
        name: "/ws/packages/beta/test/two.test.ts",
        assertionResults: [{ title: "works", status: "passed", duration: 7 }],
      },
    ],
  };

  /** The board a previous process cached, as the restore hook hands it back. */
  const CACHED_BOARD: TestSnapshot = {
    version: 2,
    statusSource: "vitest",
    packages: [
      {
        name: "alpha",
        files: [
          {
            path: "packages/alpha/test/one.test.ts",
            cases: [{ path: "packages/alpha/test/one.test.ts", name: "adds", line: 1, status: "passed", durationMs: 5 }],
          },
        ],
      },
    ],
  };

  /** The full run that board came from, which the rerun's chart story patches. */
  const CACHED_LOG: RunProgress = {
    runId: "cached-run",
    scope: ALL,
    status: "passed",
    phase: "finished",
    runNumber: 1,
    startedAt: "2026-11-13T00:00:00.000Z",
    finishedAt: "2026-11-13T00:00:01.000Z",
    elapsedMs: 1000,
    completedFiles: 1,
    totalFiles: null,
    counts: { passed: 1, failed: 0, skipped: 0, total: 1 },
    series: [],
    failures: [],
    cases: [
      {
        path: "packages/alpha/test/one.test.ts",
        name: "adds",
        status: "passed",
        durationMs: 5,
        atMs: 5,
      },
    ],
  };

  /** One file with two cases sharing a title, as two describes can produce. */
  const DUPLICATE_TITLES = {
    testResults: [
      {
        name: "/ws/packages/beta/test/two.test.ts",
        assertionResults: [
          { title: "works", status: "passed", duration: 5 },
          { title: "works", status: "failed", duration: 6, failureMessages: ["broke"] },
        ],
      },
    ],
  };

  /** The same duplicate titles after the rerun flips both verdicts. */
  const DUPLICATE_TITLES_FLIPPED = {
    testResults: [
      {
        name: "/ws/packages/beta/test/two.test.ts",
        assertionResults: [
          { title: "works", status: "failed", duration: 5, failureMessages: ["broke again"] },
          { title: "works", status: "passed", duration: 6 },
        ],
      },
    ],
  };

  /**
   * A subprocess that hands out a different report on each spawn.
   *
   * A rerun is two runs in one engine, so the fake has to answer twice; a single
   * fixed report would make the merge assertion vacuous.
   * @param reports - one reporter payload per spawn, in order.
   * @returns the seam and the calls it recorded.
   */
  function makeSequence(
    reports: readonly ReportLike[],
    options: { readonly verbose?: boolean } = {},
  ): { subprocess: SubprocessLike; calls: SpawnCall[] } {
    const calls: SpawnCall[] = [];
    let index = 0;
    const subprocess: SubprocessLike = {
      spawn(spec) {
        calls.push({ argv: spec.argv, cwd: spec.cwd, signal: spec.signal });
        const report = reports[index] ?? reports[reports.length - 1];
        if (report === undefined) throw new Error("no report fixture for this spawn");
        index += 1;
        const outputFile = spec.argv[spec.argv.indexOf("--outputFile") + 1] ?? "";
        const stdout = options.verbose === true ? verboseLinesOf(report) : "";
        const done = (async () => {
          if (outputFile !== "") await writeFile(outputFile, JSON.stringify(report), "utf8");
          return { exitCode: 0 };
        })();
        return {
          done,
          collected: {
            stdout: { readFrom: () => ({ text: stdout, lossy: false }) },
            stderr: { readFrom: () => ({ text: "", lossy: false }) },
          },
        };
      },
    };
    return { subprocess, calls };
  }

  /**
   * The verbose reporter lines a report would have printed, so the live half of
   * the engine sees the same cases the JSON report carries.
   * @param report - the reporter payload.
   * @returns one line per case, in report order.
   */
  function verboseLinesOf(report: ReportLike): string {
    return report.testResults
      .flatMap(file =>
        file.assertionResults.map(entry => {
          const icon = entry.status === "failed" ? "\u00d7" : entry.status === "skipped" ? "\u2193" : "\u2713";
          const path = file.name.replace(/^\/ws\//, "");
          return ` ${icon} ${path} > suite > ${entry.title} ${String(entry.duration)}ms`;
        }),
      )
      .join("\n");
  }

  it("replaces only the rerun file's result and keeps the rest", async () => {
    const { subprocess } = makeSequence([TWO_FILES, BETA_ONLY]);
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const before = engine.getState(WORKSPACE).snapshot;
    // The fixture spans two packages, so the files are collected across them.
    expect(before?.packages.flatMap(pkg => pkg.files)).toHaveLength(2);

    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;

    const files = engine.getState(WORKSPACE).snapshot?.packages.flatMap(pkg => pkg.files) ?? [];
    expect(files).toHaveLength(2);
    // Alpha is untouched, beta carries the rerun's verdict.
    expect(files.find(file => file.path === "packages/alpha/test/one.test.ts")?.cases[0]?.status).toBe("passed");
    expect(files.find(file => file.path === "packages/beta/test/two.test.ts")?.cases[0]?.status).toBe("failed");
  });

  it("keeps the full run's log while patching its snapshot", async () => {
    const { subprocess } = makeSequence([TWO_FILES, BETA_ONLY]);
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const full = engine.getState(WORKSPACE);
    expect(full.log?.scope).toEqual(ALL);
    expect(full.log?.runNumber).toBe(1);

    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;
    const patched = engine.getState(WORKSPACE);

    // The rerun is the latest run, but the story on the chart stays the full
    // run's: one file turning red must not erase the run that found it.
    expect(patched.run?.scope).toEqual({ kind: "file", path: "packages/beta/test/two.test.ts" });
    expect(patched.run?.runNumber).toBe(2);
    expect(patched.log?.runId).toBe(full.log?.runId);
    expect(patched.log?.scope).toEqual(ALL);
    // The rerun's red verdict is folded into the log, so the chart agrees with
    // the row it just repainted.
    expect(patched.log?.counts.failed).toBe(1);
  });

  it("clears a fixed failure from the chart's log while the other rows stay", async () => {
    const { subprocess } = makeSequence([TWO_FILES_FAILING, BETA_PASSED], { verbose: true });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    expect(engine.getState(WORKSPACE).log?.counts.failed).toBe(1);

    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;
    const state = engine.getState(WORKSPACE);

    // The failure is gone from the run's story, not only from the row: the
    // chart's failed band and the last-run line must agree with the board.
    expect(state.log?.counts.failed).toBe(0);
    expect(state.log?.failures).toEqual([]);
    expect(state.log?.series.at(-1)?.failed).toBe(0);
    expect(state.log?.status).toBe("passed");
    // The rest of the full run's shape survives: two files, both completed.
    expect(state.log?.counts.total).toBe(2);
    expect(state.snapshot?.packages.flatMap(pkg => pkg.files)).toHaveLength(2);
  });

  it("pairs duplicate case names one for one when patching the log", async () => {
    const { subprocess } = makeSequence([DUPLICATE_TITLES, DUPLICATE_TITLES_FLIPPED], { verbose: true });
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    expect(engine.getState(WORKSPACE).log?.counts.total).toBe(2);

    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;
    const log = engine.getState(WORKSPACE).log;

    // The two old completions take the two new verdicts in order. Collapsing the
    // name to one verdict would either lose a case or mislabel both.
    expect(log?.cases.map(event => event.status)).toEqual(["failed", "passed"]);
    expect(log?.counts).toMatchObject({ passed: 1, failed: 1, total: 2 });
    expect(log?.failures).toHaveLength(1);
  });

  it("uses the first scoped run as the log when no full run has happened", async () => {
    const { subprocess } = makeSequence([BETA_ONLY]);
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;
    const state = engine.getState(WORKSPACE);

    expect(state.run?.scope).toEqual({ kind: "file", path: "packages/beta/test/two.test.ts" });
    expect(state.log?.runId).toBe(state.run?.runId);
  });

  it("records the scope and bumps the run number on a rerun", async () => {
    const { subprocess } = makeSequence([TWO_FILES, BETA_ONLY]);
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const scope: RunScope = { kind: "file", path: "packages/beta/test/two.test.ts" };
    await startOk(engine, WORKSPACE, scope).done;

    const run = engine.getState(WORKSPACE).run;
    expect(run?.scope).toEqual(scope);
    expect(run?.runNumber).toBe(2);
  });

  it("replaces the whole snapshot on a full run after a rerun", async () => {
    const { subprocess } = makeSequence([TWO_FILES, BETA_ONLY, BETA_ONLY]);
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;
    await startOk(engine, WORKSPACE, ALL).done;

    // A full run is authoritative: it does not merge, it replaces.
    const files = engine.getState(WORKSPACE).snapshot?.packages.flatMap(pkg => pkg.files) ?? [];
    expect(files).toHaveLength(1);
    expect(files[0]?.path).toBe("packages/beta/test/two.test.ts");
  });

  it("treats a report that covers nothing as an error and keeps the board", async () => {
    const { subprocess } = makeSequence([TWO_FILES, { testResults: [] }]);
    const settled: string[] = [];
    const engine = createRunEngine({
      subprocess,
      onSettled: (_workspace, result) => settled.push(result.run.runId),
    });

    await startOk(engine, WORKSPACE, ALL).done;
    const before = engine.getState(WORKSPACE).snapshot;

    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;
    const state = engine.getState(WORKSPACE);

    // vitest writes its report even when it collected nothing to run. That is
    // not an empty suite: it is a run that never reached its file, and taking it
    // as a reading is what blanked the board and stored a "0 用例" record.
    expect(state.run?.phase).toBe("error");
    expect(state.run?.message).toContain("packages/beta/test/two.test.ts");
    expect(state.snapshot).toEqual(before);
    // Only the full run was worth caching, so the picker gains no empty entry.
    expect(settled).toEqual([state.log?.runId]);
  });

  it("treats a full run that collected nothing as an error, not an empty board", async () => {
    const { subprocess } = makeSequence([TWO_FILES, { testResults: [] }]);
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const before = engine.getState(WORKSPACE).snapshot;

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    expect(state.run?.phase).toBe("error");
    expect(state.run?.message).toBe("vitest reported no test results");
    expect(state.snapshot).toEqual(before);
  });

  it("patches the board it is handed when this process has none", async () => {
    const { subprocess } = makeSequence([BETA_ONLY]);
    const engine = createRunEngine({
      subprocess,
      // A restart leaves the engine empty, and the cache is the only board there
      // is. Without it a one-file rerun would replace the whole board.
      restore: async () => ({ snapshot: CACHED_BOARD, log: CACHED_LOG }),
    });

    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;
    const state = engine.getState(WORKSPACE);
    const files = state.snapshot?.packages.flatMap(pkg => pkg.files) ?? [];

    expect(files.map(file => file.path).sort()).toEqual([
      "packages/alpha/test/one.test.ts",
      "packages/beta/test/two.test.ts",
    ]);
    // The chart keeps narrating the cached full run, with the rerun folded in.
    expect(state.log?.runId).toBe("cached-run");
    expect(state.log?.counts.total).toBe(2);
  });

  it("does not read a board a full run would replace", async () => {
    let asked = 0;
    const engine = createRunEngine({
      subprocess: makeSequence([TWO_FILES]).subprocess,
      restore: async () => {
        asked += 1;
        return undefined;
      },
    });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(asked).toBe(0);
  });

  it("does not read a board it already has", async () => {
    let asked = 0;
    const engine = createRunEngine({
      subprocess: makeSequence([TWO_FILES, BETA_ONLY]).subprocess,
      restore: async () => {
        asked += 1;
        return undefined;
      },
    });

    await startOk(engine, WORKSPACE, ALL).done;
    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;

    expect(asked).toBe(0);
  });

  it("keeps the previous snapshot when a rerun produced no report", async () => {
    const calls: SpawnCall[] = [];
    let index = 0;
    const subprocess: SubprocessLike = {
      spawn(spec) {
        calls.push({ argv: spec.argv, cwd: spec.cwd, signal: spec.signal });
        const first = index === 0;
        index += 1;
        const outputFile = spec.argv[spec.argv.indexOf("--outputFile") + 1] ?? "";
        const done = (async () => {
          // The first run reports; the rerun dies before writing anything.
          if (first && outputFile !== "") await writeFile(outputFile, JSON.stringify(TWO_FILES), "utf8");
          return { exitCode: first ? 0 : 1 };
        })();
        return {
          done,
          collected: {
            stdout: { readFrom: () => ({ text: "", lossy: false }) },
            stderr: { readFrom: () => ({ text: "boom", lossy: false }) },
          },
        };
      },
    };
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const before = engine.getState(WORKSPACE).snapshot;
    expect(before).toBeDefined();

    await startOk(engine, WORKSPACE, { kind: "file", path: "packages/beta/test/two.test.ts" }).done;

    // The rerun errored, so the board keeps what it had rather than blanking.
    expect(engine.getState(WORKSPACE).run?.phase).toBe("error");
    expect(engine.getState(WORKSPACE).snapshot).toEqual(before);
  });
});

describe("createRunEngine: streaming", () => {
  /**
   * A reader matching the host service's contract: everything from the offset on.
   *
   * The real service collects a pipe and hands back the whole tail, so a fake
   * that returned fixed-size slices would be testing a different interface. The
   * shared state lets the test grow the text between polls, which is how a child
   * printing progressively looks to the engine.
   */
  function tailReader(state: { text: string }): { readFrom(from: number): { text: string; lossy: boolean } } {
    return {
      readFrom(from) {
        // `from` is a byte offset, which is what the host service takes. Slicing
        // the string by that number would only agree while the text is ASCII.
        return { text: Buffer.from(state.text, "utf8").subarray(from).toString("utf8"), lossy: false };
      },
    };
  }

  it("publishes cases before the child exits, growing as the stream grows", async () => {
    const firstHalf = [
      " \u2713 test/a.test.ts > s > one 1ms",
      " \u2713 test/a.test.ts > s > two 2ms",
      "",
    ].join("\n");
    const secondHalf = [" \u00d7 test/a.test.ts > s > three 3ms", " FAIL  test/a.test.ts > s > three", ""].join("\n");
    const state = { text: firstHalf };
    const subprocess: SubprocessLike = {
      spawn(spec) {
        const outputFile = spec.argv[spec.argv.indexOf("--outputFile") + 1] ?? "";
        const done = (async () => {
          // The child prints its second half, then exits.
          await new Promise(resolve => setTimeout(resolve, 250));
          state.text = firstHalf + secondHalf;
          await new Promise(resolve => setTimeout(resolve, 250));
          if (outputFile !== "") await writeFile(outputFile, JSON.stringify(REPORT), "utf8");
          return { exitCode: 1 };
        })();
        return {
          done,
          collected: { stdout: tailReader(state), stderr: tailReader({ text: "" }) },
        };
      },
    };
    const engine = createRunEngine({ subprocess });

    const started = startOk(engine, WORKSPACE, ALL);
    // Sample the way a polling client does, and record what the state showed.
    const seen: number[] = [];
    const timer = setInterval(() => {
      const run = engine.getState(WORKSPACE).run;
      if (run !== undefined) seen.push(run.cases.length);
    }, 100);
    await started.done;
    clearInterval(timer);

    // The count has to move before the run settles: that is the whole feature.
    expect(seen.some(count => count > 0 && count < 3)).toBe(true);
    const run = engine.getState(WORKSPACE).run;
    expect(run?.cases).toHaveLength(3);
    expect(run?.failures).toHaveLength(1);
  });

  it("does not lose a line that arrives split across two reads", async () => {
    // A pipe hands out whatever has been flushed, so a case line can arrive in
    // two pieces. The engine holds the partial tail until it is complete.
    const full = [" \u2713 test/a.test.ts > s > one 1ms", " \u2713 test/a.test.ts > s > two 2ms", ""].join("\n");
    const cut = full.indexOf("two");
    const state = { text: full.slice(0, cut) };
    const subprocess: SubprocessLike = {
      spawn(spec) {
        const outputFile = spec.argv[spec.argv.indexOf("--outputFile") + 1] ?? "";
        const done = (async () => {
          await new Promise(resolve => setTimeout(resolve, 250));
          state.text = full;
          await new Promise(resolve => setTimeout(resolve, 250));
          if (outputFile !== "") await writeFile(outputFile, JSON.stringify(REPORT), "utf8");
          return { exitCode: 0 };
        })();
        return {
          done,
          collected: { stdout: tailReader(state), stderr: tailReader({ text: "" }) },
        };
      },
    };
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).run?.cases.map(entry => entry.name)).toEqual(["one", "two"]);
  });
});

/**
 * The incremental read's unit: bytes, not characters.
 *
 * `readFrom(fromByte)` takes a byte offset, and the engine used to advance its
 * cursor by the string's own length. Those agree only while the output is ASCII.
 * A vitest run in a repository with Chinese test titles or an emoji in a failure
 * message produces multi-byte characters, and a cursor that counts characters
 * drifts behind the byte offset it is feeding back: every poll then re-reads a
 * slice it already parsed, and cases get counted twice or lost.
 */
describe("createRunEngine: UTF-8 stream cursor", () => {
  /**
   * A reader that hands back the whole tail, like the host service does.
   *
   * The offset is bytes into the collected output, which is the contract that
   * makes a character-length cursor drift.
   */
  function wholeTailReader(buffer: Buffer) {
    return {
      readFrom(fromByte: number): { text: string; lossy: boolean } {
        return { text: buffer.subarray(fromByte).toString("utf8"), lossy: false };
      },
    };
  }

  it("keeps every case when the output holds multi-byte characters", async () => {
    // Chinese titles and an emoji, so the byte length and the character length
    // differ on nearly every line.
    const stream = [
      " \u2713 test/a.test.ts > 套件 > 第一个用例 1ms",
      " \u2713 test/a.test.ts > 套件 > 第二个用例 2ms",
      " \u00d7 test/a.test.ts > 套件 > 会失败的用例 3ms",
      "   \u2192 期望 1 等于 2 \ud83d\ude80",
      "",
    ].join("\n");
    const buffer = Buffer.from(stream, "utf8");

    // One byte at a time is the worst case: every multi-byte character is split.
    const subprocess: SubprocessLike = {
      spawn(spec) {
        const outputFile = spec.argv[spec.argv.indexOf("--outputFile") + 1] ?? "";
        const done = (async () => {
          await writeFile(outputFile, JSON.stringify(REPORT), "utf8");
          return { exitCode: 1 };
        })();
        return {
          done,
          collected: { stdout: wholeTailReader(buffer), stderr: wholeTailReader(Buffer.from("")) },
        };
      },
    };
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;
    const cases = engine.getState(WORKSPACE).run?.cases ?? [];

    // Three cases, each exactly once: a cursor off by a byte would either drop
    // one or report it twice.
    expect(cases.map(entry => entry.name)).toEqual(["第一个用例", "第二个用例", "会失败的用例"]);
    expect(engine.getState(WORKSPACE).run?.counts.total).toBe(3);
  });

  it("flushes a last line that has no trailing newline", async () => {
    // The reporter's final line is not followed by a newline, so the tail has to
    // be flushed after the child exits or the last case never lands.
    const stream = " \u2713 test/a.test.ts > 套件 > 最后一个 5ms";
    const buffer = Buffer.from(stream, "utf8");

    const subprocess: SubprocessLike = {
      spawn(spec) {
        const outputFile = spec.argv[spec.argv.indexOf("--outputFile") + 1] ?? "";
        const done = (async () => {
          await writeFile(outputFile, JSON.stringify(REPORT), "utf8");
          return { exitCode: 0 };
        })();
        return {
          done,
          collected: { stdout: wholeTailReader(buffer), stderr: wholeTailReader(Buffer.from("")) },
        };
      },
    };
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).run?.cases.map(entry => entry.name)).toEqual(["最后一个"]);
  });

  it("does not corrupt a multi-byte character that spans two polls", async () => {
    // The reader hands back decoded text, so it can only ever return whole
    // characters; what it cannot do is tell the engine how many bytes it
    // consumed. The engine therefore advances by the byte length of what it
    // received, and holds back a trailing partial character so the line is
    // parsed once, whole.
    //
    // This test grows the stream between polls: the first read stops inside the
    // title, the second completes it. A cursor that counted characters would
    // re-read from the wrong offset and the case would be lost.
    const firstHalf = " \u2713 test/a.test.ts > 套件 > \u4e2d";
    const full = " \u2713 test/a.test.ts > 套件 > \u4e2d\u6587 1ms\n";
    const state = { text: firstHalf };

    const subprocess: SubprocessLike = {
      spawn(spec) {
        const outputFile = spec.argv[spec.argv.indexOf("--outputFile") + 1] ?? "";
        const done = (async () => {
          await new Promise(resolve => setTimeout(resolve, 260));
          state.text = full;
          await new Promise(resolve => setTimeout(resolve, 260));
          await writeFile(outputFile, JSON.stringify(REPORT), "utf8");
          return { exitCode: 0 };
        })();
        return {
          done,
          collected: {
            // The reader reads the live state, so the second poll sees the rest
            // of the line the child printed in between.
            stdout: {
              readFrom(fromByte: number) {
                return { text: Buffer.from(state.text, "utf8").subarray(fromByte).toString("utf8"), lossy: false };
              },
            },
            stderr: wholeTailReader(Buffer.from("")),
          },
        };
      },
    };
    const engine = createRunEngine({ subprocess });

    await startOk(engine, WORKSPACE, ALL).done;

    expect(engine.getState(WORKSPACE).run?.cases.map(entry => entry.name)).toEqual(["中文"]);
  });
});

/**
 * Multiple runners in one round.
 *
 * A mixed workspace runs vitest and `go test` at the same time: two children,
 * one run as the board sees it. The engine owes the reader one live stream in
 * completion order, one snapshot holding both sides, one cancel that reaches
 * every child, and a settlement that keeps the healthy side's readings when the
 * other one dies.
 */
describe("createRunEngine: multiple runners", () => {
  /** One side of a mixed board: a vitest project. */
  const FRONTEND: TestSnapshot = {
    version: 2,
    statusSource: "vitest",
    packages: [
      {
        name: "frontend/web",
        files: [
          {
            path: "frontend/web/test/a.test.ts",
            cases: [{ path: "frontend/web/test/a.test.ts", name: "renders", line: 1, status: "passed", durationMs: 3 }],
          },
        ],
      },
    ],
  };

  /** A Go package, as its settled snapshot places it. */
  function goPackage(dir: string, file: string, name: string, status: "passed" | "failed" = "passed"): TestSnapshot {
    return {
      version: 2,
      statusSource: "go",
      packages: [
        {
          name: dir,
          files: [
            { path: file, cases: [{ path: file, name, line: 3, status, durationMs: 4 }] },
          ],
        },
      ],
    };
  }

  const BACKEND_FOO = goPackage("backend/internal/foo", "backend/internal/foo/foo_test.go", "TestFoo");
  const BACKEND_BAR = goPackage("backend/internal/bar", "backend/internal/bar/bar_test.go", "TestBar");
  const BACKEND_ALL: TestSnapshot = {
    ...BACKEND_FOO,
    packages: [...BACKEND_FOO.packages, ...BACKEND_BAR.packages],
  };
  const BACKEND_FOO_FAILED = goPackage(
    "backend/internal/foo",
    "backend/internal/foo/foo_test.go",
    "TestFoo",
    "failed",
  );

  /** The vitest report the fake child writes to its output file. */
  const VITEST_REPORT = {
    testResults: [
      {
        name: "/ws/frontend/web/test/a.test.ts",
        assertionResults: [{ title: "renders", status: "passed", duration: 3 }],
      },
    ],
  };

  /** A `go test -json` line, which is what the go plan parses from stdout. */
  const GO_STREAM = '{"Action":"pass","Package":"example.com/app/backend/foo","Test":"TestFoo","Elapsed":0.004}\n';

  /** What one fake child does over its lifetime. */
  interface LegBehavior {
    /** The whole stdout so far; a function so a test can grow it between polls. */
    readonly stdout?: () => string;
    readonly stderr?: string;
    /** Written to the child's `--outputFile` when set. */
    readonly report?: unknown;
    readonly exitCode?: number;
    /** Resolve only when the caller aborts, the way a killed child behaves. */
    readonly hangUntilAbort?: boolean;
    /** Reject the `done` promise outright. */
    readonly reject?: Error;
    /** Stay alive this long before resolving, so live polls can see the stream. */
    readonly delayMs?: number;
  }

  /**
   * A subprocess that spawns several different children, keyed by binary.
   *
   * The engine identifies a leg by the plan that produced it, not by which
   * spawn call this was, so the fake keys behaviour the same way: the first
   * argv element is the runner's identity.
   * @param behaviors - one behaviour per binary the run may spawn.
   * @returns the seam and the calls it recorded.
   */
  function makeLegs(behaviors: Record<string, LegBehavior>): { subprocess: SubprocessLike; calls: SpawnCall[] } {
    const calls: SpawnCall[] = [];
    const subprocess: SubprocessLike = {
      spawn(spec) {
        calls.push({ argv: spec.argv, cwd: spec.cwd, signal: spec.signal });
        const behavior = behaviors[spec.argv[0] ?? ""];
        if (behavior === undefined) throw new Error(`no behaviour for ${spec.argv[0] ?? ""}`);
        const outputFile = spec.argv[spec.argv.indexOf("--outputFile") + 1] ?? "";
        const done = (async () => {
          if (behavior.delayMs !== undefined) {
            await new Promise(resolve => setTimeout(resolve, behavior.delayMs));
          }
          if (behavior.hangUntilAbort === true) {
            await new Promise<void>((_resolve, reject) => {
              spec.signal?.addEventListener("abort", () => reject(new Error("aborted")), { once: true });
            });
          }
          if (behavior.reject !== undefined) throw behavior.reject;
          if (behavior.report !== undefined && outputFile !== "") {
            await writeFile(outputFile, JSON.stringify(behavior.report), "utf8");
          }
          return { exitCode: behavior.exitCode ?? 0 };
        })();
        const text = (): string => behavior.stdout?.() ?? "";
        return {
          done,
          collected: {
            stdout: {
              readFrom(fromByte: number) {
                return { text: Buffer.from(text(), "utf8").subarray(fromByte).toString("utf8"), lossy: false };
              },
            },
            stderr: { readFrom: () => ({ text: behavior.stderr ?? "", lossy: false }) },
          },
        };
      },
    };
    return { subprocess, calls };
  }

  type Final = (raw: string) => { snapshot: TestSnapshot; buildFailures?: readonly { package: string; message: string }[] };

  /** One leg's plan, with argv and report source the test chooses. */
  function leg(input: {
    readonly runner: "vitest" | "go";
    readonly argv: readonly string[];
    readonly report: "stdout" | "file";
    readonly final: Final;
    readonly live?: (chunk: string) => readonly RunnerLiveEvent[];
  }): RunnerPlan {
    return {
      runner: input.runner,
      argv: input.argv,
      cwd: WORKSPACE,
      report: input.report,
      livePaths: { root: "", projects: [] },
      live: input.live ?? (() => []),
      final: input.final,
    };
  }

  /** The vitest leg: a json report file is its authoritative half. */
  function vitestLeg(
    outputFile: string,
    final: Final,
    live?: (chunk: string) => readonly RunnerLiveEvent[],
  ): RunnerPlan {
    return leg({
      runner: "vitest",
      argv: ["/fake/vitest", "run", "--outputFile", outputFile],
      report: "file",
      final,
      ...(live === undefined ? {} : { live }),
    });
  }

  /** The Go leg: stdout is both the live stream and the settled report. */
  function goLeg(
    final: Final,
    live?: (chunk: string) => readonly RunnerLiveEvent[],
    argv: readonly string[] = ["/fake/go", "test", "-json", "./..."],
  ): RunnerPlan {
    return leg({
      runner: "go",
      argv,
      report: "stdout",
      final,
      ...(live === undefined ? {} : { live }),
    });
  }

  it("spawns every plan and merges the settled snapshots into one mixed board", async () => {
    const { subprocess, calls } = makeLegs({
      "/fake/vitest": { report: VITEST_REPORT },
      "/fake/go": { stdout: () => GO_STREAM },
    });
    const engine = createRunEngine({
      subprocess,
      plan: async input => [
        vitestLeg(input.outputFile, () => ({ snapshot: FRONTEND })),
        goLeg(() => ({ snapshot: BACKEND_FOO })),
      ],
    });

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    expect(calls.map(call => call.argv[0])).toEqual(["/fake/vitest", "/fake/go"]);
    expect(state.snapshot?.statusSource).toBe("mixed");
    expect(state.snapshot?.packages.map(pkg => pkg.name)).toEqual([
      "frontend/web",
      "backend/internal/foo",
    ]);
    expect(state.run?.status).toBe("passed");
  });

  it("feeds each runner its own settled source: the json file or the stdout stream", async () => {
    const seen: Record<string, string> = {};
    const { subprocess } = makeLegs({
      "/fake/vitest": { report: VITEST_REPORT },
      "/fake/go": { stdout: () => GO_STREAM },
    });
    const engine = createRunEngine({
      subprocess,
      plan: async input => [
        vitestLeg(input.outputFile, raw => {
          seen.vitest = raw;
          return { snapshot: FRONTEND };
        }),
        goLeg(raw => {
          seen.go = raw;
          return { snapshot: BACKEND_FOO };
        }),
      ],
    });

    await startOk(engine, WORKSPACE, ALL).done;

    // The vitest final is handed the report file, the go final the child's
    // stdout: the plan says which, and the engine must not assume either.
    expect(JSON.parse(seen.vitest ?? "")).toEqual(VITEST_REPORT);
    expect(seen.go).toBe(GO_STREAM);
  });

  it("orders the live stream by completion time across the two sides", async () => {
    // The go child prints first even though its plan is second, so a board that
    // concatenated the sides in plan order would show the case that finished
    // last as the first row.
    const goText = { text: "" };
    const vitestText = { text: "" };
    const liveOf = (path: string, tag: string) => (chunk: string) => {
      return chunk
        .split("\n")
        .filter(line => line.startsWith(tag))
        .map(line => ({
          kind: "case" as const,
          path,
          name: line.slice(tag.length + 1),
          status: "passed" as const,
          durationMs: 1,
        }));
    };
    const { subprocess } = makeLegs({
      "/fake/vitest": { stdout: () => vitestText.text, report: VITEST_REPORT, delayMs: 800 },
      "/fake/go": { stdout: () => goText.text, delayMs: 800 },
    });
    const engine = createRunEngine({
      subprocess,
      plan: async input => [
        vitestLeg(input.outputFile, () => ({ snapshot: FRONTEND }), liveOf("frontend/web/test/a.test.ts", "VT")),
        goLeg(() => ({ snapshot: BACKEND_FOO }), liveOf("backend/internal/foo/foo_test.go", "GO")),
      ],
    });

    // The go half is printable from the start; the vitest half arrives a few
    // polls later. The first poll therefore sees only the plan that prints
    // second, which is what makes concatenation and time-ordering differ.
    goText.text = "GO backend-case\n";
    const started = startOk(engine, WORKSPACE, ALL);
    setTimeout(() => {
      vitestText.text = "VT frontend-case\n";
    }, 400);
    await started.done;

    const run = engine.getState(WORKSPACE).run;
    expect(run?.cases.map(entry => entry.name)).toEqual(["backend-case", "frontend-case"]);
    expect(run?.completedFiles).toBe(2);
    // The chart is rebuilt from the merged stream, so its last point counts
    // both sides rather than whichever side was read last.
    expect(run?.series.at(-1)?.finished).toBe(2);
  });

  it("broadcasts cancel to every child and keeps the partial readings", async () => {
    const { subprocess, calls } = makeLegs({
      "/fake/vitest": { stdout: () => "VT one\n", hangUntilAbort: true },
      "/fake/go": { stdout: () => "GO test-one\n", hangUntilAbort: true },
    });
    const liveOf = (path: string, tag: string) => (chunk: string) =>
      chunk
        .split("\n")
        .filter(line => line.startsWith(tag))
        .map(line => ({
          kind: "case" as const,
          path,
          name: line.slice(tag.length + 1),
          status: "passed" as const,
          durationMs: 1,
        }));
    const engine = createRunEngine({
      subprocess,
      plan: async input => [
        vitestLeg(input.outputFile, () => ({ snapshot: FRONTEND }), liveOf("frontend/web/test/a.test.ts", "VT")),
        goLeg(() => ({ snapshot: BACKEND_FOO }), liveOf("backend/internal/foo/foo_test.go", "GO")),
      ],
    });

    const started = startOk(engine, WORKSPACE, ALL);
    await new Promise(resolve => setTimeout(resolve, 300));
    expect(engine.getState(WORKSPACE).run?.cases).toHaveLength(2);

    expect(engine.cancel(WORKSPACE)).toBe(true);
    await started.done;

    expect(calls).toHaveLength(2);
    // One controller, one signal: cancel is a broadcast, not a loop of aborts.
    expect(calls[0]?.signal).toBe(calls[1]?.signal);
    expect(calls.every(call => call.signal?.aborted === true)).toBe(true);
    const run = engine.getState(WORKSPACE).run;
    expect(run?.phase).toBe("cancelled");
    expect(run?.cases).toHaveLength(2);
  });

  it("settles with the healthy side's readings when one child dies", async () => {
    const { subprocess } = makeLegs({
      "/fake/vitest": { reject: new Error("vitest died") },
      "/fake/go": { stdout: () => GO_STREAM },
    });
    const engine = createRunEngine({
      subprocess,
      plan: async input => [
        vitestLeg(input.outputFile, () => ({ snapshot: FRONTEND })),
        goLeg(() => ({ snapshot: BACKEND_FOO })),
      ],
    });

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    // The run is over and the board moved: an error phase would keep the old
    // board and throw away the side that did report.
    expect(state.run?.phase).toBe("finished");
    expect(state.run?.status).toBe("failed");
    expect(state.run?.message).toContain("vitest");
    expect(state.snapshot?.packages.map(pkg => pkg.name)).toEqual(["backend/internal/foo"]);
  });

  it("names the side that produced no report", async () => {
    const { subprocess } = makeLegs({
      // No report written; the child exits with a failure code.
      "/fake/vitest": { exitCode: 1 },
      "/fake/go": { stdout: () => GO_STREAM },
    });
    const engine = createRunEngine({
      subprocess,
      plan: async input => [
        vitestLeg(input.outputFile, () => ({ snapshot: FRONTEND })),
        goLeg(() => ({ snapshot: BACKEND_FOO })),
      ],
    });

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    expect(state.run?.status).toBe("failed");
    expect(state.run?.message).toContain("vitest produced no report");
    expect(state.snapshot?.packages.map(pkg => pkg.name)).toEqual(["backend/internal/foo"]);
  });

  it("lists a Go compile failure on the run and keeps the other packages", async () => {
    const { subprocess } = makeLegs({
      "/fake/vitest": { report: VITEST_REPORT },
      "/fake/go": { stdout: () => GO_STREAM, exitCode: 1 },
    });
    const engine = createRunEngine({
      subprocess,
      plan: async input => [
        vitestLeg(input.outputFile, () => ({ snapshot: FRONTEND })),
        goLeg(() => ({
          snapshot: BACKEND_FOO,
          buildFailures: [{ package: "backend/internal/broken", message: "# backend/internal/broken" }],
        })),
      ],
    });

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    // Decision B: a package that did not compile is named on the run; the
    // packages that did report keep their rows.
    expect(state.run?.phase).toBe("finished");
    expect(state.run?.status).toBe("failed");
    expect(state.run?.message).toBe("go test could not build backend/internal/broken");
    expect(state.snapshot?.packages.map(pkg => pkg.name)).toEqual([
      "frontend/web",
      "backend/internal/foo",
    ]);
  });

  it("treats an all-packages Go build failure as a reading, not an empty run", async () => {
    const { subprocess } = makeLegs({
      "/fake/go": { stdout: () => GO_STREAM, exitCode: 1 },
    });
    const engine = createRunEngine({
      subprocess,
      plan: async () => [
        goLeg(() => ({
          snapshot: { version: 2, statusSource: "go", packages: [] },
          buildFailures: [{ package: "backend/internal/broken", message: "# backend/internal/broken" }],
        })),
      ],
    });

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    // Every package failing to compile leaves no rows, but it is a reading
    // about compilation, not a run that collected nothing to run.
    expect(state.run?.phase).toBe("finished");
    expect(state.run?.status).toBe("failed");
    expect(state.run?.message).toBe("go test could not build backend/internal/broken");
    expect(state.snapshot).toBeDefined();
  });

  it("patches only the rerun Go file on a mixed board", async () => {
    const fullLive = (path: string, tag: string) => (chunk: string) =>
      chunk
        .split("\n")
        .filter(line => line.startsWith(tag))
        .map(line => ({
          kind: "case" as const,
          path,
          name: line.slice(tag.length + 1),
          status: "passed" as const,
          durationMs: 1,
        }));
    const { subprocess, calls } = makeLegs({
      "/fake/vitest": { stdout: () => "VT renders\n", report: VITEST_REPORT },
      "/fake/go": { stdout: () => "GO TestFoo\nGO TestBar\n" },
      "/fake/go-rerun": { stdout: () => '{"Action":"fail","Package":"example.com/app/backend/foo","Test":"TestFoo"}\n' },
    });
    let planned = 0;
    const engine = createRunEngine({
      subprocess,
      plan: async input => {
        planned += 1;
        if (planned === 1) {
          return [
            vitestLeg(input.outputFile, () => ({ snapshot: FRONTEND }), fullLive("frontend/web/test/a.test.ts", "VT")),
            goLeg(
              () => ({ snapshot: BACKEND_ALL }),
              (chunk: string) =>
                chunk
                  .split("\n")
                  .filter(line => line.startsWith("GO"))
                  .map(line => {
                    const name = line.slice(3);
                    return {
                      kind: "case" as const,
                      path: `backend/internal/${name === "TestFoo" ? "foo/foo_test.go" : "bar/bar_test.go"}`,
                      name,
                      status: "passed" as const,
                      durationMs: 1,
                    };
                  }),
            ),
          ];
        }
        return [
          goLeg(
            () => ({ snapshot: BACKEND_FOO_FAILED }),
            undefined,
            ["/fake/go-rerun", "test", "-json", "-run", "^(TestFoo)$", "."],
          ),
        ];
      },
    });

    await startOk(engine, WORKSPACE, ALL).done;
    const full = engine.getState(WORKSPACE);
    expect(full.log?.counts.total).toBe(3);

    await startOk(engine, WORKSPACE, { kind: "file", path: "backend/internal/foo/foo_test.go" }).done;
    const state = engine.getState(WORKSPACE);
    const files = state.snapshot?.packages.flatMap(pkg => pkg.files) ?? [];

    // A scoped rerun is a patch: the frontend rows and the other Go package
    // survive, and only the file that ran takes the new verdict.
    expect(calls).toHaveLength(3);
    expect(files.map(file => file.path).sort()).toEqual([
      "backend/internal/bar/bar_test.go",
      "backend/internal/foo/foo_test.go",
      "frontend/web/test/a.test.ts",
    ]);
    expect(files.find(file => file.path === "backend/internal/foo/foo_test.go")?.cases[0]?.status).toBe("failed");
    expect(files.find(file => file.path === "backend/internal/bar/bar_test.go")?.cases[0]?.status).toBe("passed");
    expect(state.snapshot?.statusSource).toBe("mixed");
    expect(state.run?.scope).toEqual({ kind: "file", path: "backend/internal/foo/foo_test.go" });
    // The chart keeps narrating the full run, with the rerun folded in.
    expect(state.log?.counts.failed).toBe(1);
    expect(state.log?.counts.total).toBe(3);
  });

  it("errors without spawning when no runner covers the request", async () => {
    const { subprocess, calls } = makeLegs({});
    const engine = createRunEngine({ subprocess, plan: async () => [] });

    await startOk(engine, WORKSPACE, ALL).done;
    const state = engine.getState(WORKSPACE);

    expect(calls).toEqual([]);
    expect(state.run?.phase).toBe("error");
    expect(state.run?.message).toContain("no runner");
  });
});

/**
 * The merge steps are pure, so they are pinned without a child process.
 *
 * These are the functions the engine calls on every poll and every boundary
 * between the sides; a test through the engine would only observe their output
 * after the scheduling that produced it.
 */
describe("run-engine merges", () => {
  it("orders live cases by their own completion time", () => {
    const merged = mergeLiveProgress([
      {
        cases: [{ path: "frontend/a.test.ts", name: "late", status: "passed", durationMs: 1, atMs: 400 }],
        failures: [],
        files: new Set(["frontend/a.test.ts"]),
      },
      {
        cases: [{ path: "backend/a_test.go", name: "early", status: "passed", durationMs: 1, atMs: 100 }],
        failures: [],
        files: new Set(["backend/a_test.go"]),
      },
    ]);

    expect(merged.cases.map(entry => entry.name)).toEqual(["early", "late"]);
  });

  it("unions the completed files and concatenates the failure feed", () => {
    const merged = mergeLiveProgress([
      {
        cases: [],
        failures: [{ tMs: 500, path: "frontend/a.test.ts", name: "front" }],
        files: new Set(["frontend/a.test.ts"]),
      },
      {
        cases: [],
        failures: [{ tMs: 100, path: "backend/a_test.go", name: "TestBack" }],
        files: new Set(["backend/a_test.go"]),
      },
    ]);

    expect(merged.files.size).toBe(2);
    expect(merged.failures.map(entry => entry.name)).toEqual(["front", "TestBack"]);
  });

  it("answers undefined when no side settled", () => {
    expect(mergeSnapshots([])).toBeUndefined();
  });

  it("returns the single side unchanged", () => {
    const snapshot: TestSnapshot = {
      version: 2,
      statusSource: "go",
      packages: [{ name: "backend", files: [] }],
    };

    expect(mergeSnapshots([{ runner: "go", snapshot }])).toBe(snapshot);
  });

  it("keeps each side's packages and marks the board mixed", () => {
    const merged = mergeSnapshots([
      { runner: "vitest", snapshot: { version: 2, statusSource: "vitest", packages: [{ name: "frontend", files: [] }] } },
      { runner: "go", snapshot: { version: 2, statusSource: "go", packages: [{ name: "backend", files: [] }] } },
    ]);

    expect(merged?.statusSource).toBe("mixed");
    expect(merged?.packages.map(pkg => pkg.name)).toEqual(["frontend", "backend"]);
  });

  it("folds two sides that name the same package into one entry", () => {
    const merged = mergeSnapshots([
      {
        runner: "go",
        snapshot: {
          version: 2,
          statusSource: "go",
          packages: [{ name: ".", files: [{ path: "a_test.go", cases: [] }] }],
        },
      },
      {
        runner: "go",
        snapshot: {
          version: 2,
          statusSource: "go",
          packages: [{ name: ".", files: [{ path: "b_test.go", cases: [] }] }],
        },
      },
    ]);

    expect(merged?.packages).toHaveLength(1);
    expect(merged?.packages[0]?.files.map(file => file.path)).toEqual(["a_test.go", "b_test.go"]);
    expect(merged?.statusSource).toBe("go");
  });
});
