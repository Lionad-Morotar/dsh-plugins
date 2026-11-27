window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  chunk: "client.compare.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var he=Object.defineProperty;var Mt=Object.getOwnPropertyDescriptor;var Ft=Object.getOwnPropertyNames;var Lt=Object.prototype.hasOwnProperty;var Dt=(e,t)=>{for(var a in t)he(e,a,{get:t[a],enumerable:!0})},zt=(e,t,a,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ft(t))!Lt.call(e,i)&&i!==a&&he(e,i,{get:()=>t[i],enumerable:!(r=Mt(t,i))||r.enumerable});return e};var Pt=e=>zt(he({},"__esModule",{value:!0}),e);var Jt={};Dt(Jt,{createCompareSurface:()=>wt,ensureStyles:()=>se});module.exports=Pt(Jt);var u=require("react");function Ye(e,t){let a=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/a))}function qe(e){return e.defaultPrevented===!0||e.nativeEvent?.isComposing===!0||e.altKey||e.ctrlKey||e.metaKey?!1:e.key==="ContextMenu"?!e.shiftKey:e.key==="F10"&&e.shiftKey}var je="data-dsh-compare",At=`[data-testid="git-compare"] {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  align-self: stretch;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  overflow: hidden;
  color: var(--gx-text);
  font-family: var(--gx-font);
  font-size: calc(var(--gx-fs) * 0.8571);
  line-height: 1.45;
}

/* The range bar: the panel header's metrics (same min-height, padding, gap and
   hairline) so the two strips read as one column of chrome. */
[data-testid="git-compare"] .gx-compare-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
  min-height: calc(var(--gx-fs) * 2.7143);
  padding: 6px 12px;
  box-sizing: border-box;
  border-bottom: 1px solid var(--gx-border-soft);
  font-size: calc(var(--gx-fs) * 0.7857);
}

[data-testid="git-compare"] .gx-compare-field {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 1 auto;
  min-width: 0;
}

[data-testid="git-compare"] .gx-compare-label {
  flex: none;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7857);
  white-space: nowrap;
}

/* The picker borrows the history filter's chrome: a tinted field with no
   resting border, which turns transparent and grows the focus ring on focus. */
[data-testid="git-compare"] .gx-compare-select {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 16em;
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 6px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 5px;
  background: color-mix(in srgb, currentColor 7%, transparent);
  color: var(--gx-text);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs) * 0.7857);
  outline: none;
}
[data-testid="git-compare"] .gx-compare-select:hover {
  background: color-mix(in srgb, currentColor 11%, transparent);
}
[data-testid="git-compare"] .gx-compare-select:focus {
  border-color: var(--gx-accent);
  background: transparent;
}
[data-testid="git-compare"] .gx-compare-select:disabled { opacity: .55; }

/* The swap is one glyph: the two pickers beside it already say what it swaps. */
[data-testid="git-compare"] .gx-compare-swap {
  flex: none;
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs) * 0.9286);
  line-height: 1;
}

[data-testid="git-compare"] .gx-compare-spacer { flex: 1 1 auto; min-width: 0; }

/* The readouts are the panel's header-meta row: caption text, tabular numbers,
   and the two state colours the rest of the panel uses for line counts. */
[data-testid="git-compare"] .gx-compare-reading {
  flex: none;
  min-width: 0;
  overflow: hidden;
}
[data-testid="git-compare"] .gx-compare-reading > span {
  flex: none;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
[data-testid="git-compare"] .gx-compare-dot { color: var(--gx-caption); }
[data-testid="git-compare"] .gx-compare-truncated {
  color: var(--gx-modified);
  font-size: calc(var(--gx-fs) * 0.7143);
}

/* The two panes: the history body's grid, including the handle's own track, so
   the divider sits in the same 10px gutter the panel uses. */
[data-testid="git-compare"] .gx-compare-body {
  display: grid;
  grid-template-columns: var(--gx-left-col, minmax(240px, 31%)) 10px minmax(0, 1fr);
  column-gap: 0;
  row-gap: 10px;
  flex: 1;
  min-height: 0;
  padding: 10px 12px 0;
  box-sizing: border-box;
}
[data-testid="git-compare"] .gx-compare-body[data-sidebar="collapsed"] {
  grid-template-columns: auto minmax(0, 1fr);
}

/* The list pane's tabs sit in the pane head, where the history header puts its
   title and counters: one row of chrome, then the rows. */
[data-testid="git-compare"] .gx-compare-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
[data-testid="git-compare"] .gx-compare-tab {
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 7px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--gx-text-3);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-weight: 400;
  letter-spacing: 0;
  cursor: pointer;
}
[data-testid="git-compare"] .gx-compare-tab:hover { background: var(--gx-hover); color: var(--gx-text-2); }
/* The selected recipe is the mode switch's, so the two tab rows in this panel
   agree about what "selected" looks like. */
[data-testid="git-compare"] .gx-compare-tab[aria-selected="true"] {
  color: var(--gx-text);
  background: var(--dsw-alias-bg-layer-3, color-mix(in srgb, currentColor 8%, transparent));
  border-color: var(--dsw-alias-border-l3, color-mix(in srgb, currentColor 18%, transparent));
}
[data-testid="git-compare"] .gx-compare-tab:focus-visible {
  outline: 2px solid var(--gx-accent);
  outline-offset: -2px;
}

/* Commit rows: one line each, at the history list's row height. The hash keeps
   the code axis, the subject the body axis, the author and date the caption. */
[data-testid="git-compare"] .gx-compare-commit {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 8px;
  width: 100%;
  height: var(--gx-row-h);
  padding: 0 10px 0 8px;
  box-sizing: border-box;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--gx-text);
  font: inherit;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}
[data-testid="git-compare"] .gx-compare-commit:hover { background: var(--gx-hover); }
[data-testid="git-compare"] .gx-compare-commit[data-selected="true"] {
  background: var(--gx-active);
  box-shadow: inset 2px 0 0 var(--gx-accent);
}
[data-testid="git-compare"] .gx-compare-commit:focus-visible {
  outline: 2px solid var(--gx-accent);
  outline-offset: -2px;
}
[data-testid="git-compare"] .gx-compare-hash {
  min-width: 7ch;
  color: var(--gx-caption);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
}
[data-testid="git-compare"] .gx-compare-subject {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: calc(var(--gx-fs) * 0.8571);
}
[data-testid="git-compare"] .gx-compare-meta {
  flex: none;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.75);
}

/* File rows reuse the changes pane's row wholesale; only the extra action
   column, the path's truncation order and the struck-through name are the
   comparison's own. */
[data-testid="git-compare"] .gx-file.gx-compare-file {
  grid-template-columns: calc(var(--gx-fs-code) * 1.4545) minmax(0, 1fr) auto auto;
}
/* The list column is far narrower than the changes pane, so the two-part path
   has to give way from the left: the directory is what gets an ellipsis and the
   file name never does. Truncating the tail instead would eat the one half that
   identifies the row. */
[data-testid="git-compare"] .gx-file-name {
  display: flex;
  align-items: baseline;
  min-width: 0;
}
[data-testid="git-compare"] .gx-file-name .gx-file-dir {
  flex: 0 1 auto;
  min-width: 0;
  margin-right: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-testid="git-compare"] .gx-file-name [data-rm="path-name"] { flex: none; }
[data-testid="git-compare"] .gx-compare-file[data-selected="true"] {
  background: var(--gx-active);
  box-shadow: inset 2px 0 0 var(--gx-accent);
}
/* A deleted path is gone: the strike is the one typographic mark the row can
   carry without a second column. */
[data-testid="git-compare"] .gx-compare-file[data-deleted="true"] [data-rm="path-name"] {
  text-decoration: line-through;
  color: var(--gx-caption);
}
[data-testid="git-compare"] .gx-compare-open {
  width: calc(var(--gx-fs) * 1.4286);
  min-width: 0;
  padding: 0;
  font-size: calc(var(--gx-fs) * 0.8571);
  line-height: 1;
}

[data-testid="git-compare"] .gx-compare-rows { display: flex; flex-direction: column; }

/* The detail column: the panel's detail box, sized by the grid instead of the
   vertical split the history mode uses. */
[data-testid="git-compare"] .gx-compare-detail {
  flex: 1 1 auto;
  height: auto;
  min-height: 0;
}
[data-testid="git-compare"] .gx-compare-detail .gx-detail-body { padding: 0; }

/* The head's title is the elastic member: a long path ellipsizes instead of
   pushing the status and the actions off the row. The selector outranks the
   panel's blanket "labels never shrink" rule on specificity. */
[data-testid="git-compare"] .gx-detail-head .gx-compare-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--gx-text);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  font-weight: 500;
}
[data-testid="git-compare"] .gx-compare-status {
  flex: none;
  color: var(--gx-caption);
  font-weight: 400;
  white-space: nowrap;
}
[data-testid="git-compare"] .gx-compare-total {
  flex: none;
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  font-variant-numeric: tabular-nums;
  font-weight: 400;
  white-space: nowrap;
}

/* Commit metadata: caption labels in a fixed column, values beside them. */
[data-testid="git-compare"] .gx-compare-meta-block { padding: 8px 10px 10px; }
[data-testid="git-compare"] .gx-compare-kv {
  display: grid;
  grid-template-columns: calc(var(--gx-fs) * 4.2857) minmax(0, 1fr);
  gap: 8px;
  padding: 1px 0;
  font-size: calc(var(--gx-fs) * 0.7857);
}
[data-testid="git-compare"] .gx-compare-kv-label { color: var(--gx-caption); }
[data-testid="git-compare"] .gx-compare-kv-value {
  color: var(--gx-text-2);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  overflow-wrap: anywhere;
}

/* The commit's changed files, under its metadata and above the picked diff. */
[data-testid="git-compare"] .gx-compare-files {
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px solid var(--gx-border-soft);
}
[data-testid="git-compare"] .gx-compare-files-title {
  padding: 0 10px 2px;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7143);
  letter-spacing: .02em;
}
[data-testid="git-compare"] .gx-compare-files-list {
  display: flex;
  flex-direction: column;
  max-height: min(32vh, 320px);
  overflow: auto;
  overscroll-behavior: contain;
}
[data-testid="git-compare"] .gx-compare-commit-diff {
  margin-top: 8px;
  border-top: 1px solid var(--gx-border-soft);
}

/* Diff rows: two number gutters, a sign, then the text. The metrics are the
   code axis' own em values, so the gutter widens with the font size instead of
   clipping four-digit line numbers. */
[data-testid="git-compare"] .gx-compare-diff {
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  overflow-x: hidden;
}
[data-testid="git-compare"] .gx-compare-hunk {
  padding: 2px 10px;
  background: var(--gx-panel-2);
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
[data-testid="git-compare"] .gx-compare-line {
  display: grid;
  grid-template-columns: calc(var(--gx-fs-code) * 3.2) calc(var(--gx-fs-code) * 3.2) calc(var(--gx-fs-code) * 1.2) minmax(0, 1fr);
  align-items: baseline;
  line-height: calc(var(--gx-fs-code) * 1.8182);
  min-height: calc(var(--gx-fs-code) * 1.8182);
  padding: 0 10px 0 2px;
}
[data-testid="git-compare"] .gx-compare-old,
[data-testid="git-compare"] .gx-compare-new {
  padding-right: 6px;
  color: var(--gx-caption);
  font-variant-numeric: tabular-nums;
  text-align: right;
  user-select: none;
}
[data-testid="git-compare"] .gx-compare-sign {
  color: var(--gx-text-2);
  text-align: center;
  user-select: none;
}
[data-testid="git-compare"] .gx-compare-text {
  padding-right: 4px;
  color: var(--gx-text);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
/* The row tints are the two state colours at the same low mix the panel's own
   washes use, so a theme switch moves them with everything else. */
[data-testid="git-compare"] .gx-compare-line[data-kind="add"] {
  background: color-mix(in srgb, var(--gx-added) 14%, transparent);
}
[data-testid="git-compare"] .gx-compare-line[data-kind="add"] .gx-compare-sign { color: var(--gx-added); }
[data-testid="git-compare"] .gx-compare-line[data-kind="del"] {
  background: color-mix(in srgb, var(--gx-deleted) 14%, transparent);
}
[data-testid="git-compare"] .gx-compare-line[data-kind="del"] .gx-compare-sign { color: var(--gx-deleted); }

/* States. The panel's empty box is the shape; these are its compact variants,
   because a notice under a head must not push the diff off the pane. */
[data-testid="git-compare"] .gx-compare-state { flex: 1 1 auto; }
[data-testid="git-compare"] .gx-compare-notice {
  flex: none;
  min-height: 0;
  margin: 8px 10px;
  padding: 6px 10px;
}
[data-testid="git-compare"] .gx-compare-note {
  margin: 8px 10px;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7857);
}

/* Narrow windows stack the two columns, on the same 720px breakpoint the panel
   stacks its own two columns at.
   The block lives here rather than beside the panel's media query because the
   rules it overrides are these declarations' neighbours: a bare
   \`.gx-compare-body\` rule in the panel's sheet is outranked by the scoped
   selector above whatever the source order, so the stacking would silently never
   apply. The scoped selector below matches that specificity and wins on order,
   the chunk's sheet being installed last. */
@media (max-width: 720px) {
  [data-testid="git-compare"] .gx-compare-body {
    grid-template-columns: minmax(0, 1fr);
    /* The list keeps a readable band and scrolls inside it; the reading column
       takes the rest, which is what a diff needs at this width. */
    grid-template-rows: minmax(120px, 38%) minmax(0, 1fr);
  }
  [data-testid="git-compare"] .gx-compare-body[data-sidebar="collapsed"] {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
  /* A stacked pair has no vertical boundary to drag. */
  [data-testid="git-compare"] .gx-pane-handle { display: none; }
  /* The bar keeps one line. The two commit counts go first, because the file
     count and the line totals are what the bar is read for. */
  [data-testid="git-compare"] .gx-compare-reading [data-rm="ahead"],
  [data-testid="git-compare"] .gx-compare-reading [data-rm="behind"],
  [data-testid="git-compare"] .gx-compare-reading .gx-compare-dot { display: none; }
  [data-testid="git-compare"] .gx-compare-select { max-width: 9em; }
}

`;function se(e=typeof document>"u"?void 0:document){if(e===void 0)return;let t=e.querySelector(`style[${je}]`);if(t!==null)return t;let a=e.createElement("style");return a.setAttribute(je,""),a.textContent=At,e.head.append(a),a}var Xe="git-explorer";var xe="git-explorer.leftColumnWidth";function It(e){return Math.min(560,Math.max(240,e))}function Ze(e){if(e==null)return null;let t;try{t=e.getItem(xe)}catch{return null}if(t===null)return null;let a=Number(t);return!Number.isFinite(a)||a<240||a>560?null:a}function Qe(e,t){let a=Math.round(It(t));if(e!=null)try{e.setItem(xe,String(a))}catch{}return a}function Je(e){if(e!=null)try{e.removeItem(xe)}catch{}}function et(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let a=Math.abs(e);if(a===0)return 0;let r=a<=t?a/t/(1+a/t):1/(1+t/a),i=t*r;return(!Number.isFinite(i)||i>=t)&&(i=_t(t)),e<0?-i:i}function tt(e){switch(e){case"pane":return 16;case"column":return 8;case"height":return 12}}function _t(e){let t=e*(1-Number.EPSILON);return t<e?t:e>Number.MIN_VALUE?e-Number.MIN_VALUE:0}var Ot={value:0,elastic:0,overdraft:0};function at(e){let t=null;return{move(a){if(t!==null)return{...Ot};let r=nt(a,e.bounds),i=a-r;return{value:r,overdraft:i,elastic:et(i,e.limit??16)}},finish(a){return t!==null||(t=Ht(a,e.base)?{kind:"restore"}:{kind:"commit",value:nt(a,e.bounds)}),t},cancel(){return t!==null||(t={kind:"cancel"}),t}}}function Ht(e,t){return Math.round(e)===Math.round(t)}function nt(e,t){return Math.min(Math.max(e,t.min),t.max)}function rt(e,t,a){if(t)return null;switch(e){case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};case"ArrowLeft":return a==="x"?{kind:"nudge",delta:-16}:null;case"ArrowRight":return a==="x"?{kind:"nudge",delta:16}:null;case"ArrowUp":return a==="y"?{kind:"nudge",delta:-16}:null;case"ArrowDown":return a==="y"?{kind:"nudge",delta:16}:null;default:return null}}var ye="data-dsh-resize-handle",Kt=`
[data-dsh-resize-handle]{--dsh-resize-elastic:0px;}
[data-dsh-resize-handle][data-dsh-resize-axis="x"]{transform:translate3d(var(--dsh-resize-elastic),0,0);}
[data-dsh-resize-handle][data-dsh-resize-axis="y"]{transform:translate3d(0,var(--dsh-resize-elastic),0);}
@media (prefers-reduced-motion: reduce){[data-dsh-resize-handle]{transform:none !important;}}
@media print{[data-dsh-resize-handle]{transform:none !important;}}
`,le=Symbol.for("dsh-resize.style-references");function it(e){let t=e.head.querySelector("style[data-dsh-resize-style]");t===null&&(t=e.createElement("style"),t.setAttribute("data-dsh-resize-style",""),t.textContent=Kt,e.head.append(t));let a=t;a[le]=(a[le]??0)+1;let r=!1;return()=>{if(r)return;r=!0;let i=(a[le]??1)-1;a[le]=i,i===0&&a.remove()}}var ue=new WeakMap,be="--dsh-resize-elastic",Bt="(prefers-reduced-motion: reduce)",Ut=220;function ae(e){let t=e.pointerId;return typeof t=="number"?t:null}function ot(e,t){return Math.min(Math.max(e,t.min),t.max)}function ve(e,t){return t==="x"?e.clientX:e.clientY}function ce(e,t,a=16){if(e!==null&&typeof e.requestAnimationFrame=="function"){let i=e.requestAnimationFrame(t);return{cancel:()=>{typeof e.cancelAnimationFrame=="function"&&e.cancelAnimationFrame(i)}}}let r=setTimeout(()=>t(st(e)),a);return{cancel:()=>clearTimeout(r)}}function st(e){return e!==null&&typeof e.performance?.now=="function"?e.performance.now():Date.now()}function Wt(e,t){let a=ue.get(e);a===void 0&&(a={total:0,x:0,y:0},ue.set(e,a)),a.total+=1,a[t]+=1,e.body?.classList.add("dsh-resize-dragging",`dsh-resize-${t}`)}function dt(e,t){let a=ue.get(e);if(a===void 0)return;a.total=Math.max(0,a.total-1),a[t]=Math.max(0,a[t]-1);let r=e.body;a.total===0&&r?.classList.remove("dsh-resize-dragging"),a[t]===0&&r?.classList.remove(`dsh-resize-${t}`),a.total===0&&ue.delete(e)}function lt(e,t){let a=e.ownerDocument,r=a.defaultView,i=it(a),o=null,p=null,S=null,x=null,L=null,f=0,C=!1;e.setAttribute(ye,""),e.setAttribute("data-dsh-resize-axis",t.axis),e.setAttribute("role","separator"),e.setAttribute("aria-orientation",t.axis==="x"?"vertical":"horizontal"),e.setAttribute("aria-label",t.label),I();function b(){if(r===null||typeof r.matchMedia!="function")return!1;try{return r.matchMedia(Bt).matches}catch{return!1}}function E(s){let l=b()?0:s;if(f=l,t.onElastic!==void 0){t.onElastic(l);return}e.style.setProperty(be,`${l}px`)}function $(){x?.cancel(),x=null,f=0,t.onElastic?.(0),e.style.setProperty(be,"0px")}function D(){x?.cancel(),x=null,(f!==0||e.style.getPropertyValue(be)!=="")&&E(0)}function H(){let s=f;if(s===0||b()){E(0);return}x?.cancel();let l=st(r),g,m=T=>{if(x!==g)return;let M=Math.min(1,Math.max(0,(T-l)/Ut));if(M>=1){x=null,E(0);return}E(s*(1-M)**3),g=ce(r,m),x=g};g=ce(r,m),x=g}function z(){let s=t.bounds();return{min:t.valuemin??s.min,max:t.valuemax??s.max}}function I(){let s=z();e.setAttribute("aria-valuemin",String(s.min)),e.setAttribute("aria-valuemax",String(s.max)),F(void 0,s)}function V(){C||L!==null||(L=ce(r,()=>{L=null,C||I()},0))}function F(s,l=z()){let g=s===void 0?o?.previewValue??t.value():s;e.setAttribute("aria-valuenow",String(ot(g??t.measure(),l)))}function te(s,l){return s.base+s.direction*(l-s.startPosition)}function K(s,l){let g=te(s,l),m=s.session.move(g);s.previewValue=m.value,F(m.value),t.preview(m.value),E(m.elastic*s.direction)}function R(){S?.cancel(),S=null,p=null}function w(){let s=o,l=p;p=null,!(s===null||l===null)&&K(s,l)}function re(s){if(typeof e.releasePointerCapture=="function")try{e.releasePointerCapture(s.pointerId)}catch{}}function q(s){let l=o;if(l===null||ae(s)!==l.pointerId)return;R();let g=ve(s,l.axis);K(l,g);let m=l.session.finish(te(l,g));o=null,dt(a,l.axis),re(l),m.kind==="commit"?(t.commit(m.value),F(m.value)):(t.restore(l.rest),F()),V(),H()}function A(s){let l=o;l!==null&&(R(),o=null,l.session.cancel(),dt(a,l.axis),re(l),t.restore(l.rest),F(),V(),s&&H())}function v(s){if(C||s.button!==0||o!==null||t.disabled?.()===!0)return;let l=ae(s);if(l===null||(s.preventDefault(),typeof e.setPointerCapture!="function"))return;try{e.setPointerCapture(l)}catch{return}D();let g=t.measure(),m=t.value(),T=t.bounds(),M=g===0?m??T.min:g;o={pointerId:l,startPosition:ve(s,t.axis),base:M,direction:t.direction??1,axis:t.axis,previewValue:null,rest:m,session:at({base:M,rest:m,bounds:T,limit:t.limit??tt("pane")})},Wt(a,t.axis)}function j(s){let l=o;if(l===null||ae(s)!==l.pointerId||(p=ve(s,l.axis),S!==null))return;let g;g=ce(r,()=>{S===g&&(S=null,w())}),S=g}function X(s){q(s)}function Z(s){let l=o;l===null||ae(s)!==l.pointerId||A(!0)}function B(s){let l=o;l===null||ae(s)!==l.pointerId||A(!0)}function _(s){C||o===null||s.key!=="Escape"||(s.preventDefault(),s.stopPropagation(),A(!0))}function Q(s){if(C||s.isComposing||s.keyCode===229||o!==null)return;let l=s.altKey||s.ctrlKey||s.metaKey||s.shiftKey,g=rt(s.key,l,t.axis);if(g===null)return;if(s.preventDefault(),s.stopPropagation(),g.kind==="reset"){t.onReset?.(),F(),V();return}let m=t.bounds(),T=t.direction??1,M=g.kind==="min"?T===1?m.min:m.max:g.kind==="max"?T===1?m.max:m.min:ot(t.measure()+g.delta*T,m);t.commit(M),F(M),V()}function ie(){C||(t.onReset?.(),F(),V())}return e.addEventListener("pointerenter",I),e.addEventListener("focus",I),e.addEventListener("pointerdown",v),e.addEventListener("pointermove",j),e.addEventListener("pointerup",X),e.addEventListener("pointercancel",Z),e.addEventListener("lostpointercapture",B),e.addEventListener("keydown",Q),e.addEventListener("dblclick",ie),r?.addEventListener("keydown",_,!0),r?.addEventListener("resize",I),()=>{C||(C=!0,e.removeEventListener("pointerenter",I),e.removeEventListener("focus",I),e.removeEventListener("pointerdown",v),e.removeEventListener("pointermove",j),e.removeEventListener("pointerup",X),e.removeEventListener("pointercancel",Z),e.removeEventListener("lostpointercapture",B),e.removeEventListener("keydown",Q),e.removeEventListener("dblclick",ie),r?.removeEventListener("keydown",_,!0),r?.removeEventListener("resize",I),L?.cancel(),L=null,R(),o!==null&&A(!1),D(),$(),e.removeAttribute(ye),e.removeAttribute("data-dsh-resize-axis"),i())}}function ct(e,t){return`dsh-${e}.sidebar-collapsed.${t}`}function ut(e,t,a){if(e==null)return!1;try{return e.getItem(ct(t,a))==="1"}catch{return!1}}function ke(e,t,a,r){if(e==null)return;let i=ct(t,a);try{r?e.setItem(i,"1"):e.removeItem(i)}catch{}}var mt={branch:0,remote:1,tag:2};function ft(e,t={}){let a=e.refs.map(i=>({name:i.name,kind:i.kind,isDefault:i.isDefault})),r=new Set(a.map(i=>i.name));for(let i of t.current??[])i===""||r.has(i)||(r.add(i),a.push({name:i,kind:"branch",isDefault:!1}));return a.sort((i,o)=>{let p=mt[i.kind]-mt[o.kind];return p!==0?p:i.name<o.name?-1:i.name>o.name?1:0})}function we(e){let t=e.refs.find(i=>i.kind==="branch")?.name,a=e.defaultBase??t??"HEAD",r=e.head.kind==="branch"?e.head.ref:"HEAD";return a===r?{base:a,head:"HEAD"}:{base:a,head:r}}function gt(e){return[...e]}function Ce(e){switch(e){case"added":return"A";case"modified":return"M";case"deleted":return"D";case"renamed":return"R";case"copied":return"C";case"type-changed":return"T";default:return"?"}}function me(e){if(e.binary)return{additions:null,deletions:null,note:"binary"};if(e.status==="unknown")return{additions:null,deletions:null,note:"unknown"};let t=e.additions!==null&&e.additions>0?e.additions:null,a=e.deletions!==null&&e.deletions>0?e.deletions:null;return{additions:t,deletions:a,note:null}}function ht(e){let t=[];return e.additions!==null&&t.push(`+${String(e.additions)}`),e.deletions!==null&&t.push(`\u2212${String(e.deletions)}`),t.join(" ")}function Ee(e){let t=e.lastIndexOf("/");return t<0?{dir:"",name:e}:{dir:e.slice(0,t+1),name:e.slice(t+1)}}function Se(e){let t=a=>(a.additions??0)+(a.deletions??0);return[...e].sort((a,r)=>{let i=t(r)-t(a);return i!==0?i:a.path<r.path?-1:a.path>r.path?1:0})}function xt(e){return{ahead:e.reading.ahead,behind:e.reading.behind,files:e.files.summary.files,additions:e.files.summary.additions,deletions:e.files.summary.deletions,commits:e.commits.commits.length,truncatedCommitList:e.commits.truncated}}function $t(e){let t=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?t:`${t} ${e.heading}`}function Vt(e){return e==="add"?"+":e==="del"?"\u2212":" "}function pt(e,t,a,r){return{kind:"line",key:`${String(t??"x")}:${String(a??"x")}`,lineKind:e,oldLine:t,newLine:a,sign:Vt(e),text:r}}function yt(e){if(e.kind==="binary")return[];if(e.kind==="deleted")return e.lines.map((a,r)=>pt("del",r+1,null,a));let t=[];for(let a of e.hunks){t.push({kind:"hunk",header:$t(a)});for(let r of a.lines)t.push(pt(r.kind,r.oldLine,r.newLine,r.text))}return t}function Re(e){return e.path}function bt(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function Y(e,t){return e.replace(/\{(\w+)\}/gu,(a,r)=>t[r]??a)}var n=require("react/jsx-runtime"),Te=Xe,Gt=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;function pe(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Me(e,t){switch(e){case"added":return t.statusAdded;case"modified":return t.statusModified;case"deleted":return t.statusDeleted;case"renamed":return t.statusRenamed;case"copied":return t.statusCopied;case"type-changed":return t.statusTypeChanged;default:return t.statusUnknown}}function Fe(e,t){switch(e){case"not-a-repo":return t.errorNotARepo;case"invalid-ref":return t.errorInvalidRef;case"no-merge-base":return t.errorNoMergeBase;case"no-session":return t.errorNoSession;case"too-large":return t.errorTooLarge;case"unreadable":return t.errorUnreadable;case"bad-request":return t.errorBadRequest;default:return t.errorUnknown}}function Le(e,t){return e==="binary"?t.markBinary:e==="unknown"?t.markUnknown:null}function Yt({commit:e,selected:t,onSelect:a,onKey:r}){return(0,n.jsxs)("div",{className:"gx-compare-commit","data-testid":"commit-row","data-hash":e.hash,"data-selected":t?"true":"false",role:"option","aria-selected":t,tabIndex:t?0:-1,onClick:()=>a(e.hash),onKeyDown:i=>r(i,e.hash),children:[(0,n.jsx)("span",{className:"gx-compare-hash","data-rm":"commit-short",children:e.short}),(0,n.jsx)("span",{className:"gx-compare-subject","data-rm":"commit-subject",children:e.subject}),(0,n.jsxs)("span",{className:"gx-compare-meta","data-rm":"commit-meta",children:[e.author," \xB7 ",e.date]})]})}function De({churn:e}){let t=ht(e).split(" "),a=e.additions===null?void 0:t[0],r=e.deletions===null?void 0:t[e.additions===null?0:1];return(0,n.jsxs)(n.Fragment,{children:[a===void 0?null:(0,n.jsx)("span",{className:"gx-add",children:a}),a===void 0||r===void 0?null:" ",r===void 0?null:(0,n.jsx)("span",{className:"gx-del",children:r})]})}function qt({file:e,strings:t,selected:a,onSelect:r,onKey:i,onOpenInFiles:o,onMenu:p}){let S=Ee(e.path),x=me(e),L=Le(x.note,t),f=e.status==="deleted",C=e.oldPath===void 0?void 0:`${e.oldPath} \u2192 ${e.path}`;return(0,n.jsxs)("div",{className:"gx-file gx-compare-file","data-testid":"file-row","data-path":e.path,"data-status":e.status,"data-deleted":f?"true":void 0,"data-selected":a?"true":"false",role:"option","aria-selected":a,tabIndex:a?0:-1,title:C,"aria-label":C,onClick:()=>r(e.path),onContextMenu:b=>{p!==void 0&&(b.preventDefault(),b.stopPropagation(),p(e.path,{x:b.clientX,y:b.clientY},b.currentTarget))},onKeyDown:b=>{if(p!==void 0&&qe(b)){b.preventDefault(),b.stopPropagation();let E=b.currentTarget.getBoundingClientRect();p(e.path,{x:E.left,y:E.bottom},b.currentTarget);return}i(b,e.path)},children:[(0,n.jsx)("span",{className:"gx-badge","data-rm":"mark","data-status":e.status,title:Me(e.status,t),children:Ce(e.status)}),(0,n.jsxs)("span",{className:"gx-file-name","data-rm":"path",children:[S.dir===""?null:(0,n.jsx)("span",{className:"gx-file-dir",children:S.dir}),(0,n.jsx)("span",{"data-rm":"path-name",children:S.name})]}),(0,n.jsx)("span",{className:"gx-file-stats","data-rm":"churn","data-note":x.note??void 0,children:L??(0,n.jsx)(De,{churn:x})}),o===void 0?null:(0,n.jsx)("button",{type:"button",className:"gx-btn gx-compare-open","data-rm":"open-in-files","aria-label":t.openInFiles,title:t.openInFiles,onClick:b=>{b.stopPropagation(),o(e.path)},children:"\u2197"})]})}function jt(e){let t=(0,u.useRef)(null),a=(0,u.useRef)(e);a.current=e;let r=(0,u.useRef)(void 0),i=(0,u.useRef)(null);if(i.current===null){let o=()=>a.current;i.current={axis:"x",direction:1,bounds:()=>({min:240,max:560}),measure:()=>{r.current=o().width;let p=t.current?.previousElementSibling,S=p instanceof HTMLElement?p.getBoundingClientRect().width:0;return S===0?o().width??240:S},value:()=>o().width,preview:p=>o().onWidth(p),commit:p=>{let S=o();S.onWidth(Qe(S.storage,p)),r.current=void 0},restore:p=>{o().onWidth(p),r.current=void 0},onReset:()=>{let p=o();Je(p.storage),p.onWidth(null),r.current=void 0},disabled:Gt,label:e.label,valuemin:240,valuemax:560}}return(0,u.useEffect)(()=>{let o=t.current,p=i.current;if(!(o===null||p===null))return lt(o,p)},[]),(0,n.jsx)("div",{ref:t,className:"gx-pane-handle",title:e.label,tabIndex:0,"data-testid":"compare-pane-handle"})}function O(e){let t=e.attribute===void 0?{}:{"data-rm":e.attribute};return(0,n.jsxs)("div",{className:e.compact===!0?"gx-empty gx-compare-notice":"gx-empty gx-compare-state",role:"note",...t,children:[(0,n.jsx)("strong",{children:e.title}),e.description===void 0?null:(0,n.jsx)("span",{children:e.description}),e.action===void 0?null:(0,n.jsx)("button",{type:"button",className:"gx-btn",onClick:e.action.onAction,children:e.action.label})]})}function Xt({phase:e,strings:t,onOpenInFiles:a,onOpenInGit:r}){if(e.kind==="file"){let i=e.file,o=i===void 0?void 0:me(i),p=o===void 0?null:Le(o.note,t);return(0,n.jsxs)("div",{className:"gx-detail-head",children:[(0,n.jsx)("span",{className:"gx-compare-title","data-rm":"detail-file-name",children:Re(e.diff)}),i===void 0?null:(0,n.jsx)("span",{className:"gx-compare-status",children:Me(i.status,t)}),o===void 0?null:(0,n.jsx)("span",{className:"gx-compare-total","data-rm":"detail-churn",children:p??(0,n.jsx)(De,{churn:o})}),a===void 0?null:(0,n.jsx)("button",{type:"button",className:"gx-btn","data-rm":"open-in-files",onClick:()=>a(Re(e.diff)),children:t.openInFiles})]})}return e.kind==="commit"?(0,n.jsxs)("div",{className:"gx-detail-head",children:[(0,n.jsx)("span",{className:"gx-compare-title","data-rm":"detail-file-name",children:e.commit.short}),r===void 0?null:(0,n.jsx)("button",{type:"button",className:"gx-btn","data-rm":"open-in-git",onClick:()=>r(e.commit.hash),children:t.openInGit})]}):null}function Zt({phase:e,strings:t,bodyRef:a,onOpenInFiles:r,onOpenInGit:i,onSelectCommitFile:o}){return(0,n.jsxs)("div",{className:"gx-detail gx-compare-detail","data-rm":"detail",children:[(0,n.jsx)(Xt,{phase:e,strings:t,...r===void 0?{}:{onOpenInFiles:r},...i===void 0?{}:{onOpenInGit:i}}),(0,n.jsxs)("div",{className:"gx-detail-body","data-rm":"detail-body",ref:a,children:[e.kind==="none"?(0,n.jsx)(O,{title:t.detailEmpty,attribute:"detail-empty"}):null,e.kind==="loading"?(0,n.jsx)("p",{className:"gx-compare-note","data-rm":"detail-loading",children:t.loading}):null,e.kind==="error"?(0,n.jsx)(O,{title:Fe(e.code,t),attribute:"detail-error",compact:!0}):null,e.kind==="commit"?(0,n.jsx)(Qt,{commit:e.commit,files:e.files,filesReady:e.filesReady,diff:e.diff,strings:t,onSelectFile:o,...e.selectedPath===void 0?{}:{selectedPath:e.selectedPath},...r===void 0?{}:{onOpenInFiles:r}}):null,e.kind==="file"?(0,n.jsx)(kt,{diff:e.diff,strings:t}):null]})]})}function Qt({commit:e,files:t,filesReady:a,selectedPath:r,diff:i,strings:o,onSelectFile:p,onOpenInFiles:S}){return(0,n.jsxs)("div",{"data-testid":"commit-detail",children:[(0,n.jsxs)("div",{className:"gx-compare-meta-block",children:[(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitHash}),(0,n.jsx)("span",{className:"gx-compare-kv-value","data-rm":"commit-detail-value",children:e.hash})]}),(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitSubject}),(0,n.jsx)("span",{className:"gx-compare-kv-value",children:e.subject})]}),(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitAuthor}),(0,n.jsx)("span",{className:"gx-compare-kv-value",children:e.author})]}),(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitDate}),(0,n.jsx)("span",{className:"gx-compare-kv-value",children:e.date})]}),e.refs===void 0?null:(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitRefs}),(0,n.jsx)("span",{className:"gx-compare-kv-value",children:e.refs})]})]}),a?(0,n.jsxs)("div",{className:"gx-compare-files",children:[(0,n.jsx)("div",{className:"gx-compare-files-title",children:Y(o.commitFiles,{count:String(t.length)})}),t.length===0?null:(0,n.jsx)("div",{className:"gx-compare-files-list",role:"listbox","aria-label":Y(o.commitFiles,{count:String(t.length)}),children:t.map(x=>{let L=Ee(x.path),f=me(x),C=Le(f.note,o),b=x.path===r;return(0,n.jsxs)("button",{type:"button",className:"gx-file gx-compare-file","data-testid":"commit-file-row","data-path":x.path,"data-status":x.status,"data-deleted":x.status==="deleted"?"true":void 0,"data-selected":b?"true":"false",role:"option","aria-selected":b,onClick:()=>p(x.path),children:[(0,n.jsx)("span",{className:"gx-badge","data-rm":"mark","data-status":x.status,title:Me(x.status,o),children:Ce(x.status)}),(0,n.jsxs)("span",{className:"gx-file-name","data-rm":"path",children:[L.dir===""?null:(0,n.jsx)("span",{className:"gx-file-dir",children:L.dir}),(0,n.jsx)("span",{"data-rm":"path-name",children:L.name})]}),(0,n.jsx)("span",{className:"gx-file-stats","data-rm":"churn","data-note":f.note??void 0,children:C??(0,n.jsx)(De,{churn:f})})]},x.path)})})]}):(0,n.jsx)("p",{className:"gx-compare-note","data-rm":"detail-loading",children:o.loading}),i.kind==="idle"?null:(0,n.jsxs)("div",{className:"gx-compare-commit-diff",children:[i.kind==="loading"?(0,n.jsx)("p",{className:"gx-compare-note","data-rm":"detail-loading",children:o.loading}):null,i.kind==="root"?(0,n.jsx)(O,{title:o.commitRoot,attribute:"detail-empty",compact:!0}):null,i.kind==="empty"?(0,n.jsx)(O,{title:o.commitEmpty,attribute:"detail-empty",compact:!0}):null,i.kind==="error"?(0,n.jsx)(O,{title:Fe(i.code,o),attribute:"detail-error",compact:!0}):null,i.kind==="ready"?(0,n.jsx)(kt,{diff:i.diff,strings:o}):null]})]})}function kt({diff:e,strings:t}){if(e.kind==="binary"){let r=e.bytes===null?t.detailUnknownSize:bt(e.bytes);return(0,n.jsx)(O,{title:Y(t.detailBinary,{size:r}),attribute:"detail-binary",compact:!0})}let a=yt(e);return(0,n.jsxs)("div",{"data-rm":"detail-file",children:[e.kind==="text"&&e.truncated?(0,n.jsx)(O,{title:t.detailTruncated,attribute:"detail-truncated",compact:!0}):null,(0,n.jsx)("div",{className:"gx-compare-diff","data-rm":"diff",children:a.map(r=>r.kind==="hunk"?(0,n.jsx)("div",{className:"gx-compare-hunk","data-rm":"diff-hunk",children:r.header},`hunk:${r.header}`):(0,n.jsxs)("div",{className:"gx-compare-line","data-rm":"diff-line","data-kind":r.lineKind,children:[(0,n.jsx)("span",{className:"gx-compare-old","data-rm":"diff-old",children:r.oldLine??""}),(0,n.jsx)("span",{className:"gx-compare-new","data-rm":"diff-new",children:r.newLine??""}),(0,n.jsx)("span",{className:"gx-compare-sign","data-rm":"diff-sign",children:r.sign}),(0,n.jsx)("span",{className:"gx-compare-text","data-rm":"diff-text",children:r.text})]},r.key))})]})}function wt(e={}){return(e.installStyles??se)(),function(a){let{runtime:r,strings:i,memory:o,onOpenInFiles:p,onOpenInGit:S,onExit:x,onFileMenu:L}=a,f=a.sessionId===""?void 0:a.sessionId,[C,b]=(0,u.useState)({kind:"idle"}),[E,$]=(0,u.useState)(()=>o.base),[D,H]=(0,u.useState)(()=>o.head),[z,I]=(0,u.useState)(()=>o.tab??"commits"),[V,F]=(0,u.useState)(()=>o.selectedCommit),[te,K]=(0,u.useState)(()=>o.selectedFile),[R,w]=(0,u.useState)({kind:"none"}),[re,q]=(0,u.useState)(0),A=(0,u.useRef)(0),v=(0,u.useRef)(0),j=(0,u.useRef)(f),X=(0,u.useRef)(null),Z=(0,u.useRef)(null),B=(0,u.useRef)(o.base!==void 0&&o.head!==void 0),_=(0,u.useRef)(o.tab===void 0?void 0:{tab:o.tab,commit:o.selectedCommit,file:o.selectedFile}),Q=(0,u.useCallback)((d,c)=>{A.current+=1;let y=A.current;b({kind:"loading"}),(async()=>{try{let k=await r.loadRefs(d);if(A.current!==y)return;if(!k.ok){b({kind:"error",code:k.error.code});return}let h=c??we(k.listing),P=B.current&&c!==void 0;$(h.base),H(h.head);let N=await r.loadCompare(d,h.base,h.head);if(A.current!==y||!N.ok&&N.error.code==="invalid-ref"&&P&&(B.current=!1,_.current=void 0,delete o.selectedCommit,delete o.selectedFile,h=we(k.listing),$(h.base),H(h.head),N=await r.loadCompare(d,h.base,h.head),A.current!==y))return;B.current=!1,o.base=h.base,o.head=h.head,b(N.ok?{kind:"ready",listing:k.listing,compare:N.compare}:{kind:"error",code:N.error.code})}catch{if(A.current!==y)return;b({kind:"error",code:"unreadable"})}})()},[o,r]),ie=(0,u.useCallback)((d,c,y,k)=>{v.current+=1;let h=v.current;w({kind:"loading",path:y}),r.loadDiff(d,c.base,c.head,y).then(P=>{v.current===h&&w(P.ok?{kind:"file",diff:P.diff,...k===void 0?{}:{file:k}}:{kind:"error",code:P.error.code})},()=>{v.current===h&&w({kind:"error",code:"unreadable"})})},[r]),s=(0,u.useCallback)((d,c)=>{v.current+=1;let y=v.current;w({kind:"commit",commit:c,files:[],filesReady:!1,diff:{kind:"idle"}});let k=`${c.hash}^`;r.loadCompare(d,k,c.hash).then(h=>{if(v.current!==y)return;if(!h.ok){let ne=h.error.code==="invalid-ref";w({kind:"commit",commit:c,files:[],filesReady:!0,diff:ne?{kind:"root"}:{kind:"error",code:h.error.code}});return}let P=Se(h.compare.files.files),N=P[0];if(N===void 0){w({kind:"commit",commit:c,files:P,filesReady:!0,diff:{kind:"empty"}});return}w({kind:"commit",commit:c,files:P,filesReady:!0,selectedPath:N.path,diff:{kind:"loading",path:N.path}}),r.loadDiff(d,k,c.hash,N.path).then(ne=>{v.current===y&&w({kind:"commit",commit:c,files:P,filesReady:!0,selectedPath:N.path,diff:ne.ok?{kind:"ready",diff:ne.diff}:{kind:"error",code:ne.error.code}})},()=>{v.current===y&&w({kind:"commit",commit:c,files:P,filesReady:!0,selectedPath:N.path,diff:{kind:"error",code:"unreadable"}})})},()=>{v.current===y&&w({kind:"commit",commit:c,files:[],filesReady:!0,diff:{kind:"error",code:"unreadable"}})})},[r]),l=(0,u.useCallback)(d=>{if(f===void 0||f===""||R.kind!=="commit"||R.commit===void 0)return;let c=R.commit;v.current+=1;let y=v.current;w({...R,selectedPath:d,diff:{kind:"loading",path:d}}),r.loadDiff(f,`${c.hash}^`,c.hash,d).then(k=>{v.current===y&&w({...R,selectedPath:d,diff:k.ok?{kind:"ready",diff:k.diff}:{kind:"error",code:k.error.code}})},()=>{v.current===y&&w({...R,selectedPath:d,diff:{kind:"error",code:"unreadable"}})})},[R,r,f]);(0,u.useEffect)(()=>{if(f===void 0||f===""){A.current+=1,v.current+=1,j.current=f,b({kind:"idle"}),$(void 0),H(void 0),w({kind:"none"}),delete o.base,delete o.head,delete o.selectedCommit,delete o.selectedFile,o.tab="commits",_.current=void 0,B.current=!1;return}if(j.current!==f){j.current=f,v.current+=1,I("commits"),F(void 0),K(void 0),w({kind:"none"}),delete o.base,delete o.head,delete o.selectedCommit,delete o.selectedFile,o.tab="commits",_.current=void 0,B.current=!1,Q(f,void 0);return}Q(f,E===void 0||D===void 0?void 0:{base:E,head:D})},[f,re,Q]);let g=(0,u.useCallback)(d=>{v.current+=1,_.current=void 0,B.current=!1,delete o.selectedCommit,delete o.selectedFile,F(void 0),K(void 0),w({kind:"none"}),$(d.base),H(d.head),q(c=>c+1)},[o]);(0,u.useEffect)(()=>{let d=a.initialPair;d!==void 0&&(a.onFocusConsumed?.(),g(d))},[a.initialPair,a.onFocusConsumed,g]),(0,u.useEffect)(()=>{X.current!==null&&(X.current.scrollTop=0)},[R.kind==="file"?R.diff.path:"",R.kind==="commit"?R.selectedPath??"":"",R.kind]);let m=C.kind==="ready"?C.compare:void 0,T=C.kind==="ready"?C.listing:void 0,M=T?.root??"",ze=(0,u.useMemo)(()=>pe(),[]),[fe,Ct]=(0,u.useState)(()=>Ze(ze)),[J,Pe]=(0,u.useState)(!1),Ae=(0,u.useRef)(null),Ie=(0,u.useRef)(!1);(0,u.useEffect)(()=>{if(T!==void 0&&Ae.current!==M){if(Ae.current=M,Ie.current){ke(pe(),Te,M,J);return}Pe(ut(pe(),Te,M))}},[T,M,J]);let _e=(0,u.useCallback)(()=>{Ie.current=!0;let d=!J;T!==void 0&&ke(pe(),Te,M,d),Pe(d)},[T,J,M]),Oe=i.collapseSidebar??"Collapse the list",He=i.expandSidebar??"Expand the list",Et=i.exit??"Back to history",G=m===void 0?void 0:xt(m),U=m===void 0?[]:gt(m.commits.commits),W=m===void 0?[]:Se(m.files.files),oe=T===void 0?[]:ft(T,{current:[E??"",D??""]}),St=m!==void 0&&U.length===0&&W.length===0,Ke=(d,c)=>{v.current+=1,_.current=void 0,delete o.selectedCommit,delete o.selectedFile,F(void 0),K(void 0),w({kind:"none"}),d==="base"?$(c):H(c),q(y=>y+1)},Rt=()=>{E===void 0||D===void 0||(v.current+=1,_.current=void 0,delete o.selectedCommit,delete o.selectedFile,F(void 0),K(void 0),w({kind:"none"}),$(D),H(E),q(d=>d+1))},Nt=()=>{f===void 0||f===""||E===void 0||D===void 0||(v.current+=1,w({kind:"none"}),q(d=>d+1))},ee=(d,c)=>{if(d==="commits"){o.selectedCommit=c,F(c);let k=U.find(h=>h.hash===c);if(k!==void 0){if(f===void 0||f===""){v.current+=1,w({kind:"commit",commit:k,files:[],filesReady:!1,diff:{kind:"idle"}});return}s(f,k)}return}if(o.selectedFile=c,K(c),f===void 0||f===""||E===void 0||D===void 0)return;let y=m===void 0?{base:E,head:D}:{base:m.reading.base.hash,head:m.reading.head.hash};ie(f,y,c,W.find(k=>k.path===c))};(0,u.useEffect)(()=>{let d=_.current;if(!(d===void 0||m===void 0)){if(_.current=void 0,d.tab==="commits"&&d.commit!==void 0&&U.some(c=>c.hash===d.commit)){ee("commits",d.commit);return}d.tab==="files"&&d.file!==void 0&&W.some(c=>c.path===d.file)&&ee("files",d.file)}},[m,U,W,ee]);let ge=z==="commits"?U:W,Be=U.some(d=>d.hash===V)?V:U[0]?.hash,Ue=W.some(d=>d.path===te)?te:W[0]?.path,We=()=>{let d=Z.current?.clientHeight??0,y=Z.current?.querySelector(".gx-compare-rows > *")?.getBoundingClientRect().height??0;return d>0&&y>0?Ye(d,y):10},de=d=>{if(ge.length===0)return;let c=z==="commits"?U.findIndex(N=>N.hash===Be):W.findIndex(N=>N.path===Ue),y=Math.min(ge.length-1,Math.max(0,(c<0?0:c)+d)),k=ge[y];if(k===void 0)return;let h=z==="commits"?k.hash:k.path;z==="commits"?(o.selectedCommit=h,F(h)):(o.selectedFile=h,K(h));let P=z==="commits"?`[data-testid="commit-row"][data-hash="${CSS.escape(h)}"]`:`[data-testid="file-row"][data-path="${CSS.escape(h)}"]`;document.querySelector(P)?.focus()},$e=(d,c)=>{if(d.key==="Enter"||d.key===" "){d.preventDefault(),ee(z,c);return}if(d.key==="ArrowDown"){d.preventDefault(),de(1);return}if(d.key==="ArrowUp"){d.preventDefault(),de(-1);return}let y=d.altKey||d.ctrlKey||d.metaKey||d.shiftKey;if(d.key==="PageDown"&&!y){d.preventDefault(),de(We());return}d.key==="PageUp"&&!y&&(d.preventDefault(),de(-We()))},Ve=d=>{p?.(d)},Tt=d=>{S(d)},Ge=d=>{d!==z&&(v.current+=1,o.tab=d,I(d),w({kind:"none"}))};return(0,n.jsxs)("div",{"data-testid":"git-compare","data-conversation-composer-overlay":"",children:[(0,n.jsxs)("div",{className:"gx-compare-bar","data-rm":"bar",children:[(0,n.jsxs)("label",{className:"gx-compare-field","data-rm":"base-field",children:[(0,n.jsx)("span",{className:"gx-compare-label","data-rm":"base-label",children:i.baseLabel}),(0,n.jsx)("select",{className:"gx-compare-select","data-rm":"base",value:E??"",onChange:d=>Ke("base",d.target.value),disabled:oe.length===0,children:oe.map(d=>(0,n.jsx)("option",{value:d.name,children:d.name},`base:${d.name}`))})]}),(0,n.jsx)("button",{type:"button",className:"gx-btn gx-compare-swap","data-rm":"swap","aria-label":i.swap,title:i.swap,onClick:Rt,disabled:E===void 0||D===void 0,children:"\u21C4"}),(0,n.jsxs)("label",{className:"gx-compare-field","data-rm":"head-field",children:[(0,n.jsx)("span",{className:"gx-compare-label","data-rm":"head-label",children:i.headLabel}),(0,n.jsx)("select",{className:"gx-compare-select","data-rm":"head",value:D??"",onChange:d=>Ke("head",d.target.value),disabled:oe.length===0,children:oe.map(d=>(0,n.jsx)("option",{value:d.name,children:d.name},`head:${d.name}`))})]}),(0,n.jsx)("span",{className:"gx-compare-spacer"}),m===void 0||G===void 0?null:(0,n.jsxs)("div",{className:"gx-head-meta gx-compare-reading","data-rm":"summary",children:[(0,n.jsx)("span",{"data-rm":"ahead",children:Y(i.ahead,{count:String(G.ahead)})}),(0,n.jsx)("span",{"data-rm":"behind",children:Y(i.behind,{count:String(G.behind)})}),(0,n.jsx)("span",{className:"gx-compare-dot","aria-hidden":"true",children:"\xB7"}),(0,n.jsx)("span",{"data-rm":"files-count",children:Y(i.filesCount,{count:String(G.files)})}),(0,n.jsxs)("span",{"data-rm":"lines",children:[(0,n.jsxs)("span",{className:"gx-add","data-rm":"stat-add",children:["+",G.additions]})," ",(0,n.jsxs)("span",{className:"gx-del","data-rm":"stat-del",children:["\u2212",G.deletions]})]}),G.truncatedCommitList?(0,n.jsx)("span",{className:"gx-compare-truncated","data-rm":"commits-truncated",children:i.commitsTruncated}):null]}),(0,n.jsx)("button",{type:"button",className:"gx-btn","data-rm":"refresh","aria-label":i.refresh,title:i.refresh,onClick:Nt,disabled:E===void 0||D===void 0,children:"\u21BB"}),(0,n.jsx)("button",{type:"button",className:"gx-btn","data-rm":"exit",onClick:x,children:Et})]}),C.kind==="idle"?(0,n.jsx)(O,{title:i.empty,description:i.emptyHint,attribute:"empty"}):null,C.kind==="loading"?(0,n.jsx)("div",{className:"gx-skeleton","data-rm":"loading",children:i.loading}):null,C.kind==="error"?(0,n.jsx)(O,{title:Fe(C.code,i),attribute:"error"}):null,m!==void 0&&G!==void 0?(0,n.jsxs)("div",{className:"gx-compare-body","data-sidebar":J?"collapsed":"open",style:fe===null?void 0:{"--gx-left-col":`${fe}px`},children:[J?(0,n.jsx)("div",{className:"gx-sidebar-rail","data-testid":"compare-sidebar-rail",children:(0,n.jsx)("button",{type:"button",className:"gx-btn","data-testid":"compare-sidebar-expand",title:He,"aria-label":He,"aria-expanded":"false",onClick:_e,children:"\xBB"})}):(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("section",{className:"gx-pane",children:[(0,n.jsxs)("header",{className:"gx-pane-head",children:[(0,n.jsxs)("div",{className:"gx-compare-tabs",role:"tablist",children:[(0,n.jsx)("button",{type:"button",role:"tab",className:"gx-compare-tab","data-rm":"tab-commits","data-testid":"compare-tab-commits","aria-selected":z==="commits",onClick:()=>Ge("commits"),children:i.tabCommits}),(0,n.jsx)("button",{type:"button",role:"tab",className:"gx-compare-tab","data-rm":"tab-files","data-testid":"compare-tab-files","aria-selected":z==="files",onClick:()=>Ge("files"),children:i.tabFiles})]}),(0,n.jsx)("span",{className:"gx-spacer"}),(0,n.jsx)("span",{className:"gx-pane-actions",children:(0,n.jsx)("button",{type:"button",className:"gx-btn","data-testid":"compare-sidebar-collapse",title:Oe,"aria-label":Oe,"aria-expanded":"true",onClick:_e,children:"\xAB"})})]}),(0,n.jsx)("div",{className:"gx-scroll","data-rm":"list",tabIndex:0,"data-page-keys":"bare",ref:Z,children:(0,n.jsx)("div",{className:"gx-compare-rows","data-rm":"rows",role:"listbox","aria-label":z==="commits"?i.tabCommits:i.tabFiles,children:z==="commits"?U.map(d=>(0,n.jsx)(Yt,{commit:d,selected:d.hash===Be,onSelect:c=>ee("commits",c),onKey:$e},d.hash)):W.map(d=>(0,n.jsx)(qt,{file:d,strings:i,selected:d.path===Ue,onSelect:c=>ee("files",c),onKey:$e,...p===void 0?{}:{onOpenInFiles:Ve},...L===void 0?{}:{onMenu:L}},d.path))})})]}),(0,n.jsx)(jt,{width:fe,storage:ze,label:i.resizeHint??"Resize the list",onWidth:Ct})]}),St?(0,n.jsx)(O,{title:i.noDifference,attribute:"no-difference"}):(0,n.jsx)(Zt,{phase:R,strings:i,bodyRef:X,onSelectCommitFile:l,...p===void 0?{}:{onOpenInFiles:Ve},onOpenInGit:Tt})]}):null]})}}

    return module.exports.default ?? module.exports;
  }
});
