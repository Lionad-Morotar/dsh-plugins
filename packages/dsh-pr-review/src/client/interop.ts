/**
 * The composer interop: the chip a quote writes, the click that brings this
 * view back, and the seams both ride on.
 *
 * Three decisions shape this file, all borrowed from the file and Git
 * workbenches because the host's input plane is one contract:
 *
 * - The span comes only from the composer's `captureInsertion()`, and the chip
 *   is written through the session facade's `insertReference`, which refuses a
 *   stale revision with a silent false. The retry and the plain-text fallback
 *   are therefore this module's job: a chip whose source never registered
 *   strands the draft at send time, which is worse than plain text.
 * - The facade is resolved per click, never cached: it throws once the
 *   session's generation is released, and a stale closure would keep throwing
 *   at a composer that no longer exists.
 * - A chip click tries the delivery paths in order of how much they can
 *   deliver (session-addressed open, then queue-before-switch, then a switch
 *   that carries the focus), and a queue entry left behind by a switch that
 *   did not land is withdrawn, so the next unrelated mount does not replay it.
 *
 * Nothing here imports another package. The workbench and input seams are
 * structural slices, so this file compiles and tests without the host.
 */
import { VIEW_ID } from "../shared.ts";
import { formatPrFocus, parsePrFocus, prReferenceText } from "./model.ts";

/** The source name the chip is filed under; the host looks the codec up by it. */
export const PR_REFERENCE_SOURCE = "lionad.pr-review";

/** The trigger the source declares. Identity only: it never lists candidates. */
export const PR_REFERENCE_TRIGGER = "@";

/**
 * The facts one PR reference carries, as the chip's `ref` stores them.
 *
 * The `ref` string is the only field that survives to send time, so it holds
 * everything the codec needs to rebuild the text.
 */
interface PrRefRecord {
  readonly owner: string;
  readonly repo: string;
  readonly number: number;
  readonly path?: string;
  readonly lines?: readonly [number, number];
}

/** Everything one PR reference needs, in the three spellings the host uses. */
export interface PrReferencePayload {
  readonly kind: "pr.review";
  /** Chip text: the pull, the file and the lines it names. */
  readonly label: string;
  /** Draft text: the platform reference the model reads. */
  readonly clipboardText: string;
  /** What the model reads. Same as the draft text, on purpose. */
  readonly modelText: string;
  /** The chip's `ref`: the same facts as JSON. */
  readonly ref: string;
}

/** The span the composer hands out; only `captureInsertion` may produce one. */
export interface PrReferenceSpan {
  readonly start: number;
  readonly end: number;
  readonly draftRev: number;
}

/** The one structured-reference write the facade exposes. */
export interface PrReferenceInsert {
  readonly source: string;
  readonly ref: string;
  readonly label: string;
  readonly clipboardText: string;
}

/**
 * The composer capabilities the writer needs, injected as a plain object so
 * the state machine is testable without a host.
 */
export interface PrInsertionDeps {
  readonly captureSpan: () => PrReferenceSpan | undefined;
  readonly insertReference: (insert: PrReferenceInsert, span: PrReferenceSpan) => boolean;
  readonly insertText: (text: string, span: PrReferenceSpan) => boolean;
  /** Whether a chip would survive to send time; read per write. */
  readonly canInsertReference: boolean;
}

/** Which channel took the reference, or that neither did. */
export type PrInsertionResult = "reference" | "text" | "failed";

/** Validate a line range read from a chip's ref; reversed ranges are ordered. */
function normalizeLines(value: unknown): readonly [number, number] | undefined {
  if (!Array.isArray(value) || value.length !== 2) return undefined;
  const [a, b] = value as [unknown, unknown];
  if (typeof a !== "number" || typeof b !== "number") return undefined;
  if (!Number.isInteger(a) || !Number.isInteger(b) || a < 1 || b < 1) return undefined;
  return a <= b ? [a, b] : [b, a];
}

/**
 * Decode a chip's `ref` back into the facts it carries.
 *
 * A malformed ref must not block the send: the host treats a throwing codec
 * as a failed submission and keeps the draft, which would strand a chip the
 * reader can no longer explain.
 * @param ref - the chip's `ref` string.
 * @returns the record, or undefined when the ref is not ours.
 */
function decodePrRef(ref: string): PrRefRecord | undefined {
  let parsed: unknown;
  try {
    parsed = JSON.parse(ref);
  } catch {
    return undefined;
  }
  if (parsed === null || typeof parsed !== "object") return undefined;
  const fields = parsed as Partial<Record<keyof PrRefRecord, unknown>>;
  if (typeof fields.owner !== "string" || typeof fields.repo !== "string") return undefined;
  if (typeof fields.number !== "number" || !Number.isSafeInteger(fields.number) || fields.number < 1) return undefined;
  const path = typeof fields.path === "string" && fields.path !== "" ? fields.path : undefined;
  const lines = path === undefined ? undefined : normalizeLines(fields.lines);
  return {
    owner: fields.owner,
    repo: fields.repo,
    number: fields.number,
    ...(path === undefined ? {} : { path }),
    ...(lines === undefined ? {} : { lines }),
  };
}

/** The clipboard projection of one chip; the codec's synchronous half. */
export function prRefClipboardText(ref: string): string {
  const record = decodePrRef(ref);
  return record === undefined ? ref : prReferenceText(record);
}

/** The model text of one chip; the codec's asynchronous half. */
export function prRefModelText(ref: string): string {
  const record = decodePrRef(ref);
  return record === undefined ? ref : prReferenceText(record);
}

/**
 * The seam a chip click drives to bring this view forward.
 *
 * Every member is optional because the host hands these capabilities out
 * piecemeal; a missing member degrades to the next path rather than failing
 * the click.
 */
export interface PrReferenceSeam {
  readonly openView?: (sessionId: string, viewId: string, focus: string) => boolean;
  readonly requestFocus?: (viewId: string, focus: string) => void;
  readonly takeFocus?: (viewId: string) => void;
  readonly openViewOrSwitch?: (viewId: string, focus?: string) => { readonly opened: boolean; readonly focused: boolean };
  readonly currentSessionId?: () => string | undefined;
}

/**
 * Read the workbench service as the seam a chip click needs.
 * @param workbench - the workbench service, or whatever the context held.
 * @returns the seam; empty when the service is absent.
 */
export function prReviewSeam(workbench: unknown): PrReferenceSeam {
  if (workbench === null || typeof workbench !== "object") return {};
  const face = workbench as {
    readonly views?: { open?(sessionId: string, id: string, focus?: string): boolean };
    openView?(id: string, focus?: string): boolean;
    readonly viewFocus?: {
      request?(view: string, focus: string): void;
      take?(view: string): string | undefined;
    };
    openViewOrSwitch?(id: string, focus?: string): { readonly opened: boolean; readonly focused: boolean };
    currentSessionId?(): string | undefined;
  };
  const views = face.views;
  const scopedOpen = views?.open;
  const legacyOpen = face.openView;
  const queue = face.viewFocus;
  const queueRequest = queue?.request;
  const queueTake = queue?.take;
  const switchView = face.openViewOrSwitch;
  const currentSessionId = face.currentSessionId;
  return {
    openView:
      typeof scopedOpen === "function"
        ? (sessionId, viewId, focus) => scopedOpen.call(views, sessionId, viewId, focus)
        : typeof legacyOpen === "function"
          ? (_sessionId, viewId, focus) => legacyOpen.call(face, viewId, focus)
          : undefined,
    requestFocus:
      typeof queueRequest === "function"
        ? (viewId, focus) => {
            queueRequest.call(queue, viewId, focus);
          }
        : undefined,
    takeFocus:
      typeof queueTake === "function"
        ? viewId => {
            queueTake.call(queue, viewId);
          }
        : undefined,
    openViewOrSwitch:
      typeof switchView === "function" ? (viewId, focus) => switchView.call(face, viewId, focus) : undefined,
    currentSessionId: typeof currentSessionId === "function" ? () => currentSessionId.call(face) : undefined,
  };
}

/**
 * The id of the session a click came from.
 *
 * The host's session object is not part of this package's contract, so both
 * spellings it has used are read and anything else is left to the caller's
 * fallback rather than guessed at.
 */
function sessionIdOf(session: unknown): string | undefined {
  if (session === null || typeof session !== "object") return undefined;
  const fields = session as { readonly id?: unknown; readonly sessionId?: unknown };
  if (typeof fields.id === "string" && fields.id !== "") return fields.id;
  if (typeof fields.sessionId === "string" && fields.sessionId !== "") return fields.sessionId;
  return undefined;
}

/**
 * Bring this view forward and open the pull, file and lines one chip names.
 *
 * The three paths are tried in order of how much they can deliver; a chip
 * from another session is refused because the view would load a repository
 * the reader is not looking at.
 * @param seam - the view-switching capabilities the host offered.
 * @param sessionId - the session the click came from.
 * @param ref - the chip's `ref` string.
 * @returns whether the click was consumed; false leaves the editor's gesture.
 */
export function openPrReference(seam: PrReferenceSeam, sessionId: string | undefined, ref: string): boolean {
  const record = decodePrRef(ref);
  if (record === undefined) return false;
  if (sessionId === undefined || sessionId === "") return false;
  const current = seam.currentSessionId?.();
  if (current !== undefined && current !== sessionId) return false;
  const focus = formatPrFocus(record);
  if (seam.openView?.(sessionId, VIEW_ID, focus) === true) return true;
  if (seam.requestFocus !== undefined) {
    seam.requestFocus(VIEW_ID, focus);
    const switched = seam.openViewOrSwitch?.(VIEW_ID);
    if (switched?.opened === true) return true;
    seam.takeFocus?.(VIEW_ID);
    return false;
  }
  return seam.openViewOrSwitch?.(VIEW_ID, focus)?.focused === true;
}

/** The composer capabilities the host passes as owner props. */
export interface PrInputActions {
  captureInsertion?(): { readonly start: number; readonly end: number; readonly draftRev: number };
  insertText?(text: string, span: { readonly start: number; readonly end: number; readonly draftRev: number }): boolean;
}

/** The session input facade slice the writer calls. */
export interface PrReferenceWiring {
  insertReference?(insert: PrReferenceInsert, span: PrReferenceSpan): boolean;
  focus?(): void;
  notify?(level: "info" | "error", text: string): void;
}

/** Resolves the facade for one session, per call; undefined when absent. */
export type PrReferenceResolver = (sessionId: string) => PrReferenceWiring | undefined;

/** The slice of the client context the resolver probes. */
export interface PrResolverContext {
  get?(name: string): unknown;
}

/**
 * Build the per-session reference writer.
 *
 * Every service is read on each call: the facade is per session generation
 * and throws once that generation is released, and this resolver is built
 * during apply, which can run before the input plane is up.
 * @param ctx - client context, read through the non-throwing resolver.
 * @returns a resolver that answers undefined when the input plane is absent.
 */
export function createPrReferenceResolver(ctx: PrResolverContext): PrReferenceResolver {
  return (sessionId: string): PrReferenceWiring | undefined => {
    const sessions = ctx.get?.("sessions") as { scope?(sessionId: string): unknown } | undefined;
    const conversation = ctx.get?.("conversation") as { input?: { for(actx: unknown): PrReferenceWiring } } | undefined;
    if (sessions?.scope === undefined || conversation?.input?.for === undefined) return undefined;
    let facade: PrReferenceWiring;
    try {
      const actx = sessions.scope(sessionId);
      if (actx === undefined) return undefined;
      facade = conversation.input.for(actx);
    } catch {
      // The controller refuses a Context whose generation was released: the
      // session was switched away from between the render and this click.
      return undefined;
    }
    if (facade === undefined || facade === null) return undefined;
    // Only the methods the facade really has are wrapped: a wrapper that
    // always provides insertReference would pass the capability check and
    // then throw on the write, the one path the fallback can never reach.
    const insertReference = facade.insertReference;
    const focus = facade.focus;
    const notify = facade.notify;
    return {
      ...(typeof insertReference === "function"
        ? { insertReference: (insert, span) => insertReference.call(facade, insert, span) }
        : {}),
      ...(typeof focus === "function" ? { focus: () => focus.call(facade) } : {}),
      ...(typeof notify === "function" ? { notify: (level, text) => notify.call(facade, level, text) } : {}),
    };
  };
}

/** The focus queue, as this package's view consumes it. */
export interface PrViewFocusFace {
  request?(view: string, focus: string): void;
  take(view: string): string | undefined;
  subscribe?(listener: () => void): () => void;
}

/**
 * Read the focus queue off the workbench service, structurally.
 *
 * The queue arrived in a later core than view switching; a host without it
 * still delivers focuses through the owner-props path, so its absence is a
 * missing member, not a broken view.
 * @param workbench - the workbench service, or whatever the context held.
 * @returns the queue face, or undefined when the host offers none.
 */
export function prViewFocusFace(workbench: unknown): PrViewFocusFace | undefined {
  if (workbench === null || typeof workbench !== "object") return undefined;
  const queue = (workbench as { readonly viewFocus?: unknown }).viewFocus;
  if (queue === null || typeof queue !== "object") return undefined;
  const face = queue as { take?(view: string): string | undefined; subscribe?(listener: () => void): () => void };
  if (typeof face.take !== "function") return undefined;
  const take = face.take;
  const subscribe = face.subscribe;
  return {
    take: view => take.call(queue, view),
    ...(typeof subscribe === "function" ? { subscribe: listener => subscribe.call(queue, listener) } : {}),
  };
}

/** The slice of `ctx.inputTriggers` this package registers into. */
export interface PrInputTriggersFace {
  registerSource(source: PrReferenceSource): () => void;
}

/** The source shape, narrowed to what this package fills in. */
export interface PrReferenceSource {
  readonly trigger: string;
  readonly name: string;
  readonly showGroupTitle: boolean;
  candidates(): Promise<readonly never[]>;
  onPick(): undefined;
  readonly codec: {
    clipboardText(ref: string): string;
    serialize(ref: string, signal?: AbortSignal): Promise<string>;
  };
  openReference(session: unknown, activation: unknown): boolean;
}

/**
 * Build the source that gives PR chips an identity at send time.
 *
 * It contributes no `@` menu rows: a PR reference is written by a quote
 * button, never picked from a prompt. The host requires the source to exist
 * and to have a codec, because send-time serialization looks the codec up by
 * name and rejects the submission when it is missing.
 * @param readSeam - resolves the view-switching seam per click, because the
 *   workbench service may mount after this source is registered.
 * @returns the source to register.
 */
export function createPrReferenceSource(readSeam: () => PrReferenceSeam = () => ({})): PrReferenceSource {
  return {
    trigger: PR_REFERENCE_TRIGGER,
    name: PR_REFERENCE_SOURCE,
    showGroupTitle: false,
    async candidates() {
      return [];
    },
    onPick() {
      return undefined;
    },
    codec: {
      clipboardText: prRefClipboardText,
      async serialize(ref: string) {
        return prRefModelText(ref);
      },
    },
    openReference(session, activation) {
      const ref =
        activation !== null && typeof activation === "object"
          ? (activation as { readonly ref?: unknown }).ref
          : undefined;
      if (typeof ref !== "string") return false;
      // The click runs inside the editor's own handler: a seam that throws
      // must leave the chip inert rather than take the composer down.
      try {
        const seam = readSeam();
        const target = sessionIdOf(session) ?? seam.currentSessionId?.();
        return openPrReference(seam, target, ref);
      } catch {
        return false;
      }
    },
  };
}

/** The slice of the client context the source registration probes. */
export interface PrReferenceContextLike {
  get?(name: string): unknown;
  inject?<T>(names: string[], apply: (scope: T) => void): unknown;
}

/** The scope `inject` hands the callback, narrowed to the effect it needs. */
interface PrInputTriggersScopeLike {
  readonly inputTriggers: PrInputTriggersFace;
  effect(apply: () => () => void, label: string): unknown;
}

function isInputTriggers(value: unknown): value is PrInputTriggersFace {
  if (value === null || typeof value !== "object") return false;
  return typeof (value as { registerSource?: unknown }).registerSource === "function";
}

/** What a registration left behind; availability is live, not a snapshot. */
export interface PrReferenceSourceHandle {
  readonly available: boolean;
  dispose(): void;
}

/**
 * Register the PR source wherever the host offers the trigger service.
 *
 * `inject` is the primary probe because it also covers a service that loads
 * after this plugin; `get` is the fallback for a host without scoped
 * injection. Neither is required: without a source the writer falls back to
 * plain text rather than stranding a chip.
 * @param ctx - the client context.
 * @param readSeam - resolves the view-switching seam per chip click.
 * @returns a disposer for whatever was registered.
 */
export function registerPrReferenceSource(
  ctx: PrReferenceContextLike,
  readSeam?: () => PrReferenceSeam,
): PrReferenceSourceHandle {
  const source = createPrReferenceSource(readSeam);
  let dispose: (() => void) | undefined;
  const release = (): void => {
    dispose?.();
    dispose = undefined;
  };
  const handle: PrReferenceSourceHandle = {
    get available() {
      return dispose !== undefined;
    },
    dispose: release,
  };
  if (typeof ctx.inject === "function") {
    try {
      ctx.inject<PrInputTriggersScopeLike>(["inputTriggers"], scope => {
        scope.effect(() => {
          dispose = scope.inputTriggers.registerSource(source);
          return release;
        }, "dsh-pr-review: reference source");
      });
      return handle;
    } catch {
      // A refused injection is the same as a host without the service.
    }
  }
  try {
    const direct = ctx.get?.("inputTriggers");
    if (isInputTriggers(direct)) {
      dispose = direct.registerSource(source);
      return handle;
    }
  } catch {
    // Unknown service name; the source stays unregistered.
  }
  return handle;
}

/** Re-export the grammar the view and the entry share with this module. */
export { parsePrFocus, formatPrFocus };