/**
 * The typescriptreact language chunk.
 *
 * TypeScript with JSX, matching the catalogue row for .tsx.
 *
 * The editor is mounted here, in this bundle, because a grammar cannot cross a
 * chunk boundary: each chunk inlines its own CodeMirror core, so an extension
 * built elsewhere fails the host's identity check. See ../mount.tsx.
 */
import { javascript } from "@codemirror/lang-javascript";
import type { Extension } from "@codemirror/state";

import type { LanguageHandle, LanguageMountOptions, TokenSpan } from "../contract.ts";
import { highlightLines } from "../lines.ts";
import { mountReadOnly } from "../mount.tsx";

/** Diagnostic marker; the build asserts it survives minification. */
export const renderer = "typescriptreact" as const;

/**
 * The grammar this block draws.
 *
 * One factory for both surfaces: the editor below and the diff tokenizer at the
 * bottom build the same extension, so a file cannot be coloured by one grammar
 * in the file pane and another in a review.
 */
function grammar(): Extension {
  return javascript({ typescript: true, jsx: true });
}

export function mount(host: HTMLElement, options: LanguageMountOptions, _id?: string): LanguageHandle {
  return mountReadOnly(host, options, grammar());
}

export function tokenize(text: string, _id?: string): readonly (readonly TokenSpan[])[] {
  return highlightLines(text, grammar());
}
