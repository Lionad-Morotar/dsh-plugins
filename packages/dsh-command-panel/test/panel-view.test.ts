/**
 * What the open panel tells the reader while rows are still on their way, and
 * how a screen reader follows the highlighted row.
 *
 * The view is rendered through a tree-capturing React stand-in: the component
 * only calls hooks that a plain function can answer, so the assertions read the
 * exact element tree instead of pulling react-dom into a package that has none.
 */
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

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
