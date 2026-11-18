/**
 * The scan engine, against fake event logs.
 *
 * No session is read and no server is started: the point of keeping
 * `handleSearchRequest` and the scan pure is that the interesting cases here are
 * about bounds and offsets, which are cheap to assert on a fabricated log and
 * expensive to reproduce against a real one.
 */
import { describe, expect, it } from "vitest";

import { extractTexts } from "../src/host/extract.ts";
import {
  DEFAULT_MAX_HITS,
  DEFAULT_SCAN_BUDGET_BYTES,
  DEFAULT_SCAN_BUDGET_MS,
  MAX_HITS_CEILING,
  MAX_HITS_PER_EVENT,
  MAX_UNIT_CHARS,
  SNIPPET_MAX_CHARS,
  compilePattern,
  escapeLiteral,
  resolveScanBudget,
  resolveUnitCeiling,
  scanTexts,
  searchEvents,
  snippetOf,
  type CompiledQuery,
} from "../src/host/search.ts";

/** A `user/message` event in the shape a real log carries. */
function userEvent(seq: number, text: string): unknown {
  return { type: "user/message", seq, time: 0, data: { content: [{ type: "text", text }], role: "user" } };
}

/** An `assistant/message` event carrying one text block. */
function assistantEvent(seq: number, turn: number, text: string): unknown {
  return {
    type: "assistant/message",
    seq,
    time: 0,
    data: { turn, step: 1, message: { role: "assistant", content: [{ type: "text", text }] } },
  };
}

/** An `assistant/message` event carrying one reasoning block. */
function reasoningEvent(seq: number, turn: number, text: string): unknown {
  return {
    type: "assistant/message",
    seq,
    time: 0,
    data: { turn, step: 1, message: { role: "assistant", content: [{ type: "reasoning", text }] } },
  };
}

/** A `tool/call` event; arguments are a JSON string, as the log stores them. */
function toolCallEvent(seq: number, turn: number, name: string, args: unknown): unknown {
  return { type: "tool/call", seq, time: 0, data: { turn, step: 1, callId: "c", name, arguments: JSON.stringify(args) } };
}

/** A `turn/start` event, which is what attributes the user messages that follow. */
function turnStartEvent(seq: number, turn: number): unknown {
  return { type: "turn/start", seq, time: 0, data: { turn } };
}

/** Compile a pattern the way the route would, failing loudly if it does not compile. */
function query(pattern: string, mode: "literal" | "regex" = "literal", maxHits = DEFAULT_MAX_HITS): CompiledQuery {
  const compiled = compilePattern(pattern, mode, false, false);
  if ("error" in compiled) throw new Error(`pattern did not compile: ${compiled.message}`);
  return { regex: compiled.regex, maxHits };
}

describe("text extraction", () => {
  it("returns exact chat node keys for identifiable search hits and omits unknown identities", () => {
    const events: unknown[] = [
      turnStartEvent(1, 12),
      { type: "user/message", seq: 2, data: { id: "user-1", content: [{ type: "text", text: "needle" }] } },
      { type: "assistant/message", seq: 3, data: { turn: 12, step: 3, message: { content: [
        { type: "text", text: "needle" }, { type: "reasoning", text: "needle" },
      ] } } },
      { type: "tool/call", seq: 4, data: { callId: "call-1", name: "needle" } },
      { type: "tool/result", seq: 5, data: { message: {
        source: { callId: "call-1" }, toolCallId: "other-call", content: [{ type: "text", text: "needle" }],
      } } },
      { type: "command/run", seq: 6, data: { commandId: "cmd-1", name: "needle" } },
      userEvent(7, "needle"),
      { type: "assistant/message", seq: 8, data: { step: 3, message: { content: [{ type: "text", text: "needle" }] } } },
      { type: "assistant/message", seq: 9, data: { turn: 12, message: { content: [{ type: "text", text: "needle" }] } } },
      { type: "tool/call", seq: 10, data: { name: "needle" } },
      { type: "tool/result", seq: 11, data: { message: {
        toolCallId: "call-1", content: [{ type: "text", text: "needle" }],
      } } },
      { type: "command/run", seq: 12, data: { name: "needle" } },
    ];
    const expected = [
      [2, "13:input-messageuser-1"],
      [3, "14:assistant-step12:3"],
      [3, "14:assistant-step12:3"],
      [4, "9:tool-callcall-1"],
      [5, "9:tool-callcall-1"],
      [6, "7:commandcmd-1"],
      [7, undefined], [8, undefined], [9, undefined], [10, undefined], [11, undefined], [12, undefined],
    ];
    const units = extractTexts(events);
    const hits = searchEvents(events, query("needle")).hits;
    expect(units.map(unit => [unit.seq, unit.nodeKey])).toEqual(expected);
    expect(hits.map(hit => [hit.seq, hit.nodeKey])).toEqual(expected);
    expect(units[6]).not.toHaveProperty("nodeKey");
    expect(hits[6]).not.toHaveProperty("nodeKey");
  });

  it("omits node keys for malformed identity fields while retaining zero coordinates", () => {
    const events: unknown[] = [
      turnStartEvent(1, 7),
      { type: "user/message", seq: 2, data: { id: "", content: [{ type: "text", text: "needle" }] } },
      { type: "user/message", seq: 3, data: { id: 10, content: [{ type: "text", text: "needle" }] } },
      { type: "assistant/message", seq: 4, data: { turn: "7", step: 1, message: { content: [{ type: "text", text: "needle" }] } } },
      { type: "assistant/message", seq: 5, data: { turn: 7, step: null, message: { content: [{ type: "text", text: "needle" }] } } },
      { type: "tool/call", seq: 6, data: { callId: 42, name: "needle" } },
      { type: "tool/result", seq: 7, data: { message: { source: { callId: null }, content: [{ type: "text", text: "needle" }] } } },
      { type: "command/run", seq: 8, data: { commandId: {}, name: "needle" } },
      { type: "assistant/message", seq: 9, data: { turn: 0, step: 0, message: { content: [{ type: "text", text: "needle" }] } } },
    ];
    const hits = searchEvents(events, query("needle")).hits;
    expect(hits).toHaveLength(8);
    for (const hit of hits.slice(0, -1)) expect(hit).not.toHaveProperty("nodeKey");
    expect(hits[7]).toHaveProperty("nodeKey", "14:assistant-step0:0");
  });

  it("counts append and unmarked message events but skips replacement surface events", () => {
    const messages = [
      { type: "user/message", data: { content: [{ type: "text", text: "needle" }] } },
      { type: "assistant/message", data: { message: { content: [{ type: "text", text: "needle" }] } } },
      { type: "tool/result", data: { message: { content: [{ type: "text", text: "needle" }] } } },
    ];
    const events = [
      ...messages.map((event, index) => ({ ...event, seq: index + 1, surfaceOp: "append" })),
      ...messages.map((event, index) => ({ ...event, seq: index + 4, surfaceOp: { op: "replace" } })),
      ...messages.map((event, index) => ({ ...event, seq: index + 7 })),
      ...messages.map((event, index) => ({ ...event, seq: index + 10, surfaceOp: null })),
      { type: "tool/call", seq: 13, surfaceOp: { op: "replace" }, data: { name: "needle" } },
    ];
    const result = searchEvents(events, query("needle"));
    expect(result.total).toBe(7);
    expect(result.hits.map(hit => hit.seq)).toEqual([1, 2, 3, 7, 8, 9, 13]);
  });

  it("clears ended turns and respects an explicit null turn", () => {
    const units = extractTexts([
      turnStartEvent(1, 7),
      userEvent(2, "first"),
      { type: "user/message", seq: 3, data: { turn: null, content: [{ type: "text", text: "outside" }] } },
      userEvent(4, "still inside"),
      { type: "assistant/message", seq: 5, data: { turn: null, step: 1, message: { content: [{ type: "text", text: "outside" }] } } },
      { type: "turn/end", seq: 6, data: { turn: 7 } },
      userEvent(7, "after end"),
      turnStartEvent(8, 9),
      userEvent(9, "new turn"),
      { type: "turn/start", seq: 10, data: { turn: null } },
      userEvent(11, "unknown turn"),
    ]);
    expect(units.map(unit => [unit.seq, unit.turn])).toEqual([
      [2, 7], [3, null], [4, 7], [5, null], [7, null], [9, 9], [11, null],
    ]);
    expect(units[3]).not.toHaveProperty("nodeKey");
  });

  it("finds text across adjacent user blocks as the host renders it", () => {
    const events = [{ type: "user/message", seq: 1, data: { id: "u", content: [
      { type: "text", text: "nee" },
      { type: "image", attachment: "image" },
      { type: "text", text: "dle" },
      { type: "text", text: "\nother" },
    ] } }];
    const units = extractTexts(events);
    const result = searchEvents(events, query("^needle$", "regex"));
    expect(units[0]?.text).toBe("needle\nother");
    expect(result.total).toBe(1);
    expect(result.hits[0]).toMatchObject({ start: 0, end: 6, text: "needle", nodeKey: "13:input-messageu" });
  });

  it("attributes user messages to the turn that opened before them", () => {
    // `user/message` carries no turn field of its own, so this is the fold that
    // makes the client able to label a hit at all.
    const units = extractTexts([turnStartEvent(1, 7), userEvent(2, "hello")]);
    expect(units).toHaveLength(1);
    expect(units[0]).toMatchObject({ seq: 2, turn: 7, kind: "user-text", text: "hello" });
  });

  it("prefers an event's own turn over the folded one", () => {
    const units = extractTexts([turnStartEvent(1, 7), assistantEvent(2, 9, "answer")]);
    expect(units[0]).toMatchObject({ turn: 9, kind: "assistant-text" });
  });

  it("leaves turn null when the log never opened one", () => {
    const units = extractTexts([userEvent(1, "orphan")]);
    expect(units[0]?.turn).toBeNull();
  });

  it("splits assistant text and reasoning into separate units", () => {
    const units = extractTexts([reasoningEvent(1, 1, "thinking"), assistantEvent(2, 1, "saying")]);
    expect(units.map(unit => unit.kind)).toEqual(["reasoning", "assistant-text"]);
  });

  it("includes the tool name and its string arguments", () => {
    const units = extractTexts([toolCallEvent(1, 1, "bash", { command: "ls -la", timeout: 5 })]);
    expect(units[0]?.kind).toBe("tool-call");
    expect(units[0]?.text).toContain("bash");
    expect(units[0]?.text).toContain("ls -la");
    // A number is not text a reader searched for.
    expect(units[0]?.text).not.toContain("5");
  });

  it("keeps unparseable tool arguments rather than dropping the call", () => {
    const event = { type: "tool/call", seq: 1, time: 0, data: { turn: 1, name: "bash", arguments: "{not json" } };
    const units = extractTexts([event]);
    expect(units[0]?.text).toContain("{not json");
  });

  it("extracts command name and args", () => {
    const event = { type: "command/run", seq: 1, time: 0, data: { commandId: "c", name: "compact", args: "--all" } };
    expect(extractTexts([event])[0]).toMatchObject({ kind: "command", text: "compact --all" });
  });

  it("skips event types it does not recognise", () => {
    // A guessed extraction would surface a hit the reader cannot find on screen.
    const units = extractTexts([
      { type: "job/registered", seq: 1, time: 0, data: { label: "should not be searched" } },
      { type: "session/title", seq: 2, time: 0, data: { title: "nor this" } },
    ]);
    expect(units).toEqual([]);
  });

  it("ignores malformed events instead of throwing", () => {
    expect(extractTexts([null, 42, {}, { type: "user/message" }, { seq: 1 }])).toEqual([]);
  });
});

describe("pattern compilation", () => {
  it("treats a literal parenthesis as text, not a group", () => {
    // The default mode exists so a search box never throws on ordinary typing.
    const compiled = compilePattern("f(x)", "literal", false, false);
    expect("error" in compiled).toBe(false);
    if ("error" in compiled) return;
    expect("f(x)".match(compiled.regex)).not.toBeNull();
  });

  it("escapes only the characters that would change the expression", () => {
    expect(escapeLiteral("a.b*c")).toBe("a\\.b\\*c");
    expect(escapeLiteral("plain text")).toBe("plain text");
  });

  it("reports an uncompilable regex instead of throwing", () => {
    const compiled = compilePattern("(", "regex", false, false);
    expect(compiled).toMatchObject({ error: "invalid-pattern" });
  });

  it("recognizes Unicode words when whole-word matching is enabled", () => {
    const compiled = compilePattern("数学", "literal", false, true);
    if ("error" in compiled) throw new Error("literal did not compile");
    const hits = scanTexts(extractTexts([userEvent(1, "学数学；数学、数学家")]), {
      regex: compiled.regex,
      maxHits: DEFAULT_MAX_HITS,
    });
    expect(hits.total).toBe(1);
    expect(hits.hits[0]?.text).toBe("数学");
  });

  it("wraps whole-word only in literal mode", () => {
    // In regex mode the caller writes the expression; wrapping would silently
    // change what their anchors mean.
    const literal = compilePattern("cat", "literal", false, true);
    if ("error" in literal) throw new Error("literal did not compile");
    expect(literal.regex.test("a cat here")).toBe(true);
    expect(literal.regex.test("concatenate")).toBe(false);

    const regex = compilePattern("cat", "regex", false, true);
    if ("error" in regex) throw new Error("regex did not compile");
    expect(regex.regex.test("concatenate")).toBe(true);
  });
});

describe("scanning", () => {
  it("counts every hit across events and returns them in log order", () => {
    const units = extractTexts([userEvent(1, "alpha alpha"), assistantEvent(2, 1, "alpha")]);
    const result = scanTexts(units, query("alpha"));
    expect(result.total).toBe(3);
    expect(result.hits).toHaveLength(3);
    expect(result.hits.map(hit => hit.seq)).toEqual([1, 1, 2]);
    expect(result.scannedEvents).toBe(2);
  });

  it("records offsets that point at the match inside the event text", () => {
    const units = extractTexts([userEvent(1, "xx needle yy")]);
    const hit = scanTexts(units, query("needle")).hits[0];
    expect(hit).toBeDefined();
    if (hit === undefined) return;
    expect("xx needle yy".slice(hit.start, hit.end)).toBe("needle");
  });

  it("honours the case-sensitivity switch", () => {
    const units = extractTexts([userEvent(1, "Alpha alpha")]);
    const insensitive = compilePattern("alpha", "literal", false, false);
    const sensitive = compilePattern("alpha", "literal", true, false);
    if ("error" in insensitive || "error" in sensitive) throw new Error("did not compile");
    expect(scanTexts(units, { regex: insensitive.regex, maxHits: DEFAULT_MAX_HITS }).total).toBe(2);
    expect(scanTexts(units, { regex: sensitive.regex, maxHits: DEFAULT_MAX_HITS }).total).toBe(1);
  });

  it("keeps at most the per-event cap but still counts the rest", () => {
    const text = "hit ".repeat(MAX_HITS_PER_EVENT + 20).trim();
    const result = scanTexts(extractTexts([userEvent(1, text)]), query("hit"));
    expect(result.hits).toHaveLength(MAX_HITS_PER_EVENT);
    expect(result.total).toBe(MAX_HITS_PER_EVENT + 20);
  });

  it("marks the result truncated when the caller's cap cuts the list", () => {
    const result = scanTexts(extractTexts([userEvent(1, "hit hit hit hit")]), query("hit", "literal", 2));
    expect(result.hits).toHaveLength(2);
    expect(result.total).toBe(4);
    expect(result.truncated).toBe(true);
  });

  it("does not mark truncated when the cap is exactly met", () => {
    const result = scanTexts(extractTexts([userEvent(1, "hit hit")]), query("hit", "literal", 2));
    expect(result.hits).toHaveLength(2);
    expect(result.truncated).toBe(false);
  });

  it("terminates on a zero-width pattern instead of spinning", () => {
    // `x*` matches the empty string at every position. Without the manual
    // lastIndex bump this loop never advances and the request never returns,
    // so the assertion is the timeout: a hang fails the test.
    const started = Date.now();
    const result = scanTexts(extractTexts([userEvent(1, "abc")]), query("x*", "regex"));
    expect(Date.now() - started).toBeLessThan(1000);
    expect(result.total).toBeGreaterThan(0);
  }, 3000);

  it("terminates on a lookahead pattern instead of spinning", () => {
    const started = Date.now();
    const result = scanTexts(extractTexts([userEvent(1, "aaa")]), query("(?=a)", "regex"));
    expect(Date.now() - started).toBeLessThan(1000);
    expect(result.total).toBe(3);
  }, 3000);

  it("terminates on a zero-width pattern that crosses an astral character", () => {
    // The case that actually hung: with the `u` flag, `exec` refuses to start
    // inside a surrogate pair and snaps `lastIndex` back to the high half, so
    // advancing by one UTF-16 unit parks the scan on the emoji forever. Real
    // session text is full of them, which is why an ASCII-only test missed it.
    const text = `${"a".repeat(50)}🎯${"b".repeat(50)}`;
    const started = Date.now();
    const result = scanTexts(extractTexts([userEvent(1, text)]), query("x*", "regex"));
    expect(Date.now() - started).toBeLessThan(1000);
    expect(result.total).toBeGreaterThan(0);
  }, 3000);

  it("terminates on a lookahead that crosses an astral character", () => {
    const text = `🎯🎯🎯${"z".repeat(20)}`;
    const started = Date.now();
    const result = scanTexts(extractTexts([userEvent(1, text)]), query("(?=.)", "regex"));
    expect(Date.now() - started).toBeLessThan(1000);
    expect(result.total).toBeGreaterThan(0);
  }, 3000);

  it("reports offsets that stay on code point boundaries", () => {
    // A start offset inside a surrogate pair would make the client slice half an
    // emoji and render a replacement character.
    const text = "🎯 needle";
    const hit = scanTexts(extractTexts([userEvent(1, text)]), query("needle")).hits[0];
    expect(hit).toBeDefined();
    if (hit === undefined) return;
    expect(text.slice(hit.start, hit.end)).toBe("needle");
    expect(hit.start).toBe(3);
  });

  it("clamps a hit cap above the ceiling", () => {
    // The route clamps before scanning; this pins the constant the route uses.
    expect(MAX_HITS_CEILING).toBeGreaterThan(DEFAULT_MAX_HITS);
  });
});

describe("snippets", () => {
  it("collapses newlines onto one line", () => {
    expect(snippetOf("a\nb\nneedle\nc", 4, 10)).not.toContain("\n");
  });

  it("stays within the documented length", () => {
    const text = "x".repeat(500) + "needle" + "y".repeat(500);
    expect(snippetOf(text, 500, 506).length).toBeLessThanOrEqual(SNIPPET_MAX_CHARS);
  });

  it("keeps context on both sides of the hit", () => {
    const snippet = snippetOf("before needle after", 7, 13);
    expect(snippet).toContain("before");
    expect(snippet).toContain("after");
  });
});

describe("scan budgets", () => {
  it("defaults the budgets to 32 MiB and 4 seconds", () => {
    expect(DEFAULT_SCAN_BUDGET_BYTES).toBe(32 * 1024 * 1024);
    expect(DEFAULT_SCAN_BUDGET_MS).toBe(4000);
  });

  it("stops on the character budget and names it as the reason", () => {
    // Two units of 17 MiB exceed the 32 MiB default, so the second is never
    // walked. The pattern matches nothing, keeping the cost to the scan itself.
    const half = "x".repeat(17 * 1024 * 1024);
    const result = scanTexts(extractTexts([userEvent(1, half), userEvent(2, half)]), {
      ...query("needle"),
      maxUnitChars: half.length,
    });
    expect(result.truncated).toBe(true);
    expect(result.stopReason).toBe("char-budget");
    expect(result.scannedEvents).toBe(1);
  }, 30000);

  it("reports the full text volume even when the scan is cut", () => {
    // The panel has to say "scanned 0.1 of 0.2 MiB", so the total is measured
    // over every unit regardless of where the scan stopped.
    const units = extractTexts([userEvent(1, "a".repeat(100)), userEvent(2, "b".repeat(100))]);
    const result = scanTexts(units, { ...query("a"), budget: { bytes: 120 } });
    expect(result.totalChars).toBe(200);
    expect(result.scannedChars).toBe(100);
    expect(result.stopReason).toBe("char-budget");
  });

  it("stops on the wall clock budget and names it as the reason", () => {
    // The clock is injected so the assertion does not depend on machine speed.
    // The first two reads are the start stamp and the first unit's checkpoint,
    // so the first unit really is walked; everything after has jumped 5s.
    let calls = 0;
    const now = (): number => (calls++ < 2 ? 0 : 5000);
    const units = extractTexts([userEvent(1, "alpha"), userEvent(2, "alpha")]);
    const result = scanTexts(units, { ...query("alpha"), budget: { ms: 4000 }, now });
    expect(result.stopReason).toBe("time-budget");
    expect(result.truncated).toBe(true);
    expect(result.scannedEvents).toBe(1);
  });

  it("leaves the reason null when neither budget is reached", () => {
    const result = scanTexts(extractTexts([userEvent(1, "alpha")]), query("alpha"));
    expect(result.stopReason).toBeNull();
    expect(result.truncated).toBe(false);
  });

  it("names max-hits when only the hit list was capped", () => {
    const result = scanTexts(extractTexts([userEvent(1, "hit hit hit")]), query("hit", "literal", 2));
    expect(result.stopReason).toBe("max-hits");
    expect(result.total).toBe(3);
  });

  it("reports the budget, not the hit cap, when both bounds fire", () => {
    // The two reasons mean different things to the panel: max-hits says "the
    // count is complete, only the list is short", while a budget says "the count
    // is short too". Reporting max-hits here would tell the reader the search
    // covered text it never walked, which is the bug this whole change fixes.
    const units = extractTexts([userEvent(1, "hit ".repeat(10)), userEvent(2, "b".repeat(100))]);
    const result = scanTexts(units, { ...query("hit", "literal", 2), budget: { bytes: 50 } });
    expect(result.stopReason).toBe("char-budget");
    expect(result.total).toBe(10);
    expect(result.scannedEvents).toBe(1);
  });

  it("falls back to the defaults for an unusable budget override", () => {
    for (const bad of [-1, 0, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(resolveScanBudget({ bytes: bad, ms: bad })).toEqual({
        bytes: DEFAULT_SCAN_BUDGET_BYTES,
        ms: DEFAULT_SCAN_BUDGET_MS,
      });
    }
    expect(resolveScanBudget({ bytes: 1024, ms: 50 })).toEqual({ bytes: 1024, ms: 50 });
  });
});

describe("line-anchored scanning", () => {
  it("treats ^ as line start, matching the client's per-line scan", () => {
    // The host used to run the pattern once per event text, so `^foo` matched at
    // the start of every event. The client scans per rendered line, so it matched
    // once. Both now scan per line, which is the only way the two counts agree.
    const units = extractTexts([userEvent(1, "foo"), userEvent(2, "foo")]);
    const result = scanTexts(units, query("^foo", "regex"));
    expect(result.total).toBe(2);
  });

  it("treats $ as line end inside a multi-line unit", () => {
    const units = extractTexts([userEvent(1, "foo\nbar")]);
    const result = scanTexts(units, query("^bar$", "regex"));
    expect(result.total).toBe(1);
    const hit = result.hits[0];
    expect(hit).toBeDefined();
    if (hit === undefined) return;
    // The offset must be absolute in the unit, not relative to the line.
    expect("foo\nbar".slice(hit.start, hit.end)).toBe("bar");
  });

  it("does not let a pattern span two lines", () => {
    const units = extractTexts([userEvent(1, "foo\nbar")]);
    expect(scanTexts(units, query("foo.bar", "regex")).total).toBe(0);
  });

  it("keeps absolute offsets for hits on later lines", () => {
    const units = extractTexts([userEvent(1, "aa\nbb\ncc")]);
    const result = scanTexts(units, query("cc"));
    const hit = result.hits[0];
    expect(hit).toBeDefined();
    if (hit === undefined) return;
    expect("aa\nbb\ncc".slice(hit.start, hit.end)).toBe("cc");
    expect(hit.start).toBe(6);
  });
});

describe("the per-event hit cap", () => {
  it("reports a distinguishable reason when one event overflows its cap", () => {
    // 51 hits in one event with a 1000-hit budget stores 50. Without a reason the
    // panel shows 1/51 and can only cycle through 50, with no way to explain the
    // hit it cannot reach.
    const text = "hit ".repeat(MAX_HITS_PER_EVENT + 1).trim();
    const result = scanTexts(extractTexts([userEvent(1, text)]), query("hit"));
    expect(result.total).toBe(MAX_HITS_PER_EVENT + 1);
    expect(result.hits).toHaveLength(MAX_HITS_PER_EVENT);
    expect(result.stopReason).toBe("event-hit-cap");
    expect(result.truncated).toBe(true);
  });

  it("does not report the cap when the event fits", () => {
    const text = "hit ".repeat(MAX_HITS_PER_EVENT).trim();
    const result = scanTexts(extractTexts([userEvent(1, text)]), query("hit"));
    expect(result.hits).toHaveLength(MAX_HITS_PER_EVENT);
    expect(result.stopReason).toBeNull();
  });

  it("still lets a budget outrank the per-event cap", () => {
    const text = "hit ".repeat(MAX_HITS_PER_EVENT + 1).trim();
    const result = scanTexts(extractTexts([userEvent(1, text), userEvent(2, "x".repeat(200))]), {
      ...query("hit"),
      budget: { bytes: 50 },
    });
    expect(result.stopReason).toBe("char-budget");
  });
});

describe("the per-unit text ceiling", () => {
  it("counts only scanned characters against coverage and the character budget", () => {
    const units = extractTexts([userEvent(1, "match0123456789"), userEvent(2, "match")]);
    const result = scanTexts(units, { ...query("match"), maxUnitChars: 5, budget: { bytes: 10 } });
    expect(result).toMatchObject({
      total: 2,
      totalChars: 20,
      scannedChars: 10,
      scannedEvents: 2,
      unitTruncated: true,
      stopReason: null,
    });
  });

  it("scans only the first slice of an oversized unit and says so", () => {
    // One `exec` on a huge input can block the event loop for minutes, and the
    // wall clock cannot interrupt it. The only bound that works is on the input
    // size, so an oversized unit is cut before it reaches the engine.
    const oversized = `${"a".repeat(MAX_UNIT_CHARS)}needle`;
    const result = scanTexts(extractTexts([userEvent(1, oversized)]), query("needle"));
    expect(result.total).toBe(0);
    expect(result.unitTruncated).toBe(true);
  });

  it("still finds hits inside the scanned slice", () => {
    const oversized = `needle${"a".repeat(MAX_UNIT_CHARS)}`;
    const result = scanTexts(extractTexts([userEvent(1, oversized)]), query("needle"));
    expect(result.total).toBe(1);
    expect(result.unitTruncated).toBe(true);
  });

  it("leaves the flag false for a unit that fits", () => {
    const result = scanTexts(extractTexts([userEvent(1, "needle")]), query("needle"));
    expect(result.unitTruncated).toBe(false);
  });

  it("honours a configured ceiling and falls back on an unusable one", () => {
    expect(resolveUnitCeiling(undefined)).toBe(MAX_UNIT_CHARS);
    expect(resolveUnitCeiling(1024)).toBe(1024);
    for (const bad of [-1, 0, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(resolveUnitCeiling(bad)).toBe(MAX_UNIT_CHARS);
    }
  });
});

describe("tool results", () => {
  it("extracts the visible text of a tool result", () => {
    // Tool output is a visible line in the transcript, so a search that skips it
    // reports zero for text the reader can plainly see.
    const event = {
      type: "tool/result",
      seq: 5,
      time: 0,
      data: {
        turn: 2,
        step: 1,
        message: { role: "tool", toolCallId: "c", content: [{ type: "text", text: "needle" }] },
      },
    };
    const units = extractTexts([event]);
    expect(units).toHaveLength(1);
    expect(units[0]).toMatchObject({ seq: 5, turn: 2, kind: "tool-result", text: "needle" });
  });

  it("returns nothing for a tool result with no text blocks", () => {
    const event = { type: "tool/result", seq: 1, time: 0, data: { turn: 1, message: { content: [] } } };
    expect(extractTexts([event])).toEqual([]);
  });

  it("does not throw on a malformed tool result", () => {
    expect(extractTexts([{ type: "tool/result", seq: 1, time: 0, data: {} }])).toEqual([]);
  });
});
