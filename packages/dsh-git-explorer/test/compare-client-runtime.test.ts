/**
 * The runtime seam over this package's Remote face: three reads, one shape, and
 * the two ways each can fail.
 *
 * The face is a fake here rather than a transport, because what the surface needs
 * from the runtime is a business result and never a rejection: a host without the
 * Git half, a route that answered a transport error and a command git refused all
 * have to arrive as `{ ok: false, error }` so the surface renders one error line
 * instead of taking the panel down.
 */
import { describe, expect, it } from "vitest";

import { createRpcRuntime } from "../src/client/compare/runtime.ts";
import type { GitRemoteFace } from "../src/client/wire.ts";
import type {
  CompareFileDiffResult,
  CompareSnapshotResult,
  GitCompareDiffRequest,
  GitCompareRequest,
  GitRefsRequest,
  RefListingResult,
} from "../src/host/compare/types.ts";

const LISTING: RefListingResult = {
  ok: true,
  listing: {
    repo: "dsh-plugins",
    head: { kind: "branch", ref: "feature", shortHash: "abc1234" },
    refs: [
      { name: "feature", kind: "branch", isDefault: false },
      { name: "main", kind: "branch", isDefault: true },
    ],
    defaultBase: "main",
  },
};

const COMPARE: CompareSnapshotResult = {
  ok: true,
  compare: {
    reading: {
      base: { input: "main", hash: "a".repeat(40), short: "aaaaaaa" },
      head: { input: "feature", hash: "b".repeat(40), short: "bbbbbbb" },
      mergeBase: { hash: "c".repeat(40), short: "ccccccc" },
      ahead: 2,
      behind: 1,
    },
    commits: { commits: [], truncated: false },
    files: { files: [], summary: { files: 0, additions: 0, deletions: 0 } },
  },
};

const DIFF: CompareFileDiffResult = {
  ok: true,
  diff: { kind: "text", path: "a.ts", hunks: [], truncated: false },
};

/** One recorded call on the face. */
interface Call {
  readonly method: string;
  readonly request: unknown;
}

/**
 * A Remote face whose three comparison methods answer from the given values.
 *
 * `answer` may throw, which is how a transport failure is spelled here: the
 * generated Remote rejects on a missing route, and the runtime has to fold that
 * into the same union as a business refusal.
 */
function fakeFace(options: {
  readonly refs?: unknown;
  readonly compare?: unknown;
  readonly compareDiff?: unknown;
  readonly omit?: readonly ("refs" | "compare" | "compareDiff")[];
}) {
  const calls: Call[] = [];
  const record = (method: string, request: unknown): void => {
    calls.push({ method, request });
  };
  const face = {
    // The three unrelated methods are never reached by this runtime; they exist
    // because the face is one object.
    snapshot: async () => ({ ok: true, value: {} }),
    query: async () => ({ ok: true, value: {} }),
    commit: async () => ({ ok: true, value: {} }),
    branches: async () => ({ ok: true, value: {} }),
    switchBranch: async () => ({ ok: true, value: {} }),
    show: async () => ({ ok: true, value: {} }),
    ...(options.omit?.includes("refs") === true
      ? {}
      : {
          refs: async (request: GitRefsRequest) => {
            record("refs", request);
            return options.refs;
          },
        }),
    ...(options.omit?.includes("compare") === true
      ? {}
      : {
          compare: async (request: GitCompareRequest) => {
            record("compare", request);
            return options.compare;
          },
        }),
    ...(options.omit?.includes("compareDiff") === true
      ? {}
      : {
          compareDiff: async (request: GitCompareDiffRequest) => {
            record("compareDiff", request);
            return options.compareDiff;
          },
        }),
  };
  return { face: face as unknown as GitRemoteFace, calls };
}

describe("a host without the Git half", () => {
  it("answers unreadable instead of throwing when the face is absent", async () => {
    const runtime = createRpcRuntime(() => undefined);

    await expect(runtime.loadRefs("session-1")).resolves.toMatchObject({
      ok: false,
      error: { code: "unreadable" },
    });
    await expect(runtime.loadCompare("session-1", "main", "feature")).resolves.toMatchObject({
      ok: false,
      error: { code: "unreadable" },
    });
    await expect(runtime.loadDiff("session-1", "main", "feature", "a.ts")).resolves.toMatchObject({
      ok: false,
      error: { code: "unreadable" },
    });
  });

  it("answers unreadable for a host older than the comparison routes", async () => {
    // The three methods are optional on the face precisely so an older host can
    // omit them; the runtime reads the absence rather than calling undefined.
    const { face, calls } = fakeFace({ omit: ["refs", "compare", "compareDiff"] });
    const runtime = createRpcRuntime(() => face);

    await expect(runtime.loadRefs("session-1")).resolves.toMatchObject({ ok: false, error: { code: "unreadable" } });
    expect(calls).toEqual([]);
  });

  it("reads the face on every call, so a late mount starts working", async () => {
    let mounted: GitRemoteFace | undefined;
    const { face } = fakeFace({ refs: { ok: true, value: LISTING } });
    const runtime = createRpcRuntime(() => mounted);

    await expect(runtime.loadRefs("session-1")).resolves.toMatchObject({ ok: false });
    mounted = face;
    await expect(runtime.loadRefs("session-1")).resolves.toEqual(LISTING);
  });
});

describe("folding the transport envelope", () => {
  it("unwraps a double-wrapped answer", async () => {
    const { face } = fakeFace({ refs: { ok: true, value: LISTING } });
    const runtime = createRpcRuntime(() => face);

    // The generated Remote wraps the Host method's own `{ ok, ... }` union, so
    // the runtime has two envelopes to fold and must not report the outer one.
    await expect(runtime.loadRefs("session-1")).resolves.toEqual(LISTING);
  });

  it("accepts an already-flattened answer", async () => {
    const { face } = fakeFace({ refs: { ok: true, listing: LISTING.ok ? LISTING.listing : undefined } });
    const runtime = createRpcRuntime(() => face);

    await expect(runtime.loadRefs("session-1")).resolves.toMatchObject({ ok: true, listing: { repo: "dsh-plugins" } });
  });

  it("passes a domain failure through untouched", async () => {
    // A 200 with `ok: false` is a state the surface renders, not a transport
    // error; translating it here would put the copy in two places.
    const failure: RefListingResult = { ok: false, error: { code: "not-a-repo", message: "not a repository" } };
    const { face } = fakeFace({ refs: { ok: true, value: failure } });
    const runtime = createRpcRuntime(() => face);

    await expect(runtime.loadRefs("session-1")).resolves.toEqual(failure);
  });

  it("folds a transport failure into unreadable and keeps its message", async () => {
    const { face } = fakeFace({ refs: { ok: false, error: { code: "route-missing", message: "no such route" } } });
    const runtime = createRpcRuntime(() => face);

    await expect(runtime.loadRefs("session-1")).resolves.toEqual({
      ok: false,
      error: { code: "unreadable", message: "no such route" },
    });
  });

  it("falls back to the code when a transport failure carries no message", async () => {
    const { face } = fakeFace({ refs: { ok: false, error: { code: "route-missing", message: "" } } });
    const runtime = createRpcRuntime(() => face);

    await expect(runtime.loadRefs("session-1")).resolves.toEqual({
      ok: false,
      error: { code: "unreadable", message: "route-missing" },
    });
  });

  it("folds a rejecting call into unreadable instead of propagating it", async () => {
    const { face } = fakeFace({});
    const throwing = {
      ...face,
      refs: async () => {
        throw new TypeError("Failed to fetch");
      },
    } as unknown as GitRemoteFace;
    const runtime = createRpcRuntime(() => throwing);

    await expect(runtime.loadRefs("session-1")).resolves.toEqual({
      ok: false,
      error: { code: "unreadable", message: "Failed to fetch" },
    });
  });
});

describe("the requests", () => {
  it("sends only the session id for the ref listing", async () => {
    const { face, calls } = fakeFace({ refs: { ok: true, value: LISTING } });
    const runtime = createRpcRuntime(() => face);

    await runtime.loadRefs("session-1");

    expect(calls).toEqual([{ method: "refs", request: { sessionId: "session-1" } }]);
  });

  it("sends the session and both refs for the comparison", async () => {
    const { face, calls } = fakeFace({ compare: { ok: true, value: COMPARE } });
    const runtime = createRpcRuntime(() => face);

    await expect(runtime.loadCompare("session-1", "main", "feature")).resolves.toEqual(COMPARE);
    expect(calls).toEqual([{ method: "compare", request: { sessionId: "session-1", base: "main", head: "feature" } }]);
  });

  it("sends the session, both refs and the path for a file", async () => {
    const { face, calls } = fakeFace({ compareDiff: { ok: true, value: DIFF } });
    const runtime = createRpcRuntime(() => face);

    await expect(runtime.loadDiff("session-1", "main", "feature", "文档/评审 & 备注.md")).resolves.toEqual(DIFF);
    // The path travels as a field, not as a query: a repository-relative name can
    // hold `&`, `#` and non-ASCII characters.
    expect(calls).toEqual([
      {
        method: "compareDiff",
        request: { sessionId: "session-1", base: "main", head: "feature", path: "文档/评审 & 备注.md" },
      },
    ]);
  });

  it("keeps a ref name that needs escaping in one piece", async () => {
    const { face, calls } = fakeFace({ compare: { ok: true, value: COMPARE } });
    const runtime = createRpcRuntime(() => face);

    await runtime.loadCompare("session-1", "origin/发布", "origin/release/2.0");

    expect(calls[0]?.request).toMatchObject({ base: "origin/发布", head: "origin/release/2.0" });
  });
});
