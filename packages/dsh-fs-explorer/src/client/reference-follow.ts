/**
 * Turning one written reference into something the workbench can open.
 *
 * A document names its neighbours the way its author thinks about them: a link
 * to a sibling file, a path from the repository root, an absolute path, or a web
 * address. None of those spellings is a workspace path yet, and which one it is
 * cannot be decided by looking at the string alone — `docs/a.md` exists both
 * beside the document and at the root of some repositories. So the answer is a
 * short ordered list of candidates, and the caller asks the file service about
 * each in turn.
 *
 * Everything here is pure: no service, no DOM, no clock. That is what makes the
 * ordering — the part a reader would notice getting wrong — assertable.
 */
import type { FsEntryLike } from "./model.ts";
import { kindOfEntry, type TreeKind } from "./model.ts";

/** What one written reference turned out to name. */
export type FollowTarget =
  | { readonly kind: "external"; readonly href: string }
  | { readonly kind: "path"; readonly path: string };

/** One way of reading a reference as a path, in the order to try it. */
export interface FollowCandidate {
  /** The path as the file service wants it. */
  readonly path: string;
  /** Whether it is a filesystem path outside the workspace root. */
  readonly absolute: boolean;
}

/** One entry a listing confirmed. */
export interface FollowHit {
  readonly path: string;
  readonly kind: TreeKind;
  readonly absolute: boolean;
}

/** A scheme at the start of a reference, which is never a workspace path. */
const SCHEME = /^([A-Za-z][A-Za-z0-9+.-]*):/u;

/** Schemes whose destination is a browser's business. */
const EXTERNAL_SCHEMES: ReadonlySet<string> = new Set(["http", "https", "mailto", "tel"]);

/** A Windows drive letter or a UNC share: absolute on the platform, not on POSIX. */
const WINDOWS_ABSOLUTE = /^(?:[A-Za-z]:[\\/]|\\\\)/u;

/** A `:line` or `:line:column` suffix a document uses when it points into a file. */
const LINE_SUFFIX = /:\d+(?::\d+)?$/u;

/**
 * Whether a path is written as an absolute one.
 * @param target - the reference as written.
 * @returns true for a POSIX absolute, a drive letter or a UNC share.
 */
export function isAbsoluteTarget(target: string): boolean {
  return target.startsWith("/") || WINDOWS_ABSOLUTE.test(target);
}

/**
 * Fold the noise out of one reference and keep what it names.
 *
 * Angle brackets are the Markdown spelling for a destination with spaces, a
 * fragment or a query names a place inside a document rather than the document,
 * and a `:12` suffix names a line. All three are stripped here so the caller
 * never sees them; an in-page anchor leaves nothing at all and answers
 * undefined.
 * @param raw - the reference exactly as the document wrote it.
 * @returns the reference to follow, or undefined when it names nothing openable.
 */
export function parseFollowTarget(raw: string): FollowTarget | undefined {
  let target = raw.trim();
  if (target.startsWith("<") && target.endsWith(">")) target = target.slice(1, -1).trim();
  if (target === "" || target.startsWith("#")) return undefined;
  // A protocol-relative address is a web address; it has no host to resolve
  // against in a workspace and no absolute path either.
  if (target.startsWith("//")) return undefined;

  const scheme = SCHEME.exec(target);
  if (scheme !== null) {
    const name = (scheme[1] ?? "").toLowerCase();
    if (!EXTERNAL_SCHEMES.has(name)) return undefined;
    return { kind: "external", href: target };
  }

  const withoutFragment = target.replace(/[#?].*$/u, "");
  const path = withoutFragment.replace(LINE_SUFFIX, "").replace(/\\/gu, "/");
  return path === "" ? undefined : { kind: "path", path };
}

/**
 * Resolve `.` and `..` segments.
 *
 * A path that climbs above its root answers undefined: the workspace root is the
 * highest address this half can name, and a document that means somewhere
 * outside it has to write an absolute path.
 * @param path - a slash-separated path.
 * @returns the normalized path, or undefined when it escapes its root.
 */
function normalize(path: string): string | undefined {
  const kept: string[] = [];
  for (const segment of path.split("/")) {
    if (segment === "" || segment === ".") continue;
    if (segment === "..") {
      if (kept.length === 0) return undefined;
      kept.pop();
      continue;
    }
    kept.push(segment);
  }
  return kept.join("/");
}

/**
 * The directory one path sits in, as the listing call wants it.
 * @param path - a workspace path or an absolute one.
 * @returns the directory, or the empty string for the workspace root.
 */
export function directoryOf(path: string): string {
  const cut = path.lastIndexOf("/");
  return cut <= 0 ? "" : path.slice(0, cut);
}

/**
 * The ways one reference could be read, most specific first.
 *
 * A relative reference is tried against the document's own folder before the
 * workspace root, because that is what a link in a document means and what a
 * reader would see when they wrote it. A leading slash is tried as a workspace
 * path first: a document inside a workspace that writes `/docs/a.md` almost
 * always means the repository, and the filesystem reading is the fallback rather
 * than the first guess.
 * @param documentPath - the path of the document doing the referring.
 * @param target - the reference, already parsed.
 * @returns the candidates in the order to probe them; empty when none is usable.
 */
export function followCandidates(documentPath: string | undefined, target: string): readonly FollowCandidate[] {
  if (WINDOWS_ABSOLUTE.test(target)) return [{ path: target, absolute: true }];
  // A tilde is the home directory, which this half cannot expand: the host's
  // file service speaks workspace paths and absolute ones only.
  if (target.startsWith("~")) return [];

  if (target.startsWith("/")) {
    const rooted = normalize(target);
    return rooted === undefined || rooted === ""
      ? [{ path: target, absolute: true }]
      : [
          { path: rooted, absolute: false },
          { path: target, absolute: true },
        ];
  }

  const candidates: FollowCandidate[] = [];
  // Beside the document comes first: a link is written from where it sits, so
  // that is the reading its author meant when both readings exist.
  const beside = documentPath === undefined ? undefined : normalize(`${directoryOf(documentPath)}/${target}`);
  if (beside !== undefined && beside !== "") candidates.push({ path: beside, absolute: false });
  const rooted = normalize(target);
  if (rooted !== undefined && rooted !== "" && rooted !== beside) candidates.push({ path: rooted, absolute: false });
  return candidates;
}

/**
 * The entry one listing confirmed, if any.
 *
 * Matching is by basename: the listing already answered for the directory, so
 * the only open question is whether the name is in it and what shape it has.
 * @param entries - the directory's direct children.
 * @param candidate - the path being probed.
 * @returns the confirmed hit, or undefined when the name is not there.
 */
export function matchFollowCandidate(
  entries: readonly FsEntryLike[],
  candidate: FollowCandidate,
): FollowHit | undefined {
  const name = candidate.path.slice(candidate.path.lastIndexOf("/") + 1);
  if (name === "") return undefined;
  const entry = entries.find(item => item.name === name);
  if (entry === undefined) return undefined;
  return { path: candidate.path, kind: kindOfEntry(entry), absolute: candidate.absolute };
}
