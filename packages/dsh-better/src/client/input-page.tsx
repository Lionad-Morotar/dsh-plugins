/**
 * The input settings page.
 *
 * One switch, one story: whether a trigger menu that genuinely opens may move
 * the system input method to a Latin layout. The preference is read once at
 * mount and the write goes straight to its document — the gate re-reads the
 * document on every menu-open, so a click lands on the next `/` without a
 * reload, and re-reading storage on every render would only let an external
 * write fight the click before its save settles.
 *
 * Copy is never inline, for the same reason the layout page gives: the
 * dictionary is the only source of strings, so a missing translation surfaces
 * as its key instead of a stray Chinese sentence in an English dialog.
 */
import { useState, type ReactElement } from "react";

/** What one section mount closes over. */
export interface InputSettingsPageProps {
  /** The persisted switch, read by whoever mounts the page. */
  readonly enabled: boolean;
  /** Persist the next switch value; the gate re-reads it on the next menu-open. */
  readonly saveEnabled: (next: boolean) => void;
  /** The `better` namespace's translator. */
  readonly translate: (key: string) => string;
}

/** The three strings the page renders, already resolved for the active locale. */
export interface InputPageCopy {
  readonly heading: string;
  readonly triggerSwitch: string;
  readonly triggerSwitchHint: string;
}

/**
 * Resolve the page's copy.
 *
 * Kept as its own function so the key spellings live in one place, the way the
 * layout page does it: the nav label is resolved by the registration and would
 * otherwise be free to drift from the heading it sits above.
 * @param translate - the namespace-bound translator.
 * @returns the resolved copy.
 */
export function inputCopy(translate: (key: string) => string): InputPageCopy {
  return {
    heading: translate("input.heading"),
    triggerSwitch: translate("input.triggerSwitch"),
    triggerSwitchHint: translate("input.triggerSwitchHint"),
  };
}

/**
 * The settings page the input section renders.
 * @param props - the persisted switch, its writer, and the translator.
 * @returns the section the host mounts.
 */
export function InputSettingsPage(props: InputSettingsPageProps): ReactElement {
  const copy = inputCopy(props.translate);
  // Read once, for the state the switch starts on; the setter owns it after.
  const [enabled, setEnabled] = useState(() => props.enabled);
  return (
    <section className="dsh-better-input-page" data-testid="input-section">
      <h2 className="dsh-better-input-heading">{copy.heading}</h2>
      <label className="dsh-better-input-row">
        <span className="dsh-better-input-title">{copy.triggerSwitch}</span>
        <input
          type="checkbox"
          className="dsh-better-input-switch"
          data-testid="ime-switch"
          checked={enabled}
          onChange={(event) => {
            const next = event.target.checked;
            // The state first, so a save that throws into a host without
            // storage still leaves the switch agreeing with what the user
            // just did.
            setEnabled(next);
            props.saveEnabled(next);
          }}
        />
      </label>
      <p className="dsh-better-input-hint" data-testid="ime-switch-hint">
        {copy.triggerSwitchHint}
      </p>
    </section>
  );
}

/**
 * The page's sheet.
 *
 * Tag-scoped and written against theme tokens like the rest of this package,
 * so the row follows the host's light and dark palettes. It belongs to the
 * page rather than to a shared sheet: the settings dialog already owns its
 * surface, and a section that painted its own background would fight it.
 */
const PAGE_CSS = `
[data-testid="input-section"] {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-better-input-heading {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.dsh-better-input-row {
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
.dsh-better-input-switch {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
.dsh-better-input-hint {
  margin: 0;
  padding-top: 8px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
`;

/** Tag id, so a reload that re-applies the plugin does not stack a second copy. */
const STYLE_TAG = "dsh-better/input.css";

/**
 * Insert the page's sheet once per document.
 * @param doc - document to style.
 * @returns a disposer removing what this call inserted.
 */
export function insertInputPageStyles(doc: Document): () => void {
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
