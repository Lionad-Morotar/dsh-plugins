window.__ModuleLoader__.load({
  id: "dsh-review-map",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var de=Object.defineProperty;var nt=Object.getOwnPropertyDescriptor;var it=Object.getOwnPropertyNames;var dt=Object.prototype.hasOwnProperty;var ot=(e,t)=>{for(var r in t)de(e,r,{get:t[r],enumerable:!0})},lt=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of it(t))!dt.call(e,i)&&i!==r&&de(e,i,{get:()=>t[i],enumerable:!(n=nt(t,i))||n.enumerable});return e};var st=e=>lt(de({},"__esModule",{value:!0}),e);var Ht={};ot(Ht,{apply:()=>Ge,boot:()=>Lt,clientPlugin:()=>Xe,default:()=>Tt,inject:()=>je});module.exports=st(Ht);var K="dsh-review-map",oe="conversation.view",_="review-map";var Q="review-map",ee="/review-map/api";function le(e){return/^[0-9a-fA-F]{4,64}$/u.test(e)}var Ee="client.highlight.js",H=new Map,De=null,j=null;function Le(e){De=e}function pt(){if(j!==null)return j;let e=De;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${K}: the loader require was not handed over`));let t=e.async(`./${Ee}`).then(r=>{let n=r;if(n===null||typeof n.languageOf!="function"||n.renderer!=="highlight")throw new Error(`${K}: chunk ${Ee} is not the highlighter`);return n.boot?.(e),n});return j=t,t.catch(()=>{j===t&&(j=null)}),t}function Te(){return{async highlight(e,t){let r;try{r=await pt()}catch{return H}let n=r.languageOf(e,t.firstLine);if(n===null)return H;try{let i=await Promise.all(t.blocks.map(async d=>({old:d.old===""?[]:await r.tokenize(d.old,n),new:d.new===""?[]:await r.tokenize(d.new,n)}))),m=new Map;for(let d of t.lines){let u=i[d.block];u!==void 0&&m.set(d.key,(d.side==="old"?u.old:u.new)[d.line]??[])}return m}catch{return H}}}}var se={"review-map.tabTitle":"\u8BC4\u5BA1","review-map.repoFallback":"\u672A\u77E5\u4ED3\u5E93","review-map.scopeWorktree":"\u672A\u63D0\u4EA4","review-map.scopeBranch":"\u5206\u652F\u5BF9\u6BD4","review-map.scopeCommit":"\u63D0\u4EA4 {hash}","review-map.listEmptyCommit":"\u8BE5\u63D0\u4EA4\u6CA1\u6709\u6539\u52A8","review-map.refresh":"\u91CD\u65B0\u8BFB\u53D6","review-map.statLines":"\u6E90\u7801\u884C","review-map.statFiles":"\u6539\u52A8\u6587\u4EF6","review-map.statNewImports":"\u65B0\u589E\u5BFC\u5165","review-map.statDroppedImports":"\u4E22\u5931\u5BFC\u5165","review-map.indexPartial":"\u7D22\u5F15 {parsed}/{total}","review-map.unresolved":"\u2265{count} \u672A\u89E3\u6790\uFF08\u542B\u5916\u90E8\u4F9D\u8D56\uFF09","review-map.unresolvedHint":"\u5916\u90E8\u5305\u4E0E\u52A8\u6001 import \u8BA1\u5165\u6B64\u5904\uFF0C\u4E0D\u753B\u4F9D\u8D56\u8FB9\u3002","review-map.uncommitted":"\u672A\u63D0\u4EA4 {count}","review-map.listMetaWorktree":"\u672A\u63D0\u4EA4\u6539\u52A8","review-map.listMetaBranch":"\u5BF9\u6BD4 {base}","review-map.listSort":"\u6309\u53D8\u66F4\u91CF\u6392\u5E8F","review-map.listEmpty":"\u5DE5\u4F5C\u533A\u6CA1\u6709\u53D8\u66F4","review-map.listEmptyBranch":"\u4E0E\u57FA\u7EBF\u6CA1\u6709\u5DEE\u5F02","review-map.listEmptyToBranch":"\u67E5\u770B\u5206\u652F\u5BF9\u6BD4","review-map.renameHint":"\u539F\u8DEF\u5F84 {path}","review-map.markBinary":"\u4E8C\u8FDB\u5236","review-map.markUntracked":"\u672A\u8DDF\u8E2A","review-map.markConflicted":"\u51B2\u7A81","review-map.statusAdded":"\u65B0\u589E","review-map.statusModified":"\u4FEE\u6539","review-map.statusDeleted":"\u5220\u9664","review-map.statusRenamed":"\u91CD\u547D\u540D","review-map.statusCopied":"\u590D\u5236","review-map.statusTypeChanged":"\u7C7B\u578B\u53D8\u66F4","review-map.statusUntracked":"\u672A\u8DDF\u8E2A","review-map.statusConflicted":"\u51B2\u7A81","review-map.statusUnknown":"\u672A\u77E5","review-map.loading":"\u52A0\u8F7D\u4E2D","review-map.empty":"\u9009\u62E9\u4F1A\u8BDD\u540E\u52A0\u8F7D\u53D8\u66F4","review-map.emptyHint":"\u8BC4\u5BA1\u89C6\u56FE\u4F1A\u5728\u8FD9\u91CC\u6309\u53D8\u66F4\u8303\u56F4\u94FA\u5F00\u3002","review-map.detailClose":"\u5173\u95ED\u8BE6\u60C5","review-map.detailTruncated":"\u5DF2\u622A\u65AD","review-map.detailBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","review-map.detailUnknownSize":"\u672A\u77E5\u5927\u5C0F","review-map.detailEmpty":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","review-map.detailUntrackedDir":"\u672A\u8DDF\u8E2A\u76EE\u5F55\uFF1Agit \u628A\u6574\u4E2A\u76EE\u5F55\u6298\u53E0\u6210\u4E00\u884C\uFF0C\u5185\u5BB9\u4E0D\u9010\u6587\u4EF6\u5217\u51FA","review-map.detailErrorConflicted":"\u6587\u4EF6\u6709\u672A\u89E3\u51B3\u7684\u51B2\u7A81","review-map.detailErrorTooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u5DF2\u8DF3\u8FC7","review-map.detailErrorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.detailErrorBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","review-map.detailErrorUnknown":"\u8BFB\u53D6\u8BE5\u6587\u4EF6\u65F6\u51FA\u9519","review-map.errorNotARepo":"\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u662F git \u4ED3\u5E93","review-map.errorNoBase":"\u4ED3\u5E93\u6CA1\u6709\u53EF\u6BD4\u57FA\u7EBF","review-map.errorNoSession":"\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A","review-map.errorTooLarge":"\u53D8\u66F4\u592A\u5927\uFF0C\u65E0\u6CD5\u5B8C\u6574\u8BFB\u53D6","review-map.errorConflicted":"\u8BE5\u6587\u4EF6\u5904\u4E8E\u51B2\u7A81\u4E2D","review-map.errorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.errorUnknown":"\u8BFB\u53D6\u53D8\u66F4\u65F6\u51FA\u9519"},pe={"review-map.tabTitle":"Review","review-map.repoFallback":"Unknown repository","review-map.scopeWorktree":"Uncommitted","review-map.scopeBranch":"Branch","review-map.scopeCommit":"Commit {hash}","review-map.listEmptyCommit":"This commit has no changes","review-map.refresh":"Refresh","review-map.statLines":"Source lines","review-map.statFiles":"Files changed","review-map.statNewImports":"New imports","review-map.statDroppedImports":"Dropped imports","review-map.indexPartial":"indexed {parsed}/{total}","review-map.unresolved":"\u2265{count} unresolved (incl. external)","review-map.unresolvedHint":"External packages and dynamic imports are counted here and are not drawn as edges.","review-map.uncommitted":"{count} uncommitted","review-map.listMetaWorktree":"Uncommitted changes","review-map.listMetaBranch":"Against {base}","review-map.listSort":"Sorted by churn","review-map.listEmpty":"No changes in this workspace","review-map.listEmptyBranch":"No difference from the base","review-map.listEmptyToBranch":"Compare the branch","review-map.renameHint":"was {path}","review-map.markBinary":"binary","review-map.markUntracked":"untracked","review-map.markConflicted":"conflict","review-map.statusAdded":"added","review-map.statusModified":"modified","review-map.statusDeleted":"deleted","review-map.statusRenamed":"renamed","review-map.statusCopied":"copied","review-map.statusTypeChanged":"type changed","review-map.statusUntracked":"untracked","review-map.statusConflicted":"conflicted","review-map.statusUnknown":"unknown","review-map.loading":"Loading","review-map.empty":"Select a session to load its changes","review-map.emptyHint":"The review map will lay the change set out here.","review-map.detailClose":"Close the detail","review-map.detailTruncated":"Truncated","review-map.detailBinary":"Binary file, {size}","review-map.detailUnknownSize":"size unknown","review-map.detailEmpty":"This file has no diff to show","review-map.detailUntrackedDir":"Untracked directory: git folds it into one row and does not list its files","review-map.detailErrorConflicted":"This file has an unresolved conflict","review-map.detailErrorTooLarge":"This file is too large and was skipped","review-map.detailErrorUnreadable":"The read failed","review-map.detailErrorBadRequest":"This file cannot be read","review-map.detailErrorUnknown":"Something went wrong reading this file","review-map.errorNotARepo":"This directory is not a git repository","review-map.errorNoBase":"This repository has no baseline to compare against","review-map.errorNoSession":"This session has no workspace","review-map.errorTooLarge":"The change is too large to read in full","review-map.errorConflicted":"This file is in conflict","review-map.errorUnreadable":"The read failed","review-map.errorUnknown":"Something went wrong reading the changes"};var He=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function ct(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function mt(e){return`hl-syn-${e}`}function Me(e,t){let r=He.map(i=>`  --${t}-syn-${i.id}: ${ct(i.id)};`),n=He.map(i=>{let m=[`color: var(--${t}-syn-${i.id})`];return i.italic===!0&&m.push("font-style: italic"),i.weight!==void 0&&m.push(`font-weight: ${i.weight}`),i.underline===!0&&m.push("text-decoration: underline"),`${e} .${mt(i.id)} { ${m.join("; ")}; }`});return[`${e} {`,...r,"}","",...n,""].join(`
`)}var Pe="data-dsh-review-map",ut=`${Me('[data-testid="review-map"]',"rm")}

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

/* One gutter for the file-shaped views: the reader's line, once. */
[data-testid="review-map"] [data-rm="diff"][data-mode="full"] [data-rm="diff-line"] {
  grid-template-columns: 3.2em 1.2em minmax(0, 1fr);
}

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
`;function Ue(e=typeof document>"u"?void 0:document){if(e===void 0)return;let t=e.querySelector(`style[${Pe}]`);if(t!==null)return t;let r=e.createElement("style");return r.setAttribute(Pe,""),r.textContent=ut,e.head.append(r),r}var c=require("react");async function ce(e,t){let r=await e(t);if(!r.ok)throw new Error(`${t} answered ${String(r.status)}`);return await r.json()}function me(e,t){let r=new URLSearchParams({sessionId:e,scope:t.kind});return t.kind==="branch"&&t.baseRef!==void 0&&r.set("base",t.baseRef),t.kind==="commit"&&r.set("commit",t.hash),r}function Fe(e=fetch){return{async loadSnapshot(t,r){let n=me(t,r);return await ce(e,`${ee}/state?${n.toString()}`)},async loadDiff(t,r,n){let i=me(t,r);return i.set("path",n),await ce(e,`${ee}/diff?${i.toString()}`)},async loadIndex(t,r){let n=me(t,r);return await ce(e,`${ee}/index?${n.toString()}`)}}}function ft(e){let t=e.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(!(t===""||t.startsWith("/")||t.includes("\0"))&&!t.split("/").includes(".."))return t}function ue(e){if(e===void 0||!e.startsWith("commit:"))return;let t=e.slice(7),r=t.indexOf(":");if(r===-1)return le(t)?{scope:{kind:"commit",hash:t.toLowerCase()}}:void 0;let n=t.slice(0,r);if(!le(n))return;let i=ft(t.slice(r+1));if(i!==void 0)return{scope:{kind:"commit",hash:n.toLowerCase()},path:i}}function Be(){let e=new Map;return{forSession(t){let r=t??"",n=e.get(r);if(n!==void 0)return n;let i={};return e.set(r,i),i}}}function Ie(e){switch(e){case"added":return"A";case"modified":return"M";case"deleted":return"D";case"renamed":return"R";case"copied":return"C";case"type-changed":return"T";case"untracked":return"U";case"conflicted":return"!";default:return"?"}}function fe(e){if(e.status==="conflicted")return{additions:null,deletions:null,note:"conflicted"};if(e.untracked)return{additions:null,deletions:null,note:"untracked"};if(e.binary)return{additions:null,deletions:null,note:"binary"};let t=e.additions!==null&&e.additions>0?e.additions:null,r=e.deletions!==null&&e.deletions>0?e.deletions:null;return{additions:t,deletions:r,note:null}}function G(e,t){return t===0?"0":`${e==="+"?"+":"\u2212"}${String(t)}`}function he(e){let t=[];return e.additions!==null&&t.push(`+${String(e.additions)}`),e.deletions!==null&&t.push(`\u2212${String(e.deletions)}`),t.join(" ")}function Ne(e){let t=e.lastIndexOf("/");return t<0?{dir:"",name:e}:{dir:e.slice(0,t+1),name:e.slice(t+1)}}function $e(e){let t=r=>(r.additions??0)+(r.deletions??0);return[...e].sort((r,n)=>{let i=t(n)-t(r);return i!==0?i:r.path<n.path?-1:r.path>n.path?1:0})}function ze(e){let t=e.summary,r=t!==void 0&&t.files>0?t.files:e.files.length;if(t!==void 0&&t.files>0)return{files:r,additions:t.additions,deletions:t.deletions};let n=0,i=0;for(let m of e.files)n+=m.additions??0,i+=m.deletions??0;return{files:r,additions:n,deletions:i}}function Ae(e){return e.slice(0,7)}function E(e,t){return e.replace(/\{(\w+)\}/gu,(r,n)=>t[n]??r)}function ht(e){let t=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?t:`${t} ${e.heading}`}function wt(e){return e==="add"?"+":e==="del"?"\u2212":" "}function N(e,t,r,n){return{kind:"line",key:`${String(t??"x")}:${String(r??"x")}`,lineKind:e,oldLine:t,newLine:r,sign:wt(e),text:n}}function yt(e){if(e.kind==="untracked")return!0;if(e.kind!=="text"||e.hunks.length===0)return!1;let t=1;for(let r of e.hunks){if(r.oldLines!==0)return!1;for(let n of r.lines){if(n.kind==="del"||n.newLine!==t)return!1;t+=1}}return!0}function vt(e,t){let r=[],n=[{old:"",new:t.join(`
`)}],i=[],m=0,d=0,u=l=>{let p=N("context",l+m,l,t[l-1]??"");r.push(p),i.push({key:p.key,block:0,side:"new",line:l-1}),d=l};for(let l of e.hunks){let p=l.lines.find(h=>h.newLine!==null)?.newLine??l.newStart+1;for(let h=d+1;h<p;h+=1)u(h);let s=l.lines.some(h=>h.kind==="del")?n.push({old:l.lines.filter(h=>h.kind!=="add").map(h=>h.text).join(`
`),new:""})-1:0,y=0;for(let h of l.lines){let x=N(h.kind,h.oldLine,h.newLine,h.text);r.push(x),h.kind==="del"?(i.push({key:x.key,block:s,side:"old",line:y}),y+=1,m+=1):(i.push({key:x.key,block:0,side:"new",line:(h.newLine??1)-1}),h.kind==="context"?y+=1:m-=1,d=h.newLine??d)}}for(let l=d+1;l<=t.length;l+=1)u(l);return{mode:"full",rows:r,highlight:{blocks:n,lines:i,firstLine:t[0]}}}function Ve(e){if(e.kind==="binary")return{mode:"diff",rows:[],highlight:null};if(e.kind==="deleted"){let u=e.lines.map((l,p)=>N("del",p+1,null,l));return{mode:"diff",rows:u,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:u.map((l,p)=>({key:l.key,block:0,side:"old",line:p})),firstLine:e.lines[0]}}}if(e.kind==="untracked"){let u=e.lines.map((l,p)=>N("add",null,p+1,l));return{mode:"file",rows:u,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:u.map((l,p)=>({key:l.key,block:0,side:"new",line:p})),firstLine:e.lines[0]}}}let t=[],r=[],n=[],i;for(let u of e.hunks){let l=r.length;r.push({old:u.lines.filter(s=>s.kind!=="add").map(s=>s.text).join(`
`),new:u.lines.filter(s=>s.kind!=="del").map(s=>s.text).join(`
`)}),t.push({kind:"hunk",header:ht(u)});let p=0,f=0;for(let s of u.lines){let y=N(s.kind,s.oldLine,s.newLine,s.text);t.push(y),s.kind==="del"?(n.push({key:y.key,block:l,side:"old",line:p}),p+=1):s.kind==="add"?(n.push({key:y.key,block:l,side:"new",line:f}),f+=1):(n.push({key:y.key,block:l,side:"new",line:f}),p+=1,f+=1),i===void 0&&(s.oldLine===1||s.newLine===1)&&(i=s.text)}}if(yt(e)){let u=t.filter(l=>l.kind==="line").map(l=>N(l.lineKind,null,l.newLine,l.text));return{mode:"file",rows:u,highlight:{blocks:[{old:"",new:r.map(l=>l.new).filter(l=>l!=="").join(`
`)}],lines:u.map((l,p)=>({key:l.key,block:0,side:"new",line:p})),firstLine:u[0]?.text}}}let m=e.full;return m!==void 0&&!e.truncated&&e.hunks.every(u=>u.newLines===0||u.newStart+u.newLines-1<=m.length)&&m!==void 0?vt(e,m):{mode:"diff",rows:t,highlight:{blocks:r,lines:n,firstLine:i}}}function qe(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function We(e){let t=0,r=0;for(let n of e.changed)t+=n.additions??0,r+=n.deletions??0;return{additions:t,deletions:r,files:e.changed.length,newImports:e.imports.newImports,droppedImports:e.imports.droppedImports,unresolved:e.unresolved.count,partial:e.indexed.complete?null:{parsed:e.indexed.parsed,total:e.indexed.files},note:e.indexed.note,indexedFiles:e.indexed.files}}var a=require("react/jsx-runtime"),$={kind:"worktree"};function gt(e){return e==="branch"?{kind:"branch"}:$}function we(e){return e.kind==="commit"?`commit:${e.hash}`:e.kind==="branch"?`branch:${e.baseRef??""}`:"worktree"}function Oe(e,t){switch(e){case"added":return t.statusAdded;case"modified":return t.statusModified;case"deleted":return t.statusDeleted;case"renamed":return t.statusRenamed;case"copied":return t.statusCopied;case"type-changed":return t.statusTypeChanged;case"untracked":return t.statusUntracked;case"conflicted":return t.statusConflicted;default:return t.statusUnknown}}function bt(e,t){switch(e){case"not-a-repo":return t.errorNotARepo;case"no-base":return t.errorNoBase;case"no-session":return t.errorNoSession;case"too-large":return t.errorTooLarge;case"conflicted":return t.errorConflicted;case"unreadable":return t.errorUnreadable;default:return t.errorUnknown}}function kt(e,t){switch(e){case"conflicted":return t.detailErrorConflicted;case"too-large":return t.detailErrorTooLarge;case"unreadable":return t.detailErrorUnreadable;case"bad-request":return t.detailErrorBadRequest;default:return t.detailErrorUnknown}}function Ke(e,t){return e==="binary"?t.markBinary:e==="untracked"?t.markUntracked:e==="conflicted"?t.markConflicted:null}function xt({file:e,strings:t,selected:r,hovered:n,onSelect:i,onOpen:m,onHover:d,onKey:u}){let l=Ne(e.path),p=fe(e),f=Ke(p.note,t),s=e.status==="deleted",y=e.oldPath===void 0?void 0:E(t.renameHint,{path:e.oldPath});return(0,a.jsxs)("div",{"data-testid":"review-row","data-path":e.path,"data-status":e.status,"data-deleted":s?"true":void 0,"data-selected":r?"true":"false","data-hovered":n?"true":void 0,role:"option","aria-selected":r,tabIndex:r?0:-1,title:y,"aria-label":y,onClick:()=>{i(e.path),m(e.path)},onKeyDown:h=>u(h,e.path),onPointerEnter:()=>d(e.path),onPointerLeave:()=>d(null),children:[(0,a.jsx)("span",{"data-rm":"mark","data-status":e.status,title:Oe(e.status,t),children:Ie(e.status)}),(0,a.jsxs)("span",{"data-rm":"path",children:[l.dir===""?null:(0,a.jsx)("span",{"data-rm":"path-dir",children:l.dir}),(0,a.jsx)("span",{"data-rm":"path-name",className:s?"rm-struck":void 0,children:l.name})]}),(0,a.jsx)("span",{"data-rm":"churn","data-note":p.note??void 0,children:f??he(p)})]})}function Rt({path:e,file:t,phase:r,strings:n,highlighter:i,onClose:m,bodyRef:d}){let u=t===void 0?void 0:fe(t),l=u===void 0?null:Ke(u.note,n);return(0,a.jsxs)("div",{"data-testid":"review-detail","data-rm":"detail",children:[(0,a.jsxs)("div",{"data-rm":"detail-header",children:[(0,a.jsx)("span",{"data-rm":"detail-path",children:e}),t===void 0?null:(0,a.jsx)("span",{"data-rm":"detail-status",children:Oe(t.status,n)}),u===void 0||l!==null?null:(0,a.jsx)("span",{"data-rm":"detail-churn",children:he(u)}),(0,a.jsx)("button",{type:"button","data-rm":"detail-close","aria-label":n.detailClose,onClick:m,children:"\xD7"})]}),(0,a.jsxs)("div",{"data-rm":"detail-body",ref:d,children:[r.kind==="dir"?(0,a.jsx)("p",{"data-rm":"detail-dir",children:n.detailUntrackedDir??"Untracked directory: git folds it into one row and does not list its files"}):null,r.kind==="loading"?(0,a.jsx)("p",{"data-rm":"detail-loading",children:n.loading}):null,r.kind==="error"?(0,a.jsx)("p",{"data-rm":"detail-error",children:kt(r.code,n)}):null,r.kind==="ready"?(0,a.jsx)(Ct,{diff:r.diff,path:e,strings:n,highlighter:i,bodyRef:d}):null]})]})}function St({text:e,spans:t}){if(t===void 0||t.length===0)return(0,a.jsx)(a.Fragment,{children:e});let r=[],n=0;return t.forEach((i,m)=>{i.from>n&&r.push(e.slice(n,i.from)),r.push((0,a.jsx)("span",{className:i.className,children:e.slice(i.from,i.to)},m)),n=i.to}),n<e.length&&r.push(e.slice(n)),(0,a.jsx)(a.Fragment,{children:r})}function Ct({diff:e,path:t,strings:r,highlighter:n,bodyRef:i}){let m=(0,c.useMemo)(()=>Ve(e),[e]),d=m.highlight,[u,l]=(0,c.useState)(H);if((0,c.useLayoutEffect)(()=>{let s=i.current;if(s===null)return;let y=m.mode==="full"?s.querySelector("[data-rm=diff-line][data-kind=add],[data-rm=diff-line][data-kind=del]"):null;if(y===null){s.scrollTop=0;return}let h=y.getBoundingClientRect().top-s.getBoundingClientRect().top;s.scrollTop=Math.max(0,s.scrollTop+h-60)},[m,i]),(0,c.useEffect)(()=>{if(d===null)return;let s=!0;return l(H),n.highlight(t,d).then(y=>{s&&l(y)},()=>{s&&l(H)}),()=>{s=!1}},[d,n,t]),e.kind==="binary"){let s=e.bytes===null?r.detailUnknownSize:qe(e.bytes);return(0,a.jsx)("p",{"data-rm":"detail-binary",children:E(r.detailBinary,{size:s})})}let p=m.rows;if(p.length===0)return(0,a.jsx)("p",{"data-rm":"detail-empty",children:r.detailEmpty});let f=m.mode!=="diff";return(0,a.jsxs)(a.Fragment,{children:[e.kind==="text"&&e.truncated?(0,a.jsx)("p",{"data-rm":"detail-truncated",children:r.detailTruncated}):null,(0,a.jsx)("div",{"data-rm":"diff","data-mode":m.mode,children:p.map(s=>s.kind==="hunk"?(0,a.jsx)("div",{"data-rm":"diff-hunk",children:s.header},`hunk:${s.header}`):(0,a.jsxs)("div",{"data-rm":"diff-line","data-kind":s.lineKind,children:[f?null:(0,a.jsx)("span",{"data-rm":"diff-old",children:s.oldLine??""}),(0,a.jsx)("span",{"data-rm":"diff-new",children:f?s.newLine??s.oldLine:s.newLine}),m.mode==="file"?null:(0,a.jsx)("span",{"data-rm":"diff-sign",children:s.sign}),(0,a.jsx)("span",{"data-rm":"diff-text",children:(0,a.jsx)(St,{text:s.text,spans:u.get(s.key)})})]},s.key))})]})}function _e({strings:e,runtime:t=Fe(),workbench:r,highlighter:n=Te()}){let i=Be();return function({sessionId:d,viewRequest:u,completeViewRequest:l}){let p=(0,c.useMemo)(()=>i.forSession(d),[i,d]),[f,s]=(0,c.useState)(()=>p.scope??$),y=(0,c.useRef)(f);y.current=f;let h=we(f),[x,z]=(0,c.useState)({kind:"idle"}),[ye,D]=(0,c.useState)(()=>p.selectedPath),[L,P]=(0,c.useState)(()=>p.openPath),[re,X]=(0,c.useState)(void 0),[ve,S]=(0,c.useState)(void 0),[ge,U]=(0,c.useState)({kind:"idle"}),[Ye,be]=(0,c.useState)(null),F=(0,c.useRef)(0),T=(0,c.useRef)(0),B=(0,c.useRef)(0),ae=(0,c.useRef)(d),Ze=(0,c.useRef)(null),A=(0,c.useRef)(p.openPath),ke=(0,c.useRef)(void 0),Y=(0,c.useCallback)((o,v)=>{F.current+=1;let g=F.current;z({kind:"loading"}),t.loadSnapshot(o,v).then(b=>{F.current===g&&z(b.ok?{kind:"ready",snapshot:b.snapshot}:{kind:"error",code:b.error.code})},()=>{F.current===g&&z({kind:"error",code:"unreadable"})})},[t]),V=(0,c.useCallback)((o,v,g)=>{T.current+=1;let b=T.current;if(P(g),g.endsWith("/")){S({kind:"dir"});return}S({kind:"loading",path:g}),t.loadDiff(o,v,g).then(C=>{T.current===b&&S(C.ok?{kind:"ready",diff:C.diff}:{kind:"error",code:C.error.code})},()=>{T.current===b&&S({kind:"error",code:"unreadable"})})},[t]),Z=(0,c.useCallback)((o,v)=>{let g=t.loadIndex;if(g===void 0){U({kind:"idle"});return}B.current+=1;let b=B.current;U({kind:"loading"}),g.call(t,o,v).then(C=>{B.current===b&&U(C.ok?{kind:"ready",index:C.index}:{kind:"error",code:C.error.code})},()=>{B.current===b&&U({kind:"error",code:"unreadable"})})},[t]),q=(0,c.useCallback)(o=>{we(y.current)!==we(o)&&(F.current+=1,T.current+=1,B.current+=1,A.current=void 0,delete p.selectedPath,delete p.openPath,D(void 0),P(void 0),S(void 0),be(null),X(void 0),z({kind:"loading"}),U({kind:"loading"}),y.current=o,s(o))},[p]);(0,c.useEffect)(()=>{if(d===void 0||d===""){F.current+=1,T.current+=1,B.current+=1,ae.current=d,A.current=void 0,z({kind:"idle"}),U({kind:"idle"}),D(void 0),P(void 0),S(void 0);return}if(ae.current!==d){ae.current=d,A.current=void 0,delete p.selectedPath,delete p.openPath,y.current=$,s($),T.current+=1,P(void 0),S(void 0),D(void 0),Y(d,$),Z(d,$);return}Y(d,f),Z(d,f)},[d,h,Y,Z]),(0,c.useEffect)(()=>{let o=u;if(o==null||o.view!==_)return;let v=`${o.view}:${o.focus}`;if(ke.current===v)return;ke.current=v;let g=ue(o.focus);g!==void 0&&(q(g.scope),X(g.path)),l?.()},[u,l,q]),(0,c.useEffect)(()=>{let o=r?.viewFocus;if(o===void 0)return;let v=()=>{let g=o.take(_);if(g===void 0)return;let b=ue(g);b!==void 0&&(q(b.scope),X(b.path))};return v(),o.subscribe?.(v)},[r,q]),(0,c.useEffect)(()=>{if(re===void 0||d===void 0||d===""||x.kind!=="ready")return;let o=x.snapshot.files.find(v=>v.path===re);X(void 0),o!==void 0&&(D(o.path),o.path!==L&&V(d,y.current,o.path))},[re,x,d,L,V]);let W=(0,c.useMemo)(()=>({statNewImports:e.statNewImports??"New imports",statDroppedImports:e.statDroppedImports??"Dropped imports",indexPartial:e.indexPartial??"indexed {parsed}/{total}",unresolved:e.unresolved??"\u2265{count} unresolved (incl. external)",unresolvedHint:e.unresolvedHint??"External packages and dynamic imports are counted here and are not drawn as edges."}),[e.statNewImports,e.statDroppedImports,e.indexPartial,e.unresolved,e.unresolvedHint]),xe=ge.kind==="ready"?ge.index:void 0,Je=(0,c.useCallback)(o=>{be(o)},[]),ne=o=>{q(gt(o))},Qe=()=>{d===void 0||d===""||(Y(d,f),Z(d,f))},et=d!==void 0&&d!=="",k=xe===void 0?void 0:We(xe),w=x.kind==="ready"?x.snapshot:void 0,J=w===void 0?void 0:ze(w),R=w===void 0?[]:$e(w.files),ie=f.kind==="commit"?E(e.scopeCommit,{hash:f.hash.slice(0,7)}):void 0,tt=w===void 0?void 0:ie!==void 0?ie:w.scope==="branch"&&w.baseRef!==null?E(e.listMetaBranch,{base:Ae(w.baseRef)}):e.listMetaWorktree,O=R.some(o=>o.path===ye)?ye:R[0]?.path,Re=L===void 0?void 0:R.find(o=>o.path===L),I=Re===void 0?void 0:L;(0,c.useEffect)(()=>{let o=A.current;o===void 0||w===void 0||(A.current=void 0,!(d===void 0||d===""||!R.some(v=>v.path===o))&&V(d,f,o))},[w,R,d,h,V]),(0,c.useEffect)(()=>{p.scope=f},[p,h]),(0,c.useEffect)(()=>{w!==void 0&&(O===void 0?delete p.selectedPath:p.selectedPath=O)},[p,O,w]),(0,c.useEffect)(()=>{w!==void 0&&(I===void 0?delete p.openPath:p.openPath=I)},[p,I,w]);let Se=o=>{d===void 0||d===""||o!==L&&V(d,f,o)},Ce=o=>{if(R.length===0)return;let v=R.findIndex(at=>at.path===O),g=Math.min(R.length-1,Math.max(0,(v<0?0:v)+o)),b=R[g];if(b===void 0)return;D(b.path),document.querySelector(`[data-testid="review-row"][data-path="${CSS.escape(b.path)}"]`)?.focus()},rt=(o,v)=>{if(o.key==="Enter"||o.key===" "){o.preventDefault(),D(v),Se(v);return}if(o.key==="Escape"){L!==void 0&&(o.preventDefault(),P(void 0),S(void 0));return}if(o.key==="ArrowDown"){o.preventDefault(),Ce(1);return}o.key==="ArrowUp"&&(o.preventDefault(),Ce(-1))};return(0,a.jsxs)("div",{"data-testid":"review-map","data-conversation-composer-overlay":"",children:[(0,a.jsxs)("div",{"data-rm":"header",children:[(0,a.jsx)("h2",{"data-rm":"title",children:e.title}),(0,a.jsx)("span",{"data-rm":"repo-name",children:w?.repo??e.repoFallback}),w===void 0?null:(0,a.jsxs)("span",{"data-rm":"head","data-head-kind":w.head.kind,children:[w.head.kind==="branch"?w.head.ref:"HEAD"," ",w.head.shortHash]}),(0,a.jsxs)("span",{"data-rm":"scope",role:"group",children:[(0,a.jsx)("button",{type:"button","data-rm":"scope-worktree","aria-pressed":f.kind==="worktree",onClick:()=>ne("worktree"),children:e.scopeWorktree}),(0,a.jsx)("button",{type:"button","data-rm":"scope-branch","aria-pressed":f.kind==="branch",onClick:()=>ne("branch"),children:e.scopeBranch}),f.kind==="commit"?(0,a.jsx)("button",{type:"button","data-rm":"scope-commit","data-hash":f.hash,title:f.hash,"aria-pressed":"true",disabled:!0,children:ie}):null]}),(0,a.jsx)("button",{type:"button","data-rm":"refresh",onClick:Qe,disabled:!et,children:e.refresh})]}),x.kind==="idle"?(0,a.jsxs)("div",{"data-rm":"empty",children:[(0,a.jsx)("p",{"data-rm":"empty-title",children:e.empty}),(0,a.jsx)("p",{"data-rm":"empty-hint",children:e.emptyHint})]}):null,x.kind==="loading"?(0,a.jsx)("p",{"data-rm":"loading",children:e.loading}):null,x.kind==="error"?(0,a.jsx)("p",{"data-rm":"error",children:bt(x.code,e)}):null,w!==void 0&&J!==void 0?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{"data-rm":"stats",children:[(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"lines",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:e.statLines}),(0,a.jsxs)("span",{"data-rm":"stat-value",children:[(0,a.jsx)("span",{"data-rm":"stat-add",children:G("+",k?.additions??J.additions)})," ",(0,a.jsx)("span",{"data-rm":"stat-del",children:G("-",k?.deletions??J.deletions)})]})]}),(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"files",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:e.statFiles}),(0,a.jsx)("span",{"data-rm":"stat-value",children:k?.files??J.files}),f.kind==="worktree"?(0,a.jsx)("span",{"data-rm":"uncommitted",children:E(e.uncommitted,{count:String(w.uncommitted)})}):null]}),k===void 0?null:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"new-imports",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:W.statNewImports}),(0,a.jsx)("span",{"data-rm":"stat-value","data-rm-value":"new-imports",children:G("+",k.newImports)})]}),(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"dropped-imports",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:W.statDroppedImports}),(0,a.jsx)("span",{"data-rm":"stat-value","data-rm-value":"dropped-imports",children:G("-",k.droppedImports)}),k.unresolved>0?(0,a.jsx)("span",{"data-rm":"unresolved","data-count":k.unresolved,title:W.unresolvedHint,children:E(W.unresolved,{count:String(k.unresolved)})}):null,k.partial===null?null:(0,a.jsx)("span",{"data-rm":"index-partial","data-parsed":k.partial.parsed,"data-total":k.partial.total,title:k.note??void 0,children:E(W.indexPartial,{parsed:String(k.partial.parsed),total:String(k.partial.total)})})]})]})]}),(0,a.jsxs)("div",{"data-rm":"split","data-open":I===void 0?"false":"true",children:[(0,a.jsxs)("div",{"data-rm":"list",role:"listbox","aria-label":e.title,children:[(0,a.jsxs)("div",{"data-rm":"list-meta",children:[(0,a.jsx)("span",{"data-rm":"list-scope",children:tt}),(0,a.jsx)("span",{"data-rm":"list-sort",children:e.listSort})]}),R.length===0?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{"data-rm":"list-empty",children:f.kind==="commit"?e.listEmptyCommit??"This commit has no changes":w.scope==="branch"?e.listEmptyBranch??"No difference from the base":e.listEmpty}),w.scope==="worktree"?(0,a.jsx)("button",{type:"button","data-testid":"review-empty-to-branch","data-rm":"list-empty-action",onClick:()=>ne("branch"),children:e.listEmptyToBranch??"Compare the branch"}):null]}):R.map(o=>(0,a.jsx)(xt,{file:o,strings:e,selected:o.path===O,hovered:o.path===Ye,onSelect:D,onOpen:Se,onHover:Je,onKey:rt},o.path))]}),I===void 0||ve===void 0?null:(0,a.jsx)(Rt,{path:I,file:Re,phase:ve,strings:e,highlighter:n,bodyRef:Ze,onClose:()=>{P(void 0),S(void 0)}})]})]}):null]})}}var je=["slots","locale","workbench"],te,M;function Dt(e){let t=e.locale.getSnapshot?.();return typeof t?.active=="string"?t.active:"zh"}function Ge(e){Ue();let t=e.workbench??void 0,r=e.locale.bind(Q);te?.();let n=e.locale.register(Q,{zh:se,en:pe});te=n;let i=_e({strings:{title:r("review-map.tabTitle"),repoFallback:r("review-map.repoFallback"),scopeWorktree:r("review-map.scopeWorktree"),scopeBranch:r("review-map.scopeBranch"),scopeCommit:r("review-map.scopeCommit"),listEmptyCommit:r("review-map.listEmptyCommit"),refresh:r("review-map.refresh"),statLines:r("review-map.statLines"),statFiles:r("review-map.statFiles"),statNewImports:r("review-map.statNewImports"),statDroppedImports:r("review-map.statDroppedImports"),indexPartial:r("review-map.indexPartial"),unresolved:r("review-map.unresolved"),unresolvedHint:r("review-map.unresolvedHint"),uncommitted:r("review-map.uncommitted"),listMetaWorktree:r("review-map.listMetaWorktree"),listMetaBranch:r("review-map.listMetaBranch"),listSort:r("review-map.listSort"),listEmpty:r("review-map.listEmpty"),listEmptyBranch:r("review-map.listEmptyBranch"),listEmptyToBranch:r("review-map.listEmptyToBranch"),markBinary:r("review-map.markBinary"),markUntracked:r("review-map.markUntracked"),markConflicted:r("review-map.markConflicted"),renameHint:r("review-map.renameHint"),statusAdded:r("review-map.statusAdded"),statusModified:r("review-map.statusModified"),statusDeleted:r("review-map.statusDeleted"),statusRenamed:r("review-map.statusRenamed"),statusCopied:r("review-map.statusCopied"),statusTypeChanged:r("review-map.statusTypeChanged"),statusUntracked:r("review-map.statusUntracked"),statusConflicted:r("review-map.statusConflicted"),statusUnknown:r("review-map.statusUnknown"),errorNotARepo:r("review-map.errorNotARepo"),errorNoBase:r("review-map.errorNoBase"),errorNoSession:r("review-map.errorNoSession"),errorTooLarge:r("review-map.errorTooLarge"),errorConflicted:r("review-map.errorConflicted"),errorUnreadable:r("review-map.errorUnreadable"),errorUnknown:r("review-map.errorUnknown"),loading:r("review-map.loading"),empty:r("review-map.empty"),emptyHint:r("review-map.emptyHint"),detailClose:r("review-map.detailClose"),detailTruncated:r("review-map.detailTruncated"),detailBinary:r("review-map.detailBinary"),detailUnknownSize:r("review-map.detailUnknownSize"),detailEmpty:r("review-map.detailEmpty"),detailUntrackedDir:r("review-map.detailUntrackedDir"),detailErrorConflicted:r("review-map.detailErrorConflicted"),detailErrorTooLarge:r("review-map.detailErrorTooLarge"),detailErrorUnreadable:r("review-map.detailErrorUnreadable"),detailErrorBadRequest:r("review-map.detailErrorBadRequest"),detailErrorUnknown:r("review-map.detailErrorUnknown")},...t===void 0?{}:{workbench:t}}),m;return e.slots.inject(oe,()=>{M?.();let d=e.slots.register({name:oe,id:_,order:140,label:()=>Dt(e).startsWith("zh")?se["review-map.tabTitle"]:pe["review-map.tabTitle"],locale:Q},i);return M=d,m=d,()=>{d(),M===d&&(M=void 0)}}),()=>{m!==void 0&&M===m&&(M(),M=void 0),m=void 0,te===n&&(n(),te=void 0)}}function Lt(e){Le(e)}var Xe={name:K,inject:je,apply:Ge},Tt=Xe;

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
