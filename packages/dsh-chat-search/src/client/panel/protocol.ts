/**
 * Host wire contract and document-level queries for the search panel.
 */
import type { SearchMessages } from "../i18n.ts";

/** Relative route served by the host half; GUI port changes per boot. */
export const SEARCH_ROUTE = "/chat-search/api/search";

/** Debounce before a keystroke triggers a search query. */
export const QUERY_DEBOUNCE_MS = 150;

/** One hit as returned by the host search route. */
export interface HostHit {
  readonly seq: number;
  readonly turn: number | null;
  readonly nodeKey?: string;
  readonly text: string;
}

/** Narrowed host route response consumed by the panel. */
export interface HostAnswer {
  readonly total: number;
  readonly hits: readonly HostHit[];
  readonly scannedChars: number;
  readonly totalChars: number;
  readonly stopReason: string | null;
  readonly unitTruncated?: boolean;
  readonly degraded?: boolean;
}

/** Debounce timer handle compatible with both DOM and Node typings. */
export type TimerHandle = ReturnType<typeof setTimeout>;

/** Parsed interpretation of one HTTP answer from the host route. */
export type AnswerReading =
  | { readonly kind: "answer"; readonly answer: HostAnswer }
  | { readonly kind: "rejected"; readonly message: string }
  | { readonly kind: "unavailable" };

const ESCAPE_OWNERS = [
  '[role="menu"]',
  '[role="listbox"]',
  '[role="dialog"]',
  '[aria-modal="true"]',
  "[data-shortcut-modal]",
  '[data-popup-open="true"]',
].join(",");

function isOnScreen(element: Element): boolean {
  if (element.hasAttribute("hidden") || element.getAttribute("aria-hidden") === "true") return false;
  const check = (element as HTMLElement).checkVisibility;
  if (typeof check === "function") return check.call(element, { visibilityProperty: true });
  return true;
}

/** Return true when a visible host menu or modal currently owns Escape. */
export function hostPopupOwnsEscape(doc: Document): boolean {
  return Array.from(doc.querySelectorAll(ESCAPE_OWNERS)).some(isOnScreen);
}

/** Read the host's active session id from the DOM, if exposed. */
export function sessionIdFromDocument(doc: Document): string | null {
  const holder = doc.querySelector("[data-conversation-session]");
  return holder?.getAttribute("data-conversation-session") ?? null;
}

/** Resolve the transcript container from the chat flow slot anchor. */
export function transcriptFromDocument(doc: Document): HTMLElement | null {
  const flow = doc.querySelector('[data-slot="conversation.chat.flow"]');
  return flow?.parentElement ?? null;
}

/**
 * Parse a fetch response without turning an absent route (empty 405) into a
 * JSON syntax error on screen.
 */
export async function readAnswer(response: Response): Promise<AnswerReading> {
  let text: string;
  try {
    text = await response.text();
  } catch {
    return { kind: "unavailable" };
  }

  let parsed: unknown;
  try {
    parsed = text.trim() === "" ? undefined : JSON.parse(text);
  } catch {
    return { kind: "unavailable" };
  }

  const record =
    typeof parsed === "object" && parsed !== null ? (parsed as Record<string, unknown>) : null;
  if (!response.ok) {
    const code = record?.["error"];
    if (typeof code === "string") {
      const detail = record?.["message"];
      return { kind: "rejected", message: typeof detail === "string" ? detail : code };
    }
    return { kind: "unavailable" };
  }

  if (record === null || typeof record["total"] !== "number") return { kind: "unavailable" };
  return { kind: "answer", answer: record as unknown as HostAnswer };
}

/** Strip V8's `Invalid regular expression: /.../: ` wrapper for readable display. */
export function readablePatternError(message: string, msg?: SearchMessages): string {
  const reason = message.includes(": ") ? message.slice(message.lastIndexOf(": ") + 2) : message;
  return msg !== undefined ? msg.invalidPattern(reason) : `Invalid pattern: ${reason}`;
}
