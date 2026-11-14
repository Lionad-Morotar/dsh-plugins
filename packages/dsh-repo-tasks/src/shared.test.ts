import { describe, expect, it } from "vitest";
import type { PackageKind, PmName, TaskStatus } from "./shared.ts";
import {
  isPackageKind,
  isPmName,
  isTaskStatus,
  LOCAL_TASKS_RELATIVE_PATH,
  PACKAGE_KINDS,
  PACKAGE_NAME,
  PM_NAMES,
  ROUTE_PREFIX,
  TASK_STATUSES,
} from "./shared.ts";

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

  it("keeps PackageKind exhaustive and includes the local kind", () => {
    const all: PackageKind[] = [...PACKAGE_KINDS];
    expect(all).toEqual(["root", "workspace", "submodule", "local"]);
    for (const kind of all) expect(isPackageKind(kind)).toBe(true);
    expect(isPackageKind("bogus")).toBe(false);
    expect(isPackageKind(undefined)).toBe(false);
  });

  it("keeps PmName exhaustive and includes the shell runner", () => {
    const all: PmName[] = [...PM_NAMES];
    expect(all).toEqual(["pnpm", "npm", "yarn", "shell"]);
    for (const pm of all) expect(isPmName(pm)).toBe(true);
    expect(isPmName("bun")).toBe(false);
    expect(isPmName(undefined)).toBe(false);
    expect(isPmName(null)).toBe(false);
  });

  it("pins the local task file path relative to the workspace root", () => {
    expect(LOCAL_TASKS_RELATIVE_PATH).toBe(".dsh/repo-tasks/repo-tasks.local.json");
    expect(LOCAL_TASKS_RELATIVE_PATH.startsWith("/")).toBe(false);
  });
});
