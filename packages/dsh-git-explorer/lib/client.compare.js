window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  chunk: "client.compare.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var X=Object.defineProperty;var Je=Object.getOwnPropertyDescriptor;var Qe=Object.getOwnPropertyNames;var Xe=Object.prototype.hasOwnProperty;var Ze=(e,t)=>{for(var i in t)X(e,i,{get:t[i],enumerable:!0})},ea=(e,t,i,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let d of Qe(t))!Xe.call(e,d)&&d!==i&&X(e,d,{get:()=>t[d],enumerable:!(o=Je(t,d))||o.enumerable});return e};var aa=e=>ea(X({},"__esModule",{value:!0}),e);var la={};Ze(la,{createCompareSurface:()=>Be,ensureStyles:()=>_});module.exports=aa(la);var m=require("react");var Re="data-dsh-compare",ta=`[data-testid="compare-surface"] {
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

  /* The two state colours the diff needs, mixed with the surface rather than
     used at full strength: a solid green block behind every added line is
     unreadable in a dark theme. */
  --rm-add: var(--dsw-alias-state-success-primary, #1a7f37);
  --rm-del: var(--dsw-alias-state-error-primary, #cf222e);
  --rm-add-bg: color-mix(in srgb, var(--rm-add) 14%, transparent);
  --rm-del-bg: color-mix(in srgb, var(--rm-del) 14%, transparent);
  --rm-mono: var(--dsh-font-mono, ui-monospace, SFMono-Regular, monospace);
  --rm-code: var(--dsh-code-font-size, 11px);
}

/* Header: identity, the range, the two pickers and the two actions. */
[data-testid="compare-surface"] [data-rm="header"] {
  flex: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
}

[data-testid="compare-surface"] [data-rm="title"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 17 / 14);
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="compare-surface"] [data-rm="repo-name"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="compare-surface"] [data-rm="range"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
  padding: 1px 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  white-space: nowrap;
}

[data-testid="compare-surface"] [data-rm="base-field"],
[data-testid="compare-surface"] [data-rm="head-field"] {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}

[data-testid="compare-surface"] [data-rm="head-field"] {
  margin-left: 0;
}

[data-testid="compare-surface"] [data-rm="base-label"],
[data-testid="compare-surface"] [data-rm="head-label"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="compare-surface"] select {
  font: inherit;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  padding: 2px 4px;
  max-width: 16em;
}

[data-testid="compare-surface"] [data-rm="swap"],
[data-testid="compare-surface"] [data-rm="refresh"] {
  font: inherit;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-secondary, #6b655c);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  padding: 2px 8px;
  cursor: pointer;
}

[data-testid="compare-surface"] [data-rm="swap"]:disabled,
[data-testid="compare-surface"] [data-rm="refresh"]:disabled {
  opacity: 0.5;
  cursor: default;
}

/* Summary: the two counts, the file totals and the line totals. */
[data-testid="compare-surface"] [data-rm="summary"] {
  flex: none;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px 0;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
}

[data-testid="compare-surface"] [data-rm="stat-add"] {
  color: var(--rm-add);
}

[data-testid="compare-surface"] [data-rm="stat-del"] {
  color: var(--rm-del);
}

[data-testid="compare-surface"] [data-rm="commits-truncated"] {
  color: var(--dsw-alias-state-warning-primary, #bf8700);
}

[data-testid="compare-surface"] [data-rm="no-difference"] {
  flex: none;
  margin: 24px 0;
  text-align: center;
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

/* Split region: the list, and the detail beside it. */
[data-testid="compare-surface"] [data-rm="split"] {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  /* Closed: one column, the list takes everything. Open: the list keeps a
     readable minimum and the detail takes the larger share. Grid rather than
     flex because the two columns must not fight over a percentage. */
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
}

[data-testid="compare-surface"] [data-rm="split"][data-open="true"] {
  grid-template-columns: minmax(280px, 1fr) minmax(0, 1.4fr);
  gap: 14px;
}

/* A collapsed list leaves the proportional split behind: the rail sizes itself
   and the reading pane takes the rest. */
[data-testid="compare-surface"] [data-rm="split"][data-collapsed="true"] {
  grid-template-columns: auto minmax(0, 1fr);
  gap: 8px;
}

/* The strip the list leaves behind when it is collapsed. It exists to keep the
   expand button at the edge the collapse button sat on, and nothing else. */
[data-testid="compare-surface"] [data-rm="sidebar-rail"] {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 3px;
}

[data-testid="compare-surface"] [data-rm="sidebar-toggle"] {
  font: inherit;
  line-height: 1;
  min-width: 22px;
  min-height: 22px;
  padding: 2px 4px;
  color: var(--dsw-alias-label-secondary, #6b655c);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 4px;
  cursor: pointer;
}

[data-testid="compare-surface"] [data-rm="sidebar-toggle"]:hover {
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
}

/* The collapse affordance parks at the tab row's right end: one gesture from
   the pane it acts on, above the rows rather than among them. */
[data-testid="compare-surface"] [data-rm="tabs"] [data-rm="sidebar-toggle"] {
  margin-left: auto;
}

/* A narrow panel stacks instead of scrolling sideways: a two-column split at this
   width would leave the diff narrower than its line numbers. */
@media (max-width: 720px) {
  [data-testid="compare-surface"] [data-rm="split"][data-open="true"] {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(120px, 0.8fr) minmax(0, 1.2fr);
  }

  /* The collapsed rail follows the stack: a thin band above the reading pane
     rather than a sliver beside it. */
  [data-testid="compare-surface"] [data-rm="split"][data-collapsed="true"] {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }

  [data-testid="compare-surface"] [data-rm="sidebar-rail"] {
    flex-direction: row;
    padding: 2px 0;
  }
}

[data-testid="compare-surface"] [data-rm="list"] {
  min-height: 0;
  overflow-y: auto;
  /* No horizontal scroll: a long path is ellipsized, not panned. A list that
     scrolls sideways hides the churn column, which is the column the sort is
     about. */
  overflow-x: hidden;
}

[data-testid="compare-surface"] [data-rm="tabs"] {
  display: flex;
  gap: 2px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  position: sticky;
  top: 0;
  background: var(--dsw-alias-bg-layer-1, #ffffff);
  z-index: 1;
}

[data-testid="compare-surface"] [data-rm="tabs"] button {
  font: inherit;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-secondary, #6b655c);
  background: transparent;
  border: 1px solid transparent;
  border-radius: 4px;
  padding: 2px 8px;
  cursor: pointer;
}

[data-testid="compare-surface"] [data-rm="tabs"] button[aria-selected="true"] {
  color: var(--dsw-alias-label-primary, #14110d);
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
  border-color: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.16));
}

/* Rows: one per commit or file, churn on the right. */
[data-testid="compare-surface"] [data-testid="commit-row"],
[data-testid="compare-surface"] [data-testid="file-row"] {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 3px 4px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
  cursor: pointer;
}

[data-testid="compare-surface"] [data-testid="commit-row"]:hover,
[data-testid="compare-surface"] [data-testid="file-row"]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.03));
}

[data-testid="compare-surface"] [data-testid="commit-row"][data-selected="true"],
[data-testid="compare-surface"] [data-testid="file-row"][data-selected="true"] {
  background: var(--dsw-alias-bg-layer-3, rgba(0, 0, 0, 0.06));
}

[data-testid="compare-surface"] [data-rm="commit-short"] {
  flex: none;
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="compare-surface"] [data-rm="commit-subject"] {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="compare-surface"] [data-rm="commit-meta"] {
  flex: none;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  white-space: nowrap;
}

[data-testid="compare-surface"] [data-rm="mark"] {
  flex: none;
  width: 1.2em;
  text-align: center;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="compare-surface"] [data-rm="mark"][data-status="added"] {
  color: var(--rm-add);
}

[data-testid="compare-surface"] [data-rm="mark"][data-status="deleted"] {
  color: var(--rm-del);
}

[data-testid="compare-surface"] [data-rm="path"] {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

[data-testid="compare-surface"] [data-rm="path-dir"] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="compare-surface"] [data-rm="path-name"] {
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="compare-surface"] [data-rm="path-name"].rm-struck {
  text-decoration: line-through;
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="compare-surface"] [data-rm="churn"] {
  flex: none;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, #6b655c);
  white-space: nowrap;
}

[data-testid="compare-surface"] [data-rm="churn"][data-note] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
  font-style: italic;
}

/* Detail: a header line, then a scrolling body. */
[data-testid="compare-surface"] [data-rm="detail"] {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  overflow: hidden;
}

[data-testid="compare-surface"] [data-rm="detail-body"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 6px 8px;
}

[data-testid="compare-surface"] [data-rm="detail-empty"],
[data-testid="compare-surface"] [data-rm="detail-loading"],
[data-testid="compare-surface"] [data-rm="detail-error"],
[data-testid="compare-surface"] [data-rm="detail-binary"],
[data-testid="compare-surface"] [data-rm="detail-truncated"] {
  margin: 8px 2px;
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="compare-surface"] [data-rm="detail-error"] {
  color: var(--dsw-alias-state-error-primary, #cf222e);
}

[data-testid="compare-surface"] [data-rm="detail-truncated"] {
  color: var(--dsw-alias-state-warning-primary, #bf8700);
}

[data-testid="compare-surface"] [data-rm="detail-file-name"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #14110d);
  overflow-wrap: anywhere;
  padding-bottom: 4px;
}

/* Commit detail: a compact header, its changed-file list and the picked diff. */
[data-testid="compare-surface"] [data-rm="commit-files"] {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

[data-testid="compare-surface"] [data-rm="commit-files-head"] {
  margin: 0 0 2px;
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="compare-surface"] [data-rm="commit-files-list"] {
  display: flex;
  flex-direction: column;
  max-height: min(34vh, 320px);
  overflow: auto;
}

[data-testid="compare-surface"] [data-testid="commit-file-row"] {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 3px 4px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: inherit;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
  text-align: left;
  cursor: pointer;
}

[data-testid="compare-surface"] [data-testid="commit-file-row"]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.03));
}

[data-testid="compare-surface"] [data-testid="commit-file-row"][data-selected="true"] {
  background: var(--dsw-alias-bg-layer-3, rgba(0, 0, 0, 0.06));
}

[data-testid="compare-surface"] [data-testid="commit-file-row"]:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #14110d);
  outline-offset: -2px;
}

[data-testid="compare-surface"] [data-rm="commit-diff"] {
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

/* Commit metadata: a label column and a value column. */
[data-testid="compare-surface"] [data-rm="commit-detail-row"] {
  display: grid;
  grid-template-columns: 5em minmax(0, 1fr);
  gap: 8px;
  padding: 2px 0;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
}

[data-testid="compare-surface"] [data-rm="commit-detail-label"] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="compare-surface"] [data-rm="commit-detail-value"] {
  color: var(--dsw-alias-label-primary, #14110d);
  overflow-wrap: anywhere;
}

/* Diff rows: two number gutters, a sign, then the text. */
[data-testid="compare-surface"] [data-rm="diff"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  overflow-x: hidden;
}

[data-testid="compare-surface"] [data-rm="diff-hunk"] {
  padding: 2px 4px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  background: var(--dsw-alias-bg-layer-3, rgba(0, 0, 0, 0.05));
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

[data-testid="compare-surface"] [data-rm="diff-line"] {
  display: grid;
  grid-template-columns: 3.2em 3.2em 1.2em minmax(0, 1fr);
  align-items: baseline;
  /* Compact: a diff is read by scanning, and 20px is the tightest line that
     still separates two rows of a mono face at this size. */
  line-height: 20px;
  min-height: 20px;
}

[data-testid="compare-surface"] [data-rm="diff-old"],
[data-testid="compare-surface"] [data-rm="diff-new"] {
  text-align: right;
  padding-right: 6px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  font-variant-numeric: tabular-nums;
  user-select: none;
}

[data-testid="compare-surface"] [data-rm="diff-sign"] {
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
  user-select: none;
}

[data-testid="compare-surface"] [data-rm="diff-text"] {
  padding-right: 4px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="compare-surface"] [data-rm="diff-line"][data-kind="add"] {
  background: var(--rm-add-bg);
}

[data-testid="compare-surface"] [data-rm="diff-line"][data-kind="add"] [data-rm="diff-sign"] {
  color: var(--rm-add);
}

[data-testid="compare-surface"] [data-rm="diff-line"][data-kind="del"] {
  background: var(--rm-del-bg);
}

[data-testid="compare-surface"] [data-rm="diff-line"][data-kind="del"] [data-rm="diff-sign"] {
  color: var(--rm-del);
}

/* States. */
[data-testid="compare-surface"] [data-rm="loading"],
[data-testid="compare-surface"] [data-rm="error"] {
  margin: 24px 0;
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="compare-surface"] [data-rm="error"] {
  color: var(--dsw-alias-state-error-primary, #cf222e);
}

[data-testid="compare-surface"] [data-rm="empty"] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  max-width: 34em;
  margin: auto;
  padding: 24px;
  text-align: center;
}

[data-testid="compare-surface"] [data-rm="empty-title"] {
  margin: 0;
  font-size: var(--dsh-content-font-size, 14px);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="compare-surface"] [data-rm="empty-hint"] {
  margin: 0;
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}
/* The summary is a row of readouts, not a paragraph: each one is a single
   short phrase and stays on one line when the view narrows. */
[data-testid="compare-surface"] [data-rm="summary"] > span,
[data-testid="compare-surface"] [data-rm="base-label"] {
  white-space: nowrap;
}

`;function _(e=typeof document>"u"?void 0:document){if(e===void 0)return;let t=e.querySelector(`style[${Re}]`);if(t!==null)return t;let i=e.createElement("style");return i.setAttribute(Re,""),i.textContent=ta,e.head.append(i),i}function Fe(e,t){return`dsh-${e}.sidebar-collapsed.${t}`}function De(e,t,i){if(e==null)return!1;try{return e.getItem(Fe(t,i))==="1"}catch{return!1}}function Z(e,t,i,o){if(e==null)return;let d=Fe(t,i);try{o?e.setItem(d,"1"):e.removeItem(d)}catch{}}var Ee={branch:0,remote:1,tag:2};function Te(e,t={}){let i=e.refs.map(d=>({name:d.name,kind:d.kind,isDefault:d.isDefault})),o=new Set(i.map(d=>d.name));for(let d of t.current??[])d===""||o.has(d)||(o.add(d),i.push({name:d,kind:"branch",isDefault:!1}));return i.sort((d,n)=>{let k=Ee[d.kind]-Ee[n.kind];return k!==0?k:d.name<n.name?-1:d.name>n.name?1:0})}function ee(e){let t=e.refs.find(d=>d.kind==="branch")?.name,i=e.defaultBase??t??"HEAD",o=e.head.kind==="branch"?e.head.ref:"HEAD";return i===o?{base:i,head:"HEAD"}:{base:i,head:o}}function Le(e){return[...e]}function ae(e){switch(e){case"added":return"A";case"modified":return"M";case"deleted":return"D";case"renamed":return"R";case"copied":return"C";case"type-changed":return"T";default:return"?"}}function te(e){if(e.binary)return{additions:null,deletions:null,note:"binary"};if(e.status==="unknown")return{additions:null,deletions:null,note:"unknown"};let t=e.additions!==null&&e.additions>0?e.additions:null,i=e.deletions!==null&&e.deletions>0?e.deletions:null;return{additions:t,deletions:i,note:null}}function re(e){let t=[];return e.additions!==null&&t.push(`+${String(e.additions)}`),e.deletions!==null&&t.push(`\u2212${String(e.deletions)}`),t.join(" ")}function ne(e){let t=e.lastIndexOf("/");return t<0?{dir:"",name:e}:{dir:e.slice(0,t+1),name:e.slice(t+1)}}function de(e){let t=i=>(i.additions??0)+(i.deletions??0);return[...e].sort((i,o)=>{let d=t(o)-t(i);return d!==0?d:i.path<o.path?-1:i.path>o.path?1:0})}function Ie(e,t){return`${e}...${t}`}function ze(e){return{ahead:e.reading.ahead,behind:e.reading.behind,files:e.files.summary.files,additions:e.files.summary.additions,deletions:e.files.summary.deletions,commits:e.commits.commits.length,truncatedCommitList:e.commits.truncated}}function ra(e){let t=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?t:`${t} ${e.heading}`}function na(e){return e==="add"?"+":e==="del"?"\u2212":" "}function Pe(e,t,i,o){return{kind:"line",key:`${String(t??"x")}:${String(i??"x")}`,lineKind:e,oldLine:t,newLine:i,sign:na(e),text:o}}function $e(e){if(e.kind==="binary")return[];if(e.kind==="deleted")return e.lines.map((i,o)=>Pe("del",o+1,null,i));let t=[];for(let i of e.hunks){t.push({kind:"hunk",header:ra(i)});for(let o of i.lines)t.push(Pe(o.kind,o.oldLine,o.newLine,o.text))}return t}function Me(e){return e.path}function Ke(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function M(e,t){return e.replace(/\{(\w+)\}/gu,(i,o)=>t[o]??i)}var a=require("react/jsx-runtime"),ie="git-explorer:compare";function oe(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Oe(e,t){switch(e){case"added":return t.statusAdded;case"modified":return t.statusModified;case"deleted":return t.statusDeleted;case"renamed":return t.statusRenamed;case"copied":return t.statusCopied;case"type-changed":return t.statusTypeChanged;default:return t.statusUnknown}}function se(e,t){switch(e){case"not-a-repo":return t.errorNotARepo;case"invalid-ref":return t.errorInvalidRef;case"no-merge-base":return t.errorNoMergeBase;case"no-session":return t.errorNoSession;case"too-large":return t.errorTooLarge;case"unreadable":return t.errorUnreadable;case"bad-request":return t.errorBadRequest;default:return t.errorUnknown}}function Ae(e,t){return e==="binary"?t.markBinary:e==="unknown"?t.markUnknown:null}function da({commit:e,selected:t,onSelect:i,onKey:o}){return(0,a.jsxs)("div",{"data-testid":"commit-row","data-hash":e.hash,"data-selected":t?"true":"false",role:"option","aria-selected":t,tabIndex:t?0:-1,onClick:()=>i(e.hash),onKeyDown:d=>o(d,e.hash),children:[(0,a.jsx)("span",{"data-rm":"commit-short",children:e.short}),(0,a.jsx)("span",{"data-rm":"commit-subject",children:e.subject}),(0,a.jsxs)("span",{"data-rm":"commit-meta",children:[e.author," \xB7 ",e.date]})]})}function ia({file:e,strings:t,selected:i,onSelect:o,onKey:d,onOpenInFiles:n}){let k=ne(e.path),E=te(e),K=Ae(E.note,t),l=e.status==="deleted",b=e.oldPath===void 0?void 0:`${e.oldPath} \u2192 ${e.path}`;return(0,a.jsxs)("div",{"data-testid":"file-row","data-path":e.path,"data-status":e.status,"data-deleted":l?"true":void 0,"data-selected":i?"true":"false",role:"option","aria-selected":i,tabIndex:i?0:-1,title:b,"aria-label":b,onClick:()=>o(e.path),onKeyDown:w=>d(w,e.path),children:[(0,a.jsx)("span",{"data-rm":"mark","data-status":e.status,title:Oe(e.status,t),children:ae(e.status)}),(0,a.jsxs)("span",{"data-rm":"path",children:[k.dir===""?null:(0,a.jsx)("span",{"data-rm":"path-dir",children:k.dir}),(0,a.jsx)("span",{"data-rm":"path-name",className:l?"rm-struck":void 0,children:k.name})]}),(0,a.jsx)("span",{"data-rm":"churn","data-note":E.note??void 0,children:K??re(E)}),n===void 0?null:(0,a.jsx)("button",{type:"button","data-rm":"open-in-files","aria-label":t.openInFiles,title:t.openInFiles,onClick:w=>{w.stopPropagation(),n(e.path)},children:"\u2197"})]})}function oa({phase:e,strings:t,bodyRef:i,onOpenInFiles:o,onOpenInGit:d,onSelectCommitFile:n}){return(0,a.jsx)("div",{"data-rm":"detail",children:(0,a.jsxs)("div",{"data-rm":"detail-body",ref:i,children:[e.kind==="none"?(0,a.jsx)("p",{"data-rm":"detail-empty",children:t.detailEmpty}):null,e.kind==="loading"?(0,a.jsx)("p",{"data-rm":"detail-loading",children:t.loading}):null,e.kind==="error"?(0,a.jsx)("p",{"data-rm":"detail-error",children:se(e.code,t)}):null,e.kind==="commit"?(0,a.jsx)(sa,{commit:e.commit,files:e.files,filesReady:e.filesReady,diff:e.diff,strings:t,onSelectFile:n,...e.selectedPath===void 0?{}:{selectedPath:e.selectedPath},...d===void 0?{}:{onOpenInGit:d},...o===void 0?{}:{onOpenInFiles:o}}):null,e.kind==="file"?(0,a.jsx)(He,{diff:e.diff,strings:t,onOpenInFiles:o}):null]})})}function sa({commit:e,files:t,filesReady:i,selectedPath:o,diff:d,strings:n,onSelectFile:k,onOpenInGit:E,onOpenInFiles:K}){return(0,a.jsxs)("div",{"data-testid":"commit-detail",children:[E===void 0?null:(0,a.jsx)("div",{"data-rm":"commit-detail-actions",children:(0,a.jsx)("button",{type:"button","data-rm":"open-in-git",onClick:()=>E(e.hash),children:n.openInGit})}),(0,a.jsxs)("div",{"data-rm":"commit-detail-row",children:[(0,a.jsx)("span",{"data-rm":"commit-detail-label",children:n.commitHash}),(0,a.jsx)("span",{"data-rm":"commit-detail-value",children:e.hash})]}),(0,a.jsxs)("div",{"data-rm":"commit-detail-row",children:[(0,a.jsx)("span",{"data-rm":"commit-detail-label",children:n.commitSubject}),(0,a.jsx)("span",{"data-rm":"commit-detail-value",children:e.subject})]}),(0,a.jsxs)("div",{"data-rm":"commit-detail-row",children:[(0,a.jsx)("span",{"data-rm":"commit-detail-label",children:n.commitAuthor}),(0,a.jsx)("span",{"data-rm":"commit-detail-value",children:e.author})]}),(0,a.jsxs)("div",{"data-rm":"commit-detail-row",children:[(0,a.jsx)("span",{"data-rm":"commit-detail-label",children:n.commitDate}),(0,a.jsx)("span",{"data-rm":"commit-detail-value",children:e.date})]}),e.refs===void 0?null:(0,a.jsxs)("div",{"data-rm":"commit-detail-row",children:[(0,a.jsx)("span",{"data-rm":"commit-detail-label",children:n.commitRefs}),(0,a.jsx)("span",{"data-rm":"commit-detail-value",children:e.refs})]}),i?(0,a.jsxs)("div",{"data-rm":"commit-files",children:[(0,a.jsx)("div",{"data-rm":"commit-files-head",children:M(n.commitFiles,{count:String(t.length)})}),t.length===0?null:(0,a.jsx)("div",{"data-rm":"commit-files-list",role:"listbox","aria-label":M(n.commitFiles,{count:String(t.length)}),children:t.map(l=>{let b=ne(l.path),w=te(l),g=Ae(w.note,n),R=l.path===o;return(0,a.jsxs)("button",{type:"button","data-testid":"commit-file-row","data-path":l.path,"data-status":l.status,"data-selected":R?"true":"false",role:"option","aria-selected":R,onClick:()=>k(l.path),children:[(0,a.jsx)("span",{"data-rm":"mark","data-status":l.status,title:Oe(l.status,n),children:ae(l.status)}),(0,a.jsxs)("span",{"data-rm":"path",children:[b.dir===""?null:(0,a.jsx)("span",{"data-rm":"path-dir",children:b.dir}),(0,a.jsx)("span",{"data-rm":"path-name",children:b.name})]}),(0,a.jsx)("span",{"data-rm":"churn","data-note":w.note??void 0,children:g??re(w)})]},l.path)})})]}):(0,a.jsx)("p",{"data-rm":"detail-loading",children:n.loading}),d.kind==="idle"?null:(0,a.jsxs)("div",{"data-rm":"commit-diff",children:[d.kind==="loading"?(0,a.jsx)("p",{"data-rm":"detail-loading",children:n.loading}):null,d.kind==="root"?(0,a.jsx)("p",{"data-rm":"detail-empty",children:n.commitRoot}):null,d.kind==="empty"?(0,a.jsx)("p",{"data-rm":"detail-empty",children:n.commitEmpty}):null,d.kind==="error"?(0,a.jsx)("p",{"data-rm":"detail-error",children:se(d.code,n)}):null,d.kind==="ready"?(0,a.jsx)(He,{diff:d.diff,strings:n,...K===void 0?{}:{onOpenInFiles:K}}):null]})]})}function He({diff:e,strings:t,onOpenInFiles:i}){let o=Me(e);if(e.kind==="binary"){let n=e.bytes===null?t.detailUnknownSize:Ke(e.bytes);return(0,a.jsxs)("div",{"data-rm":"detail-file",children:[(0,a.jsx)("div",{"data-rm":"detail-file-name",children:o}),i===void 0?null:(0,a.jsx)("button",{type:"button","data-rm":"open-in-files",onClick:()=>i(o),children:t.openInFiles}),(0,a.jsx)("p",{"data-rm":"detail-binary",children:M(t.detailBinary,{size:n})})]})}let d=$e(e);return(0,a.jsxs)("div",{"data-rm":"detail-file",children:[(0,a.jsx)("div",{"data-rm":"detail-file-name",children:o}),i===void 0?null:(0,a.jsx)("button",{type:"button","data-rm":"open-in-files",onClick:()=>i(o),children:t.openInFiles}),e.kind==="text"&&e.truncated?(0,a.jsx)("p",{"data-rm":"detail-truncated",children:t.detailTruncated}):null,(0,a.jsx)("div",{"data-rm":"diff",children:d.map(n=>n.kind==="hunk"?(0,a.jsx)("div",{"data-rm":"diff-hunk",children:n.header},`hunk:${n.header}`):(0,a.jsxs)("div",{"data-rm":"diff-line","data-kind":n.lineKind,children:[(0,a.jsx)("span",{"data-rm":"diff-old",children:n.oldLine??""}),(0,a.jsx)("span",{"data-rm":"diff-new",children:n.newLine??""}),(0,a.jsx)("span",{"data-rm":"diff-sign",children:n.sign}),(0,a.jsx)("span",{"data-rm":"diff-text",children:n.text})]},n.key))})]})}function Be(e={}){return(e.installStyles??_)(),function(i){let{runtime:o,strings:d,memory:n,onOpenInFiles:k,onOpenInGit:E,onExit:K}=i,l=i.sessionId===""?void 0:i.sessionId,[b,w]=(0,m.useState)({kind:"idle"}),[g,R]=(0,m.useState)(()=>n.base),[x,O]=(0,m.useState)(()=>n.head),[C,le]=(0,m.useState)(()=>n.tab??"commits"),[me,A]=(0,m.useState)(()=>n.selectedCommit),[ce,H]=(0,m.useState)(()=>n.selectedFile),[v,f]=(0,m.useState)({kind:"none"}),[Ue,q]=(0,m.useState)(0),I=(0,m.useRef)(0),h=(0,m.useRef)(0),W=(0,m.useRef)(l),Y=(0,m.useRef)(null),B=(0,m.useRef)(n.base!==void 0&&n.head!==void 0),P=(0,m.useRef)(n.tab===void 0?void 0:{tab:n.tab,commit:n.selectedCommit,file:n.selectedFile}),J=(0,m.useCallback)((r,s)=>{I.current+=1;let u=I.current;w({kind:"loading"}),(async()=>{try{let p=await o.loadRefs(r);if(I.current!==u)return;if(!p.ok){w({kind:"error",code:p.error.code});return}let c=s??ee(p.listing),D=B.current&&s!==void 0;R(c.base),O(c.head);let y=await o.loadCompare(r,c.base,c.head);if(I.current!==u||!y.ok&&y.error.code==="invalid-ref"&&D&&(B.current=!1,P.current=void 0,delete n.selectedCommit,delete n.selectedFile,c=ee(p.listing),R(c.base),O(c.head),y=await o.loadCompare(r,c.base,c.head),I.current!==u))return;B.current=!1,n.base=c.base,n.head=c.head,w(y.ok?{kind:"ready",listing:p.listing,compare:y.compare}:{kind:"error",code:y.error.code})}catch{if(I.current!==u)return;w({kind:"error",code:"unreadable"})}})()},[n,o]),Ve=(0,m.useCallback)((r,s,u)=>{h.current+=1;let p=h.current;f({kind:"loading",path:u}),o.loadDiff(r,s.base,s.head,u).then(c=>{h.current===p&&f(c.ok?{kind:"file",diff:c.diff}:{kind:"error",code:c.error.code})},()=>{h.current===p&&f({kind:"error",code:"unreadable"})})},[o]),Ne=(0,m.useCallback)((r,s)=>{h.current+=1;let u=h.current;f({kind:"commit",commit:s,files:[],filesReady:!1,diff:{kind:"idle"}});let p=`${s.hash}^`;o.loadCompare(r,p,s.hash).then(c=>{if(h.current!==u)return;if(!c.ok){let N=c.error.code==="invalid-ref";f({kind:"commit",commit:s,files:[],filesReady:!0,diff:N?{kind:"root"}:{kind:"error",code:c.error.code}});return}let D=de(c.compare.files.files),y=D[0];if(y===void 0){f({kind:"commit",commit:s,files:D,filesReady:!0,diff:{kind:"empty"}});return}f({kind:"commit",commit:s,files:D,filesReady:!0,selectedPath:y.path,diff:{kind:"loading",path:y.path}}),o.loadDiff(r,p,s.hash,y.path).then(N=>{h.current===u&&f({kind:"commit",commit:s,files:D,filesReady:!0,selectedPath:y.path,diff:N.ok?{kind:"ready",diff:N.diff}:{kind:"error",code:N.error.code}})},()=>{h.current===u&&f({kind:"commit",commit:s,files:D,filesReady:!0,selectedPath:y.path,diff:{kind:"error",code:"unreadable"}})})},()=>{h.current===u&&f({kind:"commit",commit:s,files:[],filesReady:!0,diff:{kind:"error",code:"unreadable"}})})},[o]),qe=(0,m.useCallback)(r=>{if(l===void 0||l===""||v.kind!=="commit"||v.commit===void 0)return;let s=v.commit;h.current+=1;let u=h.current;f({...v,selectedPath:r,diff:{kind:"loading",path:r}}),o.loadDiff(l,`${s.hash}^`,s.hash,r).then(p=>{h.current===u&&f({...v,selectedPath:r,diff:p.ok?{kind:"ready",diff:p.diff}:{kind:"error",code:p.error.code}})},()=>{h.current===u&&f({...v,selectedPath:r,diff:{kind:"error",code:"unreadable"}})})},[v,o,l]);(0,m.useEffect)(()=>{if(l===void 0||l===""){I.current+=1,h.current+=1,W.current=l,w({kind:"idle"}),R(void 0),O(void 0),f({kind:"none"}),delete n.base,delete n.head,delete n.selectedCommit,delete n.selectedFile,n.tab="commits",P.current=void 0,B.current=!1;return}if(W.current!==l){W.current=l,h.current+=1,le("commits"),A(void 0),H(void 0),f({kind:"none"}),delete n.base,delete n.head,delete n.selectedCommit,delete n.selectedFile,n.tab="commits",P.current=void 0,B.current=!1,J(l,void 0);return}J(l,g===void 0||x===void 0?void 0:{base:g,head:x})},[l,Ue,J]);let ue=(0,m.useCallback)(r=>{h.current+=1,P.current=void 0,B.current=!1,delete n.selectedCommit,delete n.selectedFile,A(void 0),H(void 0),f({kind:"none"}),R(r.base),O(r.head),q(s=>s+1)},[n]);(0,m.useEffect)(()=>{let r=i.initialPair;r!==void 0&&(i.onFocusConsumed?.(),ue(r))},[i.initialPair,i.onFocusConsumed,ue]),(0,m.useEffect)(()=>{Y.current!==null&&(Y.current.scrollTop=0)},[v.kind==="file"?v.diff.path:"",v.kind==="commit"?v.selectedPath??"":"",v.kind]);let S=b.kind==="ready"?b.compare:void 0,T=b.kind==="ready"?b.listing:void 0,z=T?.root??"",[U,pe]=(0,m.useState)(!1),fe=(0,m.useRef)(null),he=(0,m.useRef)(!1);(0,m.useEffect)(()=>{if(T!==void 0&&fe.current!==z){if(fe.current=z,he.current){Z(oe(),ie,z,U);return}pe(De(oe(),ie,z))}},[T,z,U]);let ye=(0,m.useCallback)(()=>{he.current=!0;let r=!U;T!==void 0&&Z(oe(),ie,z,r),pe(r)},[T,U,z]),be=d.collapseSidebar??"Collapse the list",ge=d.expandSidebar??"Expand the list",Ge=d.exit??"Back to history",$=S===void 0?void 0:ze(S),F=S===void 0?[]:Le(S.commits.commits),L=S===void 0?[]:de(S.files.files),G=T===void 0?[]:Te(T,{current:[g??"",x??""]}),je=S!==void 0&&F.length===0&&L.length===0,ve=(r,s)=>{h.current+=1,P.current=void 0,delete n.selectedCommit,delete n.selectedFile,A(void 0),H(void 0),f({kind:"none"}),r==="base"?R(s):O(s),q(u=>u+1)},_e=()=>{g===void 0||x===void 0||(h.current+=1,P.current=void 0,delete n.selectedCommit,delete n.selectedFile,A(void 0),H(void 0),f({kind:"none"}),R(x),O(g),q(r=>r+1))},We=()=>{l===void 0||l===""||g===void 0||x===void 0||q(r=>r+1)},V=(r,s)=>{if(r==="commits"){n.selectedCommit=s,A(s);let u=F.find(p=>p.hash===s);if(u!==void 0){if(l===void 0||l===""){h.current+=1,f({kind:"commit",commit:u,files:[],filesReady:!1,diff:{kind:"idle"}});return}Ne(l,u)}return}n.selectedFile=s,H(s),!(l===void 0||l===""||g===void 0||x===void 0)&&Ve(l,{base:g,head:x},s)};(0,m.useEffect)(()=>{let r=P.current;if(!(r===void 0||S===void 0)){if(P.current=void 0,r.tab==="commits"&&r.commit!==void 0&&F.some(s=>s.hash===r.commit)){V("commits",r.commit);return}r.tab==="files"&&r.file!==void 0&&L.some(s=>s.path===r.file)&&V("files",r.file)}},[S,F,L,V]);let Q=C==="commits"?F:L,we=F.some(r=>r.hash===me)?me:F[0]?.hash,xe=L.some(r=>r.path===ce)?ce:L[0]?.path,j=r=>{if(Q.length===0)return;let s=C==="commits"?F.findIndex(y=>y.hash===we):L.findIndex(y=>y.path===xe),u=Math.min(Q.length-1,Math.max(0,(s<0?0:s)+r)),p=Q[u];if(p===void 0)return;let c=C==="commits"?p.hash:p.path;C==="commits"?(n.selectedCommit=c,A(c)):(n.selectedFile=c,H(c));let D=C==="commits"?`[data-testid="commit-row"][data-hash="${CSS.escape(c)}"]`:`[data-testid="file-row"][data-path="${CSS.escape(c)}"]`;document.querySelector(D)?.focus()},ke=(r,s)=>{if(r.key==="Enter"||r.key===" "){r.preventDefault(),V(C,s);return}if(r.key==="ArrowDown"){r.preventDefault(),j(1);return}if(r.key==="ArrowUp"){r.preventDefault(),j(-1);return}let u=r.altKey||r.ctrlKey||r.metaKey||r.shiftKey;if(r.key==="PageDown"&&!u){r.preventDefault(),j(10);return}r.key==="PageUp"&&!u&&(r.preventDefault(),j(-10))},Ce=r=>{k?.(r)},Ye=r=>{E(r)},Se=r=>{r!==C&&(n.tab=r,le(r),f({kind:"none"}))};return(0,a.jsxs)("div",{"data-testid":"compare-surface","data-conversation-composer-overlay":"",children:[(0,a.jsxs)("div",{"data-rm":"header",children:[(0,a.jsx)("h2",{"data-rm":"title",children:d.title}),(0,a.jsx)("span",{"data-rm":"repo-name",children:T?.repo??d.repoFallback}),g===void 0||x===void 0?null:(0,a.jsx)("span",{"data-rm":"range",children:Ie(g,x)}),(0,a.jsxs)("label",{"data-rm":"base-field",children:[(0,a.jsx)("span",{"data-rm":"base-label",children:d.baseLabel}),(0,a.jsx)("select",{"data-rm":"base",value:g??"",onChange:r=>ve("base",r.target.value),disabled:G.length===0,children:G.map(r=>(0,a.jsx)("option",{value:r.name,children:r.name},`base:${r.name}`))})]}),(0,a.jsx)("button",{type:"button","data-rm":"swap",onClick:_e,disabled:g===void 0||x===void 0,children:d.swap}),(0,a.jsxs)("label",{"data-rm":"head-field",children:[(0,a.jsx)("span",{"data-rm":"head-label",children:d.headLabel}),(0,a.jsx)("select",{"data-rm":"head",value:x??"",onChange:r=>ve("head",r.target.value),disabled:G.length===0,children:G.map(r=>(0,a.jsx)("option",{value:r.name,children:r.name},`head:${r.name}`))})]}),(0,a.jsx)("button",{type:"button","data-rm":"refresh",onClick:We,disabled:g===void 0||x===void 0,children:d.refresh}),(0,a.jsx)("button",{type:"button","data-rm":"exit",onClick:K,children:Ge})]}),b.kind==="idle"?(0,a.jsxs)("div",{"data-rm":"empty",children:[(0,a.jsx)("p",{"data-rm":"empty-title",children:d.empty}),(0,a.jsx)("p",{"data-rm":"empty-hint",children:d.emptyHint})]}):null,b.kind==="loading"?(0,a.jsx)("p",{"data-rm":"loading",children:d.loading}):null,b.kind==="error"?(0,a.jsx)("p",{"data-rm":"error",children:se(b.code,d)}):null,S!==void 0&&$!==void 0?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{"data-rm":"summary",children:[(0,a.jsx)("span",{"data-rm":"ahead",children:M(d.ahead,{count:String($.ahead)})}),(0,a.jsx)("span",{"data-rm":"behind",children:M(d.behind,{count:String($.behind)})}),(0,a.jsx)("span",{"data-rm":"files-count",children:M(d.filesCount,{count:String($.files)})}),(0,a.jsxs)("span",{"data-rm":"lines",children:[(0,a.jsxs)("span",{"data-rm":"stat-add",children:["+",$.additions]})," ",(0,a.jsxs)("span",{"data-rm":"stat-del",children:["\u2212",$.deletions]})]}),$.truncatedCommitList?(0,a.jsx)("span",{"data-rm":"commits-truncated",children:d.commitsTruncated}):null]}),je?(0,a.jsx)("p",{"data-rm":"no-difference",children:d.noDifference}):null,(0,a.jsxs)("div",{"data-rm":"split","data-open":v.kind==="none"?"false":"true","data-collapsed":U?"true":"false",children:[U?(0,a.jsx)("div",{"data-rm":"sidebar-rail","data-testid":"compare-sidebar-rail",children:(0,a.jsx)("button",{type:"button","data-rm":"sidebar-toggle","data-testid":"compare-sidebar-expand","aria-label":ge,title:ge,"aria-expanded":"false",onClick:ye,children:"\xBB"})}):(0,a.jsxs)("div",{"data-rm":"list","data-page-keys":"bare",children:[(0,a.jsxs)("div",{"data-rm":"tabs",role:"tablist",children:[(0,a.jsx)("button",{type:"button",role:"tab","data-rm":"tab-commits","aria-selected":C==="commits",onClick:()=>Se("commits"),children:d.tabCommits}),(0,a.jsx)("button",{type:"button",role:"tab","data-rm":"tab-files","aria-selected":C==="files",onClick:()=>Se("files"),children:d.tabFiles}),(0,a.jsx)("button",{type:"button","data-rm":"sidebar-toggle","data-testid":"compare-sidebar-collapse","aria-label":be,title:be,"aria-expanded":"true",onClick:ye,children:"\xAB"})]}),(0,a.jsx)("div",{"data-rm":"rows",role:"listbox","aria-label":C==="commits"?d.tabCommits:d.tabFiles,children:C==="commits"?F.map(r=>(0,a.jsx)(da,{commit:r,selected:r.hash===we,onSelect:s=>V("commits",s),onKey:ke},r.hash)):L.map(r=>(0,a.jsx)(ia,{file:r,strings:d,selected:r.path===xe,onSelect:s=>V("files",s),onKey:ke,...k===void 0?{}:{onOpenInFiles:Ce}},r.path))})]}),(0,a.jsx)(oa,{phase:v,strings:d,bodyRef:Y,onSelectCommitFile:qe,...k===void 0?{}:{onOpenInFiles:Ce},onOpenInGit:Ye})]})]}):null]})}}

    return module.exports.default ?? module.exports;
  }
});
