/**
 * The clipboard contract for a draft that carries attachments.
 *
 * Copying a selection out of the composer has two audiences, and they want
 * different things. Another application (a terminal, an editor, a chat) can only
 * use text, so the paths of the attached files are the only useful thing it can
 * receive: base64 of the bytes is noise to a human and to a shell. This same
 * composer, pasting back, wants the *structure* — which paths were attachments,
 * what their media types were, and where the text ended — so it can rebuild the
 * draft without guessing.
 *
 * Three flavours, and only two of them are read back:
 *
 *   - `text/plain` is the text followed by the paths, one per line, so a paste
 *     anywhere else yields something a person can act on. It is export-only: a
 *     path on the clipboard is a path, no matter which application put it there,
 *     and turning it into an attachment would upload bytes the user meant to
 *     mention. That is also why a bare path list is never read back;
 *   - {@link COMPOSER_CLIPBOARD_MIME} is the exact payload this composer reads
 *     back. It is authoritative when present, which is what keeps the plain text
 *     from having to be parsed unambiguously — the ambiguity is real (a draft may
 *     legitimately end with a path);
 *   - `text/html` carries the same payload in a hidden attribute. A draft made
 *     only of attachments has no selection, so its copy event's `clipboardData`
 *     is discarded and the write has to go through the asynchronous clipboard —
 *     which cannot carry a custom MIME type. The HTML flavour is what keeps that
 *     case round-tripping.
 *
 * Nothing here touches the DOM or React, so the format can be tested on its own.
 */

/** The custom clipboard type this composer writes and reads back. */
export const COMPOSER_CLIPBOARD_MIME = "application/x-dsh-composer+json";

/** Attribute carrying the structured payload inside the HTML flavour. */
export const COMPOSER_CLIPBOARD_HTML_ATTRIBUTE = "data-dsh-composer-clipboard";

/** Version of the structured payload; a reader rejects anything else. */
const PAYLOAD_VERSION = 1;

/** One attachment as the clipboard carries it. */
export interface ClipboardAttachment {
  /** Absolute path of the file on this machine. */
  readonly path: string;
  /** Display name, which is the file's own name for an attachment. */
  readonly name: string;
  /** Media type reported by the browser, empty when it had none. */
  readonly type: string;
  /** Which attachment kind the composer should rebuild. */
  readonly kind: "image" | "file";
}

/** The structured payload written to {@link COMPOSER_CLIPBOARD_MIME}. */
export interface ComposerClipboardPayload {
  readonly text: string;
  readonly attachments: readonly ClipboardAttachment[];
}

/** Read one clipboard type, as `DataTransfer.getData` does. */
export type ClipboardTypeReader = (type: string) => string;

/**
 * Serialize the structured flavour.
 * @param payload - text and attachments as copied.
 * @returns the JSON body written to the clipboard.
 */
export function encodePayload(payload: ComposerClipboardPayload): string {
  return JSON.stringify({
    v: PAYLOAD_VERSION,
    text: payload.text,
    attachments: payload.attachments.map(entry => ({
      path: entry.path,
      name: entry.name,
      type: entry.type,
      kind: entry.kind,
    })),
  });
}

/**
 * Read the structured flavour, rejecting anything this version does not own.
 *
 * Every field is re-validated rather than trusted: the clipboard is shared with
 * every other application on the machine, so a body with this MIME is not
 * evidence that this composer wrote it.
 * @param raw - clipboard body, or the empty string when the type is absent.
 * @returns the payload, or undefined when the body is not one of ours.
 */
export function decodePayload(raw: string | null | undefined): ComposerClipboardPayload | undefined {
  if (typeof raw !== "string" || raw === "") return undefined;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return undefined;
  }
  if (parsed === null || typeof parsed !== "object") return undefined;
  const record = parsed as Record<string, unknown>;
  if (record.v !== PAYLOAD_VERSION) return undefined;
  const text = typeof record.text === "string" ? record.text : "";
  const entries = Array.isArray(record.attachments) ? record.attachments : [];
  const attachments: ClipboardAttachment[] = [];
  for (const entry of entries) {
    if (entry === null || typeof entry !== "object") continue;
    const candidate = entry as Record<string, unknown>;
    const path = candidate.path;
    if (typeof path !== "string" || path === "") continue;
    attachments.push({
      path,
      name: typeof candidate.name === "string" && candidate.name !== "" ? candidate.name : baseName(path),
      type: typeof candidate.type === "string" ? candidate.type : "",
      kind: candidate.kind === "image" ? "image" : "file",
    });
  }
  // A body with nothing to restore would claim the paste and insert nothing,
  // which looks exactly like a clipboard that was empty. No writer produces it.
  if (text === "" && attachments.length === 0) return undefined;
  return { text, attachments };
}

/**
 * Compose the HTML flavour: the payload in a hidden attribute.
 *
 * The fragment is appended to whatever markup the editor already wrote, so the
 * rich representation another application receives is unchanged. Percent
 * encoding keeps quotes, angle brackets and non-ASCII text out of the attribute
 * without a second escaping scheme.
 * @param payload - text and attachments as copied.
 * @returns an HTML fragment carrying the same payload.
 */
export function encodeHtmlPayload(payload: ComposerClipboardPayload): string {
  return `<div ${COMPOSER_CLIPBOARD_HTML_ATTRIBUTE}="${encodeURIComponent(encodePayload(payload))}" hidden></div>`;
}

/**
 * Compose the visible half of an HTML write: a plain-text block as markup.
 *
 * The attachments-only copy goes through the asynchronous clipboard with two
 * flavours, and a rich target — a note, a document, another chat — pastes the
 * HTML one and not the plain text. With only the hidden payload in it, the
 * paste lands empty. `<pre>` keeps the line-per-path shape without a stylesheet
 * the target might strip.
 * @param text - plain text a person should see.
 * @returns an HTML fragment that renders as that text.
 */
export function encodeHtmlText(text: string): string {
  const escaped = text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");
  return `<pre>${escaped}</pre>`;
}

/**
 * Read the structured payload out of the HTML flavour.
 * @param html - clipboard `text/html` body, or the empty string when absent.
 * @returns the payload, or undefined when the markup carries none.
 */
export function decodeHtmlPayload(html: string | null | undefined): ComposerClipboardPayload | undefined {
  if (typeof html !== "string" || html === "") return undefined;
  const pattern = new RegExp(`${COMPOSER_CLIPBOARD_HTML_ATTRIBUTE}="([^"]*)"`, "u");
  const match = pattern.exec(html);
  if (match === null) return undefined;
  let encoded = "";
  try {
    encoded = decodeURIComponent(match[1] ?? "");
  } catch {
    return undefined;
  }
  return decodePayload(encoded);
}

/**
 * Read a clipboard as one of this composer's payloads.
 *
 * This is the only entry the paste handler uses, and it deliberately does not
 * look at `text/plain`. A bare path list is indistinguishable from a user
 * pasting a link, and the difference between "attach this file" and "mention
 * this path" is the user's intent, not a line shape the composer can guess.
 * @param read - clipboard reader, one call per type.
 * @returns the payload, or undefined when the clipboard is not this composer's.
 */
export function readClipboardPayload(read: ClipboardTypeReader): ComposerClipboardPayload | undefined {
  return decodePayload(read(COMPOSER_CLIPBOARD_MIME)) ?? decodeHtmlPayload(read("text/html"));
}

/**
 * Compose the plain-text flavour: the text, then one path per line.
 *
 * A blank line separates the two blocks, and it is omitted when the text is
 * empty so a pure-attachment copy is a bare path list.
 * @param text - the selected text, as the editor serialized it.
 * @param paths - absolute paths of the copied attachments, in draft order.
 * @returns the clipboard text.
 */
export function composePlainText(text: string, paths: readonly string[]): string {
  if (paths.length === 0) return text;
  const block = paths.join("\n");
  if (text === "") return block;
  // A text that already ends in a newline would otherwise leave two blank lines.
  return `${text.replace(/\n+$/u, "")}\n\n${block}`;
}

/**
 * The last path segment.
 * @param path - absolute or relative path.
 * @returns the file name.
 */
export function baseName(path: string): string {
  const parts = path.split(/[\\/]/u).filter(part => part !== "");
  return parts.at(-1) ?? path;
}

/**
 * Drop attachments the draft already has, and repeats inside one paste.
 *
 * Deduplication is by absolute path: that is the only identity a copied
 * attachment and a draft attachment are guaranteed to share, since the browser
 * `File` of the pasted copy is a new object. An attachment with no local path
 * (a clipboard image) has no identity to compare, so it never suppresses an
 * incoming one.
 * @param incoming - attachments the paste wants to add.
 * @param existingPaths - absolute paths already attached to the draft.
 * @returns the entries to add and the paths that were duplicates.
 */
export function dedupeAttachments(
  incoming: readonly ClipboardAttachment[],
  existingPaths: Iterable<string>,
): { readonly accepted: readonly ClipboardAttachment[]; readonly duplicates: readonly string[] } {
  const seen = new Set(existingPaths);
  const accepted: ClipboardAttachment[] = [];
  const duplicates: string[] = [];
  for (const entry of incoming) {
    if (seen.has(entry.path)) {
      duplicates.push(entry.path);
      continue;
    }
    seen.add(entry.path);
    accepted.push(entry);
  }
  return { accepted, duplicates };
}
