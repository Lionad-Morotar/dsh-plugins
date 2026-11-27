/**
 * The REPL: type one statement, read the rows, continue or stop it.
 *
 * Three decisions shape this panel and are worth stating where they are made:
 *
 * - **The rows are the inspector's rows.** A result is handed to `buildResult`,
 *   the same primitive the skeleton slice shipped: one expandable object per
 *   row, one labelled scalar per column. Nothing about the REPL is a special
 *   case in the renderer, which is what lets the data grid reuse it later.
 * - **Errors are rendered, not thrown.** A domain answer carries the state
 *   ticket 11 pinned, the server's own message, and (for a syntax error) the
 *   character position; all three are shown, and the position is also applied
 *   to the textarea's own selection so the caret lands where the server
 *   complained. A multi-statement failure also carries the results of the
 *   statements that completed; those are drawn above the error, with the
 *   reminder that the implicit transaction rolled back.
 * - **The binding is the entry.** A session with no bound entry cannot execute;
 *   the panel says so and points at the overview rather than guessing a
 *   connection.
 *
 * Two controls exist only because the execution outlives one request: a cursor
 * page can be continued ("load more") or the running statement can be
 * canceled. Both act on the execution id the panel generated, never on the
 * text in the box.
 */
import { useCallback, useEffect, useRef, useState } from "react";

import type { BindingResolveResponse, DomainErrorResponse, ExecuteRequest, ExecuteResponse, ResultSet } from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { CopyKey, Translate } from "../copy.ts";
import { History, type HistoryFocus } from "../history/History.tsx";
import { Inspector } from "../inspector/render.tsx";
import { buildResult } from "../inspector/items.ts";
import { SessionBar } from "../session/SessionBar.tsx";
import { uiStateOf, type SqlStateUi } from "../sqlstate.ts";
import {
  caretLine,
  executionIdOf,
  positionInfo,
  renderColumn,
  retryable,
  summarize,
  transactionWord,
  type PositionInfo,
} from "./model.ts";

/** What the panel knows about the session's binding. */
type BindingState =
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly entryId: string | null; readonly source: BindingResolveResponse["source"] }
  | { readonly status: "none" };

/** What the last execution produced. */
type Outcome =
  | { readonly kind: "ok"; readonly response: ExecuteResponse }
  | {
      readonly kind: "error";
      readonly state: SqlStateUi;
      readonly error: DomainErrorResponse["error"];
      readonly position?: PositionInfo;
      /** Results of the statements before a mid-batch simple-protocol failure. */
      readonly results?: readonly ResultSet[];
    };

/** One execution's continuation state. */
interface PageState {
  readonly executionId: string;
  readonly hasMore: boolean;
  readonly loading: boolean;
  readonly error?: string;
  /** The portal is gone; neither "load more" nor "everything is in" is true. */
  readonly failed?: boolean;
}

/** Props the view hands the REPL. */
export interface ReplProps {
  readonly api: PgConsoleApi;
  readonly sessionId?: string;
  readonly t: Translate;
  /**
   * A history entry to locate, supplied by whoever produced an id worth
   * opening (the perf tab's explain result). Undefined leaves the panel as it
   * was; a changed nonce re-locates the same id.
   */
  readonly historyFocus?: HistoryFocus | undefined;
}

/** Copy key for one UI state's explanation. */
export function stateSentenceKey(state: SqlStateUi): CopyKey {
  const pascal = state
    .split("-")
    .map(part => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join("");
  return `pg-console.replState${pascal}` as CopyKey;
}

/** Render one result set: the sentence above, the inspector below. */
function ResultPanel({ result, t, page }: { result: ResultSet; t: Translate; page?: PageState }) {
  const summary = summarize(result);
  const truncatedSentence =
    page?.hasMore === false
      ? t("pg-console.replLoadedAll", { rows: summary.rows })
      : t("pg-console.replTruncated", { rows: summary.rows });
  return (
    <section className="pgc-result" data-pgc-result data-pgc-command={summary.command}>
      <header className="pgc-result-head">
        <span className="pgc-result-command">{t("pg-console.replCommand", { command: summary.command })}</span>
        <span className="pgc-result-summary" data-pgc-rows={String(summary.rows)} data-pgc-columns={String(summary.columns)}>
          {t("pg-console.replRowsColumns", { rows: summary.rows, columns: summary.columns })}
        </span>
        {summary.truncated ? (
          <span className="pgc-result-truncated" data-pgc-truncated="" data-pgc-more={page === undefined ? "unknown" : String(page.hasMore)}>
            {truncatedSentence}
          </span>
        ) : null}
      </header>
      <Inspector root={buildResult(result.columns.map(renderColumn), result.rows)} initialExpandDepth={3} t={t} />
    </section>
  );
}

/** Render one domain error with its state, fields and marked position. */
function ErrorPanel({ outcome, t }: { outcome: Extract<Outcome, { kind: "error" }>; t: Translate }) {
  const error = outcome.error;
  const sqlState = error.kind === "pg" ? error.sqlState : undefined;
  const detail = error.kind === "pg" ? error.detail : undefined;
  const hint = error.kind === "pg" ? error.hint : undefined;
  return (
    <section className="pgc-error" data-pgc-error data-pgc-state={outcome.state} role="alert">
      <header className="pgc-error-head">
        <span className="pgc-error-title">{t(stateSentenceKey(outcome.state))}</span>
        {sqlState === undefined ? null : (
          <span className="pgc-error-code" data-pgc-sqlstate={sqlState}>
            {t("pg-console.replSqlState", { state: sqlState })}
          </span>
        )}
      </header>
      {outcome.position === undefined ? null : (
        <pre className="pgc-error-position" data-pgc-position={`${String(outcome.position.line)}:${String(outcome.position.column)}`}>
          <code>
            {`${outcome.position.snippet}\n${caretLine(outcome.position)}`}
          </code>
          <span className="pgc-error-position-word">
            {t("pg-console.replPosition", { line: outcome.position.line, column: outcome.position.column })}
          </span>
        </pre>
      )}
      <p className="pgc-diagnostic" data-pgc-message="">
        {error.message}
      </p>
      {detail === undefined ? null : <p className="pgc-diagnostic">{detail}</p>}
      {hint === undefined ? null : <p className="pgc-diagnostic">{hint}</p>}
    </section>
  );
}

/**
 * The REPL panel.
 * @param props - api, bound session and translator.
 * @returns the panel.
 */
export function Repl({ api, sessionId, t, historyFocus }: ReplProps) {
  const [binding, setBinding] = useState<BindingState>({ status: "loading" });
  const [sql, setSql] = useState("");
  const [running, setRunning] = useState(false);
  const [canceling, setCanceling] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | undefined>(undefined);
  const [page, setPage] = useState<PageState | undefined>(undefined);
  const [durationMs, setDurationMs] = useState<number | undefined>(undefined);
  /** The pinned session the last execution ran on, so the session bar can read it. */
  const [sqlSessionId, setSqlSessionId] = useState<string | undefined>(undefined);
  /** Bumped after every settlement so an open history panel refetches. */
  const [historyRefresh, setHistoryRefresh] = useState(0);
  const textarea = useRef<HTMLTextAreaElement | null>(null);
  const activeExecution = useRef<string | undefined>(undefined);

  useEffect(() => {
    let live = true;
    if (sessionId === undefined) {
      setBinding({ status: "none" });
      return () => {
        live = false;
      };
    }
    setBinding({ status: "loading" });
    void api
      .resolveBinding(sessionId)
      .then(answer => {
        if (live) setBinding({ status: "ready", entryId: answer.entryId, source: answer.source });
      })
      .catch(() => {
        if (live) setBinding({ status: "none" });
      });
    return () => {
      live = false;
    };
  }, [api, sessionId]);

  const entryId = binding.status === "ready" ? binding.entryId : null;

  /**
   * Run one piece of SQL. `rollback` reuses this path so the affordance opens a
   * real execution on the same pinned connection instead of inventing a
   * second way to talk to the gateway.
   */
  const runSql = useCallback(
    async (text: string) => {
      if (entryId === null || sessionId === undefined || running) return;
      if (text === "") return;
      const executionId = executionIdOf();
      activeExecution.current = executionId;
      setRunning(true);
      setCanceling(false);
      setOutcome(undefined);
      setPage(undefined);
      setDurationMs(undefined);
      const request: ExecuteRequest = { entryId, sessionId, executionId, sql: text, source: "repl" };
      try {
        const answer = await api.execute(request);
        if (answer.ok) {
          setOutcome({ kind: "ok", response: answer });
          setDurationMs(answer.durationMs);
          if (answer.session !== undefined) setSqlSessionId(answer.session.sqlSessionId);
          if (answer.cursor?.hasMore === true) setPage({ executionId, hasMore: true, loading: false });
        } else {
          const position = answer.error.kind === "pg" ? positionInfo(text, answer.error.position) : undefined;
          setOutcome({
            kind: "error",
            state: uiStateOf(answer.error),
            error: answer.error,
            ...(position === undefined ? {} : { position }),
            ...("results" in answer && answer.results !== undefined ? { results: answer.results } : {}),
          });
          if ("session" in answer && answer.session !== undefined) setSqlSessionId(answer.session.sqlSessionId);
          if (position !== undefined && textarea.current !== null) {
            // Put the caret where the server pointed. The server's position is a
            // character offset into the whole text, so it works on any line; the
            // line/column pair is only for the human-readable marker.
            const offset = Math.max(0, Math.min(text.length, position.offset - 1));
            textarea.current.focus();
            textarea.current.setSelectionRange(offset, offset);
          }
        }
      } catch (error) {
        setOutcome({
          kind: "error",
          state: "connection-lost",
          error: { kind: "gateway", code: "connect-failed", message: error instanceof Error ? error.message : String(error) },
        });
      } finally {
        setRunning(false);
        setCanceling(false);
        activeExecution.current = undefined;
        // Every settled submission lands in history; an open panel would
        // otherwise keep showing the state before this run.
        setHistoryRefresh(count => count + 1);
      }
    },
    [api, entryId, running, sessionId],
  );

  /**
   * Fill the composer from one history entry.
   *
   * Loading is deliberately not running: the reader reviews the text and
   * presses run, which is the whole point of keeping the two apart.
   */
  const loadFromHistory = useCallback((text: string) => {
    setSql(text);
    textarea.current?.focus();
  }, []);

  const run = useCallback(() => {
    void runSql(sql.trim());
  }, [runSql, sql]);

  const cancel = useCallback(async () => {
    const executionId = activeExecution.current;
    if (executionId === undefined) return;
    setCanceling(true);
    try {
      // Best effort by contract: the execute answer decides what happened.
      await api.cancel({ executionId });
    } catch {
      // A cancel that never reached the gateway changes nothing; the running
      // request still owns the panel until it settles.
    }
  }, [api]);

  const fetchMore = useCallback(async () => {
    if (page === undefined || !page.hasMore || page.loading || outcome?.kind !== "ok") return;
    const current = page;
    setPage({ ...current, loading: true });
    try {
      const answer = await api.fetch({ executionId: current.executionId });
      if (!answer.ok) {
        // The gateway closes the portal on every fetch error; leaving hasMore
        // true would keep a button that can only replay the same failure, and
        // flipping to false alone would claim the result is complete.
        setPage({ ...current, hasMore: false, loading: false, failed: true, error: answer.error.message });
        return;
      }
      setOutcome(previous => {
        if (previous?.kind !== "ok") return previous;
        const results = previous.response.results.map((result, index) =>
          index === 0
            ? {
                ...result,
                rows: [...result.rows, ...answer.rows],
                rowCount: typeof result.rowCount === "number" ? result.rowCount + answer.rows.length : answer.rows.length,
              }
            : result,
        );
        return { kind: "ok", response: { ...previous.response, results } };
      });
      setPage({ executionId: current.executionId, hasMore: answer.hasMore, loading: false });
    } catch (error) {
      setPage({
        ...current,
        hasMore: false,
        loading: false,
        failed: true,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }, [api, outcome, page]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>): void => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      run();
    }
  };

  const loadedRows = outcome?.kind === "ok" ? (outcome.response.results[0]?.rows.length ?? 0) : 0;

  return (
    <section className="pgc-repl" data-pgc-panel="repl">
      <header className="pgc-repl-head">
        <div className="pgc-heading">
          <h2 className="pgc-panel-title">{t("pg-console.replTitle")}</h2>
          <p className="pgc-panel-body">{t("pg-console.replHint")}</p>
        </div>
        <span className="pgc-binding" data-pgc-binding={entryId ?? "none"}>
          {binding.status === "ready" && entryId !== null
            ? t("pg-console.replBinding", { entryId })
            : t("pg-console.replNoBinding")}
        </span>
      </header>
      <SessionBar api={api} sessionId={sessionId} entryId={entryId} sessionHint={sqlSessionId} t={t} />
      <div className="pgc-repl-editor">
        <textarea
          ref={textarea}
          className="pgc-repl-input"
          data-pgc-sql=""
          spellCheck={false}
          rows={5}
          placeholder={t("pg-console.replPlaceholder")}
          value={sql}
          onChange={event => setSql(event.target.value)}
          onKeyDown={onKeyDown}
        />
        <button
          type="button"
          className="pgc-button pgc-repl-run"
          data-pgc-action="run"
          disabled={entryId === null || running}
          onClick={run}
        >
          {running ? t("pg-console.replRunning") : t("pg-console.replRun")}
        </button>
        {running ? (
          <button
            type="button"
            className="pgc-button pgc-repl-cancel"
            data-pgc-action="cancel"
            disabled={canceling}
            onClick={() => void cancel()}
          >
            {canceling ? t("pg-console.replCanceling") : t("pg-console.replCancel")}
          </button>
        ) : null}
      </div>
      <History
        api={api}
        entryId={entryId}
        t={t}
        slot="repl"
        onLoad={loadFromHistory}
        refreshKey={historyRefresh}
        focus={historyFocus}
      />
      {outcome === undefined ? <p className="pgc-empty">{t("pg-console.replEmpty")}</p> : null}
      {outcome?.kind === "error" ? <ErrorPanel outcome={outcome} t={t} /> : null}
      {outcome?.kind === "error" && outcome.results !== undefined && outcome.results.length > 0 ? (
        <div className="pgc-results" data-pgc-partial-results>
          <p className="pgc-multi">{t("pg-console.replPartial", { count: outcome.results.length })}</p>
          {outcome.results.map((result, index) => (
            <ResultPanel key={`partial-${String(index)}-${result.command}`} result={result} t={t} />
          ))}
        </div>
      ) : null}
      {outcome?.kind === "ok" ? (
        <div className="pgc-results" data-pgc-results>
          <div className="pgc-result-meta">
            <span data-pgc-duration={String(durationMs ?? outcome.response.durationMs)}>
              {outcome.response.durationMs} ms
            </span>
            {outcome.response.session === undefined ? null : (
              <span className="pgc-transaction" data-pgc-transaction={outcome.response.session.transaction.status}>
                {t("pg-console.replTransaction", { status: transactionWord(outcome.response.session.transaction.status) })}
              </span>
            )}
            {outcome.response.results.length > 1 ? (
              <span data-pgc-loaded={String(loadedRows)}>{t("pg-console.replRowsColumns", { rows: loadedRows, columns: outcome.response.results[0]?.columns.length ?? 0 })}</span>
            ) : null}
          </div>
          {outcome.response.results.length > 1 ? (
            <p className="pgc-multi">{t("pg-console.replMulti", { count: outcome.response.results.length })}</p>
          ) : null}
          {outcome.response.results.map((result, index) => (
            <ResultPanel
              key={`${String(index)}-${result.command}`}
              result={result}
              t={t}
              {...(index === 0 && page !== undefined ? { page } : {})}
            />
          ))}
        </div>
      ) : null}
      {page !== undefined && outcome?.kind === "ok" ? (
        <div className="pgc-page-actions">
          {page.failed === true ? null : page.hasMore ? (
            <button
              type="button"
              className="pgc-button"
              data-pgc-action="fetch"
              disabled={page.loading}
              onClick={() => void fetchMore()}
            >
              {page.loading ? t("pg-console.replFetching") : t("pg-console.replFetchMore")}
            </button>
          ) : (
            <span className="pgc-result-truncated" data-pgc-loaded-all={String(loadedRows)}>
              {t("pg-console.replLoadedAll", { rows: loadedRows })}
            </span>
          )}
          {page.error === undefined ? null : (
            <span className="pgc-diagnostic" data-pgc-page-error="">
              {t("pg-console.replPageError", { detail: page.error })}
            </span>
          )}
        </div>
      ) : null}
      {outcome?.kind === "error" && (retryable(outcome.state) || outcome.state === "transaction-aborted") ? (
        <div className="pgc-error-actions">
          {outcome.state === "transaction-aborted" ? (
            <button type="button" className="pgc-button" data-pgc-action="rollback" onClick={() => void runSql("ROLLBACK")}>
              {t("pg-console.replRollback")}
            </button>
          ) : null}
          {retryable(outcome.state) ? (
            <button type="button" className="pgc-button" data-pgc-action="retry" onClick={run}>
              {t("pg-console.replRetry")}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
