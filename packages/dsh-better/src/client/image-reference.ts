/**
 * The right-click "reference path" row for images, and the composer writes it
 * needs. Byte hashing and the host lookup live in `image-path.ts`.
 *
 * The host draws images in three places this plugin can see through the shared
 * context menu: message attachments, Markdown images inside a bubble, and the
 * right panel's image preview. The last two already know a filesystem path, but
 * a message attachment reaches the browser as an object URL built from the
 * stored bytes and carries no path at all — its durable reference names a
 * digest, not a location.
 *
 * The digest is the path. Every stored image lives at a content-addressed
 * location whose leaf is the SHA-256 of the same bytes the browser holds, so
 * hashing the blob and asking the host to translate that digest through
 * `AttachmentStore.imageHostPath()` recovers the canonical file without
 * guessing at `DSH_HOME`, re-uploading bytes, or reading the session log.
 *
 * The action writes the path as a normal `@` reference chip, which is the same
 * spelling the host's own file references use. A real file shows its path in
 * the chip; a stored attachment object shows a short digest label. The model
 * receives `@<path>`. Nothing about the image is pasted into the draft.
 */

import {
  absoluteFileAddress,
  pageImagePathDeps,
  resolveImagePath,
  type ImagePathDeps,
  type ImageReferenceTarget,
} from "./image-path.ts";
import { ImageAttachmentText } from "./image-attachment-node.tsx";
import { IMAGE_REFERENCE_ICON_KEY, ImageReferenceIcon } from "./image-reference-icon.tsx";
import { mentionOf } from "./mention.ts";

export { absoluteFileAddress, resolveImagePath, sha256Hex } from "./image-path.ts";
export type { ImagePathDeps, ImageReferenceTarget } from "./image-path.ts";

/** The trigger source name the chip is filed under; the host looks the codec up by it. */
export const IMAGE_REFERENCE_SOURCE = "lionad.image";

/** The trigger the source declares. Identity only: it never lists candidates. */
export const IMAGE_REFERENCE_TRIGGER = "@" as const;

/** The user-text rule and node id for sent attachment references. */
export const ATTACHMENT_TEXT_RULE_ID = "better.image-attachment";

/** The menu row id inside this plugin's contribution. */
export const IMAGE_REFERENCE_ACTION = "reference";

/** The span the composer hands out; only `captureInsertion` may produce one. */
export interface ImageReferenceSpan {
  readonly start: number;
  readonly end: number;
  readonly draftRev: number;
}

/** The one structured-reference write the input facade exposes. */
export interface ImageReferenceInsert {
  readonly source: string;
  readonly ref: string;
  readonly label: string;
  readonly clipboardText: string;
  /** The file glyph only when a click can open a real image file. */
  readonly appearance?: "file";
}

/** The facts one image reference carries, as the chip's `ref` stores them. */
interface ImageRefRecord {
  /** What the model reads and the sent bubble renders: workspace-relative when possible. */
  readonly path: string;
  /** What a click opens; kept apart because the reference path may be relative. */
  readonly absolute: string;
  /** The host's display name for the image, when it had one. */
  readonly name: string;
}

/** Everything one image reference needs, in the spellings the host uses. */
export interface ImageReferencePayload {
  /** Workspace-relative when the image lives under the session's cwd, absolute otherwise. */
  readonly path: string;
  /** The canonical absolute location; the chip's click target. */
  readonly absolute: string;
  /** Chip text: the path itself, so the composer shows what the model will read. */
  readonly label: string;
  /** File glyph for a real file; a stored object has no preview to open. */
  readonly appearance?: "file";
  /** Draft text and model text: `@<path>`. */
  readonly text: string;
  /** The chip's `ref`: the record as JSON. */
  readonly ref: string;
}

/** The composer capabilities the writer needs, injected as a plain object. */
export interface ImageInsertionDeps {
  readonly captureSpan: () => ImageReferenceSpan | undefined;
  readonly insertReference: (insert: ImageReferenceInsert, span: ImageReferenceSpan) => boolean;
  readonly insertText: (text: string, span: ImageReferenceSpan) => boolean;
  /** Whether a chip would survive to send time. Read per write. */
  readonly canInsertReference: boolean;
}

/** Which channel took the reference, or that neither did. */
export type ImageInsertionResult = "reference" | "text" | "failed";

/** The session input facade, narrowed to the two write channels and focus. */
export interface ImageInputFace {
  readonly actions?: {
    captureInsertion?(): ImageReferenceSpan | undefined;
    insertText?(text: string, span: ImageReferenceSpan): boolean;
  };
  insertReference?(insert: ImageReferenceInsert, span: ImageReferenceSpan): boolean;
  focus?(): void;
  notify?(level: "info" | "error", text: string): void;
}

/**
 * Reduce a path to the workspace vocabulary the host's references use.
 *
 * The session cwd is the base the host itself resolves `@` paths against, so a
 * file under it is spelled relative for the same reason the file explorer
 * spells it that way: the model reads a project path, not this machine's home
 * directory. Case folding only decides whether the prefix matches; the returned
 * tail keeps the spelling the caller supplied.
 * @param path - absolute path.
 * @param cwd - session workspace root, or undefined when unknown.
 * @returns the relative path when it is inside the workspace, else `path`.
 */
export function workspaceReferencePath(path: string, cwd: string | undefined): string {
  if (cwd === undefined || cwd === "") return path;
  const normalize = (value: string): string => value.replace(/\\/gu, "/").replace(/\/+$/u, "");
  const candidate = normalize(path);
  const root = normalize(cwd);
  if (root === "" || candidate.length <= root.length) return path;
  if (candidate.slice(0, root.length).toLowerCase() !== root.toLowerCase()) return path;
  if (candidate.charAt(root.length) !== "/") return path;
  return candidate.slice(root.length + 1);
}

/** The last segment of a path, which is what a chip falls back to. */
function leafOf(path: string): string {
  const clean = path.replace(/\\/gu, "/").replace(/\/+$/u, "");
  const cut = clean.lastIndexOf("/");
  return cut < 0 ? clean : clean.slice(cut + 1);
}

/** A path inside the attachment store's content-addressed object tree. */
const ATTACHMENT_OBJECT = /\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;

/** The digest of a content-addressed attachment object, when the path names one. */
export function attachmentDigestOf(path: string): string | undefined {
  const match = ATTACHMENT_OBJECT.exec(path.replace(/\\/gu, "/"));
  return match?.[1]?.toLowerCase();
}

/** The translator shape this module needs. */
export type ImageTranslate = (key: string) => string;

/**
 * The chip text for one reference.
 *
 * A real file keeps its path, which is short in the common case and says where
 * the model will read. A pasted image has no name of its own: its stored leaf is
 * a 64-character digest that renders as the same prefix for every screenshot,
 * so the label pairs the localized noun with the digest's first eight characters
 * instead.
 * @param path - the reference path written to the draft.
 * @param translate - package translator.
 * @returns the chip text.
 */
export function imageReferenceLabel(path: string, translate: ImageTranslate): string {
  const digest = attachmentDigestOf(path);
  return digest === undefined ? path : `${translate("image.label")} · ${digest.slice(0, 8)}`;
}

/**
 * Build the three spellings of one image reference.
 * @param path - the reference path, already relativized when possible.
 * @param name - display name from the host, when it had one.
 * @param absolute - the canonical absolute location; defaults to `path`.
 * @returns the payload; draft and model text are the same string.
 */
export function imageReferencePayload(
  path: string,
  name: string | undefined,
  absolute: string = path,
  translate: ImageTranslate = key => key,
): ImageReferencePayload {
  const display = name?.trim() || leafOf(path) || "image";
  const record: ImageRefRecord = { path, absolute, name: display };
  return {
    path,
    absolute,
    label: imageReferenceLabel(path, translate),
    ...(attachmentDigestOf(path) === undefined ? { appearance: "file" as const } : {}),
    text: mentionOf(path),
    ref: JSON.stringify(record),
  };
}

/**
 * Decode a chip's `ref` back into the facts it carries.
 *
 * A malformed ref must not block the send: the host treats a throwing codec as
 * a failed submission and keeps the draft, which would strand a chip the reader
 * can no longer explain.
 * @param ref - the chip's `ref` string.
 * @returns the record, or undefined when the ref is not ours.
 */
export function decodeImageRef(ref: string): ImageRefRecord | undefined {
  let parsed: unknown;
  try {
    parsed = JSON.parse(ref);
  } catch {
    return undefined;
  }
  if (parsed === null || typeof parsed !== "object") return undefined;
  const fields = parsed as Partial<Record<keyof ImageRefRecord, unknown>>;
  if (typeof fields.path !== "string" || fields.path === "") return undefined;
  return {
    path: fields.path,
    absolute: typeof fields.absolute === "string" && fields.absolute !== "" ? fields.absolute : fields.path,
    name: typeof fields.name === "string" && fields.name !== "" ? fields.name : leafOf(fields.path),
  };
}

/** The clipboard projection of one chip; the codec's synchronous half. */
export function imageRefClipboardText(ref: string): string {
  const record = decodeImageRef(ref);
  return record === undefined ? `@${ref}` : mentionOf(record.path);
}

/** The model text of one chip; the codec's asynchronous half. */
export function imageRefModelText(ref: string): Promise<string> {
  return Promise.resolve(imageRefClipboardText(ref));
}

/**
 * Write one image reference into the composer.
 *
 * The chip is preferred because it stays atomic and clickable; plain text is
 * the fallback for a host whose reference source did not register, or whose
 * draft revision moved between capture and write.
 * @param deps - the composer capabilities.
 * @param payload - the reference to write.
 * @returns which channel accepted it.
 */
export function insertImageReference(
  deps: ImageInsertionDeps,
  payload: ImageReferencePayload,
): ImageInsertionResult {
  const insert: ImageReferenceInsert = {
    source: IMAGE_REFERENCE_SOURCE,
    ref: payload.ref,
    label: payload.label,
    clipboardText: payload.text,
    ...(payload.appearance === undefined ? {} : { appearance: payload.appearance }),
  };
  if (deps.canInsertReference) {
    const first = deps.captureSpan();
    if (first !== undefined && deps.insertReference(insert, first)) return "reference";
    // The revision may have been superseded by an edit that landed between the
    // two writes; re-capture once before giving up on the chip.
    const second = deps.captureSpan();
    if (second !== undefined && deps.insertReference(insert, second)) return "reference";
  }
  const span = deps.captureSpan();
  if (span === undefined) return "failed";
  return deps.insertText(payload.text, span) ? "text" : "failed";
}

/** The session list shape this module reads for one session's cwd. */
interface SessionListFace {
  list?: { getSnapshot?(): { readonly byId?: Readonly<Record<string, { readonly cwd?: string } | null>> } };
}

/** What the context-menu run needs from the plugin context. */
export interface ImageReferenceRunDeps {
  readonly translate: (key: string) => string;
  readonly resolvePath: (target: ImageReferenceTarget) => Promise<string | undefined>;
  readonly currentSessionId: () => string | undefined;
  readonly cwdOf: (sessionId: string) => string | undefined;
  readonly inputFor: (sessionId: string) => ImageInputFace | undefined;
  readonly canInsertReference: () => boolean;
  readonly notify: (text: string) => void;
}

/**
 * Run one "reference path" click end to end.
 *
 * Every failure is surfaced through `notify` and answered `false`; the menu
 * registry turns a rejection into its generic failure toast, which would hide
 * the one fact the reader needs — that this particular image has no path.
 * @param target - the clicked image.
 * @param deps - path lookup, session resolution, composer writes and copy.
 * @returns whether a reference reached the composer.
 */
export async function referenceImage(
  target: ImageReferenceTarget,
  deps: ImageReferenceRunDeps,
): Promise<boolean> {
  let absolute: string | undefined;
  try {
    absolute = await deps.resolvePath(target);
  } catch {
    absolute = undefined;
  }
  if (absolute === undefined) {
    deps.notify(deps.translate("image.noPath"));
    return false;
  }
  const sessionId = target.sessionId ?? deps.currentSessionId();
  if (sessionId === undefined) {
    deps.notify(deps.translate("image.noSession"));
    return false;
  }
  const facade = deps.inputFor(sessionId);
  if (facade === undefined) {
    deps.notify(deps.translate("image.noSession"));
    return false;
  }
  const payload = imageReferencePayload(
    workspaceReferencePath(absolute, deps.cwdOf(sessionId)),
    target.name,
    absolute,
    deps.translate,
  );
  const result = insertImageReference(
    {
      captureSpan: () => facade.actions?.captureInsertion?.(),
      insertReference: (insert, span) => facade.insertReference?.(insert, span) ?? false,
      insertText: (text, span) => facade.actions?.insertText?.(text, span) ?? false,
      canInsertReference: deps.canInsertReference(),
    },
    payload,
  );
  if (result === "failed") {
    // A mounted composer carries its own banner; the menu toast is only the
    // fallback for a host whose facade has no notice channel.
    if (facade.notify === undefined) deps.notify(deps.translate("image.failed"));
    else facade.notify("error", deps.translate("image.failed"));
    return false;
  }
  facade.focus?.();
  return true;
}

/** The source shape `ctx.inputTriggers` accepts, narrowed to what this module fills in. */
export interface ImageReferenceSource {
  readonly trigger: "@";
  readonly name: string;
  readonly showGroupTitle: boolean;
  candidates(): Promise<readonly never[]>;
  onPick(): undefined;
  readonly codec: {
    clipboardText(ref: string): string;
    serialize(ref: string): Promise<string>;
  };
  openReference(session: unknown, reference: { readonly ref: string; readonly appearance?: string }): boolean;
}

/** Suffixes the right panel can actually render; the attachment object has none. */
const IMAGE_FILE = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;

/**
 * Build the trigger source that gives image chips an identity at send time.
 *
 * It contributes no `@` menu rows: the host already owns that menu for real file
 * references, and an empty second group would only take a row. The host requires
 * a codec because send-time serialization looks it up by name.
 * @param openPath - opens one absolute image path in the right panel; false leaves the gesture alone.
 * @returns the source to register.
 */
export function createImageReferenceSource(
  openPath: (path: string) => boolean = () => false,
): ImageReferenceSource {
  return {
    trigger: IMAGE_REFERENCE_TRIGGER,
    name: IMAGE_REFERENCE_SOURCE,
    showGroupTitle: false,
    async candidates() {
      return [];
    },
    onPick() {
      return undefined;
    },
    codec: {
      clipboardText: imageRefClipboardText,
      serialize: imageRefModelText,
    },
    openReference(_session, reference) {
      const record = decodeImageRef(reference.ref);
      // A stored attachment object has a digest for a leaf and no suffix, so the
      // right panel has no renderer to give it; the chip stays inert there
      // instead of opening an "unsupported" tab.
      if (record === undefined || !IMAGE_FILE.test(record.absolute)) return false;
      try {
        return openPath(record.absolute);
      } catch {
        return false;
      }
    },
  };
}

/** One matched user-text reference: the host's own `file` node with our label. */
export interface AttachmentTextNode {
  readonly id: "better.image-attachment";
  readonly start: number;
  readonly end: number;
  readonly data: { readonly path: string; readonly label: string };
}

/** The rule shape the conversation's user-text registry accepts. */
export interface AttachmentTextRule {
  readonly id: string;
  readonly order: number;
  match(text: string, from: number): AttachmentTextNode | undefined;
}

/** A stored attachment path inside sent user text. */
const ATTACHMENT_MENTION = /@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;

/**
 * Label attachment paths in sent user text.
 *
 * The draft chip is short, but the sent bubble parses the wire text with the
 * host's own file rule, whose label is the path's last segment: a 64-character
 * digest. This rule runs first (lower order) over the same spelling, keeps the
 * host's `file` node and its click behaviour, and supplies the same short label
 * the draft showed. Only content-addressed objects are claimed; every other
 * `@path` is left to the host.
 * @param translate - package translator.
 * @returns the rule to register.
 */
export function createAttachmentTextRule(translate: ImageTranslate): AttachmentTextRule {
  return {
    id: ATTACHMENT_TEXT_RULE_ID,
    order: 20,
    match(text, from) {
      ATTACHMENT_MENTION.lastIndex = from;
      const match = ATTACHMENT_MENTION.exec(text);
      if (match === null || match.index === undefined) return undefined;
      const path = match[1] ?? "";
      const digest = match[2] ?? "";
      if (path === "" || digest === "") return undefined;
      return {
        id: ATTACHMENT_TEXT_RULE_ID,
        start: match.index,
        end: match.index + match[0].length,
        data: { path, label: `${translate("image.label")} · ${digest.slice(0, 8)}` },
      };
    },
  };
}

/** The slice of `ctx.inputTriggers` this module registers into. */
interface InputTriggersFace {
  registerSource(source: ImageReferenceSource): () => void;
}

/** The scope a soft probe hands back. */
interface InputTriggersScope {
  readonly inputTriggers: InputTriggersFace;
  effect(callback: () => () => void, label: string): unknown;
}

/** One menu action, narrowed to the fields this module fills in. */
interface ImageMenuAction {
  readonly id: string;
  readonly label: string;
  run(): Promise<void>;
}

/** The menu contribution this module registers. */
interface ImageMenuContribution {
  readonly id: string;
  readonly target: "image";
  readonly order: number;
  resolve(target: ImageReferenceTarget): readonly ImageMenuAction[];
}

/** The slice of `ctx.contextMenus` this module calls. */
interface ContextMenusFace {
  register(contribution: ImageMenuContribution): () => void;
  notify(text: string, success?: boolean): void;
}

/** The scope the menu soft probe hands back. */
interface ContextMenuScope {
  readonly contextMenus: ContextMenusFace;
  effect(callback: () => () => void, label: string): unknown;
}

/** The scope the `uiConversation` soft probe hands back. */
interface TextScope {
  readonly uiConversation?: ImageReferenceContextLike["uiConversation"];
  effect(callback: () => () => void, label: string): unknown;
}

/** The slice of the client context this installer probes. */
export interface ImageReferenceContextLike {
  readonly sessions?: SessionListFace;
  readonly uiConversation?: {
    readonly userText?: { register(rule: AttachmentTextRule): () => void };
  };
  readonly slots?: {
    inject?(key: string, callback: () => () => void): (() => void) | undefined;
    register(options: { readonly name: string; readonly key: string; readonly priority?: number }, component: unknown): () => void;
  };
  get?(name: string): unknown;
  inject?<T>(dependencies: readonly string[], callback: (scope: T) => void): (() => void) | undefined;
}

/** What the installer needs from its owner. */
export interface ImageReferenceOptions {
  readonly translate: (key: string) => string;
  readonly currentSessionId: () => string | undefined;
  /** Byte/digest/lookup overrides; tests bind fakes, the page binds `fetch`. */
  readonly pathDeps?: ImagePathDeps;
  /** Opens one absolute path in the right panel; probed lazily by the caller. */
  readonly openPath?: (path: string) => boolean;
}

/** Read a service through the non-throwing resolver. */
function readService(ctx: unknown, name: string): unknown {
  if (ctx === null || typeof ctx !== "object") return undefined;
  const getter = (ctx as { get?: unknown }).get;
  if (typeof getter === "function") {
    try {
      return (getter as (this: unknown, key: string) => unknown).call(ctx, name);
    } catch {
      return undefined;
    }
  }
  return (ctx as Record<string, unknown>)[name];
}

/** Resolve one session's cwd from the catalog snapshot. */
function sessionCwd(ctx: ImageReferenceContextLike, sessionId: string): string | undefined {
  const snapshot = ctx.sessions?.list?.getSnapshot?.();
  const row = snapshot?.byId?.[sessionId];
  return typeof row?.cwd === "string" && row.cwd !== "" ? row.cwd : undefined;
}

/** Resolve the per-session composer facade, tolerating a released generation. */
function sessionInput(ctx: ImageReferenceContextLike, sessionId: string): ImageInputFace | undefined {
  try {
    const sessions = ctx.sessions as { scope?(id: string): unknown } | undefined;
    const actx = sessions?.scope?.(sessionId);
    if (actx === undefined) return undefined;
    const conversation = readService(actx, "conversation") as
      | { input?: { for?(scope: unknown): ImageInputFace | undefined } }
      | undefined;
    return conversation?.input?.for?.(actx);
  } catch {
    return undefined;
  }
}

/**
 * Install the image-reference row and its trigger source.
 *
 * Both services are soft probes: a host without the shared context menu or the
 * input-trigger pipeline must still get every other feature of this package.
 * @param ctx - client context.
 * @param options - copy, session lookup and test seams.
 * @returns a disposer that withdraws both registrations.
 */
export function installImageReference(
  ctx: ImageReferenceContextLike,
  options: ImageReferenceOptions,
): () => void {
  const pathDeps = options.pathDeps ?? pageImagePathDeps();
  let sourceReady = false;
  const stopSource = ctx.inject?.<InputTriggersScope>(["inputTriggers"], (scope) => {
    // A partial stub may hand back a scope without the service; registering
    // against it would take the whole plugin down for one optional row.
    if (scope.inputTriggers === undefined) return;
    scope.effect(() => {
      const remove = scope.inputTriggers.registerSource(
        createImageReferenceSource(options.openPath ?? (() => false)),
      );
      sourceReady = true;
      return () => {
        sourceReady = false;
        remove();
      };
    }, "dsh-better: image reference source");
  });
  const stopText = ctx.inject?.<TextScope>(["uiConversation"], (scope) => {
      const userText = scope.uiConversation?.userText;
      if (userText === undefined) return;
      scope.effect(
        () => userText.register(createAttachmentTextRule(options.translate)),
        "dsh-better: image attachment label",
      );
    },
  );
  const slots = ctx.slots;
  const stopNode = slots?.inject?.("conversation.user.text.node", () =>
    slots.register(
      { name: "conversation.user.text.node", key: ATTACHMENT_TEXT_RULE_ID, priority: 100 },
      ImageAttachmentText,
    ),
  );
  const stopIcon = slots?.inject?.("contextMenu.icon", () =>
    slots.register({ name: "contextMenu.icon", key: IMAGE_REFERENCE_ICON_KEY }, ImageReferenceIcon),
  );
  const stopMenu = ctx.inject?.<ContextMenuScope>(["contextMenus"], (scope) => {
    if (scope.contextMenus === undefined) return;
    scope.effect(
      () =>
        scope.contextMenus.register({
          id: "better.image.reference",
          target: "image",
          order: 40,
          resolve: target => {
            // A remote image has no local bytes to hash; showing a row that can
            // only fail would teach the reader the feature is broken.
            if (target.path === undefined && /^https?:/iu.test(target.url)) return [];
            return [{
              id: IMAGE_REFERENCE_ACTION,
              label: options.translate("image.reference"),
              icon: { key: IMAGE_REFERENCE_ICON_KEY },
              run: async () => {
                await referenceImage(target, {
                  translate: options.translate,
                  resolvePath: candidate => resolveImagePath(candidate, pathDeps),
                  currentSessionId: options.currentSessionId,
                  cwdOf: sessionId => sessionCwd(ctx, sessionId),
                  inputFor: sessionId => sessionInput(ctx, sessionId),
                  canInsertReference: () => sourceReady,
                  notify: text => scope.contextMenus.notify(text),
                });
              },
            }];
          },
        }),
      "dsh-better: image reference menu",
    );
  });
  return () => {
    stopSource?.();
    stopText?.();
    stopNode?.();
    stopIcon?.();
    stopMenu?.();
  };
}
