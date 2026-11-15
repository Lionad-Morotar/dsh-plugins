window.__ModuleLoader__.load({
  id: "dsh-review-map",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var me=Object.defineProperty;var da=Object.getOwnPropertyDescriptor;var sa=Object.getOwnPropertyNames;var la=Object.prototype.hasOwnProperty;var pa=(e,t)=>{for(var a in t)me(e,a,{get:t[a],enumerable:!0})},ma=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let m of sa(t))!la.call(e,m)&&m!==a&&me(e,m,{get:()=>t[m],enumerable:!(n=da(t,m))||n.enumerable});return e};var ca=e=>ma(me({},"__esModule",{value:!0}),e);var Sa={};pa(Sa,{apply:()=>ea,boot:()=>Ne,clientPlugin:()=>aa,default:()=>Ea,inject:()=>Qe});module.exports=ca(Sa);var $="dsh-review-map",ce="conversation.view",j="review-map";var te="review-map",re="/review-map/api",ue="client.map.js";function Ue(e){return/^[0-9a-fA-F]{4,64}$/u.test(e)}var fe={"review-map.tabTitle":"\u8BC4\u5BA1","review-map.repoFallback":"\u672A\u77E5\u4ED3\u5E93","review-map.scopeWorktree":"\u672A\u63D0\u4EA4","review-map.scopeBranch":"\u5206\u652F\u5BF9\u6BD4","review-map.scopeCommit":"\u63D0\u4EA4 {hash}","review-map.listEmptyCommit":"\u8BE5\u63D0\u4EA4\u6CA1\u6709\u6539\u52A8","review-map.refresh":"\u91CD\u65B0\u8BFB\u53D6","review-map.statLines":"\u6E90\u7801\u884C","review-map.statFiles":"\u6539\u52A8\u6587\u4EF6","review-map.statNewImports":"\u65B0\u589E\u5BFC\u5165","review-map.statDroppedImports":"\u4E22\u5931\u5BFC\u5165","review-map.indexPartial":"\u7D22\u5F15 {parsed}/{total}","review-map.unresolved":"\u2265{count} \u672A\u89E3\u6790\uFF08\u542B\u5916\u90E8\u4F9D\u8D56\uFF09","review-map.unresolvedHint":"\u5916\u90E8\u5305\u4E0E\u52A8\u6001 import \u8BA1\u5165\u6B64\u5904\uFF0C\u4E0D\u753B\u4F9D\u8D56\u8FB9\u3002","review-map.mapTitle":"\u76EE\u5F55\u5730\u56FE","review-map.mapLoading":"\u5730\u56FE\u7D22\u5F15\u4E2D","review-map.mapEmpty":"\u6CA1\u6709\u53EF\u94FA\u5F00\u7684\u7ED3\u6784","review-map.mapError":"\u5730\u56FE\u7D22\u5F15\u5931\u8D25","review-map.flowImports":"imports","review-map.flowImportedBy":"imported by","review-map.flowUnresolved":"\u672A\u89E3\u6790","review-map.mapUnresolved":"\u2265{count} \u672A\u89E3\u6790","review-map.mapPartial":"\u7D22\u5F15 {parsed}/{total}","review-map.uncommitted":"\u672A\u63D0\u4EA4 {count}","review-map.listMetaWorktree":"\u672A\u63D0\u4EA4\u6539\u52A8","review-map.listMetaBranch":"\u5BF9\u6BD4 {base}","review-map.listSort":"\u6309\u53D8\u66F4\u91CF\u6392\u5E8F","review-map.listEmpty":"\u5DE5\u4F5C\u533A\u6CA1\u6709\u53D8\u66F4","review-map.listEmptyBranch":"\u4E0E\u57FA\u7EBF\u6CA1\u6709\u5DEE\u5F02","review-map.listEmptyToBranch":"\u67E5\u770B\u5206\u652F\u5BF9\u6BD4","review-map.renameHint":"\u539F\u8DEF\u5F84 {path}","review-map.markBinary":"\u4E8C\u8FDB\u5236","review-map.markUntracked":"\u672A\u8DDF\u8E2A","review-map.markConflicted":"\u51B2\u7A81","review-map.statusAdded":"\u65B0\u589E","review-map.statusModified":"\u4FEE\u6539","review-map.statusDeleted":"\u5220\u9664","review-map.statusRenamed":"\u91CD\u547D\u540D","review-map.statusCopied":"\u590D\u5236","review-map.statusTypeChanged":"\u7C7B\u578B\u53D8\u66F4","review-map.statusUntracked":"\u672A\u8DDF\u8E2A","review-map.statusConflicted":"\u51B2\u7A81","review-map.statusUnknown":"\u672A\u77E5","review-map.loading":"\u52A0\u8F7D\u4E2D","review-map.empty":"\u9009\u62E9\u4F1A\u8BDD\u540E\u52A0\u8F7D\u53D8\u66F4","review-map.emptyHint":"\u8BC4\u5BA1\u89C6\u56FE\u4F1A\u5728\u8FD9\u91CC\u6309\u53D8\u66F4\u8303\u56F4\u94FA\u5F00\u3002","review-map.detailClose":"\u5173\u95ED\u8BE6\u60C5","review-map.detailTruncated":"\u5DF2\u622A\u65AD","review-map.detailBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","review-map.detailUnknownSize":"\u672A\u77E5\u5927\u5C0F","review-map.detailEmpty":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","review-map.detailUntrackedDir":"\u672A\u8DDF\u8E2A\u76EE\u5F55\uFF1Agit \u628A\u6574\u4E2A\u76EE\u5F55\u6298\u53E0\u6210\u4E00\u884C\uFF0C\u5185\u5BB9\u4E0D\u9010\u6587\u4EF6\u5217\u51FA","review-map.detailErrorConflicted":"\u6587\u4EF6\u6709\u672A\u89E3\u51B3\u7684\u51B2\u7A81","review-map.detailErrorTooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u5DF2\u8DF3\u8FC7","review-map.detailErrorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.detailErrorBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","review-map.detailErrorUnknown":"\u8BFB\u53D6\u8BE5\u6587\u4EF6\u65F6\u51FA\u9519","review-map.errorNotARepo":"\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u662F git \u4ED3\u5E93","review-map.errorNoBase":"\u4ED3\u5E93\u6CA1\u6709\u53EF\u6BD4\u57FA\u7EBF","review-map.errorNoSession":"\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A","review-map.errorTooLarge":"\u53D8\u66F4\u592A\u5927\uFF0C\u65E0\u6CD5\u5B8C\u6574\u8BFB\u53D6","review-map.errorConflicted":"\u8BE5\u6587\u4EF6\u5904\u4E8E\u51B2\u7A81\u4E2D","review-map.errorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.errorUnknown":"\u8BFB\u53D6\u53D8\u66F4\u65F6\u51FA\u9519"},we={"review-map.tabTitle":"Review","review-map.repoFallback":"Unknown repository","review-map.scopeWorktree":"Uncommitted","review-map.scopeBranch":"Branch","review-map.scopeCommit":"Commit {hash}","review-map.listEmptyCommit":"This commit has no changes","review-map.refresh":"Refresh","review-map.statLines":"Source lines","review-map.statFiles":"Files changed","review-map.statNewImports":"New imports","review-map.statDroppedImports":"Dropped imports","review-map.indexPartial":"indexed {parsed}/{total}","review-map.unresolved":"\u2265{count} unresolved (incl. external)","review-map.unresolvedHint":"External packages and dynamic imports are counted here and are not drawn as edges.","review-map.mapTitle":"Directory map","review-map.mapLoading":"Indexing the map","review-map.mapEmpty":"No structure to lay out","review-map.mapError":"The map index failed","review-map.flowImports":"imports","review-map.flowImportedBy":"imported by","review-map.flowUnresolved":"unresolved","review-map.mapUnresolved":"\u2265{count} unresolved","review-map.mapPartial":"indexed {parsed}/{total}","review-map.uncommitted":"{count} uncommitted","review-map.listMetaWorktree":"Uncommitted changes","review-map.listMetaBranch":"Against {base}","review-map.listSort":"Sorted by churn","review-map.listEmpty":"No changes in this workspace","review-map.listEmptyBranch":"No difference from the base","review-map.listEmptyToBranch":"Compare the branch","review-map.renameHint":"was {path}","review-map.markBinary":"binary","review-map.markUntracked":"untracked","review-map.markConflicted":"conflict","review-map.statusAdded":"added","review-map.statusModified":"modified","review-map.statusDeleted":"deleted","review-map.statusRenamed":"renamed","review-map.statusCopied":"copied","review-map.statusTypeChanged":"type changed","review-map.statusUntracked":"untracked","review-map.statusConflicted":"conflicted","review-map.statusUnknown":"unknown","review-map.loading":"Loading","review-map.empty":"Select a session to load its changes","review-map.emptyHint":"The review map will lay the change set out here.","review-map.detailClose":"Close the detail","review-map.detailTruncated":"Truncated","review-map.detailBinary":"Binary file, {size}","review-map.detailUnknownSize":"size unknown","review-map.detailEmpty":"This file has no diff to show","review-map.detailUntrackedDir":"Untracked directory: git folds it into one row and does not list its files","review-map.detailErrorConflicted":"This file has an unresolved conflict","review-map.detailErrorTooLarge":"This file is too large and was skipped","review-map.detailErrorUnreadable":"The read failed","review-map.detailErrorBadRequest":"This file cannot be read","review-map.detailErrorUnknown":"Something went wrong reading this file","review-map.errorNotARepo":"This directory is not a git repository","review-map.errorNoBase":"This repository has no baseline to compare against","review-map.errorNoSession":"This session has no workspace","review-map.errorTooLarge":"The change is too large to read in full","review-map.errorConflicted":"This file is in conflict","review-map.errorUnreadable":"The read failed","review-map.errorUnknown":"Something went wrong reading the changes"};var Le="data-dsh-review-map",ua=`[data-testid="review-map"] {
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
`;function Ie(e=typeof document>"u"?void 0:document){if(e===void 0)return;let t=e.querySelector(`style[${Le}]`);if(t!==null)return t;let a=e.createElement("style");return a.setAttribute(Le,""),a.textContent=ua,e.head.append(a),a}var l=require("react");async function ve(e,t){let a=await e(t);if(!a.ok)throw new Error(`${t} answered ${String(a.status)}`);return await a.json()}function he(e,t){let a=new URLSearchParams({sessionId:e,scope:t.kind});return t.kind==="branch"&&t.baseRef!==void 0&&a.set("base",t.baseRef),t.kind==="commit"&&a.set("commit",t.hash),a}function Fe(e=fetch){return{async loadSnapshot(t,a){let n=he(t,a);return await ve(e,`${re}/state?${n.toString()}`)},async loadDiff(t,a,n){let m=he(t,a);return m.set("path",n),await ve(e,`${re}/diff?${m.toString()}`)},async loadIndex(t,a){let n=he(t,a);return await ve(e,`${re}/index?${n.toString()}`)}}}function ye(e){if(e===void 0||!e.startsWith("commit:"))return;let t=e.slice(7);if(Ue(t))return{kind:"commit",hash:t.toLowerCase()}}var Be=Object.freeze({chunk:ue,id:`${$}/${ue}`}),He=null,G=null;function Ne(e){He=e}function ze(){if(G!==null)return G;let e=He;if(e===null)return Promise.reject(new Error(`${$}: the loader require was not handed over`));let t=e.async(`./${Be.chunk}`).then(a=>{let n=a;if(n===null||typeof n.createMap!="function")throw new Error(`${$}: chunk ${Be.id} is missing createMap`);return n});return G=t,t.catch(()=>{G===t&&(G=null)}),t}function Ae(){let e=new Map;return{forSession(t){let a=t??"",n=e.get(a);if(n!==void 0)return n;let m={};return e.set(a,m),m}}}function Ve(e){switch(e){case"added":return"A";case"modified":return"M";case"deleted":return"D";case"renamed":return"R";case"copied":return"C";case"type-changed":return"T";case"untracked":return"U";case"conflicted":return"!";default:return"?"}}function be(e){if(e.status==="conflicted")return{additions:null,deletions:null,note:"conflicted"};if(e.untracked)return{additions:null,deletions:null,note:"untracked"};if(e.binary)return{additions:null,deletions:null,note:"binary"};let t=e.additions!==null&&e.additions>0?e.additions:null,a=e.deletions!==null&&e.deletions>0?e.deletions:null;return{additions:t,deletions:a,note:null}}function X(e,t){return t===0?"0":`${e==="+"?"+":"\u2212"}${String(t)}`}function ke(e){let t=[];return e.additions!==null&&t.push(`+${String(e.additions)}`),e.deletions!==null&&t.push(`\u2212${String(e.deletions)}`),t.join(" ")}function qe(e){let t=e.lastIndexOf("/");return t<0?{dir:"",name:e}:{dir:e.slice(0,t+1),name:e.slice(t+1)}}function Oe(e){let t=a=>(a.additions??0)+(a.deletions??0);return[...e].sort((a,n)=>{let m=t(n)-t(a);return m!==0?m:a.path<n.path?-1:a.path>n.path?1:0})}function We(e){let t=e.summary,a=t!==void 0&&t.files>0?t.files:e.files.length;if(t!==void 0&&t.files>0)return{files:a,additions:t.additions,deletions:t.deletions};let n=0,m=0;for(let h of e.files)n+=h.additions??0,m+=h.deletions??0;return{files:a,additions:n,deletions:m}}function Ke(e){return e.slice(0,7)}function C(e,t){return e.replace(/\{(\w+)\}/gu,(a,n)=>t[n]??a)}function fa(e){let t=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?t:`${t} ${e.heading}`}function wa(e){return e==="add"?"+":e==="del"?"\u2212":" "}function ge(e,t,a,n){return{kind:"line",key:`${String(t??"x")}:${String(a??"x")}`,lineKind:e,oldLine:t,newLine:a,sign:wa(e),text:n}}function _e(e){if(e.kind==="binary")return[];if(e.kind==="deleted")return e.lines.map((a,n)=>ge("del",n+1,null,a));if(e.kind==="untracked")return e.lines.map((a,n)=>ge("add",null,n+1,a));let t=[];for(let a of e.hunks){t.push({kind:"hunk",header:fa(a)});for(let n of a.lines)t.push(ge(n.kind,n.oldLine,n.newLine,n.text))}return t}function je(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function Ge(e){let t=0,a=0;for(let n of e.changed)t+=n.additions??0,a+=n.deletions??0;return{additions:t,deletions:a,files:e.changed.length,newImports:e.imports.newImports,droppedImports:e.imports.droppedImports,unresolved:e.unresolved.count,partial:e.indexed.complete?null:{parsed:e.indexed.parsed,total:e.indexed.files},note:e.indexed.note,indexedFiles:e.indexed.files}}function $e(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function Xe(e,t){let a=new Map(e.changed.map(o=>[o.path,o])),n=new Map,m=o=>{let d=n.get(o);return d!==void 0?{dirs:[...d.dirs],files:[...d.files]}:{dirs:[],files:[]}};for(let o of e.dirs){let d=m(o.path);n.set(o.path,{path:o.path,dirs:d.dirs,files:d.files})}n.has("")||n.set("",{path:"",dirs:[],files:[]});for(let o of e.dirs){if(o.path==="")continue;let d=$e(o.path),p=m(d);p.dirs.push({path:o.path,lines:o.lines,changed:o.changed>0,files:o.files,changedFiles:o.changed,additions:o.additions,deletions:o.deletions}),n.set(d,{path:d,dirs:p.dirs,files:p.files})}for(let o of e.files){let d=$e(o.path),p=m(d),v=a.get(o.path);p.files.push({path:o.path,lines:o.lines,changed:v!==void 0,...o.unindexed===!0?{unindexed:!0}:{},...v===void 0?{}:{status:v.status,additions:v.additions,deletions:v.deletions,binary:v.binary||o.binary,hunks:v.hunks.map(b=>({newStart:b.newStart,newLines:b.newLines,oldLines:b.oldLines}))}}),n.set(d,{path:d,dirs:p.dirs,files:p.files})}for(let[o,d]of n)n.set(o,{path:o,dirs:[...d.dirs].sort((p,v)=>p.path<v.path?-1:p.path>v.path?1:0),files:[...d.files].sort((p,v)=>p.path<v.path?-1:p.path>v.path?1:0)});let h=new Set(e.changed.map(o=>o.path)),s=e.edges.filter(o=>h.has(o.from)||h.has(o.to)).map(o=>({from:o.from,to:o.to,state:o.state})),R={};for(let o of e.unresolved.files)R[o]=(R[o]??0)+1;return{levels:n,rootPath:"",edges:s,unresolvedFiles:R,indexed:{parsed:e.indexed.parsed,total:e.indexed.files,complete:e.indexed.complete,note:e.indexed.note}}}var r=require("react/jsx-runtime"),V={kind:"worktree"};function va(e){return e==="branch"?{kind:"branch"}:V}function xe(e){return e.kind==="commit"?`commit:${e.hash}`:e.kind==="branch"?`branch:${e.baseRef??""}`:"worktree"}function Ye(e,t){switch(e){case"added":return t.statusAdded;case"modified":return t.statusModified;case"deleted":return t.statusDeleted;case"renamed":return t.statusRenamed;case"copied":return t.statusCopied;case"type-changed":return t.statusTypeChanged;case"untracked":return t.statusUntracked;case"conflicted":return t.statusConflicted;default:return t.statusUnknown}}function ha(e,t){switch(e){case"not-a-repo":return t.errorNotARepo;case"no-base":return t.errorNoBase;case"no-session":return t.errorNoSession;case"too-large":return t.errorTooLarge;case"conflicted":return t.errorConflicted;case"unreadable":return t.errorUnreadable;default:return t.errorUnknown}}function ya(e,t){switch(e){case"conflicted":return t.detailErrorConflicted;case"too-large":return t.detailErrorTooLarge;case"unreadable":return t.detailErrorUnreadable;case"bad-request":return t.detailErrorBadRequest;default:return t.detailErrorUnknown}}function Ze(e,t){return e==="binary"?t.markBinary:e==="untracked"?t.markUntracked:e==="conflicted"?t.markConflicted:null}function ga({file:e,strings:t,selected:a,hovered:n,onSelect:m,onOpen:h,onHover:s,onKey:R}){let o=qe(e.path),d=be(e),p=Ze(d.note,t),v=e.status==="deleted",b=e.oldPath===void 0?void 0:C(t.renameHint,{path:e.oldPath});return(0,r.jsxs)("div",{"data-testid":"review-row","data-path":e.path,"data-status":e.status,"data-deleted":v?"true":void 0,"data-selected":a?"true":"false","data-hovered":n?"true":void 0,role:"option","aria-selected":a,tabIndex:a?0:-1,title:b,"aria-label":b,onClick:()=>{m(e.path),h(e.path)},onKeyDown:L=>R(L,e.path),onPointerEnter:()=>s(e.path),onPointerLeave:()=>s(null),children:[(0,r.jsx)("span",{"data-rm":"mark","data-status":e.status,title:Ye(e.status,t),children:Ve(e.status)}),(0,r.jsxs)("span",{"data-rm":"path",children:[o.dir===""?null:(0,r.jsx)("span",{"data-rm":"path-dir",children:o.dir}),(0,r.jsx)("span",{"data-rm":"path-name",className:v?"rm-struck":void 0,children:o.name})]}),(0,r.jsx)("span",{"data-rm":"churn","data-note":d.note??void 0,children:p??ke(d)})]})}function ba({path:e,file:t,phase:a,strings:n,onClose:m,bodyRef:h}){let s=t===void 0?void 0:be(t),R=s===void 0?null:Ze(s.note,n);return(0,r.jsxs)("div",{"data-testid":"review-detail","data-rm":"detail",children:[(0,r.jsxs)("div",{"data-rm":"detail-header",children:[(0,r.jsx)("span",{"data-rm":"detail-path",children:e}),t===void 0?null:(0,r.jsx)("span",{"data-rm":"detail-status",children:Ye(t.status,n)}),s===void 0||R!==null?null:(0,r.jsx)("span",{"data-rm":"detail-churn",children:ke(s)}),(0,r.jsx)("button",{type:"button","data-rm":"detail-close","aria-label":n.detailClose,onClick:m,children:"\xD7"})]}),(0,r.jsxs)("div",{"data-rm":"detail-body",ref:h,children:[a.kind==="dir"?(0,r.jsx)("p",{"data-rm":"detail-dir",children:n.detailUntrackedDir??"Untracked directory: git folds it into one row and does not list its files"}):null,a.kind==="loading"?(0,r.jsx)("p",{"data-rm":"detail-loading",children:n.loading}):null,a.kind==="error"?(0,r.jsx)("p",{"data-rm":"detail-error",children:ya(a.code,n)}):null,a.kind==="ready"?(0,r.jsx)(ka,{diff:a.diff,strings:n}):null]})]})}function ka({diff:e,strings:t}){if(e.kind==="binary"){let n=e.bytes===null?t.detailUnknownSize:je(e.bytes);return(0,r.jsx)("p",{"data-rm":"detail-binary",children:C(t.detailBinary,{size:n})})}let a=_e(e);return a.length===0?(0,r.jsx)("p",{"data-rm":"detail-empty",children:t.detailEmpty}):(0,r.jsxs)(r.Fragment,{children:[e.kind==="text"&&e.truncated?(0,r.jsx)("p",{"data-rm":"detail-truncated",children:t.detailTruncated}):null,(0,r.jsx)("div",{"data-rm":"diff",children:a.map(n=>n.kind==="hunk"?(0,r.jsx)("div",{"data-rm":"diff-hunk",children:n.header},`hunk:${n.header}`):(0,r.jsxs)("div",{"data-rm":"diff-line","data-kind":n.lineKind,children:[(0,r.jsx)("span",{"data-rm":"diff-old",children:n.oldLine??""}),(0,r.jsx)("span",{"data-rm":"diff-new",children:n.newLine??""}),(0,r.jsx)("span",{"data-rm":"diff-sign",children:n.sign}),(0,r.jsx)("span",{"data-rm":"diff-text",children:n.text})]},n.key))})]})}function Je({strings:e,runtime:t=Fe(),mapLoader:a=ze,workbench:n}){let m=Ae();return function({sessionId:s,viewRequest:R,completeViewRequest:o}){let d=(0,l.useMemo)(()=>m.forSession(s),[m,s]),[p,v]=(0,l.useState)(()=>d.scope??V),b=(0,l.useRef)(p);b.current=p;let L=xe(p),[S,q]=(0,l.useState)({kind:"idle"}),[Re,M]=(0,l.useState)(()=>d.selectedPath),[I,F]=(0,l.useState)(()=>d.openPath),[Y,E]=(0,l.useState)(void 0),[B,T]=(0,l.useState)({kind:"idle"}),[Z,ie]=(0,l.useState)(null),H=(0,l.useRef)(0),P=(0,l.useRef)(0),N=(0,l.useRef)(0),Ee=(0,l.useRef)(null),z=(0,l.useRef)(null),oe=(0,l.useRef)(s),de=(0,l.useRef)(null),O=(0,l.useRef)(d.openPath),Se=(0,l.useRef)(void 0),J=(0,l.useCallback)((i,u)=>{H.current+=1;let c=H.current;q({kind:"loading"}),t.loadSnapshot(i,u).then(w=>{H.current===c&&q(w.ok?{kind:"ready",snapshot:w.snapshot}:{kind:"error",code:w.error.code})},()=>{H.current===c&&q({kind:"error",code:"unreadable"})})},[t]),W=(0,l.useCallback)((i,u,c)=>{P.current+=1;let w=P.current;if(F(c),c.endsWith("/")){E({kind:"dir"});return}E({kind:"loading",path:c}),t.loadDiff(i,u,c).then(x=>{P.current===w&&E(x.ok?{kind:"ready",diff:x.diff}:{kind:"error",code:x.error.code})},()=>{P.current===w&&E({kind:"error",code:"unreadable"})})},[t]),Q=(0,l.useCallback)((i,u)=>{let c=t.loadIndex;if(c===void 0){T({kind:"idle"});return}N.current+=1;let w=N.current;T({kind:"loading"}),c.call(t,i,u).then(x=>{N.current===w&&T(x.ok?{kind:"ready",index:x.index}:{kind:"error",code:x.error.code})},()=>{N.current===w&&T({kind:"error",code:"unreadable"})})},[t]),K=(0,l.useCallback)(i=>{xe(b.current)!==xe(i)&&(H.current+=1,P.current+=1,N.current+=1,O.current=void 0,delete d.selectedPath,delete d.openPath,delete d.mapPath,M(void 0),F(void 0),E(void 0),ie(null),q({kind:"loading"}),T({kind:"loading"}),b.current=i,v(i))},[d]);(0,l.useEffect)(()=>{if(s===void 0||s===""){H.current+=1,P.current+=1,N.current+=1,oe.current=s,O.current=void 0,q({kind:"idle"}),T({kind:"idle"}),M(void 0),F(void 0),E(void 0);return}if(oe.current!==s){oe.current=s,O.current=void 0,delete d.selectedPath,delete d.openPath,delete d.mapPath,b.current=V,v(V),P.current+=1,F(void 0),E(void 0),M(void 0),J(s,V),Q(s,V);return}J(s,p),Q(s,p)},[s,L,J,Q]),(0,l.useEffect)(()=>{let i=R;if(i==null||i.view!==j)return;let u=`${i.view}:${i.focus}`;if(Se.current===u)return;Se.current=u;let c=ye(i.focus);c!==void 0&&K(c),o?.()},[R,o,K]),(0,l.useEffect)(()=>{let i=n?.viewFocus;if(i===void 0)return;let u=()=>{let c=i.take(j);if(c===void 0)return;let w=ye(c);w!==void 0&&K(w)};return u(),i.subscribe?.(u)},[n,K]),(0,l.useEffect)(()=>{de.current!==null&&(de.current.scrollTop=0)},[I,Y?.kind==="ready"?Y.diff.path:""]);let y=(0,l.useMemo)(()=>({statNewImports:e.statNewImports??"New imports",statDroppedImports:e.statDroppedImports??"Dropped imports",indexPartial:e.indexPartial??"indexed {parsed}/{total}",unresolved:e.unresolved??"\u2265{count} unresolved (incl. external)",unresolvedHint:e.unresolvedHint??"External packages and dynamic imports are counted here and are not drawn as edges.",mapTitle:e.mapTitle??"Directory map",mapLoading:e.mapLoading??"Indexing the map",mapEmpty:e.mapEmpty??"No structure to lay out",mapError:e.mapError??"The map index failed",flowImports:e.flowImports??"imports",flowImportedBy:e.flowImportedBy??"imported by",flowUnresolved:e.flowUnresolved??"unresolved",mapUnresolved:e.mapUnresolved??"\u2265{count} unresolved",mapPartial:e.mapPartial??"indexed {parsed}/{total}"}),[e.statNewImports,e.statDroppedImports,e.indexPartial,e.unresolved,e.mapTitle,e.mapLoading,e.mapEmpty,e.mapError,e.flowImports,e.flowImportedBy,e.flowUnresolved,e.mapUnresolved,e.mapPartial]),D=B.kind==="ready"?B.index:void 0,ee=(S.kind==="ready"?S.snapshot.repo:void 0)??e.repoFallback,Ce=(0,l.useCallback)(i=>{s===void 0||s===""||(M(i),W(s,p,i))},[s,L,W]),Me=(0,l.useCallback)(i=>{ie(i)},[]);(0,l.useEffect)(()=>{let i=Ee.current;if(i===null||D===void 0||D.files.length===0)return;let u=!1,c=null;return a().then(w=>{if(u)return;let x=w.createMap;c=x(i,Xe(D,ee),{onOpenFile:Ce,onHover:Me,onDrill:pe=>{d.mapPath=pe}},{title:ee,initialPath:d.mapPath,strings:{imports:y.flowImports,importedBy:y.flowImportedBy,unresolved:y.flowUnresolved,unresolvedTemplate:y.mapUnresolved,partialTemplate:y.mapPartial}}),z.current=c,d.mapPath=c.path()},()=>{u||T({kind:"error",code:"unreadable"})}),()=>{u=!0,c?.destroy(),z.current===c&&(z.current=null)}},[D,ee,a,Ce,Me,y,d]);let ta=(0,l.useCallback)(i=>{ie(i),z.current?.setHighlight(i)},[]);(0,l.useEffect)(()=>{if(Z===null)return;let i=document.querySelector(`[data-testid="review-row"][data-path="${CSS.escape(Z)}"]`);if(i===null)return;let u=i.closest('[data-rm="list"]');if(u===null)return;let c=i.getBoundingClientRect(),w=u.getBoundingClientRect();c.top>=w.top&&c.bottom<=w.bottom||i.scrollIntoView({block:"nearest"})},[Z]);let se=i=>{K(va(i))},ra=()=>{s===void 0||s===""||(J(s,p),Q(s,p))},na=s!==void 0&&s!=="",g=D===void 0?void 0:Ge(D),f=S.kind==="ready"?S.snapshot:void 0,ae=f===void 0?void 0:We(f),k=f===void 0?[]:Oe(f.files),le=p.kind==="commit"?C(e.scopeCommit,{hash:p.hash.slice(0,7)}):void 0,ia=f===void 0?void 0:le!==void 0?le:f.scope==="branch"&&f.baseRef!==null?C(e.listMetaBranch,{base:Ke(f.baseRef)}):e.listMetaWorktree,_=k.some(i=>i.path===Re)?Re:k[0]?.path,Te=I===void 0?void 0:k.find(i=>i.path===I),A=Te===void 0?void 0:I;(0,l.useEffect)(()=>{let i=O.current;i===void 0||f===void 0||(O.current=void 0,!(s===void 0||s===""||!k.some(u=>u.path===i))&&W(s,p,i))},[f,k,s,L,W]),(0,l.useEffect)(()=>{d.scope=p},[d,L]),(0,l.useEffect)(()=>{f!==void 0&&(_===void 0?delete d.selectedPath:d.selectedPath=_)},[d,_,f]),(0,l.useEffect)(()=>{f!==void 0&&(A===void 0?delete d.openPath:d.openPath=A)},[d,A,f]);let Pe=i=>{s===void 0||s===""||i!==I&&W(s,p,i)},De=i=>{if(k.length===0)return;let u=k.findIndex(pe=>pe.path===_),c=Math.min(k.length-1,Math.max(0,(u<0?0:u)+i)),w=k[c];if(w===void 0)return;M(w.path),document.querySelector(`[data-testid="review-row"][data-path="${CSS.escape(w.path)}"]`)?.focus()},oa=(i,u)=>{if(i.key==="Enter"||i.key===" "){i.preventDefault(),M(u),Pe(u);return}if(i.key==="Escape"){if(I!==void 0){i.preventDefault(),F(void 0),E(void 0);return}z.current?.up()===!0&&(d.mapPath=z.current.path(),i.preventDefault());return}if(i.key==="ArrowDown"){i.preventDefault(),De(1);return}i.key==="ArrowUp"&&(i.preventDefault(),De(-1))};return(0,r.jsxs)("div",{"data-testid":"review-map","data-conversation-composer-overlay":"",children:[(0,r.jsxs)("div",{"data-rm":"header",children:[(0,r.jsx)("h2",{"data-rm":"title",children:e.title}),(0,r.jsx)("span",{"data-rm":"repo-name",children:f?.repo??e.repoFallback}),f===void 0?null:(0,r.jsxs)("span",{"data-rm":"head","data-head-kind":f.head.kind,children:[f.head.kind==="branch"?f.head.ref:"HEAD"," ",f.head.shortHash]}),(0,r.jsxs)("span",{"data-rm":"scope",role:"group",children:[(0,r.jsx)("button",{type:"button","data-rm":"scope-worktree","aria-pressed":p.kind==="worktree",onClick:()=>se("worktree"),children:e.scopeWorktree}),(0,r.jsx)("button",{type:"button","data-rm":"scope-branch","aria-pressed":p.kind==="branch",onClick:()=>se("branch"),children:e.scopeBranch}),p.kind==="commit"?(0,r.jsx)("button",{type:"button","data-rm":"scope-commit","data-hash":p.hash,title:p.hash,"aria-pressed":"true",disabled:!0,children:le}):null]}),(0,r.jsx)("button",{type:"button","data-rm":"refresh",onClick:ra,disabled:!na,children:e.refresh})]}),S.kind==="idle"?(0,r.jsxs)("div",{"data-rm":"empty",children:[(0,r.jsx)("p",{"data-rm":"empty-title",children:e.empty}),(0,r.jsx)("p",{"data-rm":"empty-hint",children:e.emptyHint})]}):null,S.kind==="loading"?(0,r.jsx)("p",{"data-rm":"loading",children:e.loading}):null,S.kind==="error"?(0,r.jsx)("p",{"data-rm":"error",children:ha(S.code,e)}):null,f!==void 0&&ae!==void 0?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{"data-rm":"stats",children:[(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"lines",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:e.statLines}),(0,r.jsxs)("span",{"data-rm":"stat-value",children:[(0,r.jsx)("span",{"data-rm":"stat-add",children:X("+",g?.additions??ae.additions)})," ",(0,r.jsx)("span",{"data-rm":"stat-del",children:X("-",g?.deletions??ae.deletions)})]})]}),(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"files",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:e.statFiles}),(0,r.jsx)("span",{"data-rm":"stat-value",children:g?.files??ae.files}),p.kind==="worktree"?(0,r.jsx)("span",{"data-rm":"uncommitted",children:C(e.uncommitted,{count:String(f.uncommitted)})}):null,"              "]}),g===void 0?null:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"new-imports",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:y.statNewImports}),(0,r.jsx)("span",{"data-rm":"stat-value","data-rm-value":"new-imports",children:X("+",g.newImports)})]}),(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"dropped-imports",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:y.statDroppedImports}),(0,r.jsx)("span",{"data-rm":"stat-value","data-rm-value":"dropped-imports",children:X("-",g.droppedImports)}),g.unresolved>0?(0,r.jsx)("span",{"data-rm":"unresolved","data-count":g.unresolved,title:y.unresolvedHint,children:C(y.unresolved,{count:String(g.unresolved)})}):null,g.partial===null?null:(0,r.jsx)("span",{"data-rm":"index-partial","data-parsed":g.partial.parsed,"data-total":g.partial.total,title:g.note??void 0,children:C(y.indexPartial,{parsed:String(g.partial.parsed),total:String(g.partial.total)})})]})]})]}),(0,r.jsxs)("div",{"data-rm":"split","data-open":A===void 0?"false":"true",children:[(0,r.jsxs)("div",{"data-rm":"list",role:"listbox","aria-label":e.title,children:[(0,r.jsxs)("div",{"data-rm":"list-meta",children:[(0,r.jsx)("span",{"data-rm":"list-scope",children:ia}),(0,r.jsx)("span",{"data-rm":"list-sort",children:e.listSort})]}),k.length===0?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("p",{"data-rm":"list-empty",children:p.kind==="commit"?e.listEmptyCommit??"This commit has no changes":f.scope==="branch"?e.listEmptyBranch??"No difference from the base":e.listEmpty}),f.scope==="worktree"?(0,r.jsx)("button",{type:"button","data-testid":"review-empty-to-branch","data-rm":"list-empty-action",onClick:()=>se("branch"),children:e.listEmptyToBranch??"Compare the branch"}):null]}):k.map(i=>(0,r.jsx)(ga,{file:i,strings:e,selected:i.path===_,hovered:i.path===Z,onSelect:M,onOpen:Pe,onHover:ta,onKey:oa},i.path))]}),(0,r.jsxs)("div",{"data-rm":"map-pane","data-state":B.kind,"aria-label":y.mapTitle,role:"group",children:[(0,r.jsxs)("p",{"data-rm":"map-title",children:[(0,r.jsx)("span",{"data-rm":"map-title-label",children:y.mapTitle})," ",(0,r.jsx)("span",{"data-rm":"map-title-repo",children:ee})]}),B.kind==="loading"?(0,r.jsx)("p",{"data-rm":"map-loading",children:y.mapLoading}):null,B.kind==="error"?(0,r.jsx)("p",{"data-rm":"map-error",children:y.mapError}):null,B.kind==="ready"&&(D?.files.length??0)===0?(0,r.jsx)("p",{"data-rm":"map-empty",children:y.mapEmpty}):null,(0,r.jsx)("div",{"data-rm":"map-host",ref:Ee})]}),A===void 0||Y===void 0?null:(0,r.jsx)(ba,{path:A,file:Te,phase:Y,strings:e,bodyRef:de,onClose:()=>{F(void 0),E(void 0)}})]})]}):null]})}}var Qe=["slots","locale","workbench"],ne,U;function Ra(e){let t=e.locale.getSnapshot?.();return typeof t?.active=="string"?t.active:"zh"}function ea(e){Ie();let t=e.workbench??void 0,a=e.locale.bind(te);ne?.();let n=e.locale.register(te,{zh:fe,en:we});ne=n;let m=Je({strings:{title:a("review-map.tabTitle"),repoFallback:a("review-map.repoFallback"),scopeWorktree:a("review-map.scopeWorktree"),scopeBranch:a("review-map.scopeBranch"),scopeCommit:a("review-map.scopeCommit"),listEmptyCommit:a("review-map.listEmptyCommit"),refresh:a("review-map.refresh"),statLines:a("review-map.statLines"),statFiles:a("review-map.statFiles"),statNewImports:a("review-map.statNewImports"),statDroppedImports:a("review-map.statDroppedImports"),indexPartial:a("review-map.indexPartial"),unresolved:a("review-map.unresolved"),unresolvedHint:a("review-map.unresolvedHint"),mapTitle:a("review-map.mapTitle"),mapLoading:a("review-map.mapLoading"),mapEmpty:a("review-map.mapEmpty"),mapError:a("review-map.mapError"),flowImports:a("review-map.flowImports"),flowImportedBy:a("review-map.flowImportedBy"),flowUnresolved:a("review-map.flowUnresolved"),mapUnresolved:a("review-map.mapUnresolved"),mapPartial:a("review-map.mapPartial"),uncommitted:a("review-map.uncommitted"),listMetaWorktree:a("review-map.listMetaWorktree"),listMetaBranch:a("review-map.listMetaBranch"),listSort:a("review-map.listSort"),listEmpty:a("review-map.listEmpty"),listEmptyBranch:a("review-map.listEmptyBranch"),listEmptyToBranch:a("review-map.listEmptyToBranch"),markBinary:a("review-map.markBinary"),markUntracked:a("review-map.markUntracked"),markConflicted:a("review-map.markConflicted"),renameHint:a("review-map.renameHint"),statusAdded:a("review-map.statusAdded"),statusModified:a("review-map.statusModified"),statusDeleted:a("review-map.statusDeleted"),statusRenamed:a("review-map.statusRenamed"),statusCopied:a("review-map.statusCopied"),statusTypeChanged:a("review-map.statusTypeChanged"),statusUntracked:a("review-map.statusUntracked"),statusConflicted:a("review-map.statusConflicted"),statusUnknown:a("review-map.statusUnknown"),errorNotARepo:a("review-map.errorNotARepo"),errorNoBase:a("review-map.errorNoBase"),errorNoSession:a("review-map.errorNoSession"),errorTooLarge:a("review-map.errorTooLarge"),errorConflicted:a("review-map.errorConflicted"),errorUnreadable:a("review-map.errorUnreadable"),errorUnknown:a("review-map.errorUnknown"),loading:a("review-map.loading"),empty:a("review-map.empty"),emptyHint:a("review-map.emptyHint"),detailClose:a("review-map.detailClose"),detailTruncated:a("review-map.detailTruncated"),detailBinary:a("review-map.detailBinary"),detailUnknownSize:a("review-map.detailUnknownSize"),detailEmpty:a("review-map.detailEmpty"),detailUntrackedDir:a("review-map.detailUntrackedDir"),detailErrorConflicted:a("review-map.detailErrorConflicted"),detailErrorTooLarge:a("review-map.detailErrorTooLarge"),detailErrorUnreadable:a("review-map.detailErrorUnreadable"),detailErrorBadRequest:a("review-map.detailErrorBadRequest"),detailErrorUnknown:a("review-map.detailErrorUnknown")},...t===void 0?{}:{workbench:t}}),h;return e.slots.inject(ce,()=>{U?.();let s=e.slots.register({name:ce,id:j,order:140,label:()=>Ra(e).startsWith("zh")?fe["review-map.tabTitle"]:we["review-map.tabTitle"],locale:te},m);return U=s,h=s,()=>{s(),U===s&&(U=void 0)}}),()=>{h!==void 0&&U===h&&(U(),U=void 0),h=void 0,ne===n&&(n(),ne=void 0)}}var aa={name:$,inject:Qe,apply:ea},Ea=aa;

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
