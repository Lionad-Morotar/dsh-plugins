/**
 * The overview's pure model: grouping, form state and the words for a binding.
 *
 * Everything that decides *what* to render lives here, so the component only
 * wires clicks to these functions and the tests can state the product rules as
 * data: how instances group their entries, when a credential is masked, and
 * what an edit form may send back.
 */
import type {
  BindingResolveResponse,
  DomainErrorResponse,
  EntrySaveRequest,
  EnvCandidateWire,
  InstanceSaveRequest,
  RegistryResponse,
  SslMode,
  WireEntry,
  WireInstance,
} from "../../shared.ts";
import type { CopyKey, Translate } from "../copy.ts";

/** One instance with the entries that point at it, in registry order. */
export interface InstanceGroup {
  readonly instance: WireInstance;
  readonly entries: readonly WireEntry[];
}

/**
 * Group the flat registry by instance.
 *
 * Entries whose instance is missing stay out: the registry cannot produce one
 * (entry save checks the instance), and rendering an orphan under no heading
 * would invent a relationship the data does not have.
 * @param registry - the wire registry.
 * @returns instances in their stored order, each with its entries.
 */
export function groupRegistry(registry: RegistryResponse): InstanceGroup[] {
  return registry.instances.map(instance => ({
    instance,
    entries: registry.entries.filter(entry => entry.instanceId === instance.id),
  }));
}

/** The instance form's state; ports stay strings until submit so typing is not fought. */
export interface InstanceFormState {
  readonly id?: string;
  readonly label: string;
  readonly host: string;
  readonly port: string;
  readonly user: string;
  readonly ssl: SslMode;
  readonly credentialKind: "inline" | "env";
  readonly password: string;
  readonly envFile: string;
  readonly envKey: string;
  /** Set when the form came from an env candidate: a database to create after save. */
  readonly pendingDatabase?: string;
}

/** A blank instance form. */
export function emptyInstanceForm(): InstanceFormState {
  return {
    label: "",
    host: "",
    port: "5432",
    user: "",
    ssl: "prefer",
    credentialKind: "inline",
    password: "",
    envFile: "",
    envKey: "DATABASE_URL",
  };
}

/**
 * Turn a stored instance into an editable form.
 *
 * The password field starts empty on purpose: the browser never received it,
 * and an empty field means "keep the stored password" on submit. The env form
 * is fully prefillable because its file and key are not secrets.
 * @param instance - the wire instance.
 * @returns the form state.
 */
export function instanceFormOf(instance: WireInstance): InstanceFormState {
  return {
    id: instance.id,
    label: instance.label,
    host: instance.host,
    port: String(instance.port),
    user: instance.user,
    ssl: instance.ssl,
    credentialKind: instance.credential.kind,
    password: "",
    envFile: instance.credential.file ?? "",
    envKey: instance.credential.key ?? "DATABASE_URL",
  };
}

/**
 * Turn an env candidate into a prefilled form.
 *
 * The candidate's database is carried as `pendingDatabase` so one click can
 * produce the instance and its first entry together — a candidate is a full
 * connection URL, and making the reader type the database again would be
 * asking them to copy what is already on screen.
 * @param candidate - one parsed candidate.
 * @param file - the env file it came from.
 * @returns the form state.
 */
export function instanceFormFromCandidate(candidate: EnvCandidateWire, file: string): InstanceFormState {
  return {
    label: candidate.key,
    host: candidate.host,
    port: String(candidate.port),
    user: candidate.user,
    ssl: "prefer",
    credentialKind: "env",
    password: "",
    envFile: file,
    envKey: candidate.key,
    ...(candidate.database === "" ? {} : { pendingDatabase: candidate.database }),
  };
}

/**
 * Validate a form into a save request.
 *
 * An inline credential is omitted when editing and the password field is empty:
 * that is the "keep the stored password" path, and sending an empty password
 * would silently replace a working credential with a broken one.
 * @param form - the form state.
 * @returns the request, or the copy key naming what is missing.
 */
export function instanceRequestOf(form: InstanceFormState): InstanceSaveRequest | CopyKey {
  const label = form.label.trim();
  const host = form.host.trim();
  const user = form.user.trim();
  if (label === "") return "pg-console.formMissingLabel";
  if (host === "") return "pg-console.formMissingHost";
  if (user === "") return "pg-console.formMissingUser";
  const port = Number(form.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) return "pg-console.formBadPort";
  let credential: InstanceSaveRequest["credential"];
  if (form.credentialKind === "env") {
    const file = form.envFile.trim();
    if (file === "") return "pg-console.formMissingEnvFile";
    credential = { kind: "env", file, ...(form.envKey.trim() === "" ? {} : { key: form.envKey.trim() }) };
  } else if (form.password !== "" || form.id === undefined) {
    credential = { kind: "inline", password: form.password };
  }
  return {
    ...(form.id === undefined ? {} : { id: form.id }),
    label,
    host,
    port,
    user,
    ssl: form.ssl,
    ...(credential === undefined ? {} : { credential }),
  };
}

/** The entry form's state. */
export interface EntryFormState {
  readonly id?: string;
  readonly instanceId: string;
  readonly database: string;
  readonly label: string;
  readonly readOnly: boolean;
  readonly searchPath: string;
}

/** A blank entry form for one instance. */
export function emptyEntryForm(instanceId: string): EntryFormState {
  return { instanceId, database: "", label: "", readOnly: false, searchPath: "" };
}

/** Turn a stored entry into an editable form. */
export function entryFormOf(entry: WireEntry): EntryFormState {
  return {
    id: entry.id,
    instanceId: entry.instanceId,
    database: entry.database,
    label: entry.label ?? "",
    readOnly: entry.readOnly,
    searchPath: entry.searchPath ?? "",
  };
}

/** Validate an entry form into a save request. */
export function entryRequestOf(form: EntryFormState): EntrySaveRequest | CopyKey {
  const database = form.database.trim();
  if (database === "") return "pg-console.formMissingDatabase";
  return {
    ...(form.id === undefined ? {} : { id: form.id }),
    instanceId: form.instanceId,
    database,
    ...(form.label.trim() === "" ? {} : { label: form.label.trim() }),
    readOnly: form.readOnly,
    ...(form.searchPath.trim() === "" ? {} : { searchPath: form.searchPath.trim() }),
  };
}

/** Whether a body is the domain-error envelope. */
export function isDomainError(value: unknown): value is DomainErrorResponse {
  return typeof value === "object" && value !== null && (value as { ok?: unknown }).ok === false;
}

/**
 * One sentence for a binding answer.
 * @param binding - the resolve answer, or undefined while loading.
 * @param t - translator.
 * @returns the sentence under the registry.
 */
export function bindingSentence(binding: BindingResolveResponse | undefined, t: Translate): string {
  if (binding === undefined) return t("pg-console.bindingLoading");
  if (binding.reason === "no-session") return t("pg-console.bindingNoSession");
  if (binding.entryId === null) return t("pg-console.bindingNone");
  const source = binding.source === "override" ? t("pg-console.bindingOverride") : t("pg-console.bindingWorkspace");
  return t("pg-console.bindingLine", { source, entryId: binding.entryId });
}

/**
 * A masked credential summary; never contains a password.
 * @param instance - the wire instance.
 * @param t - translator.
 * @returns the summary line.
 */
export function credentialSentence(instance: WireInstance, t: Translate): string {
  if (instance.credential.kind === "env") {
    return t("pg-console.credentialEnv", { key: instance.credential.key ?? "DATABASE_URL", file: instance.credential.file ?? "" });
  }
  return instance.credential.hasPassword ? t("pg-console.credentialInline") : t("pg-console.credentialInlineEmpty");
}

/**
 * Describe a domain error for the reader.
 *
 * Gateway codes get a sentence that says what to do next; a PG error keeps its
 * server message verbatim as evidence and puts the SQLSTATE in front, because
 * 28P01 against a registered instance is the credential case the reader must
 * recognise.
 * @param error - the error envelope.
 * @param t - translator.
 * @returns the sentence.
 */
export function describeDomainError(error: DomainErrorResponse["error"], t: Translate): string {
  if (error.kind === "pg") {
    const state = error.sqlState ?? "";
    if (state === "28P01" || state === "28000") {
      return t("pg-console.errorCredential", { state, message: error.message });
    }
    return t("pg-console.errorPg", { state, message: error.message });
  }
  switch (error.code) {
    case "env-file-not-found":
      return t("pg-console.errorEnvFile", { message: error.message });
    case "env-parse-failed":
      return t("pg-console.errorEnvParse", { message: error.message });
    case "instance-not-found":
      return t("pg-console.errorInstanceNotFound", { message: error.message });
    case "entry-not-found":
      return t("pg-console.errorEntryNotFound", { message: error.message });
    case "driver-unavailable":
      return t("pg-console.errorDriver", { message: error.message });
    case "maintenance-db-unavailable":
      return t("pg-console.errorMaintenance", { message: error.message });
    case "connect-failed":
      return t("pg-console.errorConnect", { message: error.message });
    default:
      return error.message;
  }
}
