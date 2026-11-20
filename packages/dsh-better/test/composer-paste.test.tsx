// @vitest-environment jsdom
/**
 * What the composer claims from a paste, and what it has to leave alone.
 *
 * The clipboard round-trip exists for drafts this composer itself copied: the
 * same text, the same attachments, in the same order. Everything else on the
 * clipboard belongs to somebody else — most of all a bare absolute path, which
 * a person pastes to *mention* a file, not to upload its bytes. Treating that
 * path as an attachment is silent when the file exists (the sentence becomes a
 * chip) and destructive when it does not (the paste is swallowed and answered
 * with "the file no longer exists"), which is the regression pinned here.
 *
 * The positive half matters just as much: the writer and the reader are two
 * different code paths, and a reader that stops recognising its own writer would
 * look exactly like a clipboard that never round-trips.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  createComposerAttachments,
  type ComposerAttachmentsProps,
  type WorkspaceReaderLike,
} from "../src/client/composer-attachments.tsx";
import {
  COMPOSER_CLIPBOARD_MIME,
  encodeHtmlPayload,
  encodePayload,
} from "../src/client/composer-clipboard.ts";

/** The `better` strings this surface can show, resolved like the real dictionary. */
const STRINGS: Readonly<Record<string, string>> = {
  "attach.pasteMissing": "missing",
  "attach.pasteReferenced": "referenced",
  "attach.pasteBusy": "busy",
  "attach.copyFailed": "copy failed",
  "attach.copySkipped": "copy skipped",
};

/** React's act flag, shared by every mounted root in this file. */
const globals = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };

/** A path of the shape a person pastes when they mean "read this file". */
const PASTED_PATH =
  "/Users/lionad/Github/86Links/ai.86links.com/.planning/wayfinder/server-go-migration/map.md";

/** Every root mounted by one test, unmounted in `afterEach`. */
const roots: Root[] = [];

/** One mounted composer surface, with the calls it made recorded. */
interface Mounted {
  /** The element the paste lands on, as the shell's own editable is. */
  readonly editable: HTMLElement;
  /** Text this surface pushed into the composer. */
  readonly inserted: string[];
  /** File batches this surface handed to the shell's intake. */
  readonly added: (readonly File[])[];
  /** Notices currently on screen. */
  readonly notices: () => readonly string[];
  /** Dispatch one paste event carrying these clipboard types. */
  readonly paste: (data: Readonly<Record<string, string>>) => Event;
}

/**
 * Mount the attachment surface inside a composer card.
 * @param reader - the workspace file reader handed to a paste, when the test has one.
 * @returns the surface and the calls it made.
 */
function mount(reader?: WorkspaceReaderLike): Mounted {
  const inserted: string[] = [];
  const added: (readonly File[])[] = [];

  const ComposerAttachments = createComposerAttachments({
    native: () => () => null,
    pathOf: () => "",
    reader: () => reader,
    translate: () => key => STRINGS[key] ?? key,
  });

  const card = document.createElement("div");
  card.setAttribute("data-composer-card", "");
  const surface = document.createElement("div");
  const editable = document.createElement("div");
  editable.setAttribute("contenteditable", "true");
  card.append(surface, editable);
  document.body.append(card);

  const props: ComposerAttachmentsProps = {
    sessionId: "session-1",
    attachments: [],
    inputActions: {
      captureInsertion: () => ({ start: 0, end: 0, draftRev: 1 }),
      insertText: (text: string) => {
        inserted.push(text);
        return true;
      },
    },
    onAddFiles: files => {
      added.push(files);
    },
  };

  const root = createRoot(surface);
  roots.push(root);
  act(() => {
    root.render(createElement(ComposerAttachments, props));
  });

  return {
    editable,
    inserted,
    added,
    notices: () => Array.from(card.querySelectorAll('[role="status"]')).map(node => node.textContent ?? ""),
    paste: data => {
      const event = new Event("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(event, "clipboardData", {
        value: {
          types: Object.keys(data),
          getData: (type: string) => data[type] ?? "",
        },
      });
      editable.dispatchEvent(event);
      return event;
    },
  };
}

beforeEach(() => {
  globals.IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  for (const root of roots.splice(0)) act(() => root.unmount());
  document.body.replaceChildren();
  globals.IS_REACT_ACT_ENVIRONMENT = false;
});

describe("pasting a path", () => {
  it("leaves a path the user typed or copied elsewhere as text", async () => {
    // The reader can serve this file: the old behaviour uploaded it, turning a
    // mention into an attachment the user never asked for.
    const surface = mount({
      readBytes: async () => ({ ok: true, value: { data: new Uint8Array([1]) } }),
      stat: async () => ({ ok: true, value: { bytes: 1 } }),
    });

    let event: Event | undefined;
    await act(async () => {
      event = surface.paste({ "text/plain": PASTED_PATH });
      await Promise.resolve();
    });

    expect(event?.defaultPrevented).toBe(false);
    expect(surface.inserted).toEqual([]);
    expect(surface.added).toEqual([]);
    expect(surface.notices()).toEqual([]);
  });

  it("does not answer a path whose file no longer exists with an error", async () => {
    // The reported case: the path looks absolute, points at nothing, and the
    // paste used to vanish behind "1 个附件对应的文件已不存在，未粘贴".
    const surface = mount({
      readBytes: async () => ({ ok: false, error: new Error("ENOENT") }),
      stat: async () => ({ ok: false, error: new Error("ENOENT") }),
    });

    let event: Event | undefined;
    await act(async () => {
      event = surface.paste({ "text/plain": "/Github/86Links/ai.86links.com/map.md" });
      await Promise.resolve();
    });

    expect(event?.defaultPrevented).toBe(false);
    expect(surface.inserted).toEqual([]);
    expect(surface.notices()).toEqual([]);
  });

  it("leaves a multi-line path list from another application as text", async () => {
    const surface = mount({
      readBytes: async () => ({ ok: true, value: { data: new Uint8Array([1]) } }),
      stat: async () => ({ ok: true, value: { bytes: 1 } }),
    });

    let event: Event | undefined;
    await act(async () => {
      event = surface.paste({ "text/plain": `${PASTED_PATH}\n/tmp/notes.pdf` });
      await Promise.resolve();
    });

    expect(event?.defaultPrevented).toBe(false);
    expect(surface.added).toEqual([]);
  });
});

describe("pasting a draft this composer copied", () => {
  it("rebuilds text and attachments from the structured payload", async () => {
    const surface = mount({
      readBytes: async () => ({ ok: true, value: { data: new Uint8Array([1, 2, 3]) } }),
      stat: async () => ({ ok: true, value: { bytes: 3 } }),
    });
    const payload = encodePayload({
      text: "看下这张图",
      attachments: [{ path: "/tmp/shot.png", name: "shot.png", type: "image/png", kind: "image" }],
    });

    let event: Event | undefined;
    await act(async () => {
      event = surface.paste({ [COMPOSER_CLIPBOARD_MIME]: payload, "text/plain": "看下这张图\n\n/tmp/shot.png" });
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(event?.defaultPrevented).toBe(true);
    expect(surface.inserted[0]).toBe("看下这张图");
    expect(surface.added.map(files => files.map(file => file.name))).toEqual([["shot.png"]]);
  });

  it("rebuilds an attachments-only draft from the HTML flavour", async () => {
    // An attachments-only copy has no selection, so its write goes through the
    // asynchronous clipboard, which cannot carry the custom MIME type. The HTML
    // flavour is the only thing that makes that copy round-trip.
    const surface = mount({
      readBytes: async () => ({ ok: true, value: { data: new Uint8Array([1, 2, 3]) } }),
      stat: async () => ({ ok: true, value: { bytes: 3 } }),
    });
    const html = encodeHtmlPayload({
      text: "",
      attachments: [{ path: "/tmp/shot.png", name: "shot.png", type: "image/png", kind: "image" }],
    });

    let event: Event | undefined;
    await act(async () => {
      event = surface.paste({ "text/html": html, "text/plain": "/tmp/shot.png" });
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(event?.defaultPrevented).toBe(true);
    expect(surface.added.map(files => files.map(file => file.name))).toEqual([["shot.png"]]);
  });
});
