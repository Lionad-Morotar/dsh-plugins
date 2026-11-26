/**
 * The console's stylesheet, installed once per document.
 *
 * The stylesheet is SCSS in `src/client/styles/` and is compiled by the build
 * (dart-sass), then inlined as a text module. Two consequences worth knowing:
 *
 * - `lib/client.js` carries the compiled CSS, so a profile install needs no
 *   stylesheet file and no build step. The build asserts the compiled text
 *   really reached the bundle.
 * - Every colour comes from a `--pgc-*` variable declared in `_tokens.scss`,
 *   which bridges the host's `--dsw-alias-*` tokens and flips its own semantic
 *   colours on `body[data-ds-dark-theme]`. No rule below knows which theme is
 *   in force; a theme switch changes the variables only.
 */
import css from "./styles/index.scss" with { type: "text" };

const STYLE_ATTRIBUTE = "data-dsh-pg-console";

/**
 * Install the stylesheet if this document does not have it yet.
 *
 * The desktop applies a client plugin twice on one host process, so a second
 * call meets the element this one appended and returns it.
 * @param doc - document to install into; defaults to the global one.
 * @returns the style element, or undefined outside a browser.
 */
export function ensureStyles(
  doc: Document | undefined = typeof document === "undefined" ? undefined : document,
): HTMLStyleElement | undefined {
  if (doc === undefined) return undefined;
  const existing = doc.querySelector<HTMLStyleElement>(`style[${STYLE_ATTRIBUTE}]`);
  if (existing !== null) return existing;
  const style = doc.createElement("style");
  style.setAttribute(STYLE_ATTRIBUTE, "");
  style.textContent = css;
  doc.head.append(style);
  return style;
}
