window.__ModuleLoader__.load({
  id: "dsh-review-map",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var le=Object.defineProperty;var da=Object.getOwnPropertyDescriptor;var sa=Object.getOwnPropertyNames;var la=Object.prototype.hasOwnProperty;var pa=(e,a)=>{for(var t in a)le(e,t,{get:a[t],enumerable:!0})},ma=(e,a,t,n)=>{if(a&&typeof a=="object"||typeof a=="function")for(let m of sa(a))!la.call(e,m)&&m!==t&&le(e,m,{get:()=>a[m],enumerable:!(n=da(a,m))||n.enumerable});return e};var ua=e=>ma(le({},"__esModule",{value:!0}),e);var Sa={};pa(Sa,{apply:()=>ea,boot:()=>Be,clientPlugin:()=>aa,default:()=>Ra,inject:()=>Qe});module.exports=ua(Sa);var $="dsh-review-map",pe="conversation.view",_="review-map";var te="review-map",re="/review-map/api",me="client.map.js";function De(e){return/^[0-9a-fA-F]{4,64}$/u.test(e)}var ue={"review-map.tabTitle":"\u8BC4\u5BA1","review-map.repoFallback":"\u672A\u77E5\u4ED3\u5E93","review-map.scopeWorktree":"\u672A\u63D0\u4EA4","review-map.scopeBranch":"\u5206\u652F\u5BF9\u6BD4","review-map.scopeCommit":"\u63D0\u4EA4 {hash}","review-map.refresh":"\u91CD\u65B0\u8BFB\u53D6","review-map.statLines":"\u6E90\u7801\u884C","review-map.statFiles":"\u6539\u52A8\u6587\u4EF6","review-map.statNewImports":"\u65B0\u589E\u5BFC\u5165","review-map.statDroppedImports":"\u4E22\u5931\u5BFC\u5165","review-map.indexPartial":"\u7D22\u5F15 {parsed}/{total}","review-map.unresolved":"\u2265{count} \u672A\u89E3\u6790\uFF08\u542B\u5916\u90E8\u4F9D\u8D56\uFF09","review-map.unresolvedHint":"\u5916\u90E8\u5305\u4E0E\u52A8\u6001 import \u8BA1\u5165\u6B64\u5904\uFF0C\u4E0D\u753B\u4F9D\u8D56\u8FB9\u3002","review-map.mapTitle":"\u76EE\u5F55\u5730\u56FE","review-map.mapLoading":"\u5730\u56FE\u7D22\u5F15\u4E2D","review-map.mapEmpty":"\u6CA1\u6709\u53EF\u94FA\u5F00\u7684\u7ED3\u6784","review-map.mapError":"\u5730\u56FE\u7D22\u5F15\u5931\u8D25","review-map.flowImports":"imports","review-map.flowImportedBy":"imported by","review-map.flowUnresolved":"\u672A\u89E3\u6790","review-map.mapUnresolved":"\u2265{count} \u672A\u89E3\u6790","review-map.mapPartial":"\u7D22\u5F15 {parsed}/{total}","review-map.uncommitted":"\u672A\u63D0\u4EA4 {count}","review-map.listMetaWorktree":"\u672A\u63D0\u4EA4\u6539\u52A8","review-map.listMetaBranch":"\u5BF9\u6BD4 {base}","review-map.listSort":"\u6309\u53D8\u66F4\u91CF\u6392\u5E8F","review-map.listEmpty":"\u5DE5\u4F5C\u533A\u6CA1\u6709\u53D8\u66F4","review-map.renameHint":"\u539F\u8DEF\u5F84 {path}","review-map.markBinary":"\u4E8C\u8FDB\u5236","review-map.markUntracked":"\u672A\u8DDF\u8E2A","review-map.markConflicted":"\u51B2\u7A81","review-map.statusAdded":"\u65B0\u589E","review-map.statusModified":"\u4FEE\u6539","review-map.statusDeleted":"\u5220\u9664","review-map.statusRenamed":"\u91CD\u547D\u540D","review-map.statusCopied":"\u590D\u5236","review-map.statusTypeChanged":"\u7C7B\u578B\u53D8\u66F4","review-map.statusUntracked":"\u672A\u8DDF\u8E2A","review-map.statusConflicted":"\u51B2\u7A81","review-map.statusUnknown":"\u672A\u77E5","review-map.loading":"\u52A0\u8F7D\u4E2D","review-map.empty":"\u9009\u62E9\u4F1A\u8BDD\u540E\u52A0\u8F7D\u53D8\u66F4","review-map.emptyHint":"\u8BC4\u5BA1\u89C6\u56FE\u4F1A\u5728\u8FD9\u91CC\u6309\u53D8\u66F4\u8303\u56F4\u94FA\u5F00\u3002","review-map.detailClose":"\u5173\u95ED\u8BE6\u60C5","review-map.detailTruncated":"\u5DF2\u622A\u65AD","review-map.detailBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","review-map.detailUnknownSize":"\u672A\u77E5\u5927\u5C0F","review-map.detailEmpty":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","review-map.detailErrorConflicted":"\u6587\u4EF6\u6709\u672A\u89E3\u51B3\u7684\u51B2\u7A81","review-map.detailErrorTooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u5DF2\u8DF3\u8FC7","review-map.detailErrorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.detailErrorBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","review-map.detailErrorUnknown":"\u8BFB\u53D6\u8BE5\u6587\u4EF6\u65F6\u51FA\u9519","review-map.errorNotARepo":"\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u662F git \u4ED3\u5E93","review-map.errorNoBase":"\u4ED3\u5E93\u6CA1\u6709\u53EF\u6BD4\u57FA\u7EBF","review-map.errorNoSession":"\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A","review-map.errorTooLarge":"\u53D8\u66F4\u592A\u5927\uFF0C\u65E0\u6CD5\u5B8C\u6574\u8BFB\u53D6","review-map.errorConflicted":"\u8BE5\u6587\u4EF6\u5904\u4E8E\u51B2\u7A81\u4E2D","review-map.errorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.errorUnknown":"\u8BFB\u53D6\u53D8\u66F4\u65F6\u51FA\u9519"},ce={"review-map.tabTitle":"Review","review-map.repoFallback":"Unknown repository","review-map.scopeWorktree":"Uncommitted","review-map.scopeBranch":"Branch","review-map.scopeCommit":"Commit {hash}","review-map.refresh":"Refresh","review-map.statLines":"Source lines","review-map.statFiles":"Files changed","review-map.statNewImports":"New imports","review-map.statDroppedImports":"Dropped imports","review-map.indexPartial":"indexed {parsed}/{total}","review-map.unresolved":"\u2265{count} unresolved (incl. external)","review-map.unresolvedHint":"External packages and dynamic imports are counted here and are not drawn as edges.","review-map.mapTitle":"Directory map","review-map.mapLoading":"Indexing the map","review-map.mapEmpty":"No structure to lay out","review-map.mapError":"The map index failed","review-map.flowImports":"imports","review-map.flowImportedBy":"imported by","review-map.flowUnresolved":"unresolved","review-map.mapUnresolved":"\u2265{count} unresolved","review-map.mapPartial":"indexed {parsed}/{total}","review-map.uncommitted":"{count} uncommitted","review-map.listMetaWorktree":"Uncommitted changes","review-map.listMetaBranch":"Against {base}","review-map.listSort":"Sorted by churn","review-map.listEmpty":"No changes in this workspace","review-map.renameHint":"was {path}","review-map.markBinary":"binary","review-map.markUntracked":"untracked","review-map.markConflicted":"conflict","review-map.statusAdded":"added","review-map.statusModified":"modified","review-map.statusDeleted":"deleted","review-map.statusRenamed":"renamed","review-map.statusCopied":"copied","review-map.statusTypeChanged":"type changed","review-map.statusUntracked":"untracked","review-map.statusConflicted":"conflicted","review-map.statusUnknown":"unknown","review-map.loading":"Loading","review-map.empty":"Select a session to load its changes","review-map.emptyHint":"The review map will lay the change set out here.","review-map.detailClose":"Close the detail","review-map.detailTruncated":"Truncated","review-map.detailBinary":"Binary file, {size}","review-map.detailUnknownSize":"size unknown","review-map.detailEmpty":"This file has no diff to show","review-map.detailErrorConflicted":"This file has an unresolved conflict","review-map.detailErrorTooLarge":"This file is too large and was skipped","review-map.detailErrorUnreadable":"The read failed","review-map.detailErrorBadRequest":"This file cannot be read","review-map.detailErrorUnknown":"Something went wrong reading this file","review-map.errorNotARepo":"This directory is not a git repository","review-map.errorNoBase":"This repository has no baseline to compare against","review-map.errorNoSession":"This session has no workspace","review-map.errorTooLarge":"The change is too large to read in full","review-map.errorConflicted":"This file is in conflict","review-map.errorUnreadable":"The read failed","review-map.errorUnknown":"Something went wrong reading the changes"};var Ue="data-dsh-review-map",ca=`[data-testid="review-map"] {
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
  /* Closed: one column, the list takes everything. Open: the list keeps a
     readable minimum and the panel takes the larger share. Grid rather than
     flex because the two columns must not fight over a percentage. */
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
}

/* Three regions, and the map is always one of them: the review is a map with a
   list beside it, not a list that sometimes grows a map. The list keeps a
   readable minimum, the map takes the slack, and the detail takes the larger
   share only while it is open. */
[data-testid="review-map"] [data-rm="split"] {
  grid-template-columns: minmax(240px, 0.8fr) minmax(0, 1.2fr);
  gap: 14px;
}

[data-testid="review-map"] [data-rm="split"][data-open="true"] {
  grid-template-columns: minmax(240px, 0.8fr) minmax(0, 1fr) minmax(0, 1.3fr);
  gap: 14px;
}

/* The map pane: a frame the chunk draws inside. */
[data-testid="review-map"] [data-rm="map-pane"] {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  overflow: hidden;
}

/* The map's title names the repository. It lives in the view's stylesheet
   because the pane frame does; the map's own rules travel with the chunk. */
[data-testid="review-map"] [data-rm="map-title"] {
  flex: none;
  margin: 0;
  padding: 6px 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="review-map"] [data-rm="map-title-repo"] {
  color: var(--dsw-alias-label-primary, #14110d);
  font-weight: 600;
}

/* A hovered row is lit without moving: the linkage must not shift the list. */
[data-testid="review-map"] [data-testid="review-row"][data-hovered="true"] {
  background: var(--dsw-alias-bg-layer-3, rgba(0, 0, 0, 0.06));
}

[data-testid="review-map"] [data-rm="map-host"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

[data-testid="review-map"] [data-rm="map-loading"],
[data-testid="review-map"] [data-rm="map-error"],
[data-testid="review-map"] [data-rm="map-empty"] {
  margin: 12px;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-tertiary, #a39c91);
  text-align: center;
}

[data-testid="review-map"] [data-rm="map-error"] {
  color: var(--dsw-alias-state-error-primary, #cf222e);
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
    grid-template-rows: minmax(120px, 0.8fr) minmax(120px, 1fr);
  }

  [data-testid="review-map"] [data-rm="split"][data-open="true"] {
    grid-template-rows: minmax(100px, 0.6fr) minmax(100px, 0.8fr) minmax(0, 1.2fr);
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
`;function Le(e=typeof document>"u"?void 0:document){if(e===void 0)return;let a=e.querySelector(`style[${Ue}]`);if(a!==null)return a;let t=e.createElement("style");return t.setAttribute(Ue,""),t.textContent=ca,e.head.append(t),t}var l=require("react");async function fe(e,a){let t=await e(a);if(!t.ok)throw new Error(`${a} answered ${String(t.status)}`);return await t.json()}function we(e,a){let t=new URLSearchParams({sessionId:e,scope:a.kind});return a.kind==="branch"&&a.baseRef!==void 0&&t.set("base",a.baseRef),a.kind==="commit"&&t.set("commit",a.hash),t}function Ie(e=fetch){return{async loadSnapshot(a,t){let n=we(a,t);return await fe(e,`${re}/state?${n.toString()}`)},async loadDiff(a,t,n){let m=we(a,t);return m.set("path",n),await fe(e,`${re}/diff?${m.toString()}`)},async loadIndex(a,t){let n=we(a,t);return await fe(e,`${re}/index?${n.toString()}`)}}}function ve(e){if(e===void 0||!e.startsWith("commit:"))return;let a=e.slice(7);if(De(a))return{kind:"commit",hash:a.toLowerCase()}}var Fe=Object.freeze({chunk:me,id:`${$}/${me}`}),He=null,j=null;function Be(e){He=e}function Ne(){if(j!==null)return j;let e=He;if(e===null)return Promise.reject(new Error(`${$}: the loader require was not handed over`));let a=e.async(`./${Fe.chunk}`).then(t=>{let n=t;if(n===null||typeof n.createMap!="function")throw new Error(`${$}: chunk ${Fe.id} is missing createMap`);return n});return j=a,a.catch(()=>{j===a&&(j=null)}),a}function ze(){let e=new Map;return{forSession(a){let t=a??"",n=e.get(t);if(n!==void 0)return n;let m={};return e.set(t,m),m}}}function $e(e){switch(e){case"added":return"A";case"modified":return"M";case"deleted":return"D";case"renamed":return"R";case"copied":return"C";case"type-changed":return"T";case"untracked":return"U";case"conflicted":return"!";default:return"?"}}function ye(e){if(e.status==="conflicted")return{additions:null,deletions:null,note:"conflicted"};if(e.untracked)return{additions:null,deletions:null,note:"untracked"};if(e.binary)return{additions:null,deletions:null,note:"binary"};let a=e.additions!==null&&e.additions>0?e.additions:null,t=e.deletions!==null&&e.deletions>0?e.deletions:null;return{additions:a,deletions:t,note:null}}function G(e,a){return a===0?"0":`${e==="+"?"+":"\u2212"}${String(a)}`}function ge(e){let a=[];return e.additions!==null&&a.push(`+${String(e.additions)}`),e.deletions!==null&&a.push(`\u2212${String(e.deletions)}`),a.join(" ")}function Ve(e){let a=e.lastIndexOf("/");return a<0?{dir:"",name:e}:{dir:e.slice(0,a+1),name:e.slice(a+1)}}function qe(e){let a=t=>(t.additions??0)+(t.deletions??0);return[...e].sort((t,n)=>{let m=a(n)-a(t);return m!==0?m:t.path<n.path?-1:t.path>n.path?1:0})}function Oe(e){let a=e.summary,t=a!==void 0&&a.files>0?a.files:e.files.length;if(a!==void 0&&a.files>0)return{files:t,additions:a.additions,deletions:a.deletions};let n=0,m=0;for(let h of e.files)n+=h.additions??0,m+=h.deletions??0;return{files:t,additions:n,deletions:m}}function We(e){return e.slice(0,7)}function S(e,a){return e.replace(/\{(\w+)\}/gu,(t,n)=>a[n]??t)}function fa(e){let a=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?a:`${a} ${e.heading}`}function wa(e){return e==="add"?"+":e==="del"?"\u2212":" "}function he(e,a,t,n){return{kind:"line",key:`${String(a??"x")}:${String(t??"x")}`,lineKind:e,oldLine:a,newLine:t,sign:wa(e),text:n}}function Ke(e){if(e.kind==="binary")return[];if(e.kind==="deleted")return e.lines.map((t,n)=>he("del",n+1,null,t));if(e.kind==="untracked")return e.lines.map((t,n)=>he("add",null,n+1,t));let a=[];for(let t of e.hunks){a.push({kind:"hunk",header:fa(t)});for(let n of t.lines)a.push(he(n.kind,n.oldLine,n.newLine,n.text))}return a}function _e(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function je(e){let a=0,t=0;for(let n of e.changed)a+=n.additions??0,t+=n.deletions??0;return{additions:a,deletions:t,files:e.changed.length,newImports:e.imports.newImports,droppedImports:e.imports.droppedImports,unresolved:e.unresolved.count,partial:e.indexed.complete?null:{parsed:e.indexed.parsed,total:e.indexed.files},note:e.indexed.note,indexedFiles:e.indexed.files}}function Ae(e){let a=e.lastIndexOf("/");return a<0?"":e.slice(0,a)}function Ge(e,a){let t=new Map(e.changed.map(d=>[d.path,d])),n=new Map,m=d=>{let o=n.get(d);return o!==void 0?{dirs:[...o.dirs],files:[...o.files]}:{dirs:[],files:[]}};for(let d of e.dirs){let o=m(d.path);n.set(d.path,{path:d.path,dirs:o.dirs,files:o.files})}n.has("")||n.set("",{path:"",dirs:[],files:[]});for(let d of e.dirs){if(d.path==="")continue;let o=Ae(d.path),p=m(o);p.dirs.push({path:d.path,lines:d.lines,changed:d.changed>0,files:d.files,changedFiles:d.changed,additions:d.additions,deletions:d.deletions}),n.set(o,{path:o,dirs:p.dirs,files:p.files})}for(let d of e.files){let o=Ae(d.path),p=m(o),v=t.get(d.path);p.files.push({path:d.path,lines:d.lines,changed:v!==void 0,...d.unindexed===!0?{unindexed:!0}:{},...v===void 0?{}:{status:v.status,additions:v.additions,deletions:v.deletions,binary:v.binary||d.binary,hunks:v.hunks.map(b=>({newStart:b.newStart,newLines:b.newLines,oldLines:b.oldLines}))}}),n.set(o,{path:o,dirs:p.dirs,files:p.files})}for(let[d,o]of n)n.set(d,{path:d,dirs:[...o.dirs].sort((p,v)=>p.path<v.path?-1:p.path>v.path?1:0),files:[...o.files].sort((p,v)=>p.path<v.path?-1:p.path>v.path?1:0)});let h=new Set(e.changed.map(d=>d.path)),s=e.edges.filter(d=>h.has(d.from)||h.has(d.to)).map(d=>({from:d.from,to:d.to,state:d.state})),R={};for(let d of e.unresolved.files)R[d]=(R[d]??0)+1;return{levels:n,rootPath:"",edges:s,unresolvedFiles:R,indexed:{parsed:e.indexed.parsed,total:e.indexed.files,complete:e.indexed.complete,note:e.indexed.note}}}var r=require("react/jsx-runtime"),X={kind:"worktree"};function Xe(e){return e==="branch"?{kind:"branch"}:X}function be(e){return e.kind==="commit"?`commit:${e.hash}`:e.kind==="branch"?`branch:${e.baseRef??""}`:"worktree"}function Ye(e,a){switch(e){case"added":return a.statusAdded;case"modified":return a.statusModified;case"deleted":return a.statusDeleted;case"renamed":return a.statusRenamed;case"copied":return a.statusCopied;case"type-changed":return a.statusTypeChanged;case"untracked":return a.statusUntracked;case"conflicted":return a.statusConflicted;default:return a.statusUnknown}}function va(e,a){switch(e){case"not-a-repo":return a.errorNotARepo;case"no-base":return a.errorNoBase;case"no-session":return a.errorNoSession;case"too-large":return a.errorTooLarge;case"conflicted":return a.errorConflicted;case"unreadable":return a.errorUnreadable;default:return a.errorUnknown}}function ha(e,a){switch(e){case"conflicted":return a.detailErrorConflicted;case"too-large":return a.detailErrorTooLarge;case"unreadable":return a.detailErrorUnreadable;case"bad-request":return a.detailErrorBadRequest;default:return a.detailErrorUnknown}}function Ze(e,a){return e==="binary"?a.markBinary:e==="untracked"?a.markUntracked:e==="conflicted"?a.markConflicted:null}function ya({file:e,strings:a,selected:t,hovered:n,onSelect:m,onOpen:h,onHover:s,onKey:R}){let d=Ve(e.path),o=ye(e),p=Ze(o.note,a),v=e.status==="deleted",b=e.oldPath===void 0?void 0:S(a.renameHint,{path:e.oldPath});return(0,r.jsxs)("div",{"data-testid":"review-row","data-path":e.path,"data-status":e.status,"data-deleted":v?"true":void 0,"data-selected":t?"true":"false","data-hovered":n?"true":void 0,role:"option","aria-selected":t,tabIndex:t?0:-1,title:b,"aria-label":b,onClick:()=>{m(e.path),h(e.path)},onKeyDown:L=>R(L,e.path),onPointerEnter:()=>s(e.path),onPointerLeave:()=>s(null),children:[(0,r.jsx)("span",{"data-rm":"mark","data-status":e.status,title:Ye(e.status,a),children:$e(e.status)}),(0,r.jsxs)("span",{"data-rm":"path",children:[d.dir===""?null:(0,r.jsx)("span",{"data-rm":"path-dir",children:d.dir}),(0,r.jsx)("span",{"data-rm":"path-name",className:v?"rm-struck":void 0,children:d.name})]}),(0,r.jsx)("span",{"data-rm":"churn","data-note":o.note??void 0,children:p??ge(o)})]})}function ga({path:e,file:a,phase:t,strings:n,onClose:m,bodyRef:h}){let s=a===void 0?void 0:ye(a),R=s===void 0?null:Ze(s.note,n);return(0,r.jsxs)("div",{"data-testid":"review-detail","data-rm":"detail",children:[(0,r.jsxs)("div",{"data-rm":"detail-header",children:[(0,r.jsx)("span",{"data-rm":"detail-path",children:e}),a===void 0?null:(0,r.jsx)("span",{"data-rm":"detail-status",children:Ye(a.status,n)}),s===void 0||R!==null?null:(0,r.jsx)("span",{"data-rm":"detail-churn",children:ge(s)}),(0,r.jsx)("button",{type:"button","data-rm":"detail-close","aria-label":n.detailClose,onClick:m,children:"\xD7"})]}),(0,r.jsxs)("div",{"data-rm":"detail-body",ref:h,children:[t.kind==="loading"?(0,r.jsx)("p",{"data-rm":"detail-loading",children:n.loading}):null,t.kind==="error"?(0,r.jsx)("p",{"data-rm":"detail-error",children:ha(t.code,n)}):null,t.kind==="ready"?(0,r.jsx)(ba,{diff:t.diff,strings:n}):null]})]})}function ba({diff:e,strings:a}){if(e.kind==="binary"){let n=e.bytes===null?a.detailUnknownSize:_e(e.bytes);return(0,r.jsx)("p",{"data-rm":"detail-binary",children:S(a.detailBinary,{size:n})})}let t=Ke(e);return t.length===0?(0,r.jsx)("p",{"data-rm":"detail-empty",children:a.detailEmpty}):(0,r.jsxs)(r.Fragment,{children:[e.kind==="text"&&e.truncated?(0,r.jsx)("p",{"data-rm":"detail-truncated",children:a.detailTruncated}):null,(0,r.jsx)("div",{"data-rm":"diff",children:t.map(n=>n.kind==="hunk"?(0,r.jsx)("div",{"data-rm":"diff-hunk",children:n.header},`hunk:${n.header}`):(0,r.jsxs)("div",{"data-rm":"diff-line","data-kind":n.lineKind,children:[(0,r.jsx)("span",{"data-rm":"diff-old",children:n.oldLine??""}),(0,r.jsx)("span",{"data-rm":"diff-new",children:n.newLine??""}),(0,r.jsx)("span",{"data-rm":"diff-sign",children:n.sign}),(0,r.jsx)("span",{"data-rm":"diff-text",children:n.text})]},n.key))})]})}function Je({strings:e,runtime:a=Ie(),mapLoader:t=Ne,workbench:n}){let m=ze();return function({sessionId:s,viewRequest:R,completeViewRequest:d}){let o=(0,l.useMemo)(()=>m.forSession(s),[m,s]),[p,v]=(0,l.useState)(()=>o.scope??Xe(o.scopeKind??"worktree")),b=(0,l.useRef)(p);b.current=p;let L=be(p),[E,V]=(0,l.useState)({kind:"idle"}),[ke,C]=(0,l.useState)(()=>o.selectedPath),[I,F]=(0,l.useState)(()=>o.openPath),[Y,M]=(0,l.useState)(void 0),[H,P]=(0,l.useState)({kind:"idle"}),[Z,ie]=(0,l.useState)(null),B=(0,l.useRef)(0),T=(0,l.useRef)(0),N=(0,l.useRef)(0),xe=(0,l.useRef)(null),z=(0,l.useRef)(null),oe=(0,l.useRef)(s),de=(0,l.useRef)(null),q=(0,l.useRef)(o.openPath),Re=(0,l.useRef)(void 0),J=(0,l.useCallback)((i,u)=>{B.current+=1;let c=B.current;V({kind:"loading"}),a.loadSnapshot(i,u).then(w=>{B.current===c&&V(w.ok?{kind:"ready",snapshot:w.snapshot}:{kind:"error",code:w.error.code})},()=>{B.current===c&&V({kind:"error",code:"unreadable"})})},[a]),O=(0,l.useCallback)((i,u,c)=>{T.current+=1;let w=T.current;F(c),M({kind:"loading",path:c}),a.loadDiff(i,u,c).then(x=>{T.current===w&&M(x.ok?{kind:"ready",diff:x.diff}:{kind:"error",code:x.error.code})},()=>{T.current===w&&M({kind:"error",code:"unreadable"})})},[a]),Q=(0,l.useCallback)((i,u)=>{let c=a.loadIndex;if(c===void 0){P({kind:"idle"});return}N.current+=1;let w=N.current;P({kind:"loading"}),c.call(a,i,u).then(x=>{N.current===w&&P(x.ok?{kind:"ready",index:x.index}:{kind:"error",code:x.error.code})},()=>{N.current===w&&P({kind:"error",code:"unreadable"})})},[a]),W=(0,l.useCallback)(i=>{be(b.current)!==be(i)&&(B.current+=1,T.current+=1,N.current+=1,q.current=void 0,delete o.selectedPath,delete o.openPath,delete o.mapPath,C(void 0),F(void 0),M(void 0),ie(null),V({kind:"loading"}),P({kind:"loading"}),b.current=i,v(i))},[o]);(0,l.useEffect)(()=>{if(s===void 0||s===""){B.current+=1,T.current+=1,N.current+=1,oe.current=s,q.current=void 0,V({kind:"idle"}),P({kind:"idle"}),C(void 0),F(void 0),M(void 0);return}if(oe.current!==s){oe.current=s,q.current=void 0,delete o.selectedPath,delete o.openPath,delete o.mapPath,b.current=X,v(X),T.current+=1,F(void 0),M(void 0),C(void 0),J(s,X),Q(s,X);return}J(s,p),Q(s,p)},[s,L,J,Q]),(0,l.useEffect)(()=>{let i=R;if(i==null||i.view!==_)return;let u=`${i.view}:${i.focus}`;if(Re.current===u)return;Re.current=u;let c=ve(i.focus);c!==void 0&&W(c),d?.()},[R,d,W]),(0,l.useEffect)(()=>{let i=n?.viewFocus;if(i===void 0)return;let u=()=>{let c=i.take(_);if(c===void 0)return;let w=ve(c);w!==void 0&&W(w)};return u(),i.subscribe?.(u)},[n,W]),(0,l.useEffect)(()=>{de.current!==null&&(de.current.scrollTop=0)},[I,Y?.kind==="ready"?Y.diff.path:""]);let y=(0,l.useMemo)(()=>({statNewImports:e.statNewImports??"New imports",statDroppedImports:e.statDroppedImports??"Dropped imports",indexPartial:e.indexPartial??"indexed {parsed}/{total}",unresolved:e.unresolved??"\u2265{count} unresolved (incl. external)",unresolvedHint:e.unresolvedHint??"External packages and dynamic imports are counted here and are not drawn as edges.",mapTitle:e.mapTitle??"Directory map",mapLoading:e.mapLoading??"Indexing the map",mapEmpty:e.mapEmpty??"No structure to lay out",mapError:e.mapError??"The map index failed",flowImports:e.flowImports??"imports",flowImportedBy:e.flowImportedBy??"imported by",flowUnresolved:e.flowUnresolved??"unresolved",mapUnresolved:e.mapUnresolved??"\u2265{count} unresolved",mapPartial:e.mapPartial??"indexed {parsed}/{total}"}),[e.statNewImports,e.statDroppedImports,e.indexPartial,e.unresolved,e.mapTitle,e.mapLoading,e.mapEmpty,e.mapError,e.flowImports,e.flowImportedBy,e.flowUnresolved,e.mapUnresolved,e.mapPartial]),D=H.kind==="ready"?H.index:void 0,ee=(E.kind==="ready"?E.snapshot.repo:void 0)??e.repoFallback,Se=(0,l.useCallback)(i=>{s===void 0||s===""||(C(i),O(s,p,i))},[s,L,O]),Ee=(0,l.useCallback)(i=>{ie(i)},[]);(0,l.useEffect)(()=>{let i=xe.current;if(i===null||D===void 0||D.files.length===0)return;let u=!1,c=null;return t().then(w=>{if(u)return;let x=w.createMap;c=x(i,Ge(D,ee),{onOpenFile:Se,onHover:Ee,onDrill:se=>{o.mapPath=se}},{title:ee,initialPath:o.mapPath,strings:{imports:y.flowImports,importedBy:y.flowImportedBy,unresolved:y.flowUnresolved,unresolvedTemplate:y.mapUnresolved,partialTemplate:y.mapPartial}}),z.current=c,o.mapPath=c.path()},()=>{u||P({kind:"error",code:"unreadable"})}),()=>{u=!0,c?.destroy(),z.current===c&&(z.current=null)}},[D,ee,t,Se,Ee,y,o]);let ta=(0,l.useCallback)(i=>{ie(i),z.current?.setHighlight(i)},[]);(0,l.useEffect)(()=>{if(Z===null)return;let i=document.querySelector(`[data-testid="review-row"][data-path="${CSS.escape(Z)}"]`);if(i===null)return;let u=i.closest('[data-rm="list"]');if(u===null)return;let c=i.getBoundingClientRect(),w=u.getBoundingClientRect();c.top>=w.top&&c.bottom<=w.bottom||i.scrollIntoView({block:"nearest"})},[Z]);let Me=i=>{W(Xe(i))},ra=()=>{s===void 0||s===""||(J(s,p),Q(s,p))},na=s!==void 0&&s!=="",g=D===void 0?void 0:je(D),f=E.kind==="ready"?E.snapshot:void 0,ae=f===void 0?void 0:Oe(f),k=f===void 0?[]:qe(f.files),ia=f===void 0?void 0:p.kind==="commit"?S(e.scopeCommit,{hash:p.hash.slice(0,7)}):f.scope==="branch"&&f.baseRef!==null?S(e.listMetaBranch,{base:We(f.baseRef)}):e.listMetaWorktree,K=k.some(i=>i.path===ke)?ke:k[0]?.path,Ce=I===void 0?void 0:k.find(i=>i.path===I),A=Ce===void 0?void 0:I;(0,l.useEffect)(()=>{let i=q.current;i===void 0||f===void 0||(q.current=void 0,!(s===void 0||s===""||!k.some(u=>u.path===i))&&O(s,p,i))},[f,k,s,L,O]),(0,l.useEffect)(()=>{o.scope=p,p.kind==="commit"?delete o.scopeKind:o.scopeKind=p.kind},[o,L]),(0,l.useEffect)(()=>{f!==void 0&&(K===void 0?delete o.selectedPath:o.selectedPath=K)},[o,K,f]),(0,l.useEffect)(()=>{f!==void 0&&(A===void 0?delete o.openPath:o.openPath=A)},[o,A,f]);let Pe=i=>{s===void 0||s===""||i!==I&&O(s,p,i)},Te=i=>{if(k.length===0)return;let u=k.findIndex(se=>se.path===K),c=Math.min(k.length-1,Math.max(0,(u<0?0:u)+i)),w=k[c];if(w===void 0)return;C(w.path),document.querySelector(`[data-testid="review-row"][data-path="${CSS.escape(w.path)}"]`)?.focus()},oa=(i,u)=>{if(i.key==="Enter"||i.key===" "){i.preventDefault(),C(u),Pe(u);return}if(i.key==="Escape"){if(I!==void 0){i.preventDefault(),F(void 0),M(void 0);return}z.current?.up()===!0&&(o.mapPath=z.current.path(),i.preventDefault());return}if(i.key==="ArrowDown"){i.preventDefault(),Te(1);return}i.key==="ArrowUp"&&(i.preventDefault(),Te(-1))};return(0,r.jsxs)("div",{"data-testid":"review-map","data-conversation-composer-overlay":"",children:[(0,r.jsxs)("div",{"data-rm":"header",children:[(0,r.jsx)("h2",{"data-rm":"title",children:e.title}),(0,r.jsx)("span",{"data-rm":"repo-name",children:f?.repo??e.repoFallback}),f===void 0?null:(0,r.jsxs)("span",{"data-rm":"head","data-head-kind":f.head.kind,children:[f.head.kind==="branch"?f.head.ref:"HEAD"," ",f.head.shortHash]}),(0,r.jsxs)("span",{"data-rm":"scope",role:"group",children:[(0,r.jsx)("button",{type:"button","data-rm":"scope-worktree","aria-pressed":p.kind==="worktree",onClick:()=>Me("worktree"),children:e.scopeWorktree}),(0,r.jsx)("button",{type:"button","data-rm":"scope-branch","aria-pressed":p.kind==="branch",onClick:()=>Me("branch"),children:e.scopeBranch}),p.kind==="commit"?(0,r.jsx)("button",{type:"button","data-rm":"scope-commit","data-hash":p.hash,title:p.hash,"aria-pressed":"true",disabled:!0,children:S(e.scopeCommit,{hash:p.hash.slice(0,7)})}):null]}),(0,r.jsx)("button",{type:"button","data-rm":"refresh",onClick:ra,disabled:!na,children:e.refresh})]}),E.kind==="idle"?(0,r.jsxs)("div",{"data-rm":"empty",children:[(0,r.jsx)("p",{"data-rm":"empty-title",children:e.empty}),(0,r.jsx)("p",{"data-rm":"empty-hint",children:e.emptyHint})]}):null,E.kind==="loading"?(0,r.jsx)("p",{"data-rm":"loading",children:e.loading}):null,E.kind==="error"?(0,r.jsx)("p",{"data-rm":"error",children:va(E.code,e)}):null,f!==void 0&&ae!==void 0?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{"data-rm":"stats",children:[(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"lines",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:e.statLines}),(0,r.jsxs)("span",{"data-rm":"stat-value",children:[(0,r.jsx)("span",{"data-rm":"stat-add",children:G("+",g?.additions??ae.additions)})," ",(0,r.jsx)("span",{"data-rm":"stat-del",children:G("-",g?.deletions??ae.deletions)})]})]}),(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"files",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:e.statFiles}),(0,r.jsx)("span",{"data-rm":"stat-value",children:g?.files??ae.files}),(0,r.jsx)("span",{"data-rm":"uncommitted",children:S(e.uncommitted,{count:String(f.uncommitted)})})]}),g===void 0?null:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"new-imports",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:y.statNewImports}),(0,r.jsx)("span",{"data-rm":"stat-value","data-rm-value":"new-imports",children:G("+",g.newImports)})]}),(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"dropped-imports",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:y.statDroppedImports}),(0,r.jsx)("span",{"data-rm":"stat-value","data-rm-value":"dropped-imports",children:G("-",g.droppedImports)}),g.unresolved>0?(0,r.jsx)("span",{"data-rm":"unresolved","data-count":g.unresolved,title:y.unresolvedHint,children:S(y.unresolved,{count:String(g.unresolved)})}):null,g.partial===null?null:(0,r.jsx)("span",{"data-rm":"index-partial","data-parsed":g.partial.parsed,"data-total":g.partial.total,title:g.note??void 0,children:S(y.indexPartial,{parsed:String(g.partial.parsed),total:String(g.partial.total)})})]})]})]}),(0,r.jsxs)("div",{"data-rm":"split","data-open":A===void 0?"false":"true",children:[(0,r.jsxs)("div",{"data-rm":"list",role:"listbox","aria-label":e.title,children:[(0,r.jsxs)("div",{"data-rm":"list-meta",children:[(0,r.jsx)("span",{"data-rm":"list-scope",children:ia}),(0,r.jsx)("span",{"data-rm":"list-sort",children:e.listSort})]}),k.length===0?(0,r.jsx)("p",{"data-rm":"list-empty",children:e.listEmpty}):k.map(i=>(0,r.jsx)(ya,{file:i,strings:e,selected:i.path===K,hovered:i.path===Z,onSelect:C,onOpen:Pe,onHover:ta,onKey:oa},i.path))]}),(0,r.jsxs)("div",{"data-rm":"map-pane","data-state":H.kind,"aria-label":y.mapTitle,role:"group",children:[(0,r.jsxs)("p",{"data-rm":"map-title",children:[(0,r.jsx)("span",{"data-rm":"map-title-label",children:y.mapTitle})," ",(0,r.jsx)("span",{"data-rm":"map-title-repo",children:ee})]}),H.kind==="loading"?(0,r.jsx)("p",{"data-rm":"map-loading",children:y.mapLoading}):null,H.kind==="error"?(0,r.jsx)("p",{"data-rm":"map-error",children:y.mapError}):null,H.kind==="ready"&&(D?.files.length??0)===0?(0,r.jsx)("p",{"data-rm":"map-empty",children:y.mapEmpty}):null,(0,r.jsx)("div",{"data-rm":"map-host",ref:xe})]}),A===void 0||Y===void 0?null:(0,r.jsx)(ga,{path:A,file:Ce,phase:Y,strings:e,bodyRef:de,onClose:()=>{F(void 0),M(void 0)}})]})]}):null]})}}var Qe=["slots","locale","workbench"],ne,U;function xa(e){let a=e.locale.getSnapshot?.();return typeof a?.active=="string"?a.active:"zh"}function ea(e){Le();let a=e.workbench??void 0,t=e.locale.bind(te);ne?.();let n=e.locale.register(te,{zh:ue,en:ce});ne=n;let m=Je({strings:{title:t("review-map.tabTitle"),repoFallback:t("review-map.repoFallback"),scopeWorktree:t("review-map.scopeWorktree"),scopeBranch:t("review-map.scopeBranch"),scopeCommit:t("review-map.scopeCommit"),refresh:t("review-map.refresh"),statLines:t("review-map.statLines"),statFiles:t("review-map.statFiles"),statNewImports:t("review-map.statNewImports"),statDroppedImports:t("review-map.statDroppedImports"),indexPartial:t("review-map.indexPartial"),unresolved:t("review-map.unresolved"),unresolvedHint:t("review-map.unresolvedHint"),mapTitle:t("review-map.mapTitle"),mapLoading:t("review-map.mapLoading"),mapEmpty:t("review-map.mapEmpty"),mapError:t("review-map.mapError"),flowImports:t("review-map.flowImports"),flowImportedBy:t("review-map.flowImportedBy"),flowUnresolved:t("review-map.flowUnresolved"),mapUnresolved:t("review-map.mapUnresolved"),mapPartial:t("review-map.mapPartial"),uncommitted:t("review-map.uncommitted"),listMetaWorktree:t("review-map.listMetaWorktree"),listMetaBranch:t("review-map.listMetaBranch"),listSort:t("review-map.listSort"),listEmpty:t("review-map.listEmpty"),markBinary:t("review-map.markBinary"),markUntracked:t("review-map.markUntracked"),markConflicted:t("review-map.markConflicted"),renameHint:t("review-map.renameHint"),statusAdded:t("review-map.statusAdded"),statusModified:t("review-map.statusModified"),statusDeleted:t("review-map.statusDeleted"),statusRenamed:t("review-map.statusRenamed"),statusCopied:t("review-map.statusCopied"),statusTypeChanged:t("review-map.statusTypeChanged"),statusUntracked:t("review-map.statusUntracked"),statusConflicted:t("review-map.statusConflicted"),statusUnknown:t("review-map.statusUnknown"),errorNotARepo:t("review-map.errorNotARepo"),errorNoBase:t("review-map.errorNoBase"),errorNoSession:t("review-map.errorNoSession"),errorTooLarge:t("review-map.errorTooLarge"),errorConflicted:t("review-map.errorConflicted"),errorUnreadable:t("review-map.errorUnreadable"),errorUnknown:t("review-map.errorUnknown"),loading:t("review-map.loading"),empty:t("review-map.empty"),emptyHint:t("review-map.emptyHint"),detailClose:t("review-map.detailClose"),detailTruncated:t("review-map.detailTruncated"),detailBinary:t("review-map.detailBinary"),detailUnknownSize:t("review-map.detailUnknownSize"),detailEmpty:t("review-map.detailEmpty"),detailErrorConflicted:t("review-map.detailErrorConflicted"),detailErrorTooLarge:t("review-map.detailErrorTooLarge"),detailErrorUnreadable:t("review-map.detailErrorUnreadable"),detailErrorBadRequest:t("review-map.detailErrorBadRequest"),detailErrorUnknown:t("review-map.detailErrorUnknown")},...a===void 0?{}:{workbench:a}}),h;return e.slots.inject(pe,()=>{U?.();let s=e.slots.register({name:pe,id:_,order:140,label:()=>xa(e).startsWith("zh")?ue["review-map.tabTitle"]:ce["review-map.tabTitle"],locale:te},m);return U=s,h=s,()=>{s(),U===s&&(U=void 0)}}),()=>{h!==void 0&&U===h&&(U(),U=void 0),h=void 0,ne===n&&(n(),ne=void 0)}}var aa={name:$,inject:Qe,apply:ea},Ra=aa;

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
