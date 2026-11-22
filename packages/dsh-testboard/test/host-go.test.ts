/**
 * The Go seam: `go test -json` → live events and a settled snapshot.
 *
 * The two fixtures are real event streams, not hand-written approximations: one
 * from a passing package (also the shape a cache hit replays), one from a
 * throwaway module covering pass, fail, skip, a subtest and a package-level
 * failure. The compiler-error case is inline because the throwaway module did
 * not build that package in the recorded run.
 */
import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import type { TestCase, TestPackage } from "../src/client/model.ts";
import {
  createGoLiveState,
  modulePathOf,
  parseGoFinal,
  parseGoLive,
  type GoLiveEvent,
  type GoParseContext,
} from "../src/host/go.ts";

const WORKSPACE = "/ws";

const REAL = readFileSync(new URL("./fixtures/go-real.jsonl", import.meta.url), "utf8");
const SYNTH = readFileSync(new URL("./fixtures/go-synth.jsonl", import.meta.url), "utf8");

/**
 * The source the synthetic stream was produced from.
 *
 * Its line numbers are the ones the stream's `file:line:` prefixes name, so a
 * case placed from the output and one placed from the declaration table can be
 * told apart only where they actually differ: `TestSub/bad` reports line 10,
 * the `t.Run` inside `TestSub`, while the declaration sits on line 9.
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

/** Names, paths and line numbers of one package's declarations, in file order. */
const REAL_SOURCE = [
  "package datascope",
  "",
  'import "testing"',
  "",
  "func TestApplyAllIncludesTenant(t *testing.T) {}",
  "",
  "",
  "",
  "",
  "func TestApplyCustomDeptUsesArrayOverlap(t *testing.T) {}",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "func TestApplySelfUsesCreator(t *testing.T) {}",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "func TestApplyNoneRejects(t *testing.T) {}",
].join("\n");

const REAL_DIR = "backend/internal/infra/datascope";
const REAL_FILE = `${REAL_DIR}/apply_test.go`;

function contextOf(options: {
  readonly modules?: GoParseContext["modules"];
  readonly files?: Readonly<Record<string, string>>;
  readonly dirs?: Readonly<Record<string, readonly string[]>>;
  readonly onList?: (dir: string) => void;
}): GoParseContext {
  const files = options.files ?? {};
  const dirs = options.dirs ?? {};
  return {
    workspace: WORKSPACE,
    modules: options.modules ?? [{ path: "probe", root: `${WORKSPACE}/probe` }],
    fileTextOf: path => files[path],
    testFilesOf: dir => {
      options.onList?.(dir);
      return dirs[dir] ?? [];
    },
  };
}

function realContext(): GoParseContext {
  return contextOf({
    modules: [{ path: "gitee.com/ChinaLinks/86links-2027/backend", root: `${WORKSPACE}/backend` }],
    files: { [REAL_FILE]: REAL_SOURCE },
    dirs: { [REAL_DIR]: [REAL_FILE] },
  });
}

function synthContext(): GoParseContext {
  return contextOf({
    files: { "probe/a_test.go": SYNTH_SOURCE },
    dirs: { probe: ["probe/a_test.go"] },
  });
}

/** The part of a snapshot these assertions read, so a Go run need not claim vitest. */
interface SnapshotLike {
  readonly packages: readonly TestPackage[];
}

function casesOf(snapshot: SnapshotLike): TestCase[] {
  return snapshot.packages.flatMap(pkg => pkg.files.flatMap(file => file.cases));
}

function caseNames(snapshot: SnapshotLike): string[] {
  return casesOf(snapshot).map(entry => entry.name);
}

function onlyFile(snapshot: SnapshotLike): { path: string; cases: readonly TestCase[] } {
  const files = snapshot.packages.flatMap(pkg => pkg.files);
  expect(files).toHaveLength(1);
  return files[0] as { path: string; cases: readonly TestCase[] };
}

function onlyCase(snapshot: SnapshotLike, name: string): TestCase {
  const entry = casesOf(snapshot).find(candidate => candidate.name === name);
  if (entry === undefined) throw new Error(`no case named ${name}`);
  return entry;
}

describe("modulePathOf", () => {
  it("reads the module directive and skips comments", () => {
    expect(modulePathOf("// code generated\nmodule gitee.com/a/b\n\ngo 1.22\n")).toBe("gitee.com/a/b");
  });

  it("accepts a quoted module path", () => {
    expect(modulePathOf('module "example.com/x"\n')).toBe("example.com/x");
  });

  it("reports no module when the file has none", () => {
    expect(modulePathOf("go 1.22\n")).toBeUndefined();
  });
});

describe("parseGoFinal", () => {
  it("reads a real passing run, placed from the declaration table", () => {
    const snapshot = parseGoFinal(REAL, realContext());
    const file = onlyFile(snapshot);

    expect(snapshot.version).toBe(2);
    expect(snapshot.statusSource).toBe("go");
    expect(snapshot.workspace).toBe(WORKSPACE);
    expect(snapshot.packages).toHaveLength(1);
    expect(snapshot.packages[0]?.name).toBe(".");
    expect(file.path).toBe(REAL_FILE);
    expect(snapshot.buildFailures).toEqual([]);
    expect(caseNames(snapshot)).toEqual([
      "TestApplyAllIncludesTenant",
      "TestApplyCustomDeptUsesArrayOverlap",
      "TestApplySelfUsesCreator",
      "TestApplyNoneRejects",
    ]);
    expect(file.cases.map(entry => [entry.line, entry.status, entry.durationMs])).toEqual([
      [5, "passed", 0],
      [10, "passed", 0],
      [20, "passed", 0],
      [30, "passed", 0],
    ]);
    expect(file.cases[0]?.path).toBe(REAL_FILE);
  });

  it("maps the five states without double-counting a parent aggregate", () => {
    const snapshot = parseGoFinal(SYNTH, synthContext());
    const file = onlyFile(snapshot);

    expect(file.path).toBe("probe/a_test.go");
    expect(caseNames(snapshot)).toEqual([
      "TestPass",
      "TestFail",
      "TestSkip",
      "TestSub/ok",
      "TestSub/bad",
    ]);
    expect(caseNames(snapshot)).not.toContain("TestSub");
    expect(file.cases.map(entry => entry.status)).toEqual([
      "passed",
      "failed",
      "skipped",
      "passed",
      "failed",
    ]);
    // A subtest inherits its parent's declaration, but its own output line is
    // the precise one and wins.
    expect(onlyCase(snapshot, "TestSub/ok").line).toBe(9);
    expect(onlyCase(snapshot, "TestSub/bad").line).toBe(10);
    expect(onlyCase(snapshot, "TestPass").line).toBe(5);
    expect(onlyCase(snapshot, "TestFail").line).toBe(6);
    expect(onlyCase(snapshot, "TestSkip").line).toBe(7);
    expect(onlyCase(snapshot, "TestFail").message).toContain("boom 42");
    expect(onlyCase(snapshot, "TestSub/bad").message).toContain("child down");
    // A skip reason is not a failure detail; the row stays clean.
    expect(onlyCase(snapshot, "TestSkip").message).toBeUndefined();
    // The package's own fail is the aggregate of its cases, not a build error.
    expect(snapshot.buildFailures).toEqual([]);
  });

  it("attributes a package that did not compile and keeps the other packages", () => {
    const broken = [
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
        Action: "output",
        Package: "probe/broken",
        Output: "FAIL\tprobe/broken [build failed]\n",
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

    const snapshot = parseGoFinal(`${SYNTH}\n${broken}\n`, synthContext());

    expect(caseNames(snapshot)).toHaveLength(5);
    expect(snapshot.buildFailures).toHaveLength(1);
    expect(snapshot.buildFailures[0]?.package).toBe("probe/broken");
    expect(snapshot.buildFailures[0]?.message).toContain("undefined: missing");
    expect(snapshot.buildFailures[0]?.message).not.toContain("# probe/broken");
  });

  it("converts elapsed seconds to milliseconds", () => {
    const raw = [
      { Time: "2026-11-22T10:00:00Z", Action: "run", Package: "probe", Test: "TestPass" },
      { Time: "2026-11-22T10:00:00Z", Action: "pass", Package: "probe", Test: "TestPass", Elapsed: 1.234 },
    ]
      .map(event => JSON.stringify(event))
      .join("\n");

    expect(onlyCase(parseGoFinal(raw, synthContext()), "TestPass").durationMs).toBe(1234);
  });

  it("puts several Go packages in the root group, files apart", () => {
    const raw = [
      { Action: "run", Package: "probe", Test: "TestPass" },
      { Action: "pass", Package: "probe", Test: "TestPass", Elapsed: 0.01 },
      { Action: "run", Package: "probe/other", Test: "TestOther" },
      { Action: "pass", Package: "probe/other", Test: "TestOther", Elapsed: 0.02 },
    ]
      .map(event => JSON.stringify(event))
      .join("\n");
    const ctx = contextOf({
      files: {
        "probe/a_test.go": SYNTH_SOURCE,
        "probe/other/a_test.go": "func TestOther(t *testing.T) {}",
      },
      dirs: { probe: ["probe/a_test.go"], "probe/other": ["probe/other/a_test.go"] },
    });

    const snapshot = parseGoFinal(raw, ctx);

    expect(snapshot.packages).toHaveLength(1);
    expect(snapshot.packages[0]?.name).toBe(".");
    expect(snapshot.packages[0]?.files.map(file => file.path)).toEqual([
      "probe/a_test.go",
      "probe/other/a_test.go",
    ]);
  });

  it("resolves a package at the module root", () => {
    const raw = [
      { Action: "run", Package: "probe", Test: "TestPass" },
      { Action: "pass", Package: "probe", Test: "TestPass", Elapsed: 0 },
    ]
      .map(event => JSON.stringify(event))
      .join("\n");
    const ctx = contextOf({
      modules: [{ path: "probe", root: WORKSPACE }],
      files: { "a_test.go": SYNTH_SOURCE },
      dirs: { "": ["a_test.go"] },
    });

    expect(onlyFile(parseGoFinal(raw, ctx)).path).toBe("a_test.go");
  });

  it("keeps a case whose declaration the scan missed", () => {
    const raw = [
      { Action: "run", Package: "probe", Test: "TestMystery" },
      { Action: "pass", Package: "probe", Test: "TestMystery", Elapsed: 0 },
    ]
      .map(event => JSON.stringify(event))
      .join("\n");

    const entry = onlyCase(parseGoFinal(raw, synthContext()), "TestMystery");

    expect(entry.path).toBe("probe/unknown_test.go");
    expect(entry.line).toBe(0);
    expect(entry.status).toBe("passed");
  });

  it("ignores malformed lines instead of throwing", () => {
    const raw = `not json\n${SYNTH}\n{"Action":"pass"`;

    expect(caseNames(parseGoFinal(raw, synthContext()))).toHaveLength(5);
  });

  it("scans each package's test files once per context", () => {
    const listed: string[] = [];
    const ctx = contextOf({
      files: { "probe/a_test.go": SYNTH_SOURCE },
      dirs: { probe: ["probe/a_test.go"] },
      onList: dir => listed.push(dir),
    });

    parseGoFinal(SYNTH, ctx);
    parseGoFinal(SYNTH, ctx);

    expect(listed).toEqual(["probe"]);
  });
});

describe("parseGoLive", () => {
  it("reports every completed case once, across a chunk boundary", () => {
    const lines = SYNTH.split("\n").filter(line => line !== "");
    const parentFail = lines.findIndex(
      line => line.includes('"Test":"TestSub"') && line.includes('"Action":"fail"'),
    );
    expect(parentFail).toBeGreaterThan(0);

    const state = createGoLiveState();
    const ctx = { ...synthContext(), live: state };
    const events: GoLiveEvent[] = [
      ...parseGoLive(lines.slice(0, parentFail).join("\n"), ctx),
      ...parseGoLive(lines.slice(parentFail).join("\n"), ctx),
    ];

    const cases = events.flatMap(event => (event.kind === "case" ? [event] : []));
    expect(cases.map(event => event.name)).toEqual([
      "TestPass",
      "TestFail",
      "TestSkip",
      "TestSub/ok",
      "TestSub/bad",
    ]);
    expect(cases.map(event => event.status)).toEqual([
      "passed",
      "failed",
      "skipped",
      "passed",
      "failed",
    ]);
    expect(cases[0]?.path).toBe("probe/a_test.go");

    const failures = events.flatMap(event => (event.kind === "failure" ? [event] : []));
    expect(failures.map(event => event.name)).toEqual(["TestFail", "TestSub/bad"]);
  });

  it("ignores a line the read cut in half; the caller completes it", () => {
    const lines = SYNTH.split("\n");
    const pass = lines.findIndex(
      line => line.includes('"Action":"pass"') && line.includes('"Test":"TestPass"'),
    );
    expect(pass).toBeGreaterThan(0);
    const line = lines[pass] ?? "";
    const ctx = { ...synthContext(), live: createGoLiveState() };

    const before = parseGoLive(`${lines.slice(0, pass).join("\n")}\n${line.slice(0, 20)}`, ctx);
    expect(before).toEqual([]);

    const after = parseGoLive(`${line}\n`, ctx);
    expect(after.map(event => (event.kind === "case" ? event.name : ""))).toEqual(["TestPass"]);
  });

  it("scans a package's declarations once across chunks", () => {
    const listed: string[] = [];
    const ctx = {
      ...contextOf({
        files: { "probe/a_test.go": SYNTH_SOURCE },
        dirs: { probe: ["probe/a_test.go"] },
        onList: dir => listed.push(dir),
      }),
      live: createGoLiveState(),
    };

    parseGoLive(SYNTH, ctx);
    parseGoLive(SYNTH, ctx);

    expect(listed).toEqual(["probe"]);
  });

  it("carries a failure's message before the settled report exists", () => {
    const ctx = { ...synthContext(), live: createGoLiveState() };
    const failed = parseGoLive(SYNTH, ctx).find(
      event => event.kind === "case" && event.name === "TestFail",
    );

    expect(failed !== undefined && failed.kind === "case" ? failed.message : undefined).toContain("boom 42");
  });
});
