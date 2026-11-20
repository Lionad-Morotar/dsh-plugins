/**
 * The clipboard contract, pinned at the decisions it exists for.
 *
 *   - a copy from this composer pastes back into it exactly: the text, the
 *     attachments, and their order, without either side guessing;
 *   - the plain-text flavour is usable on its own, because the commonest target
 *     of a copy is not this composer but a shell, an editor or another chat;
 *   - the plain-text flavour is never read back. A path copied from anywhere is
 *     text; only a payload this composer wrote may rebuild an attachment, or
 *     pasting a file link would upload the file it names;
 *   - a clipboard body is not trusted because it carries this MIME: every field is
 *     re-validated, since any application on the machine can write that type.
 */
import { describe, expect, it } from "vitest";

import {
  COMPOSER_CLIPBOARD_MIME,
  baseName,
  composePlainText,
  decodeHtmlPayload,
  decodePayload,
  dedupeAttachments,
  encodeHtmlPayload,
  encodeHtmlText,
  encodePayload,
  readClipboardPayload,
  type ClipboardAttachment,
} from "../src/client/composer-clipboard.ts";

/** One copied image, in the shape the copy handler builds. */
const IMAGE: ClipboardAttachment = {
  path: "/Users/lionad/Desktop/shot.png",
  name: "shot.png",
  type: "image/png",
  kind: "image",
};

/** One copied document, alongside the image so order is observable. */
const FILE: ClipboardAttachment = {
  path: "/Users/lionad/Desktop/notes with space.pdf",
  name: "notes with space.pdf",
  type: "application/pdf",
  kind: "file",
};

describe("structured clipboard flavour", () => {
  it("round-trips text, attachments and their order", () => {
    const body = encodePayload({ text: "看下这两份材料", attachments: [IMAGE, FILE] });
    expect(decodePayload(body)).toEqual({ text: "看下这两份材料", attachments: [IMAGE, FILE] });
  });

  it("is written under a custom type, never as the text flavour", () => {
    expect(COMPOSER_CLIPBOARD_MIME).toBe("application/x-dsh-composer+json");
    expect(COMPOSER_CLIPBOARD_MIME).not.toContain("text/plain");
  });

  it("rejects a body this version does not own", () => {
    expect(decodePayload("")).toBeUndefined();
    expect(decodePayload(null)).toBeUndefined();
    expect(decodePayload("not json")).toBeUndefined();
    expect(decodePayload("[]")).toBeUndefined();
    expect(decodePayload(JSON.stringify({ v: 2, text: "", attachments: [] }))).toBeUndefined();
    expect(decodePayload(JSON.stringify({ text: "", attachments: [] }))).toBeUndefined();
  });

  it("rejects a body with nothing to restore", () => {
    // Claiming the paste for an empty payload would swallow it silently.
    expect(decodePayload(JSON.stringify({ v: 1, text: "", attachments: [] }))).toBeUndefined();
  });

  it("keeps only entries that name a path, and fills a missing name from it", () => {
    const body = JSON.stringify({
      v: 1,
      text: "",
      attachments: [
        { path: "/a/b.png", type: "image/png", kind: "image" },
        { path: "", name: "dropped", type: "", kind: "file" },
        { name: "no path at all", kind: "file" },
        "garbage",
      ],
    });
    expect(decodePayload(body)).toEqual({
      text: "",
      attachments: [{ path: "/a/b.png", name: "b.png", type: "image/png", kind: "image" }],
    });
  });
});

describe("plain-text flavour", () => {
  it("appends one path per line after the text", () => {
    expect(composePlainText("看下这两份材料", [IMAGE.path, FILE.path])).toBe(
      `看下这两份材料\n\n${IMAGE.path}\n${FILE.path}`,
    );
  });

  it("is a bare path list when the draft has no text", () => {
    expect(composePlainText("", [IMAGE.path])).toBe(IMAGE.path);
  });

  it("leaves the text alone when there is nothing to append", () => {
    expect(composePlainText("只有文字", [])).toBe("只有文字");
  });

  it("does not grow a second blank line when the text already ends in one", () => {
    expect(composePlainText("第一段\n", [IMAGE.path])).toBe(`第一段\n\n${IMAGE.path}`);
  });
});

describe("reading a clipboard", () => {
  it("reads the structured flavour when the custom MIME survives", () => {
    const body = encodePayload({ text: "看下这两份材料", attachments: [IMAGE, FILE] });
    const types = new Map<string, string>([
      [COMPOSER_CLIPBOARD_MIME, body],
      ["text/plain", "看下这两份材料\n\n/Users/lionad/Desktop/shot.png"],
    ]);
    expect(readClipboardPayload(type => types.get(type) ?? "")).toEqual({
      text: "看下这两份材料",
      attachments: [IMAGE, FILE],
    });
  });

  it("reads the HTML flavour when the custom MIME was dropped", () => {
    const html = `<p>看下这两份材料</p>${encodeHtmlPayload({ text: "看下这两份材料", attachments: [IMAGE] })}`;
    expect(readClipboardPayload(type => (type === "text/html" ? html : ""))).toEqual({
      text: "看下这两份材料",
      attachments: [IMAGE],
    });
  });

  it("does not read a plain path as a payload", () => {
    // The regression: a path copied from a terminal, a file link or another chat
    // is text. Turning it into an attachment uploads bytes the user meant to name.
    const types = new Map<string, string>([["text/plain", IMAGE.path]]);
    expect(readClipboardPayload(type => types.get(type) ?? "")).toBeUndefined();
  });

  it("rejects an HTML body whose marker is malformed", () => {
    expect(decodeHtmlPayload('<div data-dsh-composer-clipboard="not json" hidden></div>')).toBeUndefined();
    expect(decodeHtmlPayload('<div data-dsh-composer-clipboard="%E0%A4%A" hidden></div>')).toBeUndefined();
    expect(decodeHtmlPayload("<p>ordinary markup</p>")).toBeUndefined();
    expect(decodeHtmlPayload("")).toBeUndefined();
  });

  it("round-trips through the HTML flavour", () => {
    const payload = { text: "看下这两份材料", attachments: [IMAGE, FILE] };
    const html = encodeHtmlPayload(payload);
    expect(decodeHtmlPayload(html)).toEqual(payload);
  });
});

describe("the HTML flavour", () => {
  it("renders the paths visibly, because a rich target pastes that half", () => {
    // An attachments-only copy writes both flavours; a note, a document or
    // another chat takes the HTML one. With only the hidden payload in it the
    // paste lands empty, which is the one thing the plain path list never did.
    const html = `${encodeHtmlText(IMAGE.path)}${encodeHtmlPayload({ text: "", attachments: [IMAGE] })}`;
    expect(html.startsWith(`<pre>${IMAGE.path}</pre>`)).toBe(true);
    expect(readClipboardPayload(type => (type === "text/html" ? html : ""))).toEqual({
      text: "",
      attachments: [IMAGE],
    });
  });

  it("escapes markup a filename could carry", () => {
    expect(encodeHtmlText("/tmp/a<b>&c.png")).toBe("<pre>/tmp/a&lt;b&gt;&amp;c.png</pre>");
  });
});

describe("rebuilding attachments from a paste", () => {
  it("drops what the draft already has", () => {
    const result = dedupeAttachments([IMAGE, FILE], [IMAGE.path]);
    expect(result.accepted).toEqual([FILE]);
    expect(result.duplicates).toEqual([IMAGE.path]);
  });

  it("drops a repeat inside one paste", () => {
    const result = dedupeAttachments([IMAGE, IMAGE], []);
    expect(result.accepted).toEqual([IMAGE]);
    expect(result.duplicates).toEqual([IMAGE.path]);
  });

  it("never suppresses an incoming attachment for one without a path", () => {
    // A clipboard screenshot has no path, so it cannot claim any path is a duplicate.
    const result = dedupeAttachments([IMAGE], [""]);
    expect(result.accepted).toEqual([IMAGE]);
  });

  it("names a rebuilt attachment from its path", () => {
    expect(baseName("/Users/lionad/Desktop/notes with space.pdf")).toBe("notes with space.pdf");
    expect(baseName("C:\\Users\\lionad\\a.png")).toBe("a.png");
  });
});
