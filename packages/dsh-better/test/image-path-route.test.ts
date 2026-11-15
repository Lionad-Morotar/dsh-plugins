/**
 * The `/better/api/image-path` handler.
 *
 * The handler is exported apart from its registration so these cases can drive
 * it through stub req/res pairs. What matters is the status, the JSON body and
 * the two headers — not node's http module.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { describe, expect, it, vi } from "vitest";

import {
  IMAGE_PATH_ROUTE,
  createImagePathHandler,
  registerImagePathRoute,
  type AttachmentHostFace,
  type ImagePathRouteDeps,
  type WebServerFace,
} from "../src/host/image-path-route.ts";

/** What one stubbed response recorded. */
interface Recorded {
  readonly status: number;
  readonly headers: Record<string, string>;
  readonly body: unknown;
}

function stubResponse(): { res: ServerResponse; read: () => Recorded } {
  const state: { status: number; headers: Record<string, string>; text: string } = {
    status: 0,
    headers: {},
    text: "",
  };
  const res = {
    writeHead(status: number, headers?: Record<string, string>) {
      state.status = status;
      state.headers = headers ?? {};
      return res;
    },
    end(chunk?: string) {
      state.text = chunk ?? "";
      return res;
    },
  } as unknown as ServerResponse;
  return {
    res,
    read: () => ({
      status: state.status,
      headers: state.headers,
      body: state.text === "" ? undefined : (JSON.parse(state.text) as unknown),
    }),
  };
}

function stubRequest(url: string, method = "GET"): IncomingMessage {
  return { url, method } as unknown as IncomingMessage;
}

const HASH = "a".repeat(64);

function deps(overrides: Partial<ImagePathRouteDeps> = {}): ImagePathRouteDeps {
  const attachments: AttachmentHostFace = {
    imageHostPath: ref =>
      ref.attachmentId === `sha256:${HASH}` ? `/dsh/attachments/v1/objects/aa/${HASH}` : undefined,
  };
  return { attachments: () => attachments, isFile: async () => true, ...overrides };
}

async function drive(handler: ReturnType<typeof createImagePathHandler>, url: string, method = "GET") {
  const { res, read } = stubResponse();
  await handler(stubRequest(url, method), res);
  return read();
}

describe("createImagePathHandler", () => {
  it("answers the stored path for a known digest", async () => {
    const recorded = await drive(createImagePathHandler(deps()), `${IMAGE_PATH_ROUTE}?sha256=${HASH}`);
    expect(recorded.status).toBe(200);
    expect(recorded.headers["content-type"]).toBe("application/json; charset=utf-8");
    expect(recorded.body).toEqual({ path: `/dsh/attachments/v1/objects/aa/${HASH}` });
  });

  it("rejects non-GET requests", async () => {
    const recorded = await drive(createImagePathHandler(deps()), `${IMAGE_PATH_ROUTE}?sha256=${HASH}`, "POST");
    expect(recorded.status).toBe(405);
    expect(recorded.body).toEqual({ error: "method-not-allowed" });
  });

  it("rejects anything that is not a lowercase SHA-256", async () => {
    for (const value of ["", "abc", "A".repeat(64), `${"a".repeat(63)}g`]) {
      const recorded = await drive(createImagePathHandler(deps()), `${IMAGE_PATH_ROUTE}?sha256=${value}`);
      expect(recorded.status).toBe(400);
      expect(recorded.body).toEqual({ error: "invalid-sha256" });
    }
  });

  it("answers 404 when the backend is not host-file-backed", async () => {
    const recorded = await drive(
      createImagePathHandler(deps({ attachments: () => ({ imageHostPath: () => undefined }) })),
      `${IMAGE_PATH_ROUTE}?sha256=${HASH}`,
    );
    expect(recorded.status).toBe(404);
    expect(recorded.body).toEqual({ error: "not-host-backed" });
  });

  it("answers 404 when the object is gone or unreadable", async () => {
    const recorded = await drive(
      createImagePathHandler(deps({ isFile: async () => false })),
      `${IMAGE_PATH_ROUTE}?sha256=${HASH}`,
    );
    expect(recorded.status).toBe(404);
    expect(recorded.body).toEqual({ error: "not-found" });
  });

  it("does not offer a path when the attachment provider is absent", async () => {
    const recorded = await drive(
      createImagePathHandler(deps({ attachments: () => undefined })),
      `${IMAGE_PATH_ROUTE}?sha256=${HASH}`,
    );
    expect(recorded.status).toBe(404);
    expect(recorded.body).toEqual({ error: "no-attachments" });
  });

  it("flattens a throwing provider into a 500 body", async () => {
    const recorded = await drive(
      createImagePathHandler(deps({ attachments: () => { throw new Error("secret path /private") } })),
      `${IMAGE_PATH_ROUTE}?sha256=${HASH}`,
    );
    expect(recorded.status).toBe(500);
    expect(recorded.body).toEqual({ error: "internal" });
  });

  it("passes the declared media type through and defaults unknown ones to PNG", async () => {
    const imageHostPath = vi.fn(() => undefined);
    await drive(createImagePathHandler(deps({ attachments: () => ({ imageHostPath }) })), `${IMAGE_PATH_ROUTE}?sha256=${HASH}&mediaType=image/webp`);
    expect(imageHostPath).toHaveBeenLastCalledWith(expect.objectContaining({ mediaType: "image/webp" }));
    await drive(createImagePathHandler(deps({ attachments: () => ({ imageHostPath }) })), `${IMAGE_PATH_ROUTE}?sha256=${HASH}&mediaType=text/html`);
    expect(imageHostPath).toHaveBeenLastCalledWith(expect.objectContaining({ mediaType: "image/png" }));
  });
});

describe("registerImagePathRoute", () => {
  it("registers one exact route and returns its disposer", () => {
    const dispose = vi.fn();
    const register = vi.fn(() => dispose);
    const server = { register } as unknown as WebServerFace;
    expect(registerImagePathRoute(server, deps())).toBe(dispose);
    expect(register).toHaveBeenCalledWith(expect.objectContaining({ kind: "exact", path: IMAGE_PATH_ROUTE }));
  });
});
