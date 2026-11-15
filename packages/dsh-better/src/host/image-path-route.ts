/**
 * The `/better/api/image-path` route.
 *
 * A message image reaches the browser as an object URL built from the stored
 * bytes; nothing in the DOM names the file. The one identity both sides share
 * is the digest of those bytes, so the client hashes the blob and asks this
 * route to translate the digest into the provider's own storage path. The
 * answer comes from `AttachmentStore.imageHostPath()` — the same seam the
 * model-facing prompt uses — rather than from an assumed `DSH_HOME` layout.
 *
 * The route is read-only and same-origin. Every failure is flattened to a JSON
 * body: an exception escaping into the web server would take down the route
 * table, and a backend error may name a path the browser has no business
 * seeing.
 */
import { stat } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";

/** The exact route this module registers. */
export const IMAGE_PATH_ROUTE = "/better/api/image-path";

/** The four image media types the attachment store admits. */
type HostImageMediaType = "image/gif" | "image/jpeg" | "image/png" | "image/webp";

/** The structural slice of `ctx.attachments` this route reads. */
export interface AttachmentHostFace {
  /**
   * Locate the provider-owned normalized object in the harness host filesystem.
   * @param ref - durable image reference; only its id names the object.
   * @returns an absolute host path, or undefined when the backend is not host-file-backed.
   */
  imageHostPath(ref: {
    readonly attachmentId: string;
    readonly mediaType: HostImageMediaType;
    readonly bytes: number;
    readonly width: number;
    readonly height: number;
  }): string | undefined;
}

/** Everything the handler needs from the host half. */
export interface ImagePathRouteDeps {
  /** Read the mounted attachment provider on each request; it may arrive or leave with the fiber. */
  readonly attachments: () => AttachmentHostFace | undefined;
  /** Whether the path is a regular file; defaults to `node:fs/promises.stat`. */
  readonly isFile?: (path: string) => Promise<boolean>;
}

/** Structural slice of the webServer service. */
export interface WebServerFace {
  register(route: {
    readonly kind: "exact" | "prefix";
    readonly path: string;
    readonly handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>;
  }): () => void;
}

/** SHA-256 digests are exactly 64 lowercase hex characters. */
const SHA256 = /^[a-f0-9]{64}$/u;

/** Declared media types are echoed into a reference; anything else falls back to PNG. */
const MEDIA_TYPES = new Set<HostImageMediaType>(["image/gif", "image/jpeg", "image/png", "image/webp"]);

/** Write one JSON response with the headers every branch shares. */
function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  res.end(JSON.stringify(body));
}

/** The default file check; a missing or unreadable object is simply not a path we can offer. */
async function isRegularFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

/**
 * Build the request handler.
 * @param deps - attachment provider and file check.
 * @returns a handler that always answers, never throws.
 */
export function createImagePathHandler(
  deps: ImagePathRouteDeps,
): (req: IncomingMessage, res: ServerResponse) => Promise<void> {
  const isFile = deps.isFile ?? isRegularFile;
  return async (req, res) => {
    try {
      if (req.method !== "GET") {
        sendJson(res, 405, { error: "method-not-allowed" });
        return;
      }
      const url = new URL(req.url ?? "/", "http://better.local");
      const hash = url.searchParams.get("sha256") ?? "";
      if (!SHA256.test(hash)) {
        sendJson(res, 400, { error: "invalid-sha256" });
        return;
      }
      const attachments = deps.attachments();
      if (attachments === undefined) {
        sendJson(res, 404, { error: "no-attachments" });
        return;
      }
      const declared = url.searchParams.get("mediaType") ?? "";
      const mediaType: HostImageMediaType = MEDIA_TYPES.has(declared as HostImageMediaType)
        ? (declared as HostImageMediaType)
        : "image/png";
      let path: string | undefined;
      try {
        // `imageHostPath` validates the id and composes the object location; the
        // metadata fields exist only to satisfy the reference shape.
        path = attachments.imageHostPath({ attachmentId: `sha256:${hash}`, mediaType, bytes: 0, width: 0, height: 0 });
      } catch {
        path = undefined;
      }
      if (path === undefined || path === "") {
        sendJson(res, 404, { error: "not-host-backed" });
        return;
      }
      if (!(await isFile(path))) {
        sendJson(res, 404, { error: "not-found" });
        return;
      }
      sendJson(res, 200, { path });
    } catch {
      sendJson(res, 500, { error: "internal" });
    }
  };
}

/**
 * Register the route on a live web server.
 * @param webServer - host web server.
 * @param deps - attachment provider and file check.
 * @returns the registration disposer.
 */
export function registerImagePathRoute(webServer: WebServerFace, deps: ImagePathRouteDeps): () => void {
  return webServer.register({ kind: "exact", path: IMAGE_PATH_ROUTE, handler: createImagePathHandler(deps) });
}
