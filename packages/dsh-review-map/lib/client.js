window.__ModuleLoader__.load({
  id: "dsh-review-map",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var ie=Object.defineProperty;var rt=Object.getOwnPropertyDescriptor;var at=Object.getOwnPropertyNames;var nt=Object.prototype.hasOwnProperty;var it=(e,t)=>{for(var r in t)ie(e,r,{get:t[r],enumerable:!0})},ot=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let d of at(t))!nt.call(e,d)&&d!==r&&ie(e,d,{get:()=>t[d],enumerable:!(n=rt(t,d))||n.enumerable});return e};var dt=e=>ot(ie({},"__esModule",{value:!0}),e);var Ct={};it(Ct,{apply:()=>je,boot:()=>Rt,clientPlugin:()=>Ge,default:()=>St,inject:()=>Ke});module.exports=dt(Ct);var W="dsh-review-map",oe="conversation.view",O="review-map";var Z="review-map",J="/review-map/api";function Se(e){return/^[0-9a-fA-F]{4,64}$/u.test(e)}var Ce="client.highlight.js",C=new Map,Ee=null,_=null;function De(e){Ee=e}function st(){if(_!==null)return _;let e=Ee;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${W}: the loader require was not handed over`));let t=e.async(`./${Ce}`).then(r=>{let n=r;if(n===null||typeof n.languageOf!="function"||n.renderer!=="highlight")throw new Error(`${W}: chunk ${Ce} is not the highlighter`);return n.boot?.(e),n});return _=t,t.catch(()=>{_===t&&(_=null)}),t}function Te(){return{async highlight(e,t){let r;try{r=await st()}catch{return C}let n=r.languageOf(e,t.firstLine);if(n===null)return C;try{let d=await Promise.all(t.blocks.map(async i=>({old:i.old===""?[]:await r.tokenize(i.old,n),new:i.new===""?[]:await r.tokenize(i.new,n)}))),l=new Map;for(let i of t.lines){let m=d[i.block];m!==void 0&&l.set(i.key,(i.side==="old"?m.old:m.new)[i.line]??[])}return l}catch{return C}}}}var de={"review-map.tabTitle":"\u8BC4\u5BA1","review-map.repoFallback":"\u672A\u77E5\u4ED3\u5E93","review-map.scopeWorktree":"\u672A\u63D0\u4EA4","review-map.scopeBranch":"\u5206\u652F\u5BF9\u6BD4","review-map.scopeCommit":"\u63D0\u4EA4 {hash}","review-map.listEmptyCommit":"\u8BE5\u63D0\u4EA4\u6CA1\u6709\u6539\u52A8","review-map.refresh":"\u91CD\u65B0\u8BFB\u53D6","review-map.statLines":"\u6E90\u7801\u884C","review-map.statFiles":"\u6539\u52A8\u6587\u4EF6","review-map.statNewImports":"\u65B0\u589E\u5BFC\u5165","review-map.statDroppedImports":"\u4E22\u5931\u5BFC\u5165","review-map.indexPartial":"\u7D22\u5F15 {parsed}/{total}","review-map.unresolved":"\u2265{count} \u672A\u89E3\u6790\uFF08\u542B\u5916\u90E8\u4F9D\u8D56\uFF09","review-map.unresolvedHint":"\u5916\u90E8\u5305\u4E0E\u52A8\u6001 import \u8BA1\u5165\u6B64\u5904\uFF0C\u4E0D\u753B\u4F9D\u8D56\u8FB9\u3002","review-map.uncommitted":"\u672A\u63D0\u4EA4 {count}","review-map.listMetaWorktree":"\u672A\u63D0\u4EA4\u6539\u52A8","review-map.listMetaBranch":"\u5BF9\u6BD4 {base}","review-map.listSort":"\u6309\u53D8\u66F4\u91CF\u6392\u5E8F","review-map.listEmpty":"\u5DE5\u4F5C\u533A\u6CA1\u6709\u53D8\u66F4","review-map.listEmptyBranch":"\u4E0E\u57FA\u7EBF\u6CA1\u6709\u5DEE\u5F02","review-map.listEmptyToBranch":"\u67E5\u770B\u5206\u652F\u5BF9\u6BD4","review-map.renameHint":"\u539F\u8DEF\u5F84 {path}","review-map.markBinary":"\u4E8C\u8FDB\u5236","review-map.markUntracked":"\u672A\u8DDF\u8E2A","review-map.markConflicted":"\u51B2\u7A81","review-map.statusAdded":"\u65B0\u589E","review-map.statusModified":"\u4FEE\u6539","review-map.statusDeleted":"\u5220\u9664","review-map.statusRenamed":"\u91CD\u547D\u540D","review-map.statusCopied":"\u590D\u5236","review-map.statusTypeChanged":"\u7C7B\u578B\u53D8\u66F4","review-map.statusUntracked":"\u672A\u8DDF\u8E2A","review-map.statusConflicted":"\u51B2\u7A81","review-map.statusUnknown":"\u672A\u77E5","review-map.loading":"\u52A0\u8F7D\u4E2D","review-map.empty":"\u9009\u62E9\u4F1A\u8BDD\u540E\u52A0\u8F7D\u53D8\u66F4","review-map.emptyHint":"\u8BC4\u5BA1\u89C6\u56FE\u4F1A\u5728\u8FD9\u91CC\u6309\u53D8\u66F4\u8303\u56F4\u94FA\u5F00\u3002","review-map.detailClose":"\u5173\u95ED\u8BE6\u60C5","review-map.detailTruncated":"\u5DF2\u622A\u65AD","review-map.detailBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","review-map.detailUnknownSize":"\u672A\u77E5\u5927\u5C0F","review-map.detailEmpty":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","review-map.detailUntrackedDir":"\u672A\u8DDF\u8E2A\u76EE\u5F55\uFF1Agit \u628A\u6574\u4E2A\u76EE\u5F55\u6298\u53E0\u6210\u4E00\u884C\uFF0C\u5185\u5BB9\u4E0D\u9010\u6587\u4EF6\u5217\u51FA","review-map.detailErrorConflicted":"\u6587\u4EF6\u6709\u672A\u89E3\u51B3\u7684\u51B2\u7A81","review-map.detailErrorTooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u5DF2\u8DF3\u8FC7","review-map.detailErrorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.detailErrorBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","review-map.detailErrorUnknown":"\u8BFB\u53D6\u8BE5\u6587\u4EF6\u65F6\u51FA\u9519","review-map.errorNotARepo":"\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u662F git \u4ED3\u5E93","review-map.errorNoBase":"\u4ED3\u5E93\u6CA1\u6709\u53EF\u6BD4\u57FA\u7EBF","review-map.errorNoSession":"\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A","review-map.errorTooLarge":"\u53D8\u66F4\u592A\u5927\uFF0C\u65E0\u6CD5\u5B8C\u6574\u8BFB\u53D6","review-map.errorConflicted":"\u8BE5\u6587\u4EF6\u5904\u4E8E\u51B2\u7A81\u4E2D","review-map.errorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.errorUnknown":"\u8BFB\u53D6\u53D8\u66F4\u65F6\u51FA\u9519"},se={"review-map.tabTitle":"Review","review-map.repoFallback":"Unknown repository","review-map.scopeWorktree":"Uncommitted","review-map.scopeBranch":"Branch","review-map.scopeCommit":"Commit {hash}","review-map.listEmptyCommit":"This commit has no changes","review-map.refresh":"Refresh","review-map.statLines":"Source lines","review-map.statFiles":"Files changed","review-map.statNewImports":"New imports","review-map.statDroppedImports":"Dropped imports","review-map.indexPartial":"indexed {parsed}/{total}","review-map.unresolved":"\u2265{count} unresolved (incl. external)","review-map.unresolvedHint":"External packages and dynamic imports are counted here and are not drawn as edges.","review-map.uncommitted":"{count} uncommitted","review-map.listMetaWorktree":"Uncommitted changes","review-map.listMetaBranch":"Against {base}","review-map.listSort":"Sorted by churn","review-map.listEmpty":"No changes in this workspace","review-map.listEmptyBranch":"No difference from the base","review-map.listEmptyToBranch":"Compare the branch","review-map.renameHint":"was {path}","review-map.markBinary":"binary","review-map.markUntracked":"untracked","review-map.markConflicted":"conflict","review-map.statusAdded":"added","review-map.statusModified":"modified","review-map.statusDeleted":"deleted","review-map.statusRenamed":"renamed","review-map.statusCopied":"copied","review-map.statusTypeChanged":"type changed","review-map.statusUntracked":"untracked","review-map.statusConflicted":"conflicted","review-map.statusUnknown":"unknown","review-map.loading":"Loading","review-map.empty":"Select a session to load its changes","review-map.emptyHint":"The review map will lay the change set out here.","review-map.detailClose":"Close the detail","review-map.detailTruncated":"Truncated","review-map.detailBinary":"Binary file, {size}","review-map.detailUnknownSize":"size unknown","review-map.detailEmpty":"This file has no diff to show","review-map.detailUntrackedDir":"Untracked directory: git folds it into one row and does not list its files","review-map.detailErrorConflicted":"This file has an unresolved conflict","review-map.detailErrorTooLarge":"This file is too large and was skipped","review-map.detailErrorUnreadable":"The read failed","review-map.detailErrorBadRequest":"This file cannot be read","review-map.detailErrorUnknown":"Something went wrong reading this file","review-map.errorNotARepo":"This directory is not a git repository","review-map.errorNoBase":"This repository has no baseline to compare against","review-map.errorNoSession":"This session has no workspace","review-map.errorTooLarge":"The change is too large to read in full","review-map.errorConflicted":"This file is in conflict","review-map.errorUnreadable":"The read failed","review-map.errorUnknown":"Something went wrong reading the changes"};var He=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function lt(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function pt(e){return`hl-syn-${e}`}function Me(e,t){let r=He.map(d=>`  --${t}-syn-${d.id}: ${lt(d.id)};`),n=He.map(d=>{let l=[`color: var(--${t}-syn-${d.id})`];return d.italic===!0&&l.push("font-style: italic"),d.weight!==void 0&&l.push(`font-weight: ${d.weight}`),d.underline===!0&&l.push("text-decoration: underline"),`${e} .${pt(d.id)} { ${l.join("; ")}; }`});return[`${e} {`,...r,"}","",...n,""].join(`
`)}var Le="data-dsh-review-map",mt=`${Me('[data-testid="review-map"]',"rm")}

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
`;function Pe(e=typeof document>"u"?void 0:document){if(e===void 0)return;let t=e.querySelector(`style[${Le}]`);if(t!==null)return t;let r=e.createElement("style");return r.setAttribute(Le,""),r.textContent=mt,e.head.append(r),r}var p=require("react");async function le(e,t){let r=await e(t);if(!r.ok)throw new Error(`${t} answered ${String(r.status)}`);return await r.json()}function pe(e,t){let r=new URLSearchParams({sessionId:e,scope:t.kind});return t.kind==="branch"&&t.baseRef!==void 0&&r.set("base",t.baseRef),t.kind==="commit"&&r.set("commit",t.hash),r}function Ue(e=fetch){return{async loadSnapshot(t,r){let n=pe(t,r);return await le(e,`${J}/state?${n.toString()}`)},async loadDiff(t,r,n){let d=pe(t,r);return d.set("path",n),await le(e,`${J}/diff?${d.toString()}`)},async loadIndex(t,r){let n=pe(t,r);return await le(e,`${J}/index?${n.toString()}`)}}}function me(e){if(e===void 0||!e.startsWith("commit:"))return;let t=e.slice(7);if(Se(t))return{kind:"commit",hash:t.toLowerCase()}}function Fe(){let e=new Map;return{forSession(t){let r=t??"",n=e.get(r);if(n!==void 0)return n;let d={};return e.set(r,d),d}}}function Be(e){switch(e){case"added":return"A";case"modified":return"M";case"deleted":return"D";case"renamed":return"R";case"copied":return"C";case"type-changed":return"T";case"untracked":return"U";case"conflicted":return"!";default:return"?"}}function ue(e){if(e.status==="conflicted")return{additions:null,deletions:null,note:"conflicted"};if(e.untracked)return{additions:null,deletions:null,note:"untracked"};if(e.binary)return{additions:null,deletions:null,note:"binary"};let t=e.additions!==null&&e.additions>0?e.additions:null,r=e.deletions!==null&&e.deletions>0?e.deletions:null;return{additions:t,deletions:r,note:null}}function K(e,t){return t===0?"0":`${e==="+"?"+":"\u2212"}${String(t)}`}function fe(e){let t=[];return e.additions!==null&&t.push(`+${String(e.additions)}`),e.deletions!==null&&t.push(`\u2212${String(e.deletions)}`),t.join(" ")}function Ie(e){let t=e.lastIndexOf("/");return t<0?{dir:"",name:e}:{dir:e.slice(0,t+1),name:e.slice(t+1)}}function Ne(e){let t=r=>(r.additions??0)+(r.deletions??0);return[...e].sort((r,n)=>{let d=t(n)-t(r);return d!==0?d:r.path<n.path?-1:r.path>n.path?1:0})}function $e(e){let t=e.summary,r=t!==void 0&&t.files>0?t.files:e.files.length;if(t!==void 0&&t.files>0)return{files:r,additions:t.additions,deletions:t.deletions};let n=0,d=0;for(let l of e.files)n+=l.additions??0,d+=l.deletions??0;return{files:r,additions:n,deletions:d}}function ze(e){return e.slice(0,7)}function x(e,t){return e.replace(/\{(\w+)\}/gu,(r,n)=>t[n]??r)}function ct(e){let t=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?t:`${t} ${e.heading}`}function ut(e){return e==="add"?"+":e==="del"?"\u2212":" "}function ce(e,t,r,n){return{kind:"line",key:`${String(t??"x")}:${String(r??"x")}`,lineKind:e,oldLine:t,newLine:r,sign:ut(e),text:n}}function Ae(e){if(e.kind==="binary")return{rows:[],highlight:null};if(e.kind==="deleted"){let l=e.lines.map((i,m)=>ce("del",m+1,null,i));return{rows:l,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:l.map((i,m)=>({key:i.key,block:0,side:"old",line:m})),firstLine:e.lines[0]}}}if(e.kind==="untracked"){let l=e.lines.map((i,m)=>ce("add",null,m+1,i));return{rows:l,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:l.map((i,m)=>({key:i.key,block:0,side:"new",line:m})),firstLine:e.lines[0]}}}let t=[],r=[],n=[],d;for(let l of e.hunks){let i=r.length;r.push({old:l.lines.filter(o=>o.kind!=="add").map(o=>o.text).join(`
`),new:l.lines.filter(o=>o.kind!=="del").map(o=>o.text).join(`
`)}),t.push({kind:"hunk",header:ct(l)});let m=0,w=0;for(let o of l.lines){let c=ce(o.kind,o.oldLine,o.newLine,o.text);t.push(c),o.kind==="del"?(n.push({key:c.key,block:i,side:"old",line:m}),m+=1):o.kind==="add"?(n.push({key:c.key,block:i,side:"new",line:w}),w+=1):(n.push({key:c.key,block:i,side:"new",line:w}),m+=1,w+=1),d===void 0&&(o.oldLine===1||o.newLine===1)&&(d=o.text)}}return{rows:t,highlight:{blocks:r,lines:n,firstLine:d}}}function Ve(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function qe(e){let t=0,r=0;for(let n of e.changed)t+=n.additions??0,r+=n.deletions??0;return{additions:t,deletions:r,files:e.changed.length,newImports:e.imports.newImports,droppedImports:e.imports.droppedImports,unresolved:e.unresolved.count,partial:e.indexed.complete?null:{parsed:e.indexed.parsed,total:e.indexed.files},note:e.indexed.note,indexedFiles:e.indexed.files}}var a=require("react/jsx-runtime"),B={kind:"worktree"};function ft(e){return e==="branch"?{kind:"branch"}:B}function he(e){return e.kind==="commit"?`commit:${e.hash}`:e.kind==="branch"?`branch:${e.baseRef??""}`:"worktree"}function We(e,t){switch(e){case"added":return t.statusAdded;case"modified":return t.statusModified;case"deleted":return t.statusDeleted;case"renamed":return t.statusRenamed;case"copied":return t.statusCopied;case"type-changed":return t.statusTypeChanged;case"untracked":return t.statusUntracked;case"conflicted":return t.statusConflicted;default:return t.statusUnknown}}function ht(e,t){switch(e){case"not-a-repo":return t.errorNotARepo;case"no-base":return t.errorNoBase;case"no-session":return t.errorNoSession;case"too-large":return t.errorTooLarge;case"conflicted":return t.errorConflicted;case"unreadable":return t.errorUnreadable;default:return t.errorUnknown}}function wt(e,t){switch(e){case"conflicted":return t.detailErrorConflicted;case"too-large":return t.detailErrorTooLarge;case"unreadable":return t.detailErrorUnreadable;case"bad-request":return t.detailErrorBadRequest;default:return t.detailErrorUnknown}}function Oe(e,t){return e==="binary"?t.markBinary:e==="untracked"?t.markUntracked:e==="conflicted"?t.markConflicted:null}function yt({file:e,strings:t,selected:r,hovered:n,onSelect:d,onOpen:l,onHover:i,onKey:m}){let w=Ie(e.path),o=ue(e),c=Oe(o.note,t),I=e.status==="deleted",R=e.oldPath===void 0?void 0:x(t.renameHint,{path:e.oldPath});return(0,a.jsxs)("div",{"data-testid":"review-row","data-path":e.path,"data-status":e.status,"data-deleted":I?"true":void 0,"data-selected":r?"true":"false","data-hovered":n?"true":void 0,role:"option","aria-selected":r,tabIndex:r?0:-1,title:R,"aria-label":R,onClick:()=>{d(e.path),l(e.path)},onKeyDown:N=>m(N,e.path),onPointerEnter:()=>i(e.path),onPointerLeave:()=>i(null),children:[(0,a.jsx)("span",{"data-rm":"mark","data-status":e.status,title:We(e.status,t),children:Be(e.status)}),(0,a.jsxs)("span",{"data-rm":"path",children:[w.dir===""?null:(0,a.jsx)("span",{"data-rm":"path-dir",children:w.dir}),(0,a.jsx)("span",{"data-rm":"path-name",className:I?"rm-struck":void 0,children:w.name})]}),(0,a.jsx)("span",{"data-rm":"churn","data-note":o.note??void 0,children:c??fe(o)})]})}function vt({path:e,file:t,phase:r,strings:n,highlighter:d,onClose:l,bodyRef:i}){let m=t===void 0?void 0:ue(t),w=m===void 0?null:Oe(m.note,n);return(0,a.jsxs)("div",{"data-testid":"review-detail","data-rm":"detail",children:[(0,a.jsxs)("div",{"data-rm":"detail-header",children:[(0,a.jsx)("span",{"data-rm":"detail-path",children:e}),t===void 0?null:(0,a.jsx)("span",{"data-rm":"detail-status",children:We(t.status,n)}),m===void 0||w!==null?null:(0,a.jsx)("span",{"data-rm":"detail-churn",children:fe(m)}),(0,a.jsx)("button",{type:"button","data-rm":"detail-close","aria-label":n.detailClose,onClick:l,children:"\xD7"})]}),(0,a.jsxs)("div",{"data-rm":"detail-body",ref:i,children:[r.kind==="dir"?(0,a.jsx)("p",{"data-rm":"detail-dir",children:n.detailUntrackedDir??"Untracked directory: git folds it into one row and does not list its files"}):null,r.kind==="loading"?(0,a.jsx)("p",{"data-rm":"detail-loading",children:n.loading}):null,r.kind==="error"?(0,a.jsx)("p",{"data-rm":"detail-error",children:wt(r.code,n)}):null,r.kind==="ready"?(0,a.jsx)(bt,{diff:r.diff,path:e,strings:n,highlighter:d}):null]})]})}function gt({text:e,spans:t}){if(t===void 0||t.length===0)return(0,a.jsx)(a.Fragment,{children:e});let r=[],n=0;return t.forEach((d,l)=>{d.from>n&&r.push(e.slice(n,d.from)),r.push((0,a.jsx)("span",{className:d.className,children:e.slice(d.from,d.to)},l)),n=d.to}),n<e.length&&r.push(e.slice(n)),(0,a.jsx)(a.Fragment,{children:r})}function bt({diff:e,path:t,strings:r,highlighter:n}){let d=(0,p.useMemo)(()=>Ae(e),[e]),l=d.highlight,[i,m]=(0,p.useState)(C);if((0,p.useEffect)(()=>{if(l===null)return;let o=!0;return m(C),n.highlight(t,l).then(c=>{o&&m(c)},()=>{o&&m(C)}),()=>{o=!1}},[l,n,t]),e.kind==="binary"){let o=e.bytes===null?r.detailUnknownSize:Ve(e.bytes);return(0,a.jsx)("p",{"data-rm":"detail-binary",children:x(r.detailBinary,{size:o})})}let w=d.rows;return w.length===0?(0,a.jsx)("p",{"data-rm":"detail-empty",children:r.detailEmpty}):(0,a.jsxs)(a.Fragment,{children:[e.kind==="text"&&e.truncated?(0,a.jsx)("p",{"data-rm":"detail-truncated",children:r.detailTruncated}):null,(0,a.jsx)("div",{"data-rm":"diff",children:w.map(o=>o.kind==="hunk"?(0,a.jsx)("div",{"data-rm":"diff-hunk",children:o.header},`hunk:${o.header}`):(0,a.jsxs)("div",{"data-rm":"diff-line","data-kind":o.lineKind,children:[(0,a.jsx)("span",{"data-rm":"diff-old",children:o.oldLine??""}),(0,a.jsx)("span",{"data-rm":"diff-new",children:o.newLine??""}),(0,a.jsx)("span",{"data-rm":"diff-sign",children:o.sign}),(0,a.jsx)("span",{"data-rm":"diff-text",children:(0,a.jsx)(gt,{text:o.text,spans:i.get(o.key)})})]},o.key))})]})}function _e({strings:e,runtime:t=Ue(),workbench:r,highlighter:n=Te()}){let d=Fe();return function({sessionId:i,viewRequest:m,completeViewRequest:w}){let o=(0,p.useMemo)(()=>d.forSession(i),[d,i]),[c,I]=(0,p.useState)(()=>o.scope??B),R=(0,p.useRef)(c);R.current=c;let N=he(c),[D,$]=(0,p.useState)({kind:"idle"}),[we,T]=(0,p.useState)(()=>o.selectedPath),[H,M]=(0,p.useState)(()=>o.openPath),[j,b]=(0,p.useState)(void 0),[ye,L]=(0,p.useState)({kind:"idle"}),[Xe,ve]=(0,p.useState)(null),P=(0,p.useRef)(0),S=(0,p.useRef)(0),U=(0,p.useRef)(0),ee=(0,p.useRef)(i),te=(0,p.useRef)(null),z=(0,p.useRef)(o.openPath),ge=(0,p.useRef)(void 0),G=(0,p.useCallback)((s,f)=>{P.current+=1;let h=P.current;$({kind:"loading"}),t.loadSnapshot(s,f).then(y=>{P.current===h&&$(y.ok?{kind:"ready",snapshot:y.snapshot}:{kind:"error",code:y.error.code})},()=>{P.current===h&&$({kind:"error",code:"unreadable"})})},[t]),re=(0,p.useCallback)((s,f,h)=>{S.current+=1;let y=S.current;if(M(h),h.endsWith("/")){b({kind:"dir"});return}b({kind:"loading",path:h}),t.loadDiff(s,f,h).then(k=>{S.current===y&&b(k.ok?{kind:"ready",diff:k.diff}:{kind:"error",code:k.error.code})},()=>{S.current===y&&b({kind:"error",code:"unreadable"})})},[t]),X=(0,p.useCallback)((s,f)=>{let h=t.loadIndex;if(h===void 0){L({kind:"idle"});return}U.current+=1;let y=U.current;L({kind:"loading"}),h.call(t,s,f).then(k=>{U.current===y&&L(k.ok?{kind:"ready",index:k.index}:{kind:"error",code:k.error.code})},()=>{U.current===y&&L({kind:"error",code:"unreadable"})})},[t]),A=(0,p.useCallback)(s=>{he(R.current)!==he(s)&&(P.current+=1,S.current+=1,U.current+=1,z.current=void 0,delete o.selectedPath,delete o.openPath,T(void 0),M(void 0),b(void 0),ve(null),$({kind:"loading"}),L({kind:"loading"}),R.current=s,I(s))},[o]);(0,p.useEffect)(()=>{if(i===void 0||i===""){P.current+=1,S.current+=1,U.current+=1,ee.current=i,z.current=void 0,$({kind:"idle"}),L({kind:"idle"}),T(void 0),M(void 0),b(void 0);return}if(ee.current!==i){ee.current=i,z.current=void 0,delete o.selectedPath,delete o.openPath,R.current=B,I(B),S.current+=1,M(void 0),b(void 0),T(void 0),G(i,B),X(i,B);return}G(i,c),X(i,c)},[i,N,G,X]),(0,p.useEffect)(()=>{let s=m;if(s==null||s.view!==O)return;let f=`${s.view}:${s.focus}`;if(ge.current===f)return;ge.current=f;let h=me(s.focus);h!==void 0&&A(h),w?.()},[m,w,A]),(0,p.useEffect)(()=>{let s=r?.viewFocus;if(s===void 0)return;let f=()=>{let h=s.take(O);if(h===void 0)return;let y=me(h);y!==void 0&&A(y)};return f(),s.subscribe?.(f)},[r,A]),(0,p.useEffect)(()=>{te.current!==null&&(te.current.scrollTop=0)},[H,j?.kind==="ready"?j.diff.path:""]);let V=(0,p.useMemo)(()=>({statNewImports:e.statNewImports??"New imports",statDroppedImports:e.statDroppedImports??"Dropped imports",indexPartial:e.indexPartial??"indexed {parsed}/{total}",unresolved:e.unresolved??"\u2265{count} unresolved (incl. external)",unresolvedHint:e.unresolvedHint??"External packages and dynamic imports are counted here and are not drawn as edges."}),[e.statNewImports,e.statDroppedImports,e.indexPartial,e.unresolved,e.unresolvedHint]),be=ye.kind==="ready"?ye.index:void 0,Ye=(0,p.useCallback)(s=>{ve(s)},[]),ae=s=>{A(ft(s))},Ze=()=>{i===void 0||i===""||(G(i,c),X(i,c))},Je=i!==void 0&&i!=="",v=be===void 0?void 0:qe(be),u=D.kind==="ready"?D.snapshot:void 0,Y=u===void 0?void 0:$e(u),g=u===void 0?[]:Ne(u.files),ne=c.kind==="commit"?x(e.scopeCommit,{hash:c.hash.slice(0,7)}):void 0,Qe=u===void 0?void 0:ne!==void 0?ne:u.scope==="branch"&&u.baseRef!==null?x(e.listMetaBranch,{base:ze(u.baseRef)}):e.listMetaWorktree,q=g.some(s=>s.path===we)?we:g[0]?.path,ke=H===void 0?void 0:g.find(s=>s.path===H),F=ke===void 0?void 0:H;(0,p.useEffect)(()=>{let s=z.current;s===void 0||u===void 0||(z.current=void 0,!(i===void 0||i===""||!g.some(f=>f.path===s))&&re(i,c,s))},[u,g,i,N,re]),(0,p.useEffect)(()=>{o.scope=c},[o,N]),(0,p.useEffect)(()=>{u!==void 0&&(q===void 0?delete o.selectedPath:o.selectedPath=q)},[o,q,u]),(0,p.useEffect)(()=>{u!==void 0&&(F===void 0?delete o.openPath:o.openPath=F)},[o,F,u]);let xe=s=>{i===void 0||i===""||s!==H&&re(i,c,s)},Re=s=>{if(g.length===0)return;let f=g.findIndex(tt=>tt.path===q),h=Math.min(g.length-1,Math.max(0,(f<0?0:f)+s)),y=g[h];if(y===void 0)return;T(y.path),document.querySelector(`[data-testid="review-row"][data-path="${CSS.escape(y.path)}"]`)?.focus()},et=(s,f)=>{if(s.key==="Enter"||s.key===" "){s.preventDefault(),T(f),xe(f);return}if(s.key==="Escape"){H!==void 0&&(s.preventDefault(),M(void 0),b(void 0));return}if(s.key==="ArrowDown"){s.preventDefault(),Re(1);return}s.key==="ArrowUp"&&(s.preventDefault(),Re(-1))};return(0,a.jsxs)("div",{"data-testid":"review-map","data-conversation-composer-overlay":"",children:[(0,a.jsxs)("div",{"data-rm":"header",children:[(0,a.jsx)("h2",{"data-rm":"title",children:e.title}),(0,a.jsx)("span",{"data-rm":"repo-name",children:u?.repo??e.repoFallback}),u===void 0?null:(0,a.jsxs)("span",{"data-rm":"head","data-head-kind":u.head.kind,children:[u.head.kind==="branch"?u.head.ref:"HEAD"," ",u.head.shortHash]}),(0,a.jsxs)("span",{"data-rm":"scope",role:"group",children:[(0,a.jsx)("button",{type:"button","data-rm":"scope-worktree","aria-pressed":c.kind==="worktree",onClick:()=>ae("worktree"),children:e.scopeWorktree}),(0,a.jsx)("button",{type:"button","data-rm":"scope-branch","aria-pressed":c.kind==="branch",onClick:()=>ae("branch"),children:e.scopeBranch}),c.kind==="commit"?(0,a.jsx)("button",{type:"button","data-rm":"scope-commit","data-hash":c.hash,title:c.hash,"aria-pressed":"true",disabled:!0,children:ne}):null]}),(0,a.jsx)("button",{type:"button","data-rm":"refresh",onClick:Ze,disabled:!Je,children:e.refresh})]}),D.kind==="idle"?(0,a.jsxs)("div",{"data-rm":"empty",children:[(0,a.jsx)("p",{"data-rm":"empty-title",children:e.empty}),(0,a.jsx)("p",{"data-rm":"empty-hint",children:e.emptyHint})]}):null,D.kind==="loading"?(0,a.jsx)("p",{"data-rm":"loading",children:e.loading}):null,D.kind==="error"?(0,a.jsx)("p",{"data-rm":"error",children:ht(D.code,e)}):null,u!==void 0&&Y!==void 0?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{"data-rm":"stats",children:[(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"lines",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:e.statLines}),(0,a.jsxs)("span",{"data-rm":"stat-value",children:[(0,a.jsx)("span",{"data-rm":"stat-add",children:K("+",v?.additions??Y.additions)})," ",(0,a.jsx)("span",{"data-rm":"stat-del",children:K("-",v?.deletions??Y.deletions)})]})]}),(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"files",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:e.statFiles}),(0,a.jsx)("span",{"data-rm":"stat-value",children:v?.files??Y.files}),c.kind==="worktree"?(0,a.jsx)("span",{"data-rm":"uncommitted",children:x(e.uncommitted,{count:String(u.uncommitted)})}):null]}),v===void 0?null:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"new-imports",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:V.statNewImports}),(0,a.jsx)("span",{"data-rm":"stat-value","data-rm-value":"new-imports",children:K("+",v.newImports)})]}),(0,a.jsxs)("div",{"data-rm":"stat","data-stat":"dropped-imports",children:[(0,a.jsx)("span",{"data-rm":"stat-label",children:V.statDroppedImports}),(0,a.jsx)("span",{"data-rm":"stat-value","data-rm-value":"dropped-imports",children:K("-",v.droppedImports)}),v.unresolved>0?(0,a.jsx)("span",{"data-rm":"unresolved","data-count":v.unresolved,title:V.unresolvedHint,children:x(V.unresolved,{count:String(v.unresolved)})}):null,v.partial===null?null:(0,a.jsx)("span",{"data-rm":"index-partial","data-parsed":v.partial.parsed,"data-total":v.partial.total,title:v.note??void 0,children:x(V.indexPartial,{parsed:String(v.partial.parsed),total:String(v.partial.total)})})]})]})]}),(0,a.jsxs)("div",{"data-rm":"split","data-open":F===void 0?"false":"true",children:[(0,a.jsxs)("div",{"data-rm":"list",role:"listbox","aria-label":e.title,children:[(0,a.jsxs)("div",{"data-rm":"list-meta",children:[(0,a.jsx)("span",{"data-rm":"list-scope",children:Qe}),(0,a.jsx)("span",{"data-rm":"list-sort",children:e.listSort})]}),g.length===0?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{"data-rm":"list-empty",children:c.kind==="commit"?e.listEmptyCommit??"This commit has no changes":u.scope==="branch"?e.listEmptyBranch??"No difference from the base":e.listEmpty}),u.scope==="worktree"?(0,a.jsx)("button",{type:"button","data-testid":"review-empty-to-branch","data-rm":"list-empty-action",onClick:()=>ae("branch"),children:e.listEmptyToBranch??"Compare the branch"}):null]}):g.map(s=>(0,a.jsx)(yt,{file:s,strings:e,selected:s.path===q,hovered:s.path===Xe,onSelect:T,onOpen:xe,onHover:Ye,onKey:et},s.path))]}),F===void 0||j===void 0?null:(0,a.jsx)(vt,{path:F,file:ke,phase:j,strings:e,highlighter:n,bodyRef:te,onClose:()=>{M(void 0),b(void 0)}})]})]}):null]})}}var Ke=["slots","locale","workbench"],Q,E;function xt(e){let t=e.locale.getSnapshot?.();return typeof t?.active=="string"?t.active:"zh"}function je(e){Pe();let t=e.workbench??void 0,r=e.locale.bind(Z);Q?.();let n=e.locale.register(Z,{zh:de,en:se});Q=n;let d=_e({strings:{title:r("review-map.tabTitle"),repoFallback:r("review-map.repoFallback"),scopeWorktree:r("review-map.scopeWorktree"),scopeBranch:r("review-map.scopeBranch"),scopeCommit:r("review-map.scopeCommit"),listEmptyCommit:r("review-map.listEmptyCommit"),refresh:r("review-map.refresh"),statLines:r("review-map.statLines"),statFiles:r("review-map.statFiles"),statNewImports:r("review-map.statNewImports"),statDroppedImports:r("review-map.statDroppedImports"),indexPartial:r("review-map.indexPartial"),unresolved:r("review-map.unresolved"),unresolvedHint:r("review-map.unresolvedHint"),uncommitted:r("review-map.uncommitted"),listMetaWorktree:r("review-map.listMetaWorktree"),listMetaBranch:r("review-map.listMetaBranch"),listSort:r("review-map.listSort"),listEmpty:r("review-map.listEmpty"),listEmptyBranch:r("review-map.listEmptyBranch"),listEmptyToBranch:r("review-map.listEmptyToBranch"),markBinary:r("review-map.markBinary"),markUntracked:r("review-map.markUntracked"),markConflicted:r("review-map.markConflicted"),renameHint:r("review-map.renameHint"),statusAdded:r("review-map.statusAdded"),statusModified:r("review-map.statusModified"),statusDeleted:r("review-map.statusDeleted"),statusRenamed:r("review-map.statusRenamed"),statusCopied:r("review-map.statusCopied"),statusTypeChanged:r("review-map.statusTypeChanged"),statusUntracked:r("review-map.statusUntracked"),statusConflicted:r("review-map.statusConflicted"),statusUnknown:r("review-map.statusUnknown"),errorNotARepo:r("review-map.errorNotARepo"),errorNoBase:r("review-map.errorNoBase"),errorNoSession:r("review-map.errorNoSession"),errorTooLarge:r("review-map.errorTooLarge"),errorConflicted:r("review-map.errorConflicted"),errorUnreadable:r("review-map.errorUnreadable"),errorUnknown:r("review-map.errorUnknown"),loading:r("review-map.loading"),empty:r("review-map.empty"),emptyHint:r("review-map.emptyHint"),detailClose:r("review-map.detailClose"),detailTruncated:r("review-map.detailTruncated"),detailBinary:r("review-map.detailBinary"),detailUnknownSize:r("review-map.detailUnknownSize"),detailEmpty:r("review-map.detailEmpty"),detailUntrackedDir:r("review-map.detailUntrackedDir"),detailErrorConflicted:r("review-map.detailErrorConflicted"),detailErrorTooLarge:r("review-map.detailErrorTooLarge"),detailErrorUnreadable:r("review-map.detailErrorUnreadable"),detailErrorBadRequest:r("review-map.detailErrorBadRequest"),detailErrorUnknown:r("review-map.detailErrorUnknown")},...t===void 0?{}:{workbench:t}}),l;return e.slots.inject(oe,()=>{E?.();let i=e.slots.register({name:oe,id:O,order:140,label:()=>xt(e).startsWith("zh")?de["review-map.tabTitle"]:se["review-map.tabTitle"],locale:Z},d);return E=i,l=i,()=>{i(),E===i&&(E=void 0)}}),()=>{l!==void 0&&E===l&&(E(),E=void 0),l=void 0,Q===n&&(n(),Q=void 0)}}function Rt(e){De(e)}var Ge={name:W,inject:Ke,apply:je},St=Ge;

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
