window.__ModuleLoader__.load({
  id: "dsh-review-map",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var ae=Object.defineProperty;var je=Object.getOwnPropertyDescriptor;var Ge=Object.getOwnPropertyNames;var Xe=Object.prototype.hasOwnProperty;var Ye=(e,a)=>{for(var t in a)ae(e,t,{get:a[t],enumerable:!0})},Ze=(e,a,t,n)=>{if(a&&typeof a=="object"||typeof a=="function")for(let s of Ge(a))!Xe.call(e,s)&&s!==t&&ae(e,s,{get:()=>a[s],enumerable:!(n=je(a,s))||n.enumerable});return e};var Je=e=>Ze(ae({},"__esModule",{value:!0}),e);var ma={};Ye(ma,{apply:()=>ze,clientPlugin:()=>Ae,default:()=>pa,inject:()=>Ne});module.exports=Je(ma);var be="dsh-review-map",te="conversation.view",V="review-map";var j="review-map",G="/review-map/api";function ke(e){return/^[0-9a-fA-F]{4,64}$/u.test(e)}var re={"review-map.tabTitle":"\u8BC4\u5BA1","review-map.repoFallback":"\u672A\u77E5\u4ED3\u5E93","review-map.scopeWorktree":"\u672A\u63D0\u4EA4","review-map.scopeBranch":"\u5206\u652F\u5BF9\u6BD4","review-map.scopeCommit":"\u63D0\u4EA4 {hash}","review-map.listEmptyCommit":"\u8BE5\u63D0\u4EA4\u6CA1\u6709\u6539\u52A8","review-map.refresh":"\u91CD\u65B0\u8BFB\u53D6","review-map.statLines":"\u6E90\u7801\u884C","review-map.statFiles":"\u6539\u52A8\u6587\u4EF6","review-map.statNewImports":"\u65B0\u589E\u5BFC\u5165","review-map.statDroppedImports":"\u4E22\u5931\u5BFC\u5165","review-map.indexPartial":"\u7D22\u5F15 {parsed}/{total}","review-map.unresolved":"\u2265{count} \u672A\u89E3\u6790\uFF08\u542B\u5916\u90E8\u4F9D\u8D56\uFF09","review-map.unresolvedHint":"\u5916\u90E8\u5305\u4E0E\u52A8\u6001 import \u8BA1\u5165\u6B64\u5904\uFF0C\u4E0D\u753B\u4F9D\u8D56\u8FB9\u3002","review-map.uncommitted":"\u672A\u63D0\u4EA4 {count}","review-map.listMetaWorktree":"\u672A\u63D0\u4EA4\u6539\u52A8","review-map.listMetaBranch":"\u5BF9\u6BD4 {base}","review-map.listSort":"\u6309\u53D8\u66F4\u91CF\u6392\u5E8F","review-map.listEmpty":"\u5DE5\u4F5C\u533A\u6CA1\u6709\u53D8\u66F4","review-map.listEmptyBranch":"\u4E0E\u57FA\u7EBF\u6CA1\u6709\u5DEE\u5F02","review-map.listEmptyToBranch":"\u67E5\u770B\u5206\u652F\u5BF9\u6BD4","review-map.renameHint":"\u539F\u8DEF\u5F84 {path}","review-map.markBinary":"\u4E8C\u8FDB\u5236","review-map.markUntracked":"\u672A\u8DDF\u8E2A","review-map.markConflicted":"\u51B2\u7A81","review-map.statusAdded":"\u65B0\u589E","review-map.statusModified":"\u4FEE\u6539","review-map.statusDeleted":"\u5220\u9664","review-map.statusRenamed":"\u91CD\u547D\u540D","review-map.statusCopied":"\u590D\u5236","review-map.statusTypeChanged":"\u7C7B\u578B\u53D8\u66F4","review-map.statusUntracked":"\u672A\u8DDF\u8E2A","review-map.statusConflicted":"\u51B2\u7A81","review-map.statusUnknown":"\u672A\u77E5","review-map.loading":"\u52A0\u8F7D\u4E2D","review-map.empty":"\u9009\u62E9\u4F1A\u8BDD\u540E\u52A0\u8F7D\u53D8\u66F4","review-map.emptyHint":"\u8BC4\u5BA1\u89C6\u56FE\u4F1A\u5728\u8FD9\u91CC\u6309\u53D8\u66F4\u8303\u56F4\u94FA\u5F00\u3002","review-map.detailClose":"\u5173\u95ED\u8BE6\u60C5","review-map.detailTruncated":"\u5DF2\u622A\u65AD","review-map.detailBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","review-map.detailUnknownSize":"\u672A\u77E5\u5927\u5C0F","review-map.detailEmpty":"\u8BE5\u6587\u4EF6\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5DEE\u5F02","review-map.detailUntrackedDir":"\u672A\u8DDF\u8E2A\u76EE\u5F55\uFF1Agit \u628A\u6574\u4E2A\u76EE\u5F55\u6298\u53E0\u6210\u4E00\u884C\uFF0C\u5185\u5BB9\u4E0D\u9010\u6587\u4EF6\u5217\u51FA","review-map.detailErrorConflicted":"\u6587\u4EF6\u6709\u672A\u89E3\u51B3\u7684\u51B2\u7A81","review-map.detailErrorTooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u5DF2\u8DF3\u8FC7","review-map.detailErrorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.detailErrorBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u6587\u4EF6","review-map.detailErrorUnknown":"\u8BFB\u53D6\u8BE5\u6587\u4EF6\u65F6\u51FA\u9519","review-map.errorNotARepo":"\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u662F git \u4ED3\u5E93","review-map.errorNoBase":"\u4ED3\u5E93\u6CA1\u6709\u53EF\u6BD4\u57FA\u7EBF","review-map.errorNoSession":"\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A","review-map.errorTooLarge":"\u53D8\u66F4\u592A\u5927\uFF0C\u65E0\u6CD5\u5B8C\u6574\u8BFB\u53D6","review-map.errorConflicted":"\u8BE5\u6587\u4EF6\u5904\u4E8E\u51B2\u7A81\u4E2D","review-map.errorUnreadable":"\u8BFB\u53D6\u5931\u8D25","review-map.errorUnknown":"\u8BFB\u53D6\u53D8\u66F4\u65F6\u51FA\u9519"},ne={"review-map.tabTitle":"Review","review-map.repoFallback":"Unknown repository","review-map.scopeWorktree":"Uncommitted","review-map.scopeBranch":"Branch","review-map.scopeCommit":"Commit {hash}","review-map.listEmptyCommit":"This commit has no changes","review-map.refresh":"Refresh","review-map.statLines":"Source lines","review-map.statFiles":"Files changed","review-map.statNewImports":"New imports","review-map.statDroppedImports":"Dropped imports","review-map.indexPartial":"indexed {parsed}/{total}","review-map.unresolved":"\u2265{count} unresolved (incl. external)","review-map.unresolvedHint":"External packages and dynamic imports are counted here and are not drawn as edges.","review-map.uncommitted":"{count} uncommitted","review-map.listMetaWorktree":"Uncommitted changes","review-map.listMetaBranch":"Against {base}","review-map.listSort":"Sorted by churn","review-map.listEmpty":"No changes in this workspace","review-map.listEmptyBranch":"No difference from the base","review-map.listEmptyToBranch":"Compare the branch","review-map.renameHint":"was {path}","review-map.markBinary":"binary","review-map.markUntracked":"untracked","review-map.markConflicted":"conflict","review-map.statusAdded":"added","review-map.statusModified":"modified","review-map.statusDeleted":"deleted","review-map.statusRenamed":"renamed","review-map.statusCopied":"copied","review-map.statusTypeChanged":"type changed","review-map.statusUntracked":"untracked","review-map.statusConflicted":"conflicted","review-map.statusUnknown":"unknown","review-map.loading":"Loading","review-map.empty":"Select a session to load its changes","review-map.emptyHint":"The review map will lay the change set out here.","review-map.detailClose":"Close the detail","review-map.detailTruncated":"Truncated","review-map.detailBinary":"Binary file, {size}","review-map.detailUnknownSize":"size unknown","review-map.detailEmpty":"This file has no diff to show","review-map.detailUntrackedDir":"Untracked directory: git folds it into one row and does not list its files","review-map.detailErrorConflicted":"This file has an unresolved conflict","review-map.detailErrorTooLarge":"This file is too large and was skipped","review-map.detailErrorUnreadable":"The read failed","review-map.detailErrorBadRequest":"This file cannot be read","review-map.detailErrorUnknown":"Something went wrong reading this file","review-map.errorNotARepo":"This directory is not a git repository","review-map.errorNoBase":"This repository has no baseline to compare against","review-map.errorNoSession":"This session has no workspace","review-map.errorTooLarge":"The change is too large to read in full","review-map.errorConflicted":"This file is in conflict","review-map.errorUnreadable":"The read failed","review-map.errorUnknown":"Something went wrong reading the changes"};var xe="data-dsh-review-map",Qe=`[data-testid="review-map"] {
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
`;function Re(e=typeof document>"u"?void 0:document){if(e===void 0)return;let a=e.querySelector(`style[${xe}]`);if(a!==null)return a;let t=e.createElement("style");return t.setAttribute(xe,""),t.textContent=Qe,e.head.append(t),t}var o=require("react");async function ie(e,a){let t=await e(a);if(!t.ok)throw new Error(`${a} answered ${String(t.status)}`);return await t.json()}function de(e,a){let t=new URLSearchParams({sessionId:e,scope:a.kind});return a.kind==="branch"&&a.baseRef!==void 0&&t.set("base",a.baseRef),a.kind==="commit"&&t.set("commit",a.hash),t}function Se(e=fetch){return{async loadSnapshot(a,t){let n=de(a,t);return await ie(e,`${G}/state?${n.toString()}`)},async loadDiff(a,t,n){let s=de(a,t);return s.set("path",n),await ie(e,`${G}/diff?${s.toString()}`)},async loadIndex(a,t){let n=de(a,t);return await ie(e,`${G}/index?${n.toString()}`)}}}function oe(e){if(e===void 0||!e.startsWith("commit:"))return;let a=e.slice(7);if(ke(a))return{kind:"commit",hash:a.toLowerCase()}}function Ee(){let e=new Map;return{forSession(a){let t=a??"",n=e.get(t);if(n!==void 0)return n;let s={};return e.set(t,s),s}}}function Ce(e){switch(e){case"added":return"A";case"modified":return"M";case"deleted":return"D";case"renamed":return"R";case"copied":return"C";case"type-changed":return"T";case"untracked":return"U";case"conflicted":return"!";default:return"?"}}function le(e){if(e.status==="conflicted")return{additions:null,deletions:null,note:"conflicted"};if(e.untracked)return{additions:null,deletions:null,note:"untracked"};if(e.binary)return{additions:null,deletions:null,note:"binary"};let a=e.additions!==null&&e.additions>0?e.additions:null,t=e.deletions!==null&&e.deletions>0?e.deletions:null;return{additions:a,deletions:t,note:null}}function $(e,a){return a===0?"0":`${e==="+"?"+":"\u2212"}${String(a)}`}function pe(e){let a=[];return e.additions!==null&&a.push(`+${String(e.additions)}`),e.deletions!==null&&a.push(`\u2212${String(e.deletions)}`),a.join(" ")}function Te(e){let a=e.lastIndexOf("/");return a<0?{dir:"",name:e}:{dir:e.slice(0,a+1),name:e.slice(a+1)}}function De(e){let a=t=>(t.additions??0)+(t.deletions??0);return[...e].sort((t,n)=>{let s=a(n)-a(t);return s!==0?s:t.path<n.path?-1:t.path>n.path?1:0})}function Me(e){let a=e.summary,t=a!==void 0&&a.files>0?a.files:e.files.length;if(a!==void 0&&a.files>0)return{files:t,additions:a.additions,deletions:a.deletions};let n=0,s=0;for(let d of e.files)n+=d.additions??0,s+=d.deletions??0;return{files:t,additions:n,deletions:s}}function Pe(e){return e.slice(0,7)}function k(e,a){return e.replace(/\{(\w+)\}/gu,(t,n)=>a[n]??t)}function ea(e){let a=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?a:`${a} ${e.heading}`}function aa(e){return e==="add"?"+":e==="del"?"\u2212":" "}function se(e,a,t,n){return{kind:"line",key:`${String(a??"x")}:${String(t??"x")}`,lineKind:e,oldLine:a,newLine:t,sign:aa(e),text:n}}function Ue(e){if(e.kind==="binary")return[];if(e.kind==="deleted")return e.lines.map((t,n)=>se("del",n+1,null,t));if(e.kind==="untracked")return e.lines.map((t,n)=>se("add",null,n+1,t));let a=[];for(let t of e.hunks){a.push({kind:"hunk",header:ea(t)});for(let n of t.lines)a.push(se(n.kind,n.oldLine,n.newLine,n.text))}return a}function Fe(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function Le(e){let a=0,t=0;for(let n of e.changed)a+=n.additions??0,t+=n.deletions??0;return{additions:a,deletions:t,files:e.changed.length,newImports:e.imports.newImports,droppedImports:e.imports.droppedImports,unresolved:e.unresolved.count,partial:e.indexed.complete?null:{parsed:e.indexed.parsed,total:e.indexed.files},note:e.indexed.note,indexedFiles:e.indexed.files}}var r=require("react/jsx-runtime"),B={kind:"worktree"};function ta(e){return e==="branch"?{kind:"branch"}:B}function me(e){return e.kind==="commit"?`commit:${e.hash}`:e.kind==="branch"?`branch:${e.baseRef??""}`:"worktree"}function Be(e,a){switch(e){case"added":return a.statusAdded;case"modified":return a.statusModified;case"deleted":return a.statusDeleted;case"renamed":return a.statusRenamed;case"copied":return a.statusCopied;case"type-changed":return a.statusTypeChanged;case"untracked":return a.statusUntracked;case"conflicted":return a.statusConflicted;default:return a.statusUnknown}}function ra(e,a){switch(e){case"not-a-repo":return a.errorNotARepo;case"no-base":return a.errorNoBase;case"no-session":return a.errorNoSession;case"too-large":return a.errorTooLarge;case"conflicted":return a.errorConflicted;case"unreadable":return a.errorUnreadable;default:return a.errorUnknown}}function na(e,a){switch(e){case"conflicted":return a.detailErrorConflicted;case"too-large":return a.detailErrorTooLarge;case"unreadable":return a.detailErrorUnreadable;case"bad-request":return a.detailErrorBadRequest;default:return a.detailErrorUnknown}}function Ie(e,a){return e==="binary"?a.markBinary:e==="untracked"?a.markUntracked:e==="conflicted"?a.markConflicted:null}function ia({file:e,strings:a,selected:t,hovered:n,onSelect:s,onOpen:d,onHover:w,onKey:E}){let m=Te(e.path),p=le(e),W=Ie(p.note,a),x=e.status==="deleted",C=e.oldPath===void 0?void 0:k(a.renameHint,{path:e.oldPath});return(0,r.jsxs)("div",{"data-testid":"review-row","data-path":e.path,"data-status":e.status,"data-deleted":x?"true":void 0,"data-selected":t?"true":"false","data-hovered":n?"true":void 0,role:"option","aria-selected":t,tabIndex:t?0:-1,title:C,"aria-label":C,onClick:()=>{s(e.path),d(e.path)},onKeyDown:g=>E(g,e.path),onPointerEnter:()=>w(e.path),onPointerLeave:()=>w(null),children:[(0,r.jsx)("span",{"data-rm":"mark","data-status":e.status,title:Be(e.status,a),children:Ce(e.status)}),(0,r.jsxs)("span",{"data-rm":"path",children:[m.dir===""?null:(0,r.jsx)("span",{"data-rm":"path-dir",children:m.dir}),(0,r.jsx)("span",{"data-rm":"path-name",className:x?"rm-struck":void 0,children:m.name})]}),(0,r.jsx)("span",{"data-rm":"churn","data-note":p.note??void 0,children:W??pe(p)})]})}function da({path:e,file:a,phase:t,strings:n,onClose:s,bodyRef:d}){let w=a===void 0?void 0:le(a),E=w===void 0?null:Ie(w.note,n);return(0,r.jsxs)("div",{"data-testid":"review-detail","data-rm":"detail",children:[(0,r.jsxs)("div",{"data-rm":"detail-header",children:[(0,r.jsx)("span",{"data-rm":"detail-path",children:e}),a===void 0?null:(0,r.jsx)("span",{"data-rm":"detail-status",children:Be(a.status,n)}),w===void 0||E!==null?null:(0,r.jsx)("span",{"data-rm":"detail-churn",children:pe(w)}),(0,r.jsx)("button",{type:"button","data-rm":"detail-close","aria-label":n.detailClose,onClick:s,children:"\xD7"})]}),(0,r.jsxs)("div",{"data-rm":"detail-body",ref:d,children:[t.kind==="dir"?(0,r.jsx)("p",{"data-rm":"detail-dir",children:n.detailUntrackedDir??"Untracked directory: git folds it into one row and does not list its files"}):null,t.kind==="loading"?(0,r.jsx)("p",{"data-rm":"detail-loading",children:n.loading}):null,t.kind==="error"?(0,r.jsx)("p",{"data-rm":"detail-error",children:na(t.code,n)}):null,t.kind==="ready"?(0,r.jsx)(oa,{diff:t.diff,strings:n}):null]})]})}function oa({diff:e,strings:a}){if(e.kind==="binary"){let n=e.bytes===null?a.detailUnknownSize:Fe(e.bytes);return(0,r.jsx)("p",{"data-rm":"detail-binary",children:k(a.detailBinary,{size:n})})}let t=Ue(e);return t.length===0?(0,r.jsx)("p",{"data-rm":"detail-empty",children:a.detailEmpty}):(0,r.jsxs)(r.Fragment,{children:[e.kind==="text"&&e.truncated?(0,r.jsx)("p",{"data-rm":"detail-truncated",children:a.detailTruncated}):null,(0,r.jsx)("div",{"data-rm":"diff",children:t.map(n=>n.kind==="hunk"?(0,r.jsx)("div",{"data-rm":"diff-hunk",children:n.header},`hunk:${n.header}`):(0,r.jsxs)("div",{"data-rm":"diff-line","data-kind":n.lineKind,children:[(0,r.jsx)("span",{"data-rm":"diff-old",children:n.oldLine??""}),(0,r.jsx)("span",{"data-rm":"diff-new",children:n.newLine??""}),(0,r.jsx)("span",{"data-rm":"diff-sign",children:n.sign}),(0,r.jsx)("span",{"data-rm":"diff-text",children:n.text})]},n.key))})]})}function He({strings:e,runtime:a=Se(),workbench:t}){let n=Ee();return function({sessionId:d,viewRequest:w,completeViewRequest:E}){let m=(0,o.useMemo)(()=>n.forSession(d),[n,d]),[p,W]=(0,o.useState)(()=>m.scope??B),x=(0,o.useRef)(p);x.current=p;let C=me(p),[g,I]=(0,o.useState)({kind:"idle"}),[ce,T]=(0,o.useState)(()=>m.selectedPath),[D,M]=(0,o.useState)(()=>m.openPath),[q,h]=(0,o.useState)(void 0),[ue,P]=(0,o.useState)({kind:"idle"}),[Ve,fe]=(0,o.useState)(null),U=(0,o.useRef)(0),R=(0,o.useRef)(0),F=(0,o.useRef)(0),Y=(0,o.useRef)(d),Z=(0,o.useRef)(null),H=(0,o.useRef)(m.openPath),we=(0,o.useRef)(void 0),O=(0,o.useCallback)((i,c)=>{U.current+=1;let u=U.current;I({kind:"loading"}),a.loadSnapshot(i,c).then(f=>{U.current===u&&I(f.ok?{kind:"ready",snapshot:f.snapshot}:{kind:"error",code:f.error.code})},()=>{U.current===u&&I({kind:"error",code:"unreadable"})})},[a]),J=(0,o.useCallback)((i,c,u)=>{R.current+=1;let f=R.current;if(M(u),u.endsWith("/")){h({kind:"dir"});return}h({kind:"loading",path:u}),a.loadDiff(i,c,u).then(b=>{R.current===f&&h(b.ok?{kind:"ready",diff:b.diff}:{kind:"error",code:b.error.code})},()=>{R.current===f&&h({kind:"error",code:"unreadable"})})},[a]),K=(0,o.useCallback)((i,c)=>{let u=a.loadIndex;if(u===void 0){P({kind:"idle"});return}F.current+=1;let f=F.current;P({kind:"loading"}),u.call(a,i,c).then(b=>{F.current===f&&P(b.ok?{kind:"ready",index:b.index}:{kind:"error",code:b.error.code})},()=>{F.current===f&&P({kind:"error",code:"unreadable"})})},[a]),N=(0,o.useCallback)(i=>{me(x.current)!==me(i)&&(U.current+=1,R.current+=1,F.current+=1,H.current=void 0,delete m.selectedPath,delete m.openPath,T(void 0),M(void 0),h(void 0),fe(null),I({kind:"loading"}),P({kind:"loading"}),x.current=i,W(i))},[m]);(0,o.useEffect)(()=>{if(d===void 0||d===""){U.current+=1,R.current+=1,F.current+=1,Y.current=d,H.current=void 0,I({kind:"idle"}),P({kind:"idle"}),T(void 0),M(void 0),h(void 0);return}if(Y.current!==d){Y.current=d,H.current=void 0,delete m.selectedPath,delete m.openPath,x.current=B,W(B),R.current+=1,M(void 0),h(void 0),T(void 0),O(d,B),K(d,B);return}O(d,p),K(d,p)},[d,C,O,K]),(0,o.useEffect)(()=>{let i=w;if(i==null||i.view!==V)return;let c=`${i.view}:${i.focus}`;if(we.current===c)return;we.current=c;let u=oe(i.focus);u!==void 0&&N(u),E?.()},[w,E,N]),(0,o.useEffect)(()=>{let i=t?.viewFocus;if(i===void 0)return;let c=()=>{let u=i.take(V);if(u===void 0)return;let f=oe(u);f!==void 0&&N(f)};return c(),i.subscribe?.(c)},[t,N]),(0,o.useEffect)(()=>{Z.current!==null&&(Z.current.scrollTop=0)},[D,q?.kind==="ready"?q.diff.path:""]);let z=(0,o.useMemo)(()=>({statNewImports:e.statNewImports??"New imports",statDroppedImports:e.statDroppedImports??"Dropped imports",indexPartial:e.indexPartial??"indexed {parsed}/{total}",unresolved:e.unresolved??"\u2265{count} unresolved (incl. external)",unresolvedHint:e.unresolvedHint??"External packages and dynamic imports are counted here and are not drawn as edges."}),[e.statNewImports,e.statDroppedImports,e.indexPartial,e.unresolved,e.unresolvedHint]),ve=ue.kind==="ready"?ue.index:void 0,$e=(0,o.useCallback)(i=>{fe(i)},[]),Q=i=>{N(ta(i))},We=()=>{d===void 0||d===""||(O(d,p),K(d,p))},qe=d!==void 0&&d!=="",v=ve===void 0?void 0:Le(ve),l=g.kind==="ready"?g.snapshot:void 0,_=l===void 0?void 0:Me(l),y=l===void 0?[]:De(l.files),ee=p.kind==="commit"?k(e.scopeCommit,{hash:p.hash.slice(0,7)}):void 0,Oe=l===void 0?void 0:ee!==void 0?ee:l.scope==="branch"&&l.baseRef!==null?k(e.listMetaBranch,{base:Pe(l.baseRef)}):e.listMetaWorktree,A=y.some(i=>i.path===ce)?ce:y[0]?.path,ye=D===void 0?void 0:y.find(i=>i.path===D),L=ye===void 0?void 0:D;(0,o.useEffect)(()=>{let i=H.current;i===void 0||l===void 0||(H.current=void 0,!(d===void 0||d===""||!y.some(c=>c.path===i))&&J(d,p,i))},[l,y,d,C,J]),(0,o.useEffect)(()=>{m.scope=p},[m,C]),(0,o.useEffect)(()=>{l!==void 0&&(A===void 0?delete m.selectedPath:m.selectedPath=A)},[m,A,l]),(0,o.useEffect)(()=>{l!==void 0&&(L===void 0?delete m.openPath:m.openPath=L)},[m,L,l]);let he=i=>{d===void 0||d===""||i!==D&&J(d,p,i)},ge=i=>{if(y.length===0)return;let c=y.findIndex(_e=>_e.path===A),u=Math.min(y.length-1,Math.max(0,(c<0?0:c)+i)),f=y[u];if(f===void 0)return;T(f.path),document.querySelector(`[data-testid="review-row"][data-path="${CSS.escape(f.path)}"]`)?.focus()},Ke=(i,c)=>{if(i.key==="Enter"||i.key===" "){i.preventDefault(),T(c),he(c);return}if(i.key==="Escape"){D!==void 0&&(i.preventDefault(),M(void 0),h(void 0));return}if(i.key==="ArrowDown"){i.preventDefault(),ge(1);return}i.key==="ArrowUp"&&(i.preventDefault(),ge(-1))};return(0,r.jsxs)("div",{"data-testid":"review-map","data-conversation-composer-overlay":"",children:[(0,r.jsxs)("div",{"data-rm":"header",children:[(0,r.jsx)("h2",{"data-rm":"title",children:e.title}),(0,r.jsx)("span",{"data-rm":"repo-name",children:l?.repo??e.repoFallback}),l===void 0?null:(0,r.jsxs)("span",{"data-rm":"head","data-head-kind":l.head.kind,children:[l.head.kind==="branch"?l.head.ref:"HEAD"," ",l.head.shortHash]}),(0,r.jsxs)("span",{"data-rm":"scope",role:"group",children:[(0,r.jsx)("button",{type:"button","data-rm":"scope-worktree","aria-pressed":p.kind==="worktree",onClick:()=>Q("worktree"),children:e.scopeWorktree}),(0,r.jsx)("button",{type:"button","data-rm":"scope-branch","aria-pressed":p.kind==="branch",onClick:()=>Q("branch"),children:e.scopeBranch}),p.kind==="commit"?(0,r.jsx)("button",{type:"button","data-rm":"scope-commit","data-hash":p.hash,title:p.hash,"aria-pressed":"true",disabled:!0,children:ee}):null]}),(0,r.jsx)("button",{type:"button","data-rm":"refresh",onClick:We,disabled:!qe,children:e.refresh})]}),g.kind==="idle"?(0,r.jsxs)("div",{"data-rm":"empty",children:[(0,r.jsx)("p",{"data-rm":"empty-title",children:e.empty}),(0,r.jsx)("p",{"data-rm":"empty-hint",children:e.emptyHint})]}):null,g.kind==="loading"?(0,r.jsx)("p",{"data-rm":"loading",children:e.loading}):null,g.kind==="error"?(0,r.jsx)("p",{"data-rm":"error",children:ra(g.code,e)}):null,l!==void 0&&_!==void 0?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{"data-rm":"stats",children:[(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"lines",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:e.statLines}),(0,r.jsxs)("span",{"data-rm":"stat-value",children:[(0,r.jsx)("span",{"data-rm":"stat-add",children:$("+",v?.additions??_.additions)})," ",(0,r.jsx)("span",{"data-rm":"stat-del",children:$("-",v?.deletions??_.deletions)})]})]}),(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"files",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:e.statFiles}),(0,r.jsx)("span",{"data-rm":"stat-value",children:v?.files??_.files}),p.kind==="worktree"?(0,r.jsx)("span",{"data-rm":"uncommitted",children:k(e.uncommitted,{count:String(l.uncommitted)})}):null]}),v===void 0?null:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"new-imports",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:z.statNewImports}),(0,r.jsx)("span",{"data-rm":"stat-value","data-rm-value":"new-imports",children:$("+",v.newImports)})]}),(0,r.jsxs)("div",{"data-rm":"stat","data-stat":"dropped-imports",children:[(0,r.jsx)("span",{"data-rm":"stat-label",children:z.statDroppedImports}),(0,r.jsx)("span",{"data-rm":"stat-value","data-rm-value":"dropped-imports",children:$("-",v.droppedImports)}),v.unresolved>0?(0,r.jsx)("span",{"data-rm":"unresolved","data-count":v.unresolved,title:z.unresolvedHint,children:k(z.unresolved,{count:String(v.unresolved)})}):null,v.partial===null?null:(0,r.jsx)("span",{"data-rm":"index-partial","data-parsed":v.partial.parsed,"data-total":v.partial.total,title:v.note??void 0,children:k(z.indexPartial,{parsed:String(v.partial.parsed),total:String(v.partial.total)})})]})]})]}),(0,r.jsxs)("div",{"data-rm":"split","data-open":L===void 0?"false":"true",children:[(0,r.jsxs)("div",{"data-rm":"list",role:"listbox","aria-label":e.title,children:[(0,r.jsxs)("div",{"data-rm":"list-meta",children:[(0,r.jsx)("span",{"data-rm":"list-scope",children:Oe}),(0,r.jsx)("span",{"data-rm":"list-sort",children:e.listSort})]}),y.length===0?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("p",{"data-rm":"list-empty",children:p.kind==="commit"?e.listEmptyCommit??"This commit has no changes":l.scope==="branch"?e.listEmptyBranch??"No difference from the base":e.listEmpty}),l.scope==="worktree"?(0,r.jsx)("button",{type:"button","data-testid":"review-empty-to-branch","data-rm":"list-empty-action",onClick:()=>Q("branch"),children:e.listEmptyToBranch??"Compare the branch"}):null]}):y.map(i=>(0,r.jsx)(ia,{file:i,strings:e,selected:i.path===A,hovered:i.path===Ve,onSelect:T,onOpen:he,onHover:$e,onKey:Ke},i.path))]}),L===void 0||q===void 0?null:(0,r.jsx)(da,{path:L,file:ye,phase:q,strings:e,bodyRef:Z,onClose:()=>{M(void 0),h(void 0)}})]})]}):null]})}}var Ne=["slots","locale","workbench"],X,S;function la(e){let a=e.locale.getSnapshot?.();return typeof a?.active=="string"?a.active:"zh"}function ze(e){Re();let a=e.workbench??void 0,t=e.locale.bind(j);X?.();let n=e.locale.register(j,{zh:re,en:ne});X=n;let s=He({strings:{title:t("review-map.tabTitle"),repoFallback:t("review-map.repoFallback"),scopeWorktree:t("review-map.scopeWorktree"),scopeBranch:t("review-map.scopeBranch"),scopeCommit:t("review-map.scopeCommit"),listEmptyCommit:t("review-map.listEmptyCommit"),refresh:t("review-map.refresh"),statLines:t("review-map.statLines"),statFiles:t("review-map.statFiles"),statNewImports:t("review-map.statNewImports"),statDroppedImports:t("review-map.statDroppedImports"),indexPartial:t("review-map.indexPartial"),unresolved:t("review-map.unresolved"),unresolvedHint:t("review-map.unresolvedHint"),uncommitted:t("review-map.uncommitted"),listMetaWorktree:t("review-map.listMetaWorktree"),listMetaBranch:t("review-map.listMetaBranch"),listSort:t("review-map.listSort"),listEmpty:t("review-map.listEmpty"),listEmptyBranch:t("review-map.listEmptyBranch"),listEmptyToBranch:t("review-map.listEmptyToBranch"),markBinary:t("review-map.markBinary"),markUntracked:t("review-map.markUntracked"),markConflicted:t("review-map.markConflicted"),renameHint:t("review-map.renameHint"),statusAdded:t("review-map.statusAdded"),statusModified:t("review-map.statusModified"),statusDeleted:t("review-map.statusDeleted"),statusRenamed:t("review-map.statusRenamed"),statusCopied:t("review-map.statusCopied"),statusTypeChanged:t("review-map.statusTypeChanged"),statusUntracked:t("review-map.statusUntracked"),statusConflicted:t("review-map.statusConflicted"),statusUnknown:t("review-map.statusUnknown"),errorNotARepo:t("review-map.errorNotARepo"),errorNoBase:t("review-map.errorNoBase"),errorNoSession:t("review-map.errorNoSession"),errorTooLarge:t("review-map.errorTooLarge"),errorConflicted:t("review-map.errorConflicted"),errorUnreadable:t("review-map.errorUnreadable"),errorUnknown:t("review-map.errorUnknown"),loading:t("review-map.loading"),empty:t("review-map.empty"),emptyHint:t("review-map.emptyHint"),detailClose:t("review-map.detailClose"),detailTruncated:t("review-map.detailTruncated"),detailBinary:t("review-map.detailBinary"),detailUnknownSize:t("review-map.detailUnknownSize"),detailEmpty:t("review-map.detailEmpty"),detailUntrackedDir:t("review-map.detailUntrackedDir"),detailErrorConflicted:t("review-map.detailErrorConflicted"),detailErrorTooLarge:t("review-map.detailErrorTooLarge"),detailErrorUnreadable:t("review-map.detailErrorUnreadable"),detailErrorBadRequest:t("review-map.detailErrorBadRequest"),detailErrorUnknown:t("review-map.detailErrorUnknown")},...a===void 0?{}:{workbench:a}}),d;return e.slots.inject(te,()=>{S?.();let w=e.slots.register({name:te,id:V,order:140,label:()=>la(e).startsWith("zh")?re["review-map.tabTitle"]:ne["review-map.tabTitle"],locale:j},s);return S=w,d=w,()=>{w(),S===w&&(S=void 0)}}),()=>{d!==void 0&&S===d&&(S(),S=void 0),d=void 0,X===n&&(n(),X=void 0)}}var Ae={name:be,inject:Ne,apply:ze},pa=Ae;

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
