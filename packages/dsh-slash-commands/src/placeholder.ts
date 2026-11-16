export const PLACEHOLDER_COMMAND_NAME = "placeholder";
export const PLACEHOLDER_COMMAND_DESCRIPTION = "Append a user message without running the model";
export const PLACEHOLDER_USAGE = "用法：/placeholder <text>";

export type PlaceholderRequest =
  | { readonly ok: true; readonly text: string }
  | { readonly ok: false; readonly message: string };

export function parsePlaceholderInput(rawInput: string): PlaceholderRequest {
  const text = rawInput.trim();
  if (text.length === 0) return { ok: false, message: PLACEHOLDER_USAGE };
  return { ok: true, text };
}

/** The surface and log faces /placeholder reads to tell whether the head is writable. */
export interface PlaceholderSessionFaces {
  readonly log?: readonly { readonly type: string }[];
  readonly surface?: { readonly nodes?: readonly number[] };
}

/**
 * Whether the surface currently starts with the `system/message` the loader
 * protects. Appending a user message before that head makes the log unreadable
 * (`system/message requires a protected first surface head`), so callers must
 * check this before touching the surface. An uninspectable session answers
 * false: the head is unproven either way, and only a proven head is safe.
 */
export function hasProtectedSystemHead(session: PlaceholderSessionFaces): boolean {
  const nodes = session.surface?.nodes;
  const log = session.log;
  if (!Array.isArray(nodes) || !Array.isArray(log) || nodes.length === 0) return false;
  const head = log[nodes[0] as number];
  return head?.type === "system/message";
}

/** Whether the session exposes both faces; false keeps the legacy direct append. */
export function isSurfaceInspectable(session: PlaceholderSessionFaces): boolean {
  return Array.isArray(session.surface?.nodes) && Array.isArray(session.log);
}
