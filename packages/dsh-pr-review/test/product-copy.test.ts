/**
 * The product's write posture, guarded on the copy a reader actually sees.
 *
 * Write operations are allowed in principle: the panel no longer promises
 * "read-only" anywhere, and the idle hint explains the workspace default
 * instead of a write prohibition. These cases scan the runtime dictionaries,
 * the market meta, the README and the package description so a regression to
 * the old boundary fails here rather than shipping to the store.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { EN, ZH } from "../src/client/copy.ts";
import enMeta from "../locale/en.json" with { type: "json" };
import zhMeta from "../locale/zh.json" with { type: "json" };

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");
const readme = readFileSync(join(packageRoot, "README.md"), "utf8");
const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8")) as { description?: string };

/** The read-only product boundary the panel must not claim again. */
const BANNED = [
  "不做任何写操作",
  "只读开放 PR",
  "只读，凭据留在宿主",
  "S1 只读不写",
  "没有任何写入口",
  "只读是代码性质",
  "read-only",
  "Reads open pulls only",
  "nothing is ever written",
];

describe("the write posture in the copy", () => {
  it("keeps every runtime string free of the read-only boundary", () => {
    for (const [name, table] of [["zh", ZH], ["en", EN]] as const) {
      for (const [key, value] of Object.entries(table)) {
        for (const phrase of BANNED) {
          expect(value.includes(phrase), `${name} ${key} contains ${phrase}`).toBe(false);
        }
      }
    }
  });

  it("keeps the market meta and the package description free of the boundary", () => {
    const surfaces = [zhMeta["meta.description"], enMeta["meta.description"], manifest.description ?? ""];
    for (const surface of surfaces) {
      for (const phrase of BANNED) {
        expect(surface.includes(phrase), `${surface} contains ${phrase}`).toBe(false);
      }
    }
  });

  it("keeps the README free of the boundary", () => {
    for (const phrase of BANNED) {
      expect(readme.includes(phrase), `README contains ${phrase}`).toBe(false);
    }
  });

  it("states the write posture honestly: writes allowed in principle, endpoints in a later slice", () => {
    expect(readme).toContain("写方法原则上允许");
    expect(readme).toContain("repo-default");
  });

  it("the idle hint explains the workspace default instead of a prohibition", () => {
    expect(ZH["pr-review.idleHint"]).toContain("默认取当前工作区的 Gitee 远端");
    expect(EN["pr-review.idleHint"]).toContain("defaults to");
    expect(ZH["pr-review.idleHint"]).toContain("owner/repo");
    expect(EN["pr-review.idleHint"]).toContain("owner/repo");
  });
});
