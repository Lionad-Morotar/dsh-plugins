/**
 * The Gitee HTTP client against recorded fixtures.
 *
 * Zero network and zero real tokens: every case drives `createGiteeClient`
 * with an injected fetch, and the fixtures carry the response shape the live
 * verification established (head/base objects with sha, boolean mergeable and
 * draft, assignees with accept). The token used here is a literal placeholder;
 * the hygiene cases assert it never reaches a response body.
 */
import { describe, expect, it } from "vitest";

import { createGiteeClient, contentsText, projectComment, projectCompare, projectPullDetail } from "../src/host/gitee.ts";
import { GITEE_API_BASE } from "../src/shared.ts";
import commentsFixture from "./fixtures/gitee-comments.raw.json" with { type: "json" };
import pullsFixture from "./fixtures/gitee-pulls.raw.json" with { type: "json" };
import pullFixture from "./fixtures/gitee-pull.raw.json" with { type: "json" };
import compareFixture from "./fixtures/gitee-compare.raw.json" with { type: "json" };
import statCardContents from "./fixtures/gitee-contents-statcard.raw.json" with { type: "json" };
import newPanelContents from "./fixtures/gitee-contents-newpanel.raw.json" with { type: "json" };
import legacyContents from "./fixtures/gitee-contents-legacy.raw.json" with { type: "json" };
import renamedContents from "./fixtures/gitee-contents-renamed.raw.json" with { type: "json" };
import logoContents from "./fixtures/gitee-contents-logo.raw.json" with { type: "json" };

const TOKEN = "pat-placeholder-secret";

/** One recorded fetch call. */
interface Call {
  readonly url: string;
  readonly method: string;
}

/** A fetch that answers every call with the same response. */
function answering(response: () => Response, calls: Call[] = []): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), method: init?.method ?? "GET" });
    return response();
  }) as typeof fetch;
}

function json(value: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "content-type": "application/json", ...headers },
  });
}

describe("the pull list read", () => {
  it("projects the fixture into the wire list, newest activity kept as sent", async () => {
    const calls: Call[] = [];
    const client = createGiteeClient({ fetchImpl: answering(() => json(pullsFixture), calls) });

    const result = await client.listPulls("acme", "widget", "open", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.truncated).toBe(false);
    expect(result.pulls.map(pull => pull.number)).toEqual([51, 42, 37]);
    const first = result.pulls[0];
    expect(first).toMatchObject({
      number: 51,
      title: "feat(apps): unify dashboard layout and tab styles",
      authorLogin: "teammate-a",
      authorName: "Teammate A",
      state: "open",
      draft: false,
      mergeable: true,
      head: { ref: "feature/dashboard-style", sha: "c50a3b77d94e2f1a8b6c5d4e3f2a1b0c9d8e7f6a" },
      base: { ref: "develop", sha: "89eb5416a1b2c3d4e5f60718293a4b5c6d7e8f90" },
      createdAt: "2026-11-12T14:00:00+08:00",
      updatedAt: "2026-11-16T10:00:00+08:00",
    });
    expect(first?.assignees).toEqual([
      { login: "reviewer-a", accept: true },
      { login: "reviewer-b", accept: false },
    ]);
    // The request is a GET against the one origin, with the token in the query.
    expect(calls).toHaveLength(1);
    expect(calls[0]?.method).toBe("GET");
    expect(calls[0]?.url.startsWith(`${GITEE_API_BASE}/repos/acme/widget/pulls?`)).toBe(true);
    expect(calls[0]?.url).toContain(`access_token=${TOKEN}`);
    expect(calls[0]?.url).toContain("state=open");
  });

  it("never lets the token reach the response body", async () => {
    const client = createGiteeClient({ fetchImpl: answering(() => json(pullsFixture)) });
    const result = await client.listPulls("acme", "widget", "open", TOKEN);
    expect(JSON.stringify(result)).not.toContain(TOKEN);
  });

  it("marks a full page as truncated, because Gitee sends no total", async () => {
    const page = Array.from({ length: 100 }, (_, index) => ({
      number: index + 1,
      title: `pull ${String(index + 1)}`,
      state: "open",
      user: { login: "someone" },
      head: { ref: "topic", sha: "a".repeat(40) },
      base: { ref: "main", sha: "b".repeat(40) },
    }));
    const client = createGiteeClient({ fetchImpl: answering(() => json(page)) });

    const result = await client.listPulls("acme", "widget", "open", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.pulls).toHaveLength(100);
    expect(result.truncated).toBe(true);
  });

  it("keeps the valid rows when one entry is malformed", async () => {
    const rows = [...pullsFixture, { nonsense: true }, { number: "not-a-number", title: "bad" }];
    const client = createGiteeClient({ fetchImpl: answering(() => json(rows)) });

    const result = await client.listPulls("acme", "widget", "open", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.pulls.map(pull => pull.number)).toEqual([51, 42, 37]);
  });

  it("answers a non-array body as an upstream failure", async () => {
    const client = createGiteeClient({ fetchImpl: answering(() => json({ message: "unexpected" })) });
    const result = await client.listPulls("acme", "widget", "open", TOKEN);
    expect(result).toEqual({ ok: false, error: "upstream" });
  });
});

describe("the pull detail read", () => {
  it("projects the fixture with its description", async () => {
    const calls: Call[] = [];
    const client = createGiteeClient({ fetchImpl: answering(() => json(pullFixture), calls) });

    const result = await client.getPull("acme", "widget", 51, TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.pull.number).toBe(51);
    expect(result.pull.body).toContain("Unify the dashboard layout");
    expect(result.pull.head.sha).toBe("c50a3b77d94e2f1a8b6c5d4e3f2a1b0c9d8e7f6a");
    // The detail carries the meta the list summary lacks: labels, testers' accept
    // state and the platform's mergeable verdict.
    expect(result.pull.labels).toEqual(["dashboard", "ui"]);
    expect(result.pull.testers).toEqual([
      { login: "tester-a", accept: true },
      { login: "tester-b", accept: false },
    ]);
    expect(result.pull.mergeable).toBe(true);
    expect(calls[0]?.url).toBe(`${GITEE_API_BASE}/repos/acme/widget/pulls/51?access_token=${TOKEN}`);
    expect(JSON.stringify(result)).not.toContain(TOKEN);
  });

  it("projects labels and testers from the raw detail, tolerating absent fields", () => {
    const detail = projectPullDetail(pullFixture);
    expect(detail?.labels).toEqual(["dashboard", "ui"]);
    expect(detail?.testers).toEqual([
      { login: "tester-a", accept: true },
      { login: "tester-b", accept: false },
    ]);
    // A detail without labels/testers projects empty arrays, never undefined.
    const bare = projectPullDetail({ number: 7, state: "open", head: { ref: "t", sha: "s" }, base: { ref: "m", sha: "s" } });
    expect(bare?.labels).toEqual([]);
    expect(bare?.testers).toEqual([]);
    expect(bare?.body).toBe("");
    expect(projectPullDetail({ title: "no number" })).toBeUndefined();
  });
});

describe("upstream failures", () => {
  it("maps the status codes the platform answers with", async () => {
    const cases: readonly [number, string][] = [
      [401, "unauthorized"],
      [403, "unauthorized"],
      [404, "not-found"],
      [500, "upstream"],
      [502, "upstream"],
    ];
    for (const [status, code] of cases) {
      const client = createGiteeClient({ fetchImpl: answering(() => json({ message: "no" }, status)) });
      const result = await client.listPulls("acme", "widget", "open", TOKEN);
      expect(result).toEqual({ ok: false, error: code });
      expect(JSON.stringify(result)).not.toContain(TOKEN);
    }
  });

  it("answers a network failure as upstream, without the URL in the body", async () => {
    const client = createGiteeClient({
      fetchImpl: (async () => {
        throw new Error(`connect failed for ${GITEE_API_BASE}?access_token=${TOKEN}`);
      }) as typeof fetch,
    });
    const result = await client.listPulls("acme", "widget", "open", TOKEN);
    expect(result).toEqual({ ok: false, error: "upstream" });
  });

  it("answers a body over the byte budget as too-large", async () => {
    const big = { number: 1, title: "x".repeat(4096), state: "open", user: { login: "a" }, head: { ref: "t", sha: "s" }, base: { ref: "m", sha: "s" } };
    const client = createGiteeClient({ fetchImpl: answering(() => json([big])), maxBytes: 1024 });
    const result = await client.listPulls("acme", "widget", "open", TOKEN);
    expect(result).toEqual({ ok: false, error: "too-large" });
  });

  it("answers a read that outruns its deadline as timeout", async () => {
    const client = createGiteeClient({
      timeoutMs: 20,
      fetchImpl: ((_input: RequestInfo | URL, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")));
        })) as typeof fetch,
    });
    const result = await client.listPulls("acme", "widget", "open", TOKEN);
    expect(result).toEqual({ ok: false, error: "timeout" });
  });

  it("times out a body that stalls after the headers arrive, instead of hanging", async () => {
    // The headers land (200) but the body stream never enqueues and never closes,
    // so reader.read() would hang forever if the deadline stopped at the headers.
    const stalled = () =>
      new Response(new ReadableStream<Uint8Array>({ start() { /* stall */ } }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    const client = createGiteeClient({ fetchImpl: answering(stalled), timeoutMs: 20 });
    const result = await Promise.race([
      client.listPulls("acme", "widget", "open", TOKEN),
      new Promise<never>((_resolve, reject) => {
        setTimeout(() => reject(new Error("the body read hung past the deadline")), 1000);
      }),
    ]);
    expect(result).toEqual({ ok: false, error: "timeout" });
  });

  it("still reads a normal body to completion under the deadline", async () => {
    const client = createGiteeClient({ fetchImpl: answering(() => json(pullsFixture)), timeoutMs: 1000 });
    const result = await client.listPulls("acme", "widget", "open", TOKEN);
    expect(result.ok).toBe(true);
  });
});

describe("the 429 backoff", () => {
  it("retries once and answers when the platform recovers", async () => {
    const delays: number[] = [];
    let calls = 0;
    const client = createGiteeClient({
      retryDelayMs: 100,
      sleep: async ms => {
        delays.push(ms);
      },
      fetchImpl: answering(() => {
        calls += 1;
        return calls === 1 ? json({ message: "slow down" }, 429) : json(pullsFixture);
      }),
    });

    const result = await client.listPulls("acme", "widget", "open", TOKEN);

    expect(result.ok).toBe(true);
    expect(calls).toBe(2);
    expect(delays).toEqual([100]);
  });

  it("honors Retry-After when the platform sends one", async () => {
    const delays: number[] = [];
    let calls = 0;
    const client = createGiteeClient({
      retryDelayMs: 100,
      sleep: async ms => {
        delays.push(ms);
      },
      fetchImpl: answering(() => {
        calls += 1;
        return calls === 1 ? json({}, 429, { "retry-after": "2" }) : json(pullsFixture);
      }),
    });

    const result = await client.listPulls("acme", "widget", "open", TOKEN);

    expect(result.ok).toBe(true);
    expect(delays).toEqual([2000]);
  });

  it("gives up as rate-limited after the retry budget", async () => {
    const delays: number[] = [];
    let calls = 0;
    const client = createGiteeClient({
      retryDelayMs: 100,
      maxRetries: 2,
      sleep: async ms => {
        delays.push(ms);
      },
      fetchImpl: answering(() => {
        calls += 1;
        return json({ message: "slow down" }, 429);
      }),
    });

    const result = await client.listPulls("acme", "widget", "open", TOKEN);

    expect(result).toEqual({ ok: false, error: "rate-limited" });
    expect(calls).toBe(3);
    expect(delays).toEqual([100, 200]);
  });
});

const BASE_SHA = "89eb5416a1b2c3d4e5f60718293a4b5c6d7e8f90";
const HEAD_SHA = "c50a3b77d94e2f1a8b6c5d4e3f2a1b0c9d8e7f6a";

/**
 * A fetch that serves the committed fixtures by URL, the way Gitee would.
 *
 * The diff read is a composition (pull → compare → contents), so the fake has
 * to answer all three endpoints and record the order: which ref a contents
 * read used is a product decision (a deleted file is read at the base), not an
 * implementation detail.
 */
function fixtureFetch(overrides: {
  readonly compare?: unknown;
  readonly contents?: Record<string, unknown>;
  readonly contentsStatus?: number;
} = {}) {
  const calls: Call[] = [];
  const contentsByPath: Record<string, unknown> = {
    "src/dashboard/StatCard.ts": statCardContents,
    "src/dashboard/NewPanel.ts": newPanelContents,
    "src/dashboard/Legacy.ts": legacyContents,
    "src/dashboard/Renamed.ts": renamedContents,
    "assets/logo.png": logoContents,
    ...overrides.contents,
  };
  const fetchImpl = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(String(input));
    calls.push({ url: String(input), method: init?.method ?? "GET" });
    if (url.pathname === "/api/v5/repos/acme/widget/pulls/51") return json(pullFixture);
    if (url.pathname === `/api/v5/repos/acme/widget/compare/${BASE_SHA}...${HEAD_SHA}`) {
      return json(overrides.compare ?? compareFixture);
    }
    const contentsMatch = /^\/api\/v5\/repos\/acme\/widget\/contents\/(.+)$/u.exec(url.pathname);
    if (contentsMatch !== null) {
      if (overrides.contentsStatus !== undefined) return json({ message: "no" }, overrides.contentsStatus);
      const path = decodeURIComponent(contentsMatch[1] ?? "");
      const body = contentsByPath[path];
      return body === undefined ? json({ message: "Not Found Project" }, 404) : json(body);
    }
    return json({ message: "unexpected path" }, 404);
  }) as typeof fetch;
  return { fetchImpl, calls };
}

describe("the compare projection", () => {
  it("projects the fixture: string counts become numbers, status and truncation survive", () => {
    const compare = projectCompare(compareFixture);

    expect(compare).toBeDefined();
    expect(compare?.mergeBaseSha).toBe(BASE_SHA);
    expect(compare?.truncated).toBe(false);
    expect(compare?.commits).toHaveLength(3);
    expect(compare?.files.map(file => [file.filename, file.status, file.additions, file.deletions])).toEqual([
      ["src/dashboard/StatCard.ts", "modified", 6, 3],
      ["src/dashboard/NewPanel.ts", "added", 3, 0],
      ["src/dashboard/Legacy.ts", "removed", 0, 2],
      ["src/dashboard/Renamed.ts", "renamed", 1, 1],
      ["assets/logo.png", "modified", 0, 0],
    ]);
  });

  it("drops entries without a filename and keeps an unknown status as unknown", () => {
    const compare = projectCompare({
      merge_base_commit: { sha: BASE_SHA },
      truncated: true,
      files: [{ nonsense: true }, { filename: "a.ts", status: "weird", additions: "x", deletions: null }],
    });

    expect(compare?.truncated).toBe(true);
    expect(compare?.files).toEqual([
      { filename: "a.ts", status: "unknown", additions: 0, deletions: 0, truncated: false },
    ]);
  });

  it("answers undefined for a body that is not a compare record", () => {
    expect(projectCompare({ message: "no" })).toBeUndefined();
    expect(projectCompare([])).toBeUndefined();
  });
});

describe("the file list read", () => {
  it("pins the pull's own shas into a three-dot compare, base first", async () => {
    const { fetchImpl, calls } = fixtureFetch();
    const client = createGiteeClient({ fetchImpl });

    const result = await client.listFiles("acme", "widget", 51, TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.mergeBaseSha).toBe(BASE_SHA);
    expect(result.files).toHaveLength(5);
    expect(calls.map(call => new URL(call.url).pathname)).toEqual([
      "/api/v5/repos/acme/widget/pulls/51",
      `/api/v5/repos/acme/widget/compare/${BASE_SHA}...${HEAD_SHA}`,
    ]);
    expect(JSON.stringify(result)).not.toContain(TOKEN);
  });

  it("passes a pull read failure through without spending a compare request", async () => {
    const { fetchImpl, calls } = fixtureFetch();
    const client = createGiteeClient({
      fetchImpl: (async (input: RequestInfo | URL, init?: RequestInit) => {
        calls.push({ url: String(input), method: init?.method ?? "GET" });
        return json({ message: "Not Found Project" }, 404);
      }) as typeof fetch,
    });

    const result = await client.listFiles("acme", "widget", 51, TOKEN);

    expect(result).toEqual({ ok: false, error: "not-found" });
    expect(calls).toHaveLength(1);
  });

  it("answers a compare body that is not a record as upstream", async () => {
    const { fetchImpl } = fixtureFetch({ compare: { message: "no" } });
    const client = createGiteeClient({ fetchImpl });

    const result = await client.listFiles("acme", "widget", 51, TOKEN);

    expect(result).toEqual({ ok: false, error: "upstream" });
  });
});

describe("the contents decode", () => {
  it("decodes base64 into UTF-8 text, keeping non-ASCII intact", () => {
    const text = "export const 标题 = \"卡片\";\n";
    const raw = { encoding: "base64", content: Buffer.from(text, "utf8").toString("base64"), size: Buffer.byteLength(text) };
    expect(contentsText(raw)).toEqual({ text, size: Buffer.byteLength(text) });
  });

  it("answers no text for bytes that are not UTF-8, but keeps the size", () => {
    const decoded = contentsText(logoContents);
    expect(decoded?.text).toBeUndefined();
    expect(decoded?.size).toBe(10);
  });

  it("answers no text when the encoding is not base64", () => {
    expect(contentsText({ encoding: "utf-8", content: "plain", size: 5 })?.text).toBeUndefined();
    expect(contentsText({ message: "no" })).toBeUndefined();
  });
});

describe("the single file diff read", () => {
  it("assembles the whole file for a modified path: hunks plus the new side, read at head", async () => {
    const { fetchImpl, calls } = fixtureFetch();
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.diff.kind).toBe("text");
    if (result.diff.kind !== "text") return;
    expect(result.diff.truncated).toBe(false);
    expect(result.diff.hunks).toHaveLength(2);
    expect(result.diff.full).toHaveLength(11);
    expect(result.diff.full?.[3]).toBe("  trend: \"up\" | \"down\";");
    const contentsCall = calls[2];
    expect(contentsCall?.url).toContain("/contents/src/dashboard/StatCard.ts");
    expect(contentsCall?.url).toContain(`ref=${HEAD_SHA}`);
    expect(JSON.stringify(result)).not.toContain(TOKEN);
  });

  it("reads a deleted file at the base sha and shows the old side whole", async () => {
    const { fetchImpl, calls } = fixtureFetch();
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "src/dashboard/Legacy.ts", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.diff).toEqual({
      kind: "deleted",
      path: "src/dashboard/Legacy.ts",
      lines: ["export const legacy = true;", "export default legacy;"],
    });
    expect(calls[2]?.url).toContain(`ref=${BASE_SHA}`);
  });

  it("shows an added file as the new side whole", async () => {
    const { fetchImpl } = fixtureFetch();
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "src/dashboard/NewPanel.ts", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.diff).toEqual({
      kind: "added",
      path: "src/dashboard/NewPanel.ts",
      lines: ["export const panel = 1;", "export const panelTitle = \"new\";", "export default panel;"],
    });
  });

  it("reports a binary file by size instead of drawing bytes as text", async () => {
    const { fetchImpl } = fixtureFetch();
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "assets/logo.png", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.diff).toEqual({ kind: "binary", path: "assets/logo.png", bytes: 10 });
  });

  it("answers bad-request for a path this pull does not change", async () => {
    const { fetchImpl } = fixtureFetch();
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "src/unchanged.ts", TOKEN);

    expect(result).toEqual({ ok: false, error: "bad-request" });
  });

  it("degrades a truncated patch to hunks and spends no contents request on it", async () => {
    const truncatedCompare = {
      ...compareFixture,
      files: compareFixture.files.map(file =>
        file.filename === "src/dashboard/StatCard.ts" ? { ...file, truncated: true } : file,
      ),
    };
    const { fetchImpl, calls } = fixtureFetch({ compare: truncatedCompare });
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.diff.kind).toBe("text");
    if (result.diff.kind !== "text") return;
    expect(result.diff.truncated).toBe(true);
    expect(result.diff.full).toBeUndefined();
    expect(result.diff.hunks.length).toBeGreaterThan(0);
    // pull + compare only: a truncated patch has no whole file to read.
    expect(calls).toHaveLength(2);
  });

  it("falls back to hunks when the whole-file read fails, instead of failing the diff", async () => {
    const { fetchImpl } = fixtureFetch({ contentsStatus: 500 });
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.diff.kind).toBe("text");
    if (result.diff.kind !== "text") return;
    expect(result.diff.full).toBeUndefined();
    expect(result.diff.hunks).toHaveLength(2);
  });

  it("passes a contents failure through for a deleted file, which has no hunk fallback", async () => {
    const { fetchImpl } = fixtureFetch({ contentsStatus: 500 });
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "src/dashboard/Legacy.ts", TOKEN);

    expect(result).toEqual({ ok: false, error: "upstream" });
  });

  it("refuses a one-sided file over the reading budget as too-large", async () => {
    const bigText = `${"line\n".repeat(5001)}`;
    const bigContents = {
      ...legacyContents,
      content: Buffer.from(bigText, "utf8").toString("base64"),
      size: Buffer.byteLength(bigText),
    };
    const { fetchImpl } = fixtureFetch({ contents: { "src/dashboard/Legacy.ts": bigContents } });
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "src/dashboard/Legacy.ts", TOKEN);

    expect(result).toEqual({ ok: false, error: "too-large" });
  });

  it("assembles a renamed path from its patch and the new side at head", async () => {
    const { fetchImpl } = fixtureFetch();
    const client = createGiteeClient({ fetchImpl });

    const result = await client.fileDiff("acme", "widget", 51, "src/dashboard/Renamed.ts", TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.diff.kind).toBe("text");
    if (result.diff.kind !== "text") return;
    expect(result.diff.full).toEqual([
      "export const name = \"old\";",
      "export const title = \"Renamed\";",
      "export default name;",
    ]);
  });
});
describe("the comments read", () => {
  it("projects line comments with their new-side anchor and reply link", async () => {
    const client = createGiteeClient({ fetchImpl: answering(() => json(commentsFixture)) });

    const result = await client.listComments("acme", "widget", 51, TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.comments).toHaveLength(7);
    expect(result.comments[0]).toEqual({
      id: 901,
      path: "src/dashboard/StatCard.ts",
      newLine: 4,
      body: "trend 的取值建议收窄成字面量联合，formatTrend 就不用兜底了。",
      authorLogin: "reviewer-a",
      authorName: "Reviewer A",
      createdAt: "2026-11-16T10:20:00+08:00",
      inReplyToId: null,
    });
    expect(result.comments[1]?.inReplyToId).toBe(901);
    // A PR-level general comment keeps a null anchor, not a line zero.
    expect(result.comments[5]).toMatchObject({ id: 906, path: null, newLine: null, inReplyToId: null });
    expect(result.comments[6]?.inReplyToId).toBe(906);
  });

  it("asks the comments endpoint with GET and the token in the query", async () => {
    const calls: Call[] = [];
    const client = createGiteeClient({ fetchImpl: answering(() => json(commentsFixture), calls) });

    await client.listComments("acme", "widget", 51, TOKEN);

    expect(calls).toHaveLength(1);
    expect(calls[0]?.method).toBe("GET");
    expect(calls[0]?.url.startsWith(`${GITEE_API_BASE}/repos/acme/widget/pulls/51/comments?`)).toBe(true);
    expect(calls[0]?.url).toContain(`access_token=${TOKEN}`);
  });

  it("drops entries without a usable id rather than inventing one", async () => {
    const client = createGiteeClient({
      fetchImpl: answering(() => json([{ body: "no id" }, { id: "901", body: "string id" }, { id: 908, body: "kept" }])),
    });

    const result = await client.listComments("acme", "widget", 51, TOKEN);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.comments.map(comment => comment.id)).toEqual([908]);
  });

  it("answers a non-array body as an upstream failure", async () => {
    const client = createGiteeClient({ fetchImpl: answering(() => json({ message: "unexpected" })) });

    expect(await client.listComments("acme", "widget", 51, TOKEN)).toEqual({ ok: false, error: "upstream" });
  });

  it("maps 401 to unauthorized and never echoes the token", async () => {
    const client = createGiteeClient({
      fetchImpl: answering(() => json({ message: `bad token ${TOKEN}` }, 401)),
    });

    const result = await client.listComments("acme", "widget", 51, TOKEN);

    expect(result).toEqual({ ok: false, error: "unauthorized" });
    expect(JSON.stringify(result)).not.toContain(TOKEN);
  });

  it("refuses segments before spending a request", async () => {
    const calls: Call[] = [];
    const client = createGiteeClient({ fetchImpl: answering(() => json(commentsFixture), calls) });

    expect(await client.listComments("../etc", "widget", 51, TOKEN)).toEqual({ ok: false, error: "bad-request" });
    expect(await client.listComments("acme", "widget", 0, TOKEN)).toEqual({ ok: false, error: "bad-request" });
    expect(calls).toHaveLength(0);
  });
});

describe("the comment projection", () => {
  it("reads a missing anchor as a general comment, not a line zero", () => {
    expect(projectComment({ id: 1, body: "x", path: null, new_line: null })).toMatchObject({ path: null, newLine: null });
    expect(projectComment({ id: 1, body: "x" })).toMatchObject({ path: null, newLine: null });
    expect(projectComment({ id: 1, body: "x", path: "", new_line: 4 })).toMatchObject({ path: null });
  });

  it("refuses an entry without a positive integer id", () => {
    expect(projectComment({ body: "x" })).toBeUndefined();
    expect(projectComment({ id: 0, body: "x" })).toBeUndefined();
    expect(projectComment({ id: -1, body: "x" })).toBeUndefined();
    expect(projectComment({ id: "901", body: "x" })).toBeUndefined();
    expect(projectComment(null)).toBeUndefined();
  });

  it("reads a non-positive new_line as no anchor", () => {
    expect(projectComment({ id: 1, path: "a.ts", new_line: 0 })?.newLine).toBeNull();
    expect(projectComment({ id: 1, path: "a.ts", new_line: -3 })?.newLine).toBeNull();
    expect(projectComment({ id: 1, path: "a.ts", new_line: "4" })?.newLine).toBeNull();
  });

  it("reads a missing or malformed reply link as no link", () => {
    expect(projectComment({ id: 1, in_reply_to_id: null })?.inReplyToId).toBeNull();
    expect(projectComment({ id: 1, in_reply_to_id: "901" })?.inReplyToId).toBeNull();
    expect(projectComment({ id: 1, in_reply_to_id: 0 })?.inReplyToId).toBeNull();
    expect(projectComment({ id: 1, in_reply_to_id: 901 })?.inReplyToId).toBe(901);
  });

  it("defaults an absent author and body to empty strings, never undefined", () => {
    expect(projectComment({ id: 1 })).toMatchObject({ body: "", authorLogin: "", authorName: "", createdAt: "" });
  });
});
