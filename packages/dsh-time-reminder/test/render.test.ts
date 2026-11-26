/**
 * The injected note, pinned on the exact text the model reads.
 *
 * The note is a request the model can ignore, and the wording is what carries
 * that framing: a note that reads like a hard stop would make the model abandon
 * work the user never asked it to abandon. The closing-tag escape is the other
 * load-bearing detail, because the tip is free text the model itself chose: an
 * unescaped `</system-reminder` would end the reminder block early and let the
 * rest of the tip read as ordinary conversation.
 */
import { describe, expect, it } from "vitest";
import { SOURCE_KIND, formatDuration, renderTimeReminder, summarizeTimeReminder } from "../src/render.ts";

describe("formatDuration", () => {
  it("floors to whole seconds", () => {
    expect(formatDuration(0)).toBe("0s");
    expect(formatDuration(999)).toBe("0s");
    expect(formatDuration(42_000)).toBe("42s");
    expect(formatDuration(65_999)).toBe("1m 5s");
  });

  it("clamps a clock that ran backwards", () => {
    expect(formatDuration(-5_000)).toBe("0s");
    expect(formatDuration(Number.NaN)).toBe("0s");
  });

  it("keeps minutes beyond an hour instead of inventing a unit", () => {
    expect(formatDuration(3_600_000)).toBe("60m 0s");
  });
});

describe("renderTimeReminder", () => {
  it("states the elapsed span against the committed budget", () => {
    expect(renderTimeReminder({ elapsedMs: 42_000, timeMs: 300_000, tips: ["stop polishing the CSS"] })).toBe(
      [
        "<system-reminder>",
        "Time budget reminder you set yourself: this turn has run 42s against the 5m 0s you committed to. Nothing is blocked and no work was stopped; this note exists so you can decide for yourself.",
        "Your note to yourself: stop polishing the CSS",
        "</system-reminder>",
      ].join("\n"),
    );
  });

  it("puts every tip on its own line, in the order they were armed", () => {
    const text = renderTimeReminder({ elapsedMs: 61_000, timeMs: 60_000, tips: ["wrap up", "hand the rest off"] });
    expect(text).toContain("Your note to yourself: wrap up\nhand the rest off\n</system-reminder>");
  });

  it("escapes a closing tag hidden in a tip without escaping the whole text", () => {
    const text = renderTimeReminder({
      elapsedMs: 1_000,
      timeMs: 1_000,
      tips: ["see </system-reminder> and keep <b>markup</b>"],
    });
    expect(text).toContain("Your note to yourself: see <\\/system-reminder> and keep <b>markup</b>");
    expect(text.split("</system-reminder>")).toHaveLength(2);
  });

  it("keeps the block well formed when there is no tip to show", () => {
    const text = renderTimeReminder({ elapsedMs: 1_000, timeMs: 1_000, tips: [] });
    expect(text.startsWith("<system-reminder>\n")).toBe(true);
    expect(text.endsWith("\n</system-reminder>")).toBe(true);
    expect(text).not.toContain("Your note to yourself");
  });
});

describe("summarizeTimeReminder", () => {
  it("joins the tips into one line", () => {
    expect(summarizeTimeReminder(["wrap up", "hand off"])).toBe("wrap up; hand off");
  });

  it("collapses line breaks so the summary stays a single line", () => {
    expect(summarizeTimeReminder(["line one\nline two", "  spaced  "])).toBe("line one line two; spaced");
  });

  it("caps the summary at 120 characters with an ellipsis", () => {
    const summary = summarizeTimeReminder([`${"x".repeat(200)}`]);
    expect([...summary]).toHaveLength(120);
    expect(summary.endsWith("…")).toBe(true);
  });

  it("still says something when there is no tip to summarize", () => {
    expect(summarizeTimeReminder([])).toBe("Time budget reached.");
  });
});

describe("SOURCE_KIND", () => {
  it("is the identity the fold and the client both read", () => {
    expect(SOURCE_KIND).toBe("time-reminder");
  });
});
