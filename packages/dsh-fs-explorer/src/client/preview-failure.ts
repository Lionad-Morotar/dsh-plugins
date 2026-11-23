/**
 * Failure triage for both preview paths.
 *
 * This module exists as its own file for one reason: it is the only part of the
 * preview's pure half that the binary family chunks need, and those chunks must
 * not reach the language catalogue. `preview.ts` re-exports the catalogue's
 * matching functions, so importing anything from it drags all 74 language rows
 * into the bundle — which is the right cost for the entry, where the pane has to
 * answer "which language is this" the moment a file opens, and the wrong cost for
 * a chunk that only wants to name an error.
 *
 * So the dependency arrow points one way: this file imports nothing from the
 * catalogue, and the family chunks import this file. Anything added here must
 * keep that property, or the five family chunks quietly grow again.
 */
import type { AddressAction } from "dsh-fs-address/actions.ts";
import type { TargetKind } from "dsh-fs-address/kind.ts";

/** Why a preview could not read a file. */
export type PreviewFailureKind =
  | "deleted"
  | "denied"
  | "symlink"
  | "binary"
  | "commit-binary"
  | "submodule"
  | "too-large"
  | "unavailable"
  /** The link lands outside the workspace, so the boundary is the answer. */
  | "outside-workspace"
  | "unknown";

/** One classified failure, ready for a title and an action. */
export interface PreviewFailure {
  readonly kind: PreviewFailureKind;
  readonly code: string;
  readonly message: string;
  /**
   * Where the address really points, when the refusal named it.
   *
   * A link that lands on a folder or on nothing produces neither bytes nor a
   * retry that could succeed; the block shows this address and the moves the
   * desktop can still make.
   */
  readonly address?: string;
  /** What that address is; a file needs no recovery moves. */
  readonly targetKind?: TargetKind;
  /** Workspace spelling of {@link address}, when the file view has a row for it. */
  readonly workspacePath?: string;
  /** Recovery moves the address policy offered for this target. */
  readonly actions?: readonly AddressAction[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

/**
 * Map a thrown read to the states the preview has copy for.
 *
 * The host names its refusals with `workspace-file/*` codes, the filesystem
 * layer with POSIX codes; both are matched here so the pane never has to
 * interpret an error itself.
 * @param error - the thrown value.
 * @returns the classified failure.
 */
export function classifyPreviewFailure(error: unknown): PreviewFailure {
  const record = isRecord(error) ? error : {};
  const code = typeof record.code === "string" ? record.code : "";
  const detail = typeof record.detail === "string" ? record.detail : "";
  const message = typeof record.message === "string" && record.message !== "" ? record.message : "读取文件失败";
  const haystack = `${code} ${detail} ${message}`.toLowerCase();
  const address = typeof record.address === "string" && record.address !== "" ? record.address : undefined;
  const targetKind =
    record.targetKind === "file" ||
    record.targetKind === "directory" ||
    record.targetKind === "missing" ||
    record.targetKind === "other"
      ? record.targetKind
      : undefined;
  const workspacePath = typeof record.workspacePath === "string" ? record.workspacePath : undefined;
  // Copied as the host sent it; `readAddressActions` validates it where it is
  // dispatched. Checking here would put the whole list vocabulary into every
  // family chunk for a branch none of them can reach.
  const actions = Array.isArray(record.actions) && record.actions.length > 0 ? record.actions : undefined;
  // The facts travel with every kind: only the symlink branch reads them today,
  // but dropping them here would make the classification the one place a caller
  // cannot recover what the host already said.
  const classify = (kind: PreviewFailureKind): PreviewFailure => ({
    kind,
    code,
    message,
    ...(address === undefined ? {} : { address }),
    ...(targetKind === undefined ? {} : { targetKind }),
    ...(workspacePath === undefined ? {} : { workspacePath }),
    ...(actions === undefined ? {} : { actions }),
  });
  // The boundary answer outranks the link vocabulary: the detail field still
  // says the refusal came from a symlink, but what the reader needs to know is
  // that the target sits outside the workspace.
  if (haystack.includes("outside-workspace") || haystack.includes("outside the session workspace")) {
    return classify("outside-workspace");
  }
  if (haystack.includes("symlink")) return classify("symlink");
  // Git object kinds have their own copy: a submodule is not a text failure,
  // and a binary blob in a commit may not have a family renderer to fall back on.
  if (haystack.includes("git/submodule") || haystack.includes("子模块")) return classify("submodule");
  if (haystack.includes("git/binary") || haystack.includes("提交版本中的文件是二进制")) {
    return classify("commit-binary");
  }
  if (
    haystack.includes("eacces") ||
    haystack.includes("eperm") ||
    haystack.includes("permission") ||
    haystack.includes("denied") ||
    haystack.includes("forbidden") ||
    haystack.includes("权限")
  ) {
    return classify("denied");
  }
  if (
    haystack.includes("not-found") ||
    haystack.includes("not_found") ||
    haystack.includes("enoent") ||
    haystack.includes("no such file") ||
    haystack.includes("deleted") ||
    haystack.includes("不存在")
  ) {
    return classify("deleted");
  }
  if (haystack.includes("not-regular-file") || haystack.includes("not a regular file")) {
    return classify("binary");
  }
  if (haystack.includes("not-text") || haystack.includes("utf-8") || haystack.includes("binary")) {
    return classify("binary");
  }
  if (haystack.includes("too-large") || haystack.includes("too large") || haystack.includes("maxbytes")) {
    return classify("too-large");
  }
  if (haystack.includes("unavailable")) return classify("unavailable");
  return classify("unknown");
}
