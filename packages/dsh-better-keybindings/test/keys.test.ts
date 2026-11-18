/**
 * matchCaretKey 是纯映射：事件形状 + 目标类型进，光标动作出。它不碰 DOM，
 * 也不决定"能不能真的执行"，执行层在 caret/app 里各自负责。
 */
import { describe, expect, it } from "vitest";

import {
  HALF_PAGE,
  claimsPageKeys,
  isBody,
  landsInScrollport,
  matchCaretKey,
  matchForgeShortcut,
  matchScrollKey,
  matchSessionShortcut,
  matchSubagentShortcut,
  routePage,
  type PageRouteInput,
  type caretTarget,
} from "../src/client/keys.ts";

type Mods = Partial<{ code: string; altKey: boolean; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean; isComposing: boolean }>;

function key(k: string, mods: Mods = {}) {
  return { key: k, altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, isComposing: false, ...mods };
}

describe("new navigation shortcuts", () => {
  it("matches Shift+Command+Arrow on macOS and the Ctrl variant separately", () => {
    expect(matchSessionShortcut(key("ArrowDown", { metaKey: true, shiftKey: true }), "macos")).toEqual({ direction: "next", crossWorkspace: false });
    expect(matchSessionShortcut(key("ArrowUp", { metaKey: true, shiftKey: true, ctrlKey: true }), "macos")).toEqual({ direction: "previous", crossWorkspace: true });
    expect(matchSessionShortcut(key("ArrowDown", { metaKey: true, shiftKey: true, altKey: true }), "macos")).toBeNull();
    expect(matchSessionShortcut(key("ArrowDown", { ctrlKey: true, shiftKey: true }), "windows")).toBeNull();
  });

  it("matches Command+U family only with the exact modifier set", () => {
    expect(matchSubagentShortcut(key("u", { metaKey: true }))).toEqual({ action: "open" });
    expect(matchSubagentShortcut(key("U", { metaKey: true, shiftKey: true }))).toEqual({ action: "parent" });
    expect(matchSubagentShortcut(key("u", { metaKey: true, shiftKey: true, ctrlKey: true }))).toEqual({ action: "root" });
    expect(matchSubagentShortcut(key("u", { metaKey: true, altKey: true }))).toBeNull();
  });

  it("leaves both families to the IME", () => {
    expect(matchSessionShortcut(key("ArrowDown", { metaKey: true, shiftKey: true, isComposing: true }), "macos")).toBeNull();
    expect(matchSubagentShortcut(key("u", { metaKey: true, isComposing: true }))).toBeNull();
  });

  it("matches Control+] by key or physical code and nothing wider", () => {
    expect(matchForgeShortcut(key("]", { metaKey: true }), "macos")).toEqual({ action: "toggle" });
    expect(matchForgeShortcut(key("+", { code: "BracketRight", metaKey: true }), "macos")).toEqual({ action: "toggle" });
    expect(matchForgeShortcut(key("]", { metaKey: true, ctrlKey: true }), "macos")).toBeNull();
    expect(matchForgeShortcut(key("]", { metaKey: true, shiftKey: true }), "macos")).toBeNull();
    expect(matchForgeShortcut(key("]", { metaKey: true, altKey: true }), "macos")).toBeNull();
    expect(matchForgeShortcut(key("]", { metaKey: true, isComposing: true }), "macos")).toBeNull();
    expect(matchForgeShortcut(key("]"), "macos")).toBeNull();
    expect(matchForgeShortcut(key("BracketRight", { metaKey: true }), "macos")).toBeNull();
    expect(matchForgeShortcut(key("]", { ctrlKey: true }), "windows")).toEqual({ action: "toggle" });
    expect(matchForgeShortcut(key("]", { ctrlKey: true }), "linux")).toEqual({ action: "toggle" });
    expect(matchForgeShortcut(key("]", { metaKey: true }), "windows")).toBeNull();
  });
});

describe("plain Home/End", () => {
  it("Home moves backward to the line boundary", () => {
    expect(matchCaretKey(key("Home"), "contenteditable")).toEqual({
      direction: "backward",
      granularity: "lineboundary",
      extend: false,
    });
    expect(matchCaretKey(key("Home"), "text-field")).toEqual({
      direction: "backward",
      granularity: "lineboundary",
      extend: false,
    });
  });

  it("End moves forward to the line boundary", () => {
    expect(matchCaretKey(key("End"), "text-field")).toEqual({
      direction: "forward",
      granularity: "lineboundary",
      extend: false,
    });
  });

  it("shift extends the selection instead of collapsing it", () => {
    expect(matchCaretKey(key("Home", { shiftKey: true }), "contenteditable")?.extend).toBe(true);
    expect(matchCaretKey(key("End", { shiftKey: true }), "contenteditable")?.extend).toBe(true);
  });
});

describe("modifier granularity", () => {
  it("ctrl or meta widens the move to the document boundary", () => {
    expect(matchCaretKey(key("Home", { ctrlKey: true }), "text-field")?.granularity).toBe("documentboundary");
    expect(matchCaretKey(key("End", { metaKey: true }), "text-field")?.granularity).toBe("documentboundary");
  });

  it("ctrl+shift keeps both the widening and the extension", () => {
    expect(matchCaretKey(key("Home", { ctrlKey: true, shiftKey: true }), "contenteditable")).toEqual({
      direction: "backward",
      granularity: "documentboundary",
      extend: true,
    });
  });

  it("alt is never ours: Alt+Home/End belong to the host", () => {
    expect(matchCaretKey(key("Home", { altKey: true }), "text-field")).toBeNull();
    expect(matchCaretKey(key("End", { altKey: true }), "contenteditable")).toBeNull();
  });
});

describe("bail-outs", () => {
  it("no editable target at all means no opinion, so the chat scroller keeps its keys", () => {
    expect(matchCaretKey(key("Home"), "none")).toBeNull();
    expect(matchCaretKey(key("End"), "none")).toBeNull();
  });

  it("IME composition never intercepts: the input method owns the stroke", () => {
    expect(matchCaretKey(key("Home", { isComposing: true }), "contenteditable")).toBeNull();
  });

  it("every other key is ignored", () => {
    for (const other of ["ArrowLeft", "PageUp", "a", "Escape", "Home2", ""]) {
      expect(matchCaretKey(key(other), "text-field")).toBeNull();
    }
  });
});

describe("target typing", () => {
  it("accepts exactly the three known target kinds", () => {
    const kinds: caretTarget[] = ["none", "text-field", "contenteditable"];
    expect(kinds).toHaveLength(3);
  });
});

describe("page keys", () => {
  it("maps PageDown forward and PageUp backward over half a viewport", () => {
    expect(matchScrollKey(key("PageDown"), true)).toEqual({ direction: 1, fraction: HALF_PAGE, target: "pointer" });
    expect(matchScrollKey(key("PageUp"), true)).toEqual({ direction: -1, fraction: HALF_PAGE, target: "pointer" });
  });

  it("half a viewport is literally one half", () => {
    expect(HALF_PAGE).toBe(0.5);
  });

  it("ignores the stroke when no editable target has focus", () => {
    // Nothing focused means the user is paging the transcript, which is the
    // browser's own job and needs no help from here.
    expect(matchScrollKey(key("PageDown"), false)).toBeNull();
  });

  it("leaves Alt chords alone: history navigation and host bindings live there", () => {
    expect(matchScrollKey(key("PageDown", { altKey: true }), true)).toBeNull();
  });

  it("ignores IME composition", () => {
    expect(matchScrollKey(key("PageDown", { isComposing: true }), true)).toBeNull();
  });

  it("accepts modifier variants, which terminals and shells do deliver", () => {
    // Unlike Home/End there is no modifier meaning to preserve here, so a
    // Ctrl/Meta-carrying PageDown is still the same request.
    expect(matchScrollKey(key("PageDown", { ctrlKey: true }), true)).toEqual({ direction: 1, fraction: HALF_PAGE, target: "pointer" });
    expect(matchScrollKey(key("PageDown", { metaKey: true }), true)).toEqual({ direction: 1, fraction: HALF_PAGE, target: "pointer" });
  });

  it("Shift retargets the stroke at the session list", () => {
    // Shift is the one modifier with a meaning: the session list, both ways.
    expect(matchScrollKey(key("PageDown", { shiftKey: true }), true)).toEqual({ direction: 1, fraction: HALF_PAGE, target: "sidebar" });
    expect(matchScrollKey(key("PageUp", { shiftKey: true }), true)).toEqual({ direction: -1, fraction: HALF_PAGE, target: "sidebar" });
  });

  it("every other key is ignored", () => {
    for (const other of ["Home", "End", "ArrowUp", " ", ""]) {
      expect(matchScrollKey(key(other), true)).toBeNull();
    }
  });
});

describe("page routing", () => {
  const route = (input: Partial<PageRouteInput>): string =>
    routePage({
      editorFocused: false,
      fieldFocused: false,
      pointerScrolls: false,
      pointerIsTranscript: false,
      focusInTranscript: false,
      bodyTarget: false,
      ...input,
    });

  it("an editor owns the page keys, wherever the pointer sits", () => {
    // Its keymap moves the caret half a viewport and scrolls after it: the
    // caret leads, the view follows. No scrollTop write can imitate that.
    expect(route({ editorFocused: true })).toBe("editor");
    expect(route({ editorFocused: true, pointerScrolls: true })).toBe("editor");
    expect(route({ editorFocused: true, fieldFocused: false, bodyTarget: true })).toBe("editor");
  });

  it("the pointer leads for everything that is not an editor", () => {
    expect(route({ pointerScrolls: true, fieldFocused: true })).toBe("pointer");
    expect(route({ pointerScrolls: true, focusInTranscript: true })).toBe("pointer");
  });

  it("the composer inside the transcript pages the transcript", () => {
    // The composer is editable but lives inside the scrollport: it is not an
    // editor surface, and paging the chat is the point of the plugin.
    expect(route({ focusInTranscript: true })).toBe("transcript");
  });

  it("a text field outside the transcript pages the panel it lives in", () => {
    expect(route({ fieldFocused: true })).toBe("field");
  });

  it("BODY pages the transcript, the ordinary reading state", () => {
    expect(route({ bodyTarget: true })).toBe("transcript");
  });

  it("anything else keeps its native paging", () => {
    // A sidebar list, a picker or a menu owns its own PageUp/PageDown.
    expect(route({})).toBe("native");
  });
});

describe("page key ownership", () => {
  /** No modifier held: the stroke a row cursor moves on. */
  const bare = { alt: false, ctrl: false, meta: false, shift: false };

  /** A stand-in element whose closest() reports one owner with that value. */
  const insideSurface = (value: string | null) => ({
    closest: (selector: string) => (selector === "[data-page-keys]" ? { getAttribute: () => value } : null),
  });

  it("an owner claiming the whole family keeps every stroke, modifiers included", () => {
    // The terminal is the whole-family surface: it forwards the page keys to
    // the program it runs, and that program may want them with modifiers.
    expect(claimsPageKeys(insideSurface("own") as unknown as EventTarget, bare)).toBe(true);
    expect(claimsPageKeys(insideSurface("own") as unknown as EventTarget, { ...bare, shift: true })).toBe(true);
    expect(
      claimsPageKeys(insideSurface("own") as unknown as EventTarget, { ...bare, meta: true, shift: true }),
    ).toBe(true);
  });

  it("a bare-claiming list keeps the modifier-less stroke", () => {
    // The row cursor moves on the bare key; that stroke stays with the pane.
    expect(claimsPageKeys(insideSurface("bare") as unknown as EventTarget, bare)).toBe(true);
  });

  it("a bare-claiming list gives up every chord, Shift included", () => {
    // Shift names the session list outright and ⌘/Ctrl page strokes are the
    // plugin's to route; the pane's own keymap refuses modifiers, so keeping
    // the chord would only leave it to a native scroll of the pane.
    expect(claimsPageKeys(insideSurface("bare") as unknown as EventTarget, { ...bare, shift: true })).toBe(false);
    expect(claimsPageKeys(insideSurface("bare") as unknown as EventTarget, { ...bare, meta: true })).toBe(false);
    expect(claimsPageKeys(insideSurface("bare") as unknown as EventTarget, { ...bare, ctrl: true })).toBe(false);
    expect(claimsPageKeys(insideSurface("bare") as unknown as EventTarget, { ...bare, alt: true })).toBe(false);
    expect(
      claimsPageKeys(insideSurface("bare") as unknown as EventTarget, { ...bare, meta: true, shift: true }),
    ).toBe(false);
  });

  it("an unknown claim value claims nothing", () => {
    expect(claimsPageKeys(insideSurface("next") as unknown as EventTarget, bare)).toBe(false);
    expect(claimsPageKeys(insideSurface(null) as unknown as EventTarget, bare)).toBe(false);
  });

  it("tolerates a null or non-element target", () => {
    expect(claimsPageKeys(null, bare)).toBe(false);
    expect(claimsPageKeys({} as EventTarget, bare)).toBe(false);
  });
});

describe("scrollport landing", () => {
  /** A stand-in element whose closest() reports one fixed ancestor. */
  const elementWhoseAncestor = (found: boolean) => ({
    closest: () => (found ? {} : null),
  });

  it("recognizes a target inside the transcript", () => {
    expect(landsInScrollport(elementWhoseAncestor(true) as unknown as EventTarget, "[data-conversation-scroll]")).toBe(true);
  });

  it("rejects a target outside it", () => {
    expect(landsInScrollport(elementWhoseAncestor(false) as unknown as EventTarget, "[data-conversation-scroll]")).toBe(false);
  });

  it("tolerates a null or non-element target", () => {
    expect(landsInScrollport(null, "[data-conversation-scroll]")).toBe(false);
    expect(landsInScrollport({} as EventTarget, "[data-conversation-scroll]")).toBe(false);
  });
});

describe("document-level targets", () => {
  it("recognizes BODY as the document-level focus state", () => {
    // Clicking the transcript focuses nothing, so the browser reports the
    // stroke against BODY. That is the ordinary reading case.
    expect(isBody({ tagName: "BODY" } as unknown as EventTarget)).toBe(true);
  });

  it("recognizes the document node itself", () => {
    expect(isBody({ nodeType: 9 } as unknown as EventTarget)).toBe(true);
  });

  it("does not mistake a real element for the document", () => {
    expect(isBody({ tagName: "DIV", nodeType: 1 } as unknown as EventTarget)).toBe(false);
  });

  it("tolerates null and primitives", () => {
    expect(isBody(null)).toBe(false);
    expect(isBody("BODY" as unknown as EventTarget)).toBe(false);
  });
});
