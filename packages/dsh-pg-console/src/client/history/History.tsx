/**
 * The query-history panel the REPL and the editor both carry.
 *
 * Three rules shape it, and each one is visible in the markup:
 *
 * - **Load fills the composer, it never runs.** The panel hands the text to its
 *   owner and says so; executing stays the reader's keypress.
 * - **Not every entry can load.** A write batch is audit-only (its `$n`
 *   placeholders have no values) and a parameterised submission cannot run
 *   alone, so neither renders a load button at all — a disabled button would
 *   promise something the entry cannot do.
 * - **Everything is per connection entry.** History is keyed by entry, not by
 *   workspace or chat session, so an unbound session has nothing to show and
 *   the panel says that instead of looking broken.
 *
 * The panel loads a page (50 by default) with `before` as the keyset cursor.
 * When a caller names one entry id — the perf panel's explain result does — the
 * panel walks pages until it finds it, then highlights and scrolls to it.
 */
import { useCallback, useEffect, useRef, useState } from "react";

import type { HistoryItem, StorageTier } from "../../shared.ts";
import { HISTORY_PAGE_SIZE } from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { Translate } from "../copy.ts";
import { loadable, SOURCE_LABEL, STATUS_LABEL, statementsOf, timeOf } from "./model.ts";
import { readHistoryUi, writeHistoryOpen, type HistorySlot } from "./ui.ts";

/** One entry to highlight; the nonce makes the same id locatable twice. */
export interface HistoryFocus {
  readonly id: string;
  readonly nonce: number;
}

/** Props the panels hand the history list. */
export interface HistoryProps {
  readonly api: PgConsoleApi;
  /** The bound connection entry; history is stored per entry. */
  readonly entryId: string | null;
  readonly t: Translate;
  /** Put one entry's text into the composer. Must not execute it. */
  readonly onLoad: (sql: string) => void;
  /** Which panel's open flag this instance owns. */
  readonly slot: HistorySlot;
  /** Bump after a settlement so an open panel refetches. */
  readonly refreshKey?: number;
  /** An entry to locate and highlight (perf panel's explain result). */
  readonly focus?: HistoryFocus | undefined;
}

/** One page of history, or the reason there is none. */
type PageState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | {
      readonly status: "ready";
      /** Which connection entry the rows belong to; rendering checks it. */
      readonly entryId: string;
      readonly items: readonly HistoryItem[];
      readonly total: number;
      readonly hasMore: boolean;
      readonly storage: StorageTier;
    }
  | { readonly status: "error"; readonly message: string };

/** How many pages the focus seek may walk before giving up. */
const FOCUS_MAX_PAGES = 10;

/** How long the clear button stays armed, in milliseconds. */
const CONFIRM_MS = 3000;

/**
 * The history panel.
 * @param props - api, entry, translator, loader target and locator.
 * @returns the panel.
 */
export function History({ api, entryId, t, onLoad, slot, refreshKey = 0, focus }: HistoryProps) {
  const [open, setOpen] = useState(() => readHistoryUi()[slot]);
  const [page, setPage] = useState<PageState>({ status: "idle" });
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [focusId, setFocusId] = useState<string | undefined>(undefined);
  const [notice, setNotice] = useState<string | undefined>(undefined);
  const [actionError, setActionError] = useState<string | undefined>(undefined);
  const rows = useRef(new Map<string, HTMLLIElement>());

  const toggle = useCallback(() => {
    setOpen(current => {
      const next = !current;
      writeHistoryOpen(slot, next);
      return next;
    });
  }, [slot]);

  const fail = useCallback(
    (error: unknown): void => {
      setActionError(error instanceof Error ? error.message : String(error));
    },
    [],
  );

  // One loader covers both "show the newest page" and "find this entry".
  //
  // They are one effect on purpose: two would race when the panel opens with a
  // focus pending, each fetching a first page and one overwriting the other's
  // result. With a target the walk follows `before` until the entry appears or
  // the history ends, bounded so a stale id cannot issue unbounded requests.
  useEffect(() => {
    if (!open || entryId === null) {
      // A closed panel and an unbound session both mean "nothing to show". The
      // rows are dropped rather than left in state: they belong to one
      // connection entry, and keeping them would let a rebind (or a cleared
      // binding) display another database's statements long enough to load one.
      setPage({ status: "idle" });
      setFocusId(undefined);
      return;
    }
    let live = true;
    const target = focus?.id;
    setPage({ status: "loading" });
    void (async () => {
      try {
        let before: string | undefined;
        let items: readonly HistoryItem[] = [];
        let total = 0;
        let hasMore = false;
        let storage: StorageTier = "domain";
        const maxPages = target === undefined ? 1 : FOCUS_MAX_PAGES;
        for (let index = 0; index < maxPages; index += 1) {
          const answer = await api.history({
            entryId,
            limit: HISTORY_PAGE_SIZE,
            ...(before === undefined ? {} : { before }),
          });
          if (!live) return;
          if (!answer.ok) {
            setPage({ status: "error", message: answer.error.message });
            return;
          }
          items = index === 0 ? answer.items : [...items, ...answer.items];
          total = answer.total;
          hasMore = answer.hasMore;
          storage = answer.storage;
          if (target === undefined || !answer.hasMore || answer.items.some(item => item.id === target)) break;
          before = answer.items.at(-1)?.id;
          if (before === undefined) break;
        }
        if (!live) return;
        setPage({ status: "ready", entryId, items, total, hasMore, storage });
        setFocusId(target !== undefined && items.some(item => item.id === target) ? target : undefined);
      } catch (error) {
        if (live) setPage({ status: "error", message: error instanceof Error ? error.message : String(error) });
      }
    })();
    return () => {
      live = false;
    };
  }, [api, entryId, open, refreshKey, focus?.id, focus?.nonce]);

  // Scrolling is an enhancement, not the highlight itself: jsdom has no layout,
  // and a row that cannot be scrolled to is still marked in the DOM.
  useEffect(() => {
    if (focusId === undefined) return;
    const row = rows.current.get(focusId);
    row?.scrollIntoView?.({ block: "nearest" });
  }, [focusId, page]);

  // The armed clear button disarms itself so a stray second click tomorrow does
  // not wipe the entry.
  useEffect(() => {
    if (!confirming) return undefined;
    const timer = setTimeout(() => setConfirming(false), CONFIRM_MS);
    return () => clearTimeout(timer);
  }, [confirming]);

  // Only the current entry's page is renderable. A page that arrived for a
  // previous binding (or a page still in state after the binding was cleared)
  // is stale data: showing it would let a click load another database's SQL.
  const view = page.status === "ready" && page.entryId === entryId ? page : undefined;
  const total = view?.total ?? 0;
  const storage = view?.storage;

  const loadMore = useCallback(async () => {
    if (view === undefined || !view.hasMore || busy || entryId === null) return;
    const cursor = view.items.at(-1)?.id;
    if (cursor === undefined) return;
    setBusy(true);
    setActionError(undefined);
    try {
      const answer = await api.history({ entryId, limit: HISTORY_PAGE_SIZE, before: cursor });
      if (!answer.ok) {
        setActionError(answer.error.message);
        return;
      }
      setPage(current =>
        current.status === "ready" && current.entryId === entryId
          ? { ...current, items: [...current.items, ...answer.items], total: answer.total, hasMore: answer.hasMore, storage: answer.storage }
          : current,
      );
    } catch (error) {
      fail(error);
    } finally {
      setBusy(false);
    }
  }, [api, busy, entryId, fail, view]);

  const remove = useCallback(
    async (id: string) => {
      if (entryId === null) return;
      setActionError(undefined);
      try {
        const answer = await api.deleteHistory(entryId, id);
        if (!answer.ok) {
          setActionError(answer.error.message);
          return;
        }
        setPage(current =>
          current.status === "ready" && current.entryId === entryId
            ? { ...current, items: current.items.filter(item => item.id !== id), total: Math.max(0, current.total - 1) }
            : current,
        );
        if (focusId === id) setFocusId(undefined);
      } catch (error) {
        fail(error);
      }
    },
    [api, entryId, fail, focusId],
  );

  const clear = useCallback(async () => {
    if (entryId === null) return;
    if (!confirming) {
      setConfirming(true);
      setActionError(undefined);
      return;
    }
    setConfirming(false);
    setBusy(true);
    try {
      const answer = await api.clearHistory(entryId);
      if (!answer.ok) {
        setActionError(answer.error.message);
        return;
      }
      setPage({ status: "ready", entryId, items: [], total: 0, hasMore: false, storage: view?.storage ?? "domain" });
      setFocusId(undefined);
    } catch (error) {
      fail(error);
    } finally {
      setBusy(false);
    }
  }, [api, confirming, entryId, fail, view]);

  return (
    <section className="pgc-history" data-pgc-history="" data-pgc-history-slot={slot} data-pgc-history-open={open ? "true" : "false"}>
      <header className="pgc-history-head">
        <button type="button" className="pgc-button" data-pgc-action="toggle-history" aria-expanded={open} onClick={toggle}>
          {t("pg-console.historyToggle")}
          {view === undefined ? "" : ` (${String(total)})`}
        </button>
        {open && storage !== undefined ? (
          <span className="pgc-history-storage" data-pgc-history-storage={storage}>
            {t("pg-console.storage", { tier: tierWord(storage, t) })}
          </span>
        ) : null}
        {open ? (
          <button
            type="button"
            className="pgc-button pgc-history-clear"
            data-pgc-action="clear-history"
            data-pgc-history-confirm={confirming ? "true" : "false"}
            disabled={busy || total === 0}
            onClick={() => void clear()}
          >
            {confirming ? t("pg-console.historyConfirmClear") : t("pg-console.historyClear")}
          </button>
        ) : null}
      </header>
      {open ? (
        <div className="pgc-history-body">
          {entryId === null ? <p className="pgc-empty" data-pgc-history-no-entry="">{t("pg-console.historyNoEntry")}</p> : null}
          {entryId !== null && page.status === "loading" ? (
            <p className="pgc-probing" role="status" data-pgc-history-loading="">
              {t("pg-console.historyLoading")}
            </p>
          ) : null}
          {entryId !== null && page.status === "error" ? (
            <p className="pgc-diagnostic" role="alert" data-pgc-history-error="">
              {t("pg-console.historyLoadFailed", { message: page.message })}
            </p>
          ) : null}
          {entryId !== null && view !== undefined && view.items.length === 0 ? (
            <p className="pgc-empty" data-pgc-history-empty="">
              {t("pg-console.historyEmpty")}
            </p>
          ) : null}
          {view !== undefined && view.items.length > 0 ? (
            <ul className="pgc-history-list" data-pgc-history-list="">
              {view.items.map(item => {
                const focused = item.id === focusId;
                return (
                  <li
                    key={item.id}
                    className="pgc-history-row"
                    data-pgc-history-row=""
                    data-pgc-history-id={item.id}
                    data-pgc-history-source={item.source}
                    data-pgc-history-status={item.status}
                    data-pgc-history-focus={focused ? "true" : "false"}
                    ref={element => {
                      if (element === null) rows.current.delete(item.id);
                      else rows.current.set(item.id, element);
                    }}
                  >
                    <div className="pgc-history-meta">
                      <span className="pgc-history-time" data-pgc-history-time={String(item.startedAt)}>
                        {timeOf(item.startedAt)}
                      </span>
                      <span className="pgc-history-source">{t(SOURCE_LABEL[item.source])}</span>
                      <span className="pgc-history-status" data-pgc-history-state={item.status}>
                        {t(STATUS_LABEL[item.status])}
                      </span>
                      <span className="pgc-history-statements" data-pgc-history-statements={String(statementsOf(item))}>
                        {t("pg-console.historyStatements", { count: statementsOf(item) })}
                      </span>
                      {item.rowCount === undefined || item.rowCount === null ? null : (
                        <span className="pgc-history-rows" data-pgc-history-rows={String(item.rowCount)}>
                          {t("pg-console.historyRows", { count: item.rowCount })}
                        </span>
                      )}
                      <span className="pgc-history-duration">{item.durationMs} ms</span>
                      {item.parameterized === true ? (
                        <span className="pgc-history-flag" data-pgc-history-parameterized="">
                          {t("pg-console.historyParameterized")}
                        </span>
                      ) : null}
                      {item.sqlTruncated === undefined ? null : (
                        <span className="pgc-history-flag" data-pgc-history-truncated={String(item.sqlTruncated.originalBytes)}>
                          {t("pg-console.historyTruncated", { bytes: item.sqlTruncated.originalBytes })}
                        </span>
                      )}
                      {focused ? <span className="pgc-history-flag">{t("pg-console.historyFocus")}</span> : null}
                    </div>
                    <pre className="pgc-history-sql" data-pgc-history-sql="">
                      {item.sql}
                    </pre>
                    {item.errorMessage === undefined ? null : (
                      <p className="pgc-history-message" data-pgc-history-message="">
                        {item.errorMessage}
                      </p>
                    )}
                    {item.source === "data-write" ? (
                      <p className="pgc-history-note" data-pgc-history-audit="">
                        {t("pg-console.historyAuditOnly")}
                      </p>
                    ) : null}
                    <div className="pgc-history-actions">
                      {loadable(item) ? (
                        <button
                          type="button"
                          className="pgc-button"
                          data-pgc-action="load-history"
                          onClick={() => {
                            onLoad(item.sql);
                            setNotice(t("pg-console.historyLoaded"));
                          }}
                        >
                          {t("pg-console.historyLoad")}
                        </button>
                      ) : null}
                      <button
                        type="button"
                        className="pgc-button"
                        data-pgc-action="delete-history"
                        onClick={() => void remove(item.id)}
                      >
                        {t("pg-console.historyDelete")}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : null}
          {view !== undefined && view.hasMore ? (
            <button type="button" className="pgc-button" data-pgc-action="history-more" disabled={busy} onClick={() => void loadMore()}>
              {busy ? t("pg-console.historyLoadingMore") : t("pg-console.historyMore")}
            </button>
          ) : null}
          {notice === undefined ? null : (
            <p className="pgc-history-notice" data-pgc-history-notice="">
              {notice}
            </p>
          )}
          {actionError === undefined ? null : (
            <p className="pgc-diagnostic" role="alert" data-pgc-history-action-error="">
              {actionError}
            </p>
          )}
        </div>
      ) : null}
    </section>
  );
}

/** The storage tier's own words, reusing the overview's vocabulary. */
function tierWord(tier: StorageTier, t: Translate): string {
  if (tier === "domain") return t("pg-console.storageDomain");
  if (tier === "data") return t("pg-console.storageData");
  return t("pg-console.storageMemory");
}
