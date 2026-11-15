/**
 * The browser half's image-path lookup.
 *
 * A message image reaches the page as an object URL built from the stored
 * bytes; nothing in the DOM names the file. The one identity both sides share
 * is the digest of those bytes, so this module hashes the blob and asks the
 * host's `/better/api/image-path` route to translate that digest into the
 * provider's own storage path.
 *
 * The absolute-address grammar lives here too because it is the other thing a
 * resolved path feeds: the chip click that reopens the image in the right
 * panel.
 */

/** The host route that maps an image digest to its stored path. */
export const IMAGE_PATH_ROUTE = "/better/api/image-path";

/** Only the parts of the shared `image` menu target this plugin reads. */
export interface ImageReferenceTarget {
  readonly sessionId?: string;
  readonly url: string;
  readonly name?: string;
  readonly mediaType?: string;
  readonly path?: string;
}

/** One path lookup's moving parts, replaceable in tests. */
export interface ImagePathDeps {
  readonly readBytes: (url: string) => Promise<ArrayBuffer | undefined>;
  readonly digest: (bytes: ArrayBuffer) => Promise<string | undefined>;
  readonly lookup: (hash: string) => Promise<string | undefined>;
}

/** SHA-256 of one buffer as lowercase hex, or undefined where WebCrypto is absent. */
export async function sha256Hex(bytes: ArrayBuffer): Promise<string | undefined> {
  const subtle = globalThis.crypto?.subtle;
  if (subtle === undefined) return undefined;
  try {
    const digest = await subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
  } catch {
    return undefined;
  }
}

/** The URL schemes whose bytes this page can read for hashing. */
const READABLE_URL = /^(?:blob:|data:|https?:)/iu;

/**
 * Resolve one image's canonical path.
 *
 * A target that already carries a path is trusted as-is; the host computed it
 * from the file it is displaying. Everything else is identified by the digest
 * of its own bytes, which the host translates back into the attachment object
 * it stored.
 * @param target - the clicked image.
 * @param deps - byte reader, digest and host lookup; defaults bind to the page.
 * @returns the absolute path, or undefined when this image has none.
 */
export async function resolveImagePath(
  target: ImageReferenceTarget,
  deps: ImagePathDeps = pageImagePathDeps(),
): Promise<string | undefined> {
  const direct = target.path?.trim();
  if (direct !== undefined && direct !== "") return direct;
  if (!READABLE_URL.test(target.url)) return undefined;
  const bytes = await deps.readBytes(target.url);
  if (bytes === undefined || bytes.byteLength === 0) return undefined;
  const digest = await deps.digest(bytes);
  if (digest === undefined || digest === "") return undefined;
  return deps.lookup(digest);
}

/** Bind the lookup machinery to this page's `fetch` and WebCrypto. */
export function pageImagePathDeps(): ImagePathDeps {
  return {
    readBytes: async (url) => {
      try {
        const response = await fetch(url);
        return response.ok ? await response.arrayBuffer() : undefined;
      } catch {
        return undefined;
      }
    },
    digest: sha256Hex,
    lookup: async (hash) => {
      try {
        const response = await fetch(`${IMAGE_PATH_ROUTE}?sha256=${encodeURIComponent(hash)}`, {
          credentials: "same-origin",
        });
        if (!response.ok) return undefined;
        const body = (await response.json()) as { readonly path?: unknown };
        return typeof body.path === "string" && body.path !== "" ? body.path : undefined;
      } catch {
        return undefined;
      }
    },
  };
}

/** The absolute-address grammar the sidebar's resource model reads. */
export function absoluteFileAddress(path: string): string {
  const normalized = path.replace(/\\/gu, "/");
  const unc = normalized.startsWith("//");
  const encoded = normalized
    .replace(/^\/+/u, "")
    .split("/")
    .map(segment => encodeURIComponent(segment).replace(/%3A/giu, ":"))
    .join("/");
  return `dsh-resource://file/absolute/${unc ? "/" : ""}${encoded}`;
}
