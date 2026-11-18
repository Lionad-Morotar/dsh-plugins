// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { installSidebarFloat } from "../src/client/sidebar-float-runtime.ts";

const OPEN = "data-sidebar-right-open";

/** The host keeps each session's panel mounted under a hidden session wrapper. */
function mountSessions(backgroundOpen: boolean) {
  document.body.innerHTML = `
    <main data-test-conversation>conversation</main>
    <div data-test-frame>
      <div data-rightbar-col>
        <div data-sidebar-right-session="background" hidden>
          <section data-sidebar-right-panel ${backgroundOpen ? OPEN : ""}>
            <button data-sidebar-right-toggle>Close background</button>
          </section>
        </div>
        <div data-sidebar-right-session="foreground">
          <section data-sidebar-right-panel ${OPEN}>
            <button data-sidebar-right-toggle>Close foreground</button>
          </section>
        </div>
      </div>
    </div>`;
  const background = document.querySelector('[data-sidebar-right-session="background"] section') as HTMLElement;
  const foreground = document.querySelector('[data-sidebar-right-session="foreground"] section') as HTMLElement;
  // jsdom has no layout; visibility here follows the host's hidden session wrapper.
  for (const panel of [background, foreground]) {
    Object.defineProperty(panel, "checkVisibility", { value: () => !panel.closest('[hidden], [aria-hidden="true"]') });
    panel.querySelector("button")?.addEventListener("click", () => panel.removeAttribute(OPEN));
  }
  const dispose = installSidebarFloat({
    layout: { openRightbar: vi.fn(), closeRightbar: vi.fn() },
    document,
    storage: undefined,
  });
  return { background, foreground, dispose };
}

afterEach(() => { document.body.innerHTML = ""; });

describe("floating sidebar across retained sessions", () => {
  for (const gesture of ["outside", "Escape"] as const) {
    for (const backgroundOpen of [true, false]) {
      it(`${gesture} closes the foreground panel when a retained background panel is ${backgroundOpen ? "open" : "closed"}`, () => {
        const { background, foreground, dispose } = mountSessions(backgroundOpen);
        if (gesture === "outside") {
          document.querySelector("[data-test-conversation]")?.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
        } else {
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        }
        expect(foreground.hasAttribute(OPEN)).toBe(false);
        expect(background.hasAttribute(OPEN)).toBe(backgroundOpen);
        dispose();
      });
    }
  }

  it("leaves Escape available when the foreground panel has no close control", () => {
    const { background, foreground, dispose } = mountSessions(true);
    foreground.querySelector("button")?.remove();
    const event = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
    document.dispatchEvent(event);
    expect(foreground.hasAttribute(OPEN)).toBe(true);
    expect(background.hasAttribute(OPEN)).toBe(true);
    expect(event.defaultPrevented).toBe(false);
    dispose();
  });
});
