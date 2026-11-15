// @vitest-environment jsdom
/**
 * Following a reference out of a body, at the pane's seam.
 *
 * The body only says what the reader pointed at; the pane owns what that means.
 * These assertions are about that split: the document's own folder is probed
 * before the workspace root, a name the service does not confirm opens nothing,
 * and a directory is handed over as a directory.
 */
import { act, createElement, type ReactElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PreviewPane } from "../src/client/preview-pane.tsx";
import { createRendererRegistry, type RendererBodyProps } from "../src/client/renderer-registry.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

/** One listing entry the fake file service answers with. */
type Entry = string | { readonly name: string; readonly directory?: boolean };

/** One follow the body asked the pane for, as the pane then opened it. */
interface Opened {
  readonly path: string;
  readonly kind: "file" | "directory";
  readonly absolute: boolean;
}

describe("preview pane follow", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  /**
   * Mount the pane over one document and hand the body's follow gesture back.
   *
   * The body is a stand-in for the Markdown editor: it renders a button whose
   * click is the gesture, so the test drives the seam rather than a keyboard.
   * @param listings - directory → entry names the fake file service answers with.
   * @returns the follow function the body was handed, and the list of opens.
   */
  async function show(listings: Record<string, readonly Entry[]>): Promise<{
    readonly follow: (target: string) => void;
    readonly opened: Opened[];
    readonly listed: string[];
  }> {
    const opened: Opened[] = [];
    const listed: string[] = [];
    let follow: ((target: string) => void) | undefined;

    const registry = createRendererRegistry();
    const Body = (props: RendererBodyProps): ReactElement => {
      follow = props.follow;
      return createElement("div", { "data-testid": "probe-body" });
    };
    registry.register({
      id: "probe.markdown",
      label: "Probe",
      match: { extensions: [".md"] },
      priority: 100,
      load: async () => ({ renderer: "probe", Body }),
    });

    const files = {
      list: async (_sessionId: string, path: string) => {
        listed.push(path);
        const names = listings[path];
        if (names === undefined) return { ok: true, value: { entries: [], path } };
        const entries = names.map(item =>
          typeof item === "string"
            ? { name: item, type: "file" }
            : { name: item.name, type: item.directory === true ? "directory" : "file" },
        );
        return { ok: true, value: { entries, path } };
      },
      read: async () => ({ ok: true, value: { text: "# t\n", offset: 1, totalLines: 1, eof: true } }),
    };

    await act(async () => {
      root.render(
        createElement(PreviewPane, {
          sessionId: "s1",
          files,
          path: "docs/qa/report.md",
          t,
          renderers: registry,
          onOpenReference: (path, kind, absolute) => opened.push({ path, kind, absolute }),
        }),
      );
    });
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    return {
      follow: (target: string) => {
        if (follow === undefined) throw new Error("the pane offered no follow");
        follow(target);
      },
      opened,
      listed,
    };
  }

  /** Let the probe chain finish: each candidate is one awaited listing. */
  async function settle(): Promise<void> {
    await act(async () => {
      for (let turn = 0; turn < 8; turn += 1) await Promise.resolve();
    });
  }

  it("opens the file beside the document before the same name at the root", async () => {
    const pane = await show({ "docs/qa/debug": ["a.png"], debug: ["a.png"] });

    pane.follow("debug/a.png");
    await settle();

    expect(pane.opened).toEqual([{ path: "docs/qa/debug/a.png", kind: "file", absolute: false }]);
    // The root was never asked: the first reading won.
    expect(pane.listed).toEqual(["docs/qa/debug"]);
  });

  it("falls back to the workspace root when the document's folder has no such name", async () => {
    const pane = await show({ debug: ["a.png"] });

    pane.follow("debug/a.png");
    await settle();

    expect(pane.listed).toEqual(["docs/qa/debug", "debug"]);
    expect(pane.opened).toEqual([{ path: "debug/a.png", kind: "file", absolute: false }]);
  });

  it("opens nothing when no reading is confirmed", async () => {
    const pane = await show({});

    pane.follow("docs/missing.png");
    await settle();

    expect(pane.opened).toEqual([]);
  });

  it("hands a directory over as a directory", async () => {
    const pane = await show({ "docs/qa": [{ name: "shots", directory: true }] });

    pane.follow("shots");
    await settle();

    expect(pane.opened).toEqual([{ path: "docs/qa/shots", kind: "directory", absolute: false }]);
  });

  it("resolves a reference relative to the document, not to the panel on screen", async () => {
    // The panel's own path is the document here, which is the ordinary case; the
    // two diverge only while a followed link is showing, and the base stays the
    // document that wrote the reference.
    const pane = await show({ "docs/qa/shots": ["b.png"] });

    pane.follow("shots/b.png");
    await settle();

    expect(pane.opened).toEqual([{ path: "docs/qa/shots/b.png", kind: "file", absolute: false }]);
  });
});

/**
 * The image sink, at the same seam.
 *
 * A body asks for a URL for the destination the document wrote; the pane reads
 * the bytes through the file service and hands back something an `<img>` can
 * show. The point of testing it here is the wiring: a body that never receives
 * `media` silently falls back to source lines, which would look like a parser
 * bug rather than a missing capability.
 */
describe("preview pane media", () => {
  let host: HTMLDivElement;
  let root: Root;
  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  it("hands the body bytes read from the document's own folder", async () => {
    const reads: string[] = [];
    const registry = createRendererRegistry();
    let media: RendererBodyProps["media"];
    registry.register({
      id: "probe.markdown",
      label: "Probe",
      match: { extensions: [".md"] },
      priority: 100,
      load: async () => ({
        renderer: "probe",
        Body: props => {
          media = props.media;
          return createElement("div", { "data-testid": "probe-body" });
        },
      }),
    });
    const files = {
      list: async () => ({ ok: true, value: { entries: [], path: "" } }),
      read: async () => ({ ok: true, value: { text: "# t\n", offset: 1, totalLines: 1, eof: true } }),
      readBytes: async (_sessionId: string, path: string) => {
        reads.push(path);
        if (path !== "docs/qa/debug/a.png") return { ok: false, error: { code: "enoent", message: "no" } };
        return { ok: true, value: { data: new Uint8Array([1, 2, 3]) } };
      },
    };

    await act(async () => {
      root.render(
        createElement(PreviewPane, {
          sessionId: "s1",
          files,
          path: "docs/qa/report.md",
          t,
          renderers: registry,
        }),
      );
    });
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(media).toBeDefined();
    const bytes = await media!("debug/a.png");

    expect(bytes?.mime).toBe("image/png");
    expect(Array.from(bytes?.data ?? [])).toEqual([1, 2, 3]);
    expect(reads).toEqual(["docs/qa/debug/a.png"]);
  });
});
