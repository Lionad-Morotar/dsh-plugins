/**
 * The data tab: a table picker on the left, the grid in the middle and one
 * cell drawer on the right.
 *
 * The grid is variant A of ticket 07's prototype: PostgreSQL's own flat shape,
 * scanned as a table, with the type-specific understanding moved into a cell
 * drawer. Two consequences are deliberate:
 *
 * - **Columns come from the result descriptor, never from object keys.** The
 *   descriptor list and the row arrays are the same length and order, so a
 *   join with two `id` columns keeps both. The catalog supplies `format_type`
 *   (which is where `vector(1024)` and `text[]` survive) and enum labels.
 * - **The read is stateless.** Every page is one `source: "data-read"`
 *   execution continued by `POST fetch`; the gateway applies the entry's
 *   session defaults to the borrowed connection and restores them before the
 *   connection returns to the pool, so the grid sees the same role and
 *   `search_path` as the REPL.
 *
 * A table with no rows still has columns: the empty state renders the header
 * from the descriptors instead of an empty panel, because the shape is what
 * the reader came for.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type {
  ColumnDescriptor,
  ExecuteResponse,
  GatewayErrorWire,
  PgErrorWire,
  Row,
  SchemaResponse,
  SchemaScope,
  SchemaTreeWire,
  WireEntry,
  WriteCatalogResponse,
  WriteFailure,
  WriteResponse,
} from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { Translate } from "../copy.ts";
import { executionIdOf } from "../repl/model.ts";
import {
  EMPTY_STAGING,
  buildPlanView,
  editableColumns,
  formatForInput,
  stagedCount,
  withCellEdit,
  withDraft,
  withDraftValue,
  withRowDeleted,
  withoutDraft,
  type Staging,
  type WritePlanView,
} from "./edit.ts";
import {
  classifyCell,
  columnMeta,
  enumLabelsByName,
  isTruncationEnvelope,
  selectAllSql,
  summarizeCell,
  tableColumns,
  type ColumnMeta,
} from "./model.ts";
import { viewerFor } from "./viewers.tsx";

/** How many rows one page carries; the gateway's cursor does the rest. */
const PAGE_SIZE = 200;

/**
 * A table the reader asked for by name.
 *
 * `nonce` distinguishes a new navigation from a re-render: the same nonce is
 * consumed once, so a focus delivered by the graph cannot steal the grid back
 * after the reader has picked another table.
 */
export interface DataFocus {
  readonly schema: string;
  readonly name: string;
  readonly nonce: number;
}

/** Props the view hands the data tab. */
export interface DataProps {
  readonly api: PgConsoleApi;
  readonly sessionId?: string;
  readonly t: Translate;
  /** `table:<schema>.<name>` delivered from the graph or an outside caller. */
  readonly focus?: DataFocus;
}

/** The table the reader picked. */
interface SelectedTable {
  readonly schema: string;
  readonly name: string;
  readonly kind: string;
}

/** One loaded grid and the execution it is a window into. */
interface GridState {
  readonly executionId: string;
  readonly columns: readonly ColumnDescriptor[];
  readonly metas: readonly ColumnMeta[];
  readonly rows: readonly Row[];
  /**
   * How many rows the gateway still holds full values for. Only the first page
   * is retained; a fetch page is read through the portal and dropped, so a
   * truncated cell past this line has no `cell` endpoint behind it.
   */
  readonly retainedRows: number;
  readonly hasMore: boolean;
  readonly truncatedRows: boolean;
  readonly truncatedCells: number;
}

/** The open cell drawer. */
interface DrawerState {
  readonly row: number;
  readonly column: number;
  readonly value: unknown;
  readonly meta: ColumnMeta;
  readonly full?: unknown;
  readonly loading?: boolean;
  readonly error?: string;
}

type GridFailure = PgErrorWire | GatewayErrorWire;

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function failureCode(failure: GridFailure): string {
  return failure.kind === "pg" ? (failure.sqlState ?? "pg") : failure.code;
}

function failureText(failure: GridFailure, t: Translate): string {
  return t("pg-console.dataError", { code: failureCode(failure), message: failure.message });
}

/**
 * Render the data tab.
 * @param props - the API face, the bound session and the translator.
 */
export function Data({ api, sessionId, t, focus }: DataProps) {
  const [entries, setEntries] = useState<readonly WireEntry[]>([]);
  const [entryId, setEntryId] = useState<string>();
  const [tree, setTree] = useState<SchemaTreeWire>();
  const [treeError, setTreeError] = useState<string>();
  const [scope, setScope] = useState<SchemaScope>("all");
  const [filter, setFilter] = useState("");
  const [selected, setSelected] = useState<SelectedTable>();
  const [grid, setGrid] = useState<GridState>();
  const [gridLoading, setGridLoading] = useState(false);
  const [gridFailure, setGridFailure] = useState<GridFailure>();
  const [focusMissing, setFocusMissing] = useState<string>();
  const [pageLoading, setPageLoading] = useState(false);
  const [pageError, setPageError] = useState<string>();
  const [drawer, setDrawer] = useState<DrawerState>();
  const [epoch, setEpoch] = useState(0);
  /**
   * Grid-only refresh counter.
   *
   * `epoch` re-reads the tree and therefore drops the selected table; after a
   * write batch the reader must land back on the same table with fresh rows, so
   * the write path bumps this one instead.
   */
  const [gridEpoch, setGridEpoch] = useState(0);
  /** Keeps a late table answer from writing into a table the reader left. */
  const sequence = useRef(0);
  /** The last focus nonce this panel acted on; a re-render is not a navigation. */
  const handledFocus = useRef(0);
  const [catalog, setCatalog] = useState<WriteCatalogResponse["catalog"]>();
  const [catalogError, setCatalogError] = useState<string>();
  const [editMode, setEditMode] = useState(false);
  const [staging, setStaging] = useState<Staging>(EMPTY_STAGING);
  const [draftForm, setDraftForm] = useState<string>();
  const [draftValues, setDraftValues] = useState<Record<string, string>>({});
  const [drawerEdit, setDrawerEdit] = useState<string>();
  const [reviewOpen, setReviewOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [writeResult, setWriteResult] = useState<WriteResponse>();
  const [writeError, setWriteError] = useState<WriteFailure>();
  const draftSequence = useRef(0);

  useEffect(() => {
    let live = true;
    void (async () => {
      try {
        const registry = await api.registry();
        if (!live) return;
        setEntries(registry.entries);
        const binding =
          sessionId === undefined || sessionId === "" ? undefined : await api.resolveBinding(sessionId).catch(() => undefined);
        setEntryId(current => current ?? binding?.entryId ?? registry.entries[0]?.id);
      } catch (error) {
        if (live) setTreeError(messageOf(error));
      }
    })();
    return () => {
      live = false;
    };
  }, [api, sessionId]);

  useEffect(() => {
    if (entryId === undefined) return;
    let live = true;
    setTree(undefined);
    setTreeError(undefined);
    setSelected(undefined);
    api
      .schema({ entryId, domain: "tree", scope })
      .then(answer => {
        if (!live) return;
        if (answer.ok === false) {
          setTreeError(answer.error.message);
          return;
        }
        if ("unchanged" in answer && answer.unchanged) return;
        const full = answer as SchemaResponse;
        if (full.domain === "tree") setTree(full.data);
      })
      .catch(error => {
        if (live) setTreeError(messageOf(error));
      });
    return () => {
      live = false;
    };
  }, [api, entryId, epoch, scope]);

  // A delivered focus is a navigation: select the named table once its catalog
  // row exists. The tree may still be loading when the focus arrives, so this
  // effect also fires when the tree lands; the nonce makes the consumption
  // idempotent, and a name the catalog does not have is reported rather than
  // silently ignored.
  useEffect(() => {
    if (focus === undefined || tree === undefined || entryId === undefined) return;
    if (handledFocus.current === focus.nonce) return;
    const found = tree.tables.find(table => table.schema === focus.schema && table.name === focus.name);
    handledFocus.current = focus.nonce;
    if (found === undefined) {
      setFocusMissing(`${focus.schema}.${focus.name}`);
      return;
    }
    setFocusMissing(undefined);
    setSelected({ schema: found.schema, name: found.name, kind: found.kind });
    setGrid(undefined);
    setGridFailure(undefined);
  }, [focus, tree, entryId]);

  // The write catalog is what decides whether the grid may offer editing at all
  // (row identity, generated columns, foreign keys). Leaving the table drops
  // the staging with it: those edits describe rows the reader can no longer see.
  useEffect(() => {
    setCatalog(undefined);
    setCatalogError(undefined);
    setEditMode(false);
    setStaging(EMPTY_STAGING);
    setDraftForm(undefined);
    setDraftValues({});
    setDrawerEdit(undefined);
    setReviewOpen(false);
    setWriteResult(undefined);
    setWriteError(undefined);
    if (entryId === undefined || selected === undefined) return;
    let live = true;
    api
      .writeCatalog({ entryId, schema: selected.schema, table: selected.name })
      .then(answer => {
        if (!live) return;
        if (answer.ok === false) {
          setCatalogError(answer.error.message);
          return;
        }
        setCatalog(answer.catalog);
      })
      .catch(error => {
        if (live) setCatalogError(messageOf(error));
      });
    return () => {
      live = false;
    };
  }, [api, entryId, selected]);

  useEffect(() => {
    if (entryId === undefined || selected === undefined) return;
    const run = sequence.current + 1;
    sequence.current = run;
    const executionId = executionIdOf();
    setGrid(undefined);
    setGridFailure(undefined);
    setGridLoading(true);
    setPageError(undefined);
    setDrawer(undefined);

    const sql = selectAllSql(selected.schema, selected.name);
    api
      .execute({
        entryId,
        sessionId: sessionId === undefined || sessionId === "" ? "pg-console-data" : sessionId,
        executionId,
        sql,
        source: "data-read",
        options: { rowLimit: PAGE_SIZE },
      })
      .then(answer => {
        if (sequence.current !== run) {
          void api.release({ executionId }).catch(() => undefined);
          return;
        }
        if (!answer.ok) {
          setGridFailure(answer.error);
          return;
        }
        const response = answer as ExecuteResponse;
        const result = response.results[0];
        setGrid({
          executionId,
          columns: result?.columns ?? [],
          metas: (result?.columns ?? []).map(descriptor =>
            columnMeta(descriptor, tableColumns(tree ?? EMPTY_TREE, selected.schema, selected.name), enumLabelsByName(tree?.enums ?? [])),
          ),
          rows: result?.rows ?? [],
          retainedRows: result?.rows.length ?? 0,
          hasMore: response.cursor?.hasMore === true,
          truncatedRows: result?.truncated?.rows === true,
          truncatedCells: result?.truncated?.cells ?? 0,
        });
      })
      .catch(error => {
        if (sequence.current === run) {
          setGridFailure({ kind: "gateway", code: "connect-failed", message: messageOf(error) });
        }
      })
      .finally(() => {
        if (sequence.current === run) setGridLoading(false);
      });

    return () => {
      // Leaving the table lets go of the portal; the rows stay on the host
      // only while somebody can still ask for a cell. A gateway that is
      // already gone rejects instead of answering; nothing is left to clean.
      void api.release({ executionId }).catch(() => undefined);
    };
  }, [api, entryId, selected, sessionId, tree, epoch, gridEpoch]);

  const loadMore = useCallback(async () => {
    if (grid === undefined || !grid.hasMore || pageLoading) return;
    const executionId = grid.executionId;
    const run = sequence.current;
    setPageLoading(true);
    setPageError(undefined);
    try {
      const answer = await api.fetch({ executionId });
      // The reader may have left this table while the page was in flight; the
      // rows belong to an execution the current grid no longer is.
      if (sequence.current !== run) return;
      if (!answer.ok) {
        setPageError(answer.error.message);
        setGrid(current => (current?.executionId === executionId ? { ...current, hasMore: false } : current));
        return;
      }
      setGrid(current =>
        current?.executionId !== executionId
          ? current
          : {
              ...current,
              rows: [...current.rows, ...answer.rows],
              columns: answer.columns ?? current.columns,
              hasMore: answer.hasMore,
            },
      );
    } catch (error) {
      if (sequence.current !== run) return;
      setPageError(messageOf(error));
      setGrid(current => (current?.executionId === executionId ? { ...current, hasMore: false } : current));
    } finally {
      setPageLoading(false);
    }
  }, [api, grid, pageLoading]);

  const openCell = useCallback(
    (row: number, column: number) => {
      if (grid === undefined) return;
      const meta = grid.metas[column];
      if (meta === undefined) return;
      const value = grid.rows[row]?.[column];
      setDrawer({ row, column, value, meta });
      setDrawerEdit(formatForInput(value));
    },
    [grid],
  );

  const loadFull = useCallback(async () => {
    if (grid === undefined || drawer === undefined || !isTruncationEnvelope(drawer.value)) return;
    setDrawer(current => (current === undefined ? current : { ...current, loading: true, error: undefined }));
    try {
      const answer = await api.cell({ executionId: grid.executionId, row: drawer.row, column: drawer.column });
      if (!answer.ok) {
        setDrawer(current => (current === undefined ? current : { ...current, loading: false, error: answer.error.message }));
        return;
      }
      setDrawer(current => (current === undefined ? current : { ...current, loading: false, full: answer.value }));
    } catch (error) {
      setDrawer(current => (current === undefined ? current : { ...current, loading: false, error: messageOf(error) }));
    }
  }, [api, drawer, grid]);

  useEffect(() => {
    if (drawer === undefined) return;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setDrawer(undefined);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  const readOnlyEntry = entries.find(entry => entry.id === entryId)?.readOnly === true;
  const mayEdit = readOnlyEntry === false && catalog?.writable === true;

  const plan = useMemo<WritePlanView>(() => {
    if (catalog === undefined || catalog.writable !== true || catalog.key === null || grid === undefined || selected === undefined) {
      return { intents: [], previews: [], blocked: false };
    }
    return buildPlanView({
      schema: selected.schema,
      table: selected.name,
      catalog: { key: catalog.key, columns: catalog.columns, foreignKeys: catalog.foreignKeys },
      descriptors: grid.columns,
      rows: grid.rows,
      staging,
    });
  }, [catalog, grid, selected, staging]);

  /**
   * Reload the current table's rows and drop staging.
   *
   * This is the recovery action after a conflict or an unknown outcome: the
   * staged originals are stale, but the reader must land back on the same table
   * to resubmit, so it deliberately does not touch the tree or the selection.
   */
  const reloadRows = useCallback(() => {
    setStaging(EMPTY_STAGING);
    setReviewOpen(false);
    setWriteError(undefined);
    setWriteResult(undefined);
    setDrawer(undefined);
    setDrawerEdit(undefined);
    setGridEpoch(value => value + 1);
  }, []);

  /** Full reload: re-read the table list and the rows, dropping the selection. */
  const reload = useCallback(() => {
    reloadRows();
    setSelected(undefined);
    setEpoch(value => value + 1);
  }, [reloadRows]);

  const submitStaged = useCallback(async () => {
    if (entryId === undefined || plan.intents.length === 0 || plan.blocked || submitting) return;
    setSubmitting(true);
    setWriteError(undefined);
    setWriteResult(undefined);
    try {
      const answer = await api.write({
        entryId,
        sessionId: sessionId === undefined || sessionId === "" ? "pg-console-data" : sessionId,
        executionId: executionIdOf(),
        intents: plan.intents,
      });
      if (answer.ok) {
        setWriteResult(answer);
        setStaging(EMPTY_STAGING);
        setReviewOpen(false);
        setGridEpoch(value => value + 1);
      } else {
        setWriteError(answer);
      }
    } catch (error) {
      setWriteError({
        ok: false,
        error: { kind: "gateway", code: "connect-failed", message: messageOf(error) },
        repository: "unchanged",
      });
    } finally {
      setSubmitting(false);
    }
  }, [api, entryId, plan, sessionId, submitting]);

  const saveCellEdit = useCallback(
    (cell: string | null) => {
      if (drawer === undefined) return;
      setStaging(current => withCellEdit(current, drawer.row, drawer.meta.name, cell));
      setDrawer(undefined);
      setDrawerEdit(undefined);
    },
    [drawer],
  );

  const tables = useMemo(() => {
    if (tree === undefined) return [];
    const needle = filter.trim().toLowerCase();
    return tree.tables.filter(table => needle === "" || `${table.schema}.${table.name}`.toLowerCase().includes(needle));
  }, [filter, tree]);

  const columnCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const column of tree?.columns ?? []) {
      const key = `${column.schema}.${column.table}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [tree]);

  const drawerRetained = grid !== undefined && drawer !== undefined && drawer.row < grid.retainedRows;
  const drawerViewer = drawer === undefined ? undefined : viewerFor(classifyCell(drawer.full ?? drawer.value, drawer.meta));
  const drawerValue = drawer === undefined ? undefined : drawer.full !== undefined ? drawer.full : drawer.value;
  const drawerColumn = catalog?.columns.find(column => column.name === drawer?.meta.name);
  const drawerEditable =
    mayEdit && editMode && drawerColumn !== undefined && drawerColumn.generated === "" && drawerColumn.identity !== "a";

  if (entries.length === 0) {
    return (
      <section className="pgc-panel" data-pgc-panel="data" data-pgc-data-empty="">
        <p className="pgc-panel-body">{t("pg-console.dataNoEntry")}</p>
      </section>
    );
  }

  return (
    <section className="pgc-data" data-pgc-panel="data" data-pgc-grid="">
      <aside className="pgc-data-tables" data-pgc-data-tables="">
        <label className="pgc-data-field">
          <span>{t("pg-console.dataEntry")}</span>
          <select
            value={entryId ?? ""}
            data-pgc-data-entry=""
            onChange={event => {
              if (event.target.value === entryId) return;
              setEntryId(event.target.value);
              setSelected(undefined);
            }}
          >
            {entries.map(entry => (
              <option key={entry.id} value={entry.id}>
                {entry.label ?? entry.database}
              </option>
            ))}
          </select>
        </label>
        <div className="pgc-data-scope" role="group" aria-label={t("pg-console.schemaScope")} data-pgc-data-scope-group="">
          {(["public", "all"] as const).map(option => (
            <button
              key={option}
              type="button"
              className="pgc-button"
              data-pgc-data-scope={option}
              aria-pressed={scope === option}
              onClick={() => setScope(option)}
            >
              {option === "public" ? t("pg-console.schemaScopePublic") : t("pg-console.schemaScopeAll")}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="pgc-data-filter"
          data-pgc-data-filter=""
          placeholder={t("pg-console.dataFilter")}
          value={filter}
          onChange={event => setFilter(event.target.value)}
        />
        {focusMissing === undefined ? null : (
          <p className="pgc-diagnostic" role="alert" data-pgc-data-focus-missing="">
            {t("pg-console.dataFocusMissing", { table: focusMissing })}
          </p>
        )}

        {treeError === undefined ? null : (
          <p className="pgc-diagnostic" role="alert" data-pgc-data-tree-error="">
            {t("pg-console.dataTreeError", { message: treeError })}
          </p>
        )}
        {tree === undefined && treeError === undefined ? (
          <p className="pgc-probing" role="status">
            {t("pg-console.dataLoadingTree")}
          </p>
        ) : null}
        <ul className="pgc-data-table-list" data-pgc-table-list="">
          {tables.map(table => {
            const key = `${table.schema}.${table.name}`;
            const current = selected?.schema === table.schema && selected.name === table.name;
            return (
              <li key={key}>
                <button
                  type="button"
                  className="pgc-data-table-row"
                  data-pgc-table={key}
                  data-pgc-table-kind={table.kind}
                  aria-pressed={current}
                  onClick={() => {
                    setSelected({ schema: table.schema, name: table.name, kind: table.kind });
                    // Drop the previous grid in the same render that moves the
                    // heading; otherwise the old table stays on screen until
                    // the new page arrives and every selector reads it.
                    setGrid(undefined);
                    setGridFailure(undefined);
                  }}
                >
                  <span className="pgc-data-table-name">{table.name}</span>
                  <span className="pgc-data-table-meta">
                    {table.schema} · {columnCounts.get(key) ?? 0}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {tree !== undefined && tables.length === 0 ? <p className="pgc-data-empty-list">{t("pg-console.dataTablesEmpty")}</p> : null}
      </aside>

      <section className="pgc-data-main">
        <header className="pgc-data-toolbar">
          <div className="pgc-data-heading">
            <h3 className="pgc-panel-title">{selected === undefined ? t("pg-console.dataTitle") : `${selected.schema}.${selected.name}`}</h3>
            <p className="pgc-panel-body">{t("pg-console.dataHint")}</p>
          </div>
          {selected === undefined ? null : (
            <button type="button" className="pgc-button" data-pgc-action="data-reload" onClick={reload}>
              {t("pg-console.dataReload")}
            </button>
          )}
          {mayEdit ? (
            <button
              type="button"
              className="pgc-button"
              data-pgc-action="data-edit-toggle"
              aria-pressed={editMode}
              onClick={() => {
                setEditMode(value => !value);
                setDrawer(undefined);
                setDrawerEdit(undefined);
              }}
            >
              {editMode ? t("pg-console.dataEditExit") : t("pg-console.dataEditEnter")}
            </button>
          ) : null}
          {grid === undefined ? null : (
            <span className="pgc-data-readout" data-pgc-grid-readout="">
              <span data-pgc-loaded-rows={String(grid.rows.length)}>{t("pg-console.dataRowsCount", { rows: grid.rows.length })}</span>
              <span data-pgc-loaded-columns={String(grid.columns.length)}>{t("pg-console.dataColumnsCount", { columns: grid.columns.length })}</span>
            </span>
          )}
          {readOnlyEntry ? (
            <span className="pgc-data-readout" data-pgc-readonly-note="">
              {t("pg-console.dataReadOnlyNote")}
            </span>
          ) : null}
          {!readOnlyEntry && catalog !== undefined && catalog.writable !== true ? (
            <span className="pgc-data-readout" data-pgc-catalog-reason={catalog.reason ?? ""}>
              {catalog.reason === "no-row-identity" ? t("pg-console.dataNoRowIdentity") : t("pg-console.dataRelkindNotWritable")}
            </span>
          ) : null}
          {catalogError === undefined ? null : (
            <span className="pgc-diagnostic" data-pgc-catalog-error="">
              {t("pg-console.dataCatalogError", { message: catalogError })}
            </span>
          )}
        </header>

        {mayEdit && editMode ? (
          <div className="pgc-data-editbar" data-pgc-editbar="">
            <button
              type="button"
              className="pgc-button"
              data-pgc-action="data-add-row"
              onClick={() => {
                draftSequence.current += 1;
                setDraftForm(`draft-${String(draftSequence.current)}`);
                setDraftValues({});
              }}
            >
              {t("pg-console.dataAddRow")}
            </button>
            <span className="pgc-data-readout" data-pgc-staged-count={String(stagedCount(staging))}>
              {t("pg-console.dataStagedCount", { count: stagedCount(staging) })}
            </span>
            <button
              type="button"
              className="pgc-button"
              data-pgc-action="data-review"
              disabled={stagedCount(staging) === 0}
              onClick={() => setReviewOpen(value => !value)}
            >
              {t("pg-console.dataReview")}
            </button>
            <button
              type="button"
              className="pgc-button"
              data-pgc-action="data-discard"
              disabled={stagedCount(staging) === 0}
              onClick={() => {
                setStaging(EMPTY_STAGING);
                setReviewOpen(false);
              }}
            >
              {t("pg-console.dataDiscard")}
            </button>
          </div>
        ) : null}

        {writeResult === undefined ? null : (
          <p className="pgc-write-ok" data-pgc-write-result="" role="status">
            {t("pg-console.dataWriteOk", {
              statements: writeResult.results.length,
              rows: writeResult.results.reduce((total, result) => total + (result.rowCount ?? 0), 0),
            })}
          </p>
        )}
        {writeError === undefined ? null : (
          <div className="pgc-write-error" data-pgc-write-error={failureCode(writeError.error)} role="alert">
            <span>{failureText(writeError.error, t)}</span>
            {writeError.failedIndex === undefined ? null : (
              <span data-pgc-write-failed={String(writeError.failedIndex)}>
                {t("pg-console.dataWriteFailedIndex", { index: writeError.failedIndex })}
              </span>
            )}
            {writeError.repository === "unknown" ? <span>{t("pg-console.dataWriteUnknown")}</span> : null}
            <button type="button" className="pgc-button" data-pgc-action="data-reload" onClick={reloadRows}>
              {t("pg-console.dataReload")}
            </button>
          </div>
        )}

        {selected === undefined ? (
          <p className="pgc-empty" data-pgc-data-pick="">
            {t("pg-console.dataSelectTable")}
          </p>
        ) : gridLoading ? (
          <p className="pgc-probing" role="status">
            {t("pg-console.dataLoading")}
          </p>
        ) : gridFailure !== undefined ? (
          <p className="pgc-diagnostic" role="alert" data-pgc-data-error={failureCode(gridFailure)}>
            {failureText(gridFailure, t)}
          </p>
        ) : grid === undefined ? null : (
          <>
            <div className="pgc-data-grid-scroll" data-pgc-grid-scroll="">
              <table className="pgc-data-grid" data-pgc-grid-table={`${selected.schema}.${selected.name}`}>
                <thead>
                  <tr>
                    {mayEdit && editMode ? <th className="pgc-data-actions-col" data-pgc-actions-col="" aria-label={t("pg-console.dataRowActions")} /> : null}
                    {grid.columns.map((column, index) => (
                      <th key={`${String(index)}-${column.name}`} data-pgc-col={String(index)} data-pgc-col-name={column.name}>
                        <span className="pgc-data-col-name">{column.name}</span>
                        <span className="pgc-data-col-type" data-pgc-col-type={grid.metas[index]?.formatType ?? column.typeName}>
                          {grid.metas[index]?.formatType ?? column.typeName}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {grid.rows.map((row, rowIndex) => {
                    const rowDeleted = staging.deleted.includes(rowIndex);
                    return (
                      <tr key={String(rowIndex)} data-pgc-row={String(rowIndex)} data-pgc-row-deleted={rowDeleted ? "" : undefined}>
                        {mayEdit && editMode ? (
                          <td className="pgc-data-actions-cell">
                            <button
                              type="button"
                              className="pgc-button pgc-button-small"
                              data-pgc-row-delete={String(rowIndex)}
                              aria-pressed={rowDeleted}
                              onClick={() => setStaging(current => withRowDeleted(current, rowIndex))}
                            >
                              {rowDeleted ? t("pg-console.dataRowUndelete") : t("pg-console.dataRowDelete")}
                            </button>
                          </td>
                        ) : null}
                        {grid.columns.map((column, columnIndex) => {
                          const meta = grid.metas[columnIndex] ?? { name: column.name, typeName: column.typeName };
                          const raw = row[columnIndex];
                          const summary = summarizeCell(raw, meta);
                          const SummaryView = viewerFor(summary.viewer).Summary;
                          const stagedCell = staging.edits[rowIndex]?.[column.name];
                          const staged = stagedCell !== undefined;
                          return (
                            <td
                              key={`${String(rowIndex)}:${String(columnIndex)}`}
                              data-pgc-cell={`${String(rowIndex)}:${String(columnIndex)}`}
                              data-pgc-cell-viewer={summary.viewer}
                              data-pgc-cell-staged={staged ? "" : undefined}
                              className="pgc-data-cell"
                            >
                              <button type="button" className="pgc-cell-button" title={summary.text} onClick={() => openCell(rowIndex, columnIndex)}>
                                <span className="pgc-cell-main">
                                  {staged ? (
                                    <span className="pgc-cell-text pgc-cell-staged-text">{stagedCell === null ? "NULL" : stagedCell}</span>
                                  ) : isTruncationEnvelope(raw) ? (
                                    <span className="pgc-cell-text">{summary.text}</span>
                                  ) : (
                                    <SummaryView value={raw} column={meta} t={t} />
                                  )}
                                </span>
                                {staged ? (
                                  <span className="pgc-cell-badge" data-pgc-cell-badge="">
                                    {t("pg-console.dataStagedBadge")}
                                  </span>
                                ) : summary.badge === undefined ? null : (
                                  <span className="pgc-cell-badge" data-pgc-cell-badge="">
                                    {summary.badge}
                                  </span>
                                )}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {grid.rows.length === 0 ? (
                <p className="pgc-data-empty-grid" data-pgc-grid-empty="">
                  {t("pg-console.dataEmptyTable")}
                </p>
              ) : null}
            </div>
            <div className="pgc-page-actions">
              {grid.hasMore ? (
                <button type="button" className="pgc-button" data-pgc-action="data-more" disabled={pageLoading} onClick={() => void loadMore()}>
                  {pageLoading ? t("pg-console.dataLoadingMore") : t("pg-console.dataLoadMore")}
                </button>
              ) : (
                <span className="pgc-result-truncated" data-pgc-data-loaded-all="">
                  {t("pg-console.dataLoadedAll", { rows: grid.rows.length })}
                </span>
              )}
              {grid.truncatedRows ? <span className="pgc-result-truncated">{t("pg-console.dataPageCut", { rows: grid.rows.length })}</span> : null}
              {pageError === undefined ? null : (
                <span className="pgc-diagnostic" role="alert" data-pgc-data-page-error="">
                  {t("pg-console.dataPageError", { detail: pageError })}
                </span>
              )}
            </div>

            {mayEdit && editMode && staging.drafts.length > 0 ? (
              <div className="pgc-draft-list" data-pgc-drafts="">
                {staging.drafts.map(draft => (
                  <div key={draft.id} className="pgc-draft-row" data-pgc-draft={draft.id}>
                    <span className="pgc-draft-id">{draft.id}</span>
                    <span className="pgc-draft-values">
                      {Object.entries(draft.values)
                        .filter(([, value]) => value !== "")
                        .map(([name, value]) => `${name}=${value}`)
                        .join(", ") || t("pg-console.dataDraftEmpty")}
                    </span>
                    <button
                      type="button"
                      className="pgc-button pgc-button-small"
                      data-pgc-action="data-draft-remove"
                      onClick={() => setStaging(current => withoutDraft(current, draft.id))}
                    >
                      {t("pg-console.dataDraftRemove")}
                    </button>
                  </div>
                ))}
              </div>
            ) : null}

            {reviewOpen ? (
              <aside className="pgc-review" data-pgc-review="" aria-label={t("pg-console.dataReviewTitle")}>
                <header className="pgc-review-head">
                  <span className="pgc-kicker">{t("pg-console.dataReviewTitle")}</span>
                  <span className="pgc-data-readout" data-pgc-review-count={String(plan.previews.length)}>
                    {t("pg-console.dataReviewCount", { count: plan.previews.length })}
                  </span>
                  <button type="button" className="pgc-button" data-pgc-action="data-review-close" onClick={() => setReviewOpen(false)}>
                    {t("pg-console.dataReviewClose")}
                  </button>
                </header>
                <ol className="pgc-review-list">
                  {plan.previews.map(preview => (
                    <li
                      key={String(preview.intentIndex)}
                      className="pgc-review-item"
                      data-pgc-intent={preview.op}
                      data-pgc-intent-index={String(preview.intentIndex ?? "")}
                      data-pgc-intent-blocked={preview.problems.length > 0 ? "" : undefined}
                      data-pgc-intent-failed={writeError?.failedIndex === preview.intentIndex ? "" : undefined}
                    >
                      <span className="pgc-review-label" data-pgc-intent-label="">
                        {preview.label}
                      </span>
                      {preview.statement === undefined ? null : (
                        <code className="pgc-review-sql" data-pgc-intent-sql="">
                          {preview.statement}
                        </code>
                      )}
                      {preview.missingFields.length === 0 ? null : (
                        <span className="pgc-diagnostic" data-pgc-missing-fields={preview.missingFields.join(",")}>
                          {t("pg-console.dataMissingFields", { fields: preview.missingFields.join(", ") })}
                        </span>
                      )}
                      {preview.invalidFields.length === 0 ? null : (
                        <span className="pgc-diagnostic" data-pgc-invalid-fields={preview.invalidFields.join(",")}>
                          {t("pg-console.dataInvalidFields", { fields: preview.invalidFields.join(", ") })}
                        </span>
                      )}
                      {preview.problems.map(problem => (
                        <span key={problem} className="pgc-diagnostic" data-pgc-problem="">
                          {problem}
                        </span>
                      ))}
                    </li>
                  ))}
                </ol>
                <footer className="pgc-review-foot">
                  <button
                    type="button"
                    className="pgc-button pgc-button-primary"
                    data-pgc-action="data-submit"
                    disabled={plan.blocked || submitting || plan.intents.length === 0}
                    onClick={() => void submitStaged()}
                  >
                    {submitting ? t("pg-console.dataSubmitting") : t("pg-console.dataSubmit")}
                  </button>
                  {plan.blocked ? (
                    <span className="pgc-diagnostic" data-pgc-submit-blocked="">
                      {t("pg-console.dataSubmitBlocked", { count: plan.previews.filter(preview => preview.problems.length > 0).length })}
                    </span>
                  ) : null}
                </footer>
              </aside>
            ) : null}
          </>
        )}
      </section>

      {drawer === undefined ? null : (
        <aside className="pgc-drawer" data-pgc-drawer="" role="dialog" aria-label={t("pg-console.dataDrawerTitle")}>
          <header className="pgc-drawer-head">
            <div>
              <span className="pgc-kicker">{t("pg-console.dataDrawerTitle")}</span>
              <h4 className="pgc-drawer-title" data-pgc-drawer-column={drawer.meta.name}>
                {drawer.meta.name}
              </h4>
              <span className="pgc-drawer-type" data-pgc-drawer-type={drawer.meta.formatType ?? drawer.meta.typeName}>
                {drawer.meta.formatType ?? drawer.meta.typeName}
              </span>
            </div>
            <button type="button" className="pgc-button" data-pgc-action="drawer-close" onClick={() => setDrawer(undefined)}>
              {t("pg-console.dataDrawerClose")}
            </button>
          </header>
          {drawerEditable ? (
            <div className="pgc-drawer-edit" data-pgc-drawer-edit="">
              <label className="pgc-data-field">
                <span>{t("pg-console.dataCellEditLabel", { type: drawerColumn?.type ?? drawer.meta.typeName })}</span>
                <textarea
                  className="pgc-drawer-input"
                  data-pgc-cell-input=""
                  rows={4}
                  value={drawerEdit ?? ""}
                  onChange={event => setDrawerEdit(event.target.value)}
                />
              </label>
              <div className="pgc-drawer-edit-actions">
                <button type="button" className="pgc-button" data-pgc-action="data-cell-save" onClick={() => saveCellEdit(drawerEdit ?? "")}>
                  {t("pg-console.dataCellSave")}
                </button>
                {drawerColumn?.notNull === true ? null : (
                  <button type="button" className="pgc-button" data-pgc-action="data-cell-null" onClick={() => saveCellEdit(null)}>
                    {t("pg-console.dataCellNull")}
                  </button>
                )}
              </div>
              <p className="pgc-panel-body">{t("pg-console.dataCellEditHint")}</p>
            </div>
          ) : null}
          {isTruncationEnvelope(drawer.value) && drawer.full === undefined ? (
            <div className="pgc-drawer-truncated" data-pgc-drawer-truncated="">
              <p className="pgc-diagnostic">
                {drawer.value.$trunc.kind === "text"
                  ? t("pg-console.dataTruncatedText", { full: drawer.value.$trunc.full })
                  : t("pg-console.dataTruncatedBytes", { full: drawer.value.$trunc.full })}
              </p>
              {drawerRetained ? (
                <button type="button" className="pgc-button" data-pgc-action="load-full" disabled={drawer.loading === true} onClick={() => void loadFull()}>
                  {drawer.loading === true ? t("pg-console.dataLoadingFull") : t("pg-console.dataLoadFull")}
                </button>
              ) : null}
              {drawerRetained ? null : (
                <p className="pgc-diagnostic" data-pgc-drawer-unretained="">
                  {t("pg-console.dataFullUnavailable")}
                </p>
              )}
              {drawer.error === undefined ? null : (
                <p className="pgc-diagnostic" role="alert" data-pgc-drawer-error="">
                  {t("pg-console.dataFullError", { message: drawer.error })}
                </p>
              )}
            </div>
          ) : drawerViewer === undefined ? null : (
            <div className="pgc-drawer-body" data-pgc-drawer-body={drawerViewer.id}>
              <drawerViewer.Detail value={drawerValue} column={drawer.meta} t={t} />
            </div>
          )}
        </aside>
      )}

      {draftForm === undefined ? null : (
        <aside className="pgc-drawer" data-pgc-draft-form="" role="dialog" aria-label={t("pg-console.dataDraftTitle")}>
          <header className="pgc-drawer-head">
            <div>
              <span className="pgc-kicker">{t("pg-console.dataDraftTitle")}</span>
              <h4 className="pgc-drawer-title">{draftForm}</h4>
            </div>
            <button
              type="button"
              className="pgc-button"
              data-pgc-action="data-draft-cancel"
              onClick={() => {
                setDraftForm(undefined);
                setDraftValues({});
              }}
            >
              {t("pg-console.dataDraftCancel")}
            </button>
          </header>
          <div className="pgc-draft-fields">
            {editableColumns(catalog?.columns ?? []).map(column => (
              <label key={column.name} className="pgc-data-field">
                <span>
                  {column.name}
                  <em className="pgc-draft-type" data-pgc-draft-type={column.type}>
                    {column.type}
                    {column.notNull && column.default === null ? ` · ${t("pg-console.dataRequired")}` : ""}
                  </em>
                </span>
                <input
                  className="pgc-drawer-input"
                  data-pgc-draft-field={column.name}
                  value={draftValues[column.name] ?? ""}
                  onChange={event => setDraftValues(current => ({ ...current, [column.name]: event.target.value }))}
                />
              </label>
            ))}
          </div>
          <div className="pgc-drawer-edit-actions">
            <button
              type="button"
              className="pgc-button pgc-button-primary"
              data-pgc-action="data-draft-save"
              onClick={() => {
                const id = draftForm;
                setStaging(current => {
                  let next = withDraft(current, id);
                  for (const [name, text] of Object.entries(draftValues)) {
                    if (text !== "") next = withDraftValue(next, id, name, text);
                  }
                  return next;
                });
                setDraftForm(undefined);
                setDraftValues({});
              }}
            >
              {t("pg-console.dataDraftSave")}
            </button>
          </div>
        </aside>
      )}
    </section>
  );
}

/** The empty tree stand-in; a result without catalog facts still renders. */
const EMPTY_TREE: SchemaTreeWire = {
  tables: [],
  columns: [],
  constraints: [],
  indexes: [],
  functions: [],
  enums: [],
  sequences: [],
  triggers: [],
  types: [],
};

