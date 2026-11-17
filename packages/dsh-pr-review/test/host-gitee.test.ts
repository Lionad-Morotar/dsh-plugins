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

import { createGiteeClient } from "../src/host/gitee.ts";
import { GITEE_API_BASE } from "../src/shared.ts";
import pullsFixture from "./fixtures/gitee-pulls.raw.json" with { type: "json" };
import pullFixture from "./fixtures/gitee-pull.raw.json" with { type: "json" };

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
    expect(calls[0]?.url).toBe(`${GITEE_API_BASE}/repos/acme/widget/pulls/51?access_token=${TOKEN}`);
    expect(JSON.stringify(result)).not.toContain(TOKEN);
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