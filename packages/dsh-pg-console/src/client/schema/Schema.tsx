/**
 * The schema tab: a text tree on the left, one DDL preview on the right.
 *
 * Three product rules are visible here:
 *
 * - The tree is the catalog, not a guess. Every row comes from one domain
 *   payload; the fingerprint in the header is what the host compared before
 *   answering `unchanged`, so a refresh that changes nothing says so instead of
 *   re-rendering a second copy silently.
 * - A node carries the identity its DDL needs. Function rows pass the oid and
 *   argument signature, constraint and trigger rows pass their table; the
 *   reader never gets another overload's definition by accident.
 * - A refusal is rendered as one. `ambiguous-object` lists the candidates as
 *   buttons, `ddl-unavailable` names why, and neither is turned into an empty
 *   preview that looks like success.
 *
 * The extensions list is a read-only capability gate (ticket 02): the console
 * shows what is installed and never offers to install or drop anything.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react";

import type {
  AmbiguousCandidateWire,
  DdlResponse,
  GatewayErrorWire,
  PgErrorWire,
  SchemaExtensionsWire,
  SchemaFkWire,
  SchemaResponse,
  SchemaScope,
  SchemaTreeWire,
  WireEntry,
} from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { Translate } from "../copy.ts";
import type { GraphProps } from "./Graph.tsx";
import { buildOutline, extensionSection, type OutlineDdl, type OutlineRow, type OutlineSection } from "./model.ts";

/** What the schema tab needs from its owner. */
export interface SchemaProps {
  readonly api: PgConsoleApi;
  /** The bound DSH session; absent on hosts that do not pass one. */
  readonly sessionId?: string;
  readonly t: Translate;
  /**
   * Fetch the graph chunk.
   *
   * Injected rather than imported: the graph carries webcola and must not ride
   * the boot bundle. The preview and the tests pass their own loader, so the
   * same panel drives both the real chunk and a stand-in.
   */
  readonly loadGraph?: () => Promise<{ readonly Graph: ComponentType<GraphProps> }>;
  /** Deliver a table as the console's `table:<schema>.<name>` focus. */
  readonly onOpenTable?: (schema: string, name: string) => void;
}

type DdlFailure = PgErrorWire | GatewayErrorWire;

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function failureText(failure: DdlFailure, t: Translate): string {
  const code = failure.kind === "pg" ? (failure.sqlState ?? "pg") : failure.code;
  return t("pg-console.schemaDdlError", { code, message: failure.message });
}

function sameDdl(left: OutlineDdl | undefined, right: OutlineDdl | undefined): boolean {
  if (left === undefined || right === undefined) return left === right;
  return (
    left.kind === right.kind &&
    left.schema === right.schema &&
    left.name === right.name &&
    (left.table ?? "") === (right.table ?? "") &&
    (left.oid ?? "") === (right.oid ?? "")
  );
}

/** One row, recursive so table children reuse the same rendering. */
function OutlineNode(props: {
  readonly row: OutlineRow;
  readonly t: Translate;
  readonly openRows: ReadonlySet<string>;
  readonly toggleRow: (id: string) => void;
  readonly selected: OutlineDdl | undefined;
  readonly onOpenDdl: (ddl: OutlineDdl) => void;
}) {
  const { row, t, openRows, toggleRow, selected, onOpenDdl } = props;
  const children = row.children ?? [];
  const expanded = openRows.has(row.id);
  const current = sameDdl(selected, row.ddl);
  return (
    <li className="pgc-schema-item" data-pgc-node-id={row.id}>
      <div className="pgc-schema-line">
        {children.length > 0 ? (
          <button
            type="button"
            className="pgc-schema-expander"
            aria-expanded={expanded}
            aria-label={row.label}
            data-pgc-expander={row.id}
            onClick={() => toggleRow(row.id)}
          >
            {expanded ? "▾" : "▸"}
          </button>
        ) : (
          <span className="pgc-schema-expander" aria-hidden="true" />
        )}
        {row.ddl === undefined ? (
          <span className="pgc-schema-node pgc-schema-node-static" data-pgc-node-kind="column" title={row.detail}>
            <span className="pgc-schema-node-label">{row.label}</span>
            {row.detail === undefined ? null : <span className="pgc-schema-node-detail">{row.detail}</span>}
          </span>
        ) : (
          <button
            type="button"
            className="pgc-schema-node"
            data-pgc-node-kind={row.ddl.kind}
            data-pgc-node-schema={row.ddl.schema}
            data-pgc-node-name={row.ddl.name}
            data-pgc-node-table={row.ddl.table}
            data-pgc-node-selected={current ? "true" : undefined}
            title={row.detail}
            onClick={() => onOpenDdl(row.ddl as OutlineDdl)}
          >
            <span className="pgc-schema-node-label">{row.label}</span>
            {row.detail === undefined ? null : <span className="pgc-schema-node-detail">{row.detail}</span>}
          </button>
        )}
      </div>
      {children.length > 0 && expanded ? (
        <ul className="pgc-schema-children">
          {children.map(child => (
            <OutlineNode
              key={child.id}
              row={child}
              t={t}
              openRows={openRows}
              toggleRow={toggleRow}
              selected={selected}
              onOpenDdl={onOpenDdl}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/** Render one section; empty groups stay visible so the reader sees the zero. */
function OutlineSectionView(props: {
  readonly section: OutlineSection;
  readonly t: Translate;
  readonly openSections: ReadonlySet<string>;
  readonly toggleSection: (id: string) => void;
  readonly openRows: ReadonlySet<string>;
  readonly toggleRow: (id: string) => void;
  readonly selected: OutlineDdl | undefined;
  readonly onOpenDdl: (ddl: OutlineDdl) => void;
}) {
  const { section, t, openSections, toggleSection, openRows, toggleRow, selected, onOpenDdl } = props;
  const open = openSections.has(section.id);
  return (
    <section className="pgc-schema-section" data-pgc-section={section.id}>
      <button
        type="button"
        className="pgc-schema-section-head"
        aria-expanded={open}
        data-pgc-section-toggle={section.id}
        onClick={() => toggleSection(section.id)}
      >
        <span className="pgc-schema-section-title">{t(section.titleKey)}</span>
        <span className="pgc-schema-count" data-pgc-section-count={section.id}>
          {section.rows.length}
        </span>
      </button>
      {open ? (
        section.rows.length === 0 ? (
          <p className="pgc-schema-empty">{t("pg-console.schemaEmptyGroup")}</p>
        ) : (
          <ul className="pgc-schema-list">
            {section.rows.map(row => (
              <OutlineNode
                key={row.id}
                row={row}
                t={t}
                openRows={openRows}
                toggleRow={toggleRow}
                selected={selected}
                onOpenDdl={onOpenDdl}
              />
            ))}
          </ul>
        )
      ) : null}
    </section>
  );
}

/**
 * Render the schema tab.
 * @param props - the API face, the session id and the translator.
 */
export function Schema({ api, sessionId, t, loadGraph, onOpenTable }: SchemaProps) {
  const [entries, setEntries] = useState<readonly WireEntry[]>([]);
  const [entryId, setEntryId] = useState<string>();
  const [scope, setScope] = useState<SchemaScope>("public");
  const [mode, setMode] = useState<"text" | "graph">("text");
  const [graphChunk, setGraphChunk] = useState<
    { readonly Component: ComponentType<GraphProps> } | { readonly error: string } | undefined
  >(undefined);
  const [fk, setFk] = useState<SchemaFkWire>();
  const [graphLoading, setGraphLoading] = useState(false);
  const [graphError, setGraphError] = useState<string>();
  const [graphEpoch, setGraphEpoch] = useState(0);
  const [tree, setTree] = useState<SchemaTreeWire>();
  const [extensions, setExtensions] = useState<SchemaExtensionsWire>();
  const [extensionsError, setExtensionsError] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string>();
  const [notice, setNotice] = useState<string>();
  const [version, setVersion] = useState<string>();
  const [epoch, setEpoch] = useState(0);
  const [selected, setSelected] = useState<OutlineDdl>();
  const [ddl, setDdl] = useState<DdlResponse>();
  const [ddlFailure, setDdlFailure] = useState<DdlFailure>();
  const [ddlLoading, setDdlLoading] = useState(false);
  const [openSections, setOpenSections] = useState<ReadonlySet<string>>(() => new Set(["tables"]));
  const [openRows, setOpenRows] = useState<ReadonlySet<string>>(() => new Set());

  /**
   * The last payload served, per entry × scope.
   *
   * A version alone is not enough to short-circuit: switching back to a scope
   * whose fingerprint still matches must restore that scope's tree, not leave
   * the other scope's tree on screen under an `unchanged` notice.
   */
  const trees = useRef(new Map<string, { readonly version: string; readonly tree: SchemaTreeWire }>());
  /**
   * The fk payload served per entry × scope.
   *
   * The graph is the only consumer, so the text face never asks for it; once
   * fetched, switching text ↔ graph must not re-read the catalog for the same
   * scope.
   */
  const fks = useRef(new Map<string, SchemaFkWire>());
  /** Latest DDL request; a slower earlier answer must not overwrite a newer one. */
  const ddlSequence = useRef(0);

  useEffect(() => {
    let live = true;
    void (async () => {
      try {
        const registry = await api.registry();
        if (!live) return;
        setEntries(registry.entries);
        const binding = sessionId === undefined || sessionId === "" ? undefined : await api.resolveBinding(sessionId).catch(() => undefined);
        const bound = binding?.entryId ?? undefined;
        setEntryId(current => current ?? bound ?? registry.entries[0]?.id);
      } catch (error) {
        if (live) setLoadError(messageOf(error));
      }
    })();
    return () => {
      live = false;
    };
  }, [api, sessionId]);

  useEffect(() => {
    if (entryId === undefined) return;
    let live = true;
    const key = `${entryId}:${scope}`;
    const cached = trees.current.get(key);
    // Show the payload this scope already has (or nothing) while the request
    // runs; leaving the other scope's tree on screen would make the counts lie.
    setTree(cached?.tree);
    setLoading(true);
    setLoadError(undefined);
    setNotice(undefined);
    api
      .schema({ entryId, domain: "tree", scope, ...(cached === undefined ? {} : { knownVersion: cached.version }) })
      .then(answer => {
        if (!live) return;
        if (answer.ok === false) {
          setLoadError(answer.error.message);
          return;
        }
        if ("unchanged" in answer && answer.unchanged) {
          setVersion(answer.version);
          setTree(cached?.tree);
          setNotice(t("pg-console.schemaUnchanged", { version: answer.version.slice(0, 8) }));
          return;
        }
        const full = answer as SchemaResponse;
        if (full.domain !== "tree") return;
        trees.current.set(key, { version: full.version, tree: full.data });
        setTree(full.data);
        setVersion(full.version);
        setNotice(t("pg-console.schemaChanged", { version: full.version.slice(0, 8) }));
      })
      .catch(error => {
        if (live) setLoadError(messageOf(error));
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
    // `t` is rebuilt per render but its output is stable; keeping it out of the
    // dependency list avoids re-reading the catalog on every copy change.
  }, [api, entryId, scope, epoch]);

  // The graph chunk is fetched on the first switch, never on mount: a reader
  // who only reads the text tree must not download webcola.
  useEffect(() => {
    if (mode !== "graph" || graphChunk !== undefined || loadGraph === undefined) return;
    let live = true;
    loadGraph()
      .then(module => {
        if (live) setGraphChunk({ Component: module.Graph });
      })
      .catch((error: unknown) => {
        if (live) setGraphChunk({ error: messageOf(error) });
      });
    return () => {
      live = false;
    };
  }, [mode, graphChunk, loadGraph]);

  // The fk domain is fetched when the graph first needs it, and kept per
  // entry × scope. A failed read stays retryable: it is not cached.
  useEffect(() => {
    if (mode !== "graph" || entryId === undefined) return;
    const key = `${entryId}:${scope}`;
    const cached = fks.current.get(key);
    if (cached !== undefined) {
      setFk(cached);
      setGraphError(undefined);
      return;
    }
    let live = true;
    setFk(undefined);
    setGraphLoading(true);
    setGraphError(undefined);
    api
      .schema({ entryId, domain: "fk", scope })
      .then(answer => {
        if (!live) return;
        if (answer.ok === false) {
          setGraphError(answer.error.message);
          return;
        }
        if ("unchanged" in answer && answer.unchanged) return;
        const full = answer as SchemaResponse;
        if (full.domain !== "fk") return;
        fks.current.set(key, full.data);
        setFk(full.data);
      })
      .catch(error => {
        if (live) setGraphError(messageOf(error));
      })
      .finally(() => {
        if (live) setGraphLoading(false);
      });
    return () => {
      live = false;
    };
  }, [api, mode, entryId, scope, graphEpoch]);

  useEffect(() => {
    if (entryId === undefined) return;
    let live = true;
    setExtensions(undefined);
    setExtensionsError(undefined);
    api
      .schema({ entryId, domain: "extensions", scope: "public" })
      .then(answer => {
        if (!live) return;
        if (answer.ok === false) {
          setExtensionsError(answer.error.message);
          return;
        }
        if ("unchanged" in answer && answer.unchanged) return;
        const full = answer as SchemaResponse;
        if (full.domain === "extensions") setExtensions(full.data);
      })
      .catch(error => {
        if (live) setExtensionsError(messageOf(error));
      });
    return () => {
      live = false;
    };
  }, [api, entryId, epoch]);

  const openDdl = useCallback(
    (identity: OutlineDdl) => {
      if (entryId === undefined) return;
      const sequence = ddlSequence.current + 1;
      ddlSequence.current = sequence;
      setSelected(identity);
      setDdl(undefined);
      setDdlFailure(undefined);
      setDdlLoading(true);
      api
        .ddl({ entryId, ...identity })
        .then(answer => {
          if (ddlSequence.current !== sequence) return;
          if (answer.ok === false) setDdlFailure(answer.error);
          else setDdl(answer);
        })
        .catch(error => {
          if (ddlSequence.current !== sequence) return;
          setDdlFailure({ kind: "gateway", code: "connect-failed", message: messageOf(error) });
        })
        .finally(() => {
          if (ddlSequence.current === sequence) setDdlLoading(false);
        });
    },
    [api, entryId],
  );

  const pickCandidate = useCallback(
    (candidate: AmbiguousCandidateWire) => {
      if (selected === undefined) return;
      openDdl({
        ...selected,
        ...(candidate.oid === undefined ? {} : { oid: candidate.oid }),
        ...(candidate.args === undefined ? {} : { args: candidate.args }),
        ...(candidate.table === undefined ? {} : { table: candidate.table }),
      });
    },
    [openDdl, selected],
  );

  const toggleSection = useCallback((id: string) => {
    setOpenSections(current => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleRow = useCallback((id: string) => {
    setOpenRows(current => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const GraphView = graphChunk !== undefined && !("error" in graphChunk) ? graphChunk.Component : undefined;
  const outline = useMemo(() => (tree === undefined ? [] : buildOutline(tree)), [tree]);
  const extensionOutline = useMemo(() => (extensions === undefined ? [] : [extensionSection(extensions)]), [extensions]);

  if (entries.length === 0) {
    return (
      <section className="pgc-panel" data-pgc-panel="schema" data-pgc-schema-empty="">
        <p className="pgc-panel-body">{t("pg-console.schemaNoEntry")}</p>
      </section>
    );
  }

  return (
    <section className="pgc-schema" data-pgc-panel="schema">
      <div className="pgc-schema-toolbar">
        <span className="pgc-schema-modes" role="group" aria-label={t("pg-console.schemaModeText")}>
          <button
            type="button"
            className="pgc-button"
            data-pgc-schema-mode="text"
            aria-pressed={mode === "text"}
            onClick={() => setMode("text")}
          >
            {t("pg-console.schemaModeText")}
          </button>
          <button
            type="button"
            className="pgc-button"
            data-pgc-schema-mode="graph"
            aria-pressed={mode === "graph"}
            onClick={() => setMode("graph")}
          >
            {t("pg-console.schemaModeGraph")}
          </button>
        </span>
        <label className="pgc-schema-field">
          <span>{t("pg-console.schemaEntry")}</span>
          <select
            value={entryId ?? ""}
            data-pgc-schema-entry=""
            onChange={event => {
              const next = event.target.value;
              // Selecting the entry that is already loaded must not wipe the
              // tree: the effect below only re-runs when the id actually
              // changes, so clearing here would leave an empty panel.
              if (next === entryId) return;
              setEntryId(next);
              setSelected(undefined);
              setDdl(undefined);
              setDdlFailure(undefined);
            }}
          >
            {entries.map(entry => (
              <option key={entry.id} value={entry.id}>
                {entry.label ?? entry.database}
              </option>
            ))}
          </select>
        </label>
        <span className="pgc-schema-scopes" role="group" aria-label={t("pg-console.schemaScope")}>
          <button
            type="button"
            className="pgc-button"
            data-pgc-scope="public"
            aria-pressed={scope === "public"}
            onClick={() => setScope("public")}
          >
            {t("pg-console.schemaScopePublic")}
          </button>
          <button type="button" className="pgc-button" data-pgc-scope="all" aria-pressed={scope === "all"} onClick={() => setScope("all")}>
            {t("pg-console.schemaScopeAll")}
          </button>
        </span>
        <button
          type="button"
          className="pgc-button"
          data-pgc-action="schema-refresh"
          onClick={() => {
            setEpoch(value => value + 1);
            setGraphEpoch(value => value + 1);
            fks.current.clear();
          }}
        >
          {t("pg-console.schemaRefresh")}
        </button>
        {version === undefined ? null : (
          <span className="pgc-schema-version" data-pgc-version={version}>
            {t("pg-console.schemaFingerprint", { version: version.slice(0, 8) })}
          </span>
        )}
        {notice === undefined ? null : (
          <span className="pgc-schema-notice" role="status" data-pgc-schema-notice>
            {notice}
          </span>
        )}
      </div>

      {loadError === undefined ? null : (
        <p className="pgc-diagnostic" role="alert" data-pgc-schema-error>
          {t("pg-console.schemaError", { message: loadError })}
        </p>
      )}
      {loading ? (
        <p className="pgc-probing" role="status">
          {t("pg-console.schemaLoading")}
        </p>
      ) : null}

      {mode === "graph" ? (
        <section className="pgc-schema-graph" data-pgc-schema-graph="">
          {graphChunk === undefined ? (
            <p className="pgc-probing" role="status" data-pgc-chunk="loading-schema">
              {t("pg-console.schemaGraphLoading")}
            </p>
          ) : "error" in graphChunk ? (
            <section className="pgc-panel pgc-unavailable" data-pgc-chunk="failed-schema" role="alert">
              <span className="pgc-kicker">{t("pg-console.schemaGraphChunkFailed")}</span>
              <p className="pgc-diagnostic">{graphChunk.error}</p>
              <button type="button" className="pgc-button" data-pgc-action="reload-schema" onClick={() => setGraphChunk(undefined)}>
                {t("pg-console.retry")}
              </button>
            </section>
          ) : graphError !== undefined ? (
            <div className="pgc-graph-failure" role="alert" data-pgc-schema-graph-error="">
              <p className="pgc-diagnostic">{t("pg-console.graphError", { message: graphError })}</p>
              <button
                type="button"
                className="pgc-button"
                data-pgc-action="graph-retry"
                onClick={() => setGraphEpoch(value => value + 1)}
              >
                {t("pg-console.retry")}
              </button>
            </div>
          ) : graphLoading || tree === undefined || fk === undefined ? (
            <p className="pgc-probing" role="status">
              {t("pg-console.graphLoading")}
            </p>
          ) : GraphView === undefined ? null : (
            <GraphView tree={tree} fk={fk} scope={scope} t={t} onOpenTable={onOpenTable ?? (() => undefined)} />
          )}
        </section>
      ) : (
        <div className="pgc-schema-body">
        <aside className="pgc-schema-tree" data-pgc-schema-tree>
          {outline.map(section => (
            <OutlineSectionView
              key={section.id}
              section={section}
              t={t}
              openSections={openSections}
              toggleSection={toggleSection}
              openRows={openRows}
              toggleRow={toggleRow}
              selected={selected}
              onOpenDdl={openDdl}
            />
          ))}
          {extensionOutline.map(section => (
            <OutlineSectionView
              key={section.id}
              section={section}
              t={t}
              openSections={openSections}
              toggleSection={toggleSection}
              openRows={openRows}
              toggleRow={toggleRow}
              selected={selected}
              onOpenDdl={openDdl}
            />
          ))}
          {extensionsError === undefined ? null : (
            <p className="pgc-diagnostic" data-pgc-extensions-gate>
              {t("pg-console.schemaExtensionsGate", { message: extensionsError })}
            </p>
          )}
          {extensions !== undefined && extensions.extensions.length === 0 ? (
            <p className="pgc-schema-empty">{t("pg-console.schemaExtensionsEmpty")}</p>
          ) : null}
        </aside>

        <section className="pgc-ddl" data-pgc-ddl-panel>
          <header className="pgc-ddl-head">
            <h3 className="pgc-ddl-title">{t("pg-console.schemaDdlTitle")}</h3>
            {selected === undefined ? null : (
              <span className="pgc-ddl-object" data-pgc-ddl-object="">
                {selected.kind} {selected.schema}.{selected.name}
                {selected.table === undefined ? "" : ` (${selected.table})`}
              </span>
            )}
            {ddl === undefined ? null : (
              <span className="pgc-badge" data-pgc-ddl-source={ddl.source}>
                {t(ddl.source === "catalog-function" ? "pg-console.schemaDdlSourceCatalog" : "pg-console.schemaDdlSourceReconstructed")}
              </span>
            )}
          </header>
          {selected === undefined ? (
            <p className="pgc-panel-body">{t("pg-console.schemaDdlEmpty")}</p>
          ) : ddlLoading ? (
            <p className="pgc-probing" role="status">
              {t("pg-console.schemaDdlLoading")}
            </p>
          ) : ddlFailure !== undefined ? (
            <div className="pgc-ddl-failure" role="alert" data-pgc-ddl-error={ddlFailure.kind === "pg" ? ddlFailure.sqlState : ddlFailure.code}>
              <p className="pgc-diagnostic">{failureText(ddlFailure, t)}</p>
              {ddlFailure.kind === "gateway" && (ddlFailure.candidates?.length ?? 0) > 0 ? (
                <div className="pgc-ddl-candidates" data-pgc-ddl-candidates="">
                  <p>{t("pg-console.schemaCandidates")}</p>
                  <ul>
                    {ddlFailure.candidates?.map((candidate, index) => (
                      <li key={`${candidate.oid ?? candidate.relid ?? String(index)}`}>
                        <button type="button" className="pgc-button" data-pgc-candidate={index} onClick={() => pickCandidate(candidate)}>
                          {candidate.table ?? candidate.args ?? candidate.oid ?? candidate.relid ?? String(index)}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : ddl === undefined ? null : (
            <pre className="pgc-ddl-text" data-pgc-ddl="">
              {ddl.ddl}
            </pre>
          )}
        </section>
        </div>
      )}
    </section>
  );
}
