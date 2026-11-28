/**
 * The viewer registry: one entry per PostgreSQL value family.
 *
 * Ticket 07's contract is a registry keyed by type, not a switch inside the
 * cell renderer: the grid asks for a summary, the drawer asks for a detail,
 * and both come from the same entry. The six entries the slice ships are text,
 * hex (bytea), json (object/array/scalar, typeof-dispatched), vector, array
 * (text[] and friends) and time (timestamptz/date).
 *
 * The JSON viewer's tree is the one place a cell can be large enough to hurt:
 * `chat_messages.payload` reaches 2.4 MB. Nodes are collapsed by default below
 * the root, and an array shows 50 entries at a time, so expanding is a choice
 * with a visible cost rather than an accident. The flat array and vector faces
 * paginate the same way, and an array too large for a useful literal prints a
 * note instead of megabytes of text.
 */
import { useState, type ComponentType, type ReactNode } from "react";

import type { Translate } from "../copy.ts";
import {
  bareType,
  byteaLength,
  formatBytes,
  formatLocalTime,
  jsonKind,
  jsonPreview,
  pgArrayLiteral,
  vectorSummary,
  type ColumnMeta,
  type ViewerId,
} from "./model.ts";

/** Props shared by both faces of a viewer. */
export interface ViewerCellProps {
  readonly value: unknown;
  readonly column: ColumnMeta;
  readonly t: Translate;
}

/** One registry entry. */
export interface ViewerDefinition {
  readonly id: ViewerId;
  readonly Summary: ComponentType<ViewerCellProps>;
  readonly Detail: ComponentType<ViewerCellProps>;
}

const registry = new Map<ViewerId, ViewerDefinition>();

/** Register (or replace) one viewer. */
export function registerViewer(definition: ViewerDefinition): void {
  registry.set(definition.id, definition);
}

/** The viewer for one id; the text viewer is the fallback. */
export function viewerFor(id: ViewerId): ViewerDefinition {
  const found = registry.get(id) ?? registry.get("text");
  if (found === undefined) throw new Error("the text viewer must be registered");
  return found;
}

/** The ids this build registers, for the contract test and the drawer. */
export function registeredViewerIds(): ViewerId[] {
  return [...registry.keys()];
}

/** How many array entries the tree shows before "show more". */
const ARRAY_PAGE = 50;

/** The flat array/vector faces show this many rows at a time. */
const ARRAY_DETAIL_PAGE = 100;
const VECTOR_DETAIL_PAGE = 1024;

/** Above this many elements an array's PostgreSQL literal stops being useful. */
const MAX_LITERAL_ITEMS = 1000;

/** Larger text/detail values stop being worth rendering in full. */
const MAX_DETAIL_CHARS = 200_000;

/** Hex dump budget (bytes) before the drawer says it is showing a prefix. */
const MAX_HEX_DUMP_BYTES = 16 * 1024;

/** A leaf value in the JSON tree. */
function JsonLeaf({ value }: { value: unknown }): ReactNode {
  const kind = jsonKind(value);
  if (kind === "null") return <span className="pgc-json-null">null</span>;
  if (kind === "string") return <span className="pgc-json-string">{JSON.stringify(value)}</span>;
  if (kind === "boolean") return <span className="pgc-json-boolean">{String(value)}</span>;
  return <span className="pgc-json-number">{String(value)}</span>;
}

/** One collapsible JSON node; `data-pgc-node` is what the browser counts. */
function JsonNode({ label, value, depth, t }: { label?: string; value: unknown; depth: number; t: Translate }) {
  const kind = jsonKind(value);
  const container = kind === "object" || kind === "array";
  const entries: Array<readonly [string, unknown]> = container
    ? Array.isArray(value)
      ? value.map((item, index) => [String(index), item] as const)
      : Object.entries(value as Record<string, unknown>)
    : [];
  const [open, setOpen] = useState(depth === 0);
  const [limit, setLimit] = useState(ARRAY_PAGE);
  const shown = entries.slice(0, limit);

  return (
    <div className="pgc-json-node" data-pgc-node={kind} data-pgc-node-depth={String(depth)}>
      <div className="pgc-json-line">
        {container && entries.length > 0 ? (
          <button
            type="button"
            className="pgc-json-toggle"
            data-pgc-json-toggle={open ? "open" : "closed"}
            aria-expanded={open}
            aria-label={label ?? kind}
            onClick={() => setOpen(current => !current)}
          >
            {open ? "▾" : "▸"}
          </button>
        ) : (
          <span className="pgc-json-toggle" aria-hidden="true" />
        )}
        {label === undefined ? null : <span className="pgc-json-key">{label}</span>}
        {container ? <span className="pgc-json-preview">{jsonPreview(value)}</span> : <JsonLeaf value={value} />}
      </div>
      {container && open ? (
        <div className="pgc-json-children">
          {shown.map(([key, child]) => (
            <JsonNode key={key} label={kind === "array" ? `[${key}]` : key} value={child} depth={depth + 1} t={t} />
          ))}
          {entries.length > limit ? (
            <button
              type="button"
              className="pgc-button pgc-json-more"
              data-pgc-json-more=""
              onClick={() => setLimit(current => current + ARRAY_PAGE)}
            >
              {t("pg-console.dataShowMore", { count: entries.length - limit })}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** The collapsible tree for one JSON document. */
export function JsonTree({ value, t }: { value: unknown; t: Translate }) {
  return (
    <div className="pgc-json-tree" data-pgc-json-tree="">
      <JsonNode value={value} depth={0} t={t} />
    </div>
  );
}

/** The plain text face: preformatted, capped at a size a DOM can carry. */
function TextDetail({ value, column, t }: ViewerCellProps) {
  const text = value === null || value === undefined ? "NULL" : typeof value === "string" ? value : JSON.stringify(value, null, 2);
  const full = text ?? "";
  const shown = full.length > MAX_DETAIL_CHARS ? `${full.slice(0, MAX_DETAIL_CHARS)}\n…` : full;
  return (
    <div data-pgc-detail="text">
      {column.enumLabels === undefined ? null : (
        <p className="pgc-drawer-meta" data-pgc-enum-label="">
          {column.enumLabels.join(", ")}
        </p>
      )}
      <pre className="pgc-detail-text">{shown}</pre>
      {full.length > MAX_DETAIL_CHARS ? (
        <p className="pgc-diagnostic">{t("pg-console.dataDetailCapped", { shown: MAX_DETAIL_CHARS, full: full.length })}</p>
      ) : null}
    </div>
  );
}

/** Convert one byte to its two hex digits. */
function hexByte(value: number): string {
  return value.toString(16).padStart(2, "0");
}

/** A bytea hex dump: offset, hex pairs, ASCII. */
function HexDetail({ value, t }: ViewerCellProps) {
  const hex = typeof value === "string" ? value : "";
  const body = hex.startsWith("\\x") ? hex.slice(2) : hex;
  const total = Math.floor(body.length / 2);
  const budget = Math.min(total, MAX_HEX_DUMP_BYTES);
  const lines: string[] = [];
  for (let offset = 0; offset < budget; offset += 16) {
    const end = Math.min(offset + 16, budget);
    const bytes: number[] = [];
    for (let index = offset; index < end; index += 1) bytes.push(Number.parseInt(body.slice(index * 2, index * 2 + 2), 16));
    const hexPart = bytes.map(hexByte).join(" ").padEnd(16 * 3 - 1, " ");
    const ascii = bytes.map(byte => (byte >= 32 && byte < 127 ? String.fromCharCode(byte) : ".")).join("");
    lines.push(`${offset.toString(16).padStart(8, "0")}  ${hexPart}  ${ascii}`);
  }
  return (
    <div data-pgc-detail="hex" data-pgc-hex-bytes={String(total)}>
      <pre className="pgc-detail-hex">{lines.join("\n")}</pre>
      {total > budget ? (
        <p className="pgc-diagnostic">{t("pg-console.dataHexPrefix", { shown: formatBytes(budget), full: formatBytes(total) })}</p>
      ) : null}
    </div>
  );
}

/** The JSON face: a string scalar is text, everything else is a tree. */
function JsonDetail(props: ViewerCellProps) {
  if (jsonKind(props.value) === "string") {
    return (
      <div data-pgc-detail="json-string">
        <TextDetail {...props} />
      </div>
    );
  }
  return (
    <div data-pgc-detail="json">
      <JsonTree value={props.value} t={props.t} />
    </div>
  );
}

/** The vector face: the dimension count and every number. */
function VectorDetail({ value, t }: ViewerCellProps) {
  const numbers = Array.isArray(value) ? value.filter((item): item is number => typeof item === "number") : [];
  const summary = vectorSummary(numbers);
  const [limit, setLimit] = useState(VECTOR_DETAIL_PAGE);
  return (
    <div data-pgc-detail="vector" data-pgc-vector-dims={String(summary.dims)}>
      <p className="pgc-drawer-meta">{t("pg-console.dataVectorDims", { count: summary.dims })}</p>
      <div className="pgc-vector-values">
        {numbers.slice(0, limit).map((item, index) => (
          <span key={String(index)} className="pgc-vector-value" data-pgc-vector-index={String(index)}>
            {item}
          </span>
        ))}
      </div>
      {numbers.length > limit ? (
        <button type="button" className="pgc-button" data-pgc-action="vector-more" onClick={() => setLimit(current => current + VECTOR_DETAIL_PAGE)}>
          {t("pg-console.dataShowMore", { count: numbers.length - limit })}
        </button>
      ) : null}
    </div>
  );
}

/** The array face: elements plus the PostgreSQL literal to compare against. */
function ArrayDetail({ value, column, t }: ViewerCellProps) {
  const values = Array.isArray(value) ? value : [];
  const [limit, setLimit] = useState(ARRAY_DETAIL_PAGE);
  return (
    <div data-pgc-detail="array" data-pgc-array-items={String(values.length)}>
      <p className="pgc-drawer-meta">
        {column.formatType ?? column.typeName} · {t("pg-console.dataArrayItems", { count: values.length })}
      </p>
      <ul className="pgc-array-values">
        {values.slice(0, limit).map((item, index) => (
          <li key={String(index)} data-pgc-array-index={String(index)}>
            {item === null ? <span className="pgc-json-null">NULL</span> : String(item)}
          </li>
        ))}
      </ul>
      {values.length > limit ? (
        <button type="button" className="pgc-button" data-pgc-action="array-more" onClick={() => setLimit(current => current + ARRAY_DETAIL_PAGE)}>
          {t("pg-console.dataShowMore", { count: values.length - limit })}
        </button>
      ) : null}
      <p className="pgc-drawer-meta">{t("pg-console.dataPgLiteral")}</p>
      {values.length > MAX_LITERAL_ITEMS ? (
        <p className="pgc-diagnostic" data-pgc-literal-omitted="">
          {t("pg-console.dataLiteralOmitted", { count: values.length })}
        </p>
      ) : (
        <code className="pgc-array-literal" data-pgc-pg-literal="">
          {pgArrayLiteral(values)}
        </code>
      )}
    </div>
  );
}

/** The time face: the server's UTC instant and the browser's local spelling. */
function TimeDetail({ value, column, t }: ViewerCellProps) {
  const text = typeof value === "string" ? value : value === null ? "NULL" : String(value);
  const isInstant = typeof value === "string" && !Number.isNaN(new Date(value).getTime());
  return (
    <div data-pgc-detail="time" data-pgc-time-type={bareType(column.formatType ?? column.typeName)}>
      <p className="pgc-drawer-meta">{t("pg-console.dataTimeUtc")}</p>
      <code className="pgc-time-value">{text}</code>
      {isInstant ? (
        <>
          <p className="pgc-drawer-meta">{t("pg-console.dataTimeLocal")}</p>
          <code className="pgc-time-value" data-pgc-time-local="">
            {formatLocalTime(text)}
          </code>
        </>
      ) : null}
    </div>
  );
}

/** The grid's summary face; one line and a badge is the whole contract. */
function TextSummary({ value, column }: ViewerCellProps) {
  if (column.enumLabels !== undefined && typeof value === "string") {
    return (
      <span className="pgc-enum-label" data-pgc-enum={value}>
        {value}
      </span>
    );
  }
  return <span className="pgc-cell-text">{value === null || value === undefined ? "NULL" : String(value)}</span>;
}

function HexSummary({ value }: ViewerCellProps) {
  if (typeof value !== "string") return <span className="pgc-cell-text">{String(value)}</span>;
  return (
    <span className="pgc-cell-hex" data-pgc-hex-prefix="">
      {value.slice(0, 18)}
      {value.length > 18 ? "…" : ""}
    </span>
  );
}

function JsonSummary({ value }: ViewerCellProps) {
  const kind = jsonKind(value);
  if (kind === "object") {
    const keys = Object.keys(value as Record<string, unknown>);
    return <span className="pgc-cell-json">{`{ ${keys.slice(0, 3).join(", ")}${keys.length > 3 ? ", …" : ""} }`}</span>;
  }
  if (kind === "array") {
    const items = value as unknown[];
    return <span className="pgc-cell-json">{`[ ${String(items.length)} ]`}</span>;
  }
  return <span className="pgc-cell-text">{typeof value === "string" ? value : String(value)}</span>;
}

function VectorSummaryCell({ value }: ViewerCellProps) {
  const summary = Array.isArray(value) ? vectorSummary(value) : { dims: 0, head: "" };
  return <span className="pgc-cell-vector">{`[${summary.head}${summary.dims > 3 ? ", …" : ""}]`}</span>;
}

function ArraySummaryCell({ value }: ViewerCellProps) {
  const values = Array.isArray(value) ? value : [];
  return <span className="pgc-cell-array">{`[${values.slice(0, 3).map(item => (item === null ? "NULL" : String(item))).join(", ")}${values.length > 3 ? ", …" : ""}]`}</span>;
}

function TimeSummaryCell({ value }: ViewerCellProps) {
  return <span className="pgc-cell-time">{typeof value === "string" ? formatLocalTime(value) : String(value)}</span>;
}

registerViewer({ id: "text", Summary: TextSummary, Detail: TextDetail });
registerViewer({ id: "hex", Summary: HexSummary, Detail: HexDetail });
registerViewer({ id: "json", Summary: JsonSummary, Detail: JsonDetail });
registerViewer({ id: "vector", Summary: VectorSummaryCell, Detail: VectorDetail });
registerViewer({ id: "array", Summary: ArraySummaryCell, Detail: ArrayDetail });
registerViewer({ id: "time", Summary: TimeSummaryCell, Detail: TimeDetail });

/** Whether a bytea value's size can be shown without loading it. */
export function hexSizeBadge(value: unknown): string | undefined {
  return typeof value === "string" ? formatBytes(byteaLength(value)) : undefined;
}
