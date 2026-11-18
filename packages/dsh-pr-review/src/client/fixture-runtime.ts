/**
 * The fixture runtime: the host seam, answered from committed fixtures.
 *
 * The preview renders the shipped view against this instead of the HTTP
 * runtime, so the page needs no host, no network and no token. It is a mock of
 * the seam, not a second implementation of the read: the list goes through the
 * host's own `projectPull`, and the file list and the diff go through the
 * host's own `createGiteeClient` against a fetch that answers from fixtures —
 * the compare projection, the base64 decode and the whole-file assembly the
 * preview exercises are the shipped ones, byte for byte.
 *
 * The fixtures are synthetic (owner `acme/widget`), shaped per the live API
 * verification; no real repository data and no real token ever enter this file.
 * The synthetic repository gives every pull the same change set: the detail
 * fixture answers any pull number, so whichever row the preview selects reads
 * a complete review instead of a 404.
 */
import pullsRaw from "../../test/fixtures/gitee-pulls.raw.json" with { type: "json" };
import pullRaw from "../../test/fixtures/gitee-pull.raw.json" with { type: "json" };
import commentsRaw from "../../test/fixtures/gitee-comments.raw.json" with { type: "json" };
import compareRaw from "../../test/fixtures/gitee-compare.raw.json" with { type: "json" };
import contentsStatcard from "../../test/fixtures/gitee-contents-statcard.raw.json" with { type: "json" };
import contentsNewpanel from "../../test/fixtures/gitee-contents-newpanel.raw.json" with { type: "json" };
import contentsLegacy from "../../test/fixtures/gitee-contents-legacy.raw.json" with { type: "json" };
import contentsRenamed from "../../test/fixtures/gitee-contents-renamed.raw.json" with { type: "json" };
import contentsLogo from "../../test/fixtures/gitee-contents-logo.raw.json" with { type: "json" };
import { createGiteeClient, projectPull, projectPullDetail } from "../host/gitee.ts";
import type { PrReviewRuntime } from "./runtime.ts";
import type { CredentialStatus, PrReviewErrorCode, PullDetail, PullSummary, RepoDefaultResult } from "../shared.ts";

/**
 * The token the fixture client rides. It never leaves the page: the fetch
 * below answers from memory and ignores the query string entirely.
 */
const FIXTURE_TOKEN = "fixture-token";

/** The contents fixture for each changed path in the compare fixture. */
const CONTENTS_BY_PATH: Readonly<Record<string, unknown>> = {
  "src/dashboard/StatCard.ts": contentsStatcard,
  "src/dashboard/NewPanel.ts": contentsNewpanel,
  "src/dashboard/Legacy.ts": contentsLegacy,
  "src/dashboard/Renamed.ts": contentsRenamed,
  "assets/logo.png": contentsLogo,
};

/**
 * A fetch that answers the Gitee API from the committed fixtures.
 *
 * Only the reads the client actually makes are served; anything else is a 404,
 * which the client projects to `not-found` the same way a real miss would.
 * @param input - the URL the client built, token and all.
 * @returns the fixture answer as a real Response, so the bounded read runs.
 */
function fixtureFetch(input: RequestInfo | URL): Promise<Response> {
  const url = new URL(String(input));
  const json = (body: unknown, status = 200): Response =>
    new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
  const pull = /^\/api\/v5\/repos\/acme\/widget\/pulls\/(\d+)$/u.exec(url.pathname);
  if (pull !== null) return Promise.resolve(json({ ...pullRaw, number: Number(pull[1]) }));
  if (/^\/api\/v5\/repos\/acme\/widget\/pulls\/\d+\/comments$/u.test(url.pathname)) {
    return Promise.resolve(json(commentsRaw));
  }
  if (/^\/api\/v5\/repos\/acme\/widget\/compare\/[^/]+\.\.\.[^/]+$/u.test(url.pathname)) {
    return Promise.resolve(json(compareRaw));
  }
  const contents = /^\/api\/v5\/repos\/acme\/widget\/contents\/(.+)$/u.exec(url.pathname);
  if (contents !== null) {
    const fixture = CONTENTS_BY_PATH[decodeURIComponent(contents[1] ?? "")];
    if (fixture !== undefined) return Promise.resolve(json(fixture));
  }
  return Promise.resolve(json({ message: "fixture: not found" }, 404));
}

/** The host's own client, reading through the fixture fetch. */
const fixtureClient = createGiteeClient({ fetchImpl: fixtureFetch as typeof fetch });

/** What the preview can override about the host's answers. */
export interface FixtureOptions {
  /** The credential badge's reading; defaults to configured. */
  readonly credential?: CredentialStatus;
  /**
   * The workspace default's answer; defaults to no gitee remote so the
   * scripted states stay driven by their own input, not an automatic load.
   */
  readonly repoDefault?: RepoDefaultResult;
  /** A domain failure the list read should answer with, instead of the list. */
  readonly listError?: PrReviewErrorCode;
  /** A domain failure the detail read should answer with. */
  readonly detailError?: PrReviewErrorCode;
  /** Fields to override on the projected detail (e.g. mergeable:false for a conflict state). */
  readonly detailPatch?: Partial<PullDetail>;
  /** Whether the list should read as a truncated full page. */
  readonly truncated?: boolean;
  /** An artificial delay, so the loading state can be looked at. */
  readonly latencyMs?: number;
}

/** The wire list, projected once from the raw fixture through the host's own code. */
function fixturePulls(): PullSummary[] {
  const pulls: PullSummary[] = [];
  for (const raw of pullsRaw) {
    const pull = projectPull(raw);
    if (pull !== undefined) pulls.push(pull);
  }
  return pulls;
}

/** The wire detail, projected from the raw detail fixture through the host's own code. */
function fixtureDetail(patch?: Partial<PullDetail>): PullDetail | undefined {
  const detail = projectPullDetail(pullRaw);
  if (detail === undefined) return undefined;
  return patch === undefined ? detail : { ...detail, ...patch };
}

/**
 * Build the fixture runtime.
 * @param options - the answers to override.
 * @returns a runtime serving the committed fixtures through the host seam.
 */
export function createFixtureRuntime(options: FixtureOptions = {}): PrReviewRuntime {
  const credential = options.credential ?? { configured: true, writable: true };
  const wait = async (): Promise<void> => {
    if (options.latencyMs !== undefined && options.latencyMs > 0) {
      await new Promise(resolve => setTimeout(resolve, options.latencyMs));
    }
  };

  return {
    async loadCredential() {
      await wait();
      return credential;
    },

    async loadRepoDefault() {
      await wait();
      return options.repoDefault ?? { ok: false, error: "no-remote" };
    },

    async loadPulls() {
      await wait();
      if (options.listError !== undefined) return { ok: false, error: options.listError };
      return { ok: true, pulls: fixturePulls(), truncated: options.truncated ?? false };
    },

    async loadPull() {
      await wait();
      if (options.detailError !== undefined) return { ok: false, error: options.detailError };
      const pull = fixtureDetail(options.detailPatch);
      if (pull === undefined) return { ok: false, error: "upstream" };
      return { ok: true, pull };
    },

    async loadFiles(owner, repo, number) {
      await wait();
      return fixtureClient.listFiles(owner, repo, number, FIXTURE_TOKEN);
    },

    async loadDiff(owner, repo, number, path) {
      await wait();
      return fixtureClient.fileDiff(owner, repo, number, path, FIXTURE_TOKEN);
    },

    async loadComments(owner, repo, number) {
      await wait();
      return fixtureClient.listComments(owner, repo, number, FIXTURE_TOKEN);
    },
  };
}