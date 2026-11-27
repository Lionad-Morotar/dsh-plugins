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

/**
 * The version `GET health` reports.
 *
 * Mirrors `package.json#version`; the manifest test asserts the two are equal,
 * because the host half is bundled and cannot read its own manifest at runtime
 * without a `require` shim the Loader does not guarantee.
 */
export const HOST_VERSION = "0.1.0";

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

/**
 * How TLS is negotiated with PostgreSQL.
 *
 * `prefer` is libpq's default and is not a node-postgres mode: the driver either
 * takes TLS or it does not. The host half implements `prefer` as "plain first,
 * TLS retry when the server demands it", which is what the overview's default
 * connection does against a local server.
 */
export type SslMode = "disable" | "prefer" | "require";

/** Where an instance's password comes from. */
export type CredentialKind = "inline" | "env";

/**
 * The credential as it crosses the wire.
 *
 * This is the read shape, always masked: an inline password is reduced to
 * `hasPassword`, and an env reference reports the file and key it points at
 * (both are host-side paths, not secrets). There is no wire shape that carries
 * a stored password back to the browser.
 */
export interface WireCredential {
  readonly kind: CredentialKind;
  readonly file?: string;
  readonly key?: string;
  readonly hasPassword: boolean;
}

/** One PG server, as the registry lists it. */
export interface WireInstance {
  readonly id: string;
  readonly label: string;
  readonly host: string;
  readonly port: number;
  readonly user: string;
  readonly ssl: SslMode;
  readonly credential: WireCredential;
}

/** One database on an instance. */
export interface WireEntry {
  readonly id: string;
  readonly instanceId: string;
  readonly database: string;
  readonly label?: string;
  readonly readOnly: boolean;
  readonly searchPath?: string;
}

/** The workspace default binding. */
export interface WireBinding {
  readonly workspacePath: string;
  readonly entryId: string;
}

/** Which storage tier answered. */
export type StorageTier = "domain" | "data" | "memory";

/** `GET registry`. */
export interface RegistryResponse {
  readonly ok: true;
  readonly instances: readonly WireInstance[];
  readonly entries: readonly WireEntry[];
  readonly bindings: readonly WireBinding[];
  readonly storage: StorageTier;
}

/** One candidate parsed out of an env file. Never carries the value or password. */
export interface EnvCandidateWire {
  readonly key: string;
  readonly host: string;
  readonly port: number;
  readonly database: string;
  readonly user: string;
  readonly hasPassword: boolean;
  readonly parseError?: string;
}

/** `POST env/candidates`. */
export interface EnvCandidatesResponse {
  readonly ok: true;
  readonly candidates: readonly EnvCandidateWire[];
}

/** `POST probe`. */
export interface ProbeResponse {
  readonly ok: true;
  readonly serverVersion: string;
  readonly databases?: readonly { readonly name: string }[];
}

/** `GET databases`. */
export interface DatabasesResponse {
  readonly ok: true;
  readonly databases: readonly { readonly name: string }[];
  readonly maintenanceDb: string;
}

/** Where a binding answer came from. */
export type BindingSource = "override" | "workspace" | "none";

/** `GET binding/resolve`. */
export interface BindingResolveResponse {
  readonly ok: true;
  readonly entryId: string | null;
  readonly source: BindingSource;
  readonly workspacePath: string | null;
  readonly reason?: "no-session";
}

/** `POST instance/save` response. */
export interface InstanceSaveResponse {
  readonly ok: true;
  readonly instance: WireInstance;
}

/** `POST entry/save` response. */
export interface EntrySaveResponse {
  readonly ok: true;
  readonly entry: WireEntry;
}

/** `POST instance/delete` response. */
export interface InstanceDeleteResponse {
  readonly ok: true;
  readonly cascaded: { readonly entries: number; readonly history: number; readonly sessionConfig: number };
}

/** `POST entry/delete` response. */
export interface EntryDeleteResponse {
  readonly ok: true;
  readonly cascaded: { readonly history: number; readonly sessionConfig: number };
  readonly released: { readonly executions: number; readonly sqlSessions: number };
}

/** `POST binding/set` response. */
export interface BindingSetResponse {
  readonly ok: true;
  readonly workspacePath: string;
  readonly entryId: string;
}

/** `POST binding/override` response. */
export interface BindingOverrideResponse {
  readonly ok: true;
  readonly entryId: string | null;
}

/**
 * Gateway business rejections, as a closed list.
 *
 * The first block is the slice's own; `connect-failed` is an additive code this
 * slice introduces because a refused socket is neither a PG error (no SQLSTATE)
 * nor a missing driver, and reporting it as either would lie about which of the
 * three happened.
 */
export type GatewayCode =
  | "entry-not-found"
  | "instance-not-found"
  | "env-parse-failed"
  | "env-file-not-found"
  | "maintenance-db-unavailable"
  | "driver-unavailable"
  | "connect-failed";

/**
 * A PostgreSQL error, passed through as the server reported it.
 *
 * Only the fields that were present are copied; absent fields are omitted
 * rather than filled with null, so the client can tell "no detail" from an
 * empty detail string.
 */
export interface PgErrorWire {
  readonly kind: "pg";
  readonly sqlState?: string;
  readonly severity?: string;
  readonly message: string;
  readonly detail?: string;
  readonly hint?: string;
  readonly position?: string;
  readonly internalPosition?: string;
  readonly internalQuery?: string;
  readonly where?: string;
  readonly schema?: string;
  readonly table?: string;
  readonly column?: string;
  readonly dataType?: string;
  readonly constraint?: string;
  readonly file?: string;
  readonly line?: string;
  readonly routine?: string;
}

/** A gateway-level rejection: the request was understood and refused. */
export interface GatewayErrorWire {
  readonly kind: "gateway";
  readonly code: GatewayCode;
  readonly message: string;
  /** Extra context the code implies (the env key, the database it tried). */
  readonly context?: Readonly<Record<string, string>>;
}

/** The domain-error envelope; always HTTP 200. */
export interface DomainErrorResponse {
  readonly ok: false;
  readonly error: PgErrorWire | GatewayErrorWire;
}

/**
 * A protocol error: the request itself was not understood.
 *
 * Distinct from the domain envelope on purpose — the client tells them apart by
 * the HTTP status alone, without inspecting the body.
 */
export interface ProtocolErrorResponse {
  readonly error: {
    readonly kind: "protocol";
    readonly message: string;
  };
}

/** Every body a POST endpoint accepts, spelled once for both halves and the tests. */
export interface InstanceSaveRequest {
  readonly id?: string;
  readonly label: string;
  readonly host: string;
  readonly port?: number;
  readonly user: string;
  readonly credential?: { readonly kind: "inline"; readonly password: string } | { readonly kind: "env"; readonly file: string; readonly key?: string };
  readonly ssl?: SslMode;
}

/** The instance shape a probe may carry inline (unsaved form validation). */
export interface ProbeInstanceRequest {
  readonly host: string;
  readonly port?: number;
  readonly user: string;
  readonly credential: { readonly kind: "inline"; readonly password: string } | { readonly kind: "env"; readonly file: string; readonly key?: string };
  readonly ssl?: SslMode;
}

/**
 * `POST probe` accepts either an unsaved instance shape or a saved instance id.
 *
 * The id form is additive: the browser never holds a stored inline password, so
 * without it the overview could not test a saved inline instance at all. The
 * inline form stays for the add/edit form, where the reader just typed the
 * password.
 */
export type ProbeRequest =
  | { readonly instanceId: string; readonly database?: string; readonly options?: ProbeOptions }
  | { readonly instance: ProbeInstanceRequest; readonly database?: string; readonly options?: ProbeOptions };

/** Connection budget for one probe. */
export interface ProbeOptions {
  readonly connectTimeoutMs?: number;
}

/** `POST entry/save`. */
export interface EntrySaveRequest {
  readonly id?: string;
  readonly instanceId: string;
  readonly database: string;
  readonly label?: string;
  readonly readOnly?: boolean;
  readonly searchPath?: string;
}

/** `POST env/candidates`. */
export interface EnvCandidatesRequest {
  readonly file: string;
}

/** `POST instance/delete` and `POST entry/delete`. */
export interface IdRequest {
  readonly id: string;
}

/** `POST binding/set`. */
export interface BindingSetRequest {
  readonly sessionId: string;
  readonly entryId: string;
}

/** `POST binding/override`. */
export interface BindingOverrideRequest {
  readonly sessionId: string;
  readonly entryId: string | null;
}

/** The PG connection fields the host half actually dials with. */
export interface ConnectionTarget {
  readonly host: string;
  readonly port: number;
  readonly user: string;
  readonly password: string;
  readonly database: string;
  readonly ssl: SslMode;
}
