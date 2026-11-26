// @vitest-environment jsdom
/**
 * The address a worktree session hands the panel, end to end.
 *
 * A chat link composed against the working directory and spelled from the
 * workspace root arrives here with the worktree prefix twice. The panel asks the
 * workspace channel about that spelling first and opens the root's own spelling
 * when nothing is there — so the click lands on the file the author linked
 * instead of the "file was deleted" surface. Both orderings are asserted over a
 * real mount, because a repair that never runs and a repair that runs the wrong
 * way round look identical from a pure function.
 */
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createFsExplorerView, type ViewWiring, type WorkbenchFace } from "../src/client/view.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const t = (key: string): string => key;

/** The layout a worktree session produces: the prefix, then the link's own path. */
const PREFIX = ".agents/worktrees/feature";
const LINKED = "docs/reports/261126/report.txt";
const COMPOSED = `${PREFIX}/${LINKED}`;

const workbench: WorkbenchFace = {
  version: 1,
  currentSessionId: () => "s1",
  openViewOrSwitch: () => ({ opened: false, focused: false }),
};

describe("view open request in a worktree session", () => {
  let host: HTMLDivElement;
  let root: Root;
  let reads: string[];

  beforeEach(() => {
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    reads = [];
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  /**
   * The view deps for one mount.
   * @param options.existing - the paths the fake workspace channel reports.
   * @param options.prefix - whether the session has a working-directory prefix.
   * @param options.workspace - whether the host mounts a workspace channel at all.
   */
  function viewDeps(options: {
    readonly existing: readonly string[];
    readonly prefix?: string;
    readonly workspace?: boolean;
  }): ViewWiring {
    const existing = new Set(options.existing);
    return {
      workbench,
      version: 1,
      t,
      files: () => ({
        // One directory and one file, so the view renders its tree state and
        // the panel it opens has somewhere to live.
        list: async () => ({
          ok: true,
          value: {
            entries: [
              { name: "docs", type: "directory" },
              { name: "report.txt", type: "file" },
            ],
            truncated: false,
          },
        }),
        read: async (_sessionId: string, path: string) => {
          reads.push(path);
          if (!existing.has(path)) return { ok: false, error: { code: "not-found", message: "" } };
          return {
            ok: true,
            value: { text: "linked report", offset: 1, lines: 1, totalLines: 1, eof: true },
          };
        },
      }),
      status: () => undefined,
      ...(options.workspace === false
        ? {}
        : {
            workspace: () => ({
              capabilities: async () => ({
                ok: true as const,
                capabilities: { fileManager: null, canReveal: false },
              }),
              info: async (_sessionId: string, path: string) => ({
                ok: true as const,
                info: {
                  absolutePath: `/root/${path}`,
                  relativePath: path,
                  type: "file" as const,
                  exists: existing.has(path),
                },
              }),
            }),
          }),
      ...(options.prefix === undefined ? {} : { worktreePrefix: () => options.prefix }),
    } as unknown as ViewWiring;
  }

  /** The reads that are about the link, without the workspace-map probes. */
  function reportReads(): string[] {
    return reads.filter(path => path.endsWith("report.txt"));
  }

  /** Deliver one focus request the way the host's seam does, and let it land. */
  async function deliver(deps: ViewWiring, focus: string): Promise<string> {
    const View = createFsExplorerView(deps);
    await act(async () => {
      root.render(
        createElement(View, {
          sessionId: "s1",
          viewRequest: { view: "fs-explorer", focus },
          completeViewRequest: () => {},
        }),
      );
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 20));
    });
    return host.innerHTML;
  }

  it("opens the root's spelling when the composed one is gone", async () => {
    const painted = await deliver(viewDeps({ existing: [LINKED], prefix: PREFIX }), `path:${COMPOSED}:1`);
    expect(reportReads()).toEqual([LINKED]);
    expect(painted).toContain("linked report");
  });

  it("opens the composed spelling when the link really lives there", async () => {
    const painted = await deliver(viewDeps({ existing: [COMPOSED], prefix: PREFIX }), `path:${COMPOSED}:1`);
    expect(reportReads()).toEqual([COMPOSED]);
    expect(painted).toContain("linked report");
  });

  it("leaves a root-level link alone in a session that never moved", async () => {
    await deliver(viewDeps({ existing: [LINKED] }), `path:${LINKED}:1`);
    expect(reportReads()).toEqual([LINKED]);
  });

  it("opens the request as written when the host has no workspace channel", async () => {
    // Nothing can answer "does this spelling exist", so the repair is skipped
    // and the click keeps the honest failure the panel paints.
    await deliver(viewDeps({ existing: [LINKED], prefix: PREFIX, workspace: false }), `path:${COMPOSED}:1`);
    expect(reportReads()).toEqual([COMPOSED]);
  });
});
