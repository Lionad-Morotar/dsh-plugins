/**
 * The fixture runtime: the host seam, answered from committed fixtures.
 *
 * The preview renders the shipped view against this instead of the HTTP
 * runtime, so the page needs no host, no network and no token. It is a mock of
 * the seam, not a second implementation of the read: the raw-to-wire projection
 * is the host's own `projectPull`, imported and reused, so the list the preview
 * shows is exactly the list the host would produce from the same raw answer.
 *
 * The fixtures are synthetic (owner `acme/widget`), shaped per the live API
 * verification; no real repository data and no real token ever enter this file.
 */
import pullsRaw from "../../test/fixtures/gitee-pulls.raw.json" with { type: "json" };
import pullRaw from "../../test/fixtures/gitee-pull.raw.json" with { type: "json" };
import { projectPull } from "../host/gitee.ts";
import type { PrReviewRuntime } from "./runtime.ts";
import type { CredentialStatus, PrReviewErrorCode, PullDetail, PullSummary } from "../shared.ts";

/** What the preview can override about the host's answers. */
export interface FixtureOptions {
  /** The credential badge's reading; defaults to configured. */
  readonly credential?: CredentialStatus;
  /** A domain failure the list read should answer with, instead of the list. */
  readonly listError?: PrReviewErrorCode;
  /** A domain failure the detail read should answer with. */
  readonly detailError?: PrReviewErrorCode;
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

/** The wire detail, projected from the raw detail fixture. */
function fixtureDetail(): PullDetail | undefined {
  const summary = projectPull(pullRaw);
  if (summary === undefined) return undefined;
  const body = (pullRaw as { body?: unknown }).body;
  return { ...summary, body: typeof body === "string" ? body : "" };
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

    async loadPulls() {
      await wait();
      if (options.listError !== undefined) return { ok: false, error: options.listError };
      return { ok: true, pulls: fixturePulls(), truncated: options.truncated ?? false };
    },

    async loadPull() {
      await wait();
      if (options.detailError !== undefined) return { ok: false, error: options.detailError };
      const pull = fixtureDetail();
      if (pull === undefined) return { ok: false, error: "upstream" };
      return { ok: true, pull };
    },
  };
}