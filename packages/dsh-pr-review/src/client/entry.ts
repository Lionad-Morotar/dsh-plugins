/**
 * Client half entry: the "Gitee PR" conversation view tab.
 *
 * Two host behaviours shape this file:
 * - The desktop applies a client plugin twice on one host process (the sync
 *   pass, then the mount pass). The locale table refuses a second registration
 *   for the same namespace and locale, so the module holds the previous
 *   disposer and drops it before registering again.
 * - Reading a service the plugin did not declare in `inject` throws from the
 *   property read instead of yielding undefined, so `inject` names exactly the
 *   services used here. `workbench` is declared although this slice does not
 *   read it yet: the review jumps arrive with the diff slice, and declaring the
 *   core now makes the shell wait for it instead of mounting a view that would
 *   capture undefined once and never draw its jumps when the interop slice
 *   wires them.
 *
 * The view is built once per apply from the strings resolved at that moment;
 * the tab label is a thunk instead, because the shell re-resolves labels on
 * every locale revision and a frozen string would keep the boot language.
 */
import type { LoaderRequire } from "dsh-text-highlight/contract.ts";

import { LOCALE_NAMESPACE, PACKAGE_NAME, VIEW_ID, VIEW_ORDER, VIEW_SLOT } from "../shared.ts";
import { EN, ZH } from "./copy.ts";
import { boot as bootHighlight } from "./highlight.ts";
import { boot as bootDetail } from "./detail.ts";
import { boot as bootViewStyles } from "./styles-face.ts";
import {
  createPrReferenceResolver,
  prReviewSeam,
  prViewFocusFace,
  registerPrReferenceSource,
  type PrReferenceContextLike,
} from "./interop.ts";
import { parseRepoInput } from "./model.ts";
import { createReadStateStore, type ReadStateStore } from "./read-state.ts";
import { createHttpRuntime } from "./runtime.ts";
import { ensureStyles } from "./styles.ts";
import { createUnreadBadge, type UnreadBadge } from "./unread-badge.ts";
import { createPrReviewView, type PrReviewViewStrings } from "./view.tsx";

/** The slice of the client context this entry uses. */
export interface PrReviewClientContext {
  readonly slots: {
    inject(slot: string, factory: () => () => void): unknown;
    register(options: Record<string, unknown>, component: unknown): () => void;
  };
  readonly locale: {
    register(namespace: string, dictionaries: Record<string, Record<string, string>>): () => void;
    bind(namespace: string): (key: string) => string;
    /** Locale snapshot; absent on hosts that only expose the binder. */
    getSnapshot?(): { readonly active?: string };
  };
  /** The workbench core, injected; read structurally, never assumed. */
  readonly workbench?: unknown;
  /** Cordis's non-throwing resolver, for services not injected. */
  get?(name: string): unknown;
  /** Cordis's scoped injection, for the optional trigger service. */
  inject?<T>(names: string[], apply: (scope: T) => void): unknown;
}

/** Services this plugin waits for before applying. */
export const inject = ["slots", "locale", "workbench"];

/**
 * Disposer of the dictionary currently in the host's locale table.
 *
 * A repeat apply meets the same table, and the table refuses a second
 * registration for the same namespace and locale; dropping ours first turns
 * that refusal into a plain replacement.
 */
let registeredDictionaries: (() => void) | undefined;

/**
 * Disposer of the tab currently on the slot.
 *
 * Module scope so a repeat apply can drop the registration it is replacing; a
 * per-call local would leave the first tab live beside the second. It is cleared
 * inside the inject factory rather than before it, because the factory is
 * deferred and may run after the second `apply` returned: whichever factory runs
 * second is the one that clears the first.
 */
let registeredSlot: (() => void) | undefined;

/**
 * The host's active locale id.
 *
 * The slot label is re-resolved by the shell on every locale revision, so the
 * thunk reads this at call time instead of freezing the boot language.
 * @param ctx - the client context carrying the locale service.
 * @returns the active id, or `zh` when the host exposes no snapshot.
 */
function activeLocale(ctx: PrReviewClientContext): string {
  const snapshot = ctx.locale.getSnapshot?.();
  return typeof snapshot?.active === "string" ? snapshot.active : "zh";
}

/**
 * The document's read state and tab badge, shared by every apply.
 *
 * The badge belongs to the tab strip, not to the view: the strip is visible
 * before the review panel is ever mounted, so the count is computed here in
 * the startup half. The desktop applies the plugin twice on one document;
 * both applications share one store and one observer, and the last disposer
 * tears them down (a reference count, because the first disposer runs while
 * the second application is still live).
 */
let unreadState: { readonly store: ReadStateStore; readonly badge: UnreadBadge; refs: number } | undefined;

/**
 * Take the shared handle, creating it (and spending the one startup read) on
 * the first apply.
 *
 * The startup read is a single pulls request for the last repository the
 * reader loaded, persisted by the store. A missing credential or a failed
 * read leaves the badge silent; there is no polling, the next page boot or
 * panel load reads again.
 * @returns the shared store and badge.
 */
function ensureUnread(): { readonly store: ReadStateStore; readonly badge: UnreadBadge; refs: number } {
  if (unreadState === undefined) {
    const store = createReadStateStore();
    const labels = [ZH["pr-review.tabTitle"], EN["pr-review.tabTitle"]].filter(
      (label): label is string => typeof label === "string" && label !== "",
    );
    const badge = createUnreadBadge({ labels, count: () => store.unreadCount() });
    const handle = { store, badge, refs: 0 };
    unreadState = handle;
    const parsed = parseRepoInput(store.lastRepo() ?? "");
    if (parsed !== undefined) {
      const repo = `${parsed.owner}/${parsed.repo}`;
      void createHttpRuntime()
        .loadPulls(parsed.owner, parsed.repo)
        .then(result => {
          // A disposer may have run while the read was in flight; a stale
          // answer must not repaint a handle that is no longer the document's.
          if (result.ok && unreadState === handle) {
            store.rememberPulls(repo, result.pulls);
            badge.refresh();
          }
        })
        .catch(() => {
          // A failed startup read is silence, not an error state: the panel
          // states its own failures when the reader opens it.
        });
    }
  }
  unreadState.refs += 1;
  return unreadState;
}

/**
 * Register the PR review tab.
 * @param ctx - the client context, with `slots` and `locale` injected.
 * @returns a disposer that unregisters the tab and the dictionary.
 */
export function apply(ctx: PrReviewClientContext): () => void {
  ensureStyles();
  const unread = ensureUnread();
  const ownUnread = unread;
  const t = ctx.locale.bind(LOCALE_NAMESPACE);
  registeredDictionaries?.();
  const offLocale = ctx.locale.register(LOCALE_NAMESPACE, { zh: ZH, en: EN });
  registeredDictionaries = offLocale;

  // The composer seams are resolved per click, not captured here: apply can
  // run before the input plane is up, and a facade cached now would be stale
  // by the first quote. The trigger source follows the same rule through its
  // own registration handle.
  const resolveReference = createPrReferenceResolver(ctx);
  const referenceSource = registerPrReferenceSource(ctx as PrReferenceContextLike, () => prReviewSeam(ctx.workbench));

  const View = createPrReviewView({
    resolveReference,
    referenceSourceAvailable: () => referenceSource.available,
    focusQueue: prViewFocusFace(ctx.workbench),
    readState: {
      observe(repo, pulls) {
        unread.store.rememberPulls(repo, pulls);
        unread.badge.refresh();
      },
      markRead(repo, pull, comments) {
        unread.store.markRead(repo, pull, comments);
        unread.badge.refresh();
      },
    },
    strings: {
      title: t("pr-review.title"),
      repoLabel: t("pr-review.repoLabel"),
      repoPlaceholder: t("pr-review.repoPlaceholder"),
      load: t("pr-review.load"),
      refresh: t("pr-review.refresh"),
      credentialConfigured: t("pr-review.credentialConfigured"),
      credentialMissing: t("pr-review.credentialMissing"),
      loading: t("pr-review.loading"),
      idleTitle: t("pr-review.idleTitle"),
      idleHint: t("pr-review.idleHint"),
      listEmpty: t("pr-review.listEmpty"),
      listEmptyHint: t("pr-review.listEmptyHint"),
      pullsCount: t("pr-review.pullsCount"),
      truncated: t("pr-review.truncated"),
      detailEmpty: t("pr-review.detailEmpty"),
      filesCount: t("pr-review.filesCount"),
      filesTruncated: t("pr-review.filesTruncated"),
      filesEmpty: t("pr-review.filesEmpty"),
      diffEmpty: t("pr-review.diffEmpty"),
      diffTruncated: t("pr-review.diffTruncated"),
      diffBinary: t("pr-review.diffBinary"),
      diffUnknownSize: t("pr-review.diffUnknownSize"),
      diffNoChange: t("pr-review.diffNoChange"),
      diffBadRequest: t("pr-review.diffBadRequest"),
      assigneesLabel: t("pr-review.assigneesLabel"),
      testersLabel: t("pr-review.testersLabel"),
      mergeableConflict: t("pr-review.mergeableConflict"),
      accepted: t("pr-review.accepted"),
      pendingReview: t("pr-review.pendingReview"),
      fileStatusAdded: t("pr-review.fileStatusAdded"),
      fileStatusModified: t("pr-review.fileStatusModified"),
      fileStatusRemoved: t("pr-review.fileStatusRemoved"),
      fileStatusRenamed: t("pr-review.fileStatusRenamed"),
      fileStatusUnknown: t("pr-review.fileStatusUnknown"),
      stateOpen: t("pr-review.stateOpen"),
      stateClosed: t("pr-review.stateClosed"),
      stateMerged: t("pr-review.stateMerged"),
      stateUnknown: t("pr-review.stateUnknown"),
      draft: t("pr-review.draft"),
      errorNoCredential: t("pr-review.errorNoCredential"),
      errorUnauthorized: t("pr-review.errorUnauthorized"),
      errorNotFound: t("pr-review.errorNotFound"),
      errorRateLimited: t("pr-review.errorRateLimited"),
      errorTooLarge: t("pr-review.errorTooLarge"),
      errorTimeout: t("pr-review.errorTimeout"),
      errorUpstream: t("pr-review.errorUpstream"),
      errorBadRequest: t("pr-review.errorBadRequest"),
      errorUnreadable: t("pr-review.errorUnreadable"),
      errorUnknown: t("pr-review.errorUnknown"),
      commentsGeneral: t("pr-review.commentsGeneral"),
      detailUnavailable: t("pr-review.detailUnavailable"),
      detailRetry: t("pr-review.detailRetry"),
      quotePull: t("pr-review.quotePull"),
      metaExpand: t("pr-review.metaExpand"),
      metaCollapse: t("pr-review.metaCollapse"),
      quoteFile: t("pr-review.quoteFile"),
      quoteLines: t("pr-review.quoteLines"),
      referenceFailed: t("pr-review.referenceFailed"),
      openInBrowser: t("pr-review.openInBrowser"),
      copyPullLink: t("pr-review.copyPullLink"),
      copyPath: t("pr-review.copyPath"),
      quoteToInput: t("pr-review.quoteToInput"),
      copyFailed: t("pr-review.copyFailed"),
      openBlocked: t("pr-review.openBlocked"),
      splitResize: t("pr-review.splitResize"),
      splitResizeHint: t("pr-review.splitResizeHint"),
      overallResize: t("pr-review.overallResize"),
      overallResizeHint: t("pr-review.overallResizeHint"),
    } satisfies PrReviewViewStrings,
  });

  // `inject` is a deferred registration: the factory runs when the slot itself
  // appears, which can be after `apply` returned, so the disposer it hands back
  // is the only handle on the registration. `ownSlot` is this application's
  // handle on it, captured per call: the module-level `registeredSlot` moves on
  // to the next application, and this one must not follow it there.
  let ownSlot: (() => void) | undefined;
  ctx.slots.inject(VIEW_SLOT, () => {
    registeredSlot?.();
    const offSlot = ctx.slots.register(
      {
        name: VIEW_SLOT,
        id: VIEW_ID,
        order: VIEW_ORDER,
        label: () => (activeLocale(ctx).startsWith("zh") ? ZH["pr-review.tabTitle"] : EN["pr-review.tabTitle"]),
        locale: LOCALE_NAMESPACE,
      },
      View,
    );
    registeredSlot = offSlot;
    ownSlot = offSlot;
    return () => {
      offSlot();
      if (registeredSlot === offSlot) registeredSlot = undefined;
    };
  });

  // Only tear down what this application still owns. The desktop applies the
  // plugin twice; the first disposer must not unregister the second's tab.
  return () => {
    ownSlot?.();
    referenceSource.dispose();
    if (unreadState === ownUnread) {
      ownUnread.refs -= 1;
      if (ownUnread.refs === 0) {
        ownUnread.badge.dispose();
        unreadState = undefined;
      }
    }
    if (registeredDictionaries === offLocale) {
      offLocale();
      registeredDictionaries = undefined;
    }
  };
}

/**
 * Take the loader require into the startup half.
 *
 * The build wrapper calls this right after the module body — the only point
 * where the factory's `require` is reachable — so the lazy loaders can fetch
 * their chunks later. The highlight chunk gets the same require handed over
 * when it resolves, because it is a separate bundle with a separate copy.
 * @param require - the factory's require, with `async` attached.
 */
export function boot(require: LoaderRequire): void {
  bootHighlight(require);
  bootDetail(require);
  bootViewStyles(require);
}

export default { name: PACKAGE_NAME, inject, apply };