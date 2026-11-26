/**
 * Constants and wire shapes shared by both halves.
 *
 * Every literal here is keyed on by the host, the build script and the tests at
 * once. A second spelling of the slot name or the view id is a tab that never
 * appears, with no error anywhere; that is why they live in one file and the
 * build asserts they survive bundling.
 */

/** Package name: the Loader row id, the ModuleLoader table id and the locale namespace root. */
export const PACKAGE_NAME = "dsh-pg-console";

/** The conversation view slot the workbench shell provides. */
export const VIEW_SLOT = "conversation.view";

/** The tab id; must stay unique among conversation views. */
export const VIEW_ID = "pg-console";

/**
 * Tab position: after the review tab (140), the last of the workbench views.
 *
 * The budget is files 100, Git 110, PR 115, review 116, architecture 120, tests
 * 130, review map 140; the console takes the next free slot.
 */
export const VIEW_ORDER = 150;

/** Locale namespace for the tab label and the panel copy. */
export const LOCALE_NAMESPACE = "pg-console";

/** Prefix of every host route this package will own. */
export const ROUTE_PREFIX = "/pg-console/api";

/** The liveness probe the client half uses to tell "no gateway" from "not ready". */
export const HEALTH_PATH = `${ROUTE_PREFIX}/health`;

/**
 * Why the gateway could not be reached.
 *
 * The three cases are kept apart because they send the reader to different
 * places: a missing route means the host half is not installed, a network
 * failure means the host process is gone, and a malformed body means the
 * halves disagree about the contract.
 */
export type GatewayUnavailableReason = "network" | "http" | "shape";

/** The probe succeeded and the gateway answered with a version. */
export interface GatewayReady {
  readonly status: "ready";
  readonly version: string;
}

/** The probe failed; `detail` is rendered verbatim and is never translated. */
export interface GatewayUnavailable {
  readonly status: "unavailable";
  readonly reason: GatewayUnavailableReason;
  readonly detail: string;
}

/** What the panel shows before the first probe settles. */
export interface GatewayProbing {
  readonly status: "probing";
}

/** The client-side gateway state machine. */
export type GatewayState = GatewayProbing | GatewayReady | GatewayUnavailable;

/** The body a healthy `GET /pg-console/api/health` must return. */
export interface HealthResponse {
  readonly ok: true;
  readonly version: string;
}
