/**
 * The performance panel: query statistics and plan explanation.
 *
 * The panel has two halves that answer the same question from opposite ends.
 * The table is the server's own account of which statements cost the most; the
 * treemap is one statement's account of where the cost sits. Sorting is done by
 * the gateway (`GET perf-stats` takes the four whitelisted columns), so the
 * table never reorders rows the server did not order.
 *
 * Two deliberate shapes:
 *
 * - The raw plan JSON is rendered in a collapsed block. It is the data the
 *   treemap was built from, which lets a reader (and the acceptance script)
 *   compare the drawing against the server's own numbers without a second
 *   request.
 * - The explain form spells the boolean options it sends. `ANALYZE` is on by
 *   default because a plan without actual timings cannot answer "where did the
 *   time go"; the gateway runs it on a dedicated connection and rolls back.
 */
import { useCallback, useEffect, useMemo, useState } from "react";

import type {
  BindingResolveResponse,
  DomainErrorResponse,
  ExplainFailure,
  ExplainOptions,
  ExplainRequest,
  ExplainResponse,
  PerfRow,
  PerfSortColumn,
  PerfSortOrder,
  PerfStatsResponse,
} from "../../shared.ts";
import { EXPLAIN_OPTION_NAMES, PERF_SORT_COLUMNS } from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { Translate } from "../copy.ts";
import type { PerfMode, PlanNode } from "./plan.ts";
import { canUseTime, flattenPlan, formatCount, formatMs, walkPgPlan } from "./plan.ts";
import { Treemap } from "./Treemap.tsx";

/** What the panel knows about the session's binding. */
type BindingState =
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly entryId: string | null; readonly source: BindingResolveResponse["source"] }
  | { readonly status: "none" };

/** One statistics read. */
type StatsState =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly answer: PerfStatsResponse }
  | { readonly status: "error"; readonly message: string };

/** One explain attempt. */
type ExplainState =
  | { readonly status: "idle" }
  | { readonly status: "running" }
  | { readonly status: "ok"; readonly answer: ExplainResponse; readonly plan: PlanNode }
  | { readonly status: "error"; readonly failure: ExplainFailure };

/** Props the view hands the panel. */
export interface PerfProps {
  readonly api: PgConsoleApi;
  readonly sessionId?: string;
  readonly t: Translate;
}

/** A UUID for one explain; the gateway only needs it to be unique. */
function executionIdOf(): string {
  const cryptoFace = globalThis.crypto as { randomUUID?: () => string } | undefined;
  if (typeof cryptoFace?.randomUUID === "function") return cryptoFace.randomUUID();
  return `pgc-${String(Date.now())}-${Math.random().toString(36).slice(2, 10)}`;
}

/** The English copy key for one explain option's label. */
const OPTION_LABEL: Record<(typeof EXPLAIN_OPTION_NAMES)[number], string> = {
  verbose: "VERBOSE",
  costs: "COSTS",
  settings: "SETTINGS",
  buffers: "BUFFERS",
  wal: "WAL",
  timing: "TIMING",
  summary: "SUMMARY",
  generic_plan: "GENERIC_PLAN",
};

function isDomainError(value: { readonly ok: boolean }): value is DomainErrorResponse {
  return !value.ok;
}

/**
 * The performance panel.
 * @param props - api, the bound DSH session and the translator.
 * @returns the panel.
 */
export function Perf({ api, sessionId, t }: PerfProps) {
  const [binding, setBinding] = useState<BindingState>({ status: "loading" });
  const [stats, setStats] = useState<StatsState>({ status: "loading" });
  const [sort, setSort] = useState<PerfSortColumn>("total_exec_time");
  const [order, setOrder] = useState<PerfSortOrder>("desc");
  const [reload, setReload] = useState(0);
  const [sql, setSql] = useState("select 1");
  const [analyze, setAnalyze] = useState(true);
  const [options, setOptions] = useState<ReadonlySet<string>>(new Set());
  const [explain, setExplain] = useState<ExplainState>({ status: "idle" });
  const [mode, setMode] = useState<PerfMode>("time");
  const [hoveredId, setHoveredId] = useState<string | undefined>(undefined);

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

  useEffect(() => {
    let live = true;
    if (entryId === null) {
      // No binding is not a load in flight; saying "loading" would leave the
      // panel spinning forever.
      setStats({ status: "idle" });
      return () => {
        live = false;
      };
    }
    setStats({ status: "loading" });
    void api
      .perfStats({ entryId, sort, order })
      .then(answer => {
        if (!live) return;
        if (isDomainError(answer)) {
          setStats({ status: "error", message: answer.error.message });
          return;
        }
        setStats({ status: "ready", answer });
      })
      .catch((error: unknown) => {
        if (live) setStats({ status: "error", message: error instanceof Error ? error.message : String(error) });
      });
    return () => {
      live = false;
    };
  }, [api, entryId, sort, order, reload]);

  const plan = explain.status === "ok" ? explain.plan : undefined;
  const timeAvailable = canUseTime(plan);
  const effectiveMode: PerfMode = mode === "time" && !timeAvailable ? "cost" : mode;
  const flat = useMemo(() => (plan === undefined ? new Map<string, PlanNode>() : new Map(flattenPlan(plan).map(node => [node.id, node]))), [plan]);
  const hovered = hoveredId === undefined ? undefined : flat.get(hoveredId);

  const changeSort = useCallback(
    (column: PerfSortColumn) => {
      if (column === sort) {
        setOrder(current => (current === "desc" ? "asc" : "desc"));
        return;
      }
      setSort(column);
      setOrder("desc");
    },
    [sort],
  );

  const toggleOption = useCallback((name: string) => {
    setOptions(current => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }, []);

  /**
   * Switch ANALYZE and drop the options the new state conflicts with.
   *
   * A disabled checkbox that stays checked would still travel in the request
   * and the gateway would refuse the whole run; the reader would see an error
   * about an option the UI presented as unavailable.
   */
  const setAnalyzeMode = useCallback((next: boolean) => {
    setAnalyze(next);
    setOptions(current => {
      const kept = new Set(current);
      if (next) kept.delete("generic_plan");
      else {
        kept.delete("wal");
        kept.delete("timing");
      }
      return kept;
    });
  }, []);

  const runExplain = useCallback(async () => {
    if (entryId === null || sql.trim() === "" || explain.status === "running") return;
    const active: Record<string, boolean> = {};
    for (const name of EXPLAIN_OPTION_NAMES) {
      if (!options.has(name)) continue;
      // Defensive: a selection that conflicts with the current ANALYZE state
      // never reaches the gateway, even if a disabled checkbox was left checked.
      if (analyze && name === "generic_plan") continue;
      if (!analyze && (name === "wal" || name === "timing")) continue;
      active[name] = true;
    }
    const request: ExplainRequest = {
      entryId,
      executionId: executionIdOf(),
      sql: sql.trim(),
      source: "perf",
      analyze,
      ...(sessionId === undefined ? {} : { sessionId }),
      ...(Object.keys(active).length === 0 ? {} : { options: active as ExplainOptions }),
    };
    setExplain({ status: "running" });
    setHoveredId(undefined);
    try {
      const answer = await api.explain(request);
      if ("error" in answer && answer.ok === false) {
        setExplain({ status: "error", failure: answer });
        return;
      }
      const success = answer as ExplainResponse;
      const parsed = walkPgPlan(success.plan);
      if (parsed === undefined) {
        setExplain({
          status: "error",
          failure: { ok: false, error: { kind: "gateway", code: "driver-unavailable", message: "EXPLAIN did not answer a plan" }, historyId: success.historyId },
        });
        return;
      }
      setExplain({ status: "ok", answer: success, plan: parsed });
    } catch (error) {
      setExplain({
        status: "error",
        failure: {
          ok: false,
          error: { kind: "gateway", code: "connect-failed", message: error instanceof Error ? error.message : String(error) },
        },
      });
    }
  }, [analyze, api, entryId, explain.status, options, sessionId, sql]);

  const statsAnswer = stats.status === "ready" ? stats.answer : undefined;
  const degraded = statsAnswer?.degraded;
  const columnLabel: Record<PerfSortColumn, string> = {
    total_exec_time: t("pg-console.perfTotalExec"),
    mean_exec_time: t("pg-console.perfMeanExec"),
    calls: t("pg-console.perfCalls"),
    rows: t("pg-console.perfRows"),
  };

  return (
    <section className="pgc-perf" data-pgc-panel="perf" data-pgc-perf="">
      <header className="pgc-perf-head">
        <div className="pgc-heading">
          <h2 className="pgc-panel-title">{t("pg-console.perfTitle")}</h2>
          <p className="pgc-panel-body">{t("pg-console.perfHint")}</p>
        </div>
        <div className="pgc-perf-head-actions">
          <span className="pgc-binding" data-pgc-binding={entryId ?? "none"}>
            {entryId === null ? t("pg-console.replNoBinding") : t("pg-console.replBinding", { entryId })}
          </span>
          <button
            type="button"
            className="pgc-button"
            data-pgc-action="perf-reload"
            onClick={() => setReload(count => count + 1)}
          >
            {t("pg-console.perfReload")}
          </button>
        </div>
      </header>

      {degraded === undefined ? null : (
        <div className="pgc-perf-degraded" data-pgc-perf-degraded={degraded.reason} role="status">
          <strong>
            {degraded.reason === "extension-not-installed"
              ? t("pg-console.perfDegradedExtension")
              : degraded.reason === "module-error"
                ? t("pg-console.perfDegradedModule")
                : t("pg-console.perfDegradedText")}
          </strong>
          <span>
            {degraded.reason === "extension-not-installed"
              ? t("pg-console.perfDegradedExtensionHint")
              : degraded.reason === "module-error"
                ? t("pg-console.perfDegradedModuleHint")
                : t("pg-console.perfDegradedTextHint")}
          </span>
        </div>
      )}

      {stats.status === "idle" ? (
        <p className="pgc-empty" data-pgc-perf-idle="">
          {t("pg-console.perfNoBinding")}
        </p>
      ) : stats.status === "loading" ? (
        <p className="pgc-probing" role="status">
          {t("pg-console.perfLoading")}
        </p>
      ) : stats.status === "error" ? (
        <p className="pgc-diagnostic" data-pgc-perf-error="" role="alert">
          {stats.message}
        </p>
      ) : (
        <>
          <div className="pgc-perf-meta" data-pgc-perf-total={String(statsAnswer?.total ?? 0)}>
            {t("pg-console.perfTotal", { count: statsAnswer?.total ?? 0 })}
          </div>
          {statsAnswer !== undefined && statsAnswer.rows.length === 0 ? (
            <p className="pgc-empty">{t("pg-console.perfEmpty")}</p>
          ) : (
            <div className="pgc-perf-table-wrap">
              <table className="pgc-perf-table" data-pgc-perf-table="">
                <thead>
                  <tr>
                    <th scope="col">{t("pg-console.perfQuery")}</th>
                    {PERF_SORT_COLUMNS.map(column => (
                      <th key={column} scope="col" aria-sort={sort === column ? (order === "desc" ? "descending" : "ascending") : "none"}>
                        <button
                          type="button"
                          className="pgc-perf-sort"
                          data-pgc-perf-sort={column}
                          data-pgc-perf-order={sort === column ? order : undefined}
                          onClick={() => changeSort(column)}
                        >
                          {columnLabel[column]}
                          {sort === column ? <span className="pgc-perf-arrow">{order === "desc" ? "▼" : "▲"}</span> : null}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(statsAnswer?.rows ?? []).map(row => (
                    <StatsRow key={row.queryid + row.query.slice(0, 24)} row={row} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      <section className="pgc-perf-explain" data-pgc-perf-explain="">
        <header className="pgc-perf-explain-head">
          <div>
            <h3 className="pgc-perf-explain-title">{t("pg-console.perfExplainTitle")}</h3>
            <p className="pgc-panel-body">{t("pg-console.perfExplainHint")}</p>
          </div>
        </header>
        <textarea
          className="pgc-perf-sql"
          data-pgc-perf-sql=""
          spellCheck={false}
          rows={3}
          value={sql}
          onChange={event => setSql(event.target.value)}
          placeholder={t("pg-console.perfSqlPlaceholder")}
        />
        <div className="pgc-perf-controls">
          <label className="pgc-perf-check">
            <input
              type="checkbox"
              data-pgc-perf-analyze=""
              checked={analyze}
              onChange={event => setAnalyzeMode(event.target.checked)}
            />
            {t("pg-console.perfAnalyze")}
          </label>
          <span className="pgc-perf-options-label">{t("pg-console.perfOptions")}</span>
          {EXPLAIN_OPTION_NAMES.map(name => {
            const conflict = (analyze && name === "generic_plan") || (!analyze && (name === "wal" || name === "timing"));
            return (
              <label key={name} className="pgc-perf-check" title={conflict ? t("pg-console.perfOptionConflict") : undefined}>
                <input
                  type="checkbox"
                  data-pgc-perf-option={name}
                  checked={options.has(name)}
                  disabled={conflict}
                  onChange={() => toggleOption(name)}
                />
                {OPTION_LABEL[name]}
              </label>
            );
          })}
          <button
            type="button"
            className="pgc-button pgc-perf-run"
            data-pgc-perf-explain-run=""
            disabled={entryId === null || explain.status === "running" || sql.trim() === ""}
            onClick={() => void runExplain()}
          >
            {explain.status === "running" ? t("pg-console.perfExplainRunning") : t("pg-console.perfRunExplain")}
          </button>
        </div>

        {explain.status === "error" ? (
          <div className="pgc-error" data-pgc-perf-explain-error="" role="alert">
            <span className="pgc-error-title">{t("pg-console.perfExplainFailed")}</span>
            {explain.failure.error.kind === "pg" && explain.failure.error.sqlState !== undefined ? (
              <span className="pgc-error-code" data-pgc-explain-sqlstate={explain.failure.error.sqlState}>
                {explain.failure.error.sqlState}
              </span>
            ) : null}
            <p className="pgc-diagnostic">{explain.failure.error.message}</p>
            {explain.failure.historyId === undefined ? null : (
              <span className="pgc-perf-history" data-pgc-perf-history={explain.failure.historyId}>
                {t("pg-console.perfHistory", { id: explain.failure.historyId })}
              </span>
            )}
          </div>
        ) : null}

        {explain.status === "ok" ? (
          <div className="pgc-perf-plan" data-pgc-perf-plan="">
            <div className="pgc-perf-plan-head">
              <div className="pgc-perf-modes" role="group" aria-label={t("pg-console.perfExplainTitle")}>
                <button
                  type="button"
                  className="pgc-button pgc-perf-mode"
                  data-pgc-perf-mode="time"
                  aria-pressed={effectiveMode === "time"}
                  disabled={!timeAvailable}
                  onClick={() => setMode("time")}
                >
                  {t("pg-console.perfModeTime")}
                </button>
                <button
                  type="button"
                  className="pgc-button pgc-perf-mode"
                  data-pgc-perf-mode="cost"
                  aria-pressed={effectiveMode === "cost"}
                  onClick={() => setMode("cost")}
                >
                  {t("pg-console.perfModeCost")}
                </button>
              </div>
              <span className="pgc-perf-plan-meta" data-pgc-plan-nodes={String(flat.size)}>
                {t("pg-console.perfPlanMeta", { nodes: flat.size, duration: explain.answer.durationMs })}
              </span>
              {explain.answer.historyId === undefined ? null : (
                <span className="pgc-perf-history" data-pgc-perf-history={explain.answer.historyId}>
                  {t("pg-console.perfHistory", { id: explain.answer.historyId })}
                </span>
              )}
              {explain.answer.analyzed ? <span className="pgc-perf-badge">{t("pg-console.perfAnalyzed")}</span> : null}
            </div>
            <div className="pgc-perf-plan-body">
              <Treemap
                plan={explain.plan}
                mode={effectiveMode}
                hoveredId={hoveredId}
                onHover={setHoveredId}
                label={id => flat.get(id)?.name ?? ""}
              />
              <PlanDetails node={hovered} t={t} />
            </div>
            <details className="pgc-perf-raw" data-pgc-plan-raw="">
              <summary>{t("pg-console.perfPlanRaw")}</summary>
              <pre data-pgc-plan-json="">{JSON.stringify(explain.answer.plan, null, 2)}</pre>
            </details>
          </div>
        ) : explain.status === "idle" ? (
          <p className="pgc-empty">{t("pg-console.perfPlanEmpty")}</p>
        ) : null}
      </section>
    </section>
  );
}

/** One statistics row; bigint counters stay strings and align right. */
function StatsRow({ row }: { readonly row: PerfRow }) {
  return (
    <tr data-pgc-perf-row="" data-pgc-perf-queryid={row.queryid}>
      <td className="pgc-perf-query" title={row.query}>
        {row.query.length > 160 ? `${row.query.slice(0, 160)}…` : row.query}
      </td>
      <td className="pgc-num" data-pgc-perf-value={String(row.total_exec_time)}>
        {formatMs(row.total_exec_time)} ms
      </td>
      <td className="pgc-num" data-pgc-perf-bigint="" data-pgc-perf-value={row.calls}>
        {formatCount(row.calls)}
      </td>
      <td className="pgc-num" data-pgc-perf-value={String(row.mean_exec_time)}>
        {formatMs(row.mean_exec_time)} ms
      </td>
      <td className="pgc-num" data-pgc-perf-bigint="" data-pgc-perf-value={row.rows}>
        {formatCount(row.rows)}
      </td>
    </tr>
  );
}

/** The hovered node's details, including Actual Total Time × Loops. */
function PlanDetails({ node, t }: { readonly node: PlanNode | undefined; readonly t: Translate }) {
  if (node === undefined) return <p className="pgc-perf-plan-hint">{t("pg-console.perfPlanHover")}</p>;
  return (
    <aside className="pgc-perf-plan-detail" data-pgc-plan-detail={node.id} data-pgc-plan-total-ms={node.totalTime === null ? "" : String(node.totalTime)}>
      <header>
        <span className="pgc-perf-plan-node-name" data-pgc-plan-detail-name="">
          {node.name}
        </span>
        <span className="pgc-perf-plan-cost" data-pgc-plan-cost={String(node.totalCost)}>
          {node.totalCost}
        </span>
      </header>
      <dl className="pgc-perf-plan-facts">
        <div>
          <dt>{t("pg-console.perfPlanActualTime")}</dt>
          <dd data-pgc-plan-actual-time={String(node.raw["Actual Total Time"] ?? "")}>{node.raw["Actual Total Time"] === undefined ? "-" : `${String(node.raw["Actual Total Time"])} ms`}</dd>
        </div>
        <div>
          <dt>{t("pg-console.perfPlanLoops")}</dt>
          <dd data-pgc-plan-loops={String(node.raw["Actual Loops"] ?? "")}>{node.raw["Actual Loops"] === undefined ? "-" : String(node.raw["Actual Loops"])}</dd>
        </div>
        <div>
          <dt>{t("pg-console.perfPlanTimeTotal")}</dt>
          <dd data-pgc-plan-total-time={node.totalTime === null ? "" : String(node.totalTime)}>
            {node.totalTime === null ? "-" : `${formatMs(node.totalTime)} ms`}
          </dd>
        </div>
        <div>
          <dt>{t("pg-console.perfPlanSelf")}</dt>
          <dd>{node.selfTime === null ? "-" : `${formatMs(node.selfTime)} ms`}</dd>
        </div>
      </dl>
    </aside>
  );
}
