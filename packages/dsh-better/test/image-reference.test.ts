/**
 * The image-reference writer and resolver.
 *
 * These cases pin the parts that are easy to get subtly wrong without a
 * browser: which spelling reaches the model, when the chip is attempted before
 * plain text, and how a message image's object URL becomes a stored path.
 */
import { createHash } from "node:crypto";
import { describe, expect, it, vi } from "vitest";

import { DICTIONARIES } from "../src/client/dictionaries.ts";
import { IMAGE_REFERENCE_ICON_KEY } from "../src/client/image-reference-icon.tsx";
import {
  absoluteFileAddress,
  ATTACHMENT_TEXT_RULE_ID,
  attachmentDigestOf,
  createAttachmentTextRule,
  createImageReferenceSource,
  imageReferenceLabel,
  installImageReference,
  imageReferencePayload,
  imageRefClipboardText,
  insertImageReference,
  referenceImage,
  resolveImagePath,
  sha256Hex,
  workspaceReferencePath,
  type ImageInsertionDeps,
  type ImageInputFace,
  type ImageReferenceRunDeps,
  type ImageReferenceSpan,
} from "../src/client/image-reference.ts";

const SPAN: ImageReferenceSpan = { start: 0, end: 0, draftRev: 7 };

function insertion(overrides: Partial<ImageInsertionDeps> = {}): ImageInsertionDeps {
  return {
    captureSpan: () => SPAN,
    insertReference: () => true,
    insertText: () => true,
    canInsertReference: true,
    ...overrides,
  };
}

function runDeps(overrides: Partial<ImageReferenceRunDeps> = {}): ImageReferenceRunDeps {
  return {
    translate: key => key,
    resolvePath: async () => "/repo/assets/photo.png",
    currentSessionId: () => "session-1",
    cwdOf: () => "/repo",
    inputFor: () => ({ actions: { captureInsertion: () => SPAN, insertText: () => true }, insertReference: () => true, focus: () => {} }),
    canInsertReference: () => true,
    notify: () => {},
    ...overrides,
  };
}

describe("workspaceReferencePath", () => {
  it("relativizes a file under the session cwd", () => {
    expect(workspaceReferencePath("/repo/assets/a.png", "/repo")).toBe("assets/a.png");
    expect(workspaceReferencePath("/repo/assets/a.png", "/repo/")).toBe("assets/a.png");
  });

  it("keeps an absolute path outside the workspace", () => {
    expect(workspaceReferencePath("/other/a.png", "/repo")).toBe("/other/a.png");
    // A sibling whose name merely starts with the cwd is not inside it.
    expect(workspaceReferencePath("/repo2/a.png", "/repo")).toBe("/repo2/a.png");
  });

  it("matches a Windows prefix without rewriting the tail's spelling", () => {
    expect(workspaceReferencePath("C:\\Repo\\Assets\\A.png", "c:\\repo")).toBe("Assets/A.png");
  });
});

describe("imageReferencePayload", () => {
  it("uses the host's display name and falls back to the leaf", () => {
    expect(imageReferencePayload("assets/a.png", "photo.png").label).toBe("assets/a.png");
    expect(imageReferencePayload("assets/a.png", "photo.png").ref).toContain('"name":"photo.png"');
    expect(imageReferencePayload("assets/a.png", undefined).ref).toContain('"name":"a.png"');
  });

  it("quotes a path with whitespace and keeps both spellings in the ref", () => {
    const payload = imageReferencePayload("assets/my photo.png", "photo.png", "/repo/assets/my photo.png");
    expect(payload.text).toBe('@"assets/my photo.png"');
    expect(payload.ref).toContain("/repo/assets/my photo.png");
    expect(imageRefClipboardText(payload.ref)).toBe('@"assets/my photo.png"');
  });
});

describe("insertImageReference", () => {
  it("writes a chip on the first accepted span", () => {
    const insertReference = vi.fn(() => true);
    const insertText = vi.fn(() => true);
    const result = insertImageReference(insertion({ insertReference, insertText }), imageReferencePayload("a.png", "a.png"));
    expect(result).toBe("reference");
    expect(insertReference).toHaveBeenCalledTimes(1);
    expect(insertText).not.toHaveBeenCalled();
  });

  it("re-captures once when the first chip write loses its revision", () => {
    const insertReference = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
    const result = insertImageReference(insertion({ insertReference }), imageReferencePayload("a.png", "a.png"));
    expect(result).toBe("reference");
    expect(insertReference).toHaveBeenCalledTimes(2);
  });

  it("falls back to plain text when no reference source is registered", () => {
    const insertReference = vi.fn(() => true);
    const insertText = vi.fn(() => true);
    const result = insertImageReference(
      insertion({ canInsertReference: false, insertReference, insertText }),
      imageReferencePayload("a.png", "a.png"),
    );
    expect(result).toBe("text");
    expect(insertReference).not.toHaveBeenCalled();
    expect(insertText).toHaveBeenCalledWith("@a.png", SPAN);
  });

  it("reports failure when the composer has no span to write at", () => {
    const result = insertImageReference(
      insertion({ captureSpan: () => undefined }),
      imageReferencePayload("a.png", "a.png"),
    );
    expect(result).toBe("failed");
  });
});

describe("resolveImagePath", () => {
  it("trusts a path the host already resolved", async () => {
    const readBytes = vi.fn();
    const path = await resolveImagePath(
      { url: "blob:https://app/1", path: "/repo/a.png" },
      { readBytes, digest: async () => "unused", lookup: async () => "unused" },
    );
    expect(path).toBe("/repo/a.png");
    expect(readBytes).not.toHaveBeenCalled();
  });

  it("hashes a message image's bytes and asks the host for the stored path", async () => {
    const bytes = new TextEncoder().encode("image-bytes").buffer;
    const lookup = vi.fn(async () => "/Users/lionad/.dsh/attachments/v1/objects/aa/hash");
    const path = await resolveImagePath(
      { url: "blob:https://app/1" },
      { readBytes: async () => bytes, digest: async () => "a".repeat(64), lookup },
    );
    expect(path).toBe("/Users/lionad/.dsh/attachments/v1/objects/aa/hash");
    expect(lookup).toHaveBeenCalledWith("a".repeat(64));
  });

  it("ignores schemes whose bytes this page cannot read", async () => {
    const readBytes = vi.fn();
    expect(await resolveImagePath({ url: "file:///tmp/a.png" }, { readBytes, digest: async () => "x", lookup: async () => "y" })).toBeUndefined();
    expect(readBytes).not.toHaveBeenCalled();
  });
});

describe("sha256Hex", () => {
  it("matches node's digest", async () => {
    const bytes = new TextEncoder().encode("hello").buffer;
    expect(await sha256Hex(bytes)).toBe(createHash("sha256").update("hello").digest("hex"));
  });
});

describe("referenceImage", () => {
  it("inserts the workspace-relative path and focuses the composer", async () => {
    const insertReference = vi.fn(() => true);
    const focus = vi.fn();
    const facade: ImageInputFace = {
      actions: { captureInsertion: () => SPAN, insertText: () => true },
      insertReference,
      focus,
    };
    const ok = await referenceImage(
      { url: "blob:https://app/1", name: "photo.png" },
      runDeps({ inputFor: () => facade }),
    );
    expect(ok).toBe(true);
    expect(insertReference).toHaveBeenCalledWith(
      expect.objectContaining({ label: "assets/photo.png", clipboardText: "@assets/photo.png", appearance: "file" }),
      SPAN,
    );
    expect(focus).toHaveBeenCalled();
  });

  it("omits the file glyph for a stored object that has no preview to open", () => {
    const payload = imageReferencePayload(`/home/.dsh/attachments/v1/objects/02/${"a".repeat(64)}`, "image.png");
    expect(payload.appearance).toBeUndefined();
    expect(imageReferencePayload("assets/a.png", "a.png").appearance).toBe("file");
  });

  it("uses an absolute path for an image outside the workspace", async () => {
    const insertReference = vi.fn(() => true);
    const ok = await referenceImage(
      { url: "blob:https://app/1" },
      runDeps({
        resolvePath: async () => "/Users/lionad/.dsh/attachments/v1/objects/aa/hash",
        inputFor: () => ({ actions: { captureInsertion: () => SPAN, insertText: () => true }, insertReference }),
      }),
    );
    expect(ok).toBe(true);
    expect(insertReference).toHaveBeenCalledWith(
      expect.objectContaining({ clipboardText: "@/Users/lionad/.dsh/attachments/v1/objects/aa/hash" }),
      SPAN,
    );
  });

  it("says why when the image has no path or no session", async () => {
    const noPath = vi.fn();
    expect(await referenceImage({ url: "file:///tmp/a.png" }, runDeps({ resolvePath: async () => undefined, notify: noPath }))).toBe(false);
    expect(noPath).toHaveBeenCalledWith("image.noPath");

    const noSession = vi.fn();
    expect(await referenceImage({ url: "blob:x" }, runDeps({ currentSessionId: () => undefined, notify: noSession }))).toBe(false);
    expect(noSession).toHaveBeenCalledWith("image.noSession");
  });
});

describe("createImageReferenceSource", () => {
  it("rebuilds the mention from a chip ref", async () => {
    const source = createImageReferenceSource();
    const payload = imageReferencePayload("assets/my photo.png", "photo.png", "/repo/assets/my photo.png");
    expect(source.codec.clipboardText(payload.ref)).toBe('@"assets/my photo.png"');
    expect(await source.codec.serialize(payload.ref)).toBe('@"assets/my photo.png"');
    expect(source.codec.clipboardText("not-json")).toBe("@not-json");
  });

  it("opens only paths the right panel can render", () => {
    const open = vi.fn(() => true);
    const source = createImageReferenceSource(open);
    const image = imageReferencePayload("assets/a.png", "a.png", "/repo/assets/a.png");
    const attachment = imageReferencePayload("@/Users/lionad/.dsh/attachments/v1/objects/aa/hash", "image.png", "/Users/lionad/.dsh/attachments/v1/objects/aa/hash");
    expect(source.openReference({}, { ref: image.ref })).toBe(true);
    expect(source.openReference({}, { ref: attachment.ref })).toBe(false);
    expect(open).toHaveBeenCalledWith("/repo/assets/a.png");
  });
});

describe("absoluteFileAddress", () => {
  it("encodes every segment and keeps a drive colon literal", () => {
    expect(absoluteFileAddress("/Users/lionad/a b/图片.png")).toBe(
      "dsh-resource://file/absolute/Users/lionad/a%20b/%E5%9B%BE%E7%89%87.png",
    );
    expect(absoluteFileAddress("C:\\work\\a.png")).toBe("dsh-resource://file/absolute/C:/work/a.png");
  });
});

describe("image reference copy", () => {
  it("exists in every dictionary, so the row never prints a raw key", () => {
    for (const key of ["image.reference", "image.noPath", "image.noSession", "image.failed"]) {
      for (const [locale, dictionary] of Object.entries(DICTIONARIES)) {
        expect(dictionary[key], `${locale}:${key}`).toBeTypeOf("string");
        expect(dictionary[key]).not.toBe("");
      }
    }
    expect(DICTIONARIES.zh?.["image.reference"]).toBe("引用路径");
    expect(DICTIONARIES.en?.["image.reference"]).toBe("Reference image path");
  });
});

describe("installImageReference", () => {
  /** A context whose two optional services are captured for inspection. */
  function fakeContext() {
    const registrations: { contribution?: Record<string, unknown>; icon?: unknown; node?: unknown; rule?: unknown } = {};
    const slots = {
      inject: (_key: string, callback: () => () => void) => {
        callback();
        return () => {};
      },
      register: (options: { readonly name: string; readonly key: string }) => {
        if (options.name === "contextMenu.icon") registrations.icon = options;
        if (options.name === "conversation.user.text.node") registrations.node = options;
        return () => {};
      },
    };
    const ctx = {
      sessions: { list: { getSnapshot: () => ({ byId: {} }) } },
      slots,
      inject: <T,>(names: readonly string[], callback: (scope: T) => void) => {
        const scope: Record<string, unknown> = {
          effect: (run: () => () => void) => {
            run();
            return () => {};
          },
        };
        if (names.includes("uiConversation")) {
          scope.uiConversation = {
            userText: {
              register: (rule: unknown) => {
                registrations.rule = rule;
                return () => {};
              },
            },
          };
        }
        if (names.includes("contextMenus")) {
          scope.contextMenus = {
            register: (contribution: Record<string, unknown>) => {
              registrations.contribution = contribution;
              return () => {};
            },
            notify: () => {},
          };
        }
        callback(scope as unknown as T);
        return () => {};
      },
    } as unknown as Parameters<typeof installImageReference>[0];
    return { ctx, registrations };
  }

  it("registers the user-text rule and its node under one id", () => {
    const { ctx, registrations } = fakeContext();
    installImageReference(ctx, { translate: key => key, currentSessionId: () => "s1" });
    expect(registrations.rule).toEqual(expect.objectContaining({ id: ATTACHMENT_TEXT_RULE_ID, order: 20 }));
    expect(registrations.node).toEqual({
      name: "conversation.user.text.node",
      key: ATTACHMENT_TEXT_RULE_ID,
      priority: 100,
    });
  });

  it("registers the icon the menu row names", () => {
    const { ctx, registrations } = fakeContext();
    installImageReference(ctx, { translate: key => key, currentSessionId: () => "s1" });
    expect(registrations.icon).toEqual({ name: "contextMenu.icon", key: IMAGE_REFERENCE_ICON_KEY });
  });

  it("offers the row for a local image and names its icon", () => {
    const { ctx, registrations } = fakeContext();
    installImageReference(ctx, { translate: key => key, currentSessionId: () => "s1" });
    const resolve = registrations.contribution?.resolve as (target: unknown) => readonly { icon?: { key?: string } }[];
    const actions = resolve({ url: "blob:https://app/1" });
    expect(actions).toHaveLength(1);
    expect(actions[0]?.icon?.key).toBe(IMAGE_REFERENCE_ICON_KEY);
  });

  it("declines a remote image that has no local path", () => {
    const { ctx, registrations } = fakeContext();
    installImageReference(ctx, { translate: key => key, currentSessionId: () => "s1" });
    const resolve = registrations.contribution?.resolve as (target: unknown) => readonly unknown[];
    expect(resolve({ url: "https://example.com/a.png" })).toEqual([]);
    expect(resolve({ url: "https://example.com/a.png", path: "/repo/a.png" })).toHaveLength(1);
  });
});

describe("attachment labels", () => {
  const HASH = "02ddfcc1" + "0".repeat(56);

  it("recognises only a content-addressed leaf as an attachment object", () => {
    expect(attachmentDigestOf(`/home/.dsh/attachments/v1/objects/02/${HASH}`)).toBe(HASH);
    expect(attachmentDigestOf("/repo/assets/a.png")).toBeUndefined();
    expect(attachmentDigestOf("/repo/assets/" + "a".repeat(64))).toBeUndefined();
  });

  it("uses the path for real files and a short digest label for objects", () => {
    const translate = (key: string) => (key === "image.label" ? "图片" : key);
    expect(imageReferenceLabel("assets/a.png", translate)).toBe("assets/a.png");
    expect(imageReferenceLabel(`/home/.dsh/attachments/v1/objects/02/${HASH}`, translate)).toBe("图片 · 02ddfcc1");
  });

  it("labels sent user text with the same short name and keeps the host's file node", () => {
    const translate = (key: string) => (key === "image.label" ? "图片" : key);
    const rule = createAttachmentTextRule(translate);
    const text = `看图 @/home/.dsh/attachments/v1/objects/02/${HASH} 谢谢`;
    const node = rule.match(text, 0);
    expect(node).toEqual({
      id: "better.image-attachment",
      start: 3,
      end: 3 + 1 + `/home/.dsh/attachments/v1/objects/02/${HASH}`.length,
      data: { path: `/home/.dsh/attachments/v1/objects/02/${HASH}`, label: "图片 · 02ddfcc1" },
    });
    expect(rule.match("普通文字 @assets/a.png", 0)).toBeUndefined();
  });
});
