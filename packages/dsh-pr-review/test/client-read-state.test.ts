/**
 * The read-state contract: what counts as unread, and where the watermarks
 * survive a page reload.
 *
 * The product decisions guarded here: an open pull nobody has opened is
 * unread; activity newer than the last read (a push, a comment bump) makes it
 * unread again; selecting a pull writes its current watermark and clears it;
 * closed and merged pulls never count; a corrupt or hostile storage document
 * degrades to "nothing read" instead of crashing the tab.
 */
import { describe, expect, it } from "vitest";

import {
  READ_STATE_KEY,
  countUnreadPulls,
  createReadStateStore,
  isPullUnread,
  type ReadMark,
} from "../src/client/read-state.ts";
import { projectPull } from "../src/host/gitee.ts";
import type { PullSummary } from "../src/shared.ts";
import pullsRaw from "./fixtures/gitee-pulls.raw.json" with { type: "json" };

/** One open pull with the fields the judgment reads. */
function makePull(overrides: Partial<PullSummary> & { number: number }): PullSummary {
  return {
    title: `pull ${String(overrides.number)}`,
    authorLogin: "someone",
    authorName: "",
    state: "open",
    draft: false,
    mergeable: true,
    head: { ref: "topic", sha: "a".repeat(40), label: "someone:topic" },
    base: { ref: "main", sha: "b".repeat(40), label: "acme:main" },
    createdAt: "2026-11-01T00:00:00+08:00",
    updatedAt: "2026-11-10T08:00:00+08:00",
    assignees: [],
    ...overrides,
  };
}

/** The fixture queue: three open pulls, freshest activity first. */
const PULL_51 = makePull({ number: 51, updatedAt: "2026-11-16T10:00:00+08:00", head: { ref: "t", sha: "c".repeat(40), label: "a:t" } });
const PULL_42 = makePull({ number: 42, updatedAt: "2026-11-17T09:30:00+08:00" });
const PULL_37 = makePull({ number: 37, updatedAt: "2026-11-10T08:00:00+08:00", head: { ref: "t", sha: "d".repeat(40), label: "a:t" } });
const QUEUE = [PULL_51, PULL_42, PULL_37];

/** A storage double: a Map behind the Storage face, optionally hostile. */
function memoryStorage(options: { throwOnWrite?: boolean; seed?: string } = {}) {
  const map = new Map<string, string>();
  if (options.seed !== undefined) map.set(READ_STATE_KEY, options.seed);
  const storage: Storage = {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (key: string) => map.get(key) ?? null,
    key: (index: number) => [...map.keys()][index] ?? null,
    removeItem: (key: string) => {
      map.delete(key);
    },
    setItem: (key: string, value: string) => {
      if (options.throwOnWrite === true) throw new Error("quota");
      map.set(key, value);
    },
  };
  return { storage, map };
}

describe("the unread judgment", () => {
  it("counts an open pull nobody has read", () => {
    expect(isPullUnread(PULL_51, undefined)).toBe(true);
  });

  it("counts a pull whose activity is newer than the last read", () => {
    const mark: ReadMark = { at: "2026-11-15T00:00:00+08:00", sha: PULL_51.head.sha };
    expect(isPullUnread(PULL_51, mark)).toBe(true);
  });

  it("reads a pull whose watermark matches, across offset spellings of one instant", () => {
    // Gitee sends +08:00; a mark written from another spelling of the same
    // moment must not make the pull unread again.
    const mark: ReadMark = { at: "2026-11-16T02:00:00Z", sha: PULL_51.head.sha };
    expect(isPullUnread(PULL_51, mark)).toBe(false);
  });

  it("counts a pull whose head moved even when the update clock did not", () => {
    const mark: ReadMark = { at: PULL_51.updatedAt, sha: "e".repeat(40) };
    expect(isPullUnread(PULL_51, mark)).toBe(true);
  });

  it("counts a pull whose comment watermark was passed", () => {
    const mark: ReadMark = { at: PULL_51.updatedAt, sha: PULL_51.head.sha, comments: 10 };
    expect(isPullUnread(PULL_51, mark, 11)).toBe(true);
    expect(isPullUnread(PULL_51, mark, 10)).toBe(false);
    // No watermark recorded: a comment count alone cannot establish newness.
    const bare: ReadMark = { at: PULL_51.updatedAt, sha: PULL_51.head.sha };
    expect(isPullUnread(PULL_51, bare, 99)).toBe(false);
  });

  it("never counts closed or merged pulls", () => {
    const closed = makePull({ number: 60, state: "closed" });
    const merged = makePull({ number: 61, state: "merged" });
    expect(countUnreadPulls([closed, merged, PULL_37], {})).toBe(1);
  });

  it("counts the fixture queue minus the one pull already read", () => {
    const marks = { "37": { at: PULL_37.updatedAt, sha: PULL_37.head.sha } };
    expect(countUnreadPulls(QUEUE, marks)).toBe(2);
  });

  it("judges the committed fixture through the host's own projection", () => {
    // The same raw list the preview and the fixture runtime serve, projected
    // by the shipped host code: a watermark older than every pull's activity
    // leaves the whole open queue unread; reading one pull clears exactly it.
    const pulls: PullSummary[] = [];
    for (const raw of pullsRaw) {
      const pull = projectPull(raw);
      if (pull !== undefined) pulls.push(pull);
    }
    expect(pulls.length).toBeGreaterThan(0);
    const stale: Record<string, ReadMark> = {};
    for (const pull of pulls) stale[String(pull.number)] = { at: "2026-11-01T00:00:00+08:00", sha: pull.head.sha };
    expect(countUnreadPulls(pulls, stale)).toBe(pulls.length);

    const newest = pulls.reduce((a, b) => (Date.parse(a.updatedAt) >= Date.parse(b.updatedAt) ? a : b));
    stale[String(newest.number)] = { at: newest.updatedAt, sha: newest.head.sha };
    expect(countUnreadPulls(pulls, stale)).toBe(pulls.length - 1);
  });
});

describe("the read-state store", () => {
  it("writes the current watermark on markRead and clears the pull's unread", () => {
    const { storage } = memoryStorage();
    const store = createReadStateStore(storage);
    store.rememberPulls("acme/widget", QUEUE);
    expect(store.unreadCount()).toBe(3);

    store.markRead("acme/widget", PULL_42);
    store.markRead("acme/widget", PULL_51);
    expect(store.unreadCount()).toBe(1);
    store.markRead("acme/widget", PULL_37);
    expect(store.unreadCount()).toBe(0);

    const marks = store.marksFor("acme/widget");
    expect(marks["42"]).toEqual({ at: PULL_42.updatedAt, sha: PULL_42.head.sha });
  });

  it("survives a reload: a second store on the same storage reads the marks back", () => {
    const { storage, map } = memoryStorage();
    const first = createReadStateStore(storage);
    first.rememberPulls("acme/widget", QUEUE);
    first.markRead("acme/widget", PULL_37);
    expect(map.has(READ_STATE_KEY)).toBe(true);

    const second = createReadStateStore(storage);
    expect(second.lastRepo()).toBe("acme/widget");
    second.rememberPulls("acme/widget", QUEUE);
    expect(second.unreadCount()).toBe(2);
  });

  it("keeps the comment watermark when a later markRead has no comment count", () => {
    const { storage } = memoryStorage();
    const store = createReadStateStore(storage);
    store.markRead("acme/widget", PULL_51, 12);
    store.markRead("acme/widget", PULL_51);
    expect(store.marksFor("acme/widget")["51"]?.comments).toBe(12);
  });

  it("follows the most recently loaded repository", () => {
    const { storage } = memoryStorage();
    const store = createReadStateStore(storage);
    store.rememberPulls("acme/widget", QUEUE);
    store.markRead("acme/widget", PULL_37);
    store.rememberPulls("acme/other", [PULL_51]);
    expect(store.lastRepo()).toBe("acme/other");
    // The badge reads the last repo's queue, not the previous one's.
    expect(store.unreadCount()).toBe(1);
  });

  it("degrades a corrupt document to nothing read instead of throwing", () => {
    const { storage } = memoryStorage({ seed: "{not json" });
    const store = createReadStateStore(storage);
    expect(store.lastRepo()).toBeUndefined();
    store.rememberPulls("acme/widget", QUEUE);
    expect(store.unreadCount()).toBe(3);
  });

  it("drops hostile mark shapes field by field", () => {
    const hostile = JSON.stringify({
      version: 1,
      lastRepo: "acme/widget",
      repos: {
        "acme/widget": {
          "51": { at: "2026-11-16T10:00:00+08:00", sha: PULL_51.head.sha },
          "42": { at: 42, sha: "x" },
          "37": "not a mark",
          "60": { at: "2026-11-10T08:00:00+08:00", sha: PULL_37.head.sha, comments: "many" },
        },
        "evil/repo": "not an object",
      },
    });
    const { storage } = memoryStorage({ seed: hostile });
    const store = createReadStateStore(storage);
    const marks = store.marksFor("acme/widget");
    expect(marks["51"]).toBeDefined();
    expect(marks["42"]).toBeUndefined();
    expect(marks["37"]).toBeUndefined();
    // A non-numeric comment watermark is dropped, the rest of the mark kept.
    expect(marks["60"]).toEqual({ at: "2026-11-10T08:00:00+08:00", sha: PULL_37.head.sha });
  });

  it("keeps working when the storage refuses writes (private mode)", () => {
    const { storage } = memoryStorage({ throwOnWrite: true });
    const store = createReadStateStore(storage);
    expect(() => {
      store.rememberPulls("acme/widget", QUEUE);
      store.markRead("acme/widget", PULL_42);
    }).not.toThrow();
    expect(store.unreadCount()).toBe(2);
  });

  it("caps the remembered repositories so the document cannot grow without bound", () => {
    const { storage, map } = memoryStorage();
    const store = createReadStateStore(storage);
    for (let index = 0; index < 45; index += 1) {
      store.markRead(`owner/repo-${String(index)}`, PULL_37);
    }
    const raw = map.get(READ_STATE_KEY);
    expect(raw).toBeDefined();
    const doc = JSON.parse(raw ?? "{}") as { repos: Record<string, unknown> };
    expect(Object.keys(doc.repos).length).toBeLessThanOrEqual(40);
    // The newest repository is always kept.
    expect(doc.repos["owner/repo-44"]).toBeDefined();
  });
});
