// @vitest-environment jsdom
/**
 * The pill's keyboard contract, mounted through React the way the dock seat does.
 *
 * Compact is a reading, not a control, so it must not take a Tab stop. Detailed
 * is a native button that names its dialog and reports whether it is open, and
 * Escape closes the dialog without throwing focus away from the trigger. jsdom
 * does not synthesise a click from Enter / Space on a button, so activation is
 * driven with `click()`; the browser's own mapping is what makes that the
 * keyboard path.
 */
import { createElement } from "react";
import { act } from "react";
import { createPortal } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { EN } from "../src/client/copy.ts";
import type { Translate } from "../src/client/format.ts";
import { StatsPill, type PlatformKit, type UsageMode } from "../src/client/stats-pill.tsx";
import type { TimingView } from "../src/schema.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t: Translate = (key, params) =>
  (EN[key as keyof typeof EN] ?? key).replace(/\{(\w+)\}/gu, (_m, name: string) => String(params?.[name] ?? ""));

const TIMING: TimingView = {
  turns: 3,
  steps: 5,
  llmMs: 60_000,
  toolMs: 2_000,
  ttftMs: 1_500,
  ttftSteps: 5,
  decodeMs: 30_000,
  decodeTokens: 4_500,
  retryMs: 0,
  retries: 0,
};

const kit: PlatformKit = {
  IconGauge: () => null,
  useDismissOnOutsidePointer: () => undefined,
  createPortal: (children, container) => createPortal(children, container),
};

let host: HTMLElement;
let root: Root;

beforeEach(() => {
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  document.body.replaceChildren();
});

function mount(mode: UsageMode): void {
  act(() => {
    root.render(
      createElement(StatsPill, {
        useProjection: (() => TIMING) as never,
        useSessionTimingMode: ((select: (mode: UsageMode) => unknown) => select(mode)) as never,
        kit,
        t,
      }),
    );
  });
}

/** Elements a Tab press could land on inside the pill. */
function tabStops(): Element[] {
  return [...host.querySelectorAll("button, a[href], input, select, textarea, [tabindex]")].filter(
    (el) => el.getAttribute("tabindex") !== "-1",
  );
}

describe("compact", () => {
  it("shows the reading without taking a Tab stop", () => {
    mount("compact");
    expect(host.textContent).not.toBe("");
    expect(tabStops()).toEqual([]);
  });
});

describe("detailed", () => {
  function trigger(): HTMLButtonElement {
    const button = host.querySelector("button");
    if (button === null) throw new Error("no trigger");
    return button;
  }

  it("is a named native button that announces a dialog and starts closed", () => {
    mount("detailed");
    const button = trigger();
    expect(tabStops()).toEqual([button]);
    expect(button.type).toBe("button");
    expect(button.getAttribute("aria-label")).toBeTruthy();
    expect(button.getAttribute("aria-haspopup")).toBe("dialog");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.querySelector('[role="dialog"]')).toBeNull();
  });

  it("opens a named dialog and reports it as expanded", () => {
    mount("detailed");
    const button = trigger();
    button.focus();
    act(() => button.click());

    const dialog = document.querySelector('[role="dialog"]');
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(dialog?.getAttribute("aria-label")).toBe(t("stats.title"));
  });

  it("closes on Escape and leaves focus on the trigger", () => {
    mount("detailed");
    const button = trigger();
    button.focus();
    act(() => button.click());

    act(() => {
      button.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(document.querySelector('[role="dialog"]')).toBeNull();
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });
});
