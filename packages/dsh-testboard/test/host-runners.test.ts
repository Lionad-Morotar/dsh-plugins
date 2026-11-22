/**
 * The runner seam: one round of tests behind one process plan.
 *
 * A workspace may hold a vitest suite, a Go module or both; the board should not
 * know which. These tests pin the three decisions that make that true: what a
 * plan promises (argv, cwd, where the report comes from, how to read the live
 * stream and the settled one), how a workspace is probed for runners, and how a
 * file-scoped run picks the runner that owns the file.
 *
 * The vitest half is a wrapper, not a rewrite: its live and settled parsers are
 * the same functions the engine already used, so the cases here check the seam,
 * not the reporter.
 */
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { liveSnapshotOf } from "../src/client/live.ts";
import type { TestSnapshot } from "../src/client/model.ts";
import { TEST_DECLARATION_PATTERN } from "../src/host/go.ts";
import { createResultsStore } from "../src/host/results-store.ts";
import { GO_REPORT_SUFFIX, importReports } from "../src/host/report-import.ts";
import { planRuns } from "../src/host/run-plan.ts";
import {
  createRunnerRunState,
  parseGoWorkUses,
  resolveRunners,
  selectRunners,
  type ResolvedRunners,
  type RunnerContext,
} from "../src/host/runners.ts";
import type { RunProgress } from "../src/shared.ts";

/** The recorded five-state stream, also the shape a cache hit replays. */
const SYNTH = readFileSync(new URL("./fixtures/go-synth.jsonl", import.meta.url), "utf8");

/**
 * The source the synthetic stream was produced from.
 *
 * The declaration table places every case on this file; the failure output names
 * its own lines, so both mappings are exercised by the same plan.
 */
const SYNTH_SOURCE = [
  "package probe",
  "",
  'import "testing"',
  "",
  'func TestPass(t *testing.T) { t.Log("hello log") }',
  'func TestFail(t *testing.T) { t.Fatal("boom 42") }',
  'func TestSkip(t *testing.T) { t.Skip("not today") }',
  "",
  "func TestSub(t *testing.T) {",
  '  t.Run("bad", func(t *testing.T) { t.Fatal("child down") })',
  "}",
].join("\n");

/** A package whose compiler output arrives as a package-level failure. */
const BROKEN = [
  { Time: "2026-11-22T10:00:00Z", Action: "start", Package: "probe/broken" },
  { Time: "2026-11-22T10:00:00Z", Action: "output", Package: "probe/broken", Output: "# probe/broken\n" },
  {
    Time: "2026-11-22T10:00:00Z",
    Action: "output",
    Package: "probe/broken",
    Output: "./broken.go:3:2: undefined: missing\n",
    OutputType: "error",
  },
  {
    Time: "2026-11-22T10:00:00Z",
    Action: "fail",
    Package: "probe/broken",
    Elapsed: 0,
    FailedBuild: "probe/broken",
  },
]
  .map(event => JSON.stringify(event))
  .join("\n");

const roots: string[] = [];

/** A throwaway directory that is removed after the test. */
function tempRoot(): string {
  const root = mkdtempSync(join(tmpdir(), "dsh-testboard-runners-"));
  roots.push(root);
  return root;
}

afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

/** Write one file, creating the directories it needs. */
function put(root: string, rel: string, text: string): string {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text, "utf8");
  return file;
}

/** A PATH holding an executable `go`, plus the environment that points at it. */
function fakeGo(): { readonly path: string; readonly env: NodeJS.ProcessEnv } {
  const directory = join(tempRoot(), "bin");
  mkdirSync(directory, { recursive: true });
  const path = join(directory, "go");
  writeFileSync(path, "#!/bin/sh\nexit 0\n", "utf8");
  chmodSync(path, 0o755);
  return { path, env: { ...process.env, PATH: directory } };
}

/** A PATH with nothing on it, so the Go probe is honestly empty. */
function emptyEnv(): NodeJS.ProcessEnv {
  return { PATH: join(tempRoot(), "no-such-bin") };
}

/** Give a workspace the local vitest binary the board runs. */
function withVitest(root: string): string {
  put(root, "node_modules/.bin/vitest", "");
  return join(root, "node_modules", ".bin", "vitest");
}

/** One Go module rooted at `rel`, with its `go.mod` first line. */
function withGoModule(root: string, rel: string, module: string): string {
  put(root, join(rel, "go.mod"), `module ${module}\n\ngo 1.22\n`);
  return join(root, rel);
}

/** A runner context over a workspace, with file reads backed by literals. */
function contextOf(
  workspace: string,
  files: Readonly<Record<string, string>> = {},
  dirs: Readonly<Record<string, readonly string[]>> = {},
): RunnerContext {
  return {
    workspace,
    state: createRunnerRunState(),
    fileTextOf: path => files[path],
    testFilesOf: dir => dirs[dir] ?? [],
  };
}

const OUTPUT = "/tmp/dsh-testboard-report.json";

describe("parseGoWorkUses", () => {
  it("reads single-line and block use directives, comments and quotes included", () => {
    const text = [
      "go 1.22",
      "",
      "use ./backend",
      "use (",
      "  ./tools // a nested module",
      '  "./quoted"',
      ")",
      "",
    ].join("\n");

    expect(parseGoWorkUses(text)).toEqual(["./backend", "./tools", "./quoted"]);
  });
});

describe("resolveRunners", () => {
  it("finds vitest alone in a pure JavaScript workspace", async () => {
    const root = tempRoot();
    const binary = withVitest(root);
    put(root, "vitest.config.ts", "export default {}");

    const runners = await resolveRunners(root, { env: emptyEnv() });

    expect(runners.vitest?.binary).toBe(binary);
    expect(runners.go).toBeUndefined();
  });

  it("finds a root go.mod and the binary on PATH", async () => {
    const root = tempRoot();
    withGoModule(root, "", "example.com/probe");
    const go = fakeGo();

    const runners = await resolveRunners(root, { env: go.env });

    expect(runners.vitest).toBeUndefined();
    expect(runners.go).toEqual({
      binary: go.path,
      modules: [{ path: "example.com/probe", root }],
    });
  });

  it("reads modules from go.work instead of the workspace root", async () => {
    const root = tempRoot();
    const backend = withGoModule(root, "backend", "example.com/app/backend");
    put(root, "go.work", "go 1.22\n\nuse ./backend\n");
    const go = fakeGo();

    const runners = await resolveRunners(root, { env: go.env });

    expect(runners.go?.modules).toEqual([{ path: "example.com/app/backend", root: backend }]);
  });

  it("refuses a go module the machine cannot run", async () => {
    const root = tempRoot();
    withGoModule(root, "", "example.com/probe");

    const runners = await resolveRunners(root, { env: emptyEnv() });

    // Presence of a go.mod is not a runner: the gate must not accept a run the
    // host cannot spawn.
    expect(runners.go).toBeUndefined();
  });

  it("answers nothing in a workspace with neither runner", async () => {
    const runners = await resolveRunners(tempRoot(), { env: emptyEnv() });

    expect(runners.vitest).toBeUndefined();
    expect(runners.go).toBeUndefined();
  });
});

describe("selectRunners", () => {
  const backend = { path: "example.com/app/backend", root: "/ws/backend" };
  const mixed: ResolvedRunners = {
    vitest: { binary: "/ws/node_modules/.bin/vitest", projects: [{ directory: "/ws/frontend/apps" }] },
    go: { binary: "/usr/local/bin/go", modules: [backend] },
  };

  it("selects every runner for a full run", () => {
    const selection = selectRunners(mixed, { kind: "all" }, "/ws");

    expect(selection.map(entry => entry.runner)).toEqual(["vitest", "go"]);
  });

  it("hands a backend file to the Go module that owns it", () => {
    const selection = selectRunners(mixed, { kind: "file", path: "backend/internal/probe/a_test.go" }, "/ws");

    expect(selection).toHaveLength(1);
    expect(selection[0]?.runner).toBe("go");
    expect(selection[0]?.runner === "go" ? selection[0].modules : []).toEqual([backend]);
  });

  it("hands a frontend file to its vitest member", () => {
    const selection = selectRunners(mixed, { kind: "file", path: "frontend/apps/test/one.test.ts" }, "/ws");

    expect(selection).toHaveLength(1);
    expect(selection[0]?.runner).toBe("vitest");
  });

  it("prefers an explicit vitest member over a Go module that happens to contain it", () => {
    const both: ResolvedRunners = {
      vitest: { binary: "/ws/node_modules/.bin/vitest", projects: [{ directory: "/ws/frontend/apps" }] },
      go: { binary: "/usr/local/bin/go", modules: [{ path: "example.com/app", root: "/ws" }] },
    };

    const selection = selectRunners(both, { kind: "file", path: "frontend/apps/test/one.test.ts" }, "/ws");

    // A member's own config is the stronger ownership signal: a root go.mod can
    // cover the whole tree without every file in it being Go.
    expect(selection[0]?.runner).toBe("vitest");
  });

  it("refuses a file no runner owns in a Go-only workspace", () => {
    const goOnly: ResolvedRunners = { vitest: undefined, go: mixed.go };

    expect(selectRunners(goOnly, { kind: "file", path: "frontend/apps/one.test.ts" }, "/ws")).toEqual([]);
  });
});

describe("planRuns", () => {
  it("plans both processes for a mixed full run", async () => {
    const root = tempRoot();
    const binaries = withVitest(root);
    put(root, "vitest.config.ts", "export default {}");
    const backend = withGoModule(root, "backend", "example.com/app/backend");
    put(root, "go.work", "go 1.22\n\nuse ./backend\n");
    const go = fakeGo();

    const plans = await planRuns({ workspace: root, scope: { kind: "all" }, outputFile: OUTPUT }, { env: go.env });

    expect(plans.map(plan => plan.runner)).toEqual(["vitest", "go"]);
    const vitest = plans[0];
    const golang = plans[1];
    expect(vitest?.argv[0]).toBe(binaries);
    // The authoritative vitest result is the json file the child writes; Go
    // streams it on stdout instead, and the engine must know which to read.
    expect(vitest?.report).toBe("file");
    expect(golang?.argv).toEqual([go.path, "test", "-json", "./..."]);
    expect(golang?.cwd).toBe(backend);
    expect(golang?.report).toBe("stdout");
  });

  it("plans one package's file as a Go run anchored on that file's functions", async () => {
    const root = tempRoot();
    withGoModule(root, "", "probe");
    const go = fakeGo();
    put(
      root,
      "internal/probe/a_test.go",
      [
        "package probe",
        "",
        'import "testing"',
        "",
        "func TestAlpha(t *testing.T) {}",
        "func TestBeta(t *testing.T) {}",
        "func helper() {}",
      ].join("\n"),
    );

    const plans = await planRuns(
      { workspace: root, scope: { kind: "file", path: "internal/probe/a_test.go" }, outputFile: OUTPUT },
      { env: go.env },
    );

    expect(plans).toHaveLength(1);
    const plan = plans[0];
    expect(plan?.runner).toBe("go");
    // cwd is the package so `.` names exactly the package under test; the filter
    // is the file's own declaration set, because `go test` filters by test name
    // and has no file filter.
    expect(plan?.cwd).toBe(join(root, "internal", "probe"));
    expect(plan?.argv).toEqual([go.path, "test", "-json", "-run", "^(TestAlpha|TestBeta)$", "."]);
  });

  it("filters a file with the same declaration rule that places its rows", async () => {
    const root = tempRoot();
    withGoModule(root, "", "probe");
    const go = fakeGo();
    const source = [
      "package probe",
      "",
      'import "testing"',
      "",
      "func TestPlain(t *testing.T) {}",
      "func FuzzInput(f *testing.F) {}",
      "func BenchmarkFast(b *testing.B) {}",
      "// func TestCommented(t *testing.T) {}",
      "\tfunc TestIndented(t *testing.T) {}",
      "func (s *suite) TestReceiver(t *testing.T) {}",
      "func helper(t *testing.T) {}",
    ].join("\n");
    put(root, "agree_test.go", source);

    const plans = await planRuns(
      { workspace: root, scope: { kind: "file", path: "agree_test.go" }, outputFile: OUTPUT },
      { env: go.env },
    );
    const plan = plans[0];
    if (plan === undefined) throw new Error("no go plan");

    // The filter applies go.ts's rule to the file, so it accepts exactly the
    // lines that rule accepts: test, fuzz and benchmark functions at column 0.
    const accepted = source
      .split("\n")
      .flatMap(line => TEST_DECLARATION_PATTERN.exec(line)?.[1] ?? []);
    expect(accepted).toEqual(["TestPlain", "FuzzInput", "BenchmarkFast"]);
    expect(plan.argv).toEqual([go.path, "test", "-json", "-run", "^(TestPlain|FuzzInput|BenchmarkFast)$", "."]);

    // The parser runs that same rule over the same file, so the accepted names
    // land on their declarations while the rejected shapes land on none. A
    // filter that drifted from the table would strand one of these rows.
    const raw = ["TestPlain", "FuzzInput", "BenchmarkFast", "TestCommented", "TestIndented", "TestReceiver", "helper"]
      .map(name => JSON.stringify({ Action: "pass", Package: "probe", Test: name, Elapsed: 0.01 }))
      .join("\n");
    const { snapshot } = plan.final(raw, contextOf(root, { "agree_test.go": source }, { "": ["agree_test.go"] }));
    const placed = new Map(
      snapshot.packages.flatMap(pkg =>
        pkg.files.flatMap(file => file.cases.map(entry => [entry.name, `${entry.path}:${entry.line}`] as const)),
      ),
    );
    expect(placed.get("TestPlain")).toBe("agree_test.go:5");
    expect(placed.get("FuzzInput")).toBe("agree_test.go:6");
    expect(placed.get("BenchmarkFast")).toBe("agree_test.go:7");
    for (const rejected of ["TestCommented", "TestIndented", "TestReceiver", "helper"]) {
      expect(placed.get(rejected)).toBe("unknown_test.go:0");
    }
  });

  it("leaves a pure vitest workspace on the vitest plan it always had", async () => {
    const root = tempRoot();
    withVitest(root);
    put(root, "vitest.config.ts", "export default {}");
    put(root, "test/one.test.ts", "");

    const plans = await planRuns(
      { workspace: root, scope: { kind: "file", path: "test/one.test.ts" }, outputFile: OUTPUT },
      { env: emptyEnv() },
    );

    expect(plans).toHaveLength(1);
    expect(plans[0]?.runner).toBe("vitest");
    expect(plans[0]?.argv).toContain("test/one.test.ts");
    expect(plans[0]?.livePaths).toEqual({ root: "", projects: [] });
  });

  it("plans nothing when the workspace has no runner", async () => {
    expect(await planRuns({ workspace: tempRoot(), scope: { kind: "all" }, outputFile: OUTPUT }, { env: emptyEnv() })).toEqual(
      [],
    );
  });
});

describe("runner live and settled parsing", () => {
  /** A planned vitest run over one root-config workspace. */
  async function vitestPlan(root: string) {
    const binary = withVitest(root);
    put(root, "vitest.config.ts", "export default {}");
    put(root, "test/one.test.ts", "");
    const plans = await planRuns(
      { workspace: root, scope: { kind: "all" }, outputFile: OUTPUT },
      { env: emptyEnv() },
    );
    const plan = plans[0];
    if (plan === undefined) throw new Error("no vitest plan");
    return { binary, plan };
  }

  /** A planned Go full run over one root module. */
  async function goPlan(root: string, env: NodeJS.ProcessEnv) {
    withGoModule(root, "", "probe");
    const plans = await planRuns({ workspace: root, scope: { kind: "all" }, outputFile: OUTPUT }, { env });
    const plan = plans[0];
    if (plan === undefined) throw new Error("no go plan");
    return plan;
  }

  it("reports a vitest case through the seam unchanged", async () => {
    const root = tempRoot();
    const { plan } = await vitestPlan(root);
    const ctx = contextOf(root);

    expect(plan.live(" ✓ test/one.test.ts > suite > adds up 2ms\n", ctx)).toEqual([
      { kind: "case", path: "test/one.test.ts", name: "adds up", status: "passed", durationMs: 2 },
    ]);
  });

  it("parses the vitest json report through the seam", async () => {
    const root = tempRoot();
    const { plan } = await vitestPlan(root);
    const ctx = contextOf(root, { "test/one.test.ts": "it('adds up', () => {})" });
    const raw = JSON.stringify({
      testResults: [
        {
          name: join(root, "test/one.test.ts"),
          assertionResults: [{ title: "adds up", status: "passed", duration: 2 }],
        },
      ],
    });

    const result = plan.final(raw, ctx);

    expect(result.snapshot.statusSource).toBe("vitest");
    expect(result.snapshot.packages.flatMap(pkg => pkg.files.flatMap(file => file.cases.map(entry => entry.name)))).toEqual([
      "adds up",
    ]);
  });

  it("maps a go case to its declared file through the seam", async () => {
    const root = tempRoot();
    const go = fakeGo();
    const plan = await goPlan(root, go.env);
    const ctx = contextOf(root, { "a_test.go": SYNTH_SOURCE }, { "": ["a_test.go"] });
    const chunk = [
      { Action: "run", Package: "probe", Test: "TestPass" },
      { Action: "pass", Package: "probe", Test: "TestPass", Elapsed: 0.5 },
    ]
      .map(event => JSON.stringify(event))
      .join("\n");

    expect(plan.live(chunk, ctx)).toEqual([
      { kind: "case", path: "a_test.go", name: "TestPass", status: "passed", durationMs: 500 },
    ]);
  });

  it("keeps the go live state across chunks, so a parent is not double-counted", async () => {
    const root = tempRoot();
    const go = fakeGo();
    const plan = await goPlan(root, go.env);
    const ctx = contextOf(root, { "a_test.go": SYNTH_SOURCE }, { "": ["a_test.go"] });

    plan.live(
      [
        { Action: "run", Package: "probe", Test: "TestSub" },
        { Action: "run", Package: "probe", Test: "TestSub/bad" },
        { Action: "fail", Package: "probe", Test: "TestSub/bad", Elapsed: 0.01 },
      ]
        .map(event => JSON.stringify(event))
        .join("\n"),
      ctx,
    );
    // The parent's aggregate event arrives in the next chunk; the run state the
    // plan shares is what lets the parser recognise it and stay silent.
    expect(plan.live(`${JSON.stringify({ Action: "fail", Package: "probe", Test: "TestSub", Elapsed: 0.01 })}\n`, ctx)).toEqual([]);
  });

  it("returns the go snapshot and the packages that did not build", async () => {
    const root = tempRoot();
    const go = fakeGo();
    const plan = await goPlan(root, go.env);
    const ctx = contextOf(root, { "a_test.go": SYNTH_SOURCE }, { "": ["a_test.go"] });

    const result = plan.final(`${SYNTH}\n${BROKEN}\n`, ctx);

    expect(result.snapshot.statusSource).toBe("go");
    const names = result.snapshot.packages.flatMap(pkg => pkg.files.flatMap(file => file.cases.map(entry => entry.name)));
    expect(names).toEqual(["TestPass", "TestFail", "TestSkip", "TestSub/ok", "TestSub/bad"]);
    // A package that does not compile has no cases; it is returned as a build
    // failure instead of being invented as a test row, and the other packages'
    // readings survive.
    expect(result.buildFailures?.map(failure => failure.package)).toEqual(["probe/broken"]);
  });
});

describe("importing a go report", () => {
  it("joins the history under its own suffix and carries its build failures", async () => {
    const root = tempRoot();
    withGoModule(root, "", "probe");
    put(root, "a_test.go", SYNTH_SOURCE);
    put(root, join("logs", "testboard", `run${GO_REPORT_SUFFIX}`), `${SYNTH}\n${BROKEN}\n`);

    const results = createResultsStore();
    const imported = await importReports(root, results, new Date("2026-11-22T10:00:00.000Z"));
    const latest = await results.latest(root);

    expect(imported).toBe(1);
    expect(latest?.snapshot.statusSource).toBe("go");
    expect(latest?.run.message).toContain("probe/broken");
    expect(latest?.run.cases.map(entry => entry.name)).toContain("TestFail");
  });
});

describe("live board source", () => {
  const settled: TestSnapshot = { version: 2, statusSource: "go", packages: [] };
  const run: RunProgress = {
    runId: "run-1",
    scope: { kind: "all" },
    status: "running",
    phase: "running",
    runNumber: 1,
    startedAt: "2026-11-22T00:00:00.000Z",
    elapsedMs: 1,
    completedFiles: 0,
    totalFiles: null,
    counts: { passed: 0, failed: 0, skipped: 0, total: 0 },
    series: [],
    failures: [],
    cases: [],
  };

  it("passes the settled reading's source through instead of claiming vitest", () => {
    expect(liveSnapshotOf(run, settled).statusSource).toBe("go");
  });

  it("falls back to the board's old label when nothing settled yet", () => {
    expect(liveSnapshotOf(run, undefined).statusSource).toBe("vitest");
  });
});
