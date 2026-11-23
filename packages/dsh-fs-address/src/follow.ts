import type { TargetDescriptionKey } from "./copy.ts";
import type { TargetKind } from "./kind.ts";

export interface FollowInput {
  /** Whether the address itself is a symlink. */
  readonly linked: boolean;
  /** Absolute path after resolving the link, or the address itself when not linked. */
  readonly address: string;
  readonly kind: TargetKind;
}

export interface FollowOutcome {
  readonly kind: TargetKind;
  /** Whether this read crossed a link. A plain file is readable without following. */
  readonly follow: boolean;
  /** Whether the target can be consumed as file bytes. */
  readonly readable: boolean;
  readonly address: string;
  readonly descriptionKey: TargetDescriptionKey;
}

const DESCRIPTION_KEYS: Record<TargetKind, TargetDescriptionKey> = {
  file: "fsAddress.target.file",
  directory: "fsAddress.target.directory",
  missing: "fsAddress.target.missing",
  other: "fsAddress.target.other",
};

/**
 * Only a link to a regular file is worth crossing. Directories, special files
 * and gone targets stay on the explanatory branch: skipping them is not an
 * error, it is the answer that lets a panel name what the link points at.
 */
export function shouldFollow(kind: TargetKind, linked: boolean): boolean {
  return linked && kind === "file";
}

export function followOutcome(input: FollowInput): FollowOutcome {
  return {
    kind: input.kind,
    follow: shouldFollow(input.kind, input.linked),
    readable: input.kind === "file",
    address: input.address,
    descriptionKey: DESCRIPTION_KEYS[input.kind],
  };
}
