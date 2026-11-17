import type { LoadRequest, LoadResult } from "./sources.ts";
import { PANEL_MODES } from "./panel-state.ts";

/** The ids no contributed mode may take; the built-in list is the single source. */
const RESERVED_MODE_IDS: readonly string[] = PANEL_MODES;

/** A client-side mode contributed by another plugin. */
export interface CommandPanelMode {
  /** Stable mode id, unique within the panel. */
  readonly id: string;
  /** Query prefix that enters the mode, including its trailing space. */
  readonly prefix: string;
  /** Name of the mode's navigation row in command mode. */
  readonly label: string;
  readonly placeholder: string;
  readonly empty: string;
  /** Reuse navigate's path keyboard and reveal semantics when requested. */
  readonly interaction?: "paths";
  /** Rows are unranked; ranking stays with the panel. */
  readonly load: (request: LoadRequest) => LoadResult | Promise<LoadResult>;
}

export interface CommandPanelCommandContext {
  close(): void;
  refresh(): void;
  open(mode: string): boolean;
  notify(text: string, tone?: "info" | "error"): void;
  currentSessionId(): string | null;
}

export interface CommandPanelCommand {
  /** Stable id, unique within the panel. */
  readonly id: string;
  /** Searchable grouping word shown before the label. */
  readonly category: string;
  readonly label: string;
  /** Omit the row while this answers false; it is checked again before running. */
  readonly availability?: (context: CommandPanelCommandContext) => boolean;
  readonly run: (context: CommandPanelCommandContext) => void | Promise<void>;
}

export interface CommandPanelService {
  registerMode(mode: CommandPanelMode): () => void;
  registerCommand(command: CommandPanelCommand): () => void;
  /** Open a built-in or registered mode; false means its registration is absent. */
  open(mode: string): boolean;
  /** Re-read contributed data, whether the panel is open or closed. */
  refresh(): void;
}

export interface CommandPanelRegistry extends CommandPanelService {
  mode(id: string): CommandPanelMode | undefined;
  modes(): readonly CommandPanelMode[];
  commands(): readonly CommandPanelCommand[];
  onChange(listener: () => void): () => void;
}

interface RegistryHandlers {
  readonly open: (mode: string) => void;
  readonly refresh: () => void;
}

/** The in-memory owner of third-party modes; host side effects stay in the runtime. */
export function createCommandPanelRegistry(handlers: RegistryHandlers): CommandPanelRegistry {
  const registered = new Map<string, CommandPanelMode>();
  const commands = new Map<string, CommandPanelCommand>();
  const listeners = new Set<() => void>();
  const changed = (): void => {
    for (const listener of [...listeners]) listener();
  };

  return {
    registerMode(mode) {
      if (RESERVED_MODE_IDS.includes(mode.id)) {
        throw new Error(`Command panel mode id is reserved: ${mode.id}`);
      }
      if (registered.has(mode.id)) throw new Error(`Command panel mode is already registered: ${mode.id}`);
      if (!mode.prefix.endsWith(" ") || mode.prefix.trim() === "") {
        throw new Error(`Command panel mode prefix must end with one space: ${mode.id}`);
      }
      registered.set(mode.id, mode);
      changed();
      let active = true;
      return () => {
        if (!active) return;
        active = false;
        if (registered.get(mode.id) === mode) {
          registered.delete(mode.id);
          changed();
        }
      };
    },
    registerCommand(command) {
      if (commands.has(command.id)) throw new Error(`Command panel command is already registered: ${command.id}`);
      if (command.id.trim() === "" || command.category.trim() === "" || command.label.trim() === "") {
        throw new Error("Command panel command id, category and label must be non-empty");
      }
      commands.set(command.id, command);
      changed();
      let active = true;
      return () => {
        if (!active) return;
        active = false;
        if (commands.get(command.id) === command) {
          commands.delete(command.id);
          changed();
        }
      };
    },
    modes: () => [...registered.values()],
    mode: id => registered.get(id),
    commands: () => [...commands.values()],
    onChange(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    open(mode) {
      const builtin = RESERVED_MODE_IDS.includes(mode);
      if (!builtin && !registered.has(mode)) return false;
      handlers.open(mode);
      return true;
    },
    refresh: handlers.refresh,
  };
}
