/**
 * The row renderer.
 *
 * Only two things are stateful: which rows are expanded, and nothing else. The
 * visible rows are derived from that set and the row tree on every render
 * (`visibleRows`), so there is no second copy of the tree to keep in sync and no
 * store to subscribe to. That is the whole of the "de-MobX" change on the view
 * side; the stylesheet and the row vocabulary are kept from the vendored
 * inspector.
 *
 * The renderer deliberately knows nothing about where rows came from. The REPL,
 * the data grid and the standalone preview all hand it the same tree.
 */
import { useMemo, useState } from "react";

import { bindCopy, type Translate } from "../copy.ts";
import {
  collectExpanded,
  isContainer,
  ItemType,
  toggleExpanded,
  visibleRows,
  type ContainerItem,
  type Item,
  type ScalarItem,
} from "./items.ts";

/** Longest scalar string drawn before truncation. */
const SCALAR_LIMIT = 240;

/** Longest byte prefix drawn before truncation. */
const BYTES_LIMIT = 32;

export interface InspectorProps {
  /** Root row; usually the array returned by `buildResult`. */
  root: Item;
  /** Levels opened on first paint; the root counts as level 0. */
  initialExpandDepth?: number;
  /** Translator for the two affordance labels and the item count. */
  t?: Translate;
  /** Extra class on the wrapping element. */
  className?: string;
}

/** Escape a string for display between single quotes, as the source did. */
function quote(value: string): string {
  const escaped = value.replace(/\\/gu, "\\\\").replace(/'/gu, "\\'");
  return escaped.length > SCALAR_LIMIT ? `${escaped.slice(0, SCALAR_LIMIT)}…` : escaped;
}

/** Render a byte buffer as a PostgreSQL-style `\x` literal. */
function bytesText(value: unknown): string {
  if (value instanceof Uint8Array) {
    const hex = [...value.slice(0, BYTES_LIMIT)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    return `\\x${hex}${value.length > BYTES_LIMIT ? "…" : ""}`;
  }
  const text = String(value);
  return text.length > SCALAR_LIMIT ? `${text.slice(0, SCALAR_LIMIT)}…` : text;
}

/** The wire's timestamptz spelling: ISO 8601, UTC, seconds plus optional fraction. */
const ISO_UTC = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/u;

const pad = (value: number, width = 2): string => String(value).padStart(width, "0");

/**
 * Render a temporal value for the reader's own clock.
 *
 * The wire carries `timestamptz` as ISO 8601 UTC (ticket 03: the instant is
 * preserved, not the server's local spelling), so the panel is where it becomes
 * local again: the browser knows the reader's zone and the host does not. A
 * `timestamp` (no zone) arrives as PostgreSQL printed it and is passed through
 * untouched, because re-reading it as a local Date would shift it.
 * @param value - the cell value.
 * @returns the display text.
 */
export function temporalText(value: unknown): string {
  const text = String(value);
  if (!ISO_UTC.test(text)) return text;
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return text;
  const millis = date.getMilliseconds();
  const fraction = millis === 0 ? "" : `.${pad(millis, 3)}`;
  return `${String(date.getFullYear())}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}${fraction}`;
}

/**
 * The text a scalar row shows.
 *
 * `bigint` and `numeric` carry an `n` suffix because PostgreSQL hands both over
 * as strings to keep every digit; without the suffix they would be
 * indistinguishable from text at a glance.
 * @param item - the scalar row.
 * @returns the display text.
 */
export function scalarText(item: ScalarItem): string {
  switch (item.valueKind) {
    case "null":
      return "NULL";
    case "boolean":
      return item.value === true ? "true" : "false";
    case "bigint":
      return `${String(item.value)}n`;
    case "bytes":
      return bytesText(item.value);
    case "string":
      return `'${quote(String(item.value))}'`;
    case "temporal":
      return temporalText(item.value);
    case "truncated": {
      const truncation = item.truncation;
      if (truncation === undefined) return String(item.value);
      // The head is a literal prefix of the original display text. Text is
      // quoted like every other string; a byte or jsonb head is shown raw.
      return truncation.kind === "text" ? `'${truncation.head}…'` : `${truncation.head}…`;
    }
    case "numeric":
    case "number":
    case "vector":
    case "unknown":
      return String(item.value);
  }
}

/** A collapsed container's one-line summary. */
function collapsedBody(item: ContainerItem, t: Translate) {
  return (
    <>
      <span className="pgc-bracket">
        {item.open}…{item.close}
      </span>
      <span className="pgc-count">{t("pg-console.items", { count: item.entries.length })}</span>
    </>
  );
}

/** What a row shows after its label. */
function rowBody(item: Item, expanded: boolean, t: Translate) {
  if (isContainer(item)) {
    if (expanded) return <span className="pgc-bracket">{item.open}</span>;
    return collapsedBody(item, t);
  }
  if (item.type === ItemType.Other) return <span className="pgc-bracket">{item.text}</span>;
  if (item.valueKind === "truncated" && item.truncation !== undefined) {
    return (
      <>
        <span className="pgc-trunc-badge">
          {item.truncation.kind === "text"
            ? t("pg-console.truncatedChars", { full: item.truncation.full })
            : t("pg-console.truncatedBytes", { full: item.truncation.full })}
        </span>
        <span className="pgc-scalar pgc-scalar-truncated" data-pgc-truncated-cell="">
          {scalarText(item)}
        </span>
      </>
    );
  }
  return <span className={`pgc-scalar pgc-scalar-${item.valueKind}`}>{scalarText(item)}</span>;
}

/**
 * Render a result tree as an expandable row list.
 * @param props - tree, initial depth, translator.
 * @returns the tree element.
 */
export function Inspector({ root, initialExpandDepth = 2, t = bindCopy("zh"), className }: InspectorProps) {
  const [expanded, setExpanded] = useState<Set<string>>(() => collectExpanded(root, initialExpandDepth));
  const rows = useMemo(() => visibleRows(root, expanded), [root, expanded]);

  return (
    <div className={className === undefined ? "pgc-inspector" : `pgc-inspector ${className}`} role="tree">
      {rows.map(item => {
        const container = isContainer(item);
        const open = container && expanded.has(item.id);
        return (
          <div
            key={item.id}
            className="pgc-row"
            role="treeitem"
            aria-level={item.depth + 1}
            {...(container ? { "aria-expanded": open } : {})}
            data-pgc-row-id={item.id}
            data-pgc-kind={String(item.type)}
            style={{ paddingLeft: `${String(item.depth * 16)}px` }}
          >
            {container ? (
              <button
                type="button"
                className="pgc-row-arrow"
                aria-label={open ? t("pg-console.collapse") : t("pg-console.expand")}
                data-pgc-toggle={item.id}
                onClick={() => setExpanded(current => toggleExpanded(current, item.id))}
              >
                {open ? "▾" : "▸"}
              </button>
            ) : (
              <span className="pgc-row-arrow pgc-row-arrow-empty" aria-hidden="true" />
            )}
            {item.label === undefined ? null : (
              <span className="pgc-row-label">
                {item.label}
                <span className="pgc-row-sep">: </span>
              </span>
            )}
            <span className="pgc-row-body">{rowBody(item, open, t)}</span>
            {item.comma ? <span className="pgc-row-comma">,</span> : null}
          </div>
        );
      })}
    </div>
  );
}
