import { describe, expect, it } from "vitest";
import type { TranslateNS } from "@deepseek-ai/dsh-client-ui-slots";

import { NS, zh, type RepoTasksKey } from "./locales.ts";
import { triggerLabel } from "./trigger-label.ts";

/** Interpolating double over the real zh dictionary: copy is part of the contract. */
const t = ((key: RepoTasksKey, params?: Record<string, string | number>): string => {
  let text: string = zh[key];
  for (const [name, value] of Object.entries(params ?? {})) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}) as TranslateNS<typeof NS>;

describe("triggerLabel", () => {
  it("shows the workspace script total, not the task count", () => {
    expect(triggerLabel(19, 0, t)).toBe("19 个仓库任务");
  });

  it("appends the running count only while something runs", () => {
    expect(triggerLabel(19, 2, t)).toBe("19 个仓库任务（2 运行中）");
  });

  it("uses the singular form for a single script", () => {
    expect(triggerLabel(1, 0, t)).toBe("1 个仓库任务");
  });

  it("reads as the bare control name before the scripts answer lands", () => {
    expect(triggerLabel(undefined, 0, t)).toBe("仓库任务");
  });

  it("keeps the running suffix while the total is still loading", () => {
    expect(triggerLabel(undefined, 3, t)).toBe("仓库任务（3 运行中）");
  });
});
