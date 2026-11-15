/**
 * The tag table: which lezer tags belong to which palette role.
 *
 * CodeMirror's highlighter is the one consumer that cannot work from CSS alone —
 * it needs the `Tag` objects — so the mapping lives here, next to the palette it
 * feeds. The same object is used by the editor (`syntaxHighlighting`) and by the
 * line tokenizer (`highlightTree`), which is what makes a diff row and a file
 * pane colour a keyword identically.
 */
import { HighlightStyle } from "@codemirror/language";
import { tags, type Tag } from "@lezer/highlight";

import { SYNTAX_ROLES, tokenClass } from "./palette.ts";

/**
 * Which tags each role paints, in tag-priority order.
 *
 * `comment` is the parent of line and block comments, so listing it covers both;
 * the explicit children are kept anyway because a future upstream split should
 * not silently drop half the role.
 */
const ROLE_TAGS: Readonly<Record<string, readonly Tag[]>> = Object.freeze({
  keyword: [tags.keyword, tags.modifier, tags.operatorKeyword],
  string: [tags.string, tags.special(tags.string), tags.regexp],
  number: [tags.number, tags.bool, tags.null, tags.atom],
  comment: [tags.comment, tags.lineComment, tags.blockComment],
  function: [tags.function(tags.variableName), tags.function(tags.propertyName)],
  type: [tags.typeName, tags.className, tags.namespace, tags.tagName],
  property: [tags.propertyName, tags.attributeName],
  heading: [tags.heading, tags.strong],
  link: [tags.link, tags.url],
  invalid: [tags.invalid],
});

/**
 * The highlighter both renderers share.
 *
 * Class specs rather than inline styles, so the palette stays a stylesheet the
 * consumer owns: CodeMirror emits `<span class="hl-syn-keyword">` and the panel's
 * own `--<prefix>-syn-*` variables decide the colour. Inline colour values would
 * work in the editor and be unusable in a diff, where there is no editor.
 */
export const SYNTAX_HIGHLIGHT = HighlightStyle.define(
  SYNTAX_ROLES.map(role => {
    const tag = ROLE_TAGS[role.id];
    if (tag === undefined) throw new Error(`dsh-text-highlight: role ${role.id} has no tag mapping`);
    return {
      tag,
      class: tokenClass(role.id),
      ...(role.italic === true ? { fontStyle: "italic" } : {}),
      ...(role.weight === undefined ? {} : { fontWeight: role.weight }),
      ...(role.underline === true ? { textDecoration: "underline" } : {}),
    };
  }),
);
