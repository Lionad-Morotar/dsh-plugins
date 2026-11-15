/**
 * The syntax palette, spelled once for every text surface.
 *
 * Ten roles, no literals: every colour resolves through a host `--dsw-alias-*`
 * token, so light and dark themes both come from the shell. The roles are data
 * rather than a stylesheet because two very different renderers consume them —
 * a CodeMirror `HighlightStyle` inside a language chunk, and the plain span
 * classes the review diff paints — and a second hand-maintained table is exactly
 * how those two would drift apart.
 *
 * The per-surface prefix is not decoration: a panel declares its own variable
 * names (`--fx-syn-*` in the file explorer, `--rm-syn-*` in the review map), so a
 * theme that overrides one surface does not repaint the other.
 */

/** One syntax role: an id that names the CSS variable, plus how it is drawn. */
export interface SyntaxRole {
  /** Appended to the consumer's prefix: `--<prefix>-syn-<id>`. */
  readonly id: string;
  /** Comments lean; code does not. */
  readonly italic?: boolean;
  /** Headings and emphasis are heavier, so a markdown diff reads as structure. */
  readonly weight?: "600";
  /** Links and URLs carry an underline, matching the GFM reader. */
  readonly underline?: boolean;
}

/**
 * The roles, in the order the palette declares them.
 *
 * The set is closed on purpose: a grammar tag that maps to none of these stays
 * the text colour, which is the honest answer for a token nobody has decided how
 * to paint. Tests assert both directions so a typo cannot hide as an extra role.
 */
export const SYNTAX_ROLES: readonly SyntaxRole[] = Object.freeze([
  { id: "keyword" },
  { id: "string" },
  { id: "number" },
  { id: "comment", italic: true },
  { id: "function" },
  { id: "type" },
  { id: "property" },
  { id: "heading", weight: "600" },
  { id: "link", underline: true },
  { id: "invalid" },
]);

/**
 * The value of one role, as a CSS custom property would spell it.
 *
 * `currentColor` rather than a literal fallback: a host that ships none of the
 * semantic tokens still gets readable text, because the token inherits from the
 * panel instead of turning black on a dark background.
 * @param id - the role id.
 * @returns the CSS value, without the custom-property name.
 */
function roleValue(id: string): string {
  switch (id) {
    case "keyword":
      return "var(--dsw-alias-state-business-primary, currentColor)";
    case "string":
      return "var(--dsw-alias-state-success-primary, currentColor)";
    case "number":
      return "var(--dsw-alias-state-warn-primary, currentColor)";
    case "comment":
      return "var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";
    case "function":
      return "color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";
    case "type":
      return "var(--dsw-alias-state-error-primary, currentColor)";
    case "property":
      return "var(--dsw-alias-label-secondary, currentColor)";
    case "heading":
      return "var(--dsw-alias-label-primary, currentColor)";
    case "link":
      return "var(--dsw-alias-brand-primary, currentColor)";
    case "invalid":
      return "var(--dsw-alias-state-error-primary, currentColor)";
    default:
      throw new Error(`dsh-text-highlight: unknown syntax role ${id}`);
  }
}

/**
 * The class one role paints.
 *
 * Prefixed with `hl-syn-` rather than a CodeMirror-generated name: the class is
 * shared by the editor and the diff, so it cannot belong to either renderer's
 * private namespace.
 * @param id - the role id.
 * @returns the class name.
 */
export function tokenClass(id: string): string {
  return `hl-syn-${id}`;
}

/**
 * The declarations and rules one surface needs.
 *
 * Returned as one string so a consumer appends it to its own stylesheet instead
 * of keeping a second copy of the ten values. The variables sit in their own
 * rule for the root selector, which is valid CSS beside the panel's main block
 * and keeps this generator from having to know where that block ends.
 * @param root - the panel's root selector, e.g. `.fx-root`.
 * @param prefix - the variable prefix without dashes, e.g. `fx`.
 * @returns CSS text; empty when there are no roles.
 */
export function syntaxStyles(root: string, prefix: string): string {
  const variables = SYNTAX_ROLES.map(role => `  --${prefix}-syn-${role.id}: ${roleValue(role.id)};`);
  const rules = SYNTAX_ROLES.map(role => {
    const declarations = [`color: var(--${prefix}-syn-${role.id})`];
    if (role.italic === true) declarations.push("font-style: italic");
    if (role.weight !== undefined) declarations.push(`font-weight: ${role.weight}`);
    if (role.underline === true) declarations.push("text-decoration: underline");
    return `${root} .${tokenClass(role.id)} { ${declarations.join("; ")}; }`;
  });
  return [`${root} {`, ...variables, "}", "", ...rules, ""].join("\n");
}
