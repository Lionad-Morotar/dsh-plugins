/**
 * The composer interop: the chip payload, the two-attempt writer, the click
 * that brings the view back, and the per-call facade resolver.
 *
 * These are the seams the host owns, so every case drives them through plain
 * fakes: the state machine must be testable without a composer, and the
 * degradation paths (stale revision, absent source, released session) are the
 * product decisions worth guarding. A chip that strands the draft is worse
 * than plain text; a click that throws must leave the editor's gesture alone.
 */
import { describe, expect, it, vi } from "vitest";

import {
  PR_REFERENCE_SOURCE,
  createPrReferenceResolver,
  createPrReferenceSource,
  openPrReference,
  prRefClipboardText,
  prRefModelText,
  prReviewSeam,
  registerPrReferenceSource,
  type PrInsertionDeps,
} from "../src/client/interop.ts";
import { insertReference as writePrReference, prReferencePayload } from "../src/client/detail-chunk.tsx";
import type { PrFocusTarget } from "../src/client/model.ts";

const TARGET: PrFocusTarget = { owner: "acme", repo: "widget", number: 51, path: "src/StatCard.ts", lines: [4, 8] };

describe("the chip payload", () => {
  it("carries the facts the codec needs to rebuild the text", () => {
    const payload = prReferencePayload(TARGET);
    expect(payload.label).toBe("PR #51 · src/StatCard.ts#L4-L8");
    expect(payload.clipboardText).toBe("[gitee pr acme/widget#51] src/StatCard.ts#L4-L8");
    expect(payload.modelText).toBe(payload.clipboardText);
    expect(prRefClipboardText(payload.ref)).toBe(payload.clipboardText);
    expect(prRefModelText(payload.ref)).toBe(payload.modelText);
    const record = JSON.parse(payload.ref) as Record<string, unknown>;
    expect(record.owner).toBe("acme");
    expect(record.repo).toBe("widget");
    expect(record.number).toBe(51);
    expect(record.path).toBe("src/StatCard.ts");
    expect(record.lines).toEqual([4, 8]);
  });

  it("keeps a malformed ref sendable instead of throwing", () => {
    expect(prRefClipboardText("not json")).toBe("not json");
    expect(prRefModelText('{"owner":"acme"}')).toBe('{"owner":"acme"}');
    expect(prRefClipboardText(JSON.stringify({ owner: "acme", repo: "widget", number: 0 }))).toBe(
      JSON.stringify({ owner: "acme", repo: "widget", number: 0 }),
    );
  });
});

/** A composer fake whose answers the test scripts per attempt. */
function insertionDeps(answers: {
  readonly spans?: (number | undefined)[];
  readonly reference?: boolean[];
  readonly text?: boolean;
  readonly canInsertReference?: boolean;
}) {
  let capture = 0;
  let reference = 0;
  const spans = answers.spans ?? [1];
  const referenceAnswers = answers.reference ?? [true];
  const insertReference = vi.fn((_insert: unknown, _span: unknown) => referenceAnswers[reference++] ?? false);
  const insertText = vi.fn((_text: string, _span: unknown) => answers.text ?? true);
  const deps: PrInsertionDeps = {
    captureSpan: () => {
      const value = spans[capture++];
      return value === undefined ? undefined : { start: value, end: value, draftRev: capture };
    },
    insertReference,
    insertText,
    canInsertReference: answers.canInsertReference ?? true,
  };
  return { deps, insertReference, insertText };
}

describe("the two-attempt writer", () => {
  it("writes the chip through the facade with the captured span", () => {
    const { deps, insertReference, insertText } = insertionDeps({ spans: [7], reference: [true] });
    const payload = prReferencePayload(TARGET);
    expect(writePrReference(deps, payload)).toBe("reference");
    expect(insertReference).toHaveBeenCalledTimes(1);
    const [insert, span] = insertReference.mock.calls[0] as [Record<string, unknown>, { start: number }];
    expect(insert.source).toBe(PR_REFERENCE_SOURCE);
    expect(insert.ref).toBe(payload.ref);
    expect(insert.label).toBe(payload.label);
    expect(span.start).toBe(7);
    expect(insertText).not.toHaveBeenCalled();
  });

  it("re-captures the span after a refused first attempt", () => {
    const { deps, insertReference } = insertionDeps({ spans: [3, 9], reference: [false, true] });
    expect(writePrReference(deps, prReferencePayload(TARGET))).toBe("reference");
    expect(insertReference).toHaveBeenCalledTimes(2);
    const second = insertReference.mock.calls[1] as [unknown, { start: number }];
    expect(second[1].start).toBe(9);
  });

  it("falls back to plain text only after the chip path failed twice", () => {
    const { deps, insertReference, insertText } = insertionDeps({ spans: [3, 9, 11], reference: [false, false], text: true });
    const payload = prReferencePayload(TARGET);
    expect(writePrReference(deps, payload)).toBe("text");
    expect(insertReference).toHaveBeenCalledTimes(2);
    expect(insertText).toHaveBeenCalledWith(payload.clipboardText, expect.objectContaining({ start: 11 }));
  });

  it("skips the chip entirely when no source would serialize it", () => {
    const { deps, insertReference, insertText } = insertionDeps({ canInsertReference: false });
    expect(writePrReference(deps, prReferencePayload(TARGET))).toBe("text");
    expect(insertReference).not.toHaveBeenCalled();
    expect(insertText).toHaveBeenCalledTimes(1);
  });

  it("reports failed when the composer has no caret at all", () => {
    const { deps } = insertionDeps({ spans: [undefined, undefined, undefined] });
    expect(writePrReference(deps, prReferencePayload(TARGET))).toBe("failed");
  });
});

describe("the chip click", () => {
  const ref = prReferencePayload(TARGET).ref;

  it("opens the view through the session-addressed seam with the focus", () => {
    const openView = vi.fn(() => true);
    const seam = prReviewSeam({ views: { open: openView }, currentSessionId: () => "s1" });
    expect(openPrReference(seam, "s1", ref)).toBe(true);
    expect(openView).toHaveBeenCalledWith("s1", "pr-review", "pr:gitee:acme/widget:51:src/StatCard.ts#L4-L8");
  });

  it("queues the focus before switching when the view mounts lazily", () => {
    const request = vi.fn();
    const take = vi.fn();
    const openViewOrSwitch = vi.fn(() => ({ opened: true, focused: false }));
    const seam = prReviewSeam({ viewFocus: { request, take }, openViewOrSwitch });
    expect(openPrReference(seam, "s1", ref)).toBe(true);
    expect(request).toHaveBeenCalledWith("pr-review", "pr:gitee:acme/widget:51:src/StatCard.ts#L4-L8");
    expect(openViewOrSwitch).toHaveBeenCalled();
    // The switch only changed tabs: the queue entry is the mounted view's only
    // way to learn the target, so it must stay.
    expect(take).not.toHaveBeenCalled();
  });

  it("withdraws the queue entry when the switch did not land", () => {
    const request = vi.fn();
    const take = vi.fn();
    const openViewOrSwitch = vi.fn(() => ({ opened: false, focused: false }));
    const seam = prReviewSeam({ viewFocus: { request, take }, openViewOrSwitch });
    expect(openPrReference(seam, "s1", ref)).toBe(false);
    expect(take).toHaveBeenCalledWith("pr-review");
  });

  it("refuses a chip from another session without touching the seam", () => {
    const openView = vi.fn(() => true);
    const seam = prReviewSeam({ views: { open: openView }, currentSessionId: () => "s2" });
    expect(openPrReference(seam, "s1", ref)).toBe(false);
    expect(openView).not.toHaveBeenCalled();
  });

  it("refuses a malformed ref and an empty seam", () => {
    expect(openPrReference(prReviewSeam({}), "s1", "garbage")).toBe(false);
    expect(openPrReference(prReviewSeam(undefined), "s1", ref)).toBe(false);
    expect(openPrReference(prReviewSeam({}), undefined, ref)).toBe(false);
  });
});

describe("the trigger source", () => {
  it("contributes identity and a codec, never menu rows", async () => {
    const source = createPrReferenceSource();
    expect(source.name).toBe(PR_REFERENCE_SOURCE);
    expect(source.trigger).toBe("@");
    expect(await source.candidates()).toEqual([]);
    expect(source.onPick()).toBeUndefined();
    const payload = prReferencePayload(TARGET);
    expect(source.codec.clipboardText(payload.ref)).toBe(payload.clipboardText);
    expect(await source.codec.serialize(payload.ref)).toBe(payload.modelText);
  });

  it("consumes a chip click through the seam read at click time", () => {
    const openView = vi.fn(() => true);
    const source = createPrReferenceSource(() => prReviewSeam({ views: { open: openView } }));
    const payload = prReferencePayload(TARGET);
    expect(source.openReference({ id: "s1" }, { ref: payload.ref })).toBe(true);
    expect(openView).toHaveBeenCalledWith("s1", "pr-review", expect.stringContaining("pr:gitee:"));
    expect(source.openReference({ sessionId: "s1" }, { ref: "garbage" })).toBe(false);
    expect(source.openReference({ id: "s1" }, {})).toBe(false);
  });

  it("leaves the editor's gesture alone when the seam throws", () => {
    const source = createPrReferenceSource(() => {
      throw new Error("workbench gone");
    });
    expect(source.openReference({ id: "s1" }, { ref: prReferencePayload(TARGET).ref })).toBe(false);
  });
});

describe("the source registration", () => {
  it("registers through scoped injection and reports live availability", () => {
    const registerSource = vi.fn(() => () => undefined);
    let effectBody: (() => () => void) | undefined;
    const ctx = {
      inject: <T,>(_names: string[], apply: (scope: T) => void) => {
        apply({ inputTriggers: { registerSource }, effect: (body: () => () => void) => (effectBody = body) } as T);
      },
    };
    const handle = registerPrReferenceSource(ctx);
    expect(handle.available).toBe(false);
    effectBody?.();
    expect(handle.available).toBe(true);
    expect(registerSource).toHaveBeenCalledTimes(1);
    handle.dispose();
    handle.dispose();
    expect(handle.available).toBe(false);
  });

  it("falls back to the direct probe when injection is refused", () => {
    const registerSource = vi.fn(() => () => undefined);
    const ctx = {
      inject: () => {
        throw new Error("no scoped injection");
      },
      get: (name: string) => (name === "inputTriggers" ? { registerSource } : undefined),
    };
    const handle = registerPrReferenceSource(ctx);
    expect(handle.available).toBe(true);
    handle.dispose();
  });

  it("stays unregistered on a host without the trigger service", () => {
    const handle = registerPrReferenceSource({});
    expect(handle.available).toBe(false);
    handle.dispose();
  });
});

describe("the per-call facade resolver", () => {
  it("resolves the session facade on every call, never a cached one", () => {
    const insertReference = vi.fn(() => true);
    const focus = vi.fn();
    const facade = { insertReference, focus };
    const scope = vi.fn(() => ({}));
    const forSession = vi.fn(() => facade);
    const ctx = {
      get: (name: string) =>
        name === "sessions" ? { scope } : name === "conversation" ? { input: { for: forSession } } : undefined,
    };
    const resolve = createPrReferenceResolver(ctx);
    const wiring = resolve("s1");
    expect(wiring?.insertReference?.({ source: "x", ref: "r", label: "l", clipboardText: "c" }, { start: 0, end: 0, draftRev: 1 })).toBe(true);
    expect(insertReference).toHaveBeenCalledTimes(1);
    wiring?.focus?.();
    expect(focus).toHaveBeenCalledTimes(1);
    resolve("s1");
    expect(scope).toHaveBeenCalledTimes(2);
  });

  it("answers undefined when the session generation was released", () => {
    const ctx = {
      get: (name: string) =>
        name === "sessions"
          ? {
              scope: () => {
                throw new Error("released");
              },
            }
          : name === "conversation"
            ? { input: { for: () => ({}) } }
            : undefined,
    };
    expect(createPrReferenceResolver(ctx)("s1")).toBeUndefined();
  });

  it("wraps only the methods the facade really has", () => {
    const ctx = {
      get: (name: string) =>
        name === "sessions" ? { scope: () => ({}) } : name === "conversation" ? { input: { for: () => ({}) } } : undefined,
    };
    const wiring = createPrReferenceResolver(ctx)("s1");
    expect(wiring).toBeDefined();
    expect(wiring?.insertReference).toBeUndefined();
    expect(wiring?.focus).toBeUndefined();
  });

  it("answers undefined on a host without the input plane", () => {
    expect(createPrReferenceResolver({})("s1")).toBeUndefined();
    expect(createPrReferenceResolver({ get: () => undefined })("s1")).toBeUndefined();
  });
});