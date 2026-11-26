/**
 * The standalone preview page.
 *
 * The tab normally only exists inside a DSH profile, which costs a plugin
 * install and a host restart to look at. This page renders the same elements
 * the tab does — the degraded gateway panel and the row renderer — with nothing
 * else running, and carries a theme switch so both palettes can be captured in
 * one session.
 *
 * It is a build-only entry: `preview.mjs` bundles it, `build.mjs` never does, and
 * it does not reach `lib/`.
 */
import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

import { bindCopy } from "./copy.ts";
import { demoResult } from "./fixtures.ts";
import { Inspector } from "./inspector/render.tsx";
import { ensureStyles } from "./styles.ts";
import { GatewayUnavailablePanel } from "./view.tsx";

const t = bindCopy("zh");

/** The page opens in light mode; `?theme=dark` opens it on the dark palette so a
 * headless capture can take both without clicking. */
function initialDark(): boolean {
  return new URLSearchParams(window.location.search).get("theme") === "dark";
}

function Preview() {
  const [dark, setDark] = useState(initialDark);
  const root = useMemo(() => demoResult(), []);

  useEffect(() => {
    ensureStyles();
  }, []);

  useEffect(() => {
    document.body.toggleAttribute("data-ds-dark-theme", dark);
  }, [dark]);

  return (
    <div className="pgc-root" data-pgc-root="" data-pgc-state="unavailable">
      <header className="pgc-header">
        <div className="pgc-heading">
          <h1 className="pgc-title">{t("pg-console.title")}</h1>
          <p className="pgc-subtitle">{t("pg-console.subtitle")}</p>
        </div>
        <button type="button" className="pgc-button pgc-theme-toggle" data-preview-action="theme" onClick={() => setDark(value => !value)}>
          {dark ? "亮色" : "暗色"}
        </button>
      </header>
      <div className="pgc-body">
        <GatewayUnavailablePanel
          state={{ status: "unavailable", reason: "http", detail: "404" }}
          t={t}
          onRetry={() => undefined}
        />
        <section className="pgc-demo" aria-labelledby="pgc-demo-title">
          <h2 className="pgc-demo-title" id="pgc-demo-title">
            {t("pg-console.demoTitle")}
          </h2>
          <p className="pgc-demo-hint">{t("pg-console.demoHint")}</p>
          <Inspector root={root} initialExpandDepth={2} t={t} />
        </section>
      </div>
    </div>
  );
}

const mount = document.getElementById("root");
if (mount !== null) createRoot(mount).render(<Preview />);
