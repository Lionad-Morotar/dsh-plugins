/**
 * DOM construction, positioning, and selection seeding for the search panel.
 */
import type { SearchMessages } from "../i18n.ts";

export interface PanelElements {
  readonly root: HTMLElement;
  readonly input: HTMLInputElement;
  readonly clearButton: HTMLButtonElement;
  readonly wholeWordButton: HTMLButtonElement;
  readonly countLabel: HTMLElement;
  readonly countCurrent: HTMLElement;
  readonly countTotal: HTMLElement;
  readonly prevButton: HTMLButtonElement;
  readonly nextButton: HTMLButtonElement;
  readonly statusLabel: HTMLElement;
}

export interface PanelDomCallbacks {
  readonly isRegex: () => boolean;
  readonly isCaseSensitive: () => boolean;
  readonly isWholeWord: () => boolean;
  readonly onInput: () => void;
  readonly onClear: () => void;
  readonly onInputKeydown: (event: KeyboardEvent) => void;
  readonly onToggleRegex: () => void;
  readonly onToggleCase: () => void;
  readonly onToggleWholeWord: () => void;
  readonly onStep: (delta: 1 | -1) => void;
  readonly onClose: () => void;
}

function svgIcon(doc: Document, path: string, size = 16): SVGSVGElement {
  const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.6");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const shape = doc.createElementNS("http://www.w3.org/2000/svg", "path");
  shape.setAttribute("d", path);
  svg.append(shape);
  return svg;
}

function createNavButton(
  doc: Document,
  label: string,
  path: string,
  navKind: "previous" | "next",
  testId: string,
  run: () => void,
): HTMLButtonElement {
  const button = doc.createElement("button");
  button.type = "button";
  button.setAttribute("data-chat-search-nav", navKind);
  button.setAttribute("data-testid", testId);
  button.setAttribute("aria-label", label);
  button.title = label;
  button.append(svgIcon(doc, path));
  button.addEventListener("click", run);
  return button;
}

/** Build the single-row search panel DOM with semantic landmarks and test ids. */
export function buildPanelDom(
  doc: Document,
  msg: SearchMessages,
  callbacks: PanelDomCallbacks,
): PanelElements {
  const root = doc.createElement("div");
  root.setAttribute("data-chat-search-panel", "");
  root.setAttribute("data-testid", "chat-search-panel");
  root.setAttribute("role", "search");
  root.setAttribute("aria-label", msg.searchLandmark);
  root.setAttribute("data-page-keys", "bare");
  root.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      callbacks.onClose();
    }
  });

  const row = doc.createElement("div");
  row.setAttribute("data-chat-search-row", "");

  const field = doc.createElement("div");
  field.setAttribute("data-chat-search-field", "");

  const input = doc.createElement("input");
  input.type = "search";
  input.setAttribute("data-chat-search-input", "");
  input.setAttribute("data-testid", "chat-search-input");
  input.setAttribute("data-page-keys", "bare");
  input.setAttribute("aria-label", msg.searchLabel);
  input.setAttribute("placeholder", msg.searchPlaceholder);
  input.setAttribute("autocomplete", "off");
  input.setAttribute("spellcheck", "false");
  input.addEventListener("input", callbacks.onInput);
  input.addEventListener("keydown", callbacks.onInputKeydown);

  const clearButton = doc.createElement("button");
  clearButton.type = "button";
  clearButton.setAttribute("data-chat-search-clear", "");
  clearButton.setAttribute("data-testid", "chat-search-clear");
  clearButton.setAttribute("aria-label", msg.clearInput);
  clearButton.title = msg.clearInput;
  clearButton.tabIndex = -1;
  clearButton.hidden = true;
  clearButton.append(svgIcon(doc, "M 4.5 4.5 L 11.5 11.5 M 11.5 4.5 L 4.5 11.5", 13));
  clearButton.addEventListener("click", callbacks.onClear);

  let wholeWordButton!: HTMLButtonElement;
  const makeToggle = (
    symbol: string,
    label: string,
    testId: string,
    pressed: () => boolean,
    run: () => void,
  ): HTMLButtonElement => {
    const button = doc.createElement("button");
    button.type = "button";
    button.setAttribute("data-chat-search-toggle", "");
    button.setAttribute("data-testid", testId);
    button.textContent = symbol;
    button.setAttribute("aria-label", label);
    button.title = label;
    button.setAttribute("aria-pressed", String(pressed()));
    button.addEventListener("click", () => {
      run();
      button.setAttribute("aria-pressed", String(pressed()));
      const regexOn = callbacks.isRegex();
      wholeWordButton.toggleAttribute("disabled", regexOn);
      wholeWordButton.title = regexOn ? msg.wholeWordDisabled : msg.wholeWordToggle;
    });
    return button;
  };

  const regexBtn = makeToggle(
    ".*",
    msg.regexToggle,
    "chat-search-toggle-regex",
    callbacks.isRegex,
    callbacks.onToggleRegex,
  );
  const caseBtn = makeToggle(
    "Aa",
    msg.caseToggle,
    "chat-search-toggle-case",
    callbacks.isCaseSensitive,
    callbacks.onToggleCase,
  );
  wholeWordButton = makeToggle(
    "ab",
    msg.wholeWordToggle,
    "chat-search-toggle-word",
    callbacks.isWholeWord,
    callbacks.onToggleWholeWord,
  );
  if (callbacks.isRegex()) {
    wholeWordButton.disabled = true;
    wholeWordButton.title = msg.wholeWordDisabled;
  }

  field.append(input, clearButton, regexBtn, caseBtn, wholeWordButton);

  const countLabel = doc.createElement("span");
  countLabel.setAttribute("data-chat-search-count", "");
  countLabel.setAttribute("data-testid", "chat-search-count");
  countLabel.setAttribute("aria-live", "polite");
  countLabel.setAttribute("aria-atomic", "true");
  const countCurrent = doc.createElement("span");
  countCurrent.setAttribute("data-chat-search-current", "");
  const countTotal = doc.createElement("span");
  countTotal.setAttribute("data-chat-search-total", "");
  countLabel.append(countCurrent, countTotal);
  countLabel.hidden = true;

  const divider = doc.createElement("span");
  divider.setAttribute("data-chat-search-divider", "");
  divider.setAttribute("aria-hidden", "true");

  // Up / down chevrons match the vertical transcript scroll direction.
  const prevButton = createNavButton(
    doc,
    msg.prevMatch,
    "M 4 10 L 8 6 L 12 10",
    "previous",
    "chat-search-prev",
    () => callbacks.onStep(-1),
  );
  const nextButton = createNavButton(
    doc,
    msg.nextMatch,
    "M 4 6 L 8 10 L 12 6",
    "next",
    "chat-search-next",
    () => callbacks.onStep(1),
  );

  const closeButton = doc.createElement("button");
  closeButton.type = "button";
  closeButton.setAttribute("data-chat-search-close", "");
  closeButton.setAttribute("data-testid", "chat-search-close");
  closeButton.setAttribute("aria-label", msg.closeLabel);
  closeButton.title = msg.closeTitle;
  closeButton.append(svgIcon(doc, "M 4 4 L 12 12 M 12 4 L 4 12"));
  closeButton.addEventListener("click", callbacks.onClose);

  row.append(field, countLabel, divider, prevButton, nextButton, closeButton);

  const statusLabel = doc.createElement("div");
  statusLabel.setAttribute("data-chat-search-status", "");
  statusLabel.setAttribute("data-testid", "chat-search-status");
  statusLabel.setAttribute("data-tone", "note");
  statusLabel.hidden = true;

  root.append(row, statusLabel);
  return {
    root,
    input,
    clearButton,
    wholeWordButton,
    countLabel,
    countCurrent,
    countTotal,
    prevButton,
    nextButton,
    statusLabel,
  };
}

/** Anchor the panel directly below the conversation header's right corner. */
export function positionPanel(doc: Document, root: HTMLElement): void {
  const anchor =
    doc.querySelector("[data-conversation-header-corner]")
    ?? doc.querySelector("[data-conversation-header]");
  const inset = 16;
  if (anchor === null) {
    root.style.top = `${inset}px`;
    root.style.right = `${inset}px`;
    return;
  }
  const rect = anchor.getBoundingClientRect();
  root.style.top = `${Math.round(rect.bottom + inset / 2)}px`;
  root.style.right = `${Math.max(inset, Math.round(doc.defaultView?.innerWidth ?? 0) - rect.right)}px`;
}

/** Read a non-empty transcript text selection as an initial search query. */
export function selectionSeed(doc: Document, transcriptRoot: HTMLElement | null): string {
  const selection = doc.defaultView?.getSelection?.();
  if (transcriptRoot === null || selection === null || selection === undefined) return "";
  if (selection.rangeCount === 0) return "";
  const range = selection.getRangeAt(0);
  if (!transcriptRoot.contains(range.commonAncestorContainer)) return "";
  const text = selection.toString().split("\n")[0]?.trim() ?? "";
  return text.slice(0, 120);
}

/** Mirror the panel's open state onto the header trigger button. */
export function syncTriggerExpanded(doc: Document, expanded: boolean): void {
  doc.querySelector("[data-chat-search-trigger]")?.setAttribute("aria-expanded", String(expanded));
}
