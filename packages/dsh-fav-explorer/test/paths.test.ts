import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { Context } from "@deepseek-ai/cordis";

import { FavStorageService } from "../src/index.ts";

describe("favorite path resolution", () => {
  it("normalizes literal paths without requiring them to exist", async () => {
    const home = join("/tmp", "dsh-fav-generic-home");
    const service = new FavStorageService(new Context(), { home });

    await expect(service.resolve({ resourcePath: "~/docs/../notes/todo.md", cwd: "/ignored" }))
      .resolves.toBe(`${home}/notes/todo.md`);
    await expect(service.resolve({ resourcePath: "docs/../notes/./missing.md", cwd: "/work/project" }))
      .resolves.toBe("/work/project/notes/missing.md");
    await expect(service.resolve({ resourcePath: "/var/tmp/../opt/missing.md", cwd: "/ignored" }))
      .resolves.toBe("/var/opt/missing.md");
  });

  it("preserves Windows drive and UNC forms instead of treating them as POSIX relatives", async () => {
    const service = new FavStorageService(new Context(), { home: "/tmp/dsh-fav-generic-home" });

    await expect(service.resolve({ resourcePath: "C:\\work\\..\\notes\\todo.md", cwd: "/ignored" }))
      .resolves.toBe("C:\\notes\\todo.md");
    await expect(service.resolve({ resourcePath: "folder\\..\\note.md", cwd: "D:\\work\\project" }))
      .resolves.toBe("D:\\work\\project\\note.md");
    await expect(service.resolve({ resourcePath: "\\\\server\\share\\dir\\..\\note.md", cwd: "/ignored" }))
      .resolves.toBe("\\\\server\\share\\note.md");
  });
});
