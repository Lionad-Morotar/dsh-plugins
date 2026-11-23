/**
 * The bridge between this package's preview contract and the shared surfaces.
 *
 * `dsh-preview-viewers` exports one React view per family, but its props are the
 * better-sidebar viewer's: that host reads the bytes itself and hands them over
 * as `customData`. This pane is not that host — it owns the file service, the
 * session and the failure copy, and it wants to say only "draw this path". So
 * the bytes are read here, once, and the shared view is handed exactly what it
 * expects. That keeps the shared export surface unchanged for its existing
 * consumer while this package gets a contract it can state in one line.
 *
 * Everything in this file is chunk-side: it is bundled into each family chunk,
 * never into the entry.
 */
import { useEffect, useMemo, useState, type ComponentType, type ReactElement } from "react";

import type { SidebarViewerProps } from "dsh-preview-viewers/contracts.ts";
import type { PreviewFamily } from "dsh-preview-viewers/formats.ts";
import { insertStyles } from "dsh-preview-viewers/styles.ts";

import { surfaceTranslator, type Translate } from "../copy.ts";
import { classifyPreviewFailure, type PreviewFailure } from "../preview-failure.ts";
import { PreviewFailureView, PreviewLoadingView, type PreviewFailureAction } from "../preview-failure.tsx";
import type { FamilyViewProps } from "../preview-chunk.ts";

/** One family's shared React view, as the shared package exports it. */
export type FamilyViewer = ComponentType<SidebarViewerProps>;

/**
 * The one recovery move a family chunk can perform without the pane.
 *
 * Opening a folder needs the panel stack and revealing needs the desktop
 * channel, both of which live above this chunk. The clipboard is the browser's,
 * so the address state keeps at least a copy move. The host's action list names
 * the path and the label (a dangling link copies the link's own path); a host
 * that shipped only the address falls back to the generic copy wording.
 * @param failure - the classified failure, which may carry an address.
 * @param t - the pane's translator.
 * @param onCopyPath - the pane's clipboard channel, absent on a bare mount.
 * @param report - receives the one-line outcome of the copy.
 * @returns the resolved moves, or none when the failure named no address.
 */
function copyMoves(
  failure: PreviewFailure,
  t: Translate,
  onCopyPath: ((path: string) => Promise<boolean>) | undefined,
  report: (notice: string) => void,
): readonly PreviewFailureAction[] {
  if (failure.address === undefined || onCopyPath === undefined) return [];
  const copy = (failure.actions ?? []).find(
    action => action?.id === "copy-path" && typeof action.path === "string" && action.path !== "",
  );
  const path = copy?.path ?? failure.address;
  const label = t(copy?.labelKey ?? "fsAddress.action.copyPath");
  return [
    {
      id: "copy-path",
      label,
      run: () => {
        void onCopyPath(path).then(ok => report(t(ok ? "preview.link.copied" : "preview.link.copyFailed")));
      },
    },
  ];
}

/**
 * Build the family view the pane mounts.
 *
 * The bytes are read once per (path, session) and re-read only on retry: a
 * renderer decodes its whole input, so a re-read on every render would both
 * refetch the file and rebuild the WebGL context the surface owns.
 * @param family - renderer family, used for the diagnostic marker and markup.
 * @param Viewer - the shared surface for that family.
 * @returns the component this package's chunk exports.
 */
export function createFamilyView(family: PreviewFamily, Viewer: FamilyViewer): ComponentType<FamilyViewProps> {
  function FamilyView({
    path,
    sessionId,
    readFile,
    t,
    visible = true,
    annotate,
    onCopyPath,
  }: FamilyViewProps): ReactElement {
    const [bytes, setBytes] = useState<Uint8Array | null>(null);
    const [failure, setFailure] = useState<PreviewFailure | null>(null);
    const [notice, setNotice] = useState<string | undefined>(undefined);
    const [attempt, setAttempt] = useState(0);
    // The shared surface asks for its own vocabulary; the rebinding is stable so
    // it never looks like a changed prop to the surface below.
    const surfaceT = useMemo(() => surfaceTranslator(t), [t]);

    // The shared surfaces are sized by a stylesheet the host does not provide.
    // Claiming it here rather than in the entry keeps its bytes off every page
    // boot; the claim is released when the last mounted pane goes away.
    useEffect(() => {
      const doc = globalThis.document;
      if (doc === undefined) return undefined;
      const release = insertStyles(doc);
      return () => release();
    }, []);

    useEffect(() => {
      const controller = new AbortController();
      let disposed = false;
      setBytes(null);
      setFailure(null);
      setNotice(undefined);

      void (async () => {
        try {
          const data = await readFile(sessionId, path, controller.signal);
          if (disposed || controller.signal.aborted) return;
          setBytes(data);
        } catch (error) {
          if (disposed || controller.signal.aborted) return;
          setFailure(classifyPreviewFailure(error));
        }
      })();

      return () => {
        disposed = true;
        controller.abort();
      };
    }, [readFile, sessionId, path, attempt]);

    if (failure !== null) {
      return (
        <div className="fx-family" data-testid="fs-preview-family" data-family={family} data-state="failed">
          <PreviewFailureView
            failure={failure}
            t={t}
            onRetry={() => setAttempt(value => value + 1)}
            actions={copyMoves(failure, t, onCopyPath, setNotice)}
            notice={notice}
          />
        </div>
      );
    }
    if (bytes === null) {
      return (
        <div className="fx-family" data-testid="fs-preview-family" data-family={family} data-state="loading">
          <PreviewLoadingView t={t} />
        </div>
      );
    }
    // Editing replaces the shared viewer with the tool surface over the same
    // bytes: the surface owns its own img and canvas, so mounting both would
    // stack two pictures. Only the image family is ever handed a channel, and
    // while the surface's chunk is in flight the plain preview stays on screen.
    const editing = annotate?.active === true ? annotate : undefined;
    const Surface = editing?.surface;
    return (
      <div className="fx-family" data-testid="fs-preview-family" data-family={family} data-state="ready">
        {editing !== undefined && Surface !== undefined ? (
          <Surface
            bytes={bytes}
            path={path}
            t={t}
            onExit={editing.onExit}
            onFinish={editing.onFinish}
            onRefuse={editing.onRefuse}
          />
        ) : (
          <Viewer
            path={path}
            title={path}
            scope={{ sessionId }}
            customData={{ bytes }}
            t={surfaceT}
            readFile={readFile}
            visible={visible}
          />
        )}
      </div>
    );
  }
  return FamilyView;
}
