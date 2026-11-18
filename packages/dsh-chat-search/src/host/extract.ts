/**
 * Semantic text extraction over a raw session event log.
 *
 * The host already extracts text for its own filters (`dsh-session-query`'s
 * `extraction.ts`), but that module is not exported and its text clause is a
 * literal scan, so this package needs its own pass. The rule here is
 * deliberately narrow: take only text a reader can actually see in the
 * transcript, and return nothing for everything else. A type this module does
 * not recognise is skipped rather than guessed at, because a wrong extraction
 * shows up as a hit the user cannot find on screen, which is worse than a miss.
 *
 * Shapes are taken from real logs (`~/.dsh/sessions/<cwd>/<id>/session.v4.jsonl`),
 * not from the type declarations: `user/message` carries no `turn` of its own,
 * so the turn has to be folded forward from `turn/start`, while
 * `assistant/message` and `tool/call` carry `data.turn` directly.
 */

/** Where a hit's text came from, as the panel labels it. */
export type TextKind =
  | "user-text"
  | "assistant-text"
  | "reasoning"
  | "tool-call"
  | "tool-result"
  | "command";

/** One searchable text unit, already attributed to its event and turn. */
export interface ExtractedText {
  /** Seq of the event this text belongs to; the client pages history through it. */
  readonly seq: number;
  /** Turn the event belongs to, or null when the log never opened one. */
  readonly turn: number | null;
  readonly kind: TextKind;
  readonly text: string;
  /** Host chat node identity, when the event contains its complete identity. */
  readonly nodeKey?: string;
}

/** Narrow an unknown JSON value to a plain object. */
function asRecord(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;
}

/** Read a finite integer field, or undefined when it is absent or malformed. */
function asInteger(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? Math.trunc(value) : undefined;
}

/** Build the same context key the host uses for its chat nodes. */
function nodeKey(kind: string, id: unknown): { readonly nodeKey?: string } {
  return typeof id === "string" && id !== "" ? { nodeKey: `${kind.length}:${kind}${id}` } : {};
}

/** Assistant identity must come from the event itself, not the folded turn. */
function assistantNodeKey(data: Record<string, unknown>): { readonly nodeKey?: string } {
  const turn = data["turn"];
  const step = data["step"];
  return typeof turn === "number" && Number.isFinite(turn) && typeof step === "number" && Number.isFinite(step)
    ? nodeKey("assistant-step", `${turn}:${step}`)
    : {};
}

/**
 * Collect the `text` of every content block of the wanted types.
 *
 * Blocks of other types (`tool-call`, `tool-addition`, images) are skipped: a
 * tool call's arguments are already covered by the `tool/call` event, and
 * counting them twice would inflate every total.
 * @param content - the message's `content` array, unvalidated.
 * @param wanted - block types to take, in the order they appear.
 * @returns one string per matching block, empty strings dropped.
 */
function blockTexts(content: unknown, wanted: readonly string[]): string[] {
  if (!Array.isArray(content)) return [];
  const texts: string[] = [];
  for (const block of content) {
    const record = asRecord(block);
    if (record === undefined) continue;
    const type = record["type"];
    if (typeof type !== "string" || !wanted.includes(type)) continue;
    const text = record["text"];
    if (typeof text === "string" && text !== "") texts.push(text);
  }
  return texts;
}

/**
 * Collect every string leaf of a parsed tool-argument value.
 *
 * Tool arguments arrive as a JSON *string*, so the values a reader sees quoted
 * in the transcript (a path, a pattern, a commit subject) are string leaves at
 * arbitrary depth. Non-string leaves are skipped: a number or a boolean in a
 * tool call is not text the user searched for.
 * @param value - any parsed JSON value.
 * @param out - accumulator, so recursion does not rebuild arrays.
 * @param depth - recursion guard; tool arguments are shallow in practice and a
 *   pathological document must not turn one event into unbounded work.
 */
function collectStrings(value: unknown, out: string[], depth = 0): void {
  if (depth > 8) return;
  if (typeof value === "string") {
    if (value !== "") out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out, depth + 1);
    return;
  }
  const record = asRecord(value);
  if (record === undefined) return;
  for (const key of Object.keys(record)) collectStrings(record[key], out, depth + 1);
}

/**
 * Turn one `tool/call` event into searchable text.
 *
 * The tool name is included because it is what the transcript's tool row shows
 * before the arguments, so searching for `bash` should find the calls.
 * @param data - the event's `data` object.
 * @returns the extracted text, or undefined when the event carries no name.
 */
function toolCallText(data: Record<string, unknown>): string | undefined {
  const name = data["name"];
  if (typeof name !== "string" || name === "") return undefined;
  const raw = data["arguments"];
  const values: string[] = [];
  if (typeof raw === "string") {
    try {
      collectStrings(JSON.parse(raw) as unknown, values);
    } catch {
      // Unparseable arguments are still text the user may have searched for,
      // and the raw string is what the transcript shows for a malformed call.
      if (raw !== "") values.push(raw);
    }
  } else {
    collectStrings(raw, values);
  }
  return values.length === 0 ? name : `${name}\n${values.join("\n")}`;
}

/**
 * Extract every searchable text unit from a raw event log.
 *
 * Turn attribution is folded forward between `turn/start` and `turn/end`.
 * An event's own `data.turn`, including an explicit null, wins over the fold.
 * `user/message` usually has no turn field, so it needs the active turn.
 * @param events - the raw log as `readSession` returned it.
 * @returns the extracted units in log order; unknown event types contribute none.
 */
export function extractTexts(events: readonly unknown[]): ExtractedText[] {
  const out: ExtractedText[] = [];
  let currentTurn: number | null = null;

  for (const event of events) {
    const record = asRecord(event);
    if (record === undefined) continue;
    const seq = asInteger(record["seq"]);
    if (seq === undefined) continue;
    const type = record["type"];
    if (typeof type !== "string") continue;
    if (type === "turn/end") {
      currentTurn = null;
      continue;
    }
    const data = asRecord(record["data"]);
    if (data === undefined) continue;

    const ownTurn = asInteger(data["turn"]);
    if (type === "turn/start") {
      if (data["turn"] === null) currentTurn = null;
      else if (ownTurn !== undefined) currentTurn = ownTurn;
      continue;
    }
    const turn = data["turn"] === null ? null : ownTurn ?? currentTurn;

    if (
      (type === "user/message" || type === "assistant/message" || type === "tool/result") &&
      "surfaceOp" in record && record["surfaceOp"] !== "append"
    ) continue;

    if (type === "user/message") {
      const text = blockTexts(data["content"], ["text"]).join("");
      if (text !== "") out.push({ seq, turn, kind: "user-text", text, ...nodeKey("input-message", data["id"]) });
      continue;
    }

    if (type === "assistant/message") {
      const message = asRecord(data["message"]);
      if (message === undefined) continue;
      const content = message["content"];
      const identity = assistantNodeKey(data);
      const text = blockTexts(content, ["text"]).join("\n");
      if (text !== "") out.push({ seq, turn, kind: "assistant-text", text, ...identity });
      const reasoning = blockTexts(content, ["reasoning"]).join("\n");
      if (reasoning !== "") out.push({ seq, turn, kind: "reasoning", text: reasoning, ...identity });
      continue;
    }

    if (type === "tool/call") {
      const text = toolCallText(data);
      if (text !== undefined) out.push({ seq, turn, kind: "tool-call", text, ...nodeKey("tool-call", data["callId"]) });
      continue;
    }

    if (type === "tool/result") {
      // Tool output is a visible row in the transcript, so a scan that skips it
      // reports zero for text the reader can plainly see. The payload sits where
      // an assistant message's does (`data.message.content`), which is why this
      // reuses the same block reader instead of walking the shape again.
      const message = asRecord(data["message"]);
      if (message === undefined) continue;
      const text = blockTexts(message["content"], ["text"]).join("\n");
      const source = asRecord(message["source"]);
      if (text !== "") out.push({ seq, turn, kind: "tool-result", text, ...nodeKey("tool-call", source?.["callId"]) });
      continue;
    }

    if (type === "command/run") {
      const commandName = data["name"];
      if (typeof commandName !== "string" || commandName === "") continue;
      const args = data["args"];
      const text = typeof args === "string" && args !== "" ? `${commandName} ${args}` : commandName;
      out.push({ seq, turn, kind: "command", text, ...nodeKey("command", data["commandId"]) });
    }
  }

  return out;
}
