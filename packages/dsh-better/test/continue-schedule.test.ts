/**
 * The scheduled-continue request, pinned at the host seam.
 *
 * The host owns the timer, its persistence and the task card the user sees
 * afterwards. This module only has to speak the host's request dialect exactly:
 * `after_seconds` is snake_case while `target.sessionId` is camelCase, and the
 * expected request below is written as a literal on purpose, so a rename in
 * either implementation cannot make both sides agree by mistake.
 *
 * Invalid input answers null rather than throwing: the caller keeps the panel
 * open and lets the user correct the numbers instead of surfacing an alert.
 */
import { describe, expect, it, vi } from "vitest";

import {
  buildScheduleRequest,
  delaySecondsOf,
  submitScheduledContinue,
  type ScheduleCreateRequestLike,
  type ScheduleRemoteLike,
} from "../src/client/continue-schedule.ts";

describe("delaySecondsOf", () => {
  it("turns hours and minutes into after_seconds", () => {
    expect(delaySecondsOf(2, 30)).toBe(9000);
    expect(delaySecondsOf(1, 0)).toBe(3600);
    expect(delaySecondsOf(0, 5)).toBe(300);
  });

  it("rejects a zero delay, which would resume immediately", () => {
    expect(delaySecondsOf(0, 0)).toBeNull();
  });

  it("rejects negative parts", () => {
    expect(delaySecondsOf(-1, 30)).toBeNull();
    expect(delaySecondsOf(1, -30)).toBeNull();
  });

  it("rejects values that are not finite numbers", () => {
    expect(delaySecondsOf(Number.NaN, 30)).toBeNull();
    expect(delaySecondsOf(1, Number.POSITIVE_INFINITY)).toBeNull();
  });
});

describe("buildScheduleRequest", () => {
  it("speaks the host's create dialect exactly", () => {
    // Written out rather than rebuilt from the implementation: the snake_case
    // delay and camelCase session id are both host-owned spellings.
    expect(buildScheduleRequest("session-42", 9000, "2 小时 30 分后继续")).toEqual({
      title: "2 小时 30 分后继续",
      prompt: "continue",
      timing: { kind: "after", after_seconds: 9000 },
      target: { kind: "session", sessionId: "session-42" },
    });
  });

  it.each([
    ["session-a", 60, "一分钟后继续"],
    ["session-b", 5400, "1 小时 30 分后继续"],
  ])("keeps the caller's values for %s", (sessionId, delaySeconds, title) => {
    expect(buildScheduleRequest(sessionId, delaySeconds, title)).toEqual({
      title,
      prompt: "continue",
      timing: { kind: "after", after_seconds: delaySeconds },
      target: { kind: "session", sessionId },
    });
  });
});

/** A host remote that answers with one value. */
function remoteWith(result: unknown): ScheduleRemoteLike {
  return { create: vi.fn(async (_request: ScheduleCreateRequestLike) => result) };
}

describe("submitScheduledContinue", () => {
  it("sends exactly the create request the host expects", async () => {
    const create = vi.fn(async (_request: ScheduleCreateRequestLike) => ({ ok: true, value: { id: "task-1" } }));
    await submitScheduledContinue({ create }, "session-42", 9000, "2 小时 30 分后继续");
    expect(create).toHaveBeenCalledTimes(1);
    expect(create.mock.calls[0]?.[0]).toEqual({
      title: "2 小时 30 分后继续",
      prompt: "continue",
      timing: { kind: "after", after_seconds: 9000 },
      target: { kind: "session", sessionId: "session-42" },
    });
  });

  it("resolves when the host accepts the task", async () => {
    await expect(submitScheduledContinue(remoteWith({ ok: true, value: {} }), "s", 60, "t")).resolves.toBeUndefined();
    await expect(submitScheduledContinue(remoteWith(undefined), "s", 60, "t")).resolves.toBeUndefined();
  });

  it("rejects a failed RemoteResult with a readable reason", async () => {
    const failure = submitScheduledContinue(remoteWith({ ok: false, error: "配额未恢复" }), "s", 60, "t");
    await expect(failure).rejects.toThrow(/创建失败/);
    await expect(failure).rejects.toSatisfy((error: unknown) => String(error).includes("配额未恢复"));
  });

  it("rejects a thrown host error with a readable reason", async () => {
    const create: ScheduleRemoteLike["create"] = async () => {
      throw new Error("网络中断");
    };
    const failure = submitScheduledContinue({ create }, "s", 60, "t");
    await expect(failure).rejects.toThrow(/创建失败/);
    await expect(failure).rejects.toSatisfy((error: unknown) => String(error).includes("网络中断"));
  });

  it("explains a refusal that carries no reason at all", async () => {
    const failure = submitScheduledContinue(remoteWith({ ok: false }), "s", 60, "t");
    await expect(failure).rejects.toSatisfy((error: unknown) => String(error).trim().length > 0);
  });

  it("turns a synchronous throw into a rejected promise", async () => {
    const create: ScheduleRemoteLike["create"] = () => {
      throw new Error("宿主未挂载");
    };
    await expect(submitScheduledContinue({ create }, "s", 60, "t")).rejects.toBeInstanceOf(Error);
  });
});
