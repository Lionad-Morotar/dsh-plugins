window.__ModuleLoader__.load({
  id: "dsh-review-map",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var se=Object.defineProperty;var nt=Object.getOwnPropertyDescriptor;var it=Object.getOwnPropertyNames;var dt=Object.prototype.hasOwnProperty;var ot=(e,t)=>{for(var r in t)se(e,r,{get:t[r],enumerable:!0})},st=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let d of it(t))!dt.call(e,d)&&d!==r&&se(e,d,{get:()=>t[d],enumerable:!(i=nt(t,d))||i.enumerable});return e};var lt=e=>st(se({},"__esModule",{value:!0}),e);var Mt={};ot(Mt,{apply:()=>Xe,boot:()=>Dt,clientPlugin:()=>Ye,default:()=>Tt,inject:()=>Ge});module.exports=lt(Mt);var O="dsh-review-map",le="conversation.view",K="review-map";var Q="review-map",ee="/review-map/api";function pe(e){return/^[0-9a-fA-F]{4,64}$/u.test(e)}var De="client.highlight.js",T=new Map,Te=null,_=null;function Me(e){Te=e}function pt(){if(_!==null)return _;let e=Te;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${O}: the loader require was not handed over`));let t=e.async(`./${De}`).then(r=>{let i=r;if(i===null||typeof i.languageOf!="function"||i.renderer!=="highlight")throw new Error(`${O}: chunk ${De} is not the highlighter`);return i.boot?.(e),i});return _=t,t.catch(()=>{_===t&&(_=null)}),t}function He(){return{async highlight(e,t){let r;try{r=await pt()}catch{return T}let i=r.languageOf(e,t.firstLine);if(i===null)return T;try{let d=await Promise.all(t.blocks.map(async n=>({old:n.old===""?[]:await r.tokenize(n.old,i),new:n.new===""?[]:await r.tokenize(n.new,i)}))),l=new Map;for(let n of t.lines){let m=d[n.block];m!==void 0&&l.set(n.key,(n.side==="old"?m.old:m.new)[n.line]??[])}return l}catch{return T}}}}var me={"review-map.tabTitle":"\u8BC4\u5BA1","review-map.repoFallback":"\u672A\u77E5\u4ED3\u5E93","review-map.scopeWorktree":"\u672A\u63D0\u4EA4","review-map.scopeBranch":"\u5206\u652F\u5BF9\u6BD4","review-map.scopeCommit":"\u63D0\u4EA4 {hash}","review-map.listEmptyCommit":"\u8BE5\u63D0\u4EA4\u6CA1\u6709\u6539\u52A8","review-map.refresh":"\u91CD\u65B0\u8BFB\u53D6","review-map.statLines":"\u6E90\u7801\u884C","review-map.statFiles":"\u6539\u52A8\u6587\u4EF6","review-map.statNewImports":"\u65B0\u589E\u5BFC\u5165","review-map.statDroppedImports":"\u4E22\u5931\u5BFC\u5165","review-map.indexPartial":"\u7D22\u5F15 {parsed}/{total}","review-map.unresolved":"\u2265{count} \u672A\u89E3\u6790\uFF08\u542B\u5916\u90E8\u4F9D\u8D56\uFF09","review-map.unresolvedHint":"\u5916\u90E8\u5305\u4E0E\u52A8\u6001 import \u8BA1\u5165\u6B64\u5904\uFF0C\u4E0D\u753B\u4F9D\u8D56\u8FB9\u3002","review-map.uncommitted":"\u672A\u63D0\u4EA4 {count}","review-map.listMetaWorktree":"\u672A\u63D0\u4EA4\u6539\u52A8","review-map.listMetaBranch":"\u5BF9\u6BD4 {base}","review-map.listSort":"\u6309\u53D8\u66F4\u91CF\u6392\u5E8F","review-map.listEmpty":"\u5DE5\u4F5C\u533A\u6CA1\u6709\u53D8\u66F4","review-map.listEmptyBranch":"\u4E0E\u57FA\u7EBF\u6CA1\u6709\u5DEE\u5F02","review-map.listEmptyToBranch":"\u67E5\u770B\u5206\u652F\u5BF9\u6BD4","review-map.renameHint":"\u539F\u8DEF\u5F84 {path}","review-map.markBinary":"\u4E8C\u8FDB\u5236","review-map.markUntracked":"\u672A\u8DDF\u8E2A","review-map.markConflicted":"\u51B2\u7A81","review-map.statusAdded":"\u65B0\u589E","review-map.statusModified":"\u4FEE\u6539","review-map.statusDeleted":"\u5220\u9664","review-map.statusRenamed":"\u91CD\u547D\u540D","review-map.statusCopied":"\u590D\u5236","review-map.statusTypeChanged":"\u7C7B\u578B\u53D8\u66F4","review-map.statusUntracked":"\u672A\u8DDF\u8E2A","review-map.statusConflicted":"\u51B2\u7A81","review-map.statusUnknown":"\u672A\u77E5","review-map.loading":"\u52A0\u8F7D\u4E2D","review-map.empty":"\u9009\u62E9\u4F1A\u8BDD\u540E\u52A0\u8F7D\u53D8\u66F4","review-map.emptyHint":"\u8BC4\u5BA1\u89C6\u56FE\u4F1A\u5728\u8FD9\u91CC\u6309\u53D8\u66F4\u8303\u56F4\u94FA\u5F00\u3002","review-map.detailClose":"\u5173\u95ED\u8BE6\u60C5","review-map.detailTruncated":"\u5DF2\u622A\u65AD","review-map.detailBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","review-map.detailUnknownSize":"\u672A\u77E5\u5927\u5C0F","review-map.detailEmpty":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","review-map.detailUntrackedDir":"\u672A\u8DDF\u8E2A\u76EE\u5F55\uFF1Agit \u628A\u6574\u4E2A\u76EE\u5F55\u6298\u53E0\u6210\u4E00\u884C\uFF0C\u5185\u5BB9\u4E0D\u9010\u6587\u4EF6\u5217\u51FA","review-map.detailErrorConflicted":"\u6587\u4EF6\u6709\u672A\u89E3\u51B3\u7684\u51B2\u7A81","review-map.detailErrorTooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u5DF2\u8DF3\u8FC7","review-map.detailErrorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.detailErrorBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","review-map.detailErrorUnknown":"\u8BFB\u53D6\u8BE5\u6587\u4EF6\u65F6\u51FA\u9519","review-map.errorNotARepo":"\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u662F git \u4ED3\u5E93","review-map.errorNoBase":"\u4ED3\u5E93\u6CA1\u6709\u53EF\u6BD4\u57FA\u7EBF","review-map.errorNoSession":"\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A","review-map.errorTooLarge":"\u53D8\u66F4\u592A\u5927\uFF0C\u65E0\u6CD5\u5B8C\u6574\u8BFB\u53D6","review-map.errorConflicted":"\u8BE5\u6587\u4EF6\u5904\u4E8E\u51B2\u7A81\u4E2D","review-map.errorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.errorUnknown":"\u8BFB\u53D6\u53D8\u66F4\u65F6\u51FA\u9519"},ce={"review-map.tabTitle":"Review","review-map.repoFallback":"Unknown repository","review-map.scopeWorktree":"Uncommitted","review-map.scopeBranch":"Branch","review-map.scopeCommit":"Commit {hash}","review-map.listEmptyCommit":"This commit has no changes","review-map.refresh":"Refresh","review-map.statLines":"Source lines","review-map.statFiles":"Files changed","review-map.statNewImports":"New imports","review-map.statDroppedImports":"Dropped imports","review-map.indexPartial":"indexed {parsed}/{total}","review-map.unresolved":"\u2265{count} unresolved (incl. external)","review-map.unresolvedHint":"External packages and dynamic imports are counted here and are not drawn as edges.","review-map.uncommitted":"{count} uncommitted","review-map.listMetaWorktree":"Uncommitted changes","review-map.listMetaBranch":"Against {base}","review-map.listSort":"Sorted by churn","review-map.listEmpty":"No changes in this workspace","review-map.listEmptyBranch":"No difference from the base","review-map.listEmptyToBranch":"Compare the branch","review-map.renameHint":"was {path}","review-map.markBinary":"binary","review-map.markUntracked":"untracked","review-map.markConflicted":"conflict","review-map.statusAdded":"added","review-map.statusModified":"modified","review-map.statusDeleted":"deleted","review-map.statusRenamed":"renamed","review-map.statusCopied":"copied","review-map.statusTypeChanged":"type changed","review-map.statusUntracked":"untracked","review-map.statusConflicted":"conflicted","review-map.statusUnknown":"unknown","review-map.loading":"Loading","review-map.empty":"Select a session to load its changes","review-map.emptyHint":"The review map will lay the change set out here.","review-map.detailClose":"Close the detail","review-map.detailTruncated":"Truncated","review-map.detailBinary":"Binary file, {size}","review-map.detailUnknownSize":"size unknown","review-map.detailEmpty":"This file has no diff to show","review-map.detailUntrackedDir":"Untracked directory: git folds it into one row and does not list its files","review-map.detailErrorConflicted":"This file has an unresolved conflict","review-map.detailErrorTooLarge":"This file is too large and was skipped","review-map.detailErrorUnreadable":"The read failed","review-map.detailErrorBadRequest":"This file cannot be read","review-map.detailErrorUnknown":"Something went wrong reading this file","review-map.errorNotARepo":"This directory is not a git repository","review-map.errorNoBase":"This repository has no baseline to compare against","review-map.errorNoSession":"This session has no workspace","review-map.errorTooLarge":"The change is too large to read in full","review-map.errorConflicted":"This file is in conflict","review-map.errorUnreadable":"The read failed","review-map.errorUnknown":"Something went wrong reading the changes"};var Le=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function mt(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function ct(e){return`hl-syn-${e}`}function Pe(e,t){let r=Le.map(d=>`  --${t}-syn-${d.id}: ${mt(d.id)};`),i=Le.map(d=>{let l=[`color: var(--${t}-syn-${d.id})`];return d.italic===!0&&l.push("font-style: italic"),d.weight!==void 0&&l.push(`font-weight: ${d.weight}`),d.underline===!0&&l.push("text-decoration: underline"),`${e} .${ct(d.id)} { ${l.join("; ")}; }`});return[`${e} {`,...r,"}","",...i,""].join(`
`)}var Ue="data-dsh-review-map",ut=`${Pe('[data-testid="review-map"]',"rm")}

[data-testid="review-map"] {
  position: relative;
  display: flex;
  flex-direction: column;
  /* The host only gives the conversation view a definite height when the panel
     declares itself a composer overlay (see the attribute in view.tsx). Without
     \`flex: 1 1 auto\` plus \`align-self: stretch\` the panel sits at its content
     height inside a column flex parent, and \`height: 100%\` then resolves
     against an auto parent. */
  flex: 1 1 auto;
  align-self: stretch;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  overflow: hidden;
  padding: 22px 26px calc(var(--dsh-composer-height, 140px) + 12px);
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-1, #ffffff);
  font-family: var(--dsh-font-sans, ui-sans-serif, system-ui, sans-serif);
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 1.45;

  /* The two state colours the list needs. Both are derived from host tokens so
     the light and dark palettes move them without a second block of rules. */
  --rm-add: var(--dsw-alias-state-success-primary, #1a7f37);
  --rm-del: var(--dsw-alias-state-error-primary, #cf222e);
  /* The diff's line backgrounds and gutter colours. Declared here so a theme can
     override them in one place; the values are mixed from the two state colours
     rather than used at full strength, because a solid green block behind every
     added line is unreadable in a dark theme. */
  --rm-add-bg: color-mix(in srgb, var(--rm-add) 14%, transparent);
  --rm-del-bg: color-mix(in srgb, var(--rm-del) 14%, transparent);
  --rm-add-fg: var(--rm-add);
  --rm-del-fg: var(--rm-del);
  --rm-mono: var(--dsh-font-mono, ui-monospace, SFMono-Regular, monospace);
  --rm-code: var(--dsh-code-font-size, 11px);
}

/* Header: identity, range, refresh. */
[data-testid="review-map"] [data-rm="header"] {
  flex: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
}

[data-testid="review-map"] [data-rm="title"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 17 / 14);
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="review-map"] [data-rm="repo-name"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="review-map"] [data-rm="head"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
  padding: 1px 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  white-space: nowrap;
}

[data-testid="review-map"] [data-rm="scope"] {
  display: inline-flex;
  gap: 2px;
  margin-left: auto;
}

[data-testid="review-map"] [data-rm="scope"] button,
[data-testid="review-map"] [data-rm="refresh"] {
  font: inherit;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-secondary, #6b655c);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  padding: 2px 8px;
  cursor: pointer;
}

[data-testid="review-map"] [data-rm="scope"] button[aria-pressed="true"] {
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
  border-color: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.16));
}

[data-testid="review-map"] [data-rm="refresh"]:disabled {
  opacity: 0.5;
  cursor: default;
}

/* Stats: two readings, side by side. */
[data-testid="review-map"] [data-rm="stats"] {
  flex: none;
  display: flex;
  gap: 10px;
  padding: 12px 0;
}

[data-testid="review-map"] [data-rm="stat"] {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 120px;
  padding: 8px 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
}

[data-testid="review-map"] [data-rm="stat-label"] {
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="review-map"] [data-rm="stat-value"] {
  font-family: var(--rm-mono);
  font-size: calc(var(--dsh-content-font-size, 14px) * 16 / 14);
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="review-map"] [data-rm="stat-add"] {
  color: var(--rm-add);
}

[data-testid="review-map"] [data-rm="stat-del"] {
  color: var(--rm-del);
}

[data-testid="review-map"] [data-rm="uncommitted"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

/* Split region: the list, and the panel beside it when one is open. */
[data-testid="review-map"] [data-rm="split"] {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
}

/* With the panel open the list keeps a readable minimum and the diff takes the
   larger share. Grid rather than flex because the two columns must not fight
   over a percentage. */
[data-testid="review-map"] [data-rm="split"][data-open="true"] {
  grid-template-columns: minmax(260px, 0.9fr) minmax(0, 1.1fr);
  gap: 14px;
}

/* A hovered row is lit without moving. */
[data-testid="review-map"] [data-testid="review-row"][data-hovered="true"] {
  background: var(--dsw-alias-bg-layer-3, rgba(0, 0, 0, 0.06));
}

/* The index annotations sit under their card's number: they qualify it rather
   than competing with it. */
[data-testid="review-map"] [data-rm="index-partial"],
[data-testid="review-map"] [data-rm="unresolved"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="review-map"] [data-rm="unresolved"] {
  color: var(--dsw-alias-state-warning-primary, #bf8700);
}

/* A narrow panel stacks instead of scrolling sideways: a two-column split at
   this width would leave the diff narrower than its line numbers. */
@media (max-width: 720px) {
  [data-testid="review-map"] [data-rm="split"],
  [data-testid="review-map"] [data-rm="split"][data-open="true"] {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-testid="review-map"] [data-rm="split"][data-open="true"] {
    grid-template-rows: minmax(120px, 0.8fr) minmax(0, 1.2fr);
  }
}

[data-testid="review-map"] [data-rm="list"] {
  min-height: 0;
  overflow-y: auto;
  /* No horizontal scroll: a long path is ellipsized, not panned. A review list
     that scrolls sideways hides the churn column, which is the column the sort
     is about. */
  overflow-x: hidden;
}

[data-testid="review-map"] [data-rm="list-meta"] {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 4px 0 8px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
}

[data-testid="review-map"] [data-rm="list-empty"] {
  margin: 24px 0;
  text-align: center;
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="review-map"] [data-rm="list-empty-action"] {
  display: block;
  margin: -12px auto 0;
  min-height: 28px;
  padding: 3px 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  cursor: pointer;
}

[data-testid="review-map"] [data-testid="review-row"] {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 3px 4px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

[data-testid="review-map"] [data-testid="review-row"]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.03));
}

[data-testid="review-map"] [data-rm="mark"] {
  flex: none;
  width: 1.2em;
  text-align: center;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="review-map"] [data-rm="mark"][data-status="added"] {
  color: var(--rm-add);
}

[data-testid="review-map"] [data-rm="mark"][data-status="deleted"] {
  color: var(--rm-del);
}

[data-testid="review-map"] [data-rm="mark"][data-status="conflicted"] {
  color: var(--dsw-alias-state-warning-primary, #bf8700);
}

[data-testid="review-map"] [data-rm="path"] {
  flex: 1 1 auto;
  min-width: 0;
  /* The ellipsis has to land on the path, not on the row: the row also holds the
     mark and the churn, and clipping it would cut the numbers off. */
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

[data-testid="review-map"] [data-rm="path-dir"] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="review-map"] [data-rm="path-name"] {
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="review-map"] [data-rm="path-name"].rm-struck {
  text-decoration: line-through;
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="review-map"] [data-testid="review-row"][data-deleted="true"] [data-rm="path-dir"] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
  opacity: 0.7;
}

[data-testid="review-map"] [data-rm="churn"] {
  flex: none;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, #6b655c);
  white-space: nowrap;
}

[data-testid="review-map"] [data-rm="churn"][data-note] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
  font-style: italic;
}

/* Detail panel: header, then a scrolling diff. */
[data-testid="review-map"] [data-rm="detail"] {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  overflow: hidden;
}

[data-testid="review-map"] [data-rm="detail-header"] {
  flex: none;
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 6px 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
}

[data-testid="review-map"] [data-rm="detail-path"] {
  flex: 1 1 auto;
  min-width: 0;
  /* The full path is the point of this header, so it wraps rather than being
     ellipsized: a truncated path in a detail panel is the one place a reader
     cannot work around. */
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="review-map"] [data-rm="detail-status"] {
  flex: none;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="review-map"] [data-rm="detail-churn"] {
  flex: none;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="review-map"] [data-rm="detail-close"] {
  flex: none;
  font: inherit;
  line-height: 1;
  padding: 2px 6px;
  color: var(--dsw-alias-label-secondary, #6b655c);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  cursor: pointer;
}

[data-testid="review-map"] [data-rm="detail-body"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 4px 0;
}

[data-testid="review-map"] [data-rm="detail-loading"],
[data-testid="review-map"] [data-rm="detail-error"],
[data-testid="review-map"] [data-rm="detail-empty"],
[data-testid="review-map"] [data-rm="detail-dir"],
[data-testid="review-map"] [data-rm="detail-binary"],
[data-testid="review-map"] [data-rm="detail-truncated"] {
  margin: 8px 10px;
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="review-map"] [data-rm="detail-error"] {
  color: var(--dsw-alias-state-error-primary, #cf222e);
}

[data-testid="review-map"] [data-rm="detail-truncated"] {
  color: var(--dsw-alias-state-warning-primary, #bf8700);
}

/* Diff rows: two number gutters, a sign, then the text. */
[data-testid="review-map"] [data-rm="diff"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  /* No horizontal scroll: a long line is clipped with an ellipsis rather than
     turning the panel into a two-axis scroller. */
  overflow-x: hidden;
}

[data-testid="review-map"] [data-rm="diff-hunk"] {
  padding: 2px 10px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  background: var(--dsw-alias-bg-layer-3, rgba(0, 0, 0, 0.05));
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

[data-testid="review-map"] [data-rm="diff-line"] {
  display: grid;
  grid-template-columns: 3.2em 3.2em 1.2em minmax(0, 1fr);
  align-items: baseline;
  /* Compact: a diff is read by scanning, and 20px is the tightest line that
     still separates two rows of a mono face at this size. */
  line-height: 20px;
  min-height: 20px;
}

/* A whole-file view: one line number, no sign column, no add tint. The file is
   what the reader came to read, and the header already says it is an addition. */
[data-testid="review-map"] [data-rm="diff"][data-mode="file"] [data-rm="diff-line"] {
  grid-template-columns: 3.2em minmax(0, 1fr);
}

[data-testid="review-map"] [data-rm="diff"][data-mode="file"] [data-rm="diff-line"][data-kind="add"] {
  background: none;
}

[data-testid="review-map"] [data-rm="diff-old"],
[data-testid="review-map"] [data-rm="diff-new"] {
  text-align: right;
  padding-right: 6px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  font-variant-numeric: tabular-nums;
  user-select: none;
}

[data-testid="review-map"] [data-rm="diff-sign"] {
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
  user-select: none;
}

[data-testid="review-map"] [data-rm="diff-text"] {
  padding-right: 10px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary, #14110d);
}

/* The two state colours are mixed with the surface rather than used at full
   strength: a solid green block behind every added line is unreadable in a dark
   theme, and the mix keeps the text's contrast against the panel. */
[data-testid="review-map"] [data-rm="diff-line"][data-kind="add"] {
  background: var(--rm-add-bg, color-mix(in srgb, var(--rm-add) 14%, transparent));
}

[data-testid="review-map"] [data-rm="diff-line"][data-kind="add"] [data-rm="diff-sign"] {
  color: var(--rm-add-fg, var(--rm-add));
}

[data-testid="review-map"] [data-rm="diff-line"][data-kind="del"] {
  background: var(--rm-del-bg, color-mix(in srgb, var(--rm-del) 14%, transparent));
}

[data-testid="review-map"] [data-rm="diff-line"][data-kind="del"] [data-rm="diff-sign"] {
  color: var(--rm-del-fg, var(--rm-del));
}

/* States. */
[data-testid="review-map"] [data-rm="loading"],
[data-testid="review-map"] [data-rm="error"] {
  margin: 24px 0;
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="review-map"] [data-rm="error"] {
  color: var(--dsw-alias-state-error-primary, #cf222e);
}

[data-testid="review-map"] [data-rm="empty"] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  max-width: 34em;
  margin: auto;
  padding: 24px;
  text-align: center;
}

[data-testid="review-map"] [data-rm="empty-title"] {
  margin: 0;
  font-size: var(--dsh-content-font-size, 14px);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="review-map"] [data-rm="empty-hint"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}
`;function Fe(e=typeof document>"u"?void 0:document){if(e===void 0)return;let t=e.querySelector(`style[${Ue}]`);if(t!==null)return t;let r=e.createElement("style");return r.setAttribute(Ue,""),r.textContent=ut,e.head.append(r),r}var p=require("react");async function ue(e,t){let r=await e(t);if(!r.ok)throw new Error(`${t} answered ${String(r.status)}`);return await r.json()}function fe(e,t){let r=new URLSearchParams({sessionId:e,scope:t.kind});return t.kind==="branch"&&t.baseRef!==void 0&&r.set("base",t.baseRef),t.kind==="commit"&&r.set("commit",t.hash),r}function Be(e=fetch){return{async loadSnapshot(t,r){let i=fe(t,r);return await ue(e,`${ee}/state?${i.toString()}`)},async loadDiff(t,r,i){let d=fe(t,r);return d.set("path",i),await ue(e,`${ee}/diff?${d.toString()}`)},async loadIndex(t,r){let i=fe(t,r);return await ue(e,`${ee}/index?${i.toString()}`)}}}function ft(e){let t=e.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(!(t===""||t.startsWith("/")||t.includes("\0"))&&!t.split("/").includes(".."))return t}function he(e){if(e===void 0||!e.startsWith("commit:"))return;let t=e.slice(7),r=t.indexOf(":");if(r===-1)return pe(t)?{scope:{kind:"commit",hash:t.toLowerCase()}}:void 0;let i=t.slice(0,r);if(!pe(i))return;let d=ft(t.slice(r+1));if(d!==void 0)return{scope:{kind:"commit",hash:i.toLowerCase()},path:d}}function Ie(){let e=new Map;return{forSession(t){let r=t??"",i=e.get(r);if(i!==void 0)return i;let d={};return e.set(r,d),d}}}function Ne(e){switch(e){case"added":return"A";case"modified":return"M";case"deleted":return"D";case"renamed":return"R";case"copied":return"C";case"type-changed":return"T";case"untracked":return"U";case"conflicted":return"!";default:return"?"}}function we(e){if(e.status==="conflicted")return{additions:null,deletions:null,note:"conflicted"};if(e.untracked)return{additions:null,deletions:null,note:"untracked"};if(e.binary)return{additions:null,deletions:null,note:"binary"};let t=e.additions!==null&&e.additions>0?e.additions:null,r=e.deletions!==null&&e.deletions>0?e.deletions:null;return{additions:t,deletions:r,note:null}}function j(e,t){return t===0?"0":`${e==="+"?"+":"\u2212"}${String(t)}`}function ye(e){let t=[];return e.additions!==null&&t.push(`+${String(e.additions)}`),e.deletions!==null&&t.push(`\u2212${String(e.deletions)}`),t.join(" ")}function $e(e){let t=e.lastIndexOf("/");return t<0?{dir:"",name:e}:{dir:e.slice(0,t+1),name:e.slice(t+1)}}function ze(e){let t=r=>(r.additions??0)+(r.deletions??0);return[...e].sort((r,i)=>{let d=t(i)-t(r);return d!==0?d:r.path<i.path?-1:r.path>i.path?1:0})}function Ae(e){let t=e.summary,r=t!==void 0&&t.files>0?t.files:e.files.length;if(t!==void 0&&t.files>0)return{files:r,additions:t.additions,deletions:t.deletions};let i=0,d=0;for(let l of e.files)i+=l.additions??0,d+=l.deletions??0;return{files:r,additions:i,deletions:d}}function Ve(e){return e.slice(0,7)}function C(e,t){return e.replace(/\{(\w+)\}/gu,(r,i)=>t[i]??r)}function ht(e){let t=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?t:`${t} ${e.heading}`}function wt(e){return e==="add"?"+":e==="del"?"\u2212":" "}function te(e,t,r,i){return{kind:"line",key:`${String(t??"x")}:${String(r??"x")}`,lineKind:e,oldLine:t,newLine:r,sign:wt(e),text:i}}function yt(e){if(e.kind==="untracked")return!0;if(e.kind!=="text"||e.hunks.length===0)return!1;let t=1;for(let r of e.hunks){if(r.oldLines!==0)return!1;for(let i of r.lines){if(i.kind==="del"||i.newLine!==t)return!1;t+=1}}return!0}function We(e){if(e.kind==="binary")return{mode:"diff",rows:[],highlight:null};if(e.kind==="deleted"){let l=e.lines.map((n,m)=>te("del",m+1,null,n));return{mode:"diff",rows:l,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:l.map((n,m)=>({key:n.key,block:0,side:"old",line:m})),firstLine:e.lines[0]}}}if(e.kind==="untracked"){let l=e.lines.map((n,m)=>te("add",null,m+1,n));return{mode:"file",rows:l,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:l.map((n,m)=>({key:n.key,block:0,side:"new",line:m})),firstLine:e.lines[0]}}}let t=[],r=[],i=[],d;for(let l of e.hunks){let n=r.length;r.push({old:l.lines.filter(s=>s.kind!=="add").map(s=>s.text).join(`
`),new:l.lines.filter(s=>s.kind!=="del").map(s=>s.text).join(`
`)}),t.push({kind:"hunk",header:ht(l)});let m=0,y=0;for(let s of l.lines){let c=te(s.kind,s.oldLine,s.newLine,s.text);t.push(c),s.kind==="del"?(i.push({key:c.key,block:n,side:"old",line:m}),m+=1):s.kind==="add"?(i.push({key:c.key,block:n,side:"new",line:y}),y+=1):(i.push({key:c.key,block:n,side:"new",line:y}),m+=1,y+=1),d===void 0&&(s.oldLine===1||s.newLine===1)&&(d=s.text)}}if(yt(e)){let l=t.filter(n=>n.kind==="line").map(n=>te(n.lineKind,null,n.newLine,n.text));return{mode:"file",rows:l,highlight:{blocks:[{old:"",new:r.map(n=>n.new).filter(n=>n!=="").join(`
`)}],lines:l.map((n,m)=>({key:n.key,block:0,side:"new",line:m})),firstLine:l[0]?.text}}}return{mode:"diff",rows:t,highlight:{blocks:r,lines:i,firstLine:d}}}function qe(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function Oe(e){let t=0,r=0;for(let i of e.changed)t+=i.additions??0,r+=i.deletions??0;return{additions:t,deletions:r,files:e.changed.length,newImports:e.imports.newImports,droppedImports:e.imports.droppedImports,unresolved:e.unresolved.count,partial:e.indexed.complete?null:{parsed:e.indexed.parsed,total:e.indexed.files},note:e.indexed.note,indexedFiles:e.indexed.files}}var a=require("react/jsx-runtime"),B={kind:"worktree"};function vt(e){return e==="branch"?{kind:"branch"}:B}function ve(e){return e.kind==="commit"?`commit:${e.hash}`:e.kind==="branch"?`branch:${e.baseRef??""}`:"worktree"}function Ke(e,t){switch(e){case"added":return t.statusAdded;case"modified":return t.statusModified;case"deleted":return t.statusDeleted;case"renamed":return t.statusRenamed;case"copied":return t.statusCopied;case"type-changed":return t.statusTypeChanged;case"untracked":return t.statusUntracked;case"conflicted":return t.statusConflicted;default:return t.statusUnknown}}function gt(e,t){switch(e){case"not-a-repo":return t.errorNotARepo;case"no-base":return t.errorNoBase;case"no-session":return t.errorNoSession;case"too-large":return t.errorTooLarge;case"conflicted":return t.errorConflicted;case"unreadable":return t.errorUnreadable;default:return t.errorUnknown}}function bt(e,t){switch(e){case"conflicted":return t.detailErrorConflicted;case"too-large":return t.detailErrorTooLarge;case"unreadable":return t.detailErrorUnreadable;case"bad-request":return t.detailErrorBadRequest;default:return t.detailErrorUnknown}}function _e(e,t){return e==="binary"?t.markBinary:e==="untracked"?t.markUntracked:e==="conflicted"?t.markConflicted:null}function kt({file:e,strings:t,selected:r,hovered:i,onSelect:d,onOpen:l,onHover:n,onKey:m}){let y=$e(e.path),s=we(e),c=_e(s.note,t),I=e.status==="deleted",x=e.oldPath===void 0?void 0:C(t.renameHint,{path:e.oldPath});return(0,a.jsxs)("div",{"data-testid":"review-row","data-path":e.path,"data-status":e.status,"data-deleted":I?"true":void 0,"data-selected":r?"true":"false","data-hovered":i?"true":void 0,role:"option","aria-selected":r,tabIndex:r?0:-1,title:x,"aria-label":x,onClick:()=>{d(e.path),l(e.path)},onKeyDown:N=>m(N,e.path),onPointerEnter:()=>n(e.path),onPointerLeave:()=>n(null),children:[(0,a.jsx)("span",{"data-rm":"mark","data-status":e.status,title:Ke(e.status,t),children:Ne(e.status)}),(0,a.jsxs)("span",{"data-rm":"path",children:[y.dir===""?null:(0,a.jsx)("span",{"data-rm":"path-dir",children:y.dir}),(0,a.jsx)("span",{"data-rm":"path-name",className:I?"rm-struck":void 0,children:y.name})]}),(0,a.jsx)("span",{"data-rm":"churn","data-note":s.note??void 0,children:c??ye(s)})]})}function xt({path:e,file:t,phase:r,strings:i,highlighter:d,onClose:l,bodyRef:n}){let m=t===void 0?void 0:we(t),y=m===void 0?null:_e(m.note,i);return(0,a.jsxs)("div",{"data-testid":"review-detail","data-rm":"detail",children:[(0,a.jsxs)("div",{"data-rm":"detail-header",children:[(0,a.jsx)("span",{"data-rm":"detail-path",children:e}),t===void 0?null:(0,a.jsx)("span",{"data-rm":"detail-status",children:Ke(t.status,i)}),m===void 0||y!==null?null:(0,a.jsx)("span",{"data-rm":"detail-churn",children:ye(m)}),(0,a.jsx)("button",{type:"button","data-rm":"detail-close","aria-label":i.detailClose,onClick:l,children:"\xD7"})]}),(0,a.jsxs)("div",{"data-rm":"detail-body",ref:n,children:[r.kind==="dir"?(0,a.jsx)("p",{"data-rm":"detail-dir",children:i.detailUntrackedDir??"Untracked directory: git folds it into one row and does not list its files"}):null,r.kind==="loading"?(0,a.jsx)("p",{"data-rm":"detail-loading",children:i.loading}):null,r.kind==="error"?(0,a.jsx)("p",{"data-rm":"detail-error",children:bt(r.code,i)}):null,r.kind==="ready"?(0,a.jsx)(St,{diff:r.diff,path:e,strings:i,highlighter:d}):null]})]})}function Rt({text:e,spans:t}){if(t===void 0||t.length===0)return(0,a.jsx)(a.Fragment,{children:e});let r=[],i=0;return t.forEach((d,l)=>{d.from>i&&r.push(e.slice(i,d.from)),r.push((0,a.jsx)("span",{className:d.className,children:e.slice(d.from,d.to)},l)),i=d.to}),i<e.length&&r.push(e.slice(i)),(0,a.jsx)(a.Fragment,{children:r})}function St({diff:e,path:t,strings:r,highlighter:i}){let d=(0,p.useMemo)(()=>We(e),[e]),l=d.highlight,[n,m]=(0,p.useState)(T);if((0,p.useEffect)(()=>{if(l===null)return;let s=!0;return m(T),i.highlight(t,l).then(c=>{s&&m(c)},()=>{s&&m(T)}),()=>{s=!1}},[l,i,t]),e.kind==="binary"){let s=e.bytes===null?r.detailUnknownSize:qe(e.bytes);return(0,a.jsx)("p",{"data-rm":"detail-binary",children:C(r.detailBinary,{size:s})})}let y=d.rows;return y.length===0?(0,a.jsx)("p",{"data-rm":"detail-empty",children:r.detailEmpty}):(0,a.jsxs)(a.Fragment,{children:[e.kind==="text"&&e.truncated?(0,a.jsx)("p",{"data-rm":"detail-truncated",children:r.detailTruncated}):null,(0,a.jsx)("div",{"data-rm":"diff","data-mode":d.mode,children:y.map(s=>s.kind==="hunk"?(0,a.jsx)("div",{"data-rm":"diff-hunk",children:s.header},`hunk:${s.header}`):(0,a.jsxs)("div",{"data-rm":"diff-line","data-kind":s.lineKind,children:[d.mode==="file"?null:(0,a.jsx)("span",{"data-rm":"diff-old",children:s.oldLine??""}),(0,a.jsx)("span",{"data-rm":"diff-new",children:s.newLine??""}),d.mode==="file"?null:(0,a.jsx)("span",{"data-rm":"diff-sign",children:s.sign}),(0,a.jsx)("span",{"data-rm":"diff-text",children:(0,a.jsx)(Rt,{text:s.text,spans:n.get(s.key)})})]},s.key))})]})}function je({strings:e,runtime:t=Be(),workbench:r,highlighter:i=He()}){let d=Ie();return function({sessionId:n,viewRequest:m,completeViewRequest:y}){let s=(0,p.useMemo)(()=>d.forSession(n),[d,n]),[c,I]=(0,p.useState)(()=>s.scope??B),x=(0,p.useRef)(c);x.current=c;let N=ve(c),[b,$]=(0,p.useState)({kind:"idle"}),[ge,E]=(0,p.useState)(()=>s.selectedPath),[R,H]=(0,p.useState)(()=>s.openPath),[ae,G]=(0,p.useState)(void 0),[X,k]=(0,p.useState)(void 0),[be,L]=(0,p.useState)({kind:"idle"}),[Ze,ke]=(0,p.useState)(null),P=(0,p.useRef)(0),D=(0,p.useRef)(0),U=(0,p.useRef)(0),ne=(0,p.useRef)(n),ie=(0,p.useRef)(null),z=(0,p.useRef)(s.openPath),xe=(0,p.useRef)(void 0),Y=(0,p.useCallback)((o,f)=>{P.current+=1;let h=P.current;$({kind:"loading"}),t.loadSnapshot(o,f).then(w=>{P.current===h&&$(w.ok?{kind:"ready",snapshot:w.snapshot}:{kind:"error",code:w.error.code})},()=>{P.current===h&&$({kind:"error",code:"unreadable"})})},[t]),A=(0,p.useCallback)((o,f,h)=>{D.current+=1;let w=D.current;if(H(h),h.endsWith("/")){k({kind:"dir"});return}k({kind:"loading",path:h}),t.loadDiff(o,f,h).then(S=>{D.current===w&&k(S.ok?{kind:"ready",diff:S.diff}:{kind:"error",code:S.error.code})},()=>{D.current===w&&k({kind:"error",code:"unreadable"})})},[t]),Z=(0,p.useCallback)((o,f)=>{let h=t.loadIndex;if(h===void 0){L({kind:"idle"});return}U.current+=1;let w=U.current;L({kind:"loading"}),h.call(t,o,f).then(S=>{U.current===w&&L(S.ok?{kind:"ready",index:S.index}:{kind:"error",code:S.error.code})},()=>{U.current===w&&L({kind:"error",code:"unreadable"})})},[t]),V=(0,p.useCallback)(o=>{ve(x.current)!==ve(o)&&(P.current+=1,D.current+=1,U.current+=1,z.current=void 0,delete s.selectedPath,delete s.openPath,E(void 0),H(void 0),k(void 0),ke(null),G(void 0),$({kind:"loading"}),L({kind:"loading"}),x.current=o,I(o))},[s]);(0,p.useEffect)(()=>{if(n===void 0||n===""){P.current+=1,D.current+=1,U.current+=1,ne.current=n,z.current=void 0,$({kind:"idle"}),L({kind:"idle"}),E(void 0),H(void 0),k(void 0);return}if(ne.current!==n){ne.current=n,z.current=void 0,delete s.selectedPath,delete s.openPath,x.current=B,I(B),D.current+=1,H(void 0),k(void 0),E(void 0),Y(n,B),Z(n,B);return}Y(n,c),Z(n,c)},[n,N,Y,Z]),(0,p.useEffect)(()=>{let o=m;if(o==null||o.view!==K)return;let f=`${o.view}:${o.focus}`;if(xe.current===f)return;xe.current=f;let h=he(o.focus);h!==void 0&&(V(h.scope),G(h.path)),y?.()},[m,y,V]),(0,p.useEffect)(()=>{let o=r?.viewFocus;if(o===void 0)return;let f=()=>{let h=o.take(K);if(h===void 0)return;let w=he(h);w!==void 0&&(V(w.scope),G(w.path))};return f(),o.subscribe?.(f)},[r,V]),(0,p.useEffect)(()=>{if(ae===void 0||n===void 0||n===""||b.kind!=="ready")return;let o=b.snapshot.files.find(f=>f.path===ae);G(void 0),o!==void 0&&(E(o.path),o.path!==R&&A(n,x.current,o.path))},[ae,b,n,R,A]),(0,p.useEffect)(()=>{ie.current!==null&&(ie.current.scrollTop=0)},[R,X?.kind==="ready"?X.diff.path:""]);let W=(0,p.useMemo)(()=>({statNewImports:e.statNewImports??"New imports",statDroppedImports:e.statDroppedImports??"Dropped imports",indexPartial:e.indexPartial??"indexed {parsed}/{total}",unresolved:e.unresolved??"\u2265{count} unresolved (incl. external)",unresolvedHint:e.unresolvedHint??"External packages and dynamic imports are counted here and are not drawn as edges."}),[e.statNewImports,e.statDroppedImports,e.indexPartial,e.unresolved,e.unresolvedHint]),Re=be.kind==="ready"?be.index:void 0,Je=(0,p.useCallback)(o=>{ke(o)},[]),de=o=>{V(vt(o))},Qe=()=>{n===void 0||n===""||(Y(n,c),Z(n,c))},et=n!==void 0&&n!=="",v=Re===void 0?void 0:Oe(Re),u=b.kind==="ready"?b.snapshot:void 0,J=u===void 0?void 0:Ae(u),g=u===void 0?[]:ze(u.files),oe=c.kind==="commit"?C(e.scopeCommit,{hash:c.hash.slice(0,7)}):void 0,tt=u===void 0?void 0:oe!==void 0?oe:u.scope==="branch"&&u.baseRef!==null?C(e.listMetaBranch,{base:Ve(u.baseRef)}):e.listMetaWorktree,q=g.some(o=>o.path===ge)?ge:g[0]?.path,Se=R===void 0?void 0:g.find(o=>o.path===R),F=Se===void 0?void 0:R;(0,p.useEffect)(()=>{let o=z.current;o===void 0||u===void 0||(z.current=void 0,!(n===void 0||n===""||!g.some(f=>f.path===o))&&A(n,c,o))},[u,g,n,N,A]),(0,p.useEffect)(()=>{s.scope=c},[s,N]),(0,p.useEffect)(()=>{u!==void 0&&(q===void 0?delete s.selectedPath:s.selectedPath=q)},[s,q,u]),(0,p.useEffect)(()=>{u!==void 0&&(F===void 0?delete s.openPath:s.openPath=F)},[s,F,u]);let Ce=o=>{n===void 0||n===""||o!==R&&A(n,c,o)},Ee=o=>{if(g.length===0)return;let f=g.findIndex(at=>at.path===q),h=Math.min(g.length-1,Math.max(0,(f<0?0:f)+o)),w=g[h];if(w===void 0)return;E(w.path),document.querySelector(`[data-testid="review-row"][data-path="${CSS.escape(w.path)}"]`)?.focus()},rt=(o,f)=>{if(o.key==="Enter"||o.key===" "){o.preventDefault(),E(f),Ce(f);return}if(o.key==="Escape"){R!==void 0&&(o.preventDefault(),H(void 0),k(void 0));return}if(o.key==="ArrowDown"){o.preventDefault(),Ee(1);return}o.key==="ArrowUp"&&(o.preventDefault(),Ee(-1))};return(0,a.jsxs)("div",{"data-testid":"review-map","data-conversation-composer-overlay":"",children:[(0,a.jsxs)("div",{"data-rm":"header",children:[(0,a.jsx)("h2",{"data-rm":"title",children:e.title}),(0,a.jsx)("span",{"data-rm":"repo-name",children:u?.repo??e.repoFallback}),u===void 0?null:(0,a.jsxs)("span",{"data-rm":"head","data-head-kind":u.head.kind,children:[u.head.kind==="branch"?u.head.ref:"HEAD"," ",u.head.shortHash]}),(0,a.jsxs)("span",{"data-rm":"scope",role:"group",children:[(0,a.jsx)("button",{type:"button","data-rm":"scope-worktree","aria-pressed":c.kind==="worktree",onClick:()=>de("worktree"),children:e.scopeWorktree}),(0,a.jsx)("button",{type:"button","data-rm":"scope-branch","aria-pressed":c.kind==="branch",onClick:()=>de("branch"),children:e.scopeBranch}),c.kind==="commit"?(0,a.jsx)("button",{type:"button","data-rm":"scope-commit","data-hash":c.hash,title:c.hash,"aria-pressed":"true",disabled:!0,children:oe}):null]}),(0,a.jsx)("button",{type:"button","data-rm":"refresh",onClick:Qe,disabled:!et,children:e.refresh})]}),b.kind==="idle"?(0,a.jsxs)("div",{"data-rm":"empty",children:[(0,a.jsx)("p",{"data-rm":"empty-title",children:e.empty}),(0,a.jsx)("p",{"data-rm":"empty-hint",children:e.emptyHint})]}):null,b.kind==="loading"?(0,a.jsx)("p",{"data-rm":"loading",children:e.loading}):null,b.kind==="error"?(0,a.jsx)("p",{"data-rm":"error",children:gt(b.code,e)}):null,u!==void 0&&J!==void 0?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{"data-rm":"stats",children:[(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"lines",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:e.statLines}),(0,a.jsxs)("span",{"data-rm":"stat-value",children:[(0,a.jsx)("span",{"data-rm":"stat-add",children:j("+",v?.additions??J.additions)})," ",(0,a.jsx)("span",{"data-rm":"stat-del",children:j("-",v?.deletions??J.deletions)})]})]}),(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"files",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:e.statFiles}),(0,a.jsx)("span",{"data-rm":"stat-value",children:v?.files??J.files}),c.kind==="worktree"?(0,a.jsx)("span",{"data-rm":"uncommitted",children:C(e.uncommitted,{count:String(u.uncommitted)})}):null]}),v===void 0?null:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"new-imports",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:W.statNewImports}),(0,a.jsx)("span",{"data-rm":"stat-value","data-rm-value":"new-imports",children:j("+",v.newImports)})]}),(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"dropped-imports",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:W.statDroppedImports}),(0,a.jsx)("span",{"data-rm":"stat-value","data-rm-value":"dropped-imports",children:j("-",v.droppedImports)}),v.unresolved>0?(0,a.jsx)("span",{"data-rm":"unresolved","data-count":v.unresolved,title:W.unresolvedHint,children:C(W.unresolved,{count:String(v.unresolved)})}):null,v.partial===null?null:(0,a.jsx)("span",{"data-rm":"index-partial","data-parsed":v.partial.parsed,"data-total":v.partial.total,title:v.note??void 0,children:C(W.indexPartial,{parsed:String(v.partial.parsed),total:String(v.partial.total)})})]})]})]}),(0,a.jsxs)("div",{"data-rm":"split","data-open":F===void 0?"false":"true",children:[(0,a.jsxs)("div",{"data-rm":"list",role:"listbox","aria-label":e.title,children:[(0,a.jsxs)("div",{"data-rm":"list-meta",children:[(0,a.jsx)("span",{"data-rm":"list-scope",children:tt}),(0,a.jsx)("span",{"data-rm":"list-sort",children:e.listSort})]}),g.length===0?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{"data-rm":"list-empty",children:c.kind==="commit"?e.listEmptyCommit??"This commit has no changes":u.scope==="branch"?e.listEmptyBranch??"No difference from the base":e.listEmpty}),u.scope==="worktree"?(0,a.jsx)("button",{type:"button","data-testid":"review-empty-to-branch","data-rm":"list-empty-action",onClick:()=>de("branch"),children:e.listEmptyToBranch??"Compare the branch"}):null]}):g.map(o=>(0,a.jsx)(kt,{file:o,strings:e,selected:o.path===q,hovered:o.path===Ze,onSelect:E,onOpen:Ce,onHover:Je,onKey:rt},o.path))]}),F===void 0||X===void 0?null:(0,a.jsx)(xt,{path:F,file:Se,phase:X,strings:e,highlighter:i,bodyRef:ie,onClose:()=>{H(void 0),k(void 0)}})]})]}):null]})}}var Ge=["slots","locale","workbench"],re,M;function Et(e){let t=e.locale.getSnapshot?.();return typeof t?.active=="string"?t.active:"zh"}function Xe(e){Fe();let t=e.workbench??void 0,r=e.locale.bind(Q);re?.();let i=e.locale.register(Q,{zh:me,en:ce});re=i;let d=je({strings:{title:r("review-map.tabTitle"),repoFallback:r("review-map.repoFallback"),scopeWorktree:r("review-map.scopeWorktree"),scopeBranch:r("review-map.scopeBranch"),scopeCommit:r("review-map.scopeCommit"),listEmptyCommit:r("review-map.listEmptyCommit"),refresh:r("review-map.refresh"),statLines:r("review-map.statLines"),statFiles:r("review-map.statFiles"),statNewImports:r("review-map.statNewImports"),statDroppedImports:r("review-map.statDroppedImports"),indexPartial:r("review-map.indexPartial"),unresolved:r("review-map.unresolved"),unresolvedHint:r("review-map.unresolvedHint"),uncommitted:r("review-map.uncommitted"),listMetaWorktree:r("review-map.listMetaWorktree"),listMetaBranch:r("review-map.listMetaBranch"),listSort:r("review-map.listSort"),listEmpty:r("review-map.listEmpty"),listEmptyBranch:r("review-map.listEmptyBranch"),listEmptyToBranch:r("review-map.listEmptyToBranch"),markBinary:r("review-map.markBinary"),markUntracked:r("review-map.markUntracked"),markConflicted:r("review-map.markConflicted"),renameHint:r("review-map.renameHint"),statusAdded:r("review-map.statusAdded"),statusModified:r("review-map.statusModified"),statusDeleted:r("review-map.statusDeleted"),statusRenamed:r("review-map.statusRenamed"),statusCopied:r("review-map.statusCopied"),statusTypeChanged:r("review-map.statusTypeChanged"),statusUntracked:r("review-map.statusUntracked"),statusConflicted:r("review-map.statusConflicted"),statusUnknown:r("review-map.statusUnknown"),errorNotARepo:r("review-map.errorNotARepo"),errorNoBase:r("review-map.errorNoBase"),errorNoSession:r("review-map.errorNoSession"),errorTooLarge:r("review-map.errorTooLarge"),errorConflicted:r("review-map.errorConflicted"),errorUnreadable:r("review-map.errorUnreadable"),errorUnknown:r("review-map.errorUnknown"),loading:r("review-map.loading"),empty:r("review-map.empty"),emptyHint:r("review-map.emptyHint"),detailClose:r("review-map.detailClose"),detailTruncated:r("review-map.detailTruncated"),detailBinary:r("review-map.detailBinary"),detailUnknownSize:r("review-map.detailUnknownSize"),detailEmpty:r("review-map.detailEmpty"),detailUntrackedDir:r("review-map.detailUntrackedDir"),detailErrorConflicted:r("review-map.detailErrorConflicted"),detailErrorTooLarge:r("review-map.detailErrorTooLarge"),detailErrorUnreadable:r("review-map.detailErrorUnreadable"),detailErrorBadRequest:r("review-map.detailErrorBadRequest"),detailErrorUnknown:r("review-map.detailErrorUnknown")},...t===void 0?{}:{workbench:t}}),l;return e.slots.inject(le,()=>{M?.();let n=e.slots.register({name:le,id:K,order:140,label:()=>Et(e).startsWith("zh")?me["review-map.tabTitle"]:ce["review-map.tabTitle"],locale:Q},d);return M=n,l=n,()=>{n(),M===n&&(M=void 0)}}),()=>{l!==void 0&&M===l&&(M(),M=void 0),l=void 0,re===i&&(i(),re=void 0)}}function Dt(e){Me(e)}var Ye={name:O,inject:Ge,apply:Xe},Tt=Ye;

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
