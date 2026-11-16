import { randomUUID } from "node:crypto";

import {
  PLACEHOLDER_COMMAND_DESCRIPTION,
  PLACEHOLDER_COMMAND_NAME,
  hasProtectedSystemHead,
  isSurfaceInspectable,
  parsePlaceholderInput,
} from "./placeholder.ts";

export interface PlaceholderUserMessage {
  readonly id: string;
  readonly role: "user";
  readonly source: { readonly kind: "user" };
  readonly content: readonly [{ readonly type: "text"; readonly text: string }];
}

export interface PlaceholderSessionLike {
  /** Surface view over the log; absent only on hosts that predate it. */
  readonly surface?: { readonly nodes?: readonly number[] };
  readonly log?: readonly { readonly type: string }[];
  append(
    type: "user/message",
    message: PlaceholderUserMessage,
    options: { readonly surfaceOp: "append" },
  ): unknown;
}

export interface PlaceholderInboxLike {
  append?(target: "next-step", message: PlaceholderUserMessage): unknown;
}

export interface PlaceholderInvocationLike {
  readonly agent: { readonly session?: PlaceholderSessionLike; readonly inbox?: PlaceholderInboxLike };
  readonly rawInput: string;
}

export interface PlaceholderResultLike {
  readonly kind: "success" | "error";
  readonly text: string;
}

export interface PlaceholderDefinitionLike {
  readonly name: string;
  readonly description: string;
  readonly input?: { readonly hint: string };
  readonly recordInput?: boolean;
  readonly handler: (
    invocation: PlaceholderInvocationLike,
  ) => PlaceholderResultLike | Promise<PlaceholderResultLike>;
}

export interface PlaceholderContextLike {
  readonly commands?: {
    register?(definition: PlaceholderDefinitionLike): () => void;
  };
  get?(name: string, strict?: boolean): unknown;
}

/** Append directly to the Session so no agent inbox or model driver is woken. */
export function createPlaceholderCommand(): PlaceholderDefinitionLike {
  return {
    name: PLACEHOLDER_COMMAND_NAME,
    description: PLACEHOLDER_COMMAND_DESCRIPTION,
    input: { hint: "<text>" },
    recordInput: false,
    handler(invocation) {
      const parsed = parsePlaceholderInput(invocation.rawInput);
      if (!parsed.ok) return { kind: "error", text: parsed.message };
      const session = invocation.agent.session;
      if (session === undefined) {
        return { kind: "error", text: "/placeholder 当前会话不可用，无法追加消息" };
      }
      const message: PlaceholderUserMessage = {
        id: randomUUID(),
        role: "user",
        source: { kind: "user" },
        content: [{ type: "text", text: parsed.text }],
      };
      // A surface without the protected system head cannot take a user message:
      // the first model step appends system/message behind it and the loader
      // then refuses the whole log. Queue through the inbox instead, which the
      // loop writes as a user message after that head.
      if (isSurfaceInspectable(session) && !hasProtectedSystemHead(session)) {
        const inbox = invocation.agent.inbox;
        if (typeof inbox?.append !== "function") {
          return {
            kind: "error",
            text: "/placeholder 这条会话还没有模型轮次，直接追加会让宿主读不了日志；先发一条普通消息再试",
          };
        }
        try {
          inbox.append("next-step", message);
          return { kind: "success", text: "已记下，会在下一轮开始时作为用户消息出现" };
        } catch (error) {
          const detail = error instanceof Error ? error.message : String(error);
          return { kind: "error", text: `/placeholder 消息排队失败：${detail}` };
        }
      }
      try {
        session.append("user/message", message, { surfaceOp: "append" });
        return { kind: "success", text: "" };
      } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        return { kind: "error", text: `/placeholder 消息追加失败：${detail}` };
      }
    },
  };
}

export function registerPlaceholderCommand(ctx: PlaceholderContextLike): () => void {
  const commands = (ctx.get?.("commands", false) ?? ctx.commands) as PlaceholderContextLike["commands"];
  if (typeof commands?.register !== "function") {
    throw new Error("/placeholder cannot register: the commands service is not mounted on this context");
  }
  return commands.register(createPlaceholderCommand());
}
