/**
 * The skill parameter panel's pure logic.
 *
 * Three decisions sit between a typed draft and an inserted parameter, and all
 * three are text arithmetic, so they are pinned here rather than through a
 * composer: which trailing token is a parameter being typed, which parameters
 * that token narrows to, and where the replacement lands once the host's chips
 * are accounted for.
 *
 * The span case is the one with a trap in it. The composer's clipboard text is
 * not the text the host's editor indexes: an attachment chip is many characters
 * in the draft and exactly one in the editor, so a naive offset would replace
 * the wrong range the moment a file is attached before the parameter.
 */
import { describe, expect, it } from "vitest";

import {
  filterParams,
  matchParamDraft,
  paramBackspaceSpan,
  paramCompletionSpan,
  paramCompletionText,
  paramKeyAction,
  pressDismissesList,
} from "../src/client/skill-param.ts";
import type { OccurrenceLike, ParamDraftMatch } from "../src/client/skill-param.ts";
import type { SkillParam } from "../src/skill-profile.ts";

/** The catalogue the host would answer for; membership is the caller's job. */
const SKILLS = new Set(["flow", "flow-docs", "flow-workflow", "nfs-hg"]);

/** A catalogue lookup over {@link SKILLS}. */
function isSkill(name: string): boolean {
  return SKILLS.has(name);
}

/** Match one draft against the fixed catalogue. */
function match(draft: string) {
  return matchParamDraft(draft, isSkill);
}

/** Build one parameter with an empty detail. */
function param(flag: string): SkillParam {
  return { flag, detail: "" };
}

/** The flags of a filtered list, which is all the filter promises to decide. */
function flags(params: readonly SkillParam[]): string[] {
  return params.map(entry => entry.flag);
}

describe("matchParamDraft", () => {
  it("matches a bare double dash and reports where it starts", () => {
    expect(match("/flow --")).toEqual({ name: "flow", query: "--", start: 6 });
  });

  it("matches a partially typed flag", () => {
    expect(match("/flow --s")).toEqual({ name: "flow", query: "--s", start: 6 });
  });

  it("takes the last token, not the first, when earlier flags are present", () => {
    const draft = "/flow-docs --create    --something  xxx --s";
    expect(match(draft)).toEqual({ name: "flow-docs", query: "--s", start: 40 });
  });

  it("points at the second occurrence when the same flag is typed twice", () => {
    expect(match("/flow --search --search")).toEqual({ name: "flow", query: "--search", start: 15 });
  });

  it("matches across a newline, because a newline separates tokens like any space", () => {
    expect(match("/flow\n--s")).toEqual({ name: "flow", query: "--s", start: 6 });
  });

  it("matches across a tab", () => {
    expect(match("/flow\t--s")).toEqual({ name: "flow", query: "--s", start: 6 });
  });

  it("rejects a draft that ends in whitespace", () => {
    expect(match("/flow ")).toBeUndefined();
  });

  it("rejects a bare skill token with nothing after it", () => {
    expect(match("/flow")).toBeUndefined();
  });

  it("rejects a trailing token that is not a flag", () => {
    expect(match("/flow x")).toBeUndefined();
  });

  it("rejects a flag that has already been followed by a space", () => {
    expect(match("/flow --s ")).toBeUndefined();
  });

  it("rejects an empty draft", () => {
    expect(match("")).toBeUndefined();
  });

  it("rejects a name the catalogue does not know", () => {
    expect(match("/flow-workflowx --s")).toBeUndefined();
  });

  it("rejects a path, which is not a skill however flag-like the tail is", () => {
    expect(match("/nfs-hg/x --s")).toBeUndefined();
  });

  it("rejects a flag-looking token when the draft does not open with a skill", () => {
    expect(match("hello /flow --s")).toBeUndefined();
  });

  it("rejects Chinese prose that follows a flag with no space", () => {
    // Chinese is written without spaces, so scanning back to the last whitespace
    // turns `--create，所有产物…` into one enormous token that starts with two
    // dashes. Left would then mean "delete one character" over ordinary prose,
    // which is how a draft loses a character nobody asked it to lose.
    expect(match("/flow --think 优化 --create，所有产物以及产物运行时的产物")).toBeUndefined();
    expect(match("/flow --create、flow-workflow --create，以便结构清晰方便")).toBeUndefined();
  });

  it("rejects a flag that runs straight into Chinese punctuation", () => {
    expect(match("/flow --create，")).toBeUndefined();
    expect(match("/flow --create。")).toBeUndefined();
    expect(match("/flow --create、")).toBeUndefined();
  });
});

describe("filterParams", () => {
  const PARAMS: readonly SkillParam[] = [param("--search"), param("--hear"), param("--simplify")];

  it("returns every flag for a bare double dash", () => {
    expect(flags(filterParams(PARAMS, "--"))).toEqual(["--search", "--hear", "--simplify"]);
  });

  it("keeps only the flags that start with the typed prefix", () => {
    expect(flags(filterParams(PARAMS, "--s"))).toEqual(["--search", "--simplify"]);
  });

  it("narrows to one flag once the prefix is long enough", () => {
    expect(flags(filterParams(PARAMS, "--se"))).toEqual(["--search"]);
  });

  it("is case-insensitive on both sides", () => {
    expect(flags(filterParams([param("--Search"), param("--HEAR")], "--s"))).toEqual(["--Search"]);
    expect(flags(filterParams([param("--Search")], "--SEARCH"))).toEqual(["--Search"]);
  });

  it("drops placeholders and bare words, which cannot be completed as flags", () => {
    // A bare `--` is the user announcing a flag, not asking for the skill's whole
    // argument surface: a positional placeholder cannot be completed into a flag,
    // so offering it would put a row in the list that the gesture cannot use.
    const mixed = [param("<file>"), param("target"), param("--search")];
    expect(flags(filterParams(mixed, "--"))).toEqual(["--search"]);
    expect(flags(filterParams(mixed, "--s"))).toEqual(["--search"]);
  });

  it("keeps duplicates and does not exclude an already present flag", () => {
    const repeated = [param("--search"), param("--search"), param("--simplify")];
    expect(flags(filterParams(repeated, "--s"))).toEqual(["--search", "--search", "--simplify"]);
  });

  it("preserves source order", () => {
    const ordered = [param("--simplify"), param("--search"), param("--scope")];
    expect(flags(filterParams(ordered, "--s"))).toEqual(["--simplify", "--search", "--scope"]);
  });

  it("returns nothing when no flag matches", () => {
    expect(filterParams(PARAMS, "--zzz")).toEqual([]);
  });

  it("returns nothing for an empty parameter list", () => {
    expect(filterParams([], "--")).toEqual([]);
  });
});

describe("paramCompletionSpan", () => {
  it("passes offsets through unchanged when there are no chips", () => {
    const draft = "/flow --s";
    const found = match(draft);
    expect(found).toBeDefined();
    expect(paramCompletionSpan(draft, [], found as ParamDraftMatch, 7)).toEqual({
      start: 6,
      end: 9,
      draftRev: 7,
    });
  });

  it("shrinks the offsets by the chip's excess length", () => {
    const draft = "/flow @a.md --s";
    const found = match(draft);
    expect(found).toBeDefined();
    const chips: readonly OccurrenceLike[] = [{ offset: 6, length: 5 }];
    expect(paramCompletionSpan(draft, chips, found as ParamDraftMatch, 3)).toEqual({
      start: 8,
      end: 11,
      draftRev: 3,
    });
  });

  it("accumulates over several chips", () => {
    const draft = "/flow @a.md @b.md --s";
    const found = match(draft);
    expect(found).toBeDefined();
    const chips: readonly OccurrenceLike[] = [
      { offset: 6, length: 5 },
      { offset: 12, length: 5 },
    ];
    expect(paramCompletionSpan(draft, chips, found as ParamDraftMatch, 1)).toEqual({
      start: 10,
      end: 13,
      draftRev: 1,
    });
  });

  it("ignores a chip that starts after the offset", () => {
    const draft = "/flow --s @a.md";
    const chips: readonly OccurrenceLike[] = [{ offset: 10, length: 5 }];
    const found: ParamDraftMatch = { name: "flow", query: "--s", start: 6 };
    expect(paramCompletionSpan(draft, chips, found, 0)).toEqual({
      start: 6,
      end: 11,
      draftRev: 0,
    });
  });

  it("refuses to guess when the start falls inside a chip", () => {
    const draft = "/flow @a.md --s";
    const chips: readonly OccurrenceLike[] = [{ offset: 6, length: 5 }];
    const found: ParamDraftMatch = { name: "flow", query: "--s", start: 8 };
    expect(paramCompletionSpan(draft, chips, found, 0)).toBeUndefined();
  });

  it("refuses to guess when the end falls inside a chip", () => {
    const draft = "/flow @a.";
    const chips: readonly OccurrenceLike[] = [{ offset: 6, length: 5 }];
    const found: ParamDraftMatch = { name: "flow", query: "--", start: 0 };
    expect(paramCompletionSpan(draft, chips, found, 0)).toBeUndefined();
  });

  it("treats a chip boundary as outside the chip", () => {
    const draft = "/flow @a.md --s";
    const chips: readonly OccurrenceLike[] = [{ offset: 6, length: 5 }];
    const found: ParamDraftMatch = { name: "flow", query: "--s", start: 11 };
    expect(paramCompletionSpan(draft, chips, found, 0)).toEqual({
      start: 7,
      end: 11,
      draftRev: 0,
    });
  });
});

describe("paramCompletionText", () => {
  it("appends one trailing space so the next token starts cleanly", () => {
    expect(paramCompletionText("--search")).toBe("--search ");
  });

  it("appends the space even for an empty flag", () => {
    expect(paramCompletionText("")).toBe(" ");
  });
});

describe("paramKeyAction", () => {
  const PARAMS: readonly SkillParam[] = [param("--search"), param("--hear")];

  it("claims the movement keys when a row matches", () => {
    expect(paramKeyAction("ArrowDown", PARAMS, "--s", false)).toBe("move");
    expect(paramKeyAction("ArrowUp", PARAMS, "--s", false)).toBe("move");
  });

  it("claims ArrowRight as the accept gesture", () => {
    // Right is the choice the panel is for: the list already shows what the
    // half-typed token narrows to, so taking the highlighted row belongs on the
    // key that points into the list.
    expect(paramKeyAction("ArrowRight", PARAMS, "--s", false)).toBe("insert");
  });

  it("claims ArrowLeft as the backtracking gesture", () => {
    // The panel only ever opens on a token at the end of the draft, so Left
    // (which would otherwise push the caret out of the token the panel is
    // anchored to) is free to mean "undo one character of what I typed".
    expect(paramKeyAction("ArrowLeft", PARAMS, "--s", false)).toBe("delete");
  });

  it("leaves the movement and take keys to the host when nothing matches", () => {
    // An invisible panel owns no keys: the composer keeps its caret moves and
    // its submit, exactly as if the panel had never opened. Left is not in this
    // list — it edits the token, which exists with or without rows.
    for (const key of ["ArrowUp", "ArrowDown", "ArrowRight", "Enter", "Tab", "a", "Escape"]) {
      expect(paramKeyAction(key, PARAMS, "--zzz", false)).toBe("pass");
    }
  });

  it("claims Enter and Tab as take keys", () => {
    // A list with a highlighted row is taken with the keys a user already uses
    // for that everywhere else — the catalogue panel next door answers both, and
    // a list that only answers Right reads as one that cannot be taken at all.
    expect(paramKeyAction("Enter", PARAMS, "--s", false)).toBe("insert");
    expect(paramKeyAction("Tab", PARAMS, "--s", false)).toBe("insert");
  });

  it("leaves the chords to the host", () => {
    // Shift+Enter is a newline, Shift+Tab walks focus back, Meta+Right jumps to
    // the line's end, Shift+Arrow extends a selection. The panel never
    // advertised any of them.
    for (const key of ["Enter", "Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]) {
      expect(paramKeyAction(key, PARAMS, "--s", false, true, true)).toBe("pass");
    }
  });

  it("keeps Left as the way back from a prefix that matches nothing", () => {
    // `--zzz` paints no rows, so there is nothing to select; deleting one
    // character is still the only gesture that walks back to a prefix that does
    // match. Passing it to the composer would move the caret and leave the list
    // exactly as empty as before.
    expect(paramKeyAction("ArrowLeft", PARAMS, "--zzz", false)).toBe("delete");
  });

  it("keeps Left after the list was dismissed or completed away", () => {
    // Escape, a click elsewhere, and the trailing space a completion inserts all
    // close the list without ending the token. Left must survive all three, or
    // the token can only be undone by typing it a different way.
    expect(paramKeyAction("ArrowLeft", PARAMS, "--s", false, false)).toBe("delete");
    expect(paramKeyAction("ArrowLeft", PARAMS, "--zzz", false, false)).toBe("delete");
  });

  it("gives the row gestures back while the list is closed", () => {
    // Movement and acceptance belong to rows that are on screen. With the list
    // closed they are the composer's, including Up and Down for the caret and
    // Right for a plain caret move.
    for (const key of ["ArrowUp", "ArrowDown", "ArrowRight", "Enter", "Tab"]) {
      expect(paramKeyAction(key, PARAMS, "--s", false, false)).toBe("pass");
    }
  });

  it("leaves the keys to the input method while composing", () => {
    for (const key of ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]) {
      expect(paramKeyAction(key, PARAMS, "--s", true)).toBe("pass");
    }
  });

  it("claims nothing for the rows of an empty parameter list", () => {
    expect(paramKeyAction("ArrowDown", [], "--", false)).toBe("pass");
    expect(paramKeyAction("ArrowRight", [], "--", false)).toBe("pass");
    expect(paramKeyAction("Enter", [], "--", false)).toBe("pass");
    expect(paramKeyAction("Tab", [], "--", false)).toBe("pass");
    // Left still unwinds the token itself: a skill with no declared parameters
    // is a skill whose flag list is empty, not a draft with no token being typed.
    expect(paramKeyAction("ArrowLeft", [], "--", false)).toBe("delete");
  });
});

describe("pressDismissesList", () => {
  it("keeps the list when the press lands on one of its rows", () => {
    expect(pressDismissesList({ onList: true, inDraft: false })).toBe(false);
  });

  it("keeps the list when the press lands inside the draft", () => {
    // Clicking back into the composer to keep typing is not looking away. The
    // press lands on a paragraph of the editor, which is not the list, so a
    // "not on the list" test alone shuts the list on the draft being edited and
    // the next gesture goes to nothing.
    expect(pressDismissesList({ onList: false, inDraft: true })).toBe(false);
  });

  it("closes the list when the press leaves the draft entirely", () => {
    expect(pressDismissesList({ onList: false, inDraft: false })).toBe(true);
  });
});

describe("paramBackspaceSpan", () => {
  it("covers the draft's last character when there are no chips", () => {
    expect(paramBackspaceSpan("/flow --ad", [], 7)).toEqual({ start: 9, end: 10, draftRev: 7 });
  });

  it("shifts for a chip earlier in the draft", () => {
    // `/flow @a.md --ad`: the chip is 5 characters in the draft and 1 in the
    // editor, so the last character sits at 11 in detect coordinates. Deleting
    // at a guessed draft offset would cut one character short of the token.
    const chips: readonly OccurrenceLike[] = [{ offset: 6, length: 5 }];
    expect(paramBackspaceSpan("/flow @a.md --ad", chips, 2)).toEqual({ start: 11, end: 12, draftRev: 2 });
  });

  it("refuses to guess when the last character falls inside a chip", () => {
    // A draft that ends in a chip has no honest answer; the panel would not be
    // open on one, but a stale call must not delete half a chip.
    const chips: readonly OccurrenceLike[] = [{ offset: 4, length: 5 }];
    expect(paramBackspaceSpan("abc @a.md", chips, 0)).toBeUndefined();
  });

  it("answers nothing for an empty draft", () => {
    expect(paramBackspaceSpan("", [], 0)).toBeUndefined();
  });
});
