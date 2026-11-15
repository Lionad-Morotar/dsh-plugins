/**
 * Turning an image a document references into something an `<img>` can show.
 *
 * A document writes `![shot](../debug/a.png)` and means the file beside it; the
 * same path written in another document means another file. Resolution is
 * therefore the one the follow gesture already owns — beside the document first,
 * then from the workspace root — and this module only adds the one thing a
 * picture needs that a link does not: bytes.
 *
 * What comes back is bytes and their type, not a URL. The entry bundle must
 * stay free of object-URL plumbing — that belongs to the lazily loaded engine
 * chunks, and the build asserts it — so the half that paints the picture makes
 * the URL, and the half that owns the file service only reads. A picture read
 * once is kept for as long as the pane lives, because a reader scrolling past
 * the same screenshot twice should not pay for it twice.
 */
import { mimeFor } from "dsh-preview-viewers/image.ts";

import { followCandidates, parseFollowTarget } from "./reference-follow.ts";
import { normalizeBytes, type WorkspaceFilesFace } from "./wire.ts";

/** One image a renderer can display: its bytes and the type they are sent as. */
export interface ImageBytes {
  readonly data: Uint8Array;
  readonly mime: string;
}

/** What one resolver needs from the pane that owns it. */
export interface ImageLinkOptions {
  readonly files: WorkspaceFilesFace;
  readonly sessionId: string;
  /** The document whose folder a relative path is read from. */
  readonly documentPath?: string;
}

/** The resolver one pane holds. */
export interface ImageLinks {
  /**
   * The bytes for one written destination.
   * @param target - the destination exactly as the document wrote it.
   * @returns the bytes and type, or undefined when the document named nothing
   * that could be read as an image.
   */
  load(target: string): Promise<ImageBytes | undefined>;
}

/**
 * Build the resolver for one document.
 * @param options - file service, session, base document and URL hooks.
 * @returns the resolver; `dispose` releases its URLs.
 */
export function createImageLinks(options: ImageLinkOptions): ImageLinks {
  const { files, sessionId, documentPath } = options;
  const cache = new Map<string, Promise<ImageBytes | undefined>>();

  /**
   * Read one candidate and hand back a URL for it.
   *
   * A read failure is the next candidate's cue rather than an error to report:
   * the same relative path exists in exactly one of the two readings, and the
   * one that answers is the file the author meant.
   */
  const read = async (path: string): Promise<ImageBytes | undefined> => {
    const mime = mimeFor(path);
    if (mime === null) return undefined;
    const response = await files.readBytes?.(sessionId, path, {});
    const normalized = normalizeBytes(response);
    if (!normalized.ok) return undefined;
    return { data: normalized.value.data, mime };
  };

  return {
    load(target: string): Promise<ImageBytes | undefined> {
      const parsed = parseFollowTarget(target);
      // A remote address is not read here: fetching it would turn opening a
      // document into a request to whatever host it names.
      if (parsed === undefined || parsed.kind !== "path") return Promise.resolve(undefined);
      const key = `${documentPath ?? ""}\u0000${parsed.path}`;
      const cached = cache.get(key);
      if (cached !== undefined) return cached;
      const pending = (async (): Promise<ImageBytes | undefined> => {
        for (const candidate of followCandidates(documentPath, parsed.path)) {
          try {
            const bytes = await read(candidate.path);
            if (bytes !== undefined) return bytes;
          } catch {
            // A refused read is a candidate that is not there; try the next one.
          }
        }
        return undefined;
      })();
      cache.set(key, pending);
      return pending;
    },
  };
}
