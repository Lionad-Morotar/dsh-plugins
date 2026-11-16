/**
 * The layout settings page.
 *
 * Two switches, one story: how the right panel takes its space. The first one
 * floats it over the conversation, which is the default and the only mode where
 * the transcript never moves; the second is the desktop window growth that used
 * to be the answer to the same problem, kept because it is still the right
 * answer when a reader wants the panel beside the text rather than above it.
 * Because the growth has nothing to buy once the panel takes no column, that row
 * is disabled while the floating one is on — a hint says so instead of leaving a
 * switch that would look broken.
 *
 * Both preferences are read once at mount, and both writes go straight to their
 * documents: the runtime re-reads them on the next open, so a click lands without
 * a reload. This page is the only writer, so there is no second source to
 * reconcile against, and re-reading storage on every render would let an
 * external write fight a click before its save settles.
 *
 * Copy is never inline. The dictionary is the only source of strings, so a
 * missing translation surfaces as its key instead of a stray Chinese sentence in
 * an English dialog.
 */
import { useState, type ReactElement } from "react";

import type { FloatDismissPreference } from "./float-dismiss.ts";
import type { PanelGrowPreference } from "./panel-grow.ts";
import type { SidebarFloatPreference } from "./sidebar-float.ts";

/** What one section mount closes over. */
export interface LayoutPageProps {
  /** The persisted floating preference, re-read by whoever mounts the page. */
  readonly float: () => SidebarFloatPreference;
  /** Persist the next floating preference; the runtime re-reads it on the next open. */
  readonly saveFloat: (next: SidebarFloatPreference) => void;
  /** The persisted outside-click preference shared with the terminal card. */
  readonly dismiss: () => FloatDismissPreference;
  /** Persist the next outside-click preference. */
  readonly saveDismiss: (next: FloatDismissPreference) => void;
  /** The persisted window-growth preference. */
  readonly grow: () => PanelGrowPreference;
  /** Persist the next window-growth preference. */
  readonly saveGrow: (next: PanelGrowPreference) => void;
  /** The `better` namespace's translator. */
  readonly translate: (key: string) => string;
}

/** The five strings the page renders, already resolved for the active locale. */
export interface LayoutPageCopy {
  readonly heading: string;
  readonly floatRow: string;
  readonly floatHint: string;
  readonly dismissRow: string;
  readonly dismissHint: string;
  readonly growRow: string;
  readonly growHint: string;
}

/**
 * Resolve the page's copy.
 *
 * Kept as its own function so the key spellings live in one place: the nav label
 * is resolved by the registration and would otherwise be free to drift from the
 * heading it sits above.
 * @param translate - the namespace-bound translator.
 * @returns the resolved copy.
 */
export function layoutCopy(translate: (key: string) => string): LayoutPageCopy {
  return {
    heading: translate("layout.heading"),
    floatRow: translate("layout.float"),
    floatHint: translate("layout.floatHint"),
    dismissRow: translate("layout.dismiss"),
    dismissHint: translate("layout.dismissHint"),
    growRow: translate("layout.expandWindow"),
    growHint: translate("layout.expandWindowHint"),
  };
}

/**
 * The settings page the layout section renders.
 * @param props - preference access, their writers, and the translator.
 * @returns the section the host mounts.
 */
export function LayoutSettingsPage(props: LayoutPageProps): ReactElement {
  const copy = layoutCopy(props.translate);
  // Lazy so each document is read once, for the state its switch starts on; the
  // setters own every value after that.
  const [float, setFloat] = useState(() => props.float().float);
  const [dismiss, setDismiss] = useState(() => props.dismiss().dismissOnOutsideClick);
  const [expand, setExpand] = useState(() => props.grow().expandWindow);

  return (
    <section className="dsh-better-layout-page" data-testid="layout-section">
      <h2 className="dsh-better-layout-heading">{copy.heading}</h2>
      <label className="dsh-better-layout-row">
        <span className="dsh-better-layout-title">{copy.floatRow}</span>
        <input
          type="checkbox"
          className="dsh-better-layout-switch"
          data-testid="sidebar-float-switch"
          checked={float}
          onChange={(event) => {
            const next = event.target.checked;
            // The state first, so a save that throws into a host without storage
            // still leaves the switch agreeing with what the user just did.
            setFloat(next);
            props.saveFloat({ float: next });
          }}
        />
      </label>
      <p className="dsh-better-layout-hint" data-testid="sidebar-float-hint">
        {copy.floatHint}
      </p>
      <label className="dsh-better-layout-row" data-disabled={float ? undefined : true}>
        <span className="dsh-better-layout-title">{copy.dismissRow}</span>
        <input
          type="checkbox"
          className="dsh-better-layout-switch"
          data-testid="float-dismiss-switch"
          // Only meaningful while a surface floats: a docked panel is part of
          // the frame, and a click in the conversation must not close it.
          disabled={!float}
          checked={dismiss}
          onChange={(event) => {
            const next = event.target.checked;
            setDismiss(next);
            props.saveDismiss({ dismissOnOutsideClick: next });
          }}
        />
      </label>
      <p className="dsh-better-layout-hint" data-testid="float-dismiss-hint">
        {copy.dismissHint}
      </p>
      <label className="dsh-better-layout-row" data-disabled={float ? undefined : true}>
        <span className="dsh-better-layout-title">{copy.growRow}</span>
        <input
          type="checkbox"
          className="dsh-better-layout-switch"
          data-testid="panel-grow-switch"
          // The window has nothing to buy while the panel takes no column.
          disabled={float}
          checked={expand}
          onChange={(event) => {
            const next = event.target.checked;
            setExpand(next);
            props.saveGrow({ expandWindow: next });
          }}
        />
      </label>
      <p className="dsh-better-layout-hint" data-testid="panel-grow-hint">
        {copy.growHint}
      </p>
    </section>
  );
}

/**
 * The page's sheet.
 *
 * Tag-scoped and written against theme tokens like the rest of this package, so
 * the rows follow the host's light and dark palettes. It belongs to the page
 * rather than to a shared sheet: the settings dialog already owns its surface,
 * and a section that painted its own background would fight it.
 */
const PAGE_CSS = `
[data-testid="layout-section"] {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-better-layout-heading {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.dsh-better-layout-row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 12px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
}
.dsh-better-layout-row[data-disabled] {
  color: var(--dsw-alias-label-tertiary);
  cursor: default;
}
.dsh-better-layout-switch {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
.dsh-better-layout-switch:disabled {
  cursor: default;
}
.dsh-better-layout-hint {
  margin: 0;
  padding-top: 8px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-layout-row[data-disabled] + .dsh-better-layout-hint {
  opacity: 0.7;
}
`;

/** Tag id, so a reload that re-applies the plugin does not stack a second copy. */
const STYLE_TAG = "dsh-better/layout.css";

/**
 * Insert the page's sheet once per document.
 * @param doc - document to style.
 * @returns a disposer removing what this call inserted.
 */
export function insertLayoutPageStyles(doc: Document): () => void {
  const selector = `style[data-plugin-css=${JSON.stringify(STYLE_TAG)}]`;
  if (doc.querySelector(selector) !== null) return () => undefined;
  const tag = doc.createElement("style");
  tag.dataset.plugin = "dsh-better";
  tag.dataset.pluginCss = STYLE_TAG;
  tag.textContent = PAGE_CSS;
  doc.head.append(tag);
  return () => {
    tag.remove();
  };
}
