/**
 * The `table:<schema>.<name>` focus spelling.
 *
 * Kept apart from the graph model on purpose: the view, the data panel and the
 * schema panel all need this spelling, and none of them should drag the layout
 * arithmetic (or, worse, webcola) onto the boot path. Only the first dot
 * separates the schema from the name, because a quoted identifier may contain
 * dots.
 */

/** The spelling every focus entry point uses for a table. */
export function tableFocus(schema: string, name: string): string {
  return `table:${schema}.${name}`;
}

/**
 * Parse a `table:<schema>.<name>` focus string.
 * @param focus - the raw focus string.
 * @returns the table identity, or undefined when the shape does not match.
 */
export function parseTableFocus(focus: string): { readonly schema: string; readonly name: string } | undefined {
  if (!focus.startsWith("table:")) return undefined;
  const rest = focus.slice("table:".length);
  const dot = rest.indexOf(".");
  if (dot <= 0 || dot === rest.length - 1) return undefined;
  return { schema: rest.slice(0, dot), name: rest.slice(dot + 1) };
}
