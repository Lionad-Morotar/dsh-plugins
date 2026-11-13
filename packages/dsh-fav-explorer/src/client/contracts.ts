import type { AddFavoriteRequest, ListFavoritesRequest, ResolveFavoritePathRequest } from "../shared.ts";

export interface FavoriteLoadRequest {
  readonly query: string;
  readonly sessionId: string | null;
  readonly signal: AbortSignal;
}

export interface FavoritePanelRow {
  readonly key: string;
  readonly label: string;
  readonly alias?: string;
  readonly detail?: string;
  readonly hint?: string;
  readonly group?: string;
  readonly origin?: "filesystem";
  readonly action: {
    readonly kind: "insert-path";
    readonly absolutePath: string;
    readonly disabled?: boolean;
  };
}

export interface FavoriteLoadResult {
  readonly rows: readonly FavoritePanelRow[];
  readonly status: "ready" | "error";
  readonly message?: string;
}

export interface FavStorageRemoteFace {
  list?(request: ListFavoritesRequest, signal?: AbortSignal): Promise<unknown>;
  add?(request: AddFavoriteRequest, signal?: AbortSignal): Promise<unknown>;
  resolve?(request: ResolveFavoritePathRequest, signal?: AbortSignal): Promise<unknown>;
}

export interface FavoriteWireContext {
  readonly remote?: { readonly favStorage?: FavStorageRemoteFace };
  get?(name: string): unknown;
}

export interface SessionListSnapshot {
  readonly byId: Readonly<Record<string, { readonly cwd?: string } | undefined>>;
}

export interface FavoriteClientContext extends FavoriteWireContext {
  readonly sessions: { readonly list: { getSnapshot(): SessionListSnapshot } };
}

export interface FavoriteCommandPanelMode {
  readonly id: string;
  readonly prefix: string;
  readonly label: string;
  readonly placeholder: string;
  readonly empty: string;
  readonly interaction?: "paths";
  readonly load: (request: FavoriteLoadRequest) => FavoriteLoadResult | Promise<FavoriteLoadResult>;
}

export interface FavoritePanelCommandContext {
  close(): void;
  refresh(): void;
  notify(text: string, tone?: "info" | "error"): void;
}

export interface FavoritePanelCommand {
  readonly id: string;
  readonly category: string;
  readonly label: string;
  readonly run: (context: FavoritePanelCommandContext) => void | Promise<void>;
}

export interface CommandPanelFace {
  registerMode(mode: FavoriteCommandPanelMode): () => void;
  registerCommand(command: FavoritePanelCommand): () => void;
}

export interface WorkbenchFace {
  openViewOrSwitch(id: string, focus?: string): { readonly opened: boolean; readonly focused: boolean };
  readonly viewFocus?: {
    request(view: string, focus: string): void;
    pending(): { readonly view: string; readonly focus: string } | undefined;
    take(view: string): string | undefined;
  };
}

export interface LocaleFace {
  register(namespace: string, dictionaries: Record<string, Record<string, string>>): () => void;
  bind(namespace: string): (key: string) => string;
}
