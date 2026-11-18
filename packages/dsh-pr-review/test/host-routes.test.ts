/**
 * The `/pr-review/api` routes as a pure request/response function.
 *
 * Every case goes through `handlePrReviewRequest` with a plain `{method, url}`
 * and asserts the status and body, because that is the whole wire contract:
 * the prefix registration below it is a transport adapter, and a status code
 * only reachable through a live server is a status code nobody tests.
 *
 * The two conventions under test are the package's: a domain failure is a 200
 * carrying an error code the client renders as a state (an unconfigured token
 * is something the reader can fix, not a broken request), and no response ever
 * carries the credential value, including the 500 body when a dependency
 * throws with the token in its message.
 */
import { describe, expect, it } from "vitest";

import {
  handlePrReviewRequest,
  registerPrReviewRoutes,
  type PrReviewRouteDeps,
  type WebServerFace,
} from "../src/host/routes.ts";
import { ROUTE_PREFIX } from "../src/shared.ts";
import type {
  CommentsResult,
  CompareFilesResult,
  CredentialStatus,
  FileDiffResult,
  PullDetailResult,
  PullListResult,
  PullSummary,
  RepoDefaultResult,
} from "../src/shared.ts";

const STATUS: CredentialStatus = { configured: true, writable: true };

const PULL: PullSummary = {
  number: 51,
  title: "feat(apps): unify dashboard layout",
  authorLogin: "teammate-a",
  authorName: "Teammate A",
  state: "open",
  draft: false,
  mergeable: true,
  head: { ref: "feature/dashboard-style", sha: "c".repeat(40), label: "teammate-a:feature/dashboard-style" },
  base: { ref: "develop", sha: "8".repeat(40), label: "acme:develop" },
  createdAt: "2026-11-12T14:00:00+08:00",
  updatedAt: "2026-11-16T10:00:00+08:00",
  assignees: [{ login: "reviewer-a", accept: true }],
};

const LIST: PullListResult = { ok: true, pulls: [PULL], truncated: false };

const DETAIL: PullDetailResult = { ok: true, pull: { ...PULL, body: "## What\n\nThe description.", labels: ["dashboard"], testers: [{ login: "tester-a", accept: true }] } };

const FILES: CompareFilesResult = {
  ok: true,
  files: [{ filename: "src/a.ts", status: "modified", additions: 2, deletions: 1, truncated: false }],
  mergeBaseSha: "8".repeat(40),
  truncated: false,
};

const DIFF: FileDiffResult = {
  ok: true,
  diff: { kind: "text", path: "src/a.ts", hunks: [], truncated: false },
};

const COMMENTS: CommentsResult = {
  ok: true,
  comments: [
    {
      id: 901,
      path: "src/a.ts",
      newLine: 4,
      body: "narrow the union",
      authorLogin: "reviewer-a",
      authorName: "Reviewer A",
      createdAt: "2026-11-16T10:20:00+08:00",
      inReplyToId: null,
    },
  ],
};

const REPO_DEFAULT: RepoDefaultResult = { ok: true, owner: "acme", repo: "widget" };

/** One recorded call into the data layer. */
interface Call {
  readonly kind: "credential" | "pulls" | "pull" | "files" | "diff" | "comments" | "repo-default";
  readonly query?: Record<string, string | number | boolean>;
}

function deps(overrides: Partial<PrReviewRouteDeps> = {}) {
  const calls: Call[] = [];
  const base: PrReviewRouteDeps = {
    async describeCredential() {
      calls.push({ kind: "credential" });
      return STATUS;
    },
    async loadRepoDefault(sessionId) {
      calls.push({ kind: "repo-default", query: { sessionId } });
      return REPO_DEFAULT;
    },
    async loadPulls(query) {
      calls.push({ kind: "pulls", query: { ...query } });
      return LIST;
    },
    async loadPull(query) {
      calls.push({ kind: "pull", query: { ...query } });
      return DETAIL;
    },
    async loadFiles(query) {
      calls.push({ kind: "files", query: { ...query } });
      return FILES;
    },
    async loadDiff(query) {
      calls.push({ kind: "diff", query: { ...query } });
      return DIFF;
    },
    async loadComments(query) {
      calls.push({ kind: "comments", query: { ...query } });
      return COMMENTS;
    },
    ...overrides,
  };
  return { deps: base, calls };
}

function get(url: string, method = "GET") {
  return { method, url };
}

describe("the credential route", () => {
  it("answers presence and writability, never a value", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/credential`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ configured: true, writable: true });
    expect(calls).toEqual([{ kind: "credential" }]);
  });

  it("answers an unconfigured credential as a status, not an error", async () => {
    const { deps: d } = deps({
      async describeCredential() {
        return { configured: false, writable: true };
      },
    });

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/credential`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ configured: false, writable: true });
  });
});

describe("the pulls route", () => {
  it("answers with the list the data layer produced, state defaulting to open", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/pulls?owner=acme&repo=widget`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual(LIST);
    expect(calls).toEqual([{ kind: "pulls", query: { owner: "acme", repo: "widget", state: "open" } }]);
  });

  it("passes the state filter through when it is one Gitee knows", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/pulls?owner=acme&repo=widget&state=merged`));

    expect(response.status).toBe(200);
    expect(calls[0]?.query).toMatchObject({ state: "merged" });
  });

  it("passes an unconfigured credential through as a 200 domain state", async () => {
    const { deps: d } = deps({
      async loadPulls() {
        return { ok: false, error: "no-credential" };
      },
    });

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/pulls?owner=acme&repo=widget`));

    // The reader can fix this by configuring a token; a 4xx would make the
    // client treat the answer as its own mistake.
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: false, error: "no-credential" });
  });

  it("rejects missing or malformed repository arguments with 400", async () => {
    const { deps: d, calls } = deps();
    const bad = [
      `${ROUTE_PREFIX}/pulls`,
      `${ROUTE_PREFIX}/pulls?owner=acme`,
      `${ROUTE_PREFIX}/pulls?repo=widget`,
      `${ROUTE_PREFIX}/pulls?owner=&repo=widget`,
      `${ROUTE_PREFIX}/pulls?owner=acme&repo=`,
      `${ROUTE_PREFIX}/pulls?owner=../etc&repo=widget`,
      `${ROUTE_PREFIX}/pulls?owner=acme&repo=a/b`,
      `${ROUTE_PREFIX}/pulls?owner=acme&repo=widget&state=bogus`,
    ];
    for (const url of bad) {
      const response = await handlePrReviewRequest(d, get(url));
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ ok: false, error: "bad-request" });
    }
    expect(calls).toEqual([]);
  });

  it("answers a dependency throw with 500 and no token in the body", async () => {
    const { deps: d } = deps({
      async loadPulls() {
        throw new Error("upstream quoted access_token=pat-secret in its message");
      },
    });

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/pulls?owner=acme&repo=widget`));

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ ok: false, error: "unreadable" });
    expect(JSON.stringify(response.body)).not.toContain("pat-secret");
  });
});

describe("the pull route", () => {
  it("answers with the detail the data layer produced", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/pull?owner=acme&repo=widget&number=51`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual(DETAIL);
    expect(calls).toEqual([{ kind: "pull", query: { owner: "acme", repo: "widget", number: 51 } }]);
  });

  it("rejects a missing or non-integer number with 400", async () => {
    const { deps: d, calls } = deps();
    const bad = [
      `${ROUTE_PREFIX}/pull?owner=acme&repo=widget`,
      `${ROUTE_PREFIX}/pull?owner=acme&repo=widget&number=`,
      `${ROUTE_PREFIX}/pull?owner=acme&repo=widget&number=abc`,
      `${ROUTE_PREFIX}/pull?owner=acme&repo=widget&number=0`,
      `${ROUTE_PREFIX}/pull?owner=acme&repo=widget&number=-3`,
      `${ROUTE_PREFIX}/pull?owner=acme&repo=widget&number=1.5`,
    ];
    for (const url of bad) {
      const response = await handlePrReviewRequest(d, get(url));
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ ok: false, error: "bad-request" });
    }
    expect(calls).toEqual([]);
  });

  it("passes a not-found domain failure through with 200", async () => {
    const { deps: d } = deps({
      async loadPull() {
        return { ok: false, error: "not-found" };
      },
    });

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/pull?owner=acme&repo=widget&number=999`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: false, error: "not-found" });
  });
});

describe("the files route", () => {
  it("answers with the three-dot file list the data layer produced", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/files?owner=acme&repo=widget&number=51`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual(FILES);
    expect(calls).toEqual([{ kind: "files", query: { owner: "acme", repo: "widget", number: 51 } }]);
  });

  it("rejects missing or malformed arguments with 400", async () => {
    const { deps: d, calls } = deps();
    const bad = [
      `${ROUTE_PREFIX}/files`,
      `${ROUTE_PREFIX}/files?owner=acme&repo=widget`,
      `${ROUTE_PREFIX}/files?owner=acme&repo=widget&number=abc`,
      `${ROUTE_PREFIX}/files?owner=../etc&repo=widget&number=51`,
    ];
    for (const url of bad) {
      const response = await handlePrReviewRequest(d, get(url));
      expect(response.status).toBe(400);
    }
    expect(calls).toEqual([]);
  });

  it("passes a domain failure through with 200", async () => {
    const { deps: d } = deps({
      async loadFiles() {
        return { ok: false, error: "rate-limited" };
      },
    });

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/files?owner=acme&repo=widget&number=51`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: false, error: "rate-limited" });
  });
});

describe("the diff route", () => {
  it("answers with the file diff, passing the validated path through", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(
      d,
      get(`${ROUTE_PREFIX}/diff?owner=acme&repo=widget&number=51&path=src%2Fa.ts`),
    );

    expect(response.status).toBe(200);
    expect(response.body).toEqual(DIFF);
    expect(calls).toEqual([{ kind: "diff", query: { owner: "acme", repo: "widget", number: 51, path: "src/a.ts" } }]);
  });

  it("rejects a path that escapes the repository with 400, before any read", async () => {
    const { deps: d, calls } = deps();
    const bad = [
      `${ROUTE_PREFIX}/diff?owner=acme&repo=widget&number=51`,
      `${ROUTE_PREFIX}/diff?owner=acme&repo=widget&number=51&path=`,
      `${ROUTE_PREFIX}/diff?owner=acme&repo=widget&number=51&path=%2Fetc%2Fpasswd`,
      `${ROUTE_PREFIX}/diff?owner=acme&repo=widget&number=51&path=..%2Fsecret`,
      `${ROUTE_PREFIX}/diff?owner=acme&repo=widget&number=51&path=a%2F..%2F..%2Fsecret`,
      `${ROUTE_PREFIX}/diff?owner=acme&repo=widget&number=51&path=a%00b`,
    ];
    for (const url of bad) {
      const response = await handlePrReviewRequest(d, get(url));
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ ok: false, error: "bad-request" });
    }
    expect(calls).toEqual([]);
  });

  it("answers a dependency throw with 500 and no token in the body", async () => {
    const { deps: d } = deps({
      async loadDiff() {
        throw new Error("contents quoted access_token=pat-secret in its message");
      },
    });

    const response = await handlePrReviewRequest(
      d,
      get(`${ROUTE_PREFIX}/diff?owner=acme&repo=widget&number=51&path=src%2Fa.ts`),
    );

    expect(response.status).toBe(500);
    expect(JSON.stringify(response.body)).not.toContain("pat-secret");
    expect(response.body).toEqual({ ok: false, error: "unreadable" });
  });
});

describe("the comments route", () => {
  it("answers with the flat comments the data layer produced", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/comments?owner=acme&repo=widget&number=51`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual(COMMENTS);
    expect(calls).toEqual([{ kind: "comments", query: { owner: "acme", repo: "widget", number: 51 } }]);
  });

  it("rejects missing or malformed arguments with 400, before any read", async () => {
    const { deps: d, calls } = deps();
    const bad = [
      `${ROUTE_PREFIX}/comments`,
      `${ROUTE_PREFIX}/comments?owner=acme&repo=widget`,
      `${ROUTE_PREFIX}/comments?owner=acme&repo=widget&number=abc`,
      `${ROUTE_PREFIX}/comments?owner=acme&repo=widget&number=0`,
      `${ROUTE_PREFIX}/comments?owner=../etc&repo=widget&number=51`,
    ];
    for (const url of bad) {
      const response = await handlePrReviewRequest(d, get(url));
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ ok: false, error: "bad-request" });
    }
    expect(calls).toEqual([]);
  });

  it("passes an unconfigured credential through as a 200 domain state", async () => {
    const { deps: d } = deps({
      async loadComments() {
        return { ok: false, error: "no-credential" };
      },
    });

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/comments?owner=acme&repo=widget&number=51`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: false, error: "no-credential" });
  });

  it("answers a dependency throw with 500 and no token in the body", async () => {
    const { deps: d } = deps({
      async loadComments() {
        throw new Error("comments quoted access_token=pat-secret in its message");
      },
    });

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/comments?owner=acme&repo=widget&number=51`));

    expect(response.status).toBe(500);
    expect(JSON.stringify(response.body)).not.toContain("pat-secret");
    expect(response.body).toEqual({ ok: false, error: "unreadable" });
  });

  it("does not hard-reject a write method on a claimed route", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(
      d,
      get(`${ROUTE_PREFIX}/comments?owner=acme&repo=widget&number=51`, "POST"),
    );

    // Write methods are allowed in principle: the method gate is gone, and a
    // claimed route answers its read until the write endpoints arrive.
    expect(response.status).toBe(200);
    expect(calls).toEqual([{ kind: "comments", query: { owner: "acme", repo: "widget", number: 51 } }]);
  });
});

describe("the repo-default route", () => {
  it("answers the workspace's default repository for the session", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/repo-default?sessionId=s1`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual(REPO_DEFAULT);
    expect(calls).toEqual([{ kind: "repo-default", query: { sessionId: "s1" } }]);
  });

  it("rejects a missing, empty or overlong sessionId with 400", async () => {
    const { deps: d, calls } = deps();
    const bad = [
      `${ROUTE_PREFIX}/repo-default`,
      `${ROUTE_PREFIX}/repo-default?sessionId=`,
      `${ROUTE_PREFIX}/repo-default?sessionId=${"x".repeat(257)}`,
    ];
    for (const url of bad) {
      const response = await handlePrReviewRequest(d, get(url));
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ ok: false, error: "bad-request" });
    }
    expect(calls).toEqual([]);
  });

  it("passes a domain failure through as a 200 state, keeping manual input", async () => {
    const { deps: d } = deps({
      async loadRepoDefault() {
        return { ok: false, error: "no-remote" };
      },
    });

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/repo-default?sessionId=s1`));

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: false, error: "no-remote" });
  });

  it("answers a dependency throw with 500 and a code, not the message", async () => {
    const { deps: d } = deps({
      async loadRepoDefault() {
        throw new Error("git quoted access_token=pat-secret in its message");
      },
    });

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/repo-default?sessionId=s1`));

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ ok: false, error: "unreadable" });
    expect(JSON.stringify(response.body)).not.toContain("pat-secret");
  });
});

describe("dispatch", () => {
  it("does not hard-reject write methods: a claimed route still answers", async () => {
    const { deps: d, calls } = deps();

    for (const method of ["POST", "PUT", "PATCH", "DELETE"]) {
      const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/pulls?owner=acme&repo=widget`, method));
      expect(response.status, method).toBe(200);
    }
    expect(calls.filter(call => call.kind === "pulls")).toHaveLength(4);
  });

  it("answers an unknown suffix and a foreign path with 404, whatever the method", async () => {
    const { deps: d, calls } = deps();

    for (const method of ["GET", "POST", "PUT", "DELETE"]) {
      expect((await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/nope`, method))).status, method).toBe(404);
      expect((await handlePrReviewRequest(d, get("/elsewhere", method))).status, method).toBe(404);
    }
    expect(calls).toEqual([]);
  });
});

describe("prefix registration", () => {
  function fakeServer() {
    const registrations: { kind: string; path: string; handler: unknown }[] = [];
    let disposed = false;
    const webServer: WebServerFace = {
      register(route) {
        registrations.push({ kind: route.kind, path: route.path, handler: route.handler });
        return () => {
          disposed = true;
        };
      },
    };
    return { webServer, registrations, isDisposed: () => disposed };
  }

  it("registers one prefix and returns the server's own disposer", () => {
    const { webServer, registrations, isDisposed } = fakeServer();
    const { deps: d } = deps();

    const unregister = registerPrReviewRoutes(webServer, d);

    expect(registrations).toHaveLength(1);
    expect(registrations[0]?.kind).toBe("prefix");
    expect(registrations[0]?.path).toBe(ROUTE_PREFIX);
    unregister();
    expect(isDisposed()).toBe(true);
  });

  it("writes JSON with the no-store headers", async () => {
    const { webServer, registrations } = fakeServer();
    const { deps: d } = deps();
    registerPrReviewRoutes(webServer, d);
    const handler = registrations[0]?.handler as (req: unknown, res: unknown) => Promise<void>;

    const written: { status?: number; headers?: Record<string, unknown>; text?: string } = {};
    const res = {
      writeHead(status: number, headers: Record<string, unknown>) {
        written.status = status;
        written.headers = headers;
      },
      end(text: string) {
        written.text = text;
      },
    };

    await handler({ method: "GET", url: `${ROUTE_PREFIX}/pulls?owner=acme&repo=widget` }, res);

    expect(written.status).toBe(200);
    expect(written.headers?.["content-type"]).toBe("application/json; charset=utf-8");
    expect(written.headers?.["cache-control"]).toBe("no-store");
    expect(JSON.parse(written.text ?? "{}")).toMatchObject({ ok: true });
  });

  it("normalizes a missing method and url instead of throwing", async () => {
    const { webServer, registrations } = fakeServer();
    const { deps: d } = deps();
    registerPrReviewRoutes(webServer, d);
    const handler = registrations[0]?.handler as (req: unknown, res: unknown) => Promise<void>;

    const written: { status?: number } = {};
    await handler({}, { writeHead: (status: number) => void (written.status = status), end: () => {} });

    expect(written.status).toBe(404);
  });
});

describe("the refresh flag", () => {
  it("passes refresh=1 through to the files read as a cache bust", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/files?owner=acme&repo=widget&number=51&refresh=1`));

    expect(response.status).toBe(200);
    expect(calls).toEqual([{ kind: "files", query: { owner: "acme", repo: "widget", number: 51, refresh: true } }]);
  });

  it("passes refresh=1 through to the diff read alongside the path", async () => {
    const { deps: d, calls } = deps();

    const response = await handlePrReviewRequest(
      d,
      get(`${ROUTE_PREFIX}/diff?owner=acme&repo=widget&number=51&path=src%2Fa.ts&refresh=1`),
    );

    expect(response.status).toBe(200);
    expect(calls).toEqual([{ kind: "diff", query: { owner: "acme", repo: "widget", number: 51, path: "src/a.ts", refresh: true } }]);
  });

  it("omits refresh from the query when it is absent or not 1", async () => {
    const { deps: d, calls } = deps();

    await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/files?owner=acme&repo=widget&number=51`));
    await handlePrReviewRequest(d, get(`${ROUTE_PREFIX}/files?owner=acme&repo=widget&number=51&refresh=0`));

    // The uncached question shape is unchanged: no refresh key at all.
    expect(calls).toEqual([
      { kind: "files", query: { owner: "acme", repo: "widget", number: 51 } },
      { kind: "files", query: { owner: "acme", repo: "widget", number: 51 } },
    ]);
  });
});