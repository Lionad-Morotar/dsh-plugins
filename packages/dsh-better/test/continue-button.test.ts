// @vitest-environment jsdom
/**
 * The continue button's rendered surface, pinned where a wrong render is silent.
 *
 * The button is one line of markup, so the interesting part is not that it draws
 * but that it stays away. Every case below is a state where offering to continue
 * would be a lie: a turn that finished on its own, a turn the user has already
 * scrolled past, a message still in flight, or a host that never handed over the
 * seam to send one. A button that appears in those states costs the user a click
 * and a wasted turn, and nothing on screen would explain why.
 *
 * Static markup asserts which decision produces which shape; the dropdown's
 * gestures use a real DOM because the interesting facts are after a click, not
 * in the first frame.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  ContinueButton,
  ContinueSchedulePanel,
  continueFailureText,
  type ContinueButtonProps,
  type ContinueChatSnapshotLike,
  type ContinueInputSnapshotLike,
  type ContinueSchedulePanelProps,
  type ContinueSessionSnapshotLike,
} from "../src/client/continue-button.tsx";
import { DICTIONARIES } from "../src/client/dictionaries.ts";
import type { ContinueRetryAttemptLike, ContinueRetryChainLike } from "../src/client/continue-turn.ts";
import {
  CONTINUE_BUTTON_CLASS,
  CONTINUE_BUTTON_STANDALONE_CLASS,
  CONTINUE_CONTAINER_CLASS,
  CONTINUE_CSS,
  CONTINUE_SCHEDULE_PANEL_CLASS,
  installContinueStyles,
} from "../src/client/continue-styles.ts";

/** The standalone shape's public class name, pinned independently of the export. */
const STANDALONE_BUTTON_CLASS = "dshBetter_continueStandalone";

/** Translation keys resolve to readable sentinels, so a missing key is visible. */
const STRINGS: Readonly<Record<string, string>> = {
  "continue.label": "继续",
  "continue.sending": "继续中…",
  "continue.menuAria": "设定定时继续",
  "continue.schedule": "定时继续",
  "continue.hours": "小时",
  "continue.minutes": "分钟",
  "continue.set": "设定",
  "continue.retryAfter": "按建议时间",
  "continue.scheduled": "已设定",
  "continue.scheduleFailed": "定时继续设定失败",
  "continue.invalidDelay": "请填写有效的小时或分钟",
  "continue.scheduling": "设定中…",
  "continue.taskTitle": "继续本会话",
};

/** The product's translator, with every key this surface reads. */
function translate(key: string): string {
  return STRINGS[key] ?? key;
}

/** A chat snapshot whose timeline ends at the given turn. */
function chatEndingAt(last: number) {
  return (select: (snapshot: ContinueChatSnapshotLike) => unknown): unknown =>
    select({ timeline: { turnOrder: [1, last] } });
}

/** Format one instant the way this provider writes its quota reset notice. */
function providerStamp(instant: number): string {
  const at = new Date(instant);
  const pad = (value: number): string => String(value).padStart(2, "0");
  return `${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())} ${pad(at.getHours())}:${pad(at.getMinutes())}:${pad(at.getSeconds())}`;
}

/** A chat snapshot whose last turn carries one retry chain of failed attempts. */
function chatWithRetryChain(last: number, attempts: readonly ContinueRetryAttemptLike[]) {
  // Identity-stable, as the host guarantees: the same array until its members change.
  const chains: readonly ContinueRetryChainLike[] = [{ attempts }];
  const source = { getSnapshot: (): readonly ContinueRetryChainLike[] => chains, subscribe: () => () => {} };
  return (select: (snapshot: ContinueChatSnapshotLike) => unknown): unknown =>
    select({ timeline: { turnOrder: [1, last] }, nodes: { turnDataSource: () => source } });
}

/** A session snapshot with the given number of queued submissions. */
function sessionWithPending(count: number) {
  return (select: (snapshot: ContinueSessionSnapshotLike) => unknown): unknown =>
    select({ pendingSubmissions: Array.from({ length: count }, (_, index) => ({ index })) });
}

/** A composer snapshot selector stuck on one phase. */
function composerAt(phase: string) {
  return (select: (snapshot: ContinueInputSnapshotLike) => unknown): unknown => select({ phase });
}

/** Props for a turn that should offer to continue, before any override. */
function props(overrides: Partial<ContinueButtonProps> = {}): ContinueButtonProps {
  return {
    turn: { turn: 2, end: { data: { reason: { kind: "interrupted" } } } },
    sessionId: "session-1",
    useChat: chatEndingAt(2),
    useSession: sessionWithPending(0),
    t: translate,
    submitContinue: async () => {},
    ...overrides,
  };
}

/** Render the button for one prop set. */
function render(overrides: Partial<ContinueButtonProps> = {}): string {
  return renderToStaticMarkup(createElement(ContinueButton, props(overrides)));
}

/** The main button's class tokens in one static render. */
function mainButtonClasses(overrides: Partial<ContinueButtonProps> = {}): readonly string[] {
  const tag = /<button\b[^>]*data-testid="better-continue"[^>]*>/u.exec(render(overrides))?.[0] ?? "";
  return (/class="([^"]*)"/u.exec(tag)?.[1] ?? "").split(/\s+/u);
}

/** Static markup for the pure panel, with only its required inputs. */
function renderPanel(overrides: Partial<ContinueSchedulePanelProps> = {}): string {
  return renderToStaticMarkup(createElement(ContinueSchedulePanel, { t: translate, ...overrides }));
}

/** React's act flag, shared by every mounted root in this file. */
const globals = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };

/** Roots to dispose after each gesture case. */
const roots: Root[] = [];

beforeEach(() => {
  globals.IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  for (const root of roots) act(() => root.unmount());
  roots.length = 0;
  document.body.innerHTML = "";
  globals.IS_REACT_ACT_ENVIRONMENT = false;
});

/** Mount the real component into a fresh container. */
function mount(overrides: Partial<ContinueButtonProps> = {}): HTMLElement {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  roots.push(root);
  act(() => root.render(createElement(ContinueButton, props(overrides))));
  return container;
}

/** Find one of the surface's test ids. */
function byTestId<T extends HTMLElement = HTMLElement>(id: string): T {
  const found = document.querySelector<T>(`[data-testid="${id}"]`);
  if (found === null) throw new Error(`missing ${id}`);
  return found;
}

/** Click through a real DOM event. */
function click(element: HTMLElement): void {
  act(() => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
}

/** Set a controlled number field through the native setter React tracks. */
function setNumber(input: HTMLInputElement, value: string): void {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  if (setter === undefined) throw new Error("jsdom has no input value setter");
  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

/** Let a scheduled callback's promise chain settle inside act. */
async function settle(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
  });
}

describe("ContinueButton", () => {
  it("offers to continue an interrupted last turn", () => {
    const html = render();
    expect(html).toContain('data-testid="better-continue"');
    expect(html).toContain("继续");
    expect(html).toContain(CONTINUE_BUTTON_CLASS);
  });

  it("offers to continue a turn the user stopped", () => {
    // Aborted is the other ending the host paints as 已停止; without this the
    // button only ever appears after a process exit.
    const html = render({ turn: { turn: 2, end: { data: { reason: { kind: "aborted" } } } } });
    expect(html).toContain('data-testid="better-continue"');
    expect(html).toContain("继续");
  });

  it("renders the main action as a button inside the split-button container", () => {
    const html = render();
    expect(html.startsWith("<div")).toBe(true);
    expect(html).toContain(CONTINUE_CONTAINER_CLASS);
    expect(html).toMatch(/<button\b[^>]*data-testid="better-continue"/u);
    expect(html).not.toMatch(/<(?:a|span)\b[^>]*data-testid="better-continue"/u);
  });

  it("is enabled before anything is sent", () => {
    expect(render()).not.toContain("disabled");
  });

  it.each([
    ["the turn is not the last one", { turn: { turn: 1, end: { data: { reason: { kind: "interrupted" } } } } }],
    ["the turn finished on its own", { turn: { turn: 2, end: { data: { reason: { kind: "completed" } } } } }],
    ["the turn was closed by a fork", { turn: { turn: 2, end: { data: { reason: { kind: "forked" } } } } }],
    ["the turn ended in a non-quota error", { turn: { turn: 2, end: { data: { reason: { kind: "error", error: { code: "AUTH" } } } } } }],
    ["the turn has not ended", { turn: { turn: 2 } }],
    // 0.2.2 publishes the echo only after acceptance, so the phase is what
    // covers the window in between; without it the button lingers long enough
    // to be pressed twice.
    ["the host handed over no send action", { submitContinue: undefined }],
    ["the host handed over no translator", { t: undefined }],
    ["the host handed over no session", { sessionId: undefined }],
    ["the host handed over no turn", { turn: undefined }],
    ["the host handed over no chat selector", { useChat: undefined }],
  ])("renders nothing when %s", (_name, overrides) => {
    expect(render(overrides as Partial<ContinueButtonProps>)).toBe("");
  });

  it.each(["RATE_LIMIT", "QUOTA", "ACCOUNT_QUOTA"])("offers to continue a %s turn", code => {
    const html = render({
      turn: { turn: 2, end: { data: { reason: { kind: "error", error: { code } } } } },
      scheduleContinue: async () => {},
      retryAfterSeconds: 120,
    });
    expect(html).toContain('data-testid="better-continue"');
    expect(html).toContain('data-testid="better-continue-menu"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).toContain('aria-label="设定定时继续"');
  });

  it.each([
    ["an accepted submission is still unsettled", { useSession: sessionWithPending(1) }],
    ["a message is still being accepted", { useInput: composerAt("sending") }],
  ])("keeps the row visible but inert while %s", (_name, overrides) => {
    // The stop is still the last thing that happened, so hiding the row would
    // take the affordance away exactly when the user is looking at it. Dimming
    // it is enough to stop a second send.
    const html = render(overrides as Partial<ContinueButtonProps>);
    expect(html).toContain('data-testid="better-continue"');
    expect(html).toContain("disabled");
  });

  it.each(["claimed", "adjudicating", "submitting"])(
    "stays live while the command plane holds %s",
    phase => {
      // A command in the composer or in flight is not a duplicate of this row's
      // own message. Treating it as one left the button inert for as long as the
      // command token or run lived, which read as a missing feature.
      expect(render({ useInput: composerAt(phase) })).not.toContain("disabled");
    },
  );

  it("stays live while a command token waits for its arguments", () => {
    // `claimed` is a resting state: the host keeps the editor usable while the
    // token sits in the draft. Reading it as a submit in flight left the row
    // inert for as long as the command was in the composer.
    expect(render({ useInput: composerAt("claimed") })).not.toContain("disabled");
  });

  it("still offers when the host hands over no session selector", () => {
    // `useSession` is not one of the seams the row requires: without it nothing
    // is known to be queued, and refusing to draw would hide the button on a
    // host that simply has no pending-submission view.
    expect(render({ useSession: undefined })).toContain('data-testid="better-continue"');
  });

  it("offers again once the send settles back to a plain draft", () => {
    // The window is temporary: a refused send returns the composer to plain
    // with the draft kept, and the button must come back so it can be retried.
    expect(render({ useInput: composerAt("plain") })).toContain('data-testid="better-continue"');
  });

  it("keeps offering on a host that publishes no composer phase", () => {
    // Older hosts have no `sending` phase; the pending-submission face is all
    // they have, and it must not be replaced by a permanent lock.
    expect(render({ useInput: undefined })).toContain('data-testid="better-continue"');
  });

  it("reads the timeline rather than trusting the turn's own position", () => {
    // A stale `turn` prop left over from a previous render must not resurrect the
    // button: the timeline is the authority on which turn is last.
    expect(render({ useChat: chatEndingAt(3) })).toBe("");
  });

  it("keeps the hooks unconditional, so a missing seam cannot change hook order", () => {
    // Both selectors are called on every render, including the renders that end
    // up returning null. A conditional call would break React's hook contract the
    // moment the host's state changed between renders.
    const calls: string[] = [];
    render({
      useChat: select => {
        calls.push("chat");
        return select({ timeline: { turnOrder: [1, 2] } });
      },
      useSession: select => {
        calls.push("session");
        return select({ pendingSubmissions: [] });
      },
      useInput: select => {
        calls.push("input");
        return select({ phase: "plain" });
      },
    });
    expect(calls).toEqual(["chat", "session", "input"]);
  });

  it("hides the dropdown on a host with no schedule action", () => {
    const html = render();
    expect(html).not.toContain('data-testid="better-continue-menu"');
    expect(html).not.toContain('data-testid="better-continue-schedule"');
  });

  it("rounds the standalone main button when the host has no schedule action", () => {
    const standalone = mainButtonClasses();
    const paired = mainButtonClasses({ scheduleContinue: async () => {} });
    expect(standalone).toContain(STANDALONE_BUTTON_CLASS);
    expect(paired).not.toContain(STANDALONE_BUTTON_CLASS);
    expect(CONTINUE_BUTTON_STANDALONE_CLASS).toBe(STANDALONE_BUTTON_CLASS);
  });

  it("does not paint the panel until the arrow opens it", () => {
    expect(render({ scheduleContinue: async () => {} })).not.toContain('data-testid="better-continue-schedule"');
  });
});

describe("ContinueSchedulePanel", () => {
  it("renders one hour and zero minutes as its default delay", () => {
    const html = renderPanel();
    expect(html).toContain('data-testid="better-continue-schedule"');
    expect(html).toContain('aria-label="定时继续"');
    expect(html.match(/type="number"/gu)).toHaveLength(2);
    expect(html).toContain('value="1"');
    expect(html).toContain('value="0"');
    expect(html).toContain("小时");
    expect(html).toContain("分钟");
    expect(html).toContain('data-testid="better-continue-schedule-submit"');
    expect(html).toContain("设定");
    expect(html).not.toMatch(/continue\.[A-Za-z]/u);
  });

  it("offers the provider's suggested wait only when one exists", () => {
    expect(renderPanel({ retryAfterSeconds: 5400 })).toContain('data-testid="better-continue-retry-after"');
    expect(renderPanel({ retryAfterSeconds: null })).not.toContain('data-testid="better-continue-retry-after"');
  });

  it("renders a localized alert for an invalid delay", () => {
    const html = renderPanel({ error: "请填写有效的小时或分钟" });
    expect(html).toContain('role="alert"');
    expect(html).toContain("请填写有效的小时或分钟");
  });
});

describe("ContinueButton dropdown gestures", () => {
  /** The owned panel, once the arrow has been opened. */
  function open(overrides: Partial<ContinueButtonProps> = {}): void {
    mount({ scheduleContinue: async () => {}, ...overrides });
    click(byTestId("better-continue-menu"));
    expect(document.querySelector('[data-testid="better-continue-schedule"]')).not.toBeNull();
  }

  it("keeps the immediate send on the main button", async () => {
    const submitContinue = vi.fn(async (_sessionId: string): Promise<void> => {});
    mount({ submitContinue });
    click(byTestId("better-continue"));
    expect(submitContinue).toHaveBeenCalledWith("session-1");
    await settle();
  });

  it("still shows the send failure under the container", async () => {
    mount({ submitContinue: async () => { throw new Error("network unreachable"); } });
    click(byTestId("better-continue"));
    await settle();
    expect(document.querySelector('[role="alert"]')?.textContent).toBe("network unreachable");
  });

  it("fills the fields from the provider's suggested wait", () => {
    open({ retryAfterSeconds: 5400 });
    click(byTestId("better-continue-retry-after"));
    expect(byTestId<HTMLInputElement>("better-continue-hours").value).toBe("1");
    expect(byTestId<HTMLInputElement>("better-continue-minutes").value).toBe("30");
  });

  it("fills the fields from the quota notice of a turn the user stopped", () => {
    const reset = providerStamp(Date.now() + 2 * 3_600_000 + 63_000);
    open({
      turn: { turn: 2, end: { data: { reason: { kind: "aborted", reason: { kind: "user" } } } } },
      useChat: chatWithRetryChain(2, [
        { failure: { code: "RATE_LIMIT", message: `[1308][已达到 5 小时的使用上限。您的限额将在 ${reset} 重置。]` } },
      ]),
    });
    click(byTestId("better-continue-retry-after"));
    expect(byTestId<HTMLInputElement>("better-continue-hours").value).toBe("2");
    expect(byTestId<HTMLInputElement>("better-continue-minutes").value).toBe("2");
  });

  it("offers continue on a turn the allowance killed, with its notice as the delay", () => {
    const reset = providerStamp(Date.now() + 90 * 60_000);
    mount({
      scheduleContinue: async () => {},
      turn: {
        turn: 2,
        end: {
          data: {
            reason: {
              kind: "error",
              error: { code: "RATE_LIMIT", message: `429: {"code":null,"message":"Codex: The usage limit has been reached (out of its allowance: not asked again before ${reset})"}` },
            },
          },
        },
      },
    });
    // The row itself is the product promise: an allowance failure is resumable.
    expect(document.querySelector('[data-testid="better-continue"]')).not.toBeNull();
    click(byTestId("better-continue-menu"));
    click(byTestId("better-continue-retry-after"));
    expect(byTestId<HTMLInputElement>("better-continue-hours").value).toBe("1");
    expect(byTestId<HTMLInputElement>("better-continue-minutes").value).toBe("30");
  });

  it("offers no suggested wait when the retry chain did not end on a quota failure", () => {
    open({
      turn: { turn: 2, end: { data: { reason: { kind: "aborted", reason: { kind: "user" } } } } },
      useChat: chatWithRetryChain(2, [{ failure: { code: "SERVER", message: "upstream unavailable" } }]),
    });
    expect(document.querySelector('[data-testid="better-continue-retry-after"]')).toBeNull();
  });

  it("rejects an invalid delay without calling the host", async () => {
    const scheduleContinue = vi.fn(async (_sessionId: string, _seconds: number): Promise<void> => {});
    open({ scheduleContinue });
    setNumber(byTestId<HTMLInputElement>("better-continue-hours"), "-1");
    click(byTestId("better-continue-schedule-submit"));
    expect(scheduleContinue).not.toHaveBeenCalled();
    expect(document.querySelector('[role="alert"]')?.textContent).toBe("请填写有效的小时或分钟");
    await settle();
  });

  it("disables submission while the host is creating the task", async () => {
    let resolve: (() => void) | undefined;
    const pending = new Promise<void>(done => {
      resolve = done;
    });
    const scheduleContinue = vi.fn(async (_sessionId: string, _seconds: number): Promise<void> => pending);
    open({ scheduleContinue });
    click(byTestId("better-continue-schedule-submit"));
    expect(byTestId<HTMLButtonElement>("better-continue-schedule-submit").disabled).toBe(true);
    if (resolve === undefined) throw new Error("no resolver");
    await act(async () => {
      resolve?.();
      await pending;
    });
  });

  it("shows a localized failure when the host refuses the task", async () => {
    open({ scheduleContinue: async () => { throw new Error("refused"); } });
    click(byTestId("better-continue-schedule-submit"));
    await settle();
    expect(document.querySelector('[role="alert"]')?.textContent).toBe("定时继续设定失败");
  });

  it("closes the panel and leaves a short status after the task exists", async () => {
    const scheduleContinue = vi.fn(async (_sessionId: string, _seconds: number): Promise<void> => {});
    open({ scheduleContinue });
    click(byTestId("better-continue-schedule-submit"));
    await settle();
    expect(scheduleContinue).toHaveBeenCalledWith("session-1", 3600);
    expect(document.querySelector('[data-testid="better-continue-schedule"]')).toBeNull();
    expect(document.querySelector('[role="status"]')?.textContent).toBe("已设定");
  });

  it("closes on Escape", () => {
    open();
    act(() => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(document.querySelector('[data-testid="better-continue-schedule"]')).toBeNull();
  });

  it("closes on a pointer press outside the row", () => {
    open();
    act(() => {
      document.body.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    });
    expect(document.querySelector('[data-testid="better-continue-schedule"]')).toBeNull();
  });
});

describe("continueFailureText", () => {
  it("shows the error's own message", () => {
    expect(continueFailureText(new Error("network unreachable"))).toBe("network unreachable");
  });

  it("shows a thrown non-error as its string form", () => {
    expect(continueFailureText("rejected")).toBe("rejected");
    expect(continueFailureText(undefined)).toBe("undefined");
  });
});

describe("continue dictionaries", () => {
  const required = [
    "continue.menuAria",
    "continue.schedule",
    "continue.hours",
    "continue.minutes",
    "continue.set",
    "continue.retryAfter",
    "continue.scheduled",
    "continue.scheduleFailed",
    "continue.taskTitle",
    "continue.invalidDelay",
    "continue.scheduling",
  ];

  it("keeps zh and en in step for every new string", () => {
    expect(Object.keys(DICTIONARIES.zh ?? {}).sort()).toEqual(Object.keys(DICTIONARIES.en ?? {}).sort());
    for (const key of required) {
      expect(DICTIONARIES.zh?.[key]?.trim()).toBeTruthy();
      expect(DICTIONARIES.en?.[key]?.trim()).toBeTruthy();
    }
  });

  it("keeps the task title inside the host's 120-character budget", () => {
    for (const locale of ["zh", "en"]) {
      const title = DICTIONARIES[locale]?.["continue.taskTitle"] ?? "";
      expect(title.trim().length).toBeGreaterThan(0);
      expect(title.length).toBeLessThanOrEqual(120);
    }
  });
});

describe("continue styles", () => {
  /** A document stand-in with just the three calls the installer makes. */
  function fakeDocument() {
    interface FakeStyle {
      id: string;
      textContent: string;
      remove(): void;
    }
    const nodes: FakeStyle[] = [];
    const doc = {
      getElementById: (id: string): FakeStyle | null => nodes.find(node => node.id === id) ?? null,
      createElement: (): FakeStyle => {
        const element: FakeStyle = {
          id: "",
          textContent: "",
          remove: () => {
            const index = nodes.indexOf(element);
            if (index >= 0) nodes.splice(index, 1);
          },
        };
        return element;
      },
      head: {
        append: (element: FakeStyle): void => {
          nodes.push(element);
        },
      },
    };
    return { doc: doc as unknown as Document, nodes };
  }

  /** One rule block, so a token assertion cannot pass on a neighbouring rule. */
  function block(className: string): string {
    const start = CONTINUE_CSS.indexOf(`.${className} {`);
    expect(start).toBeGreaterThanOrEqual(0);
    return CONTINUE_CSS.slice(start, CONTINUE_CSS.indexOf("}", start));
  }

  it("right-aligns the row inside the turn tail's column", () => {
    // The host's turn-tail root is a flex column, so the container's own
    // alignment is what puts the button on the right edge.
    expect(block(CONTINUE_CONTAINER_CLASS)).toContain("align-self: flex-end");
    expect(block(CONTINUE_CONTAINER_CLASS)).toContain("position: relative");
  });

  it("draws a small outlined button rather than a filled primary one", () => {
    expect(CONTINUE_CSS).toContain("border: 1px solid");
    expect(CONTINUE_CSS).toContain("border-radius");
    expect(CONTINUE_CSS).toContain("cursor: pointer");
  });

  it("paints the dropdown as an opaque panel made of host tokens", () => {
    const panel = block(CONTINUE_SCHEDULE_PANEL_CLASS);
    expect(panel).toContain("position: absolute");
    expect(panel).toContain("background: var(--dsw-alias-bg-layer-2)");
    expect(panel).toMatch(/background:\s*rgb\(from var\(--dsw-alias-bg-layer-2\) r g b \/ 1\);/u);
    expect(panel).toContain("var(--dsw-alias-border-l2");
    expect(panel).toContain("var(--dsw-alias-label-primary)");
  });

  it("takes every colour from a host design token", () => {
    expect(CONTINUE_CSS).toContain("var(--dsw-alias-");
    expect(CONTINUE_CSS).not.toMatch(/#[0-9a-f]{3,8}\b/iu);
    // `rgb(from <token>)` is the solid-alpha restatement, not a literal colour.
    expect(CONTINUE_CSS).not.toMatch(/\brgba?\((?!from\b)/u);
  });

  it("does not move the panel under reduced motion", () => {
    expect(CONTINUE_CSS).toContain("@media (prefers-reduced-motion: reduce)");
    expect(CONTINUE_CSS).toContain("animation: none");
    expect(CONTINUE_CSS).not.toContain("transform");
  });

  it("marks the disabled state as inert", () => {
    expect(CONTINUE_CSS).toContain(":disabled");
    expect(CONTINUE_CSS).toContain("cursor: default");
    expect(CONTINUE_CSS).toContain("opacity");
  });

  it("installs once per document and disposes what it added", () => {
    const { doc, nodes } = fakeDocument();
    const dispose = installContinueStyles(doc);
    expect(nodes).toHaveLength(1);
    expect(nodes[0]?.id).toBe("dsh-better-continue");
    expect(nodes[0]?.textContent).toBe(CONTINUE_CSS);
    dispose();
    expect(nodes).toHaveLength(0);
  });

  it("is idempotent by id, so a reload does not stack copies", () => {
    const { doc, nodes } = fakeDocument();
    installContinueStyles(doc);
    const secondDispose = installContinueStyles(doc);
    expect(nodes).toHaveLength(1);
    // The second call inserted nothing, so its disposer must not remove the
    // first call's tag out from under whoever installed it.
    secondDispose();
    expect(nodes).toHaveLength(1);
  });

  it("does nothing without a document", () => {
    expect(() => installContinueStyles(undefined)()).not.toThrow();
  });
});
