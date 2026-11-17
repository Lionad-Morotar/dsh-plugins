/**
 * The read-only contract: the only two upstream paths this package can build,
 * and the credential read that feeds them.
 *
 * Two things live here because they are the same decision seen twice. Building
 * a request decides which endpoint is read; the path builders decide which
 * endpoints exist at all. A review panel reads a repository it does not own,
 * so "this package cannot write" has to be a property of the code rather than
 * of the callers' discipline: there is no function here that builds a POST,
 * and the HTTP client pins the method to GET.
 *
 * The credential half reads the PAT into host memory only. `describeRecord`
 * answers the configuration surface without a value; `readRecord` answers the
 * data layer with one, and nothing on this side of the seam puts that value
 * into a response body, a log line or an error message.
 */
import {
  CREDENTIAL_KEY,
  GITEE_API_BASE,
  pullNumber,
  repoSegment,
  type CredentialStatus,
  type PullState,
} from "../shared.ts";

/** One page of the list; Gitee caps per_page at 100. */
export const PER_PAGE = 100;

/**
 * Structural slice of the credentials service this package reads.
 *
 * The key is the seam's branded string; the brand is nominal, so a plain
 * string is the same value at runtime and this package never imports the
 * seam's code. Only the two record reads are listed: a write path does not
 * exist in this slice, and listing one here would invite a caller to use it.
 */
export interface CredentialsFace {
  readRecord(key: string): Promise<CredentialRecordLike | undefined>;
  describeRecord(key: string): Promise<{ readonly configured: boolean; readonly writable: boolean }>;
}

/** The stored record shapes the seam may hand back. */
export type CredentialRecordLike =
  | { readonly kind: "api-key"; readonly key?: string; readonly env?: Readonly<Record<string, string>> }
  | { readonly kind: "grant"; readonly payload: unknown };

/**
 * Build the pull list path, or refuse the segments.
 *
 * The state and the page ride the query string; the path itself only ever
 * names one repository's pulls.
 * @param owner - the repository owner segment.
 * @param repo - the repository name segment.
 * @param state - the state filter.
 * @returns the path under the API base, or undefined.
 */
export function pullsPath(owner: string, repo: string, state: PullState): string | undefined {
  const ownerSegment = repoSegment(owner);
  const repoSegmentValue = repoSegment(repo);
  if (ownerSegment === undefined || repoSegmentValue === undefined) return undefined;
  return `/repos/${ownerSegment}/${repoSegmentValue}/pulls?state=${state}&page=1&per_page=${String(PER_PAGE)}`;
}

/**
 * Build one pull's detail path, or refuse the arguments.
 * @param owner - the repository owner segment.
 * @param repo - the repository name segment.
 * @param number - the pull number.
 * @returns the path under the API base, or undefined.
 */
export function pullPath(owner: string, repo: string, number: number): string | undefined {
  const ownerSegment = repoSegment(owner);
  const repoSegmentValue = repoSegment(repo);
  const pull = pullNumber(number);
  if (ownerSegment === undefined || repoSegmentValue === undefined || pull === undefined) return undefined;
  return `/repos/${ownerSegment}/${repoSegmentValue}/pulls/${String(pull)}`;
}

/**
 * Read the Gitee PAT into host memory.
 *
 * Only an `api-key` record carrying a non-empty key is a token this package
 * understands: the record format is this package's own, documented in the
 * README, and a grant payload is opaque by the seam's contract. An empty
 * record counts as configured for the seam (ambient auth) but not here:
 * Gitee has no ambient auth this package could discover.
 * @param credentials - the credentials service.
 * @returns the token, or undefined when none is stored.
 */
export async function readGiteeToken(credentials: CredentialsFace): Promise<string | undefined> {
  const record = await credentials.readRecord(CREDENTIAL_KEY);
  if (record === undefined || record.kind !== "api-key") return undefined;
  return typeof record.key === "string" && record.key !== "" ? record.key : undefined;
}

/**
 * Describe the stored credential for the configuration surface.
 *
 * Presence and writability only: the seam's describe never carries a value,
 * and this passthrough adds none.
 * @param credentials - the credentials service.
 * @returns the status the client renders as a badge.
 */
export async function describeGiteeCredential(credentials: CredentialsFace): Promise<CredentialStatus> {
  const info = await credentials.describeRecord(CREDENTIAL_KEY);
  return { configured: info.configured, writable: info.writable };
}

/** The absolute URL for one built path; the token rides the query string. */
export function giteeUrl(path: string, token: string): string {
  const separator = path.includes("?") ? "&" : "?";
  return `${GITEE_API_BASE}${path}${separator}access_token=${encodeURIComponent(token)}`;
}