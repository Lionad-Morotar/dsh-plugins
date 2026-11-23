/**
 * Document sessions: one editable draft per (session, path), owned by the
 * explorer's client service so every renderer plugin sees the same text.
 *
 * The store is deliberately DOM-free and transport-free: the client entry
 * injects `open` and `save`. What it owns is the part that must not be
 * re-invented per renderer: identity, reference counting, the saved baseline,
 * and the two rules that make a shared draft safe — an answer from an earlier
 * request may never overwrite a newer draft, and a write is authorized by the
 * version the text was read at rather than by time.
 */
import type { AddressAction } from "dsh-fs-address/actions.ts";
import type { TargetKind } from "dsh-fs-address/kind.ts";

import { DOCUMENTS_SERVICE } from "../shared.ts";

import { createWorkspaceClient, type WorkspaceContextLike } from "./workspace-face.ts";
import { readAddressActions } from "./wire.ts";

/** A failure the session can paint, after transport envelopes are gone. */
export interface DocumentError {
  readonly code: string;
  readonly message: string;
}

/** Success from the injected opener. */
export interface OpenSuccess {
  readonly ok: true;
  readonly text: string;
  readonly version?: string | null;
  readonly bytes?: number;
}

/** Failure from the injected opener. */
export interface OpenFailure {
  readonly ok: false;
  readonly code: string;
  readonly message: string;
}

/** Whatever the injected opener answers. */
export type OpenResult = OpenSuccess | OpenFailure;

/** Load one whole document; the client entry binds this to the Remote face. */
export type OpenDocument = (
  sessionId: string,
  path: string,
  signal?: AbortSignal,
) => Promise<OpenResult>;

/** One write, as the transport receives it. */
export interface SaveRequest {
  readonly sessionId: string;
  readonly path: string;
  readonly text: string;
  /** The version the submitted text was read at; null when the host reported none. */
  readonly expectedVersion: string | null;
}

/** Success from the injected saver. */
export interface SaveSuccess {
  readonly ok: true;
  readonly version?: string | null;
  readonly bytes?: number;
}

/** Failure from the injected saver. */
export interface SaveFailure {
  readonly ok: false;
  readonly code: string;
  readonly message: string;
}

/** Whatever the injected saver answers. */
export type SaveResult = SaveSuccess | SaveFailure;

/** Replace one whole document behind a version guard. */
export type SaveDocument = (request: SaveRequest, signal?: AbortSignal) => Promise<SaveResult>;

/** One annotation write, as the transport receives it; the session is bound by the saver. */
export interface AnnotationSaveRequest {
  readonly sourceName: string;
  readonly dataBase64: string;
}

/** Whatever the annotation saver answers, after transport envelopes are gone. */
export type AnnotationSaveResult =
  | { readonly ok: true; readonly absolutePath: string; readonly bytes?: number }
  | { readonly ok: false; readonly code: string; readonly message: string };

/** Land one exported annotation PNG in the host's global tmp directory. */
export type SaveAnnotation = (request: AnnotationSaveRequest, signal?: AbortSignal) => Promise<AnnotationSaveResult>;

/** What one `save()` call answered, in the shape a close confirmation needs. */
export type SaveOutcome =
  | { readonly ok: true; readonly version: string | null }
  | { readonly ok: false; readonly code: string };

/** The immutable state a panel renders. */
export interface DocumentSnapshot {
  readonly status: "idle" | "loading" | "ready" | "failed";
  readonly text: string;
  readonly savedText: string;
  readonly version: string | null;
  readonly dirty: boolean;
  /** A write is in flight; the editor keeps accepting input meanwhile. */
  readonly saving: boolean;
  /** The last write lost the version guard; only a reload may clear it. */
  readonly conflict: boolean;
  /** Text a forced reload replaced; the conflict bar offers it back. */
  readonly discarded: string | null;
  readonly error: DocumentError | null;
}

/** One shared draft. */
export interface DocumentSession {
  getSnapshot(): DocumentSnapshot;
  /** Observe changes; the listener is not called on subscription. */
  subscribe(listener: () => void): () => void;
  /** Change the draft in memory only. */
  setDraft(text: string): void;
  /** Write the draft through the transport and advance the baseline with its answer. */
  save(): Promise<SaveOutcome>;
  /**
   * Re-read the document, replacing the draft on success.
   *
   * A dirty draft is left untouched unless `force` is set: the only caller
   * that forces is the conflict bar after the reader confirmed the discard.
   */
  reload(options?: { readonly force?: boolean }): Promise<void>;
  /** The live draft, for a copy action that must not depend on the transport. */
  copyDraft(): string;
  /**
   * Release this acquisition.
   *
   * A clean session is dropped when the count reaches zero; a dirty one stays,
   * because the panel that held it was the only owner of the reader's text.
   */
  dispose(): void;
}

/** The store the explorer's `fsExplorer` service exposes. */
export interface DocumentStore {
  acquire(sessionId: string, path: string): DocumentSession;
  /** An existing draft's snapshot, without creating or retaining anything. */
  peek(sessionId: string, path: string): DocumentSnapshot | undefined;
  /** An existing draft, for an action; the caller must not dispose what it did not acquire. */
  find(sessionId: string, path: string): DocumentSession | undefined;
  /** Drop one draft for good: discarded, saved and closed, or its file is gone. */
  forget(sessionId: string, path: string): void;
  /** Observe every draft; the listener is not called on subscription. */
  subscribe(listener: () => void): () => void;
  /** Monotonic count of publications, so a subscriber can cache its own read. */
  revision(): number;
}

/** What one mounted `fsExplorerDocuments` face must expose. */
export interface DocumentsFace {
  open(request: { readonly sessionId: string; readonly path: string }, signal?: AbortSignal): Promise<unknown> | unknown;
  /** Absent on hosts that predate the write channel. */
  save?(request: SaveRequest, signal?: AbortSignal): Promise<unknown> | unknown;
  /** Absent on hosts that predate the symlink follow. */
  locate?(request: { readonly sessionId: string; readonly path: string }, signal?: AbortSignal): Promise<unknown> | unknown;
  /** Absent on hosts that predate the annotation save channel. */
  saveAnnotation?(
    request: { readonly sessionId: string; readonly sourceName: string; readonly dataBase64: string },
    signal?: AbortSignal,
  ): Promise<unknown> | unknown;

}

/** The client context slice the resolver probes. */
export interface DocumentsContextLike {
  readonly fsExplorerDocuments?: unknown;
  readonly remote?: unknown;
  get?(name: string): unknown;
}

/** Snapshot before the first reload. */
const IDLE: DocumentSnapshot = Object.freeze({
  status: "idle",
  text: "",
  savedText: "",
  version: null,
  dirty: false,
  saving: false,
  conflict: false,
  discarded: null,
  error: null,
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

function failure(code: string, message: string): OpenFailure {
  return { ok: false, code, message };
}

function failureFrom(error: unknown): OpenFailure {
  const record = isRecord(error) ? error : {};
  const code = typeof record.code === "string" && record.code !== "" ? record.code : "io-error";
  const message = typeof record.message === "string" ? record.message : "";
  return failure(code, message);
}

function invalidResponse(): OpenFailure {
  return failure("invalid-response", "the document service answered an invalid response");
}

function safeRead(source: () => unknown): unknown {
  try {
    return source();
  } catch {
    // An unmounted Cordis service and a whitelist rejection are both "absent".
    return undefined;
  }
}

/**
 * Fold the transport envelope and the endpoint union down to one result.
 *
 * The generated Remote wraps an endpoint result in `{ok, value}`; a test double
 * or a flatter host hands the endpoint result over directly. Shape is checked at
 * every layer so both transports read the same and nothing throws.
 * @param response - whatever `open` resolved to.
 * @returns one document or one failure.
 */
export function normalizeOpenResult(response: unknown): OpenResult {
  const outer = isRecord(response) ? response : undefined;
  if (outer === undefined) return invalidResponse();
  if (outer.ok === false) return failureFrom(outer.error);

  const inner = outer.ok === true && "value" in outer ? outer.value : response;
  const result = isRecord(inner) ? inner : undefined;
  if (result === undefined) return invalidResponse();
  if (result.ok === false) return failureFrom(result.error);

  const document = isRecord(result.document)
    ? result.document
    : typeof result.text === "string"
      ? result
      : undefined;
  if (document === undefined || typeof document.text !== "string") return invalidResponse();
  return {
    ok: true,
    text: document.text,
    ...(typeof document.version === "string" ? { version: document.version } : {}),
    ...(typeof document.bytes === "number" ? { bytes: document.bytes } : {}),
  };
}

/**
 * Fold one save answer down to the version the next write must carry.
 * @param response - whatever `save` resolved to.
 * @returns the new version, or the failure the pane paints.
 */
export function normalizeSaveResult(response: unknown): SaveResult {
  const outer = isRecord(response) ? response : undefined;
  if (outer === undefined) return invalidResponseShape();
  if (outer.ok === false) return failureFrom(outer.error);

  const inner = outer.ok === true && "value" in outer ? outer.value : response;
  const result = isRecord(inner) ? inner : undefined;
  if (result === undefined) return invalidResponseShape();
  if (result.ok === false) return failureFrom(result.error);

  const document = isRecord(result.document) ? result.document : result;
  return {
    ok: true,
    ...(typeof document.version === "string" ? { version: document.version } : {}),
    ...(typeof document.bytes === "number" ? { bytes: document.bytes } : {}),
  };
}

function invalidResponseShape(): SaveFailure {
  return { ok: false, code: "invalid-response", message: "the document service answered an invalid save response" };
}

/**
 * Fold one annotation save answer down to the path the PNG landed at.
 *
 * Same envelope folding as {@link normalizeSaveResult}: the generated Remote
 * wraps the endpoint result in `{ok, value}`, a test double hands it over
 * directly. The success fields sit flat on the endpoint result rather than
 * under a `document` member, because there is no version to carry.
 * @param response - whatever `saveAnnotation` resolved to.
 * @returns the saved path, or the failure the pane paints.
 */
export function normalizeAnnotationResult(response: unknown): AnnotationSaveResult {
  const outer = isRecord(response) ? response : undefined;
  if (outer === undefined) return invalidAnnotationShape();
  if (outer.ok === false) return failureFrom(outer.error);

  const inner = outer.ok === true && "value" in outer ? outer.value : response;
  const result = isRecord(inner) ? inner : undefined;
  if (result === undefined) return invalidAnnotationShape();
  if (result.ok === false) return failureFrom(result.error);

  if (typeof result.absolutePath !== "string" || result.absolutePath === "") return invalidAnnotationShape();
  return {
    ok: true,
    absolutePath: result.absolutePath,
    ...(typeof result.bytes === "number" ? { bytes: result.bytes } : {}),
  };
}

function invalidAnnotationShape(): AnnotationSaveResult {
  return { ok: false, code: "invalid-response", message: "the document service answered an invalid annotation save response" };
}

/** Whether a value is the generated document namespace rather than a stub. */
export function isDocumentsFace(value: unknown): value is DocumentsFace {
  return isRecord(value) && typeof value.open === "function";
}

/** The gateway's unary caller, as the connection service exposes it. */
interface ConnectionFace {
  readonly rpc?: {
    call(scope: string, endpoint: string, payload: unknown, signal?: AbortSignal): Promise<unknown>;
  };
}

/** One unary call into the host namespace. */
export type DocumentsRpcCall = (endpoint: string, payload: unknown, signal?: AbortSignal) => Promise<unknown>;

/**
 * Reach a hand-published host namespace through the raw connection RPC.
 *
 * A third-party package ships no generated client contribution, so
 * `ctx.remote.<namespace>` never exists for it; the generated tables only cover
 * namespaces the host itself publishes a client artifact for. The connection
 * service is the same route the built-in panels use, and it is the only path
 * that works for a plugin-hosted Remote service.
 * @param ctx - client context carrying the connection service.
 * @returns the caller, or undefined when this host exposes no connection.
 */
export function createDocumentsRpc(ctx: DocumentsContextLike): DocumentsRpcCall | undefined {
  const connection = safeRead(() =>
    typeof ctx.get === "function" ? (ctx.get("connection") as ConnectionFace | undefined) : undefined,
  );
  const rpc = isRecord(connection) ? connection.rpc : undefined;
  if (!isRecord(rpc) || typeof rpc.call !== "function") return undefined;
  return (endpoint, payload, signal) =>
    (rpc.call as (scope: string, endpoint: string, payload: unknown, signal?: AbortSignal) => Promise<unknown>).call(
      rpc,
      "/api",
      `${DOCUMENTS_SERVICE}/${endpoint}`,
      payload,
      signal,
    );
}

/**
 * Build the document face over a raw RPC caller.
 * @param call - unary caller bound to this namespace.
 * @returns a face shaped like the generated one.
 */
export function createRpcDocumentsFace(call: DocumentsRpcCall): DocumentsFace {
  const invoke =
    (method: string) =>
    (request: unknown, signal?: AbortSignal): Promise<unknown> =>
      call(method, { args: { request } }, signal);
  return { open: invoke("open"), save: invoke("save"), locate: invoke("locate"), saveAnnotation: invoke("saveAnnotation") };
}

/**
 * One located address, with the facts the failure state names.
 *
 * Optional members keep an older host's answer assignable: a `locate` that only
 * knows the canonical path reads as "kind unknown", and the preview keeps the
 * refusal it always had instead of guessing what the link points at.
 */
export interface LocatedAddress {
  readonly absolutePath: string;
  readonly kind?: TargetKind;
  /** Workspace spelling of the address, when it resolves inside the root. */
  readonly workspacePath?: string;
  /** Recovery moves the address policy offers, in contract order. */
  readonly actions?: readonly AddressAction[];
  /**
   * The host refused the target for sitting outside the workspace.
   *
   * The address is carried for display only: a reader must not ask the file
   * service for it and expect bytes, because the boundary is the answer.
   */
  readonly outside?: boolean;
}

/**
 * The pane's session-bound handle on file addresses.
 *
 * The document channel answers where a link lands; the workspace channel is the
 * only way to show that real place on the desktop. Both are the same session's
 * address facts, so they ride one handle. It stays callable so the reader keeps
 * the narrow locator seam it always had.
 */
export interface AddressLocator {
  (path: string, signal?: AbortSignal): Promise<LocatedAddress | undefined> | LocatedAddress | undefined;
  /** Ask the desktop file manager to show one absolute path. */
  readonly reveal?: (path: string) => Promise<boolean>;
}

/**
 * Fold one `locate` answer down to the address it names.
 *
 * The generated Remote wraps the endpoint result in `{ok, value}`; a test double
 * hands the result over directly. Anything that is not a followed path — a
 * refusal, a host that predates the endpoint — reads as absent, because the
 * caller already holds the refusal it will show instead.
 * @param response - whatever `locate` resolved to.
 * @returns the address and its facts, or undefined when the answer carries none.
 */
function targetKindOfWire(value: unknown): TargetKind | undefined {
  if (value === "file" || value === "directory" || value === "missing" || value === "other") return value;
  return undefined;
}

export function normalizeLocateResult(response: unknown): LocatedAddress | undefined {
  const outer = isRecord(response) ? response : undefined;
  if (outer === undefined) return undefined;
  // The RPC face hands back the service's own answer, while a raw gateway call
  // wraps it in `{ ok, value }`. Both shapes reach here, and a refusal is an
  // answer either way: dropping the unwrapped one would throw away the reason
  // the panel needs to render (an older host's "outside" refusal, say) and
  // leave the caller falling back to the original link refusal.
  const inner = outer.ok === true && "value" in outer ? outer.value : outer;
  const result = isRecord(inner) ? inner : undefined;
  if (result === undefined) return undefined;
  if (result.ok === false) {
    // A boundary refusal is still an answer: the panel must say the link points
    // outside the workspace. Returning undefined here would let the caller fall
    // back to the original refusal, which explains the link but not the reason.
    const refusal = isRecord(result.refusal) ? result.refusal : undefined;
    if (refusal === undefined) return undefined;
    const kind = targetKindOfWire(refusal.kind);
    if (typeof refusal.address !== "string" || refusal.address === "" || kind === undefined) return undefined;
    return { absolutePath: refusal.address, kind, outside: true };
  }
  const located = isRecord(result.located) ? result.located : undefined;
  if (located === undefined || located.symlink === false) return undefined;
  if (typeof located.absolutePath !== "string" || located.absolutePath === "") return undefined;
  const kind = targetKindOfWire(located.kind);
  const workspacePath = typeof located.workspacePath === "string" ? located.workspacePath : undefined;
  const actions = readAddressActions(located.actions);
  return {
    absolutePath: located.absolutePath,
    ...(kind === undefined ? {} : { kind }),
    ...(workspacePath === undefined ? {} : { workspacePath }),
    ...(actions.length === 0 ? {} : { actions }),
    ...(located.outsideWorkspace === true ? { outside: true } : {}),
  };
}

/**
 * Bind a symlink locator to the host document channel.
 *
 * A host without `locate` answers undefined, which leaves the preview on the
 * refusal the workspace service already gave it. The reveal half is bound to the
 * same session, so a broken link can show its real place on the desktop even
 * though there are no bytes to preview.
 * @param ctx - client context carrying the Remote carrier.
 * @param sessionId - the session whose working directory the path is relative to.
 * @returns the handle the preview reader follows a refused link through.
 */
/**
 * The face that can answer where a link lands.
 *
 * A mounted host publishes one service object, and the object a running host
 * exposed before this endpoint existed carries `open` without `locate`. The
 * generated face is therefore not the only door: the same method is reachable
 * as an endpoint, so a face missing the method falls through to the raw caller
 * instead of being read as "this host cannot answer".
 */
type LocateRequest = { readonly sessionId: string; readonly path: string };

interface LocateFace {
  locate(request: LocateRequest, signal?: AbortSignal): Promise<unknown> | unknown;
}

function createLocateResolver(ctx: DocumentsContextLike): () => LocateFace | undefined {
  return (): LocateFace | undefined => {
    const candidates = [
      safeRead(() => ctx.fsExplorerDocuments),
      safeRead(() => (isRecord(ctx.remote) ? ctx.remote.fsExplorerDocuments : undefined)),
      safeRead(() => (typeof ctx.get === "function" ? ctx.get("remote.fsExplorerDocuments") : undefined)),
    ];
    for (const candidate of candidates) {
      if (isRecord(candidate) && typeof candidate.locate === "function") return candidate as unknown as LocateFace;
    }
    const call = createDocumentsRpc(ctx);
    if (call === undefined) return undefined;
    const rpcFace = createRpcDocumentsFace(call);
    const locate = rpcFace.locate;
    if (locate === undefined) return undefined;
    return { locate: (request, signal) => locate(request, signal) };
  };
}

export function createSymlinkLocator(
  ctx: DocumentsContextLike & WorkspaceContextLike,
  sessionId: string,
): AddressLocator {
  const resolve = createLocateResolver(ctx);
  const workspace = createWorkspaceClient(ctx);
  const locate = async (path: string, signal?: AbortSignal): Promise<LocatedAddress | undefined> => {
    const face = resolve();
    const method = face?.locate;
    if (typeof method !== "function") return undefined;
    try {
      return normalizeLocateResult(await method.call(face, { sessionId, path }, signal));
    } catch {
      return undefined;
    }
  };
  return Object.assign(locate, {
    reveal: (path: string) => workspace.reveal(sessionId, path).then(outcome => outcome.ok),
  });
}


/**
 * Resolve the document namespace on every call so a late mount works.
 *
 * Order: the injected service, the generated table, the non-throwing resolver,
 * then the raw connection RPC that hand-published host halves actually reach.
 * @param ctx - the client context this row was applied to.
 * @returns a resolver that answers undefined while no transport exists.
 */
export function createDocumentsResolver(ctx: DocumentsContextLike): () => DocumentsFace | undefined {
  return () => {
    const direct = safeRead(() => ctx.fsExplorerDocuments);
    if (isDocumentsFace(direct)) return direct;

    const remote = safeRead(() => (isRecord(ctx.remote) ? ctx.remote.fsExplorerDocuments : undefined));
    if (isDocumentsFace(remote)) return remote;

    const viaGet = safeRead(() =>
      typeof ctx.get === "function" ? ctx.get("remote.fsExplorerDocuments") : undefined,
    );
    if (isDocumentsFace(viaGet)) return viaGet;

    const call = createDocumentsRpc(ctx);
    if (call !== undefined) return createRpcDocumentsFace(call);

    return undefined;
  };
}

/**
 * Bind the store's opener to the host document channel.
 * @param ctx - client context carrying the Remote carrier.
 * @returns an opener that never throws.
 */
export function createDocumentOpener(ctx: DocumentsContextLike): OpenDocument {
  const resolve = createDocumentsResolver(ctx);
  return async (sessionId, path, signal) => {
    const face = resolve();
    if (face === undefined) {
      return failure("unavailable", "the document service is unavailable");
    }
    try {
      return normalizeOpenResult(await face.open({ sessionId, path }, signal));
    } catch (error) {
      return failure("io-error", error instanceof Error ? error.message : String(error));
    }
  };
}

/**
 * Bind the store's writer to the host document channel.
 *
 * A host that exposes the read channel but not the write one answers
 * `unavailable` rather than pretending the file was saved: a draft the reader
 * believes is safe is worse than a visible refusal.
 * @param ctx - client context carrying the Remote carrier.
 * @returns a saver that never throws.
 */
export function createDocumentSaver(ctx: DocumentsContextLike): SaveDocument {
  const resolve = createDocumentsResolver(ctx);
  return async (request, signal) => {
    const face = resolve();
    const save = face?.save;
    if (face === undefined || typeof save !== "function") {
      return { ok: false, code: "unavailable", message: "the document service cannot save" };
    }
    try {
      return normalizeSaveResult(await save.call(face, request, signal));
    } catch (error) {
      return { ok: false, code: "io-error", message: error instanceof Error ? error.message : String(error) };
    }
  };
}

/**
 * Bind the annotation saver to one session, or answer undefined when the
 * channel is absent.
 *
 * The undefined answer is the probe the finish button rests on: a host whose
 * document face predates the endpoint leaves the action disabled with its
 * reason rather than offering a save that cannot land. The raw RPC face
 * synthesizes every method, so a host that has the transport but not the
 * endpoint (a version skew mid-update) is detected at call time instead: the
 * gateway's unclaimed-endpoint refusal reads as `unavailable`, the same
 * vocabulary a missing face answers with.
 * @param ctx - client context carrying the Remote carrier.
 * @param sessionId - the session the save is filed under.
 * @returns a saver that never throws, or undefined when none can be built.
 */
export function createAnnotationSaver(ctx: DocumentsContextLike, sessionId: string): SaveAnnotation | undefined {
  const face = createDocumentsResolver(ctx)();
  const save = face?.saveAnnotation;
  if (face === undefined || typeof save !== "function") return undefined;
  return async (request, signal) => {
    try {
      const result = normalizeAnnotationResult(
        await save.call(face, { sessionId, sourceName: request.sourceName, dataBase64: request.dataBase64 }, signal),
      );
      if (!result.ok && result.code === "gateway/invocation-unavailable") {
        return { ok: false, code: "unavailable", message: result.message };
      }
      return result;
    } catch (error) {
      return { ok: false, code: "io-error", message: error instanceof Error ? error.message : String(error) };
    }
  };
}

/** One live session in the map. */
interface Entry {
  readonly session: Session;
}

/**
 * Create one store.
 *
 * Module state at the caller keeps sessions alive across panel remounts; this
 * factory itself is pure so a test can build an isolated store per case.
 * @param options.open - whole-document reader injected by the client entry.
 * @param options.save - whole-document writer; absent stores answer `unavailable`.
 * @returns the store.
 */
export function createDocumentStore(options: {
  readonly open: OpenDocument;
  readonly save?: SaveDocument;
}): DocumentStore {
  const entries = new Map<string, Entry>();
  const listeners = new Set<() => void>();
  let revision = 0;

  const keyOf = (sessionId: string, path: string): string => `${sessionId}\u0000${path}`;

  // One publication counter for the whole store: a tab strip polls a single
  // number instead of subscribing to every draft it may or may not show.
  const announced = (): void => {
    revision += 1;
    for (const listener of [...listeners]) listener();
  };

  const find = (sessionId: string, path: string): DocumentSession | undefined =>
    entries.get(keyOf(sessionId, path))?.session;

  return {
    acquire(sessionId, path) {
      const key = keyOf(sessionId, path);
      let entry = entries.get(key);
      if (entry === undefined) {
        const session = new Session(sessionId, path, options.open, options.save, () => {
          entries.delete(key);
          announced();
        }, announced);
        entry = { session };
        entries.set(key, entry);
        announced();
      }
      entry.session.retain();
      return entry.session;
    },

    peek(sessionId, path) {
      return find(sessionId, path)?.getSnapshot();
    },

    find,

    forget(sessionId, path) {
      // `abandon` runs the release path, which is also what deletes the entry
      // and announces it; deleting here first would announce the change twice.
      entries.get(keyOf(sessionId, path))?.session.abandon();
    },

    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },

    revision: () => revision,
  };
}

/** The one mutable draft behind {@link DocumentSession}. */
class Session implements DocumentSession {
  private snapshot: DocumentSnapshot = IDLE;
  private readonly listeners = new Set<() => void>();
  private references = 0;
  private closed = false;
  private generation = 0;

  constructor(
    private readonly sessionId: string,
    private readonly path: string,
    private readonly open: OpenDocument,
    private readonly saveTransport: SaveDocument | undefined,
    private readonly onRelease: () => void,
    private readonly onChange: () => void,
  ) {}

  /** Count one more panel holding this draft. */
  retain(): void {
    if (!this.closed) this.references += 1;
  }

  getSnapshot(): DocumentSnapshot {
    return this.snapshot;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  setDraft(text: string): void {
    if (this.closed || text === this.snapshot.text) return;
    this.publish({ ...this.snapshot, text, dirty: text !== this.snapshot.savedText });
  }

  copyDraft(): string {
    return this.snapshot.text;
  }

  async save(): Promise<SaveOutcome> {
    if (this.closed) return { ok: false, code: "closed" };
    const snapshot = this.snapshot;
    if (snapshot.status !== "ready") return { ok: false, code: "not-ready" };
    if (!snapshot.dirty) return { ok: true, version: snapshot.version };
    if (snapshot.saving) return { ok: false, code: "busy" };
    const save = this.saveTransport;
    if (save === undefined) {
      this.publish({ ...snapshot, error: { code: "unavailable", message: "" } });
      return { ok: false, code: "unavailable" };
    }

    // The request describes `sent`, so the answer may only describe `sent` too.
    const sent = snapshot.text;
    const expectedVersion = snapshot.version;
    this.publish({ ...snapshot, saving: true, error: null });
    try {
      const result = await save({ sessionId: this.sessionId, path: this.path, text: sent, expectedVersion });
      if (this.closed) return { ok: false, code: "closed" };
      if (!result.ok) {
        this.publish({
          ...this.snapshot,
          saving: false,
          conflict: result.code === "stale-version" ? true : this.snapshot.conflict,
          error: { code: result.code, message: result.message },
        });
        return { ok: false, code: result.code };
      }
      // A host that reports no new version keeps the previous guard: dropping it
      // to null would silently disable the next write's conflict detection.
      const version = result.version ?? expectedVersion;
      this.publish({
        ...this.snapshot,
        saving: false,
        savedText: sent,
        version,
        dirty: this.snapshot.text !== sent,
        conflict: false,
        error: null,
      });
      return { ok: true, version };
    } catch (error) {
      if (this.closed) return { ok: false, code: "closed" };
      const message = error instanceof Error ? error.message : String(error);
      this.publish({ ...this.snapshot, saving: false, error: { code: "io-error", message } });
      return { ok: false, code: "io-error" };
    }
  }

  async reload(options?: { readonly force?: boolean }): Promise<void> {
    if (this.closed) return;
    // A reload is a read, not a decision: overwriting a dirty draft here would
    // discard the one copy of what the reader typed without asking.
    if (this.snapshot.dirty && options?.force !== true) return;
    const generation = ++this.generation;
    // A re-read of a document already on screen must not blank the editor: the
    // reader may have a draft in it and only the disk may be missing.
    const keptDraft = this.snapshot.status === "ready";
    this.publish({ ...this.snapshot, status: keptDraft ? "ready" : "loading", error: null });
    try {
      const result = await this.open(this.sessionId, this.path);
      if (this.closed || generation !== this.generation) return;
      if (!result.ok) {
        this.publish({
          ...this.snapshot,
          status: keptDraft ? "ready" : "failed",
          error: { code: result.code, message: result.message },
        });
        return;
      }
      // Taken at settlement, not at request time: anything typed while the
      // read was in flight is part of what this reload discards.
      const discarded =
        options?.force === true && this.snapshot.text !== result.text ? this.snapshot.text : null;
      this.publish({
        ...this.snapshot,
        status: "ready",
        text: result.text,
        savedText: result.text,
        version: result.version ?? null,
        dirty: false,
        saving: false,
        conflict: false,
        discarded,
        error: null,
      });
    } catch (error) {
      if (this.closed || generation !== this.generation) return;
      this.publish({
        ...this.snapshot,
        status: keptDraft ? "ready" : "failed",
        error: { code: "io-error", message: error instanceof Error ? error.message : String(error) },
      });
    }
  }

  /**
   * Release one reference.
   *
   * A dirty draft survives a zero reference count: switching the host view
   * unmounts every panel at once, and the text the reader typed exists nowhere
   * else. A clean draft has nothing to lose, so it goes.
   */
  dispose(): void {
    if (this.closed || this.references <= 0) return;
    this.references -= 1;
    if (this.references > 0 || this.snapshot.dirty) return;
    this.close();
  }

  /** Drop this draft for good, whatever it holds. */
  abandon(): void {
    if (this.closed) return;
    this.close();
  }

  private close(): void {
    this.closed = true;
    this.listeners.clear();
    this.onRelease();
  }

  private publish(next: DocumentSnapshot): void {
    this.snapshot = Object.freeze(next);
    for (const listener of [...this.listeners]) listener();
    this.onChange();
  }
}
