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
 * The REPL's lazy chunk.
 *
 * The console tab registers on every conversation boot, so the panel a reader
 * only reaches by opening the REPL tab is fetched on that click instead. The
 * name must match the artifact `scripts/build.mjs` writes and the `chunk` field
 * in the ModuleLoader wrapper; the manifest test asserts both sides agree.
 */
export const REPL_CHUNK = "client.repl.js";

/** A literal only the REPL panel carries; the build asserts the chunk has it and the boot bundle does not. */
export const REPL_CHUNK_MARKER = "data-pgc-sql";

/**
 * The query editor's lazy chunk.
 *
 * Same rule as the REPL: the tab registers on every page boot, but CodeMirror
 * and the SQL language only load when the reader opens the editor. The name
 * must match the artifact `scripts/build.mjs` writes and the `chunk` field in
 * the ModuleLoader wrapper.
 */
export const EDITOR_CHUNK = "client.editor.js";

/** A literal only the editor chunk carries; the build asserts the two bundles stay apart. */
export const EDITOR_CHUNK_MARKER = "data-pgc-editor-cm";

/**
 * The performance panel's lazy chunk.
 *
 * The plan treemap and the statistics table are only needed when the reader
 * opens the panel, so they ride their own chunk like the REPL and the editor.
 * The name must match the artifact `scripts/build.mjs` writes and the `chunk`
 * field in the ModuleLoader wrapper; the manifest test asserts both sides.
 */
export const PERF_CHUNK = "client.perf.js";

/** A literal only the perf chunk carries; the boot bundle must not have it. */
export const PERF_CHUNK_MARKER = "data-pgc-perf";

/**
 * The data grid's lazy chunk.
 * The grid, the cell drawer and the type viewers are needed only after the
 * reader opens the data tab, and the viewer registry is the largest part of
 * that weight; they ride a chunk for the same reason the REPL and the editor
 * do. The name must match the artifact `scripts/build.mjs` writes and the
 * `chunk` field in the ModuleLoader wrapper.
 */
export const DATA_CHUNK = "client.data.js";
/** A literal only the data chunk carries; the build asserts the two bundles stay apart. */
export const DATA_CHUNK_MARKER = "data-pgc-grid";

/**
 * The schema graph's lazy chunk.
 *
 * The text tree is part of the boot bundle (it is the schema tab's first face),
 * but the graph brings the layout engine with it. The chunk is fetched the
 * first time the reader switches the panel to the graph, so a reader who never
 * does never pays for webcola. The name must match the artifact
 * `scripts/build.mjs` writes and the `chunk` field in the ModuleLoader wrapper.
 */
export const SCHEMA_CHUNK = "client.schema.js";

/** A literal only the graph chunk carries; the boot bundle must not have it. */
export const SCHEMA_CHUNK_MARKER = "data-pgc-graph";

/** The minimap half of the graph; asserted with the chunk so the map cannot be dropped. */
export const SCHEMA_MINIMAP_MARKER = "data-pgc-graph-minimap";

/**
 * The layout engine the graph names on screen.
 *
 * `webcola` is vendored into the chunk rather than declared as a dependency, so
 * the package name is not proof of anything at runtime. The rendered attribute
 * is: it survives minification and states which engine produced the geometry.
 */
export const SCHEMA_GRAPH_ENGINE = "webcola";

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
 * The list is ticket 11's full enumeration plus `connect-failed`, which this
 * package adds because a refused socket is neither a PG error (no SQLSTATE) nor
 * a missing driver, and reporting it as either would lie about which of the
 * three happened. A slice implements the codes it can produce; the type carries
 * the whole contract so a later slice extends behaviour without reshaping the
 * envelope.
 */
export type GatewayCode =
  | "entry-not-found"
  | "instance-not-found"
  | "session-not-found"
  | "sql-session-not-found"
  | "sql-session-degraded"
  | "execution-not-found"
  | "cursor-released"
  | "cell-not-retained"
  | "driver-unavailable"
  | "pool-exhausted"
  | "defaults-apply-failed"
  | "invalid-guc"
  | "invalid-explain-options"
  | "duplicate-execution-id"
  | "env-parse-failed"
  | "env-file-not-found"
  | "maintenance-db-unavailable"
  | "ddl-unavailable"
  | "ambiguous-object"
  | "undefined-object"
  | "read-only-guard"
  | "history-not-found"
  | "write-conflict"
  | "write-forbidden"
  | "invalid-write-intent"
  | "write-requires-idle-session"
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
  /**
   * Set by the gateway when its own cancel ledger says this 57014 came from a
   * reader-issued `POST cancel` rather than from `statement_timeout`. The
   * ledger is the primary discriminator (ticket 11); the message text is the
   * fallback when no ledger entry exists.
   */
  readonly canceled?: boolean;
}

export interface AmbiguousCandidateWire {
  readonly oid?: string;
  readonly args?: string;
  readonly relid?: string;
  readonly schema?: string;
  readonly name?: string;
  /** The table a constraint/trigger candidate belongs to, so a pick is actionable. */
  readonly table?: string;
}

/** A gateway-level rejection: the request was understood and refused. */
export interface GatewayErrorWire {
  readonly kind: "gateway";
  readonly code: GatewayCode;
  readonly message: string;
  /** Extra context the code implies (the env key, the database it tried). */
  readonly context?: Readonly<Record<string, string>>;
  /** The matches behind an `ambiguous-object` rejection. */
  readonly candidates?: readonly AmbiguousCandidateWire[];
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

/**
 * One result column, as ticket 11 pins it.
 *
 * `typeName` is the PostgreSQL display name (`numeric(12,2)`, `vector(1024)`),
 * which is what the renderer classifies on. `tableOid`/`columnAttnum` are the
 * FieldDef identity a write path or a DDL jump needs; they are absent for
 * computed columns, which is why they are optional rather than zero.
 */
export interface ColumnDescriptor {
  readonly name: string;
  readonly oid: number;
  readonly typeName: string;
  readonly tableOid?: number;
  readonly columnAttnum?: number;
}

/**
 * One row, as a positional array.
 *
 * Positional, not keyed by column name: a JOIN can select two columns called
 * `id`, and an object would keep only the last one. The column descriptor at
 * the same index says what the value is.
 */
export type Row = readonly unknown[];

/** A cell too long for the inline representation; the full value stays on the host. */
export interface CellTruncation {
  readonly kind: "text" | "bytes";
  readonly full: number;
  readonly head: string;
}

/**
 * One statement's result.
 *
 * `command` is the server's command tag (`SELECT 3`), and `rowCount` is null for
 * statements that return no row set (an `INSERT` without `RETURNING`).
 */
export interface ResultSet {
  readonly command: string;
  readonly rowCount: number | null;
  readonly rows: readonly Row[];
  readonly columns: readonly ColumnDescriptor[];
  readonly truncated?: { readonly rows: boolean; readonly cells: number };
}

/** Where an execution came from; drives pooling (repl/editor pin, data-read does not). */
export type ExecutionSource = "repl" | "editor" | "data-read";

/** The server's own transaction indicator, as reported after each statement. */
export type TransactionStatus = "I" | "T" | "E";

/** Per-execution budgets; all optional, the host's defaults apply. */
export interface ExecuteOptions {
  readonly rowLimit?: number;
  readonly cellByteLimit?: number;
  readonly statementTimeoutMs?: number;
  readonly lockTimeoutMs?: number;
}

/** `POST execute`. */
export interface ExecuteRequest {
  readonly entryId: string;
  readonly sessionId: string;
  readonly executionId: string;
  readonly sql: string;
  readonly params?: readonly unknown[];
  readonly source: ExecutionSource;
  readonly sqlSessionId?: string;
  readonly options?: ExecuteOptions;
}

/** The SQL session an execution ran on. */
export interface SqlSessionWire {
  readonly sqlSessionId: string;
  readonly transaction: { readonly status: TransactionStatus };
}

/** A server notice or warning collected during one execution. */
export interface NoticeWire {
  readonly severity: string;
  readonly message: string;
  readonly code?: string;
}

/** `POST execute` response. */
export interface ExecuteResponse {
  readonly ok: true;
  readonly executionId: string;
  readonly results: readonly ResultSet[];
  readonly cursor?: { readonly hasMore: boolean };
  readonly session?: SqlSessionWire;
  readonly notices?: readonly NoticeWire[];
  readonly durationMs: number;
  readonly historyId?: string;
}

/** `POST fetch`: take the next page of one retained server-side cursor. */
export interface CursorPageRequest {
  readonly executionId: string;
}

/**
 * `POST fetch` answer.
 *
 * `columns` is optional because the first page already carried the descriptors;
 * pages after the first may repeat them, and the client keeps whichever copy it
 * has. `truncated.rows` says the cursor had more rows when the page was cut;
 * `hasMore:false` means the portal is exhausted and the gateway already closed
 * it.
 */
export interface CursorPageResponse {
  readonly ok: true;
  readonly rows: readonly Row[];
  readonly columns?: readonly ColumnDescriptor[];
  readonly hasMore: boolean;
  readonly truncated?: { readonly rows: boolean; readonly cells: number };
}

/** `POST cancel`: the request that races a long execution. */
export interface CancelRequest {
  readonly executionId: string;
}

/**
 * `POST cancel` answer.
 *
 * `accepted:false` means there was no running execution under that id (it was
 * unknown or already settled). `accepted:true` means a CancelRequest was sent;
 * it is best effort — the statement may still finish before the request lands.
 */
export interface CancelResponse {
  readonly ok: true;
  readonly accepted: boolean;
}

/** `POST release`: let go of one execution's cursor and retained values. */
export interface ReleaseRequest {
  readonly executionId: string;
}

/** `POST release` answer; `alreadyReleased` is the idempotent second answer. */
export interface ReleaseResponse {
  readonly ok: true;
  readonly alreadyReleased?: boolean;
}

/** `POST cell`. */
export interface CellRequest {
  readonly executionId: string;
  readonly row: number;
  readonly column: number;
  /**
   * Which result set of a multi-statement execution the row belongs to.
   * Zero (the first result set) is the default, which is what a single
   * statement always is.
   */
  readonly result?: number;
}

/** `POST cell` response: the full value at one position of one retained execution. */
export interface CellResponse {
  readonly ok: true;
  readonly value: unknown;
}

/**
 * A failed `POST execute` that still produced results.
 *
 * A multi-statement simple query stops at the first error but the statements
 * before it have already answered; ticket 11 requires those result sets to be
 * returned alongside the error (`多语句前序结果照常呈现`). The envelope stays
 * `ok:false` so the client's error path owns the rendering, and the additive
 * fields carry what the reader saw before the failure.
 */
export interface ExecuteFailure extends DomainErrorResponse {
  readonly executionId?: string;
  /** The history record written for this run, when the settlement could be stored. */
  readonly historyId?: string;
  readonly results?: readonly ResultSet[];
  readonly session?: SqlSessionWire;
  readonly notices?: readonly NoticeWire[];
  readonly durationMs?: number;
}

/** How many rows one page returns when the caller names no budget. */
export const DEFAULT_ROW_LIMIT = 500;

/** How long one execution may hold the host's request before the server times it out. */
export const DEFAULT_STATEMENT_TIMEOUT_MS = 30_000;

/** How long a statement may wait on a lock (ticket 08's pinned default). */
export const DEFAULT_LOCK_TIMEOUT_MS = 5_000;

/** How many executions keep their rows on the host for `POST cell`. */
export const RETAINED_EXECUTIONS = 32;

/** Largest cell the wire carries inline; longer values become `$trunc` envelopes. */
export const DEFAULT_CELL_BYTE_LIMIT = 64 * 1024;

/**
 * How many bytes of full cell values one execution may keep for `POST cell`.
 *
 * Only truncated cells need a copy: an untruncated cell is already complete on
 * the wire. 8 MiB covers the reference corpus' 2.4 MB jsonb cell with room for
 * a page of smaller ones (ticket 08).
 */
export const DEFAULT_RETENTION_BYTE_LIMIT = 8 * 1024 * 1024;

/**
 * How many bytes of truncated-cell full values every retained execution may
 * keep *together*.
 *
 * The per-execution budget alone bounds nothing: 32 retained executions at
 * 8 MiB each is a 256 MiB worst case in the host process, and the data grid
 * makes long-lived retained executions ordinary. 64 MiB keeps the reference
 * corpus' 2.4 MB jsonb cells and their neighbours while the oldest executions
 * lose their full values first — their rows stay readable, only `POST cell`
 * answers `cell-not-retained`.
 */
export const DEFAULT_TOTAL_RETENTION_BYTE_LIMIT = 64 * 1024 * 1024;

/** How long an idle server-side cursor holds its transaction before the gateway closes it. */
export const DEFAULT_CURSOR_IDLE_TTL_MS = 60_000;

/** How many released execution ids are remembered, so `cell` can say why a value is gone. */
export const RETAINED_RELEASED_IDS = 64;

/** Characters of the original text a `$trunc` envelope carries as its preview. */
export const TRUNC_HEAD_CHARS = 2000;

/**
 * Which schemas a `GET schema` answer covers.
 *
 * `public` (the default) is the single schema named `public`, which is the one
 * the console's corpus lives in; `all` is every user schema, including the
 * extra ones a migration tool created. The two counts are reported side by side
 * in the acceptance because they differ by exactly those extra schemas.
 */
export type SchemaScope = "public" | "all";

/** The four introspection domains `GET schema` serves. */
export type SchemaDomain = "tree" | "fk" | "completion" | "extensions";

/** One relation: tables and views share this array, told apart by `kind`. */
export interface SchemaTableWire {
  readonly schema: string;
  readonly name: string;
  readonly kind: "r" | "v" | "m" | "p";
  readonly comment: string | null;
}

/** One column, with everything the data grid and DDL preview need. */
export interface SchemaColumnWire {
  readonly schema: string;
  readonly table: string;
  readonly name: string;
  /** `format_type`, so `vector(1024)` keeps its modifier. */
  readonly type: string;
  readonly notNull: boolean;
  readonly default: string | null;
  /** `a` = GENERATED ALWAYS AS IDENTITY, `d` = BY DEFAULT, `""` = none. */
  readonly identity: "" | "a" | "d";
  /** `s` = STORED generated column, `""` = none. */
  readonly generated: "" | "s";
  readonly comment: string | null;
}

/** One constraint; `oid` is the identity `GET ddl` takes. */
export interface SchemaConstraintWire {
  readonly schema: string;
  readonly table: string;
  readonly name: string;
  readonly kind: "p" | "u" | "f" | "c" | "t" | "x";
  readonly def: string;
  readonly oid: string;
}

/** One index, definition included (the tree shows it, DDL reuses it). */
export interface SchemaIndexWire {
  readonly schema: string;
  readonly table: string;
  readonly name: string;
  readonly def: string;
}

/**
 * One function.
 *
 * `def` is the full `CREATE FUNCTION` text for ordinary functions and
 * procedures and null for aggregates and window functions — PostgreSQL refuses
 * `pg_get_functiondef` on those, and the endpoint answers `ddl-unavailable`
 * rather than pretending they have a definition.
 */
export interface SchemaFunctionWire {
  readonly schema: string;
  readonly name: string;
  readonly args: string;
  readonly result: string;
  readonly kind: "f" | "p" | "a" | "w";
  readonly oid: string;
  readonly def: string | null;
}

/** One enum label; labels of one enum share `schema` + `name` and sort by `ord`. */
export interface SchemaEnumWire {
  readonly schema: string;
  readonly name: string;
  readonly label: string;
  readonly ord: number;
}

/** One sequence (from `pg_sequences`, which has no oid). */
export interface SchemaSequenceWire {
  readonly schema: string;
  readonly name: string;
  readonly dataType: string;
  readonly comment: string | null;
}

/** One user trigger; its name is unique per table, not per schema. */
export interface SchemaTriggerWire {
  readonly schema: string;
  readonly table: string;
  readonly name: string;
  readonly def: string;
}

/**
 * One user-meaningful type.
 *
 * Extension base types are included (there is no other way to reach them from
 * the tree); implicit array types and table row types are excluded because
 * they would bury the list in hundreds of noise nodes.
 */
export interface SchemaTypeWire {
  readonly schema: string;
  readonly name: string;
  readonly kind: "b" | "c" | "d" | "r" | "m";
  readonly comment: string | null;
}

/** The tree domain: nine arrays, one per object family. */
export interface SchemaTreeWire {
  readonly tables: readonly SchemaTableWire[];
  readonly columns: readonly SchemaColumnWire[];
  readonly constraints: readonly SchemaConstraintWire[];
  readonly indexes: readonly SchemaIndexWire[];
  readonly functions: readonly SchemaFunctionWire[];
  readonly enums: readonly SchemaEnumWire[];
  readonly sequences: readonly SchemaSequenceWire[];
  readonly triggers: readonly SchemaTriggerWire[];
  readonly types: readonly SchemaTypeWire[];
}

/** One foreign-key edge; `cols`/`refCols` are attribute numbers. */
export interface SchemaFkEdgeWire {
  readonly schema: string;
  readonly table: string;
  readonly name: string;
  readonly cols: readonly number[];
  readonly refSchema: string;
  readonly refTable: string;
  readonly refCols: readonly number[];
}

/** The fk domain feeds the graph view. */
export interface SchemaFkWire {
  readonly edges: readonly SchemaFkEdgeWire[];
}

/**
 * The completion domain.
 *
 * Nested exactly the way `@codemirror/lang-sql`'s `schemaCompletionSource`
 * wants it: schema → table → column names. The client hands this straight to
 * the extension, with no reshaping step to invent at the editor slice.
 */
export type SchemaCompletionWire = Readonly<Record<string, Readonly<Record<string, readonly string[]>>>>;

/** One installed extension, as `pg_extension` reports it. */
export interface SchemaExtensionWire {
  readonly name: string;
  readonly version: string;
  readonly schema: string;
}

/** The extensions domain is library-level and ignores `scope`. */
export interface SchemaExtensionsWire {
  readonly extensions: readonly SchemaExtensionWire[];
}

/** Any one domain's payload, discriminated by the domain name. */
export type SchemaDataWire =
  | { readonly domain: "tree"; readonly data: SchemaTreeWire }
  | { readonly domain: "fk"; readonly data: SchemaFkWire }
  | { readonly domain: "completion"; readonly data: SchemaCompletionWire }
  | { readonly domain: "extensions"; readonly data: SchemaExtensionsWire };

/** A full `GET schema` answer. `version` is the catalog fingerprint. */
export type SchemaResponse = {
  readonly ok: true;
  readonly version: string;
  readonly scope: SchemaScope;
} & SchemaDataWire;

/** The short-circuit answer when `knownVersion` still matches the catalog. */
export interface SchemaUnchangedResponse {
  readonly ok: true;
  readonly version: string;
  readonly scope: SchemaScope;
  readonly unchanged: true;
}

/** Everything `GET ddl` can render. */
export type DdlKind =
  | "table"
  | "view"
  | "matview"
  | "function"
  | "procedure"
  | "index"
  | "constraint"
  | "trigger"
  | "sequence"
  | "enum"
  | "type";

/** The object a DDL answer is about, echoed back for the preview header. */
export interface DdlObjectWire {
  readonly kind: DdlKind;
  readonly schema: string;
  readonly name: string;
  readonly oid?: string;
  readonly table?: string;
  /** The identity arguments of the resolved overload, when it has any. */
  readonly args?: string;
}

/**
 * Where the DDL text came from.
 *
 * `catalog-function` is `pg_get_*def`; `reconstructed` means the gateway built
 * the statement from catalog rows because PostgreSQL has no definition
 * function for that kind (tables, sequences, enums, types).
 */
export type DdlSource = "catalog-function" | "reconstructed";

/** `GET ddl`. */
export interface DdlResponse {
  readonly ok: true;
  readonly ddl: string;
  readonly source: DdlSource;
  readonly object: DdlObjectWire;
}

/**
 * The eight session defaults the panel may persist, in application order.
 *
 * Built-in rather than enumerated from `pg_settings`: the catalog lacks `role`
 * entirely and spells `TimeZone` in one particular case, so an introspection
 * sweep would be both incomplete and version-sensitive. Ticket 09 pinned this
 * membership; the order is the order the gateway applies them in.
 */
export const SESSION_GUC_WHITELIST = [
  "search_path",
  "role",
  "statement_timeout",
  "lock_timeout",
  "idle_in_transaction_session_timeout",
  "default_transaction_isolation",
  "TimeZone",
  "work_mem",
] as const;

/** One whitelisted session-default name. */
export type SessionGucName = (typeof SESSION_GUC_WHITELIST)[number];

/** A sparse name → value map; an absent name means "server default". */
export type GucMap = Readonly<Record<string, string>>;

/**
 * The state one SQL session is in, as `GET sql-session` reports it.
 *
 * `active` is an execution on the wire; `idle` is a pinned connection doing
 * nothing; the transaction states are the server's own ReadyForQuery indicator;
 * `degraded` is ticket 09's fail-closed state. `closed` is part of the closed
 * vocabulary but a closed session is absent (the endpoint answers
 * `sql-session-not-found`), so it is never emitted today.
 */
export type SqlSessionState = "idle" | "active" | "in-transaction" | "failed-transaction" | "degraded" | "closed";

/** The GUC a fail-closed session could not apply. */
export interface FailedGucWire {
  readonly name: string;
  /** The SQLSTATE the server answered, when there was one. */
  readonly sqlState?: string;
  readonly message: string;
}

/** `POST sql-session/open`. */
export interface SqlSessionOpenRequest {
  readonly entryId: string;
  readonly sessionId: string;
}

/** `POST sql-session/open` answer. */
export interface SqlSessionOpenResponse {
  readonly ok: true;
  readonly sqlSessionId: string;
  readonly gucs: GucMap;
  readonly transaction: { readonly status: TransactionStatus };
  readonly backendPid?: number;
  readonly degraded?: { readonly failedGuc: FailedGucWire };
}

/** `GET sql-session`. */
export interface SqlSessionGetResponse {
  readonly ok: true;
  readonly entryId: string;
  readonly state: SqlSessionState;
  readonly gucs: GucMap;
  /** True when the values came from the application ledger, not a live read. */
  readonly gucsStale?: boolean;
  readonly transaction: { readonly status: TransactionStatus };
  readonly backendPid?: number;
  /** Epoch milliseconds of the last use, for the panel's idle line. */
  readonly idleSince?: number;
  readonly degraded?: { readonly failedGuc: FailedGucWire };
}

/** `POST sql-session/close`. */
export interface SqlSessionCloseRequest {
  readonly sqlSessionId: string;
}

/** `POST sql-session/close` answer; idempotent for an unknown id. */
export interface SqlSessionCloseResponse {
  readonly ok: true;
  readonly rolledBack?: boolean;
}

/** `GET session-config`. */
export interface SessionConfigResponse {
  readonly ok: true;
  readonly gucs: GucMap;
  readonly storage: StorageTier;
}

/** `POST session-config/save`; the map replaces the stored one, `{}` clears it. */
export interface SessionConfigSaveRequest {
  readonly entryId: string;
  readonly gucs: GucMap;
}

/** One live session's outcome when a saved default was applied. */
export interface AppliedSessionWire {
  readonly sqlSessionId: string;
  readonly ok: boolean;
  readonly failedGuc?: FailedGucWire;
}

/** `POST session-config/save` answer. */
export interface SessionConfigSaveResponse {
  readonly ok: true;
  readonly storage: StorageTier;
  readonly applied: readonly AppliedSessionWire[];
}

/**
 * How long an idle pinned session keeps its backend connection.
 *
 * Ticket 08 pinned ten minutes. The session registry enforces it lazily and
 * with an unref'd timer, so a console left open does not hold a pool slot
 * forever.
 */
export const DEFAULT_SESSION_IDLE_TTL_MS = 10 * 60_000;

/**
 * One `pg_stat_statements` row, as ticket 11 R3 pins it.
 *
 * The field set is closed: the columns this console names today are exactly
 * these. `pg_stat_statements` returns bigint counters and `double precision`
 * timings; bigint travels as a decimal string because JSON numbers lose
 * integers above 2^53, while the timings are doubles the reader does maths on
 * and stay numbers. `queryid::text` is deliberate — the raw bigint is not
 * representable in JSON either.
 */
export interface PerfRow {
  readonly queryid: string;
  readonly query: string;
  readonly calls: string;
  readonly total_exec_time: number;
  readonly mean_exec_time: number;
  readonly min_exec_time: number;
  readonly max_exec_time: number;
  readonly rows: string;
  readonly toplevel: boolean;
  readonly shared_blks_hit: string;
  readonly shared_blks_read: string;
  readonly shared_blks_dirtied: string;
  readonly shared_blks_written: string;
  readonly temp_blks_read: string;
  readonly temp_blks_written: string;
  readonly blk_read_time: number;
  readonly blk_write_time: number;
}

/** Columns `GET perf-stats` accepts in `sort`; anything else is a 400. */
export const PERF_SORT_COLUMNS = ["total_exec_time", "mean_exec_time", "calls", "rows"] as const;

/** One accepted sort column. */
export type PerfSortColumn = (typeof PERF_SORT_COLUMNS)[number];

/** Sort direction; the reader's first click asks for the largest first. */
export type PerfSortOrder = "asc" | "desc";

/** How many statistics rows one page returns when the caller names no limit. */
export const PERF_DEFAULT_LIMIT = 100;

/** The largest page the endpoint accepts; a bigger ask is a protocol error. */
export const PERF_MAX_LIMIT = 1000;

/** Why the statistics table cannot be shown in full. */
export type PerfDegradedReason = "extension-not-installed" | "text-restricted" | "module-error";

/**
 * `GET perf-stats`.
 *
 * A missing extension is an answer with a reason, not a domain error: the panel
 * still opens and explains what is missing, which is the difference between "no
 * performance data" and "the console is broken".
 */
export interface PerfStatsResponse {
  readonly ok: true;
  readonly rows: readonly PerfRow[];
  /** Rows in `pg_stat_statements` before the page limit. */
  readonly total: number;
  readonly degraded?: { readonly reason: PerfDegradedReason; readonly sqlState?: string };
}

/**
 * The nine `pg_stat_database` counters `GET status` reports.
 *
 * All are bigint on the server and decimal strings on the wire, for the same
 * reason as the perf counters.
 */
export interface DatabaseCounters {
  readonly xactCommit: string;
  readonly xactRollback: string;
  readonly blksRead: string;
  readonly blksHit: string;
  readonly tupReturned: string;
  readonly tupFetched: string;
  readonly tupInserted: string;
  readonly tupUpdated: string;
  readonly tupDeleted: string;
}

/** Whether one optional capability is present on this server. */
export interface StatStatementsCapability {
  readonly installed: boolean;
  /**
   * Whether this login can read other roles' query texts. False means the view
   * answers `<insufficient privilege>` for them, which the perf panel surfaces
   * as the `text-restricted` degraded state.
   */
  readonly readableText: boolean;
}

/** `GET status` server section. */
export interface StatusServerWire {
  readonly version: string;
  readonly versionNum: string;
  readonly extensions: readonly SchemaExtensionWire[];
  readonly capabilities: {
    readonly statStatements: StatStatementsCapability;
    readonly vector: { readonly installed: boolean; readonly version?: string };
  };
  readonly database: {
    readonly name: string;
    readonly sizeBytes: string;
    readonly counters: DatabaseCounters;
  };
}

/** The pool section of `GET status`; counts are read from the registry, not a server. */
export interface StatusPoolWire {
  readonly max: number;
  readonly total: number;
  readonly idle: number;
  readonly waiting: number;
  readonly pinnedSessions: number;
}

/**
 * `GET status`.
 *
 * An unreachable entry still answers 200 with `reachable:false` and the error
 * envelope: the entry is registered, the server is not answering, and the
 * overview card says exactly that instead of rendering a broken tab.
 */
export interface StatusResponse {
  readonly ok: true;
  readonly reachable: boolean;
  readonly entry: WireEntry;
  readonly server?: StatusServerWire;
  readonly pool: StatusPoolWire;
  readonly error?: PgErrorWire | GatewayErrorWire;
}

/** The boolean switches `POST explain` accepts (ticket 11's whitelist). */
export interface ExplainOptions {
  readonly verbose?: boolean;
  readonly costs?: boolean;
  readonly settings?: boolean;
  readonly buffers?: boolean;
  readonly wal?: boolean;
  readonly timing?: boolean;
  readonly summary?: boolean;
  readonly generic_plan?: boolean;
}

/** Every accepted option name, in the order the envelope text spells them. */
export const EXPLAIN_OPTION_NAMES = [
  "verbose",
  "costs",
  "settings",
  "buffers",
  "wal",
  "timing",
  "summary",
  "generic_plan",
] as const;

/** One accepted option name. */
export type ExplainOptionName = (typeof EXPLAIN_OPTION_NAMES)[number];

/** `POST explain`. */
export interface ExplainRequest {
  readonly entryId: string;
  readonly sessionId?: string;
  readonly executionId: string;
  readonly sql: string;
  readonly params?: readonly unknown[];
  readonly analyze?: boolean;
  readonly options?: ExplainOptions;
  readonly source: "perf";
}

/**
 * `POST explain` success.
 *
 * `plan` is PostgreSQL's own `EXPLAIN (FORMAT JSON)` array, untouched: the
 * client owns the tree walk, and reshaping it here would put a second dialect
 * between the server and the renderer.
 */
export interface ExplainResponse {
  readonly ok: true;
  readonly executionId: string;
  readonly plan: readonly unknown[];
  readonly analyzed: boolean;
  readonly durationMs: number;
  readonly notices?: readonly NoticeWire[];
  /** The history record written for this run; absent when the store refused the write. */
  readonly historyId?: string;
}

/** A refused `POST explain`; the history record still exists and its id travels. */
export interface ExplainFailure extends DomainErrorResponse {
  readonly executionId?: string;
  readonly durationMs?: number;
  readonly historyId?: string;
  readonly notices?: readonly NoticeWire[];
}

/**
 * Where one settled submission came from.
 *
 * `data-read` is the data grid's gateway-generated read (stateless), and
 * `data-write` is the write path's reviewed parameterised batch: they are kept
 * apart because the loadability rule is about the text, not about reading
 * versus writing (`data-write` never loads, `data-read` loads when the text is
 * complete). `perf` is a reader-issued EXPLAIN, which is recallable even though
 * `GET perf-stats`' internal query is not recorded at all.
 */
export type HistorySource = "repl" | "editor" | "data-read" | "data-write" | "perf";

/** How one submission ended. A cancel is its own state, not an error. */
export type HistoryStatus = "ok" | "error" | "canceled";

/**
 * The cap on one stored SQL text.
 *
 * Pasted dumps are not recallable queries; cutting them keeps a pathological
 * paste from eating an entry's whole byte budget. The original size is recorded
 * beside the cut so the panel can say the text is partial.
 */
export const HISTORY_SQL_MAX_BYTES = 32 * 1024;

/** The cap on one stored error message; a stack-trace-sized message is noise. */
export const HISTORY_ERROR_MAX_BYTES = 2 * 1024;

/** How many entries one connection entry keeps; the oldest is evicted first. */
export const HISTORY_MAX_ITEMS = 500;

/** How many bytes one entry's whole history record may occupy (JSON, UTF-8). */
export const HISTORY_MAX_BYTES = 1024 * 1024;

/** How many items one page returns when the caller names no size. */
export const HISTORY_PAGE_SIZE = 50;

/** How many items one page may return at most. */
export const HISTORY_MAX_PAGE_SIZE = 500;

/** The marker that says the stored SQL is a prefix of what was submitted. */
export interface HistorySqlTruncation {
  readonly originalBytes: number;
}

/**
 * One settled submission as history keeps it.
 *
 * Text plus metadata only: no result rows and no parameter values. Result rows
 * are a stale snapshot of data that may have changed, and parameter values are
 * row-level data that is both large and sensitive; recall needs the statement's
 * shape, and a re-run is the reader's explicit act.
 */
export interface HistoryItem {
  /** Opaque and stable within one entry's record. */
  readonly id: string;
  /** Epoch milliseconds when the submission started. */
  readonly startedAt: number;
  readonly durationMs: number;
  readonly sql: string;
  readonly source: HistorySource;
  readonly status: HistoryStatus;
  readonly sqlState?: string;
  /** The server's message, or the gateway's refusal text; capped at 2 KiB. */
  readonly errorMessage?: string;
  /** Rows affected, summed over the result sets that reported one. */
  readonly rowCount?: number | null;
  /** At least one result set was cut by the page or cell budget. */
  readonly resultTruncated?: boolean;
  /** The submission carried parameter values, so its text cannot run alone. */
  readonly parameterized?: boolean;
  /** The session's workspace realpath at execution time, for provenance only. */
  readonly workspace?: string;
  /** Present when the stored text is a prefix; says how large the original was. */
  readonly sqlTruncated?: HistorySqlTruncation;
  /**
   * How many statements produced a result.
   *
   * Absent for a single statement (the read side understands absence as 1).
   * A multi-statement batch that stopped mid-way counts what ran: the failing
   * statement and everything after it did not execute.
   */
  readonly statementCount?: number;
}

/** `GET history`. */
export interface HistoryResponse {
  readonly ok: true;
  readonly items: readonly HistoryItem[];
  readonly total: number;
  readonly hasMore: boolean;
  readonly storage: StorageTier;
}

/** `GET history`'s query, as the route layer parses it. */
export interface HistoryQuery {
  readonly entryId: string;
  readonly limit?: number;
  /** The id of the last item of the previous page; keyset pagination. */
  readonly before?: string;
}

/** `POST history/delete`. */
export interface HistoryDeleteRequest {
  readonly entryId: string;
  readonly id: string;
}

/** `POST history/delete` answer. */
export interface HistoryDeleteResponse {
  readonly ok: true;
}

/** `POST history/clear` answer; `deleted` is what the confirmation promised. */
export interface HistoryClearResponse {
  readonly ok: true;
  readonly deleted: number;
}

/**
 * The three write operations, as a closed union.
 *
 * Ticket 10's first decision: the client stages structured intents and the host
 * generates the parameterised SQL. There is deliberately no `sql` member, no
 * table-expression member and no free-form predicate member — a client can
 * choose an operation and fill its fields, but cannot smuggle SQL text into the
 * batch. The union is the whole contract.
 */
export type WriteIntentOp = "insert" | "update" | "delete";

/** One row to insert; columns with server defaults are omitted, never sent as null. */
export interface WriteIntentInsert {
  readonly op: "insert";
  readonly schema: string;
  readonly table: string;
  readonly values: Readonly<Record<string, unknown>>;
}

/**
 * One row edit. `key` is the row identity (primary key, or an eligible unique
 * key); `set` carries the edited columns and `original` their pre-edit values,
 * which the host turns into the `IS NOT DISTINCT FROM` guard.
 */
export interface WriteIntentUpdate {
  readonly op: "update";
  readonly schema: string;
  readonly table: string;
  readonly key: Readonly<Record<string, unknown>>;
  readonly set: Readonly<Record<string, unknown>>;
  readonly original: Readonly<Record<string, unknown>>;
}

/** One row deletion; the identity is the whole predicate (v1 has no value guard). */
export interface WriteIntentDelete {
  readonly op: "delete";
  readonly schema: string;
  readonly table: string;
  readonly key: Readonly<Record<string, unknown>>;
}

/** A staged write intent, as the browser sends it. */
export type WriteIntent = WriteIntentInsert | WriteIntentUpdate | WriteIntentDelete;

/** Per-batch budgets; absent means the session's own values govern. */
export interface WriteOptions {
  readonly statementTimeoutMs?: number;
  readonly lockTimeoutMs?: number;
}

/** `POST write`. */
export interface WriteRequest {
  readonly entryId: string;
  readonly sessionId: string;
  readonly executionId: string;
  readonly sqlSessionId?: string;
  readonly intents: readonly WriteIntent[];
  readonly options?: WriteOptions;
}

/** One executed statement's outcome, keyed back to the request's intent index. */
export interface WriteResultWire {
  readonly intentIndex: number;
  readonly op: WriteIntentOp;
  /** The server's command tag (`INSERT 0 1`). */
  readonly command: string;
  readonly rowCount: number | null;
  /** The row identity an INSERT got back, when the table has one. */
  readonly returning?: Readonly<Record<string, unknown>>;
}

/** `POST write` success. */
export interface WriteResponse {
  readonly ok: true;
  readonly executionId: string;
  readonly results: readonly WriteResultWire[];
  readonly session: SqlSessionWire;
  readonly notices?: readonly NoticeWire[];
  readonly durationMs: number;
  readonly historyId: string;
}

/**
 * `POST write` failure.
 *
 * `repository` borrows the git-explorer vocabulary: after a rolled-back batch
 * the target database is provably untouched (`unchanged`, retry after fixing
 * the staged rows); when the connection died mid-batch the outcome is not known
 * (`unknown`, reload before retrying). `failedIndex` points into the request's
 * `intents` array.
 */
export interface WriteFailure extends DomainErrorResponse {
  readonly repository: "unchanged" | "unknown";
  readonly failedIndex?: number;
  readonly executionId?: string;
  readonly results?: readonly WriteResultWire[];
  readonly session?: SqlSessionWire;
  readonly notices?: readonly NoticeWire[];
  readonly durationMs?: number;
  readonly historyId?: string;
}

/** One column, as the write path and the review panel need it. */
export interface WriteCatalogColumnWire {
  readonly name: string;
  /** 1-based attribute number; foreign-key edges carry these. */
  readonly attnum: number;
  /** `format_type` spelling for display (`vector(1024)`). */
  readonly type: string;
  /** The cast target the host appends to a parameter (`"public"."chat_role"[]`). */
  readonly cast: string;
  readonly notNull: boolean;
  readonly default: string | null;
  /** `a` = GENERATED ALWAYS AS IDENTITY, `d` = BY DEFAULT, `""` = none. */
  readonly identity: "" | "a" | "d";
  /** `s` = STORED generated column, `""` = none. */
  readonly generated: "" | "s";
  /** Labels of an enum column, when the type is one. */
  readonly enumLabels?: readonly string[];
}

/** The row identity the gateway resolved for one table. */
export interface WriteCatalogKeyWire {
  readonly kind: "primary" | "unique";
  readonly columns: readonly string[];
}

/** One foreign-key edge, by column names (the attnum view lives in the fk domain). */
export interface WriteCatalogFkWire {
  readonly name: string;
  readonly columns: readonly string[];
  readonly refSchema: string;
  readonly refTable: string;
  readonly refColumns: readonly string[];
}

/** Why a table cannot be written even though it exists. */
export type WriteForbiddenReason = "no-row-identity" | "relkind";

/** The catalog facts one table's write path needs. */
export interface WriteCatalogWire {
  readonly schema: string;
  readonly table: string;
  readonly relkind: string;
  readonly writable: boolean;
  readonly reason?: WriteForbiddenReason;
  readonly key: WriteCatalogKeyWire | null;
  readonly columns: readonly WriteCatalogColumnWire[];
  readonly foreignKeys: readonly WriteCatalogFkWire[];
}

/** `GET write-catalog`. */
export interface WriteCatalogResponse {
  readonly ok: true;
  readonly catalog: WriteCatalogWire;
}

/** The two facts that decide whether a history record may be loaded or re-run. */
export interface HistoryLoadableFacts {
  readonly source: HistorySource;
  readonly parameterized?: boolean;
}

/**
 * Whether the history panel may offer load/re-run for one record.
 *
 * Ticket 09's rule, tightened by 11 rev3: only a complete, executable text is
 * loadable, so `parameterized: true` never is. A write batch is audit-only
 * regardless — its `$n` text has no parameter values behind it, so re-running
 * it must fail, and offering the affordance would be pretending it could work.
 * @param item - the record's source and parameterized flag.
 * @returns true when load/re-run is honest.
 */
export function isHistoryLoadable(item: HistoryLoadableFacts): boolean {
  if (item.source === "data-write") return false;
  return item.parameterized !== true;
}

