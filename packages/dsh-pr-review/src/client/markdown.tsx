/**
 * A small markdown renderer for a pull description, riding in the detail chunk.
 *
 * The startup bundle may not carry a markdown parser (the 48KB budget is for the
 * queue and the file list), so this lives beside the diff body and is fetched
 * only when a pull is selected. It is deliberately modest: headings, fenced
 * code, lists, quotes, rules and paragraphs, with inline code, emphasis and
 * links. That covers a PR description without pulling a full CommonMark engine
 * into a panel that only reads one.
 *
 * Safety is structural, not sanitised after the fact: nothing is ever written as
 * raw HTML, and a link is only clickable when its destination is http(s). A
 * `javascript:` or `data:` destination renders as its text, so a description
 * cannot smuggle an active URL into the panel.
 */
import { Fragment, type ReactElement, type ReactNode } from "react";

/** The heading level a markdown `#` count maps to; the meta title is already h3. */
function headingTag(level: number): "h4" | "h5" | "h6" {
  if (level <= 1) return "h4";
  if (level === 2) return "h5";
  return "h6";
}

/** One inline span pattern: code, bold, italic (both spellings), or a link. */
const INLINE = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(_[^_]+_)|(\[[^\]]+\]\([^)\s]+\))/gu;

/**
 * Render one line's inline markup as React nodes.
 * @param text - the raw inline text.
 * @returns the nodes, plain text between recognised spans.
 */
export function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let key = 0;
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(text.slice(cursor, index));
    const whole = match[0];
    if (whole.startsWith("`")) {
      nodes.push(<code key={key++} data-rm="md-code-inline">{whole.slice(1, -1)}</code>);
    } else if (whole.startsWith("**")) {
      nodes.push(<strong key={key++}>{whole.slice(2, -2)}</strong>);
    } else if (whole.startsWith("*") || whole.startsWith("_")) {
      nodes.push(<em key={key++}>{whole.slice(1, -1)}</em>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/u.exec(whole);
      const label = link?.[1] ?? whole;
      const href = link?.[2] ?? "";
      if (/^https?:\/\//u.test(href)) {
        nodes.push(
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer" data-rm="md-link">
            {label}
          </a>,
        );
      } else {
        // A non-http destination is shown as text, never as an active link.
        nodes.push(label);
      }
    }
    cursor = index + whole.length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

/** A run of consecutive lines that form one block. */
function isListItem(line: string): boolean {
  return /^\s*([-*+]|\d+\.)\s+/u.test(line);
}

/**
 * Render a markdown string as a fragment of block elements.
 * @param text - the pull description.
 * @returns the blocks; an empty string renders nothing.
 */
export function Markdown({ text }: { readonly text: string }): ReactElement {
  const lines = text.replace(/\r\n?/gu, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;
  let key = 0;

  while (index < lines.length) {
    const line = lines[index] ?? "";

    // Fenced code: everything up to the closing fence is literal text.
    const fence = /^\s*(```|~~~)/u.exec(line);
    if (fence !== null) {
      const marker = fence[1] ?? "```";
      const body: string[] = [];
      index += 1;
      while (index < lines.length && !(lines[index] ?? "").trimStart().startsWith(marker)) {
        body.push(lines[index] ?? "");
        index += 1;
      }
      index += 1; // skip the closing fence (or the end of input)
      blocks.push(
        <pre key={key++} data-rm="md-code">
          <code>{body.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    if (line.trim() === "") {
      index += 1;
      continue;
    }

    const heading = /^(#{1,6})\s+(.*)$/u.exec(line);
    if (heading !== null) {
      const Tag = headingTag((heading[1] ?? "#").length);
      blocks.push(<Tag key={key++} data-rm="md-heading">{renderInline(heading[2] ?? "")}</Tag>);
      index += 1;
      continue;
    }

    if (/^\s*(---+|\*\*\*+|___+)\s*$/u.test(line)) {
      blocks.push(<hr key={key++} data-rm="md-hr" />);
      index += 1;
      continue;
    }

    if (/^\s*>/u.test(line)) {
      const quoted: string[] = [];
      while (index < lines.length && /^\s*>/u.test(lines[index] ?? "")) {
        quoted.push((lines[index] ?? "").replace(/^\s*>\s?/u, ""));
        index += 1;
      }
      blocks.push(<blockquote key={key++} data-rm="md-quote">{renderInline(quoted.join(" "))}</blockquote>);
      continue;
    }

    if (isListItem(line)) {
      const ordered = /^\s*\d+\./u.test(line);
      const items: string[] = [];
      while (index < lines.length && isListItem(lines[index] ?? "")) {
        items.push((lines[index] ?? "").replace(/^\s*([-*+]|\d+\.)\s+/u, ""));
        index += 1;
      }
      const ListTag = ordered ? "ol" : "ul";
      blocks.push(
        <ListTag key={key++} data-rm="md-list">
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ListTag>,
      );
      continue;
    }

    // A paragraph: consecutive lines that are none of the above, soft-wrapped.
    const paragraph: string[] = [];
    while (
      index < lines.length &&
      (lines[index] ?? "").trim() !== "" &&
      !/^\s*(```|~~~|#{1,6}\s|>|([-*+]|\d+\.)\s)/u.test(lines[index] ?? "") &&
      !/^\s*(---+|\*\*\*+|___+)\s*$/u.test(lines[index] ?? "")
    ) {
      paragraph.push(lines[index] ?? "");
      index += 1;
    }
    blocks.push(<p key={key++} data-rm="md-para">{renderInline(paragraph.join(" "))}</p>);
  }

  return <Fragment>{blocks}</Fragment>;
}
