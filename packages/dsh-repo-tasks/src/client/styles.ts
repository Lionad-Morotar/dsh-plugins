/**
 * The action's stylesheet, installed once per document.
 *
 * The rules live in `RepoTasksAction.module.css` and are imported as text: a
 * template literal here would ship verbatim because the bundler cannot minify
 * a string, so the file is read and squeezed by the build instead. Every
 * selector there is scoped under this plugin's wrapper data attribute, which
 * is what keeps these class names from leaking into the host page.
 */
import css from "./RepoTasksAction.module.css";

import { PACKAGE_NAME } from "../shared.ts";

const STYLE_ATTRIBUTE = "data-plugin-css";

const STYLE_ID = `${PACKAGE_NAME}/action.css`;

/**
 * Install the stylesheet if this document does not have it yet.
 *
 * The desktop applies a client plugin twice on one host process, so a second
 * call meets the element this one appended and returns it.
 * @param doc - document to install into; defaults to the global one.
 * @returns the style element, or undefined outside a browser.
 */
export function ensureActionStyles(
  doc: Document | undefined = typeof document === "undefined" ? undefined : document,
): HTMLStyleElement | undefined {
  if (doc === undefined) return undefined;
  const existing = doc.querySelector<HTMLStyleElement>(`style[${STYLE_ATTRIBUTE}="${STYLE_ID}"]`);
  if (existing !== null) return existing;
  const style = doc.createElement("style");
  style.setAttribute(STYLE_ATTRIBUTE, STYLE_ID);
  style.textContent = css;
  doc.head.appendChild(style);
  return style;
}

/** The wrapper attribute every rule in the stylesheet is scoped under. */
export const SCOPE_ATTRIBUTE = "data-repo-tasks";

/** Class names mirroring the jobs header list naming. */
export const classes = {
  trigger: "trigger",
  activitySlot: "activitySlot",
  compactIcon: "compactIcon",
  textModeActivity: "textModeActivity",
  count: "count",
  menu: "menu",
  menuBody: "menuBody",
  sectionHeader: "sectionHeader",
  localError: "localError",
  sectionToggle: "sectionToggle",
  sectionClear: "sectionClear",
  sectionChevron: "sectionChevron",
  sectionChevronOpen: "sectionChevronOpen",
  item: "item",
  rowLine: "rowLine",
  rowLineLive: "rowLineLive",
  row: "row",
  rowSettled: "rowSettled",
  rowStatic: "rowStatic",
  rowDot: "rowDot",
  main: "main",
  primary: "primary",
  secondary: "secondary",
  kind: "kind",
  treeNode: "treeNode",
  treeHeader: "treeHeader",
  treeLabel: "treeLabel",
  treeBadge: "treeBadge",
  treeRunning: "treeRunning",
  treeChildren: "treeChildren",
  searchRow: "searchRow",
  searchIcon: "searchIcon",
  searchInput: "searchInput",
  searchClear: "searchClear",
  searchCount: "searchCount",
  hit: "hit",
  pin: "pin",
  pinActive: "pinActive",
  label: "label",
  command: "command",
  status: "status",
  duration: "duration",
  chevronBox: "chevronBox",
  chevron: "chevron",
  chevronOpen: "chevronOpen",
  start: "start",
  stop: "stop",
  stopArmed: "stopArmed",
  stopLabel: "stopLabel",
  stopFailed: "stopFailed",
  panel: "panel",
  notice: "notice",
  noticeError: "noticeError",
  empty: "empty",
} as const;
