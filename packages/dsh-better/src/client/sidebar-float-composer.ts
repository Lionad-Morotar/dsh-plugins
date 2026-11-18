/** Keep the host's composer clear of the currently visible floating right panel. */
const FRAME = "[data-better-floatbar]";
const PANEL = "[data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen'])";
const SEAT = "[data-conversation-content] [data-composer-seat]";
const GAP = 8;

interface AppliedPadding {
  readonly seat: HTMLElement;
  readonly value: string;
  readonly priority: string;
  last: string;
}

function visible(element: HTMLElement, view: Window): boolean {
  if (element.closest('[hidden], [aria-hidden="true"]') !== null) return false;
  if (element.getClientRects().length === 0) return false;
  const style = view.getComputedStyle(element);
  return style.display !== "none" && style.visibility !== "hidden" && style.visibility !== "collapse";
}

/**
 * Install composer-only clearance and restore the host's previous padding on disposal.
 * @param doc - The document containing the host frame.
 * @returns A disposer for the observers, event listeners, and inline padding.
 */
export function installSidebarFloatComposer(doc: Document): () => void {
  const view = doc.defaultView;
  if (view === null || typeof view.ResizeObserver !== "function") return () => {};

  let applied: AppliedPadding | undefined;
  let frameRequest: number | undefined;
  let observedSeat: HTMLElement | undefined;
  let observedPanel: HTMLElement | undefined;
  let disposed = false;
  let holding = false;
  let releaseTimer: number | undefined;
  const pointers = new Set<number>();

  const restore = (): void => {
    if (applied === undefined) return;
    if (applied.seat.style.getPropertyValue("padding-right") === applied.last) {
      if (applied.value === "") applied.seat.style.removeProperty("padding-right");
      else applied.seat.style.setProperty("padding-right", applied.value, applied.priority);
    }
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
      return;
    }
    const input = seat.getBoundingClientRect();
    const sidebar = panel.getBoundingClientRect();
    if (sidebar.left >= input.right || sidebar.right <= input.left || sidebar.bottom <= input.top || sidebar.top >= input.bottom) {
      restore();
      return;
    }
    const padding = `${Math.ceil(input.right - sidebar.left + GAP)}px`;
    if (applied?.seat !== seat) {
      restore();
      applied = {
        seat,
        value: seat.style.getPropertyValue("padding-right"),
        priority: seat.style.getPropertyPriority("padding-right"),
        last: padding,
      };
    }
    applied.last = padding;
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
    if (!holding && target?.closest?.("[data-sidebar-right-panel], [data-side]")) return;
    if (!holding && applied === undefined && !target?.closest?.("[data-composer-seat]")) return;
    if (releaseTimer !== undefined) view.clearTimeout(releaseTimer);
    releaseTimer = undefined;
    holding = true;
    pointers.add(event.pointerId);
  };
  const onPointerUp = (event: PointerEvent): void => {
    if (!pointers.delete(event.pointerId) || pointers.size !== 0) return;
    // A click normally follows pointerup. Leave time for delayed touch clicks too.
    releaseAfter(750);
  };
  const onPointerCancel = (event: PointerEvent): void => {
    if (pointers.delete(event.pointerId) && pointers.size === 0) releaseAfter(0);
  };
  const onClick = (event: MouseEvent): void => {
    if (holding && pointers.size === 0 && event.detail !== 0) releaseAfter(0);
  };
  const onBlur = (): void => {
    if (!holding) return;
    pointers.clear();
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
    mutation.disconnect();
    resize.disconnect();
    view.removeEventListener("resize", schedule);
    doc.removeEventListener("scroll", onScroll, true);
    view.removeEventListener("pointerdown", onPointerDown, true);
    view.removeEventListener("pointerup", onPointerUp, true);
    view.removeEventListener("pointercancel", onPointerCancel, true);
    view.removeEventListener("click", onClick, true);
    view.removeEventListener("blur", onBlur);
    restore();
  };
}
