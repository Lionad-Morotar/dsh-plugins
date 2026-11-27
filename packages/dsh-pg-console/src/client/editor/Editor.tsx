/**
 * The query editor: CodeMirror with schema-aware completion, a parameter
 * panel, and the same execution engine the REPL uses.
 *
 * Three decisions shape this panel:
 *
 * - **The completion data is the gateway's answer, unreshaped.** A `GET schema`
 *   completion response is handed to `schemaExtension` as-is; the language
 *   extension only selects a default schema. When the catalog fingerprint
 *   changes, a `Compartment` swaps the extension so open completion state is
 *   not rebuilt on every render.
 * - **Parameters are scanned, not guessed.** `extractParameters` walks the SQL
 *   lexically; the inputs it produces are sent positionally, and the server
 *   infers their types (the extended protocol always parameterises).
 * - **Results are the shared result card.** The editor does not grow its own
 *   renderer: `ResultPanel` and `ErrorPanel` are the same components the REPL
 *   draws, so a value looks identical whichever panel produced it.
 */
import { autocompletion, completionKeymap } from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { Compartment, EditorState } from "@codemirror/state";
import { EditorView, keymap, lineNumbers, placeholder } from "@codemirror/view";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { BindingResolveResponse, ExecuteRequest, SchemaCompletionWire } from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { Translate } from "../copy.ts";
import { History, type HistoryFocus } from "../history/History.tsx";
import { ErrorPanel, ResultPanel, type Outcome } from "../results.tsx";
import { uiStateOf } from "../sqlstate.ts";
import { executionIdOf, positionInfo } from "../repl/model.ts";
import { schemaExtension } from "./language.ts";
import { completionAnswerOf, extractParameters, parameterValuesOf, shouldReconfigure } from "./model.ts";

/** What the panel knows about the session's binding. */
type BindingState =
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly entryId: string | null; readonly source: BindingResolveResponse["source"] }
  | { readonly status: "none" };

/** The completion picture currently configured, keyed by catalog fingerprint. */
interface Completion {
  readonly version: string;
  readonly data: SchemaCompletionWire;
}

/** Props the view hands the editor panel. */
export interface EditorProps {
  readonly api: PgConsoleApi;
  readonly sessionId?: string;
  readonly t: Translate;
  /** A history entry to locate; see {@link HistoryFocus}. */
  readonly historyFocus?: HistoryFocus | undefined;
}

/** The key that runs the statement, matching the terminal habits of the host. */
const RUN_KEY = "Mod-Enter";

/**
 * The editor panel.
 * @param props - api, bound session and translator.
 * @returns the panel.
 */
export function Editor({ api, sessionId, t, historyFocus }: EditorProps) {
  const [binding, setBinding] = useState<BindingState>({ status: "loading" });
  const [completion, setCompletion] = useState<Completion | undefined>(undefined);
  const [completionError, setCompletionError] = useState<string | undefined>(undefined);
  const [refreshing, setRefreshing] = useState(false);
  const [sql, setSql] = useState("");
  const [values, setValues] = useState<Record<number, string>>({});
  const [running, setRunning] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | undefined>(undefined);
  /** Bumped after every settlement so an open history panel refetches. */
  const [historyRefresh, setHistoryRefresh] = useState(0);

  const host = useRef<HTMLDivElement | null>(null);
  const view = useRef<EditorView | null>(null);
  const language = useRef(new Compartment());
  const runRef = useRef<() => void>(() => undefined);
  // The translator is rebuilt on every parent render, so it must not appear in
  // the view's dependency list: doing so would tear the editor down (and wipe
  // the draft) on the first keystroke.
  const tRef = useRef(t);
  tRef.current = t;

  const entryId = binding.status === "ready" ? binding.entryId : null;
  const parameters = useMemo(() => extractParameters(sql), [sql]);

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

  // One fetch per bound entry: the first answer also sets the fingerprint the
  // refresh button compares against.
  useEffect(() => {
    if (entryId === null) {
      setCompletion(undefined);
      setCompletionError(undefined);
      return;
    }
    let live = true;
    setCompletionError(undefined);
    void api
      .schema({ entryId, domain: "completion", scope: "all" })
      .then(answer => {
        if (!live) return;
        const read = completionAnswerOf(answer);
        if (read.kind === "error") {
          setCompletionError(read.message);
          return;
        }
        if (read.kind === "data") setCompletion({ version: read.version, data: read.data });
      })
      .catch((error: unknown) => {
        if (live) setCompletionError(error instanceof Error ? error.message : String(error));
      });
    return () => {
      live = false;
    };
  }, [api, entryId]);

  // The view outlives renders; every callback it holds reads through refs.
  useEffect(() => {
    const parent = host.current;
    if (parent === null) return undefined;
    const instance = new EditorView({
      parent,
      state: EditorState.create({
        doc: "",
        extensions: [
          lineNumbers(),
          history(),
          autocompletion(),
          keymap.of([
            {
              key: RUN_KEY,
              run: () => {
                runRef.current();
                return true;
              },
            },
            ...completionKeymap,
            ...historyKeymap,
            ...defaultKeymap,
          ]),
          EditorView.lineWrapping,
          placeholder(tRef.current("pg-console.editorPlaceholder")),
          EditorView.updateListener.of(update => {
            if (update.docChanged) setSql(update.state.doc.toString());
          }),
          language.current.of(schemaExtension(undefined)),
        ],
      }),
    });
    view.current = instance;
    return () => {
      instance.destroy();
      view.current = null;
    };
  }, []);

  // The fingerprint is the trigger: same version means the same picture, and a
  // reconfigure would throw away the open completion list for nothing.
  useEffect(() => {
    const instance = view.current;
    if (instance === null || completion === undefined) return;
    instance.dispatch({ effects: language.current.reconfigure(schemaExtension(completion.data)) });
  }, [completion]);

  const refresh = useCallback(() => {
    if (entryId === null || refreshing) return;
    setRefreshing(true);
    setCompletionError(undefined);
    void api
      .schema({
        entryId,
        domain: "completion",
        scope: "all",
        ...(completion === undefined ? {} : { knownVersion: completion.version }),
      })
      .then(answer => {
        const read = completionAnswerOf(answer);
        if (read.kind === "error") {
          setCompletionError(read.message);
          return;
        }
        if (read.kind === "data" && shouldReconfigure(completion?.version, read)) {
          setCompletion({ version: read.version, data: read.data });
        }
      })
      .catch((error: unknown) => {
        setCompletionError(error instanceof Error ? error.message : String(error));
      })
      .finally(() => setRefreshing(false));
  }, [api, completion, entryId, refreshing]);

  const run = useCallback(async () => {
    const instance = view.current;
    if (entryId === null || sessionId === undefined || running || instance === null) return;
    const text = sql.trim();
    if (text === "") return;
    setRunning(true);
    setOutcome(undefined);
    const params = parameterValuesOf(parameters, values);
    const request: ExecuteRequest = {
      entryId,
      sessionId,
      executionId: executionIdOf(),
      sql: text,
      source: "editor",
      ...(params === undefined ? {} : { params }),
    };
    try {
      const answer = await api.execute(request);
      if (answer.ok) {
        setOutcome({ kind: "ok", response: answer });
      } else {
        const position = answer.error.kind === "pg" ? positionInfo(text, answer.error.position) : undefined;
        setOutcome({ kind: "error", state: uiStateOf(answer.error), error: answer.error, ...(position === undefined ? {} : { position }) });
        if (position !== undefined) {
          // The server's position is a 1-based character offset; place the caret
          // where it complained instead of leaving the reader to hunt for it.
          const offset = Math.max(0, Math.min(text.length, position.offset - 1));
          instance.focus();
          instance.dispatch({ selection: { anchor: offset } });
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
      setHistoryRefresh(count => count + 1);
    }
  }, [api, entryId, parameters, running, sessionId, sql, values]);

  /**
   * Replace the editor's document with one history entry's text.
   *
   * The document is the draft; loading never runs it. Going through the view
   * keeps CodeMirror's own state (undo history, caret) consistent with the text
   * the reader now sees.
   */
  const loadFromHistory = useCallback((text: string) => {
    const instance = view.current;
    if (instance === null) return;
    instance.dispatch({ changes: { from: 0, to: instance.state.doc.length, insert: text } });
    instance.focus();
  }, []);

  // The CodeMirror keymap is created once; it reaches the current run through
  // this ref so a stale closure cannot execute the previous binding's text.
  useEffect(() => {
    runRef.current = () => {
      void run();
    };
  }, [run]);

  const canRun = entryId !== null && !running && sql.trim() !== "";

  return (
    <section className="pgc-editor" data-pgc-panel="editor">
      <header className="pgc-editor-head">
        <div className="pgc-heading">
          <h2 className="pgc-panel-title">{t("pg-console.editorTitle")}</h2>
          <p className="pgc-panel-body">{t("pg-console.editorHint")}</p>
        </div>
        <div className="pgc-editor-actions">
          <span className="pgc-binding" data-pgc-binding={entryId ?? "none"}>
            {binding.status === "ready" && entryId !== null ? t("pg-console.editorBinding", { entryId }) : t("pg-console.editorNoBinding")}
          </span>
          <button
            type="button"
            className="pgc-button"
            data-pgc-action="refresh-completion"
            data-pgc-completion-version={completion?.version ?? ""}
            disabled={entryId === null || refreshing}
            onClick={refresh}
          >
            {refreshing ? t("pg-console.editorRefreshing") : t("pg-console.editorRefresh")}
          </button>
          <button type="button" className="pgc-button pgc-editor-run" data-pgc-action="run-editor" disabled={!canRun} onClick={() => void run()}>
            {running ? t("pg-console.editorRunning") : t("pg-console.editorRun")}
          </button>
        </div>
      </header>
      <div className="pgc-editor-input">
        <div ref={host} className="pgc-editor-cm" data-pgc-editor-cm="" />
        {completionError === undefined ? null : (
          <p className="pgc-diagnostic" data-pgc-completion-error="" role="alert">
            {completionError}
          </p>
        )}
      </div>
      {parameters.length === 0 ? null : (
        <div className="pgc-params" data-pgc-params="">
          <span className="pgc-params-title">{t("pg-console.editorParams")}</span>
          <div className="pgc-params-list">
            {parameters.map(parameter => (
              <label key={parameter.ordinal} className="pgc-param" data-pgc-param={parameter.name}>
                <span className="pgc-param-name">{parameter.name}</span>
                <input
                  className="pgc-param-input"
                  type="text"
                  spellCheck={false}
                  value={values[parameter.ordinal] ?? ""}
                  onChange={event => {
                    const next = event.target.value;
                    setValues(current => ({ ...current, [parameter.ordinal]: next }));
                  }}
                />
              </label>
            ))}
          </div>
        </div>
      )}
      <History
        api={api}
        entryId={entryId}
        t={t}
        slot="editor"
        onLoad={loadFromHistory}
        refreshKey={historyRefresh}
        focus={historyFocus}
      />
      {outcome === undefined ? <p className="pgc-empty">{t("pg-console.editorEmpty")}</p> : null}
      {outcome?.kind === "error" ? <ErrorPanel outcome={outcome} t={t} /> : null}
      {outcome?.kind === "ok" ? (
        <div className="pgc-results" data-pgc-results>
          <div className="pgc-result-meta">
            <span data-pgc-duration={String(outcome.response.durationMs)}>{outcome.response.durationMs} ms</span>
          </div>
          {outcome.response.results.length > 1 ? (
            <p className="pgc-multi">{t("pg-console.replMulti", { count: outcome.response.results.length })}</p>
          ) : null}
          {outcome.response.results.map((result, index) => (
            <ResultPanel key={`${String(index)}-${result.command}`} result={result} t={t} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
