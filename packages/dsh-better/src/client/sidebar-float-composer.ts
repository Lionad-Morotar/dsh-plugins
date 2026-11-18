/**
 * Keep the floating right panel off the composer.
 *
 * The panel is a card over the conversation, so it shares rows with whatever the
 * bottom of the column is showing. Two ways out of that, and only one of them
 * survives being resized: squeezing the composer (it reflows its model row, its
 * quota strips and its send button into a column) or capping the panel (the
 * width handle stops moving, which reads as a broken handle). The card gives up
 * rows instead: when it would cross the composer, its bottom edge rises to sit
 * just above the composer's block, exactly like the terminal dock.
 *
 * What counts as the composer is the whole bottom stack, not the input card: the
 * usage strip, the running-task card and the input panel are one bottom-anchored
 * group, and clearing only the input panel left the card's corner inside that
 * stack. The stack has no marker of its own, so it is found by shape: climb
 * while the ancestor still ends at the seat's bottom and stays too short to be
 * the page's scroll body.
 */
const FRAME = "[data-better-floatbar]";
const PANEL = "[data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen'])";
const SEAT = "[data-conversation-content] [data-composer-seat]";
const CARD = "[data-composer-card]";
const DOCK = '[data-dock-visible="true"]';
const GAP = 8;

/** The variable the float sheet reads for the card's bottom inset. */
const CLEAR = "--dsh-better-float-clear";

/** What this run wrote onto the panel, so a later pass can hand it back. */
interface Applied {
  readonly panel: HTMLElement;
  readonly value: string;
}

function visible(element: HTMLElement, view: Window): boolean {
  if (element.closest('[hidden], [aria-hidden="true"]') !== null) return false;
  if (element.getClientRects().length === 0) return false;
  const style = view.getComputedStyle(element);
  return style.display !== "none" && style.visibility !== "hidden" && style.visibility !== "collapse";
}

/**
 * The viewport y the card has to end above.
 *
 * Starts at the composer seat and climbs while an ancestor shares the seat's
 * bottom (within 8px) and is short enough to be a stack rather than the page.
 * The terminal dock, when open, sits above the composer and is cleared too, so
 * the two cards never overlap each other.
 * @param seat - the composer seat of the visible conversation.
 * @param doc - the document holding both surfaces.
 * @returns the highest edge either surface needs, or undefined without a seat.
 */
function clearanceTop(seat: HTMLElement, doc: Document): number | undefined {
  const slot = seat.getBoundingClientRect();
  if (slot.height <= 0) return undefined;
  const limit = (doc.defaultView?.innerHeight ?? slot.bottom) * 0.8;
  let top = slot.top;
  let node: Element | null = seat.parentElement;
  for (let hop = 0; hop < 6 && node !== null && node !== doc.body; hop += 1) {
    const box = node.getBoundingClientRect();
    if (box.height === 0) {
      node = node.parentElement;
      continue;
    }
    if (Math.abs(box.bottom - slot.bottom) > 8 || box.height > limit) break;
    top = box.top;
    node = node.parentElement;
  }
  for (const dock of doc.querySelectorAll<HTMLElement>(DOCK)) {
    if (!visible(dock, doc.defaultView as Window)) continue;
    const box = dock.getBoundingClientRect();
    if (box.height > 0) top = Math.min(top, box.top);
  }
  return top;
}

/**
 * Install composer clearance for the floating panel and give the rows back on disposal.
 * @param doc - The document containing the host frame.
 * @returns A disposer for the observers, event listeners, and inline variable.
 */
export function installSidebarFloatComposer(doc: Document): () => void {
  const view = doc.defaultView;
  if (view === null || typeof view.ResizeObserver !== "function") return () => {};

  let applied: Applied | undefined;
  let frameRequest: number | undefined;
  let observedSeat: HTMLElement | undefined;
  let observedPanel: HTMLElement | undefined;
  let disposed = false;

  const restore = (): void => {
    if (applied === undefined) return;
    if (applied.panel.style.getPropertyValue(CLEAR) === applied.value) applied.panel.style.removeProperty(CLEAR);
    applied = undefined;
  };

  const observe = (seat?: HTMLElement, panel?: HTMLElement): void => {
    if (seat === observedSeat && panel === observedPanel) return;
    resize.disconnect();
    observedSeat = seat;
    observedPanel = panel;
    if (seat !== undefined) resize.observe(seat);
    if (panel !== undefined) resize.observe(panel);
  };

  const update = (): void => {
    frameRequest = undefined;
    if (disposed) return;
    let seat: HTMLElement | undefined;
    let panel: HTMLElement | undefined;
    for (const frame of doc.querySelectorAll<HTMLElement>(FRAME)) {
      const currentPanel = Array.from(frame.querySelectorAll<HTMLElement>(PANEL)).find(element => visible(element, view));
      const currentSeat = Array.from(frame.querySelectorAll<HTMLElement>(SEAT)).find(element => {
        const content = element.closest("[data-conversation-content]");
        return content?.parentElement?.closest("[data-conversation-content]") == null && visible(element, view);
      });
      if (currentPanel !== undefined && currentSeat !== undefined) {
        seat = currentSeat;
        panel = currentPanel;
        break;
      }
    }
    observe(seat, panel);
    if (seat === undefined || panel === undefined) {
      restore();
      return;
    }

    const top = clearanceTop(seat, doc);
    const box = panel.getBoundingClientRect();
    const card = seat.querySelector<HTMLElement>(CARD)?.getBoundingClientRect() ?? seat.getBoundingClientRect();
    // Only a card that shares columns with the composer has to give up rows: a
    // panel narrow enough to sit clear of the card keeps the full height.
    const shares = box.left < card.right && box.right > card.left;
    if (top === undefined || !shares) {
      restore();
      return;
    }
    const value = `${Math.max(0, Math.round(view.innerHeight - top + GAP))}px`;
    if (applied?.panel !== panel) {
      restore();
      applied = { panel, value };
    } else {
      (applied as { value: string }).value = value;
    }
    if (panel.style.getPropertyValue(CLEAR) !== value) panel.style.setProperty(CLEAR, value);
  };

  const schedule = (): void => {
    if (!disposed && frameRequest === undefined) frameRequest = view.requestAnimationFrame(update);
  };
  const onScroll = (event: Event): void => {
    const target = event.target;
    if (!(target instanceof view.Node)) return;
    if ((observedSeat !== undefined && target.contains(observedSeat))
      || (observedPanel !== undefined && target.contains(observedPanel))) schedule();
  };
  const resize = new view.ResizeObserver(schedule);
  const relevant = `${FRAME}, [data-sidebar-right-panel], [data-conversation-content], [data-composer-seat], ${DOCK}`;
  const mutation = new view.MutationObserver(records => {
    const changed = records.some(record => record.type === "attributes"
      || [...record.addedNodes, ...record.removedNodes].some(node => {
        if (node.nodeType !== 1) return false;
        const element = node as Element;
        return element.matches(relevant) || element.querySelector(relevant) !== null;
      }));
    if (changed) schedule();
  });
  mutation.observe(doc.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["data-better-floatbar", "data-sidebar-right-panel", "data-sidebar-right-open", "data-dock-visible", "hidden", "aria-hidden"],
  });
  view.addEventListener("resize", schedule);
  doc.addEventListener("scroll", onScroll, true);
  schedule();

  return () => {
    if (disposed) return;
    disposed = true;
    if (frameRequest !== undefined) view.cancelAnimationFrame(frameRequest);
    restore();
    mutation.disconnect();
    resize.disconnect();
    view.removeEventListener("resize", schedule);
    doc.removeEventListener("scroll", onScroll, true);
  };
}
