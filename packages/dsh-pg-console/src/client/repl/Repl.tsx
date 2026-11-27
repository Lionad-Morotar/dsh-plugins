/**
 * The REPL: type one statement, read the rows.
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
 *   complained.
 * - **The binding is the entry.** A session with no bound entry cannot execute;
 *   the panel says so and points at the overview rather than guessing a
 *   connection.
 */
import { useCallback, useEffect, useRef, useState } from "react";

import type { BindingResolveResponse, DomainErrorResponse, ExecuteRequest, ExecuteResponse, ResultSet } from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { CopyKey, Translate } from "../copy.ts";
import { Inspector } from "../inspector/render.tsx";
import { buildResult } from "../inspector/items.ts";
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
    };

/** Props the view hands the REPL. */
export interface ReplProps {
  readonly api: PgConsoleApi;
  readonly sessionId?: string;
  readonly t: Translate;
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
function ResultPanel({ result, t }: { result: ResultSet; t: Translate }) {
  const summary = summarize(result);
  return (
    <section className="pgc-result" data-pgc-result data-pgc-command={summary.command}>
      <header className="pgc-result-head">
        <span className="pgc-result-command">{t("pg-console.replCommand", { command: summary.command })}</span>
        <span className="pgc-result-summary" data-pgc-rows={String(summary.rows)} data-pgc-columns={String(summary.columns)}>
          {t("pg-console.replRowsColumns", { rows: summary.rows, columns: summary.columns })}
        </span>
        {summary.truncated ? (
          <span className="pgc-result-truncated" data-pgc-truncated="">
            {t("pg-console.replTruncated", { rows: summary.rows })}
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
export function Repl({ api, sessionId, t }: ReplProps) {
  const [binding, setBinding] = useState<BindingState>({ status: "loading" });
  const [sql, setSql] = useState("");
  const [running, setRunning] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | undefined>(undefined);
  const [durationMs, setDurationMs] = useState<number | undefined>(undefined);
  const textarea = useRef<HTMLTextAreaElement | null>(null);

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

  const run = useCallback(async () => {
    if (entryId === null || sessionId === undefined || running) return;
    const text = sql.trim();
    if (text === "") return;
    setRunning(true);
    setOutcome(undefined);
    const request: ExecuteRequest = { entryId, sessionId, executionId: executionIdOf(), sql: text, source: "repl" };
    try {
      const answer = await api.execute(request);
      if (answer.ok) {
        setOutcome({ kind: "ok", response: answer });
        setDurationMs(answer.durationMs);
      } else {
        const position = answer.error.kind === "pg" ? positionInfo(text, answer.error.position) : undefined;
        setOutcome({ kind: "error", state: uiStateOf(answer.error), error: answer.error, ...(position === undefined ? {} : { position }) });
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
    }
  }, [api, entryId, running, sessionId, sql]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>): void => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      void run();
    }
  };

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
          onClick={() => void run()}
        >
          {running ? t("pg-console.replRunning") : t("pg-console.replRun")}
        </button>
      </div>
      {outcome === undefined ? <p className="pgc-empty">{t("pg-console.replEmpty")}</p> : null}
      {outcome?.kind === "error" ? <ErrorPanel outcome={outcome} t={t} /> : null}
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
            {outcome.response.cursor?.hasMore === true ? (
              <span className="pgc-result-truncated">{t("pg-console.replTruncated", { rows: outcome.response.results[0]?.rows.length ?? 0 })}</span>
            ) : null}
          </div>
          {outcome.response.results.length > 1 ? (
            <p className="pgc-multi">{t("pg-console.replMulti", { count: outcome.response.results.length })}</p>
          ) : null}
          {outcome.response.results.map((result, index) => (
            <ResultPanel key={`${String(index)}-${result.command}`} result={result} t={t} />
          ))}
        </div>
      ) : null}
      {outcome?.kind === "error" && retryable(outcome.state) ? (
        <div className="pgc-error-actions">
          <button type="button" className="pgc-button" data-pgc-action="retry" onClick={() => void run()}>
            {t("pg-console.replRetry")}
          </button>
        </div>
      ) : null}
    </section>
  );
}
