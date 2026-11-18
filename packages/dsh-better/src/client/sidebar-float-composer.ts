/**
 * Keep the host's composer whole while the floating right panel shares its row.
 *
 * The panel is a card over the conversation, so every pixel of its width is a
 * pixel the composer loses. Padding alone is not enough: a card dragged to 860px
 * in a 1600px window leaves the input under 400px, where its model row, quota
 * strips and send button fold into a stack nobody can read. Width taken for the
 * card therefore has a ceiling, and the ceiling is the composer's own floor.
 *
 * Both numbers are geometry, not taste. The host centers the composer card in its
 * column with 16px of clearance on either side, so the card is 32px narrower than
 * the column it sits in. The panel's left edge has to clear the card's right edge
 * by `GAP`, which makes the largest card width the column can afford:
 *
 *     ceiling = column - MIN_COMPOSER - 2 * HALF_CLEARANCE - GAP
 *
 * The write goes through the layout store rather than the panel's own `width`:
 * the docking kit inside the panel translates its tab strip and pane body by the
 * store's number, so a CSS width leaves those two at the old offset and clips
 * both off the right edge of the card.
 */
const FRAME = "[data-better-floatbar]";
const PANEL = "[data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen'])";
const SEAT = "[data-conversation-content] [data-composer-seat]";
const GAP = 8;

/**
 * The narrowest composer worth keeping whole.
 *
 * The host sizes its chat column with `clamp(680px, 64%, 920px)` and caps the
 * card 32px above that, so 680 is the width the composer was designed to survive
 * at. Measured in the running client, the toolbar row folds under about 476px and
 * the quota readout folds earlier than that; 680 keeps both whole.
 */
const MIN_COMPOSER = 680;

/** Half the clearance the host keeps between the composer card and its column. */
const HALF_CLEARANCE = 16;

/** The narrowest card the panel may be squeezed to; the host clamps its own store at the same number. */
const MIN_PANEL = 300;

/** The layout-store write that changes the panel's width for every surface that draws it. */
export interface ComposerLayoutSink {
  setRightbar?(px: number): void;
}

/** What this run wrote onto the seat, so a later pass can hand it back exactly. */
interface Applied {
  readonly seat: HTMLElement;
  readonly seatValue: string;
  readonly seatPriority: string;
  /** The padding this run owns, or undefined when the seat is untouched. */
  padding?: string;
}

function visible(element: HTMLElement, view: Window): boolean {
  if (element.closest('[hidden], [aria-hidden="true"]') !== null) return false;
  if (element.getClientRects().length === 0) return false;
  const style = view.getComputedStyle(element);
  return style.display !== "none" && style.visibility !== "hidden" && style.visibility !== "collapse";
}

/**
 * Install composer-only clearance and restore the host's own geometry on disposal.
 * @param doc - The document containing the host frame.
 * @param layout - The layout store write that resizes the panel; without it the
 *   panel keeps its width and only the composer is moved.
 * @returns A disposer for the observers, event listeners, and inline padding.
 */
export function installSidebarFloatComposer(doc: Document, layout?: ComposerLayoutSink): () => void {
  const view = doc.defaultView;
  if (view === null || typeof view.ResizeObserver !== "function") return () => {};

  let applied: Applied | undefined;
  let frameRequest: number | undefined;
  let observedSeat: HTMLElement | undefined;
  let observedPanel: HTMLElement | undefined;
  let disposed = false;
  let holding = false;
  let releaseTimer: number | undefined;
  const pointers = new Set<number>();

  // The panel's own width, as opposed to the one this run narrows it to. It is
  // what opening the panel again should reproduce, so it survives until the run
  // that narrowed it ends.
  let preference: number | undefined;
  // The width this run last wrote, so a value on screen that is not this one is
  // recognised as someone else's (a drag) and becomes the new preference.
  let written: number | undefined;
  // A drag in progress owns the width; the ceiling must not fight the pointer.
  let dragging = false;

  const releasePadding = (record: Applied): void => {
    if (record.padding === undefined) return;
    if (record.seat.style.getPropertyValue("padding-right") !== record.padding) return;
    if (record.seatValue === "") record.seat.style.removeProperty("padding-right");
    else record.seat.style.setProperty("padding-right", record.seatValue, record.seatPriority);
    record.padding = undefined;
  };

  const restore = (): void => {
    if (applied === undefined) return;
    releasePadding(applied);
    applied = undefined;
  };

  /** Hand the panel its own width back once no composer shares its row. */
  const releaseWidth = (): void => {
    const width = preference;
    const mine = written;
    preference = undefined;
    written = undefined;
    if (width === undefined || mine === undefined) return;
    if (Math.abs(width - mine) < 1) return;
    layout?.setRightbar?.(width);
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
    if (disposed || holding) return;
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
      releaseWidth();
      return;
    }
    const input = seat.getBoundingClientRect();
    if (input.width <= 0) {
      restore();
      releaseWidth();
      return;
    }

    const current = Math.round(panel.getBoundingClientRect().width);
    if (!dragging && written !== undefined && Math.abs(current - written) > 1) {
      // Someone else moved the panel: a drag, a remembered width, or the store
      // restoring one. That number is the preference from now on.
      preference = current;
      written = undefined;
    }
    preference ??= current;

    const ceiling = Math.max(0, Math.floor(input.width - MIN_COMPOSER - HALF_CLEARANCE * 2 - GAP));
    if (ceiling > 0 && typeof layout?.setRightbar === "function") {
      // The floor belongs to the ceiling, not to the target: a card the reader
      // made narrower stays narrow, and the host clamps anything under its own
      // minimum anyway. A drag is measured against the ceiling alone, so pulling
      // past it stops at the wall instead of snapping back to the old preference.
      const limit = Math.max(MIN_PANEL, ceiling);
      const target = Math.min(dragging ? current : preference, limit);
      written = target;
      if (Math.abs(current - target) > 1) layout.setRightbar(target);
    }

    if (applied?.seat !== seat) {
      restore();
      applied = {
        seat,
        seatValue: seat.style.getPropertyValue("padding-right"),
        seatPriority: seat.style.getPropertyPriority("padding-right"),
      };
    }
    const sidebar = panel.getBoundingClientRect();
    // A width just written has not reached the panel's box yet; the store is
    // synchronous but the frame that draws it is not, so the number this run
    // asked for is the one the padding has to answer to.
    const left = written === undefined ? sidebar.left : input.right - written;
    if (left >= input.right || sidebar.right <= input.left || sidebar.bottom <= input.top || sidebar.top >= input.bottom) {
      releasePadding(applied);
      return;
    }
    const wanted = input.right - left + GAP - HALF_CLEARANCE;
    const reserve = Math.max(0, input.width - MIN_COMPOSER - HALF_CLEARANCE * 2);
    const padding = `${Math.ceil(Math.min(Math.max(0, wanted), reserve))}px`;
    applied.padding = padding;
    if (seat.style.getPropertyValue("padding-right") !== padding) seat.style.setProperty("padding-right", padding);
  };

  const schedule = (): void => {
    if (!disposed && frameRequest === undefined) frameRequest = view.requestAnimationFrame(update);
  };
  const releaseAfter = (delay: number): void => {
    if (releaseTimer !== undefined) view.clearTimeout(releaseTimer);
    releaseTimer = view.setTimeout(() => {
      releaseTimer = undefined;
      if (pointers.size !== 0) return;
      holding = false;
      schedule();
    }, delay);
  };
  const onScroll = (event: Event): void => {
    const target = event.target;
    if (!(target instanceof view.Node)) return;
    if ((observedSeat !== undefined && target.contains(observedSeat))
      || (observedPanel !== undefined && target.contains(observedPanel))) schedule();
  };
  // A dismiss handler may close the panel in pointerdown capture, before click.
  const onPointerDown = (event: PointerEvent): void => {
    const target = event.target as Element | null;
    // A width handle is a drag, not a dismiss: the pointer keeps moving the
    // geometry, so the pass that follows it must keep running.
    if (target?.closest?.("[data-side]") != null) {
      dragging = true;
      pointers.add(event.pointerId);
      return;
    }
    if (!holding && target?.closest?.("[data-sidebar-right-panel]") == null
      && applied === undefined && !target?.closest?.("[data-composer-seat]")) return;
    if (releaseTimer !== undefined) view.clearTimeout(releaseTimer);
    releaseTimer = undefined;
    holding = true;
    pointers.add(event.pointerId);
  };
  const onPointerUp = (event: PointerEvent): void => {
    if (!pointers.delete(event.pointerId) || pointers.size !== 0) return;
    const wasDragging = dragging;
    dragging = false;
    if (wasDragging) schedule();
    // The width the reader settled on wins over the one this run remembered.
    preference = undefined;
    written = undefined;
    // A click normally follows pointerup. Leave time for delayed touch clicks too.
    releaseAfter(750);
  };
  const onPointerCancel = (event: PointerEvent): void => {
    if (!pointers.delete(event.pointerId) || pointers.size !== 0) return;
    dragging = false;
    preference = undefined;
    written = undefined;
    releaseAfter(0);
  };
  const onClick = (event: MouseEvent): void => {
    if (holding && pointers.size === 0 && event.detail !== 0) releaseAfter(0);
  };
  const onBlur = (): void => {
    if (!holding) return;
    pointers.clear();
    dragging = false;
    releaseAfter(0);
  };
  const resize = new view.ResizeObserver(schedule);
  const relevant = `${FRAME}, [data-sidebar-right-panel], [data-conversation-content], [data-composer-seat]`;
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
    attributeFilter: ["data-better-floatbar", "data-sidebar-right-panel", "data-sidebar-right-open", "hidden", "aria-hidden"],
  });
  view.addEventListener("resize", schedule);
  doc.addEventListener("scroll", onScroll, true);
  view.addEventListener("pointerdown", onPointerDown, true);
  view.addEventListener("pointerup", onPointerUp, true);
  view.addEventListener("pointercancel", onPointerCancel, true);
  view.addEventListener("click", onClick, true);
  view.addEventListener("blur", onBlur);
  schedule();

  return () => {
    if (disposed) return;
    disposed = true;
    if (frameRequest !== undefined) view.cancelAnimationFrame(frameRequest);
    if (releaseTimer !== undefined) view.clearTimeout(releaseTimer);
    if (applied !== undefined) releasePadding(applied);
    applied = undefined;
    releaseWidth();
    mutation.disconnect();
    resize.disconnect();
    view.removeEventListener("resize", schedule);
    doc.removeEventListener("scroll", onScroll, true);
    view.removeEventListener("pointerdown", onPointerDown, true);
    view.removeEventListener("pointerup", onPointerUp, true);
    view.removeEventListener("pointercancel", onPointerCancel, true);
    view.removeEventListener("click", onClick, true);
    view.removeEventListener("blur", onBlur);
  };
}
