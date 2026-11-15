/// <reference path="../utif.d.ts" />
/**
 * The raster body and viewer: TIFF pages, or any image the host decodes itself.
 *
 * Two suffixes reach this chunk for different reasons, and they take different
 * paths inside it:
 *
 *   - tif/tiff cannot be decoded by the browser at all, so utif decodes them
 *     here and the page is painted into a canvas.
 *   - avif is a format browsers decode natively but the built-in preview's image
 *     list omits, so it is handed to an img element through a blob URL.
 *
 * Everything is lazy: utif is imported when a TIFF is actually opened, so an
 * avif costs no decoder and neither costs anything until the tab mounts.
 *
 * The reference directive carries utif's hand-written declaration into any
 * program that compiles this file — this package's typecheck and a consumer's
 * alike, since utif ships no types of its own and the chunk is compiled through
 * a re-export.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import * as utif from "utif";

import { parseSessionFileAddress } from "../address.ts";
import type { NativeBodyProps, SidebarViewerProps } from "../contracts.ts";
import { formatMessage } from "../locale.ts";
import type { ReportMark } from "../mount.ts";
import { UNREPORTED, failureMessage, shouldSettle } from "../mount.ts";
import { RasterError, decodeMode, decodeTiff } from "../raster.ts";
import { StatusLine } from "../status-line.tsx";

/** One page as the surface draws it. */
interface RasterPage {
  readonly width: number;
  readonly height: number;
  readonly rgba: Uint8Array;
}

/** One image's decoded state. */
type RasterState =
  | { readonly kind: "loading" }
  | { readonly kind: "pages"; readonly pages: RasterPage[] }
  | { readonly kind: "failed"; readonly message: string };

/**
 * The raster surface: decode bytes, draw one page, page through the rest.
 * @param props - bytes, the path that picks the decoder, translator, settle callback.
 * @returns the image, its page controls, and a status line while it settles.
 */
function RasterSurface(props: {
  readonly bytes: Uint8Array;
  readonly path: string;
  readonly t: (key: string, values?: Record<string, string | number>) => string;
  readonly onSettled?: (ok: boolean, attempt: number) => void;
}): React.ReactElement {
  const { bytes, path, t, onSettled } = props;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [state, setState] = useState<RasterState>({ kind: "loading" });
  const [page, setPage] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const settledRef = useRef(onSettled);
  settledRef.current = onSettled;

  const native = useMemo(() => decodeMode(path) === "native", [path]);
  // `attempt` is a dependency on purpose: a retry must hand the browser a fresh
  // object URL, otherwise the image element keeps the URL that already failed
  // and the retry button would be inert on the native decode path.
  const blobUrl = useMemo(() => {
    if (!native) return null;
    return URL.createObjectURL(new Blob([bytes as unknown as BlobPart], { type: "image/avif" }));
  }, [native, bytes, attempt]);

  useEffect(() => {
    return () => {
      if (blobUrl !== null) URL.revokeObjectURL(blobUrl);
    };
  }, [blobUrl]);

  useEffect(() => {
    if (native) return;
    let disposed = false;
    setState({ kind: "loading" });
    setPage(0);

    // Both imports are static: a chunk is fetched as a single file, so an import
    // resolved at runtime would be a separate file the host has no route for.
    // Decoding is still off the render path because it happens in an effect.
    try {
      const pages = decodeTiff(bytes, utif);
      if (disposed) return;
      setState(pages.length === 0 ? { kind: "failed", message: t("raster.noPages") } : { kind: "pages", pages });
      settledRef.current?.(pages.length > 0, attempt);
    } catch (error) {
      if (disposed) return;
      // A decode failure carries a locale key; anything else is prose from utif
      // or the platform, which is shown as-is because it names the real problem.
      setState({ kind: "failed", message: error instanceof RasterError ? t(error.key) : failureMessage(error) });
      settledRef.current?.(false, attempt);
    }

    return () => {
      disposed = true;
    };
  }, [bytes, path, native, attempt]);

  useEffect(() => {
    if (state.kind !== "pages") return;
    const canvas = canvasRef.current;
    const current = state.pages[page];
    if (canvas === null || current === undefined) return;
    canvas.width = current.width;
    canvas.height = current.height;
    const context = canvas.getContext("2d");
    if (context === null) return;
    context.putImageData(new ImageData(new Uint8ClampedArray(current.rgba), current.width, current.height), 0, 0);
  }, [state, page]);

  if (state.kind === "failed") {
    return (
      <div className="preview-more-status" role="alert" data-testid="preview-more-raster-failed">
        <p>{t("state.failed")}</p>
        <p className="preview-more-detail">{state.message}</p>
        <button
          type="button"
          className="preview-more-action"
          onClick={() => {
            // The TIFF effect re-decodes on its own; the native path only
            // re-attempts if the state leaves `failed`, so reset it here for
            // both paths rather than branching on which decoder is in play.
            setState({ kind: "loading" });
            setAttempt((value) => value + 1);
          }}
        >
          {t("state.retry")}
        </button>
      </div>
    );
  }

  if (native && blobUrl !== null) {
    return (
      <div className="preview-more-raster" data-testid="preview-more-raster">
        <img
          key={attempt}
          className="preview-more-image"
          src={blobUrl}
          alt={t("raster.title")}
          onLoad={() => settledRef.current?.(true, attempt)}
          onError={() => {
            setState({ kind: "failed", message: t("state.unsupported") });
            settledRef.current?.(false, attempt);
          }}
        />
      </div>
    );
  }

  return (
    <div className="preview-more-raster" data-testid="preview-more-raster">
      <canvas ref={canvasRef} className="preview-more-canvas-image" />
      {state.kind === "loading" ? <StatusLine>{t("state.decoding")}</StatusLine> : null}
      {state.kind === "pages" && state.pages.length > 1 ? (
        <div className="preview-more-toolbar">
          <button
            type="button"
            className="preview-more-action"
            disabled={page === 0}
            aria-label={t("raster.previous")}
            onClick={() => setPage((value) => Math.max(0, value - 1))}
          >
            &lsaquo;
          </button>
          <span className="preview-more-facts">{formatMessage(t("raster.page"), { current: page + 1, total: state.pages.length })}</span>
          <button
            type="button"
            className="preview-more-action"
            disabled={page >= state.pages.length - 1}
            aria-label={t("raster.next")}
            onClick={() => setPage((value) => Math.min(state.pages.length - 1, value + 1))}
          >
            &rsaquo;
          </button>
        </div>
      ) : null}
    </div>
  );
}

/**
 * The native document body.
 * @param props - host body props plus the entry's reader.
 * @returns the image, or a status line while it settles.
 */
export function Body(props: NativeBodyProps): React.ReactElement {
  const { content, resourceAddress, t, readFile, useResource, useTabInfo } = props;
  const { tab } = useTabInfo();
  const resource = useResource(resourceAddress);
  const absolutePath = resource.value?.absolutePath;
  const fileVersion = resource.value?.version ?? "0";
  const revision = content.kind === "renderer" && content.revision !== undefined ? content.revision : 0;

  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const settled = useRef<ReportMark>(UNREPORTED);
  const target = useMemo(() => parseSessionFileAddress(resourceAddress), [resourceAddress]);

  useEffect(() => {
    if (target === null || absolutePath === undefined) return;
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, tab.signal]);
    let disposed = false;
    setBytes(null);
    setFailure(null);

    void (async () => {
      try {
        const data = await readFile(target.sessionId, absolutePath, signal);
        if (disposed || signal.aborted) return;
        setBytes(data);
      } catch (error) {
        if (disposed || signal.aborted) return;
        setFailure(error instanceof Error ? error.message : String(error));
        settle(false, 0);
      }
    })();

    return () => {
      disposed = true;
      controller.abort();
    };
  }, [absolutePath, target, revision, tab.signal, readFile]);

  /**
   * Report this attempt to the owner once.
   *
   * Keyed by revision *and* attempt: a retry of a failed render is a new
   * attempt under the same revision, and that is the report the host needs in
   * order to record the version it displays.
   */
  function settle(ok: boolean, attempt: number): void {
    if (!shouldSettle(settled.current, revision, attempt)) return;
    settled.current = { revision, attempt };
    if (content.kind !== "renderer") return;
    if (ok) content.loaded?.(fileVersion);
    else content.failed?.();
  }

  if (failure !== null) {
    return (
      <div className="preview-more-status" role="alert" data-testid="preview-more-read-failed">
        <p>{t("state.failed")}</p>
        <p className="preview-more-detail">{failure}</p>
      </div>
    );
  }
  if (bytes === null || absolutePath === undefined) {
    return <StatusLine>{t("state.loading")}</StatusLine>;
  }
  return <RasterSurface bytes={bytes} path={absolutePath} t={t} onSettled={settle} />;
}

/**
 * The dsh-better-sidebar viewer.
 * @param props - that plugin's viewer props, carrying bytes as `customData`.
 * @returns the image.
 */
export function Viewer(props: SidebarViewerProps): React.ReactElement {
  const { t, customData, path } = props;
  const bytes = customData?.bytes;
  const filePath = customData?.path ?? path;
  if (bytes === undefined) {
    return <StatusLine>{t("state.loading")}</StatusLine>;
  }
  return <RasterSurface bytes={bytes} path={filePath} t={t} />;
}
