/**
 * The "PG Console" conversation view.
 *
 * The first slice renders the frame, not the console: a header that names the
 * surface, an explicit gateway state, and the row renderer proving itself on a
 * sample result. The gateway probe is the contract with the host half, and its
 * three outcomes are all first-class:
 *
 * - `ready` — the host half answered; the following slices put the tabs here.
 * - `unavailable` — no gateway (the honest first frame, since this slice ships
 *   no host routes). The panel names the endpoint and the failure and offers a
 *   retry, instead of an empty console that looks broken.
 * - `probing` — the probe is in flight.
 *
 * The probe is injected so tests and the standalone preview can drive each
 * state without a host process.
 */
import { useCallback, useEffect, useMemo, useState } from "react";

import { HEALTH_PATH, type GatewayState, type GatewayUnavailable } from "../shared.ts";
import { bindCopy, type Translate } from "./copy.ts";
import { demoResult } from "./fixtures.ts";
import { probeGateway, type ProbeResult } from "./gateway.ts";
import { Inspector } from "./inspector/render.tsx";

/** What the view needs from its owner. */
export interface PgConsoleViewOptions {
  /** Active locale id, read per render so a switch is picked up. */
  getLocale: () => string;
  /** Probe override; defaults to the real HTTP probe. */
  probe?: () => Promise<ProbeResult>;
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
 * @param options - locale reader and probe.
 * @returns the React component the slot mounts.
 */
export function createPgConsoleView(options: PgConsoleViewOptions) {
  const probe = options.probe ?? ((): Promise<ProbeResult> => probeGateway());

  return function PgConsoleView() {
    const t = bindCopy(options.getLocale());
    const [state, setState] = useState<GatewayState>({ status: "probing" });
    const [attempt, setAttempt] = useState(0);
    const root = useMemo(() => demoResult(), []);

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
        <div className="pgc-body">
          {state.status === "probing" ? (
            <p className="pgc-probing" role="status">
              {t("pg-console.probing")}
            </p>
          ) : null}
          {state.status === "unavailable" ? (
            <GatewayUnavailablePanel state={state} t={t} onRetry={retry} />
          ) : null}
          {state.status === "ready" ? (
            <section className="pgc-panel" data-pgc-panel="gateway-ready">
              <span className="pgc-kicker">{t("pg-console.ready")}</span>
              <p className="pgc-panel-body">{state.version}</p>
            </section>
          ) : null}
          {state.status === "probing" ? null : (
            <section className="pgc-demo" aria-labelledby="pgc-demo-title">
              <h2 className="pgc-demo-title" id="pgc-demo-title">
                {t("pg-console.demoTitle")}
              </h2>
              <p className="pgc-demo-hint">{t("pg-console.demoHint")}</p>
              <Inspector root={root} initialExpandDepth={2} t={t} />
            </section>
          )}
        </div>
      </div>
    );
  };
}
