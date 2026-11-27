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

import type { BindingResolveResponse, ExecuteRequest } from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { Translate } from "../copy.ts";
import { ErrorPanel, ResultPanel, type Outcome } from "../results.tsx";
import { uiStateOf } from "../sqlstate.ts";
import { executionIdOf, positionInfo, retryable, transactionWord } from "./model.ts";

/** What the panel knows about the session's binding. */
type BindingState =
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly entryId: string | null; readonly source: BindingResolveResponse["source"] }
  | { readonly status: "none" };

/** Props the view hands the REPL. */
export interface ReplProps {
  readonly api: PgConsoleApi;
  readonly sessionId?: string;
  readonly t: Translate;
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
