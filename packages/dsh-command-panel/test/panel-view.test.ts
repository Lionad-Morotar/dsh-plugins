/**
 * What the open panel tells the reader while rows are still on their way, and
 * how a screen reader follows the highlighted row.
 *
 * The view is rendered through a tree-capturing React stand-in: the component
 * only calls hooks that a plain function can answer, so the assertions read the
 * exact element tree instead of pulling react-dom into a package that has none.
 */
import { JSDOM } from "jsdom";
import { describe, expect, it, vi } from "vitest";

import { copyFor } from "../src/client/copy.ts";
import { createPanelView, type PanelVerbs } from "../src/client/panel.ts";
import { modelFor, withQuery } from "../src/client/panel-state.ts";
import type { ReactSlice } from "../src/client/react.ts";
import type { PanelRow } from "../src/client/rows.ts";
import { createPanelStore, type PanelSnapshot } from "../src/client/store.ts";

const COPY = copyFor("zh-CN");

interface Node {
  readonly type: unknown;
  readonly props: Record<string, unknown>;
  readonly children: Node[];
  readonly text?: string;
}

function node(type: unknown, props: Record<string, unknown> | null, children: unknown[]): Node {
  const flat: Node[] = [];
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === "string" || typeof child === "number") {
      flat.push({ type: "#text", props: {}, children: [], text: String(child) });
    } else flat.push(child as Node);
  }
  return { type, props: props ?? {}, children: flat };
}

const REACT: ReactSlice = {
  createElement: (type, props, ...children) => node(type, props as Record<string, unknown> | null, children),
  useState: <T,>(initial: T | (() => T)) =>
    [typeof initial === "function" ? (initial as () => T)() : initial, () => undefined] as [
      T,
      (next: T | ((prev: T) => T)) => void,
    ],
  useEffect: () => undefined,
  useMemo: <T,>(factory: () => T) => factory(),
  useRef: <T,>(initial: T) => ({ current: initial }),
  useSyncExternalStore: <T,>(_subscribe: unknown, getSnapshot: () => T) => getSnapshot(),
};

const noop = (): void => undefined;

const VERBS: PanelVerbs = {
  move: noop,
  highlight: noop,
  setQuery: noop,
  modeText: () => ({ placeholder: COPY.placeholder.navigate, empty: COPY.empty.navigate }),
  backspaceToNavigate: () => false,
  acceptActive: noop,
  acceptFirst: noop,
  treeUp: noop,
  treeInto: noop,
  revealActive: noop,
  openInSidebar: noop,
  revealRow: noop,
  openRowInSidebar: noop,
  enterRow: noop,
  copyRowPath: noop,
  treeActive: () => false,
  accept: noop,
  dismiss: noop,
  back: noop,
  switchMode: noop,
  crumbLabel: () => null,
  shortcutKey: () => false,
};

function render(patch: Partial<PanelSnapshot>): Node {
  const { window } = new JSDOM("<!doctype html><html><body></body></html>");
  const store = createPanelStore();
  store.set({ open: true, ...patch });
  const view = createPanelView({
    React: REACT,
    dom: { createPortal: child => child },
    primitives: {
      useModalLayer: noop,
      observeComposition: () => ({ guards: () => false, dispose: noop }),
    },
    store,
    copy: COPY,
    document: window.document,
    ...VERBS,
  });
  return view({}) as Node;
}

function findAll(root: Node, pred: (n: Node) => boolean): Node[] {
  const found: Node[] = [];
  const walk = (n: Node): void => {
    if (pred(n)) found.push(n);
    for (const child of n.children) walk(child);
  };
  walk(root);
  return found;
}

function textOf(n: Node): string {
  return n.text ?? n.children.map(textOf).join("");
}

function byTestId(root: Node, id: string): Node | undefined {
  return findAll(root, n => n.props["data-testid"] === id)[0];
}

const ROWS: readonly PanelRow[] = [
  { key: "file:a", label: "docs/a.md", action: { kind: "insert-path", absolutePath: "/w/docs/a.md" } },
  { key: "file:b", label: "docs/b.md", action: { kind: "insert-path", absolutePath: "/w/docs/b.md" } },
];

describe("panel status line", () => {
  it("says it is still reading while the first rows have not arrived", () => {
    const tree = render({ status: "loading", rows: [] });
    const status = byTestId(tree, "command-panel-status");
    expect(status === undefined ? "" : textOf(status)).toBe(COPY.loading);
  });

  it("only claims there is no match once the host has answered", () => {
    const pending = render({ status: "loading", rows: [], model: withQuery(modelFor("navigate"), "zzz") });
    const pendingStatus = byTestId(pending, "command-panel-status");
    expect(pendingStatus === undefined ? "" : textOf(pendingStatus)).toBe(COPY.loading);

    const answered = render({ status: "ready", rows: [], model: withQuery(modelFor("navigate"), "zzz") });
    const answeredStatus = byTestId(answered, "command-panel-status");
    expect(answeredStatus === undefined ? "" : textOf(answeredStatus)).toBe(COPY.noResults);
  });

  it("keeps the mode's own empty sentence for an answered empty list", () => {
    const tree = render({ status: "ready", rows: [] });
    const status = byTestId(tree, "command-panel-status");
    expect(status === undefined ? "" : textOf(status)).toBe(COPY.empty.navigate);
  });

  it("reports a failed read as an alert rather than a polite status", () => {
    const tree = render({ status: "error", rows: [], message: "文件索引不可用" });
    const status = byTestId(tree, "command-panel-status");
    expect(status === undefined ? "" : textOf(status)).toBe("文件索引不可用");
    expect(status?.props.role).toBe("alert");
  });
});

describe("panel combobox semantics", () => {
  it("claims the query field's page keys bare, chords included out", () => {
    // The cursor moves on the unmodified page key only, so the claim on the
    // global page-key routing is "bare": the Shift chord (the session list)
    // and Ctrl/Meta page strokes stay with the global layer instead of dying
    // in this field.
    const tree = render({ status: "ready", rows: ROWS });
    const input = byTestId(tree, "command-panel-query");
    expect(input?.props["data-page-keys"]).toBe("bare");
  });

  it("points the field at the highlighted row so a screen reader follows the cursor", () => {
    const model = { ...modelFor("navigate"), highlight: 1 };
    const tree = render({ status: "ready", rows: ROWS, model });
    const input = byTestId(tree, "command-panel-query");
    const list = byTestId(tree, "command-panel-list");
    const options = findAll(tree, n => n.props.role === "option");

    expect(input?.props.role).toBe("combobox");
    expect(input?.props["aria-expanded"]).toBe(true);
    expect(input?.props["aria-controls"]).toBe(list?.props.id);
    expect(options).toHaveLength(2);
    expect(input?.props["aria-activedescendant"]).toBe(options[1]?.props.id);
    expect(options[0]?.props.id).not.toBe(options[1]?.props.id);
  });

  it("collapses the combobox when no list is shown", () => {
    const tree = render({ status: "ready", rows: [] });
    const input = byTestId(tree, "command-panel-query");
    expect(input?.props["aria-expanded"]).toBe(false);
    expect(input?.props["aria-activedescendant"]).toBeUndefined();
  });
});

const FILE_ROWS: readonly PanelRow[] = [
  { key: "file:a", label: "docs/a.md", name: "a.md", kind: "file", action: { kind: "insert-path", absolutePath: "/w/docs/a.md" } },
  { key: "file:b", label: "docs/b.md", name: "b.md", kind: "file", action: { kind: "insert-path", absolutePath: "/w/docs/b.md" } },
];

const DIRECTORY_ROWS: readonly PanelRow[] = [
  { key: "file:docs", label: "docs/", name: "docs", kind: "directory", action: { kind: "insert-path", absolutePath: "/w/docs/" } },
];

interface MountedView {
  readonly window: JSDOM["window"];
  readonly store: ReturnType<typeof createPanelStore>;
  readonly input: { readonly focus: ReturnType<typeof vi.fn> };
  readonly calls: Record<string, ReturnType<typeof vi.fn>>;
  tree(): Node;
  unmount(): void;
}

/**
 * Render the view through a hook-aware stand-in.
 *
 * The existing renderer answers hooks once, which is enough for a static tree.
 * The menu is the first state the view owns itself, so this one keeps hook slots
 * across renders and lets a test dispatch the window keydowns the capture
 * listener installed.
 */
function mountView(patch: Partial<PanelSnapshot>): MountedView {
  const { window } = new JSDOM("<!doctype html><html><body></body></html>");
  const store = createPanelStore();
  store.set({ open: true, ...patch });

  const input = { focus: vi.fn() };
  const calls: Record<string, ReturnType<typeof vi.fn>> = {
    move: vi.fn(),
    highlight: vi.fn(),
    setQuery: vi.fn(),
    backspaceToNavigate: vi.fn(() => false),
    acceptActive: vi.fn(),
    acceptFirst: vi.fn(),
    treeUp: vi.fn(),
    treeInto: vi.fn(),
    revealActive: vi.fn(),
    openInSidebar: vi.fn(),
    accept: vi.fn(),
    dismiss: vi.fn(),
    back: vi.fn(),
    switchMode: vi.fn(),
    revealRow: vi.fn(),
    openRowInSidebar: vi.fn(),
    enterRow: vi.fn(),
    copyRowPath: vi.fn(),
  };
  const state: unknown[] = [];
  const effects: Array<{ deps?: readonly unknown[]; cleanup?: () => void }> = [];
  const memos: Array<{ deps: readonly unknown[]; value: unknown }> = [];
  const refs: Array<{ current: unknown }> = [];
  let slot = 0;
  let tree: Node = node("#empty", {}, []);
  let unmounted = false;

  const sameDeps = (left?: readonly unknown[], right?: readonly unknown[]): boolean =>
    left !== undefined &&
    right !== undefined &&
    left.length === right.length &&
    left.every((value, index) => Object.is(value, right[index]));

  const React = {
    createElement: (type: unknown, props?: unknown, ...children: unknown[]) => {
      if (type === "input" && typeof props === "object" && props !== null) {
        const ref = (props as { readonly ref?: { current: unknown } }).ref;
        if (ref !== undefined) ref.current = input;
      }
      return node(type, (props ?? null) as Record<string, unknown> | null, children);
    },
    useState: (initial: unknown) => {
      const index = slot;
      slot += 1;
      if (!(index in state)) state[index] = typeof initial === "function" ? (initial as () => unknown)() : initial;
      const set = (next: unknown): void => {
        const value = typeof next === "function" ? (next as (previous: unknown) => unknown)(state[index]) : next;
        if (Object.is(value, state[index])) return;
        state[index] = value;
        render();
      };
      return [state[index], set];
    },
    useEffect: (effect: () => void | (() => void), deps?: readonly unknown[]) => {
      const index = slot;
      slot += 1;
      const previous = effects[index];
      if (previous !== undefined && sameDeps(previous.deps, deps)) return;
      previous?.cleanup?.();
      effects[index] = { deps, cleanup: effect() ?? undefined };
    },
    useMemo: (factory: () => unknown, deps: readonly unknown[]) => {
      const index = slot;
      slot += 1;
      const previous = memos[index];
      if (previous !== undefined && sameDeps(previous.deps, deps)) return previous.value;
      const value = factory();
      memos[index] = { deps, value };
      return value;
    },
    useRef: (initial: unknown) => {
      const index = slot;
      slot += 1;
      refs[index] ??= { current: initial };
      return refs[index];
    },
    useSyncExternalStore: (_subscribe: unknown, getSnapshot: () => unknown) => getSnapshot(),
  } as unknown as ReactSlice;

  const verbs = {
    ...calls,
    modeText: () => ({ placeholder: COPY.placeholder.navigate, empty: COPY.empty.navigate }),
    treeActive: () => true,
    crumbLabel: () => null,
    shortcutKey: () => false,
  } as unknown as PanelVerbs;

  const view = createPanelView({
    React,
    dom: { createPortal: child => child },
    primitives: {
      useModalLayer: noop,
      observeComposition: () => ({ guards: () => false, dispose: noop }),
    },
    store,
    copy: COPY,
    document: window.document,
    ...verbs,
  });

  function render(): void {
    if (unmounted) return;
    slot = 0;
    tree = view({}) as Node;
  }

  render();

  return {
    window,
    store,
    input,
    calls,
    tree: () => tree,
    unmount: () => {
      unmounted = true;
      for (const effect of effects) effect?.cleanup?.();
    },
  };
}

function rowNodes(view: MountedView): Node[] {
  return findAll(view.tree(), n => n.props["data-dcp-row"] !== undefined);
}

function menuItems(view: MountedView): Node[] {
  return findAll(view.tree(), n => n.props["data-dcp-menu-item"] !== undefined);
}

function menuLabels(view: MountedView): string[] {
  return menuItems(view).map(textOf);
}

function rightClick(view: MountedView, target: Node, extra: Record<string, unknown> = {}): void {
  const handler = target.props.onContextMenu as ((event: unknown) => void) | undefined;
  handler?.({
    clientX: 120,
    clientY: 240,
    preventDefault: noop,
    stopPropagation: noop,
    ...extra,
  });
}

function press(view: MountedView, key: string, extra: Record<string, unknown> = {}): void {
  view.window.dispatchEvent(
    new view.window.KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...extra }),
  );
}

function clickItem(view: MountedView, index: number): void {
  const item = menuItems(view)[index];
  if (item === undefined) throw new Error(`menu item ${String(index)} is missing`);
  (item.props.onClick as () => void)();
}

function activeItemIndex(view: MountedView): number {
  return menuItems(view).findIndex(item => item.props["data-active"] === "true");
}

describe("row context menu", () => {
  it("opens four file actions on the row the pointer named, without moving the highlight", () => {
    const h = mountView({ status: "ready", rows: FILE_ROWS, model: { ...modelFor("navigate"), highlight: 1 } });
    const first = rowNodes(h)[0];
    if (first === undefined) throw new Error("file row is missing");

    rightClick(h, first);

    expect(menuLabels(h)).toEqual(["插入路径到输入框", "打开文件面板", "右侧栏预览", "复制路径"]);
    expect(h.store.getSnapshot().model.highlight).toBe(1);

    clickItem(h, 0);
    expect(h.calls.accept).toHaveBeenCalledWith(FILE_ROWS[0]);
    h.unmount();
  });

  it("offers a directory only entering it and copying its path", () => {
    const h = mountView({ status: "ready", rows: DIRECTORY_ROWS });
    const directory = rowNodes(h)[0];
    if (directory === undefined) throw new Error("directory row is missing");

    rightClick(h, directory);

    expect(menuLabels(h)).toEqual(["进入目录", "复制路径"]);
    clickItem(h, 0);
    expect(h.calls.enterRow).toHaveBeenCalledWith(DIRECTORY_ROWS[0]);
    h.unmount();
  });

  it("treats Escape as closing the menu only and hands focus back to the field", () => {
    const h = mountView({ status: "ready", rows: FILE_ROWS });
    const first = rowNodes(h)[0];
    if (first === undefined) throw new Error("file row is missing");
    rightClick(h, first);
    expect(menuItems(h)).toHaveLength(4);
    h.input.focus.mockClear();

    press(h, "Escape");

    expect(menuItems(h)).toHaveLength(0);
    expect(h.store.getSnapshot().open).toBe(true);
    expect(h.calls.back).not.toHaveBeenCalled();
    expect(h.calls.dismiss).not.toHaveBeenCalled();
    expect(h.input.focus).toHaveBeenCalledTimes(1);
    h.unmount();
  });

  it("opens on Shift+F10 and moves the menu highlight without moving the list cursor", () => {
    const h = mountView({ status: "ready", rows: FILE_ROWS, model: { ...modelFor("navigate"), highlight: 0 } });

    press(h, "F10", { shiftKey: true });
    expect(menuLabels(h)).toHaveLength(4);
    expect(activeItemIndex(h)).toBe(0);

    press(h, "ArrowDown");
    expect(activeItemIndex(h)).toBe(1);
    expect(h.store.getSnapshot().model.highlight).toBe(0);
    expect(h.calls.move).not.toHaveBeenCalled();

    press(h, "Enter");
    expect(h.calls.revealRow).toHaveBeenCalledWith(FILE_ROWS[0]);
    expect(menuItems(h)).toHaveLength(0);
    h.unmount();
  });

  it("opens on the ContextMenu key and leaves modified keyboard combos to the host", () => {
    const h = mountView({ status: "ready", rows: FILE_ROWS });

    press(h, "ContextMenu");
    expect(menuLabels(h)).toHaveLength(4);
    press(h, "Escape");
    expect(menuItems(h)).toHaveLength(0);

    press(h, "F10", { shiftKey: true, ctrlKey: true });
    expect(menuItems(h)).toHaveLength(0);
    press(h, "ContextMenu", { shiftKey: true });
    expect(menuItems(h)).toHaveLength(0);

    // Ctrl+click is a right click on macOS, so the pointer gesture keeps it.
    const first = rowNodes(h)[0];
    if (first === undefined) throw new Error("file row is missing");
    rightClick(h, first, { ctrlKey: true });
    expect(menuLabels(h)).toHaveLength(4);
    h.unmount();
  });

  it("does not open on a workspace or session row", () => {
    const workspace: PanelRow = {
      key: "workspace:one",
      label: "工作区一",
      action: { kind: "drill", scope: { kind: "workspace", workspaceId: "ws-one" }, title: "工作区一" },
    };
    const session: PanelRow = {
      key: "session:one",
      label: "会话一",
      action: { kind: "open-session", sessionId: "sess-one" },
    };
    const h = mountView({ status: "ready", rows: [workspace, session] });
    for (const row of rowNodes(h)) rightClick(h, row);
    expect(menuItems(h)).toHaveLength(0);
    h.unmount();
  });
});
