/**
 * Host half of dsh-chat-search.
 *
 * The search itself is host-side by design: the client never compiles a user
 * pattern, so a hostile or runaway expression can only ever cost the bounded
 * scan this half runs, and the browser keeps working under a tightened CSP.
 * This slice ships the row and the wiring only; the route lands next.
 *
 * @module dsh-chat-search
 */

/** Loader row name; must match the id in `cordis.patch.yml`. */
export const name = "dsh-chat-search";

/**
 * Services this row needs before it can be applied.
 *
 * Empty today. It is still copied onto `apply` below because the Loader reads
 * `module.default.inject`, and a module-level binding alone is invisible to it.
 */
export const inject: string[] = [];

/**
 * Structural slice of the Cordis host context.
 *
 * Deliberately empty: this row registers nothing yet, and a guessed member
 * would be a contract the host never agreed to. The route slice widens it.
 */
export interface HostContext {}

/** Loader-row config; nothing to configure until the route exists. */
export interface ChatSearchConfig {}

/**
 * Loader-row schema.
 *
 * Empty on purpose, and written against the Standard Schema interface rather
 * than schemastery: `validate` under `~standard` is the only member the Loader
 * reads (`fiber.resolveConfig`), so this is the whole contract, and it holds
 * without pulling a schema library into a package that has no config to check.
 */
export const Config = {
  "~standard": {
    version: 1,
    vendor: "dsh-chat-search",
    validate: (value: unknown): { value: ChatSearchConfig } => ({
      value: (typeof value === "object" && value !== null ? value : {}) as ChatSearchConfig,
    }),
  },
};

/**
 * Mount the host half.
 *
 * Empty in this slice. The search route (`/chat-search/api/search`) is
 * registered here in the next slice, because the host owns the session log and
 * the scan has to run where that log is readable.
 */
export function apply(_ctx: HostContext, _config?: ChatSearchConfig): void {}

/** The dependency list the Loader actually reads; see {@link inject}. */
apply.inject = inject;

export default apply;
