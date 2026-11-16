/**
 * The small form a commit action opens in.
 *
 * It is a sibling of the context menu, not a modal: the repository panel stays
 * readable behind it, and the form only owns the fields the chosen action
 * needs, including the mainline selector a merge replay requires.
 * Escape and an outside press close it, the first field takes focus on open, and
 * closing hands the keyboard back to the row that started the gesture.
 *
 * Styling is local because the package stylesheet is shared with the rest of the
 * panel; a floating form has to paint an opaque surface even when a skin
 * publishes a translucent layer token, so the surface is restated at alpha 1
 * instead of trusting the token.
 */
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";

import {
  refActionIssue,
  resetConfirmIssue,
  type CommitActionIssue,
  type CommitActionState,
  type CommitResetMode,
  type CommitTagKind,
} from "./commit-action.ts";
import type { CommitMenuAnchor } from "./commit-menu.ts";
import type { Translate } from "./copy.ts";
import { resolveBranchKit } from "./platform.ts";

/** Props for one open action form. */
export interface CommitActionViewProps {
  readonly state: CommitActionState;
  readonly anchor: CommitMenuAnchor;
  readonly t: Translate;
  readonly onEdit: (edit: {
    readonly name?: string;
    readonly tagKind?: CommitTagKind;
    readonly message?: string;
    readonly checkout?: boolean;
    readonly mainline?: number;
    readonly noFastForward?: boolean;
    readonly resetMode?: CommitResetMode;
  }) => void;
  /**
   * The branch the view last saw, used to confirm a hard reset.
   *
   * Null means the view could not read one (a detached HEAD); hard then has
   * nothing to compare the typing to and can never be submitted.
   */
  readonly branch?: string | null;
  readonly onSubmit: () => void;
  readonly onClose: () => void;
  /** The control the keyboard goes back to when the form closes. */
  readonly returnFocus: () => HTMLElement | null;
}

const FORM_SKIN = {
  "--gx-font": '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
  "--gx-fs": "var(--dsh-content-font-size, 14px)",
  "--gx-text": "var(--dsw-alias-label-primary, inherit)",
  "--gx-border": "var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))",
  "--gx-panel-2": "var(--dsw-alias-bg-layer-2, Canvas)",
  "--gx-hover": "var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))",
} as CSSProperties;

const CARD: CSSProperties = {
  position: "fixed",
  zIndex: 61,
  width: "min(320px, calc(100vw - 16px))",
  padding: 12,
  border: "1px solid var(--gx-border)",
  borderRadius: 8,
  background: "rgb(from var(--gx-panel-2) r g b / 1)",
  color: "var(--gx-text)",
  boxShadow: "0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",
  fontFamily: "var(--gx-font)",
  fontSize: "calc(var(--gx-fs) * 0.8571)",
  lineHeight: 1.45,
};

const LABEL: CSSProperties = { display: "flex", flexDirection: "column", gap: 4, marginTop: 10 };

const FIELD: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "5px 8px",
  border: "1px solid var(--gx-border)",
  borderRadius: 5,
  background: "transparent",
  color: "inherit",
  font: "inherit",
};

/** The colour a consequence the reader cannot undo is painted in. */
const DANGER = "var(--dsw-alias-label-error, crimson)";

const ROW: CSSProperties = { display: "flex", gap: 8, marginTop: 12, justifyContent: "flex-end" };

const BUTTON: CSSProperties = {
  padding: "4px 12px",
  border: "1px solid var(--gx-border)",
  borderRadius: 5,
  background: "transparent",
  color: "inherit",
  font: "inherit",
  cursor: "pointer",
};

/** Short display form of a commit id; the row already paints seven characters. */
function shortHash(hash: string): string {
  return hash.slice(0, 7);
}

/** Localize one validation issue. */
function issueText(issue: CommitActionIssue, t: Translate): string {
  return t(`commit.action.error.${issue}`);
}

/** The heading for one action kind. */
function formTitle(kind: CommitActionState["kind"], t: Translate): string {
  if (kind === "add-tag") return t("commit.action.addTag.title");
  if (kind === "create-branch") return t("commit.action.createBranch.title");
  if (kind === "cherry-pick") return t("commit.action.cherryPick.title");
  if (kind === "revert") return t("commit.action.revert.title");
  if (kind === "merge") return t("commit.action.merge.title");
  if (kind === "rebase") return t("commit.action.rebase.title");
  if (kind === "reset") return t("commit.action.reset.title");
  if (kind === "delete-tag") return t("ref.action.deleteTag.title");
  if (kind === "rename-branch") return t("ref.action.renameBranch.title");
  if (kind === "delete-branch") return t("ref.action.deleteBranch.title");
  return t("commit.action.checkout.title");
}

/** The confirm button's text, including the "and check out" branch form. */
function submitText(state: CommitActionState, submitting: boolean, t: Translate): string {
  if (state.kind === "checkout") {
    return submitting ? t("commit.action.checkout.submitting") : t("commit.action.checkout.submit");
  }
  if (state.kind === "cherry-pick") {
    return submitting ? t("commit.action.cherryPick.submitting") : t("commit.action.cherryPick.submit");
  }
  if (state.kind === "revert") {
    return submitting ? t("commit.action.revert.submitting") : t("commit.action.revert.submit");
  }
  if (state.kind === "merge") {
    return submitting ? t("commit.action.merge.submitting") : t("commit.action.merge.submit");
  }
  if (state.kind === "rebase") {
    return submitting ? t("commit.action.rebase.submitting") : t("commit.action.rebase.submit");
  }
  if (state.kind === "reset") {
    return submitting ? t("commit.action.reset.submitting") : t("commit.action.reset.submit");
  }
  if (state.kind === "delete-tag") {
    return submitting ? t("ref.action.deleteTag.submitting") : t("ref.action.deleteTag.submit");
  }
  if (state.kind === "rename-branch") {
    return submitting ? t("ref.action.renameBranch.submitting") : t("ref.action.renameBranch.submit");
  }
  if (state.kind === "delete-branch") {
    return submitting ? t("ref.action.deleteBranch.submitting") : t("ref.action.deleteBranch.submit");
  }
  if (state.kind === "create-branch" && state.checkout === true) {
    return t("commit.action.createBranch.submitCheckedOut");
  }
  return submitting ? t("commit.action.submitting") : t("commit.action.submit");
}

/** One radio row for a reset mode, with the effect it has on the repository. */
function ResetModeChoice({
  value,
  checked,
  label,
  hint,
  disabled,
  onPick,
}: {
  readonly value: CommitResetMode;
  readonly checked: boolean;
  readonly label: string;
  readonly hint: string;
  readonly disabled: boolean;
  readonly onPick: (value: CommitResetMode) => void;
}): ReactNode {
  return (
    <label style={{ display: "flex", alignItems: "flex-start", gap: 6, marginTop: 6 }}>
      <input
        type="radio"
        name="gx-commit-action-reset-mode"
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onPick(value)}
        autoFocus={value === "soft"}
        data-testid={`gx-commit-action-reset-${value}`}
      />
      <span>
        <span style={{ display: "block" }}>{label}</span>
        <span style={{ display: "block", opacity: 0.7 }}>{hint}</span>
      </span>
    </label>
  );
}

/** One radio row for the tag kind. */
function TagKindChoice({
  value,
  checked,
  label,
  onPick,
}: {
  readonly value: CommitTagKind;
  readonly checked: boolean;
  readonly label: string;
  readonly onPick: (value: CommitTagKind) => void;
}): ReactNode {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
      <input
        type="radio"
        name="gx-commit-action-tag-kind"
        value={value}
        checked={checked}
        onChange={() => onPick(value)}
        data-testid={`gx-commit-action-tag-kind-${value}`}
      />
      {label}
    </label>
  );
}

/**
 * Render one action form.
 * @param props - the form state, its anchor and the gestures it reports.
 * @returns the portalled card.
 */
export function CommitActionView({
  state,
  anchor,
  t,
  onEdit,
  onSubmit,
  onClose,
  returnFocus,
  branch,
}: CommitActionViewProps) {
  const card = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef(returnFocus);
  returnFocusRef.current = returnFocus;
  const [position, setPosition] = useState<CSSProperties>({ left: anchor.x, top: anchor.y });
  const submitting = state.phase === "submitting";
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Keep the card inside the viewport once it has a size. The pointer position
  // is the only thing known before layout, and a form opened near the bottom
  // edge would otherwise offer its buttons off screen.
  useEffect(() => {
    const element = card.current;
    if (element === null) return;
    const margin = 8;
    const left = Math.min(Math.max(anchor.x, margin), Math.max(margin, window.innerWidth - element.offsetWidth - margin));
    const top = Math.min(Math.max(anchor.y, margin), Math.max(margin, window.innerHeight - element.offsetHeight - margin));
    setPosition({ left, top });
  }, [anchor.x, anchor.y]);

  // Escape and an outside press both dismiss. A submit in flight is the one
  // exception: the request owns the form, and closing it would leave the reader
  // without the refusal or the success that is about to arrive.
  useEffect(() => {
    const onPointerDown = (event: PointerEvent): void => {
      if (submitting) return;
      if (!(event.target instanceof Node)) return;
      if (card.current?.contains(event.target) === true) return;
      closeRef.current();
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "Escape" || event.isComposing || submitting) return;
      event.preventDefault();
      event.stopPropagation();
      closeRef.current();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [submitting]);

  useEffect(
    () => () => {
      returnFocusRef.current()?.focus({ preventScroll: true });
    },
    [],
  );

  const title = formTitle(state.kind, t);
  const message = state.error ?? (state.issue === undefined ? undefined : issueText(state.issue, t));
  const alsoCheckout = state.kind === "create-branch" && state.checkout === true;
  // Only a merge has a parent list worth choosing from; the row carries this
  // list because the form has no commit lookup of its own.
  const mainlines = state.kind === "cherry-pick" || state.kind === "revert" ? (state.target.parents?.length ?? 0) : 0;
  // Choosing a parent is the reader's decision, so the button stays unusable
  // until one is picked: an untouched submit must not mean "first parent".
  const mainlineMissing = mainlines > 1 && state.mainline === undefined;
  const resetMode = state.resetMode ?? "soft";
  // The same rule the validator applies, read on every render: the confirm
  // button has to be unusable before the request exists, not after a refusal.
  const resetIssue = resetConfirmIssue(state, branch);
  // A reset moves a branch, so a detached HEAD has nothing to name. The host
  // refuses it anyway; saying so here keeps the form from offering a click that
  // cannot work.
  const resetDetached = state.kind === "reset" && (branch === undefined || branch === null);
  // The three ref edits act on a name, not on the commit row: the same rule the
  // validator uses is read here so the button is unusable before a request can
  // exist, and the name being deleted is the one the chip showed.
  const refIssue = refActionIssue(state, branch);
  const ref = state.ref;
  const destructive = state.kind === "delete-tag" || state.kind === "delete-branch";

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (!submitting) onSubmit();
  };

  const cardElement = (
    <div
      ref={card}
      className="gx-commit-action"
      role="dialog"
      aria-label={title}
      data-testid="gx-commit-action"
      style={{ ...FORM_SKIN, ...CARD, ...position }}
    >
      <form onSubmit={submit} noValidate>
        <strong style={{ display: "block" }}>{title}</strong>
        <span
          style={{
            display: "block",
            marginTop: 2,
            opacity: 0.7,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
          title={`${ref === undefined ? "" : `${ref.name} @ `}${state.target.hash} ${state.target.subject}`}
        >
          {ref === undefined
            ? `${shortHash(state.target.hash)} ${state.target.subject}`
            : `${ref.name} @ ${shortHash(state.target.hash)}`}
        </span>

        {state.kind === "checkout" ? (
          <p style={{ margin: "8px 0 0", opacity: 0.7 }}>{t("commit.action.checkout.hint")}</p>
        ) : state.kind === "cherry-pick" || state.kind === "revert" ? (
          <>
            <p style={{ margin: "8px 0 0", opacity: 0.7 }}>
              {state.kind === "cherry-pick"
                ? t("commit.action.cherryPick.hint")
                : t("commit.action.revert.hint")}
            </p>
            {mainlines > 1 ? (
              <label style={LABEL}>
                <span>{t("commit.action.mainline")}</span>
                <select
                  data-testid="gx-commit-action-mainline"
                  style={FIELD}
                  value={state.mainline === undefined ? "" : String(state.mainline)}
                  disabled={submitting}
                  autoFocus
                  onChange={event => {
                    const picked = event.currentTarget.value;
                    if (picked === "") return;
                    onEdit({ mainline: Number(picked) });
                  }}
                >
                  <option value="" disabled>
                    {t("commit.action.mainlinePlaceholder")}
                  </option>
                  {Array.from({ length: mainlines }, (_, index) => index + 1).map(parent => (
                    <option key={parent} value={parent}>
                      {parent}
                    </option>
                  ))}
                </select>
                {mainlineMissing ? (
                  <span data-testid="gx-commit-action-mainline-hint" style={{ opacity: 0.7 }}>
                    {issueText("mainlineRequired", t)}
                  </span>
                ) : null}
              </label>
            ) : null}
          </>
        ) : state.kind === "merge" ? (
          <>
            <p style={{ margin: "8px 0 0", opacity: 0.7 }}>{t("commit.action.merge.hint")}</p>
            <label style={{ ...LABEL, flexDirection: "row", alignItems: "center", gap: 6 }}>
              <input
                type="checkbox"
                data-testid="gx-commit-action-no-ff"
                checked={state.noFastForward !== false}
                disabled={submitting}
                onChange={event => onEdit({ noFastForward: event.currentTarget.checked })}
                autoFocus
              />
              <span>{t("commit.action.merge.noFastForward")}</span>
            </label>
          </>
        ) : state.kind === "rebase" ? (
          <p style={{ margin: "8px 0 0", opacity: 0.7 }}>{t("commit.action.rebase.hint")}</p>
        ) : state.kind === "reset" ? (
          <>
            <p style={{ margin: "8px 0 0", opacity: 0.7 }}>{t("commit.action.reset.hint")}</p>
            {resetDetached ? (
              <p data-testid="gx-commit-action-reset-detached" style={{ margin: "6px 0 0", opacity: 0.85 }}>
                {t("commit.action.reset.detached")}
              </p>
            ) : null}
            <fieldset style={{ ...LABEL, border: 0, padding: 0 }}>
              <legend style={{ padding: 0 }}>{t("commit.action.reset.mode")}</legend>
              <ResetModeChoice
                value="soft"
                checked={resetMode === "soft"}
                label={t("commit.action.reset.soft")}
                hint={t("commit.action.reset.softHint")}
                disabled={submitting}
                onPick={mode => onEdit({ resetMode: mode })}
              />
              <ResetModeChoice
                value="mixed"
                checked={resetMode === "mixed"}
                label={t("commit.action.reset.mixed")}
                hint={t("commit.action.reset.mixedHint")}
                disabled={submitting}
                onPick={mode => onEdit({ resetMode: mode })}
              />
              <ResetModeChoice
                value="hard"
                checked={resetMode === "hard"}
                label={t("commit.action.reset.hard")}
                hint={t("commit.action.reset.hardHint")}
                disabled={submitting}
                onPick={mode => onEdit({ resetMode: mode })}
              />
            </fieldset>
            {resetMode === "hard" ? (
              <>
                <p style={{ margin: "8px 0 0", opacity: 0.7 }}>{t("commit.action.reset.branchHint")}</p>
                <label style={LABEL}>
                  <span>{t("commit.action.reset.branchLabel")}</span>
                  <input
                    data-testid="gx-commit-action-name"
                    style={FIELD}
                    value={state.name}
                    placeholder={branch ?? ""}
                    spellCheck={false}
                    autoComplete="off"
                    disabled={submitting}
                    onChange={event => onEdit({ name: event.currentTarget.value })}
                    autoFocus
                  />
                </label>
              </>
            ) : null}
            {resetIssue === null || state.name === "" ? null : (
              <div
                data-testid="gx-commit-action-reset-warning"
                style={{ marginTop: 8, color: "var(--dsw-alias-label-warning, #a15c00)" }}
              >
                {issueText(resetIssue, t)}
              </div>
            )}
          </>
        ) : state.kind === "rename-branch" ? (
          <>
            <p style={{ margin: "8px 0 0", opacity: 0.7 }}>{t("ref.action.renameBranch.hint")}</p>
            <label style={LABEL}>
              <span>{t("ref.action.renameBranch.label")}</span>
              <input
                data-testid="gx-commit-action-name"
                style={FIELD}
                value={state.name}
                placeholder={t("ref.action.renameBranch.placeholder")}
                spellCheck={false}
                autoComplete="off"
                disabled={submitting}
                onChange={event => onEdit({ name: event.currentTarget.value })}
                onFocus={event => event.currentTarget.select()}
                autoFocus
              />
            </label>
          </>
        ) : state.kind === "delete-tag" ? (
          <p data-testid="gx-commit-action-danger" style={{ margin: "8px 0 0", color: DANGER }}>
            {t("ref.action.deleteTag.hint")}
          </p>
        ) : state.kind === "delete-branch" ? (
          <>
            <p data-testid="gx-commit-action-danger" style={{ margin: "8px 0 0", color: DANGER }}>
              {t("ref.action.deleteBranch.hint")}
            </p>
            {refIssue === null ? null : (
              <div data-testid="gx-commit-action-ref-warning" style={{ marginTop: 8, color: DANGER }}>
                {issueText(refIssue, t)}
              </div>
            )}
          </>
        ) : (
          <label style={LABEL}>
            <span>{t("commit.action.name")}</span>
            <input
              data-testid="gx-commit-action-name"
              style={FIELD}
              value={state.name}
              placeholder={state.kind === "add-tag" ? t("commit.action.namePlaceholder.tag") : t("commit.action.namePlaceholder.branch")}
              spellCheck={false}
              autoComplete="off"
              disabled={submitting}
              onChange={event => onEdit({ name: event.currentTarget.value })}
              onFocus={event => event.currentTarget.select()}
              autoFocus
            />
          </label>
        )}

        {state.kind === "create-branch" ? (
          <>
            <label style={{ ...LABEL, flexDirection: "row", alignItems: "center", gap: 6 }}>
              <input
                type="checkbox"
                data-testid="gx-commit-action-checkout"
                checked={state.checkout === true}
                disabled={submitting}
                onChange={event => onEdit({ checkout: event.currentTarget.checked })}
              />
              <span>{t("commit.action.createBranch.checkout")}</span>
            </label>
            <p style={{ margin: "6px 0 0", opacity: 0.7 }}>
              {alsoCheckout
                ? t("commit.action.createBranch.checkoutHint")
                : t("commit.action.createBranch.hint")}
            </p>
          </>
        ) : null}

        {state.kind === "add-tag" ? (
          <fieldset style={{ ...LABEL, border: 0, padding: 0 }}>
            <legend style={{ padding: 0 }}>{t("commit.action.tagKind")}</legend>
            <div style={{ display: "flex", gap: 16 }}>
              <TagKindChoice
                value="lightweight"
                checked={state.tagKind === "lightweight"}
                label={t("commit.action.lightweight")}
                onPick={tagKind => onEdit({ tagKind })}
              />
              <TagKindChoice
                value="annotated"
                checked={state.tagKind === "annotated"}
                label={t("commit.action.annotated")}
                onPick={tagKind => onEdit({ tagKind })}
              />
            </div>
          </fieldset>
        ) : null}

        {state.kind === "add-tag" && state.tagKind === "annotated" ? (
          <label style={LABEL}>
            <span>{t("commit.action.message")}</span>
            <textarea
              data-testid="gx-commit-action-message"
              style={{ ...FIELD, minHeight: 56, resize: "vertical" }}
              value={state.message}
              disabled={submitting}
              onChange={event => onEdit({ message: event.currentTarget.value })}
            />
          </label>
        ) : null}

        {message === undefined ? null : (
          <div role="alert" data-testid="gx-commit-action-error" style={{ marginTop: 10, color: "var(--dsw-alias-label-error, crimson)" }}>
            {message}
          </div>
        )}

        {state.notice === undefined ? null : (
          <div role="status" data-testid="gx-commit-action-notice" style={{ marginTop: 10, opacity: 0.85 }}>
            {state.notice}
          </div>
        )}

        <div style={ROW}>
          <button
            type="button"
            style={BUTTON}
            data-testid="gx-commit-action-cancel"
            disabled={submitting}
            onClick={onClose}
          >
            {t("commit.action.cancel")}
          </button>
          <button
            type="submit"
            style={destructive ? { ...BUTTON, borderColor: DANGER, color: DANGER } : BUTTON}
            data-testid="gx-commit-action-submit"
            disabled={submitting || resetIssue !== null || resetDetached || mainlineMissing || refIssue !== null}
            autoFocus={state.kind === "checkout" || state.kind === "rebase"}
          >
            {submitText(state, submitting, t)}
          </button>
        </div>
      </form>
    </div>
  );

  const portal = resolveBranchKit().createPortal;
  if (portal === undefined || typeof document === "undefined") return cardElement;
  return portal(cardElement, document.body);
}
