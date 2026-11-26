/**
 * The standalone preview page.
 *
 * The tab normally only exists inside a DSH profile, which costs a plugin
 * install and a host restart to look at. This page renders the same elements
 * the tab does — the connection registry over an in-memory API — with nothing
 * else running, and carries a theme switch so both palettes can be captured in
 * one session.
 *
 * It is a build-only entry: `preview.mjs` bundles it, `build.mjs` never does, and
 * it does not reach `lib/`.
 */
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import { bindCopy } from "./copy.ts";
import { createDemoApi } from "./fixtures.ts";
import { Overview } from "./overview/Overview.tsx";
import { ensureStyles } from "./styles.ts";

const t = bindCopy("zh");
const api = createDemoApi();

/** The page opens in light mode; `?theme=dark` opens it on the dark palette so a
 * headless capture can take both without clicking. */
function initialDark(): boolean {
  return new URLSearchParams(window.location.search).get("theme") === "dark";
}

function Preview() {
  const [dark, setDark] = useState(initialDark);

  useEffect(() => {
    ensureStyles();
  }, []);

  useEffect(() => {
    document.body.toggleAttribute("data-ds-dark-theme", dark);
  }, [dark]);

  return (
    <div className="pgc-root" data-pgc-root="" data-pgc-state="ready">
      <header className="pgc-header">
        <div className="pgc-heading">
          <h1 className="pgc-title">{t("pg-console.title")}</h1>
          <p className="pgc-subtitle">{t("pg-console.subtitle")}</p>
        </div>
        <button
          type="button"
          className="pgc-button pgc-theme-toggle"
          data-preview-action="theme"
          onClick={() => setDark(value => !value)}
        >
          {dark ? "亮色" : "暗色"}
        </button>
      </header>
      <div className="pgc-body">
        <Overview api={api} sessionId="preview-session" t={t} />
      </div>
    </div>
  );
}

const mount = document.getElementById("root");
if (mount !== null) createRoot(mount).render(<Preview />);
