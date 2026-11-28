/**
 * The "PG Console" conversation view.
 *
 * The frame is the same one the skeleton slice shipped, with one addition: once
 * the gateway answers, the body is the connection registry. The gateway probe
 * stays the contract with the host half, and its three outcomes are still all
 * first-class:
 *
 * - `ready` — the host half answered; the registry overview loads from it.
 * - `unavailable` — no gateway. The panel names the endpoint and the failure and
 *   offers a retry, instead of an empty console that looks broken.
 * - `probing` — the probe is in flight.
 *
 * The probe and the API face are injected so tests and the standalone preview
 * can drive each state without a host process.
 */
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";

import { HEALTH_PATH, VIEW_ID, type GatewayState, type GatewayUnavailable } from "../shared.ts";
import { createPgConsoleApi, type PgConsoleApi } from "./api.ts";
import { bindCopy, type Translate } from "./copy.ts";
import type { DataFocus, DataProps } from "./data/Data.tsx";
import type { EditorProps } from "./editor/Editor.tsx";
import { probeGateway, type ProbeResult } from "./gateway.ts";
import { Overview } from "./overview/Overview.tsx";
import type { PerfProps } from "./perf/Perf.tsx";
import type { GraphProps } from "./schema/Graph.tsx";
import { parseTableFocus, tableFocus } from "./schema/focus.ts";
import { Schema } from "./schema/Schema.tsx";
import type { ReplProps } from "./repl/Repl.tsx";

/** The panels the console frame carries so far. */
type Panel = "overview" | "schema" | "data" | "repl" | "editor" | "perf";

/** The tab bar order; each panel is reachable by its own button. */
const PANELS: readonly Panel[] = ["overview", "schema", "data", "repl", "editor", "perf"];

/** The label each tab reads from the dictionary. */
const PANEL_COPY = {
  overview: "pg-console.viewOverview",
  schema: "pg-console.viewSchema",
  data: "pg-console.tabData",
  repl: "pg-console.tabRepl",
  editor: "pg-console.tabEditor",
  perf: "pg-console.viewPerf",
} as const satisfies Record<Panel, string>;

/** The request the host carries when `openView` targets this tab. */
export interface ViewRequestLike {
  readonly view: string;
  readonly focus: string;
}

/**
 * The slice of the workbench service this view consumes.
 *
 * Deliberately narrow and optional: the focus queue is how a sibling plugin
 * hands this tab a target, and a host without the workbench core (or a preview
 * page) simply never delivers one.
 */
export interface ViewFocusFace {
  take(view: string): string | undefined;
  subscribe(listener: () => void): () => void;
}

export interface WorkbenchFace {
  readonly viewFocus?: ViewFocusFace;
}

/** Props the conversation view slot passes to the component. */
export interface PgConsoleViewProps {
  /** The bound DSH session; used for the workspace/session binding. */
  readonly sessionId?: string;
  /** A focus delivered through the host's `openView(id, focus)` path. */
  readonly viewRequest?: ViewRequestLike | null;
  /** Acknowledge the host's request once it was consumed. */
  readonly completeViewRequest?: () => void;
}

/** What the view needs from its owner. */
export interface PgConsoleViewOptions {
  /** Active locale id, read per render so a switch is picked up. */
  getLocale: () => string;
  /** Probe override; defaults to the real HTTP probe. */
  probe?: () => Promise<ProbeResult>;
  /** API override; defaults to the real same-origin fetch face. */
  api?: PgConsoleApi;
  /**
   * Fetch the REPL panel.
   *
   * Injected rather than imported: the panel lives in a lazy chunk, and the
   * boot bundle must not carry it. The standalone preview passes its own
   * loader so the same component can be looked at without a host.
   */
  loadRepl?: () => Promise<{ readonly Repl: ComponentType<ReplProps> }>;
  /**
   * Fetch the query editor panel.
   *
   * Same rule as the REPL, and the more load-bearing one: CodeMirror and the
   * SQL language are the largest dependencies in the package, and they must
   * not be on the boot path whether or not the editor is ever opened.
   */
  loadEditor?: () => Promise<{ readonly Editor: ComponentType<EditorProps> }>;
  /**
   * Fetch the performance panel.
   *
   * Same lazy rule; the treemap and the statistics table are only fetched when
   * the reader opens the panel.
   */
  loadPerf?: () => Promise<{ readonly Perf: ComponentType<PerfProps> }>;
  /**
   * Fetch the data grid panel.
   * Same rule as the REPL and the editor: the grid and its viewers are only
   * needed after a click, so they ride their own chunk.
   */
  loadData?: () => Promise<{ readonly Data: ComponentType<DataProps> }>;
  /**
   * Fetch the schema graph chunk.
   *
   * The graph carries webcola; the text tree on the boot path does not. The
   * panel asks for this loader on the first switch to the graph mode.
   */
  loadSchema?: () => Promise<{ readonly Graph: ComponentType<GraphProps> }>;
  /**
   * The workbench service, when the host exposes it.
   *
   * Used only for the focus queue: a sibling plugin that wants this tab to open
   * a table leaves `table:<schema>.<name>` there. Absent on hosts without the
   * workbench core, which costs nothing but that path.
   */
  workbench?: WorkbenchFace;
}

/**
 * The sentence under the degraded-state title.
 *
 * The diagnostic itself (an HTTP status, a fetch message) is interpolated as
 * evidence and never translated; only the frame around it is copy.
 * @param state - the failed probe.
 * @param t - the active translator.
 * @returns the diagnostic line.
 */
export function unavailableDetail(state: GatewayUnavailable, t: Translate): string {
  switch (state.reason) {
    case "http":
      return t("pg-console.unavailableHttp", { status: state.detail });
    case "network":
      return t("pg-console.unavailableNetwork", { detail: state.detail });
    case "shape":
      return `${t("pg-console.unavailableShape")} (${state.detail})`;
  }
}

export interface GatewayUnavailablePanelProps {
  state: GatewayUnavailable;
  t: Translate;
  onRetry: () => void;
}

/**
 * The degraded state, exported so the preview page renders the same element
 * the tab does rather than a look-alike.
 */
export function GatewayUnavailablePanel({ state, t, onRetry }: GatewayUnavailablePanelProps) {
  return (
    <section className="pgc-panel pgc-unavailable" data-pgc-panel="gateway-unavailable" data-pgc-reason={state.reason}>
      <span className="pgc-kicker">{t("pg-console.unavailable")}</span>
      <h2 className="pgc-panel-title">{t("pg-console.unavailableTitle")}</h2>
      <p className="pgc-panel-body">{t("pg-console.unavailableBody", { endpoint: HEALTH_PATH })}</p>
      <p className="pgc-diagnostic">{unavailableDetail(state, t)}</p>
      <button type="button" className="pgc-button" data-pgc-action="retry" onClick={onRetry}>
        {t("pg-console.retry")}
      </button>
    </section>
  );
}

/**
 * Build the conversation view component.
 * @param options - locale reader, probe and API.
 * @returns the React component the slot mounts.
 */
export function createPgConsoleView(options: PgConsoleViewOptions) {
  const probe = options.probe ?? ((): Promise<ProbeResult> => probeGateway());
  const api = options.api ?? createPgConsoleApi();

  return function PgConsoleView(props: PgConsoleViewProps) {
    const t = bindCopy(options.getLocale());
    const [state, setState] = useState<GatewayState>({ status: "probing" });
    const [attempt, setAttempt] = useState(0);
    const [panel, setPanel] = useState<Panel>("overview");
    const [repl, setRepl] = useState<{ readonly Component: ComponentType<ReplProps> } | { readonly error: string } | undefined>(undefined);
    const [editor, setEditor] = useState<
      { readonly Component: ComponentType<EditorProps> } | { readonly error: string } | undefined
    >(undefined);
    const [perf, setPerf] = useState<{ readonly Component: ComponentType<PerfProps> } | { readonly error: string } | undefined>(undefined);
    const [dataPanel, setDataPanel] = useState<
      { readonly Component: ComponentType<DataProps> } | { readonly error: string } | undefined
    >(undefined);
    const [dataFocus, setDataFocus] = useState<DataFocus>();
    /** The last host request this view acted on; a rerender is not a new request. */
    const handledRequest = useRef<string | undefined>(undefined);

    /**
     * Deliver a focus string to the tab that owns it.
     *
     * `table:<schema>.<name>` is the only spelling this view consumes today
     * (ticket 05 Q5). The graph click, the host's view request and the
     * workbench queue all land here, so the panel switch and the nonce that
     * makes the selection idempotent exist once.
     */
    const deliverFocus = useCallback((focus: string): boolean => {
      const table = parseTableFocus(focus);
      if (table === undefined) return false;
      setPanel("data");
      setDataFocus(current => ({ schema: table.schema, name: table.name, nonce: (current?.nonce ?? 0) + 1 }));
      return true;
    }, []);

    // The host hands a request straight to the view it opened; acknowledge it
    // once consumed, otherwise the host keeps replaying it.
    useEffect(() => {
      const request = props.viewRequest;
      if (request === null || request === undefined || request.view !== VIEW_ID) return;
      const key = `${request.view}:${request.focus}`;
      if (handledRequest.current === key) return;
      handledRequest.current = key;
      deliverFocus(request.focus);
      props.completeViewRequest?.();
    }, [props.viewRequest, props.completeViewRequest, deliverFocus]);

    // A caller outside the host's View More menu cannot hand its focus to this
    // view, so it leaves one in the workbench queue. Take whatever is waiting
    // and keep listening while the tab is on screen.
    useEffect(() => {
      const queue = options.workbench?.viewFocus;
      if (queue === undefined) return undefined;
      const consume = (): void => {
        const focus = queue.take(VIEW_ID);
        if (focus !== undefined) deliverFocus(focus);
      };
      consume();
      return queue.subscribe(consume);
    }, [deliverFocus]);

    // The REPL chunk is fetched on the first click that needs it, and the
    // failure is kept on screen with a retry rather than swallowed: a chunk
    // that 404s must not turn the panel into a blank one.
    useEffect(() => {
      if (panel !== "repl" || repl !== undefined || options.loadRepl === undefined) return;
      let live = true;
      options
        .loadRepl()
        .then(module => {
          if (live) setRepl({ Component: module.Repl });
        })
        .catch((error: unknown) => {
          if (live) setRepl({ error: error instanceof Error ? error.message : String(error) });
        });
      return () => {
        live = false;
      };
    }, [panel, repl]);

    useEffect(() => {
      if (panel !== "data" || dataPanel !== undefined || options.loadData === undefined) return;
      let live = true;
      options
        .loadData()
        .then(module => {
          if (live) setDataPanel({ Component: module.Data });
        })
        .catch((error: unknown) => {
          if (live) setDataPanel({ error: error instanceof Error ? error.message : String(error) });
        });
      return () => {
        live = false;
      };
    }, [panel, dataPanel, options]);

    useEffect(() => {
      if (panel !== "editor" || editor !== undefined || options.loadEditor === undefined) return;
      let live = true;
      options
        .loadEditor()
        .then(module => {
          if (live) setEditor({ Component: module.Editor });
        })
        .catch((error: unknown) => {
          if (live) setEditor({ error: error instanceof Error ? error.message : String(error) });
        });
      return () => {
        live = false;
      };
    }, [panel, editor, options]);

    useEffect(() => {
      if (panel !== "perf" || perf !== undefined || options.loadPerf === undefined) return;
      let live = true;
      options
        .loadPerf()
        .then(module => {
          if (live) setPerf({ Component: module.Perf });
        })
        .catch((error: unknown) => {
          if (live) setPerf({ error: error instanceof Error ? error.message : String(error) });
        });
      return () => {
        live = false;
      };
    }, [panel, perf, options]);

    useEffect(() => {
      let live = true;
      setState({ status: "probing" });
      void probe().then(result => {
        // A retry can land after the tab is gone; the late answer must not write.
        if (live) setState(result);
      });
      return () => {
        live = false;
      };
    }, [attempt]);

    const retry = useCallback(() => setAttempt(count => count + 1), []);
    const sessionId = props.sessionId;
    // Capitalized bindings: JSX treats a lowercase member expression as an
    // intrinsic element, which would render nothing at all.
    const ReplPanel = repl !== undefined && !("error" in repl) ? repl.Component : undefined;
    const EditorPanel = editor !== undefined && !("error" in editor) ? editor.Component : undefined;
    const PerfPanel = perf !== undefined && !("error" in perf) ? perf.Component : undefined;
    const DataPanel = dataPanel !== undefined && !("error" in dataPanel) ? dataPanel.Component : undefined;

    return (
      <div className="pgc-root" data-pgc-root="" data-pgc-state={state.status}>
        <header className="pgc-header">
          <div className="pgc-heading">
            <h1 className="pgc-title">{t("pg-console.title")}</h1>
            <p className="pgc-subtitle">{t("pg-console.subtitle")}</p>
          </div>
          <span className="pgc-badge" data-pgc-badge={state.status}>
            {state.status === "ready"
              ? t("pg-console.ready")
              : state.status === "unavailable"
                ? t("pg-console.unavailable")
                : t("pg-console.probing")}
          </span>
        </header>
        {state.status === "ready" ? (
          <nav className="pgc-view-tabs" role="tablist" aria-label={t("pg-console.title")}>
            {PANELS.map(id => (
              <button
                key={id}
                type="button"
                role="tab"
                className="pgc-view-tab"
                aria-selected={panel === id}
                data-pgc-view-tab={id}
                data-pgc-tab={id}
                onClick={() => setPanel(id)}
              >
                {t(PANEL_COPY[id])}
              </button>
            ))}
          </nav>
        ) : null}
        <div className="pgc-body">
          {state.status === "probing" ? (
            <p className="pgc-probing" role="status">
              {t("pg-console.probing")}
            </p>
          ) : null}
          {state.status === "unavailable" ? <GatewayUnavailablePanel state={state} t={t} onRetry={retry} /> : null}
          {state.status === "ready" && panel === "overview" ? <Overview api={api} sessionId={sessionId} t={t} /> : null}
          {state.status === "ready" && panel === "schema" ? (
            <Schema
              api={api}
              sessionId={sessionId}
              t={t}
              {...(options.loadSchema === undefined ? {} : { loadGraph: options.loadSchema })}
              onOpenTable={(schema, name) => {
                deliverFocus(tableFocus(schema, name));
              }}
            />
          ) : null}
          {state.status === "ready" && panel === "data" ? (
            dataPanel === undefined ? (
              <p className="pgc-probing" role="status" data-pgc-chunk="loading-data">
                {t("pg-console.dataChunkLoading")}
              </p>
            ) : "error" in dataPanel ? (
              <section className="pgc-panel pgc-unavailable" data-pgc-chunk="failed-data" role="alert">
                <span className="pgc-kicker">{t("pg-console.dataChunkFailed")}</span>
                <p className="pgc-diagnostic">{dataPanel.error}</p>
                <button type="button" className="pgc-button" data-pgc-action="reload-data" onClick={() => setDataPanel(undefined)}>
                  {t("pg-console.retry")}
                </button>
              </section>
            ) : DataPanel === undefined ? null : (
              <DataPanel api={api} sessionId={sessionId} t={t} {...(dataFocus === undefined ? {} : { focus: dataFocus })} />
            )
          ) : null}
          {state.status === "ready" && panel === "repl" ? (
            repl === undefined ? (
              <p className="pgc-probing" role="status" data-pgc-chunk="loading">
                {t("pg-console.replLoading")}
              </p>
            ) : "error" in repl ? (
              <section className="pgc-panel pgc-unavailable" data-pgc-chunk="failed" role="alert">
                <span className="pgc-kicker">{t("pg-console.replChunkFailed")}</span>
                <p className="pgc-diagnostic">{repl.error}</p>
                <button type="button" className="pgc-button" data-pgc-action="reload-repl" onClick={() => setRepl(undefined)}>
                  {t("pg-console.retry")}
                </button>
              </section>
            ) : ReplPanel === undefined ? null : (
              <ReplPanel api={api} sessionId={sessionId} t={t} />
            )
          ) : null}
          {state.status === "ready" && panel === "editor" ? (
            editor === undefined ? (
              <p className="pgc-probing" role="status" data-pgc-chunk="loading-editor">
                {t("pg-console.editorLoading")}
              </p>
            ) : "error" in editor ? (
              <section className="pgc-panel pgc-unavailable" data-pgc-chunk="failed-editor" role="alert">
                <span className="pgc-kicker">{t("pg-console.editorChunkFailed")}</span>
                <p className="pgc-diagnostic">{editor.error}</p>
                <button type="button" className="pgc-button" data-pgc-action="reload-editor" onClick={() => setEditor(undefined)}>
                  {t("pg-console.retry")}
                </button>
              </section>
            ) : EditorPanel === undefined ? null : (
              <EditorPanel api={api} sessionId={sessionId} t={t} />
            )
          ) : null}
          {state.status === "ready" && panel === "perf" ? (
            perf === undefined ? (
              <p className="pgc-probing" role="status" data-pgc-chunk="loading-perf">
                {t("pg-console.perfLoading")}
              </p>
            ) : "error" in perf ? (
              <section className="pgc-panel pgc-unavailable" data-pgc-chunk="failed-perf" role="alert">
                <span className="pgc-kicker">{t("pg-console.perfChunkFailed")}</span>
                <p className="pgc-diagnostic">{perf.error}</p>
                <button type="button" className="pgc-button" data-pgc-action="reload-perf" onClick={() => setPerf(undefined)}>
                  {t("pg-console.retry")}
                </button>
              </section>
            ) : PerfPanel === undefined ? null : (
              <PerfPanel api={api} sessionId={sessionId} t={t} />
            )
          ) : null}
        </div>
      </div>
    );
  };
}
