/**
 * The preview toolbar's breadcrumb and its sibling flyout.
 *
 * The toolbar used to show one opaque path string. Walking up from the open
 * file means two separate questions: where am I (the crumb row) and what else
 * sits beside me (the flyout). They share one component because the flyout is
 * always anchored to, and owned by, the crumb that opened it.
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactElement,
} from "react";

import type { Translate } from "./copy.ts";
import { badgeFor, buildTree, iconFor, isAbsolutePath, joinPath, listingPath, type TreeNode } from "./model.ts";
import { previewCrumbs } from "./preview-crumbs-model.ts";
import { FolderIcon } from "./tree.tsx";
import type { ExternalGrantOutcome, ExternalListOutcome } from "./workspace-face.ts";
import { describeFailure, normalizeListing, type WorkspaceFilesFace } from "./wire.ts";

/**
 * The two calls the flyout makes outside the workspace: list a directory a
 * grant covers, and record the grant itself.
 *
 * Both are the view's `WorkspaceClient` bound to the open session, so a grant
 * made from the breadcrumb and one made from a tree row are the same consent.
 */
export interface PreviewCrumbsExternal {
  list(dir: string, signal?: AbortSignal): Promise<ExternalListOutcome>;
  grant(dir: string, signal?: AbortSignal): Promise<ExternalGrantOutcome>;
}

export interface PreviewCrumbsProps {
  readonly path: string;
  readonly sessionId?: string;
  readonly files?: WorkspaceFilesFace;
  /**
   * The authorized channel for directories `files` refuses.
   *
   * The workspace gateway confines listing to the workspace, so an absolute
   * path goes here instead: the same consent door the file tree's rows use,
   * reading the same per-workspace grants. A path with no grant answers
   * `needs-authorization`, and the flyout offers the grant button on the spot.
   * Absent keeps absolute paths on the label rendering.
   */
  readonly external?: PreviewCrumbsExternal;
  readonly t: Translate;
  /** 由调用方判定：提交版本、工作区外绝对路径、缺文件服务时传 false。 */
  readonly interactive: boolean;
  /** 不可交互时挂在容器 title 上说明原因。 */
  readonly unavailableReason?: string;
  /** 选中同级条目：文件开同级面板，目录也按目录语义交给调用方。 */
  readonly onOpenPeer: (path: string, kind: "file" | "directory") => void;
}

/** 本组件自己的文案，下一步并进 PREVIEW_COPY。 */
export const PREVIEW_CRUMBS_COPY: { zh: Record<string, string>; en: Record<string, string> } = {
  zh: {
    "preview.crumbs.open": "打开同级面板",
    "preview.crumbs.loading": "载入中…",
    "preview.crumbs.empty": "空目录",
    "preview.crumbs.failed": "读取目录失败",
    "preview.crumbs.truncated": "仅显示前 {count} 项",
    "preview.crumbs.needsAuthorization": "此目录在工作区外，需要授权",
    "preview.crumbs.authorize": "授权访问此目录",
  },
  en: {
    "preview.crumbs.open": "Open the sibling panel",
    "preview.crumbs.loading": "Loading…",
    "preview.crumbs.empty": "Empty directory",
    "preview.crumbs.failed": "Could not read the directory",
    "preview.crumbs.truncated": "Showing the first {count} items",
    "preview.crumbs.needsAuthorization": "This directory sits outside the workspace",
    "preview.crumbs.authorize": "Authorize this directory",
  },
};

/** One directory the flyout is showing, with the state of its listing. */
interface PeersState {
  /** The directory that was asked for; the head line shows it verbatim. */
  readonly dir: string;
  /**
   * `needs-authorization` is a state, not a failure: the host refused because
   * nobody has granted this path yet, which the flyout answers with a button
   * rather than an error line.
   */
  readonly status: "loading" | "ready" | "failed" | "needs-authorization";
  readonly nodes: readonly TreeNode[];
  /** Prefix for a peer's own path: the host's normalized dir when it sent one. */
  readonly prefix: string;
  readonly truncated: boolean;
  /** Failure detail, kept for the status row's tooltip only. */
  readonly message: string;
  /** The resolved directory a grant would cover; shown on the consent row. */
  readonly target?: string;
}

/** Gap between the crumb button and the flyout, and the viewport margin. */
const FLYOUT_GAP = 4;
const VIEWPORT_MARGIN = 8;
/** The flyout's narrowest width; clamping uses it so the card never leaves the viewport. */
const FLYOUT_MIN_WIDTH = 220;

function failedPeers(dir: string, message: string): PeersState {
  return { dir, status: "failed", nodes: [], prefix: dir, truncated: false, message };
}

/** One listing in the shape both channels fold down to. */
interface ListingShape {
  readonly path?: string;
  readonly entries: readonly { readonly name: string; readonly kind?: string; readonly type?: string }[];
  readonly truncated?: boolean;
}

/** Fold one listing into the flyout state; the asked dir survives a missing path. */
function readyPeers(dir: string, listing: ListingShape): PeersState {
  return {
    dir,
    status: "ready",
    nodes: buildTree(listing.entries),
    // The host answers with the directory it actually read, which may be
    // normalized differently from what was asked for; peer paths follow it.
    prefix: typeof listing.path === "string" ? listing.path : dir,
    truncated: listing.truncated === true,
    message: "",
  };
}

/** Fold a workspace listing into the flyout state; a failure keeps the asked dir. */
function peersFromListing(dir: string, normalized: ReturnType<typeof normalizeListing>): PeersState {
  return normalized.ok ? readyPeers(dir, normalized.listing) : failedPeers(dir, normalized.message);
}

/** The consent row a `needs-authorization` answer paints. */
function needsAuthorization(dir: string, message: string, target?: string): PeersState {
  return {
    dir,
    status: "needs-authorization",
    nodes: [],
    prefix: target ?? dir,
    truncated: false,
    message,
    ...(target === undefined ? {} : { target }),
  };
}

/**
 * The preview path as breadcrumbs, each opening its own directory's siblings.
 *
 * `interactive` is the caller's call, not this component's: a commit-version
 * preview and a path outside the workspace have no listing to ask for, so they
 * get the same visual with the reason on the container instead of dead buttons.
 */
export function PreviewCrumbs(props: PreviewCrumbsProps): ReactElement {
  const { path, sessionId, files, external, t, interactive, unavailableReason, onOpenPeer } = props;
  const model = previewCrumbs(path);

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [peers, setPeers] = useState<PeersState | null>(null);
  const [anchor, setAnchor] = useState<{ readonly left: number; readonly top: number } | null>(null);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // Guards every async settle: a closed flyout or an unmounted component must
  // not write state, and a stale listing must not overwrite a newer one.
  const aliveRef = useRef(true);
  const ticketRef = useRef(0);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const load = useCallback(
    async (dir: string): Promise<void> => {
      const ticket = ++ticketRef.current;
      const settle = (next: PeersState): void => {
        if (!aliveRef.current || ticket !== ticketRef.current) return;
        setPeers(next);
      };
      setPeers({ dir, status: "loading", nodes: [], prefix: dir, truncated: false, message: "" });
      // The two transports end in the same presentation state. Workspace
      // paths go through the session's files face; absolute paths go through
      // the authorized external channel, because the workspace gateway refuses
      // them and a grant is the only way in. A missing channel is a caller
      // mistake the pane already prevents by keeping the crumbs a label, so
      // the guard stays a fallback rather than a UX branch.
      if (isAbsolutePath(dir)) {
        if (external === undefined) {
          settle(failedPeers(dir, ""));
          return;
        }
        const outcome = await external.list(dir);
        if (outcome.ok) {
          settle(readyPeers(dir, outcome.listing));
          return;
        }
        if (outcome.error.code === "inside-workspace" && files !== undefined && sessionId !== undefined) {
          // The path is written in full but sits under the workspace root, so
          // the workspace listing owns this directory and the external refusal
          // is the channel telling us we asked the wrong one.
          settle(peersFromListing(dir, normalizeListing(await Promise.resolve(files.list(sessionId, dir)))));
          return;
        }
        settle(
          outcome.error.code === "needs-authorization"
            ? needsAuthorization(dir, outcome.error.message, outcome.target)
            : failedPeers(dir, outcome.error.message),
        );
        return;
      }
      if (files === undefined || sessionId === undefined) {
        settle(failedPeers(dir, ""));
        return;
      }
      let response: unknown;
      try {
        response = await files.list(sessionId, dir);
      } catch (error) {
        settle(failedPeers(dir, describeFailure(error)));
        return;
      }
      settle(peersFromListing(dir, normalizeListing(response)));
    },
    [external, files, sessionId],
  );

  /**
   * Record the reader's consent for the directory on screen and show what it
   * unlocked. The grant is keyed by the workspace on the host, so the tree's
   * rows read the same consent the moment it lands.
   */
  const authorize = useCallback(async (): Promise<void> => {
    const current = peers;
    if (external === undefined || current === null || current.status !== "needs-authorization") return;
    const ticket = ++ticketRef.current;
    const settle = (next: PeersState): void => {
      if (!aliveRef.current || ticket !== ticketRef.current) return;
      setPeers(next);
    };
    settle({ ...current, status: "loading" });
    const outcome = await external.grant(current.dir);
    settle(outcome.ok ? readyPeers(current.dir, outcome.listing) : failedPeers(current.dir, outcome.error.message));
  }, [external, peers]);

  const close = useCallback((restoreFocus: boolean): void => {
    const trigger = triggerRef.current;
    ticketRef.current += 1;
    setOpenIndex(null);
    setPeers(null);
    setAnchor(null);
    if (restoreFocus) trigger?.focus();
  }, []);

  const openAt = useCallback(
    (index: number, button: HTMLButtonElement): void => {
      if (openIndex === index) {
        close(false);
        return;
      }
      triggerRef.current = button;
      const rect = button.getBoundingClientRect();
      const width = typeof window === "undefined" ? 0 : window.innerWidth;
      const left =
        width > 0
          ? Math.max(VIEWPORT_MARGIN, Math.min(rect.left, width - FLYOUT_MIN_WIDTH - VIEWPORT_MARGIN))
          : Math.max(VIEWPORT_MARGIN, rect.left);
      setAnchor({ left, top: rect.bottom + FLYOUT_GAP });
      setOpenIndex(index);
      // The host rejects an empty path, so the root level is asked for as "."
      // exactly the way the tree lists it.
      void load(listingPath(model.segments[index]?.parent ?? ""));
    },
    [close, load, model.segments, openIndex],
  );

  // Focus lands on the highlighted row so the flyout is usable from the
  // keyboard the moment it opens, and again after a drill-down. The consent
  // state has no rows, so the grant button is what takes focus there.
  useEffect(() => {
    if (openIndex === null || peers === null) return;
    if (peers.status === "needs-authorization") {
      popoverRef.current?.querySelector<HTMLButtonElement>("[data-testid=\"fs-preview-crumb-authorize\"]")?.focus();
      return;
    }
    if (peers.status !== "ready") return;
    const current = peers.nodes.findIndex(node => node.name === model.segments[openIndex]?.name);
    rowRefs.current[current >= 0 ? current : 0]?.focus();
  }, [model.segments, openIndex, peers]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close(true);
    };
    const onPointerDown = (event: Event): void => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      // Crumbs and the flyout are one widget. Closing on pointerdown for a
      // pointerdown that lands on another crumb would unmount the flyout in the
      // middle of the gesture, and the browser's click synthesis then loses the
      // crumb (the click resolves to whatever sits at the replaced coordinates).
      // Leaving the widget alone here lets the crumb's own click switch levels.
      const insideWidget =
        target instanceof Element ? target.closest(".fx-preview-crumbs") !== null : popoverRef.current?.contains(target) === true;
      if (insideWidget) return;
      close(false);
    };
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, [close, openIndex]);

  const moveRowFocus = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    const rows = rowRefs.current.filter((row): row is HTMLButtonElement => row !== null);
    if (rows.length === 0) return;
    const at = rows.indexOf(document.activeElement as HTMLButtonElement);
    const from = at >= 0 ? at : 0;
    let next: number;
    switch (event.key) {
      case "ArrowDown":
        next = Math.min(rows.length - 1, from + 1);
        break;
      case "ArrowUp":
        next = Math.max(0, from - 1);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = rows.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    rows[next]?.focus();
  };

  const onCrumbKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number): void => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    openAt(index, event.currentTarget);
  };

  const currentName = openIndex === null ? "" : (model.segments[openIndex]?.name ?? "");
  const lastIndex = model.segments.length - 1;

  // The root is requested as "." but reads as "./" in the head line.
  const head = peers === null ? "" : peers.dir === "" || peers.dir === "." ? "./" : peers.dir;
  const statusText =
    peers === null
      ? ""
      : peers.status === "loading"
        ? t("preview.crumbs.loading")
        : peers.status === "failed"
          ? t("preview.crumbs.failed")
          : peers.status === "needs-authorization"
            ? t("preview.crumbs.needsAuthorization")
            : peers.nodes.length === 0
              ? t("preview.crumbs.empty")
              : "";

  return (
    <div
      className="fx-preview-crumbs"
      // The breadcrumb is a control, not chat prose: every crumb carries the
      // path in `title`, which the command panel's reference links would read
      // as a document reference and claim the click for. Opting the widget out
      // keeps the click on the crumb, where it opens the sibling panel.
      data-dcp-ref-skip=""
      title={interactive ? undefined : unavailableReason}
      data-interactive={interactive ? "true" : "false"}
    >
      {model.segments.map((crumb, index) => {
        const expanded = openIndex === index;
        const label = `${t("preview.crumbs.open")}: ${crumb.name}`;
        return (
          <span className="fx-crumb-slot" key={`${crumb.path}:${index}`}>
            {index > 0 ? (
              <span className="fx-crumb-sep" aria-hidden="true">
                &gt;
              </span>
            ) : null}
            {interactive ? (
              <button
                type="button"
                className="fx-crumb"
                data-testid="fs-preview-crumb"
                data-crumb-name={crumb.name}
                data-file={index === lastIndex ? "true" : undefined}
                aria-haspopup="dialog"
                aria-expanded={expanded}
                aria-label={label}
                title={crumb.path}
                onClick={event => openAt(index, event.currentTarget)}
                onKeyDown={event => onCrumbKeyDown(event, index)}
              >
                {crumb.name}
              </button>
            ) : (
              <span
                className="fx-crumb"
                data-testid="fs-preview-crumb"
                data-crumb-name={crumb.name}
                data-file={index === lastIndex ? "true" : undefined}
                title={crumb.path}
              >
                {crumb.name}
              </span>
            )}
          </span>
        );
      })}

      {interactive && peers !== null && anchor !== null ? (
        <div
          className="fx-peers"
          data-testid="fs-preview-crumbs"
          role="dialog"
          aria-label={t("preview.crumbs.open")}
          ref={popoverRef}
          style={{ left: `${anchor.left}px`, top: `${anchor.top}px` } as CSSProperties}
          onKeyDown={moveRowFocus}
        >
          <div className="fx-peers-head" data-testid="fs-preview-crumb-head" title={head}>
            {head}
          </div>
          {peers.nodes.map((node, index) => {
            const current = node.name === currentName;
            return (
              <button
                type="button"
                className="fx-peers-row"
                key={`${node.kind}:${node.name}`}
                data-testid="fs-preview-crumb-peer"
                data-kind={node.kind}
                data-current={current ? "true" : undefined}
                ref={node => {
                  rowRefs.current[index] = node;
                }}
                onClick={() => {
                  if (node.kind === "directory") {
                    void load(joinPath(peers.prefix, node.name));
                    return;
                  }
                  onOpenPeer(joinPath(peers.prefix, node.name), "file");
                  close(false);
                }}
              >
                {node.kind === "directory" ? (
                  <FolderIcon open={false} size={13} />
                ) : (
                  <span className="fx-badge" data-icon={iconFor(node.name)} aria-hidden="true">
                    {badgeFor(node.name)}
                  </span>
                )}
                <span className="fx-peers-name">{node.name}</span>
                {node.kind === "directory" ? (
                  <span className="fx-crumb-chevron" aria-hidden="true">
                    ›
                  </span>
                ) : null}
              </button>
            );
          })}
          {peers.status === "needs-authorization" ? (
            <button
              type="button"
              className="fx-peers-authorize"
              data-testid="fs-preview-crumb-authorize"
              title={peers.target ?? peers.dir}
              onClick={() => {
                void authorize();
              }}
            >
              {t("preview.crumbs.authorize")}
            </button>
          ) : null}
          {statusText === "" ? null : (
            <div
              className="fx-peers-status"
              data-testid="fs-preview-crumb-status"
              title={peers.message === "" ? undefined : peers.message}
            >
              {statusText}
            </div>
          )}
          {peers.status === "ready" && peers.truncated ? (
            <div className="fx-peers-status">
              {t("preview.crumbs.truncated").replace("{count}", String(peers.nodes.length))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
