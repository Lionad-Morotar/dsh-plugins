import { describe, expect, it } from "vitest";
import type { TaskStatus } from "./shared.ts";
import { isTaskStatus, PACKAGE_NAME, ROUTE_PREFIX, TASK_STATUSES } from "./shared.ts";

describe("shared contract", () => {
  it("pins the ids both halves are keyed by", () => {
    expect(PACKAGE_NAME).toBe("dsh-repo-tasks");
    expect(ROUTE_PREFIX).toBe("/repo-tasks/api");
  });

  it("keeps TaskStatus exhaustive: every literal passes the guard and nothing else does", () => {
    const all: TaskStatus[] = [...TASK_STATUSES];
    expect(all).toEqual(["running", "stopping", "finished", "failed"]);
    for (const status of all) expect(isTaskStatus(status)).toBe(true);
    expect(isTaskStatus("bogus")).toBe(false);
    expect(isTaskStatus(undefined)).toBe(false);
  });
});
