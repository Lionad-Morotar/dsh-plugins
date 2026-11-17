/**
 * The per-PR read cache: the call-count contract D9 asks for.
 *
 * A review opens one pull and then walks its files; the spine (pull detail +
 * three-dot compare) is the same for every file, so it is read once and reused.
 * These cases drive `createGiteeClient` with a counting fetch and assert the
 * upstream call counts a reader's session actually spends: N files cost one
 * pull, one compare, N lazy contents and one comments read, not 3N+.
 *
 * The cache is pinned to the pull's head sha and updated_at so a push under the
 * reader does not silently shift the diff; a file-list read validates that pin
 * against one fresh pull read and re-reads on drift, and the refresh flag busts
 * outright. The key is isolated per credential generation (a short fingerprint
 * of the token, never its plaintext), so rotating the token cannot serve one
 * credential's data to another. A failed read is never cached.
 */
import { describe, expect, it } from "vitest";

import { createGiteeClient, credentialGeneration } from "../src/host/gitee.ts";
import { GITEE_API_BASE } from "../src/shared.ts";
import type { FileDiffResult } from "../src/shared.ts";
import commentsFixture from "./fixtures/gitee-comments.raw.json" with { type: "json" };
import pullFixture from "./fixtures/gitee-pull.raw.json" with { type: "json" };
import compareFixture from "./fixtures/gitee-compare.raw.json" with { type: "json" };
import statCardContents from "./fixtures/gitee-contents-statcard.raw.json" with { type: "json" };
import newPanelContents from "./fixtures/gitee-contents-newpanel.raw.json" with { type: "json" };
import legacyContents from "./fixtures/gitee-contents-legacy.raw.json" with { type: "json" };
import renamedContents from "./fixtures/gitee-contents-renamed.raw.json" with { type: "json" };
import logoContents from "./fixtures/gitee-contents-logo.raw.json" with { type: "json" };

const TOKEN = "pat-placeholder-secret";
const HEAD_SHA = "c50a3b77d94e2f1a8b6c5d4e3f2a1b0c9d8e7f6a";
const BASE_SHA = "89eb5416a1b2c3d4e5f60718293a4b5c6d7e8f90";

const CONTENTS_BY_PATH: Readonly<Record<string, unknown>> = {
  "src/dashboard/StatCard.ts": statCardContents,
  "src/dashboard/NewPanel.ts": newPanelContents,
  "src/dashboard/Legacy.ts": legacyContents,
  "src/dashboard/Renamed.ts": renamedContents,
  "assets/logo.png": logoContents,
};

/** The mutable platform state the counting fetch answers from. */
interface PlatformState {
  headSha: string;
  baseSha: string;
  /** When set, the pull detail read answers this updated_at instead of the fixture's. */
  updatedAt?: string;
  /** When set, the pull detail read answers this status instead of the fixture. */
  pullStatus?: number;
}

/** A fetch that routes by path, counts each endpoint, and records full urls. */
function countingFetch(state: PlatformState) {
  const urls: string[] = [];
  const fetchImpl = (async (input: RequestInfo | URL) => {
    const url = new URL(String(input));
    urls.push(String(input));
    const json = (body: unknown, status = 200): Response =>
      new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
    const path = url.pathname;
    if (/\/pulls\/\d+$/u.test(path)) {
      if (state.pullStatus !== undefined) return json({ message: "gone" }, state.pullStatus);
      return json({
        ...pullFixture,
        head: { ...pullFixture.head, sha: state.headSha },
        base: { ...pullFixture.base, sha: state.baseSha },
        ...(state.updatedAt !== undefined ? { updated_at: state.updatedAt } : {}),
      });
    }
    if (/\/compare\//u.test(path)) return json(compareFixture);
    if (/\/contents\//u.test(path)) {
      const relative = decodeURIComponent(path.split("/contents/")[1] ?? "");
      const fixture = CONTENTS_BY_PATH[relative];
      if (fixture !== undefined) return json(fixture);
    }
    if (/\/comments$/u.test(path)) return json(commentsFixture);
    return json({ message: "not found" }, 404);
  }) as typeof fetch;
  const count = (pattern: RegExp): number => urls.filter(url => pattern.test(new URL(url).pathname)).length;
  return { fetchImpl, urls, count };
}

const PULL_READ = /\/pulls\/\d+$/u;
const COMPARE_READ = /\/compare\//u;
const CONTENTS_READ = /\/contents\//u;
const COMMENTS_READ = /\/comments$/u;

describe("the per-PR spine cache", () => {
  it("reads the spine once and reuses it across every file the review opens", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    const files = await client.listFiles("acme", "widget", 51, TOKEN);
    expect(files.ok).toBe(true);
    const statcard = await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN);
    const newpanel = await client.fileDiff("acme", "widget", 51, "src/dashboard/NewPanel.ts", TOKEN);
    const renamed = await client.fileDiff("acme", "widget", 51, "src/dashboard/Renamed.ts", TOKEN);

    expect(statcard.ok && newpanel.ok && renamed.ok).toBe(true);
    // One pull + one compare for the whole session; one contents per opened file.
    expect(platform.count(PULL_READ)).toBe(1);
    expect(platform.count(COMPARE_READ)).toBe(1);
    expect(platform.count(CONTENTS_READ)).toBe(3);
  });

  it("spends 1 pull + 1 compare + N contents + 1 comments for an N-file review", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    await client.listFiles("acme", "widget", 51, TOKEN);
    // Four text files each lazy-read their contents; the binary reads its size.
    for (const path of ["src/dashboard/StatCard.ts", "src/dashboard/NewPanel.ts", "src/dashboard/Legacy.ts", "src/dashboard/Renamed.ts", "assets/logo.png"]) {
      const result = await client.fileDiff("acme", "widget", 51, path, TOKEN);
      expect(result.ok).toBe(true);
    }
    await client.listComments("acme", "widget", 51, TOKEN);

    expect(platform.count(PULL_READ)).toBe(1);
    expect(platform.count(COMPARE_READ)).toBe(1);
    expect(platform.count(CONTENTS_READ)).toBe(5);
    expect(platform.count(COMMENTS_READ)).toBe(1);
    // Five files, eight upstream reads — not the 3N+ the uncached read spent.
    expect(platform.urls).toHaveLength(8);
  });

  it("does not change the diff a file renders", async () => {
    // A fresh client reads StatCard as the first file; a shared client reads it
    // after another file. The cache must not alter the assembled diff.
    const baselinePlatform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const baselineClient = createGiteeClient({ fetchImpl: baselinePlatform.fetchImpl });
    const baseline = await baselineClient.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN);

    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });
    await client.fileDiff("acme", "widget", 51, "src/dashboard/NewPanel.ts", TOKEN);
    const cached = await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN);

    expect(cached).toEqual(baseline);
    expect(cached.ok).toBe(true);
  });

  it("dedupes concurrent reads of the same spine", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    const [a, b] = await Promise.all([
      client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN),
      client.fileDiff("acme", "widget", 51, "src/dashboard/NewPanel.ts", TOKEN),
    ]);

    expect(a.ok && b.ok).toBe(true);
    expect(platform.count(PULL_READ)).toBe(1);
    expect(platform.count(COMPARE_READ)).toBe(1);
  });
});

describe("cache invalidation", () => {
  it("re-reads the spine when the refresh flag is set", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    await client.listFiles("acme", "widget", 51, TOKEN);
    await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN);
    expect(platform.count(PULL_READ)).toBe(1);

    await client.listFiles("acme", "widget", 51, TOKEN, undefined, true);
    expect(platform.count(PULL_READ)).toBe(2);
    expect(platform.count(COMPARE_READ)).toBe(2);

    // The refreshed spine is cached again: the next file spends no spine read.
    await client.fileDiff("acme", "widget", 51, "src/dashboard/NewPanel.ts", TOKEN);
    expect(platform.count(PULL_READ)).toBe(2);
    expect(platform.count(COMPARE_READ)).toBe(2);
  });

  it("pins the head sha until a refresh, then follows the platform's new head", async () => {
    const state: PlatformState = { headSha: HEAD_SHA, baseSha: BASE_SHA };
    const platform = countingFetch(state);
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    await client.listFiles("acme", "widget", 51, TOKEN);
    // The platform receives a push; the cached review must not drift with it.
    const newHead = "d".repeat(40);
    state.headSha = newHead;
    const pinned = await client.fileDiff("acme", "widget", 51, "src/dashboard/NewPanel.ts", TOKEN);
    expect(pinned.ok).toBe(true);
    expect(platform.count(PULL_READ)).toBe(1);
    const contentsUrl = platform.urls.filter(url => CONTENTS_READ.test(new URL(url).pathname)).at(-1) ?? "";
    expect(contentsUrl).toContain(`ref=${HEAD_SHA}`);

    // Refresh re-reads the pull, sees the new head, and re-pins the compare to it.
    await client.listFiles("acme", "widget", 51, TOKEN, undefined, true);
    expect(platform.count(PULL_READ)).toBe(2);
    const compareUrl = platform.urls.filter(url => COMPARE_READ.test(new URL(url).pathname)).at(-1) ?? "";
    expect(compareUrl).toContain(`${BASE_SHA}...${newHead}`);
    const after = await client.fileDiff("acme", "widget", 51, "src/dashboard/NewPanel.ts", TOKEN);
    expect(after.ok).toBe(true);
    const refreshedContents = platform.urls.filter(url => CONTENTS_READ.test(new URL(url).pathname)).at(-1) ?? "";
    expect(refreshedContents).toContain(`ref=${newHead}`);
  });

  it("keeps a separate spine per pull", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    await client.listFiles("acme", "widget", 51, TOKEN);
    await client.listFiles("acme", "widget", 42, TOKEN);
    expect(platform.count(PULL_READ)).toBe(2);
    expect(platform.count(COMPARE_READ)).toBe(2);

    // Returning to the first pull reuses its spine; no new read.
    await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN);
    await client.fileDiff("acme", "widget", 42, "src/dashboard/StatCard.ts", TOKEN);
    expect(platform.count(PULL_READ)).toBe(2);
    expect(platform.count(COMPARE_READ)).toBe(2);
  });

  it("evicts the least recently used pull beyond the cache bound", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl, cacheMaxPrs: 2 });

    await client.listFiles("acme", "widget", 1, TOKEN);
    await client.listFiles("acme", "widget", 2, TOKEN);
    await client.listFiles("acme", "widget", 3, TOKEN); // evicts pull 1
    expect(platform.count(PULL_READ)).toBe(3);

    // Pull 2 is still cached; pull 1 was evicted and must be read again.
    await client.fileDiff("acme", "widget", 2, "src/dashboard/StatCard.ts", TOKEN);
    expect(platform.count(PULL_READ)).toBe(3);
    await client.fileDiff("acme", "widget", 1, "src/dashboard/StatCard.ts", TOKEN);
    expect(platform.count(PULL_READ)).toBe(4);
  });

  it("does not cache a failed spine read", async () => {
    const state: PlatformState = { headSha: HEAD_SHA, baseSha: BASE_SHA, pullStatus: 404 };
    const platform = countingFetch(state);
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    const first = await client.listFiles("acme", "widget", 51, TOKEN);
    expect(first).toEqual({ ok: false, error: "not-found" });

    // The platform recovers; the next read must not be served the cached failure.
    state.pullStatus = undefined;
    const second = await client.listFiles("acme", "widget", 51, TOKEN);
    expect(second.ok).toBe(true);
    expect(platform.count(PULL_READ)).toBe(2);
  });
});

describe("cache hygiene", () => {
  it("isolates the spine per credential generation: a rotated token re-reads upstream", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    // Token A reads the pull; token B (e.g. one that cannot see A's private data)
    // must not be served A's cached spine, it re-reads with its own credential.
    await client.listFiles("acme", "widget", 51, "token-one");
    await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", "token-two");

    expect(platform.count(PULL_READ)).toBe(2);
    expect(platform.count(COMPARE_READ)).toBe(2);
    // The two spine reads rode their own tokens, in order.
    const pullUrls = platform.urls.filter(url => PULL_READ.test(new URL(url).pathname));
    expect(pullUrls[0]).toContain("access_token=token-one");
    expect(pullUrls[1]).toContain("access_token=token-two");

    // Switching back to A reuses A's own spine: isolation caches per generation
    // rather than busting on every read.
    await client.fileDiff("acme", "widget", 51, "src/dashboard/NewPanel.ts", "token-one");
    expect(platform.count(PULL_READ)).toBe(2);
    expect(platform.count(COMPARE_READ)).toBe(2);
  });

  it("invalidates the spine when the head sha drifts, on the next file-list read", async () => {
    const state: PlatformState = { headSha: HEAD_SHA, baseSha: BASE_SHA };
    const platform = countingFetch(state);
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    const before = await client.listFiles("acme", "widget", 51, TOKEN);
    expect(before.ok).toBe(true);
    expect(platform.count(PULL_READ)).toBe(1);
    expect(platform.count(COMPARE_READ)).toBe(1);

    // The author pushes: the head moves but the reader did not press refresh.
    const drifted = "d61b4c88e05f3a2b9c7d6e5f4a3b2c1d0e9f8a7b";
    state.headSha = drifted;
    const after = await client.listFiles("acme", "widget", 51, TOKEN);

    expect(after.ok).toBe(true);
    // The stale spine is invalidated and re-read against the new head.
    expect(platform.count(PULL_READ)).toBe(2);
    expect(platform.count(COMPARE_READ)).toBe(2);
    const compareUrls = platform.urls.filter(url => COMPARE_READ.test(new URL(url).pathname));
    expect(compareUrls[1]).toContain(`...${drifted}?`);
  });

  it("invalidates the spine when updated_at drifts even with an unchanged head", async () => {
    const state: PlatformState = { headSha: HEAD_SHA, baseSha: BASE_SHA };
    const platform = countingFetch(state);
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    await client.listFiles("acme", "widget", 51, TOKEN);
    expect(platform.count(PULL_READ)).toBe(1);

    // A new comment moves updated_at without moving the head; the pin still busts.
    state.updatedAt = "2026-11-17T09:00:00+08:00";
    await client.listFiles("acme", "widget", 51, TOKEN);

    expect(platform.count(PULL_READ)).toBe(2);
    expect(platform.count(COMPARE_READ)).toBe(2);
  });

  it("keeps the credential fingerprint short, stable and free of the plaintext", () => {
    const a = credentialGeneration("token-one");
    const b = credentialGeneration("token-two");
    expect(a).not.toBe(b);
    expect(a).not.toContain("token-one");
    expect(b).not.toContain("token-two");
    expect(credentialGeneration("token-one")).toBe(a);
    expect(a).toMatch(/^[0-9a-f]{8}$/u);
  });

  it("never lets either credential's token reach a cached result", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    const a = await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", "token-one");
    const b = await client.fileDiff("acme", "widget", 51, "src/dashboard/NewPanel.ts", "token-two");
    expect(JSON.stringify(a)).not.toContain("token-one");
    expect(JSON.stringify(b)).not.toContain("token-two");
    expect(JSON.stringify(a)).not.toContain("token-two");
    expect(JSON.stringify(b)).not.toContain("token-one");
  });

  it("never lets the token reach a cached result", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    await client.listFiles("acme", "widget", 51, TOKEN);
    const diff: FileDiffResult = await client.fileDiff("acme", "widget", 51, "src/dashboard/StatCard.ts", TOKEN);
    expect(JSON.stringify(diff)).not.toContain(TOKEN);
    expect(diff.ok).toBe(true);
    if (diff.ok && diff.diff.kind === "text") {
      expect(diff.diff.hunks.length).toBeGreaterThan(0);
    }
  });

  it("still pins the compare to the pull's own shas on the first read", async () => {
    const platform = countingFetch({ headSha: HEAD_SHA, baseSha: BASE_SHA });
    const client = createGiteeClient({ fetchImpl: platform.fetchImpl });

    await client.listFiles("acme", "widget", 51, TOKEN);

    expect(platform.urls[0]).toBe(`${GITEE_API_BASE}/repos/acme/widget/pulls/51?access_token=${TOKEN}`);
    expect(platform.urls[1]).toBe(`${GITEE_API_BASE}/repos/acme/widget/compare/${BASE_SHA}...${HEAD_SHA}?access_token=${TOKEN}`);
  });
});
