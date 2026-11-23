/**
 * The preview's failure block, shared by both preview paths.
 *
 * A text page and a binary family file fail for the same reasons and are read by
 * the same person, so they paint the same block: the classified title, its
 * description, the host's own message when there is one, and one retry gesture.
 * Keeping it here is what lets the family chunks — which cannot import the pane,
 * because the pane is the entry that fetches them — reuse it instead of
 * shipping a second copy of the copy table.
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

/**
 * One move the reader can make from a failure block.
 *
 * Already resolved by the caller: this module renders a decision, and only the
 * pane knows which entries (a file view row, a desktop file manager, a
 * clipboard) this deployment really has.
 */
export interface PreviewFailureAction {
  readonly id: AddressActionId;
  readonly label: string;
  readonly run: () => void;
}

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

/** Props of one failure block. */
export interface PreviewFailureViewProps {
  readonly failure: PreviewFailure;
  readonly t: Translate;
  readonly onRetry: () => void;
}

/**
 * Render one classified failure, naming the address when the refusal carried one.
 *
 * Every family chunk carries this block, so it stays small: the address line and
 * the missing retry are all it knows about a named target. The action buttons
 * live in {@link PreviewAddressFailureView} below, which only the text preview
 * mounts, so five chunks do not pay for markup four of them never draw.
 * @param props - the classification, the translator and the retry gesture.
 * @returns the failure block.
 */
export function PreviewFailureView({ failure, t, onRetry }: PreviewFailureViewProps): ReactElement {
  // The address is what the block has to say when the refused read named one.
  const shown = failure.address ?? failure.message;
  return (
    <div className="fx-empty" data-state="failed" data-testid="fs-preview-failed" data-kind={failure.kind}>
      <strong>{failureTitle(failure, t)}</strong>
      <span>{failureDescription(failure, t)}</span>
      {shown === "" ? null : (
        <code className="fx-preview-hint" data-testid={failure.address && "fs-preview-target"}>
          {shown}
        </code>
      )}
      {failure.address === undefined && (
        <button type="button" className="fx-btn" onClick={onRetry} data-testid="fs-preview-retry">
          {t("preview.retry")}
        </button>
      )}
    </div>
  );
}

/** Props of the address state. */
export interface PreviewAddressFailureViewProps {
  readonly failure: PreviewFailure;
  readonly t: Translate;
  /**
   * Recovery moves the caller can actually perform, in policy order.
   *
   * Any move replaces the retry: the address is a fact, so asking the same path
   * again can only produce the same answer. An empty list is still an address
   * state, and it offers no retry either.
   */
  readonly actions: readonly PreviewFailureAction[];
  /** One line reporting the last action's outcome. */
  readonly notice?: string;
}

/**
 * Render a refusal that named the address it refused.
 *
 * This is the state a link landing on a folder or on nothing reaches: the block
 * says where the link points and offers the moves that can change something.
 * It is separate from {@link PreviewFailureView} because a family chunk has no
 * panel stack to open a folder in and no desktop channel of its own, so those
 * bytes belong to the one surface that can actually perform the moves.
 * @param props - the classification, the translator and the resolved moves.
 * @returns the address failure block.
 */
export function PreviewAddressFailureView({
  failure,
  t,
  actions,
  notice,
}: PreviewAddressFailureViewProps): ReactElement {
  return (
    <div
      className="fx-empty"
      data-state="failed"
      data-testid="fs-preview-failed"
      data-kind={failure.kind}
      data-target-kind={failure.targetKind}
    >
      <strong>{failureTitle(failure, t)}</strong>
      <span>{failureDescription(failure, t)}</span>
      {failure.address === undefined ? null : (
        <div className="fx-empty-keys">
          <span>{t("preview.link.target")}</span>
          <code className="fx-preview-hint" data-testid="fs-preview-target">
            {failure.address}
          </code>
        </div>
      )}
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
