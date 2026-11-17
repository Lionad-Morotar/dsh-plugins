/** Browser-half entry for the keybinding repair and navigation commands. */
import { createApp } from "./app.ts";
import {
  createNavigationRuntime,
  type SessionsLike,
  type UiWorkspaceLike,
  type WorkspacesLike,
} from "./navigation-runtime.ts";
import { registerNavigationShortcuts, type ShortcutRegistryLike } from "./shortcuts.ts";

interface ObservableSessionSelection {
  readonly adapter?: { readonly current?: { getSnapshot?(): { readonly key?: unknown } | undefined } };
}

interface SelectionContext {
  get?(name: string): unknown;
}

interface ServiceScope {
  readonly sessions: SessionsLike;
  readonly workspaces: WorkspacesLike;
  readonly uiWorkspace: UiWorkspaceLike;
  effect(callback: () => () => void, label?: string): void;
}

interface NavigationScope extends ServiceScope {
  readonly shortcuts: ShortcutRegistryLike;
}

function readCurrentSessionId(ctx: SelectionContext, sessions: SessionsLike | undefined): string | undefined {
  const selection = (ctx.get?.("uiSession") as ObservableSessionSelection | undefined)
    ?.adapter?.current?.getSnapshot?.();
  if (selection !== undefined) return typeof selection.key === "string" && selection.key !== "" ? selection.key : undefined;
  const current = sessions?.list?.getSnapshot?.().current;
  return typeof current === "string" && current !== "" ? current : undefined;
}

function macosPlatform(): "macos" | "windows" {
  const platform = (globalThis as typeof globalThis & { navigator?: { platform?: string } }).navigator?.platform ?? "";
  return /Mac|iPhone|iPad|iPod/u.test(platform) ? "macos" : "windows";
}

export const clientPlugin = {
  name: "dsh-better-keybindings",
  inject: [] as string[],
  apply(ctx: SelectionContext & {
    inject?<T>(dependencies: readonly string[], callback: (scope: T) => void): () => void;
  }): () => void {
    const services: {
      sessions?: SessionsLike;
      workspaces?: WorkspacesLike;
      uiWorkspace?: UiWorkspaceLike;
    } = {};
    const navigationDeps = {
      document: globalThis.document,
      currentSessionId: () => readCurrentSessionId(ctx, services.sessions),
      sessions: undefined as SessionsLike | undefined,
      workspaces: undefined as WorkspacesLike | undefined,
      uiWorkspace: undefined as UiWorkspaceLike | undefined,
    };
    const navigation = createNavigationRuntime(navigationDeps);
    const app = createApp({ navigation, platform: macosPlatform() });
    const disposeApp = app.apply();

    ctx.inject?.(["sessions", "workspaces", "uiWorkspace", "shortcuts"], (scope: NavigationScope) => {
      services.sessions = scope.sessions;
      services.workspaces = scope.workspaces;
      services.uiWorkspace = scope.uiWorkspace;
      navigationDeps.sessions = scope.sessions;
      navigationDeps.workspaces = scope.workspaces;
      navigationDeps.uiWorkspace = scope.uiWorkspace;
      scope.effect(() => () => {
        if (services.sessions === scope.sessions) {
          services.sessions = undefined;
          navigationDeps.sessions = undefined;
        }
        if (services.workspaces === scope.workspaces) {
          services.workspaces = undefined;
          navigationDeps.workspaces = undefined;
        }
        if (services.uiWorkspace === scope.uiWorkspace) {
          services.uiWorkspace = undefined;
          navigationDeps.uiWorkspace = undefined;
        }
      }, "dsh-better-keybindings: navigation services");
      scope.effect(
        () => registerNavigationShortcuts(scope.shortcuts, navigation, (error, commandId) => {
          console.warn(`dsh-better-keybindings: shortcut ${commandId} not registered`, error);
        }),
        "dsh-better-keybindings: navigation shortcuts",
      );
    });

    return () => {
      navigation.dispose();
      disposeApp();
    };
  },
};

export default clientPlugin;
