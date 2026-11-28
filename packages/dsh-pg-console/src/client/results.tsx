/**
 * Result and error rendering shared by the REPL and the query editor.
 *
 * Both panels submit SQL and show what came back, so both draw the same two
 * cards. Keeping one copy here is what makes the editor's result a first-class
 * result rather than a look-alike: the row tree, the state sentence and the
 * marked error position are the same code in both chunks. The REPL's cursor
 * continuation adds one optional line to the result header (`page`): the card
 * says "loaded everything" once the reader walked the cursor to its end, and
 * names the page state in a data attribute so the browser checks can see it.
 */
import type { DomainErrorResponse, ExecuteResponse, ResultSet } from "../shared.ts";
import type { CopyKey, Translate } from "./copy.ts";
import { buildResult } from "./inspector/items.ts";
import { Inspector } from "./inspector/render.tsx";
import type { SqlStateUi } from "./sqlstate.ts";
import { caretLine, renderColumn, summarize, type PositionInfo } from "./repl/model.ts";

/** What the last execution produced, in panel terms. */
export type Outcome =
  | { readonly kind: "ok"; readonly response: ExecuteResponse }
  | {
      readonly kind: "error";
      readonly state: SqlStateUi;
      readonly error: DomainErrorResponse["error"];
      readonly position?: PositionInfo;
      /** Results of the statements before a mid-batch simple-protocol failure. */
      readonly results?: readonly ResultSet[];
    };

/** The cursor page a result set is showing; the REPL owns the fetch state. */
export interface ResultPage {
  readonly hasMore: boolean;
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
export function ResultPanel({ result, t, page }: { result: ResultSet; t: Translate; page?: ResultPage }) {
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
          <span
            className="pgc-result-truncated"
            data-pgc-truncated=""
            data-pgc-more={page === undefined ? "unknown" : String(page.hasMore)}
          >
            {truncatedSentence}
          </span>
        ) : null}
      </header>
      <Inspector root={buildResult(result.columns.map(renderColumn), result.rows)} initialExpandDepth={3} t={t} />
    </section>
  );
}

/** Render one domain error with its state, fields and marked position. */
export function ErrorPanel({ outcome, t }: { outcome: Extract<Outcome, { kind: "error" }>; t: Translate }) {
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
