/**
 * The preview's failure block, shared by both preview paths.
 *
 * A text page and a binary family file fail for the same reasons and are read by
 * the same person, so they paint the same block: the classified title, its
 * description, the host's own message when there is one, and either a retry or
 * the moves that can change something. Keeping it here is what lets the family
 * chunks — which cannot import the pane, because the pane is the entry that
 * fetches them — reuse the one block instead of shipping a second copy.
 *
 * The classification itself stays in `preview-failure.ts`; this module only
 * renders a decision someone else already made. It imports that module rather
 * than `preview.ts` so a family chunk that renders a failure never pulls in the
 * language catalogue `preview.ts` re-exports.
 */
import type { ReactElement } from "react";

import type { AddressActionId } from "dsh-fs-address/actions.ts";

import type { Translate } from "./copy.ts";
import type { PreviewFailure } from "./preview-failure.ts";

function failureTitle(failure: PreviewFailure, t: Translate): string {
  // A link that lands on a folder or on nothing is still a symlink refusal, but
  // "cannot read a symbolic link" says nothing a reader can act on.
  if (failure.kind === "symlink") {
    if (failure.targetKind === "directory") return t("preview.link.directory.title");
    if (failure.targetKind === "missing") return t("preview.link.missing.title");
  }
  switch (failure.kind) {
    case "deleted":
      return t("preview.deleted.title");
    case "denied":
      return t("preview.denied.title");
    case "symlink":
      return t("preview.symlink.title");
    case "binary":
      return t("preview.binary.title");
    case "commit-binary":
      return t("preview.commitBinary.title");
    case "submodule":
      return t("preview.submodule.title");
    case "too-large":
      return t("preview.tooLarge.title");
    case "unavailable":
      return t("preview.unavailable.title");
    case "outside-workspace":
      return t("preview.link.outside.title");
    default:
      return t("preview.unknown.title");
  }
}

function failureDescription(failure: PreviewFailure, t: Translate): string {
  if (failure.kind === "symlink") {
    if (failure.targetKind === "directory") return t("preview.link.directory.description");
    if (failure.targetKind === "missing") return t("preview.link.missing.description");
  }
  switch (failure.kind) {
    case "deleted":
      return t("preview.deleted.description");
    case "denied":
      return t("preview.denied.description");
    case "symlink":
      return t("preview.symlink.description");
    case "binary":
      return t("preview.binary.description");
    case "commit-binary":
      return t("preview.commitBinary.description");
    case "submodule":
      return t("preview.submodule.description");
    case "too-large":
      return t("preview.tooLarge.description");
    case "unavailable":
      return t("preview.unavailable.description");
    case "outside-workspace":
      return t("preview.link.outside.description");
    default:
      return t("preview.unknown.description");
  }
}

/** One move the reader can make from a failure block. */
export interface PreviewFailureAction {
  readonly id: AddressActionId;
  readonly label: string;
  readonly run: () => void;
}

/** Props of one failure block. */
export interface PreviewFailureViewProps {
  readonly failure: PreviewFailure;
  readonly t: Translate;
  /** Retry gesture; only offered when the refusal named no address. */
  readonly onRetry: () => void;
  /**
   * Recovery moves the caller can actually perform, in policy order.
   *
   * Any move replaces the retry: the address is a fact, so asking the same path
   * again can only produce the same answer. Empty still means an address state,
   * with no retry either.
   */
  readonly actions?: readonly PreviewFailureAction[];
  /** One line reporting the last action's outcome. */
  readonly notice?: string;
}

/**
 * Render one classified failure, naming the address when the refusal carried one.
 *
 * The address state shows the refusal's own facts plus the moves the caller can
 * perform; a refusal with no address keeps the retry. One renderer serves both
 * surfaces, so the family chunks and the text pane cannot drift apart.
 * @param props - the classification, the translator, the retry and any moves.
 * @returns the failure block.
 */
export function PreviewFailureView({
  failure,
  t,
  onRetry,
  actions = [],
  notice,
}: PreviewFailureViewProps): ReactElement {
  const named = failure.address !== undefined;
  return (
    <div
      className="fx-empty"
      data-state="failed"
      data-testid="fs-preview-failed"
      data-kind={failure.kind}
      {...(failure.targetKind === undefined ? {} : { "data-target-kind": failure.targetKind })}
    >
      <strong>{failureTitle(failure, t)}</strong>
      <span>{failureDescription(failure, t)}</span>
      {named ? (
        <div className="fx-empty-keys">
          {/* A dangling link's canonical address is the link itself, so the
              label must not promise a target the reader will not find. */}
          <span>{failure.targetKind === "missing" ? t("preview.link.linkPath") : t("preview.link.target")}</span>
          <code className="fx-preview-hint" data-testid="fs-preview-target">
            {failure.address}
          </code>
        </div>
      ) : failure.message === "" ? null : (
        <code className="fx-preview-hint">{failure.message}</code>
      )}
      {named ? (
        <div className="fx-empty-keys">
          {actions.map(action => (
            <button
              key={action.id}
              type="button"
              className="fx-btn"
              onClick={action.run}
              data-testid={`fs-preview-action-${action.id}`}
            >
              {action.label}
            </button>
          ))}
        </div>
      ) : (
        <button type="button" className="fx-btn" onClick={onRetry} data-testid="fs-preview-retry">
          {t("preview.retry")}
        </button>
      )}
      {notice === undefined ? null : (
        <span role="status" data-testid="fs-preview-action-notice">
          {notice}
        </span>
      )}
    </div>
  );
}

/** The loading block both paths paint while their read is in flight. */
export function PreviewLoadingView({ t }: { readonly t: Translate }): ReactElement {
  return (
    <div className="fx-loading" role="status" aria-live="polite" data-testid="fs-preview-loading">
      <span className="fx-spinner" aria-hidden="true" />
      {t("preview.loading")}
    </div>
  );
}
