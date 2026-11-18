/** Host shortcut registrations for the navigation actions. */
import type { NavigationRuntime } from "./navigation-runtime.ts";

export type ShortcutProfile = "desktop:macos" | "web:macos";
export type ShortcutModifier = "primary" | "control" | "alt" | "shift" | "meta";

export interface ShortcutBinding {
  readonly code: string;
  readonly modifiers: readonly ShortcutModifier[];
}

export interface ShortcutResolveContext {
  readonly modal?: string | null;
}

export interface ShortcutResolution {
  readonly status: "handled" | "pass";
  readonly run?: () => void;
}

export interface NavigationShortcutCommand {
  readonly id: string;
  readonly label: () => string;
  readonly aliases: readonly string[];
  readonly defaults: Readonly<Partial<Record<ShortcutProfile, ShortcutBinding>>>;
  readonly regions: readonly string[];
  readonly modals: readonly string[];
  resolve(context: ShortcutResolveContext): ShortcutResolution;
}

export interface ShortcutRegistryLike {
  register(command: NavigationShortcutCommand): () => void;
}

const MAC_PROFILE: ShortcutProfile = "desktop:macos";
const REGIONS = ["page", "editable", "terminal"] as const;

function binding(code: string, modifiers: readonly ShortcutModifier[]): ShortcutBinding {
  return { code, modifiers };
}

function command(
  id: string,
  label: string,
  aliases: readonly string[],
  defaults: ShortcutBinding,
  run: () => void,
): NavigationShortcutCommand {
  return {
    id,
    label: () => label,
    aliases,
    defaults: { [MAC_PROFILE]: defaults },
    regions: REGIONS,
    modals: [],
    resolve: (context) => context.modal == null
      ? { status: "handled", run }
      : { status: "pass" },
  };
}

/** Build the eight user-visible commands and their shipped defaults. */
export function navigationShortcutCommands(navigation: NavigationRuntime): readonly NavigationShortcutCommand[] {
  return [
    command(
      "better.session.previous",
      "上一个会话",
      ["previous session", "session up"],
      binding("ArrowUp", ["meta", "shift"]),
      () => navigation.navigateSession("previous", false),
    ),
    command(
      "better.session.next",
      "下一个会话",
      ["next session", "session down"],
      binding("ArrowDown", ["meta", "shift"]),
      () => navigation.navigateSession("next", false),
    ),
    command(
      "better.workspace.previous",
      "上一个工作区的首个会话",
      ["previous workspace session", "workspace up"],
      binding("ArrowUp", ["control", "meta", "shift"]),
      () => navigation.navigateSession("previous", true),
    ),
    command(
      "better.workspace.next",
      "下一个工作区的首个会话",
      ["next workspace session", "workspace down"],
      binding("ArrowDown", ["control", "meta", "shift"]),
      () => navigation.navigateSession("next", true),
    ),
    command(
      "better.subagent.open",
      "展开子代理面板",
      ["subagent panel", "agents"],
      binding("KeyU", ["meta"]),
      () => navigation.openSubagentPanel(),
    ),
    command(
      "better.subagent.parent",
      "返回上一级代理",
      ["parent agent", "subagent parent"],
      binding("KeyU", ["meta", "shift"]),
      () => navigation.goParent(false),
    ),
    command(
      "better.subagent.root",
      "返回主代理",
      ["root agent", "main agent"],
      binding("KeyU", ["control", "meta", "shift"]),
      () => navigation.goParent(true),
    ),
    command(
      "better.forge.toggle",
      "开关变更请求",
      ["change request", "forge panel", "changes"],
      binding("BracketRight", ["primary"]),
      () => navigation.toggleForgePanel(),
    ),
  ];
}

/** Register every command best-effort so one unsupported profile cannot break the keymap. */
export function registerNavigationShortcuts(
  shortcuts: ShortcutRegistryLike | undefined,
  navigation: NavigationRuntime,
  onError?: (error: unknown, commandId: string) => void,
): () => void {
  if (shortcuts?.register === undefined) return () => {};
  const disposers: Array<() => void> = [];
  for (const command of navigationShortcutCommands(navigation)) {
    try {
      disposers.push(shortcuts.register(command));
    } catch (error) {
      onError?.(error, command.id);
    }
  }
  return () => {
    for (const dispose of disposers.reverse()) dispose();
  };
}
