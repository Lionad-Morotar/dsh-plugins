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
import { useCallback, useEffect, useState } from "react";

import { HEALTH_PATH, type GatewayState, type GatewayUnavailable } from "../shared.ts";
import { createPgConsoleApi, type PgConsoleApi } from "./api.ts";
import { bindCopy, type Translate } from "./copy.ts";
import { probeGateway, type ProbeResult } from "./gateway.ts";
import { Overview } from "./overview/Overview.tsx";
import { Schema } from "./schema/Schema.tsx";

/** The two panels the console frame carries so far. */
type Panel = "overview" | "schema";

/** Props the conversation view slot passes to the component. */
export interface PgConsoleViewProps {
  /** The bound DSH session; used for the workspace/session binding. */
  readonly sessionId?: string;
}

/** What the view needs from its owner. */
export interface PgConsoleViewOptions {
  /** Active locale id, read per render so a switch is picked up. */
  getLocale: () => string;
  /** Probe override; defaults to the real HTTP probe. */
  probe?: () => Promise<ProbeResult>;
  /** API override; defaults to the real same-origin fetch face. */
  api?: PgConsoleApi;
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
            {(["overview", "schema"] as const).map(id => (
              <button
                key={id}
                type="button"
                role="tab"
                className="pgc-view-tab"
                aria-selected={panel === id}
                data-pgc-view-tab={id}
                onClick={() => setPanel(id)}
              >
                {id === "overview" ? t("pg-console.viewOverview") : t("pg-console.viewSchema")}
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
          {state.status === "ready" && panel === "schema" ? <Schema api={api} sessionId={sessionId} t={t} /> : null}
        </div>
      </div>
    );
  };
}
