/**
 * Wire vocabulary of the document channel, plus the structural slices of the
 * host services it reads.
 *
 * Everything in the request and result types is plain JSON: these values cross
 * the Typert gateway, so no class, `Date` or branded string may appear in a
 * field. `version` is one such opaque value — the client keeps it as the string
 * it received and hands it back unchanged; nothing here interprets it.
 */
import type { AddressAction } from "dsh-fs-address/actions.ts";
import type { TargetKind } from "dsh-fs-address/kind.ts";

/** A document as `open` returns it: the text plus the observation it came from. */
export interface DocumentSnapshot {
  /** Canonical absolute path in the session's execution world. */
  readonly absolutePath: string;
  /** Opaque freshness token of the file that produced {@link text}. */
  readonly version: string;
  /** Whole file content, byte-for-byte as the backend decoded it. */
  readonly text: string;
  /** Length of {@link text} in UTF-8 bytes, which is what the budget is spent on. */
  readonly bytes: number;
}

/** What `save` returns: the caller already has the text it sent. */
export interface SavedDocument {
  readonly absolutePath: string;
  /** Version produced by this write, i.e. the baseline for the next save. */
  readonly version: string;
  readonly bytes: number;
}

/**
 * Failure vocabulary the client branches on.
 *
 * Deliberately flat and closed: a code the client does not know would render as
 * a silent no-op, so unmapped backend failures all collapse into `io-error`
 * with the backend's own message attached.
 */
export type DocumentFailureCode =
  | "no-workspace"
  | "too-large"
  | "not-text"
  | "stale-version"
  | "not-regular-file"
  /** The link target resolves outside the session workspace; never readable here. */
  | "outside-workspace"
  | "io-error";

export interface DocumentFailure {
  readonly code: DocumentFailureCode;
  readonly message: string;
}

export interface OpenDocumentRequest {
  readonly sessionId: string;
  readonly path: string;
}

export interface SaveDocumentRequest {
  readonly sessionId: string;
  readonly path: string;
  readonly text: string;
  /** The `version` from the `open` that produced the text being saved. */
  readonly expectedVersion: string;
}

export type OpenDocumentResult =
  | { readonly ok: true; readonly document: DocumentSnapshot }
  | { readonly ok: false; readonly error: DocumentFailure };

export type SaveDocumentResult =
  | { readonly ok: true; readonly document: SavedDocument }
  | { readonly ok: false; readonly error: DocumentFailure };

/**
 * One annotation save: the exported PNG as base64, named after its source.
 *
 * `sessionId` rides along for identity only: the file lands in the plugin's
 * own global directory, which no session's workspace bounds.
 */
export interface SaveAnnotationRequest {
  readonly sessionId: string;
  /** The edited file's name; only its sanitized basename names the tmp file. */
  readonly sourceName: string;
  /** The whole PNG, base64-encoded; the decoded bytes are what the budget covers. */
  readonly dataBase64: string;
}

/**
 * What `saveAnnotation` returns: where the PNG landed, flat rather than nested
 * because there is no version to guard a second write against.
 */
export type SaveAnnotationResult =
  | { readonly ok: true; readonly absolutePath: string; readonly bytes: number }
  | { readonly ok: false; readonly error: DocumentFailure };

/** What `locate` returns: where a path lands once its final link is followed. */
export interface LocatedPath {
  /** Canonical absolute path of the resolved file, symlinks followed. */
  readonly absolutePath: string;
  /** Whether the path as named is a symbolic link rather than the file itself. */
  readonly symlink: boolean;
  /**
   * What the address ultimately is.
   *
   * A folder or a gone target is an answer, not a failure: the preview cannot
   * read it, but the panel can still say where the link points and offer the
   * moves that change something.
   */
  readonly kind: TargetKind;
  /**
   * The target spelled from the workspace root, present only when it resolves
   * inside. The file view only has rows for workspace paths, so this is what
   * lets a folder link open the folder it names instead of a dead button.
   */
  readonly workspacePath?: string;
  /**
   * The target resolves outside the session workspace.
   *
   * This is a label, not a gate: the file service reads absolute paths anywhere
   * the deployment allows, so refusing only the link spelling would hide a file
   * the reader can open by its real path. Absent when the backend cannot say.
   */
  readonly outsideWorkspace?: boolean;
  /**
   * The moves the address policy offers for this target, in contract order.
   *
   * Computed here rather than in the panel because the family chunks must not
   * carry the action vocabulary. The panel only decides which of these moves
   * it has an entry for.
   */
  readonly actions: readonly AddressAction[];
}

export interface LocateRequest {
  readonly sessionId: string;
  readonly path: string;
}

/**
 * The facts a refusal keeps so the panel can say what the link pointed at.
 *
 * The address rides the refusal rather than a readable answer: a caller must
 * never mistake an out-of-workspace target for a path it may read.
 */
export interface AddressRefusalTarget {
  readonly address: string;
  readonly kind: TargetKind;
}

export type LocateResult =
  | { readonly ok: true; readonly located: LocatedPath }
  | { readonly ok: false; readonly error: DocumentFailure; readonly refusal?: AddressRefusalTarget };

/**
 * Structural slice of one listed child (`FsDirEntry` in `@deepseek-ai/dsh-fs`).
 *
 * Only the two fields the authorized external-listing channel folds into one
 * entry are declared; the resolved target and the metadata tokens stay
 * backend-private.
 */
export interface FsDirEntryFace {
  readonly name: string;
  readonly type: "file" | "directory" | "other";
}

/**
 * Structural slice of one resolved target (`FsTarget` in `@deepseek-ai/dsh-fs`).
 *
 * `targetKey` is opaque on purpose: it is passed back to the backend untouched
 * and never parsed here.
 */
export interface FsTargetFace {
  readonly targetKey: string;
  readonly displayPath: string;
}

/** Metadata `stat` reports; `undefined` from `stat` means the target is absent. */
export interface FsFileInfo {
  readonly version: string;
  readonly type: "file" | "directory" | "other";
  readonly size?: number;
}

/** The guarded write intent used by every save. */
export interface FsWriteIntent {
  readonly kind: "replaceIfVersion";
  readonly version: string;
}

/**
 * A write that must not land on an existing path.
 *
 * The backend refuses an occupied target with `FS_NOT_OBSERVED`, which is the
 * only way to create a file without a read-then-write race: a `stat` before the
 * write would leave a window where another writer wins.
 */
export interface FsCreateIntent {
  readonly kind: "createIfAbsent";
}

/** The part of a write outcome the channel reports back. */
export interface FsWriteOutcome {
  readonly version: string;
}

/**
 * Structural slice of `ctx.fs`.
 *
 * The signature of `readText` is the installed one (`target, signal?`); the
 * installed backend has no byte-capped text read, which is why the budget is
 * enforced from `stat` before the read rather than passed into it.
 *
 * `processPath` is optional only so a test fake can omit it; every real backend
 * implements it, and it is the one value documented as an absolute path in the
 * execution world.
 */
export interface FileSystemFace {
  resolve(path: string, opts?: { readonly cwd?: string; readonly signal?: AbortSignal }): Promise<FsTargetFace>;
  stat(target: FsTargetFace, signal?: AbortSignal): Promise<FsFileInfo | undefined>;
  /**
   * Canonical containment: whether `child` is `parent` or a descendant of it.
   *
   * Optional only so a test fake can omit it; every installed backend
   * implements it, and it is the one check the workspace channel trusts for
   * its boundary. A backend without it answers `unsupported` rather than
   * guessing from string prefixes, which a symlink or a `..` segment defeats.
   */
  contains?(parent: FsTargetFace, child: FsTargetFace): boolean;
  readText(target: FsTargetFace, signal?: AbortSignal): Promise<string>;
  writeText(
    target: FsTargetFace,
    content: string,
    expected?: FsWriteIntent | FsCreateIntent,
    signal?: AbortSignal,
  ): Promise<FsWriteOutcome>;
  /**
   * Remove one file.
   *
   * Optional because a test fake and a backend older than the probe can omit it;
   * every installed local backend implements it. The workspace channel reads its
   * absence as `unsupported` rather than writing a sentinel it cannot clean up.
   */
  deleteFile?(
    target: FsTargetFace,
    expected?: { readonly version: string },
    signal?: AbortSignal,
  ): Promise<FsWriteOutcome>;
  processPath?(target: FsTargetFace): string;
  /**
   * Path metadata that does not follow the final component.
   *
   * Optional because a test fake and a backend older than the probe can omit it;
   * every installed local backend implements it. Absent means the caller cannot
   * tell a link from the file it names, so it reports the path as not a link.
   */
  lstat?(path: string, opts?: { readonly cwd?: string }, signal?: AbortSignal): Promise<FsPathInfo | undefined>;
}

/** What `lstat` reports. `symlink` is the one fact `stat` cannot, because `stat` follows. */
export interface FsPathInfo {
  readonly type: "file" | "directory" | "symlink" | "other";
}

/**
 * Failure vocabulary of the workspace channel.
 *
 * Closed on purpose, like {@link DocumentFailureCode}: the client maps each
 * code to one sentence, so a code it does not know would render as a silent
 * no-op. Every backend failure that has no client-facing meaning collapses
 * into `io-error` with the backend's own message attached.
 */
export type WorkspaceFailureCode =
  | "no-workspace"
  | "outside-workspace"
  | "not-found"
  | "not-directory"
  | "exists"
  | "invalid-name"
  | "unsupported"
  | "permission"
  /**
   * This host has no storage domain.
   *
   * Not an error the reader caused, and not one they can fix: it is the signal
   * that tells the client to keep its own copy in localStorage instead of
   * showing a message.
   */
  | "no-storage"
  /**
   * The named directory is outside the workspace and no grant covers it.
   *
   * The external-listing channel's "ask first" answer: the client paints the
   * authorize button on the strength of this code alone, so it must never be
   * returned for any other cause.
   */
  | "needs-authorization"
  /** The request path resolves inside the workspace, so the workspace gateway owns it. */
  | "inside-workspace"
  | "io-error";

export interface WorkspaceFailure {
  readonly code: WorkspaceFailureCode;
  readonly message: string;
  /**
   * The resolved absolute target, on `needs-authorization` answers.
   *
   * The tree shows the reader what a grant would cover — a symlink row names a
   * workspace-relative path the reader cannot read as an outside location, so
   * the consent button carries the real place in its tooltip.
   */
  readonly target?: string;
}

/**
 * The file manager a host can hand a path to.
 *
 * `finder` and `explorer` select the entry; `directory` opens the containing
 * folder, because the Linux desktop has no portable "select this file" verb.
 */
export type WorkspaceFileManager = "finder" | "explorer" | "directory";

/** What the client needs to label and enable the reveal row. */
export interface WorkspaceCapabilities {
  readonly fileManager: WorkspaceFileManager | null;
  readonly canReveal: boolean;
}

/** One path as the workspace channel describes it. */
export interface WorkspacePathInfo {
  /** Canonical absolute path in the session's execution world. */
  readonly absolutePath: string;
  /**
   * The same path spelled from the workspace root, with `/` separators.
   *
   * Present exactly when the path resolves inside the workspace, which is a
   * different question from how the caller wrote it: a file under the root can
   * arrive in full and still belongs to the workspace channel, where a listing
   * and a tree row exist for it. The root itself spells as the empty string.
   */
  readonly relativePath?: string;
  readonly type: "file" | "directory" | "other";
  readonly exists: boolean;
}

export interface WorkspaceCapabilitiesRequest {
  readonly sessionId: string;
}

export interface WorkspaceInfoRequest {
  readonly sessionId: string;
  /** Workspace-relative or absolute; resolved against the session's cwd. */
  readonly path: string;
}

export interface WorkspaceRevealRequest {
  readonly sessionId: string;
  readonly path: string;
}

/**
 * One create request.
 *
 * `parent` is a workspace-relative directory path, with `""` naming the root.
 * `name` is a single path segment: the endpoint refuses anything that could
 * address a different directory, so the client cannot widen its own reach by
 * sending `../x`.
 */
export interface WorkspaceCreateRequest {
  readonly sessionId: string;
  readonly parent: string;
  readonly name: string;
  readonly kind: "file" | "directory";
}

export type WorkspaceCapabilitiesResult =
  | { readonly ok: true; readonly capabilities: WorkspaceCapabilities }
  | { readonly ok: false; readonly error: WorkspaceFailure };

export type WorkspaceInfoResult =
  | { readonly ok: true; readonly info: WorkspacePathInfo }
  | { readonly ok: false; readonly error: WorkspaceFailure };

export type WorkspaceRevealResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly error: WorkspaceFailure };

/** What `create` returns: the workspace-relative path of the new entry. */
export interface WorkspaceCreatedEntry {
  readonly path: string;
}

export type WorkspaceCreateResult =
  | { readonly ok: true; readonly path: string }
  | { readonly ok: false; readonly error: WorkspaceFailure };

/**
 * One child an authorized external listing reports.
 *
 * Same narrowing as the peers channel: sockets, fifos and every other shape
 * the backend reports are dropped on the host side, because the tree has no
 * row for them and the workspace listing has no entry either.
 */
export interface ExternalListing {
  /** The directory actually read, absolute, as the backend normalized it. */
  readonly path: string;
  readonly entries: readonly { readonly name: string; readonly kind: "file" | "directory" }[];
  readonly truncated: boolean;
}

export interface WorkspaceExternalGrantRequest {
  readonly sessionId: string;
  /** Workspace-relative or absolute; resolved against the session's cwd. */
  readonly path: string;
}

export interface WorkspaceExternalListRequest {
  readonly sessionId: string;
  readonly path: string;
}

export interface WorkspaceExternalRevokeRequest {
  readonly sessionId: string;
  readonly path: string;
}

/** A grant the reader just made: the listing, and where it actually pointed. */
export type WorkspaceExternalGrantResult =
  | { readonly ok: true; readonly listing: ExternalListing; readonly target: string }
  | { readonly ok: false; readonly error: WorkspaceFailure };

/**
 * One authorized listing, or the ask-first refusal.
 *
 * `needs-authorization` is the only answer the tree treats as an offer; every
 * other failure stays a plain failed row with the endpoint's message.
 */
export type WorkspaceExternalListResult =
  | { readonly ok: true; readonly listing: ExternalListing }
  | { readonly ok: false; readonly error: WorkspaceFailure };

/** A revocation receipt; revoking a path nothing covers still succeeds. */
export type WorkspaceExternalRevokeResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly error: WorkspaceFailure };

/**
 * One request for the paths git ignores under a session's working directory.
 *
 * No path field: the listing is always the whole working directory, because the
 * tree dims rows by membership in one set and a per-directory query would ask
 * the same question once per expanded node.
 */
export interface WorkspaceIgnoredRequest {
  readonly sessionId: string;
}

/**
 * What git ignores, as paths the tree can key on.
 *
 * Entries are relative to the session's working directory, not to the
 * repository root: the tree's path keys are built from the session directory, so
 * a repository checked out above it would otherwise produce entries that match
 * no row. `root` is the repository root, carried for diagnostics only.
 *
 * A null `root` is a successful answer, not a failure: it means the working
 * directory is not inside a repository, where nothing is ignored and nothing
 * should be dimmed. `truncated` says the list was cut, so the client can state
 * the cap rather than implying the set is complete.
 */
export interface WorkspaceIgnoredList {
  readonly root: string | null;
  readonly entries: readonly string[];
  readonly truncated: boolean;
}

export type WorkspaceIgnoredResult =
  | { readonly ok: true; readonly ignored: WorkspaceIgnoredList }
  | { readonly ok: false; readonly error: WorkspaceFailure };

/** Structural slice of the live session store: only the header cwd is read. */
export interface SessionsFace {
  get(id: string): { readonly header?: { readonly cwd?: string } } | undefined;
}

/** Structural slice of the persisted session store: only the header cwd is read. */
export interface SessionPersistenceFace {
  stat(id: string): Promise<{ readonly header?: { readonly cwd?: string } } | undefined>;
}

/**
 * One bookmark request: which session's workspace the record belongs to.
 *
 * The key is the workspace's canonical path, resolved on the host, so the client
 * never has to know how a workspace is identified.
 */
export interface BookmarkLoadRequest {
  readonly sessionId: string;
}

/**
 * One workspace's bookmarks.
 *
 * A null tree is a successful answer: it means this workspace has no bookmarks
 * yet, which is the ordinary state of a workspace nobody has bookmarked in.
 */
export type BookmarkLoadResult =
  | { readonly ok: true; readonly tree: import("../bookmarks.ts").BookmarkTree | null }
  | { readonly ok: false; readonly error: WorkspaceFailure };

export interface BookmarkSaveRequest {
  readonly sessionId: string;
  readonly tree: import("../bookmarks.ts").BookmarkTree;
}

export type BookmarkSaveResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly error: WorkspaceFailure }; 