/**
 * The detail surface loader: one lazy chunk for the diff body and the threads.
 *
 * The same bargain the highlighter makes, one level up: the startup bundle is
 * parsed on every page boot, and the detail's rows, palette and comment cards
 * are weight a reader who never selects a pull should not pay. The chunk is
 * fetched when a pull is selected — before the network answers with its files
 * — so in practice it is ready by the time there is anything to draw. It is
 * also what draws the row menus: the first right-click before any selection
 * fetches it, and the card appears once it lands.
 *
 * A failed load is a stated state, not silence: the diff is the detail's
 * substance, and a pane that drew nothing would read as an empty change. The
 * view says the component failed and that reselecting the pull retries; a
 * rejected request is dropped from the cache so the retry can succeed.
 */
import type { LoaderRequire } from "dsh-text-highlight/contract.ts";

import type { CommentIndex, CommentThread, PrFocusTarget } from "./model.ts";
import type { DiffBodyProps, DiffLineRange, MetaHeaderPull, MetaHeaderStrings, QuoteDeps, RowMenuLabels } from "./detail-chunk.tsx";
import type { PrInsertionDeps, PrInsertionResult, PrReferencePayload } from "./interop.ts";
import type { PrComment } from "../shared.ts";
import { PACKAGE_NAME } from "../shared.ts";
import type { ComponentType } from "react";

/** The chunk this module fetches; the build names it, the entry boots it. */
const DETAIL_CHUNK = "client.detail.js";

/** What the detail chunk exports once it is loaded. */
export interface DetailModule {
  readonly renderer: "detail";
  readonly DiffBody: ComponentType<DiffBodyProps>;
  readonly ThreadList: ComponentType<{ readonly threads: readonly CommentThread[] }>;
  /** The selected pull's identity header, its quote and its browser action. */
  readonly MetaHeader: ComponentType<{
    readonly pull: MetaHeaderPull;
    readonly strings: MetaHeaderStrings;
    readonly onQuote: () => void;
    readonly openUrl?: string;
    readonly onNotice: (text: string | undefined) => void;
  }>;
  /** The diff pane's selection readout and quote-lines gesture. */
  readonly DiffToolbar: ComponentType<{ readonly selection?: DiffLineRange; readonly onQuote: () => void; readonly strings: { readonly quoteLines: string } }>;
  /** The focus intake: parse a buffered arrival and hand the target to the view. */
  readonly FocusIntake: ComponentType<{ readonly rawFocus?: string; readonly onFocusTarget: (target: PrFocusTarget) => void; readonly onConsumed: () => void }>;
  /** The row context menu: a pull or file target plus its actions. */
  readonly RowMenu: ComponentType<{
    readonly x: number;
    readonly y: number;
    readonly kind: "pull" | "file";
    readonly owner: string;
    readonly repo: string;
    readonly number: number;
    readonly path?: string;
    readonly trigger: HTMLElement;
    readonly labels: RowMenuLabels;
    readonly quoteDeps: QuoteDeps;
    readonly onClose: () => void;
    readonly onNotice: (text: string | undefined) => void;
  }>;
  /** Aggregate and place a pull's flat comments in one step. */
  indexComments(comments: readonly PrComment[]): CommentIndex;
  /** Build the three spellings of one quote; rides here to spare startup bytes. */
  prReferencePayload(target: PrFocusTarget): PrReferencePayload;
  /** Write one quote into the composer: chip first, text after two refusals. */
  insertReference(deps: PrInsertionDeps, payload: PrReferencePayload): PrInsertionResult;
  /** Write one quote gesture; resolves the facade per click and states a failure. */
  writeQuote(deps: QuoteDeps, target: PrFocusTarget): void;
  /** Install the chunk's stylesheet once per document. */
  ensureStyles(): void;
}

/** The seam the view loads the detail through; tests inject their own. */
export interface DetailSurface {
  load(): Promise<DetailModule>;
}

let loaderRequire: LoaderRequire | null = null;
let pending: Promise<DetailModule> | null = null;

/**
 * Take the loader require from the factory.
 *
 * Called by the build wrapper right after the module body, which is the only
 * point where the loader's `require` is reachable.
 * @param require - the factory's require, with `async` attached.
 */
export function boot(require: LoaderRequire): void {
  loaderRequire = require;
}

/**
 * Resolve the detail chunk.
 *
 * A rejected request is dropped from the cache rather than kept: a fetch that
 * lost a race with the boot hand-over or hit a transient 404 must be retryable,
 * or the detail stays unavailable for the life of the page.
 * @returns the chunk module.
 */
function loadDetailChunk(): Promise<DetailModule> {
  if (pending !== null) return pending;
  const active = loaderRequire;
  if (active === null || typeof active.async !== "function") {
    return Promise.reject(new Error(`${PACKAGE_NAME}: the loader require was not handed over`));
  }
  const request = active.async(`./${DETAIL_CHUNK}`).then(module => {
    const chunk = module as Partial<DetailModule> | null;
    if (
      chunk === null ||
      chunk.renderer !== "detail" ||
      typeof chunk.DiffBody !== "function" ||
      typeof chunk.ThreadList !== "function" ||
      typeof chunk.MetaHeader !== "function" ||
      typeof chunk.DiffToolbar !== "function" ||
      typeof chunk.FocusIntake !== "function" ||
      typeof chunk.RowMenu !== "function" ||
      typeof chunk.indexComments !== "function" ||
      typeof chunk.prReferencePayload !== "function" ||
      typeof chunk.insertReference !== "function" ||
      typeof chunk.writeQuote !== "function" ||
      typeof chunk.ensureStyles !== "function"
    ) {
      throw new Error(`${PACKAGE_NAME}: chunk ${DETAIL_CHUNK} is not the detail surface`);
    }
    return chunk as DetailModule;
  });
  pending = request;
  request.catch(() => {
    if (pending === request) pending = null;
  });
  return request;
}

/**
 * The real detail surface.
 * @returns a surface backed by the lazy chunk.
 */
export function createDetailSurface(): DetailSurface {
  return { load: loadDetailChunk };
}