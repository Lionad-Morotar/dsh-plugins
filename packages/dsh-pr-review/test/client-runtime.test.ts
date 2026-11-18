/**
 * The HTTP runtime's wire behaviour: which URLs it builds, and what it does
 * with each kind of answer.
 *
 * The fetch is injected, so the contract is testable without a server: a
 * domain failure (200 + ok:false) must pass through untouched for the view to
 * map to its own copy, while a transport failure must throw rather than look
 * like an empty list.
 */
import { describe, expect, it } from "vitest";

import { createHttpRuntime } from "../src/client/runtime.ts";
import { ROUTE_PREFIX } from "../src/shared.ts";
import type { PullListResult } from "../src/shared.ts";

const LIST: PullListResult = { ok: true, pulls: [], truncated: false };

/** A fetch that records urls and answers with the given body. */
function answering(body: unknown, status = 200) {
  const urls: string[] = [];
  const fetchImpl = (async (input: RequestInfo | URL) => {
    urls.push(String(input));
    return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  return { fetchImpl, urls };
}

describe("the urls", () => {
  it("asks for the credential status under the package prefix, same-origin relative", async () => {
    const { fetchImpl, urls } = answering({ configured: true, writable: true });
    const runtime = createHttpRuntime(fetchImpl);

    const status = await runtime.loadCredential();

    expect(status).toEqual({ configured: true, writable: true });
    expect(urls).toEqual([`${ROUTE_PREFIX}/credential`]);
  });

  it("asks for the open list by default and passes an explicit state through", async () => {
    const { fetchImpl, urls } = answering(LIST);
    const runtime = createHttpRuntime(fetchImpl);

    await runtime.loadPulls("acme", "widget");
    await runtime.loadPulls("acme", "widget", "merged");

    expect(urls[0]).toBe(`${ROUTE_PREFIX}/pulls?owner=acme&repo=widget&state=open`);
    expect(urls[1]).toBe(`${ROUTE_PREFIX}/pulls?owner=acme&repo=widget&state=merged`);
  });

  it("asks for one pull by number", async () => {
    const { fetchImpl, urls } = answering({ ok: true, pull: {} });
    const runtime = createHttpRuntime(fetchImpl);

    await runtime.loadPull("acme", "widget", 51);

    expect(urls[0]).toBe(`${ROUTE_PREFIX}/pull?owner=acme&repo=widget&number=51`);
  });

  it("asks for the pull's file list by number", async () => {
    const { fetchImpl, urls } = answering({ ok: true, files: [], mergeBaseSha: "", truncated: false });
    const runtime = createHttpRuntime(fetchImpl);

    await runtime.loadFiles("acme", "widget", 51);

    expect(urls[0]).toBe(`${ROUTE_PREFIX}/files?owner=acme&repo=widget&number=51`);
  });

  it("asks for one file's diff with the path surviving the query round trip", async () => {
    const { fetchImpl, urls } = answering({ ok: true, diff: { kind: "binary", path: "a.png", bytes: null } });
    const runtime = createHttpRuntime(fetchImpl);

    await runtime.loadDiff("acme", "widget", 51, "src/卡片 1.ts");

    const url = new URL(urls[0] ?? "", "http://dsh.local");
    expect(url.pathname).toBe(`${ROUTE_PREFIX}/diff`);
    expect(url.searchParams.get("owner")).toBe("acme");
    expect(url.searchParams.get("number")).toBe("51");
    // The repository's slashes and a non-ASCII name are data, not URL structure.
    expect(url.searchParams.get("path")).toBe("src/卡片 1.ts");
  });

  it("carries the refresh flag as refresh=1 only when asked", async () => {
    const { fetchImpl, urls } = answering({ ok: true, files: [], mergeBaseSha: "", truncated: false });
    const runtime = createHttpRuntime(fetchImpl);

    await runtime.loadFiles("acme", "widget", 51);
    await runtime.loadFiles("acme", "widget", 51, true);

    expect(urls[0]).toBe(`${ROUTE_PREFIX}/files?owner=acme&repo=widget&number=51`);
    expect(urls[1]).toBe(`${ROUTE_PREFIX}/files?owner=acme&repo=widget&number=51&refresh=1`);
  });

  it("carries refresh on the diff read without disturbing the path", async () => {
    const { fetchImpl, urls } = answering({ ok: true, diff: { kind: "binary", path: "a.png", bytes: null } });
    const runtime = createHttpRuntime(fetchImpl);

    await runtime.loadDiff("acme", "widget", 51, "src/a.ts", true);

    const url = new URL(urls[0] ?? "", "http://dsh.local");
    expect(url.searchParams.get("path")).toBe("src/a.ts");
    expect(url.searchParams.get("refresh")).toBe("1");
  });
});

describe("the answers", () => {
  it("passes a domain failure through untouched", async () => {
    const { fetchImpl } = answering({ ok: false, error: "no-credential" });
    const runtime = createHttpRuntime(fetchImpl);

    const result = await runtime.loadPulls("acme", "widget");

    // Translating here would put the vocabulary in two places; the view owns
    // the copy for each code.
    expect(result).toEqual({ ok: false, error: "no-credential" });
  });

  it("throws on a non-2xx answer instead of inventing an empty list", async () => {
    const { fetchImpl } = answering({ ok: false, error: "unreadable" }, 500);
    const runtime = createHttpRuntime(fetchImpl);

    await expect(runtime.loadPulls("acme", "widget")).rejects.toThrow();
  });

  it("throws on a body that is not JSON", async () => {
    const fetchImpl = (async () => new Response("<html>gateway</html>", { status: 200 })) as typeof fetch;
    const runtime = createHttpRuntime(fetchImpl);

    await expect(runtime.loadCredential()).rejects.toThrow();
  });
});
describe("the repo-default url", () => {
  it("asks for the session's workspace default, same-origin relative", async () => {
    const { fetchImpl, urls } = answering({ ok: true, owner: "acme", repo: "widget" });
    const runtime = createHttpRuntime(fetchImpl);

    const result = await runtime.loadRepoDefault("s1");

    expect(result).toEqual({ ok: true, owner: "acme", repo: "widget" });
    expect(urls).toEqual([`${ROUTE_PREFIX}/repo-default?sessionId=s1`]);
  });

  it("encodes a session id that is not query-safe", async () => {
    const { fetchImpl, urls } = answering({ ok: false, error: "no-session" });
    const runtime = createHttpRuntime(fetchImpl);

    await runtime.loadRepoDefault("s 1&x=2");

    const url = new URL(urls[0] ?? "", "http://dsh.local");
    expect(url.pathname).toBe(`${ROUTE_PREFIX}/repo-default`);
    expect(url.searchParams.get("sessionId")).toBe("s 1&x=2");
  });

  it("passes a domain failure through untouched and throws on a broken answer", async () => {
    const missing = answering({ ok: false, error: "no-remote" });
    expect(await createHttpRuntime(missing.fetchImpl).loadRepoDefault("s1")).toEqual({ ok: false, error: "no-remote" });

    const broken = answering({ ok: false, error: "unreadable" }, 500);
    await expect(createHttpRuntime(broken.fetchImpl).loadRepoDefault("s1")).rejects.toThrow();
  });
});

describe("the comments url", () => {
  it("asks for one pull's comments by number, same-origin relative", async () => {
    const { fetchImpl, urls } = answering({ ok: true, comments: [] });
    const runtime = createHttpRuntime(fetchImpl);

    const result = await runtime.loadComments("acme", "widget", 51);

    expect(result).toEqual({ ok: true, comments: [] });
    expect(urls).toEqual([`${ROUTE_PREFIX}/comments?owner=acme&repo=widget&number=51`]);
  });

  it("passes a comments domain failure through untouched", async () => {
    const { fetchImpl } = answering({ ok: false, error: "rate-limited" });
    const runtime = createHttpRuntime(fetchImpl);

    expect(await runtime.loadComments("acme", "widget", 51)).toEqual({ ok: false, error: "rate-limited" });
  });
});
