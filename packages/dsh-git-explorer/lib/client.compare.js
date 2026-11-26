window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  chunk: "client.compare.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var ge=Object.defineProperty;var Et=Object.getOwnPropertyDescriptor;var St=Object.getOwnPropertyNames;var Rt=Object.prototype.hasOwnProperty;var Nt=(e,t)=>{for(var a in t)ge(e,a,{get:t[a],enumerable:!0})},Lt=(e,t,a,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of St(t))!Rt.call(e,i)&&i!==a&&ge(e,i,{get:()=>t[i],enumerable:!(r=Et(t,i))||r.enumerable});return e};var Tt=e=>Lt(ge({},"__esModule",{value:!0}),e);var qt={};Nt(qt,{createCompareSurface:()=>xt,ensureStyles:()=>de});module.exports=Tt(qt);var u=require("react");var $e="data-dsh-compare",Ft=`[data-testid="git-compare"] {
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

`;function de(e=typeof document>"u"?void 0:document){if(e===void 0)return;let t=e.querySelector(`style[${$e}]`);if(t!==null)return t;let a=e.createElement("style");return a.setAttribute($e,""),a.textContent=Ft,e.head.append(a),a}var Ve="git-explorer";var he="git-explorer.leftColumnWidth";function zt(e){return Math.min(560,Math.max(240,e))}function Ge(e){if(e==null)return null;let t;try{t=e.getItem(he)}catch{return null}if(t===null)return null;let a=Number(t);return!Number.isFinite(a)||a<240||a>560?null:a}function Ye(e,t){let a=Math.round(zt(t));if(e!=null)try{e.setItem(he,String(a))}catch{}return a}function qe(e){if(e!=null)try{e.removeItem(he)}catch{}}function je(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let a=Math.abs(e);if(a===0)return 0;let r=a<=t?a/t/(1+a/t):1/(1+t/a),i=t*r;return(!Number.isFinite(i)||i>=t)&&(i=Dt(t)),e<0?-i:i}function Xe(e){switch(e){case"pane":return 16;case"column":return 8;case"height":return 12}}function Dt(e){let t=e*(1-Number.EPSILON);return t<e?t:e>Number.MIN_VALUE?e-Number.MIN_VALUE:0}var Pt={value:0,elastic:0,overdraft:0};function Qe(e){let t=null;return{move(a){if(t!==null)return{...Pt};let r=Ze(a,e.bounds),i=a-r;return{value:r,overdraft:i,elastic:je(i,e.limit??16)}},finish(a){return t!==null||(t=It(a,e.base)?{kind:"restore"}:{kind:"commit",value:Ze(a,e.bounds)}),t},cancel(){return t!==null||(t={kind:"cancel"}),t}}}function It(e,t){return Math.round(e)===Math.round(t)}function Ze(e,t){return Math.min(Math.max(e,t.min),t.max)}function Je(e,t,a){if(t)return null;switch(e){case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};case"ArrowLeft":return a==="x"?{kind:"nudge",delta:-16}:null;case"ArrowRight":return a==="x"?{kind:"nudge",delta:16}:null;case"ArrowUp":return a==="y"?{kind:"nudge",delta:-16}:null;case"ArrowDown":return a==="y"?{kind:"nudge",delta:16}:null;default:return null}}var xe="data-dsh-resize-handle",At=`
[data-dsh-resize-handle]{--dsh-resize-elastic:0px;}
[data-dsh-resize-handle][data-dsh-resize-axis="x"]{transform:translate3d(var(--dsh-resize-elastic),0,0);}
[data-dsh-resize-handle][data-dsh-resize-axis="y"]{transform:translate3d(0,var(--dsh-resize-elastic),0);}
@media (prefers-reduced-motion: reduce){[data-dsh-resize-handle]{transform:none !important;}}
@media print{[data-dsh-resize-handle]{transform:none !important;}}
`,se=Symbol.for("dsh-resize.style-references");function et(e){let t=e.head.querySelector("style[data-dsh-resize-style]");t===null&&(t=e.createElement("style"),t.setAttribute("data-dsh-resize-style",""),t.textContent=At,e.head.append(t));let a=t;a[se]=(a[se]??0)+1;let r=!1;return()=>{if(r)return;r=!0;let i=(a[se]??1)-1;a[se]=i,i===0&&a.remove()}}var ce=new WeakMap,be="--dsh-resize-elastic",Mt="(prefers-reduced-motion: reduce)",_t=220;function te(e){let t=e.pointerId;return typeof t=="number"?t:null}function tt(e,t){return Math.min(Math.max(e,t.min),t.max)}function ye(e,t){return t==="x"?e.clientX:e.clientY}function le(e,t,a=16){if(e!==null&&typeof e.requestAnimationFrame=="function"){let i=e.requestAnimationFrame(t);return{cancel:()=>{typeof e.cancelAnimationFrame=="function"&&e.cancelAnimationFrame(i)}}}let r=setTimeout(()=>t(at(e)),a);return{cancel:()=>clearTimeout(r)}}function at(e){return e!==null&&typeof e.performance?.now=="function"?e.performance.now():Date.now()}function Ot(e,t){let a=ce.get(e);a===void 0&&(a={total:0,x:0,y:0},ce.set(e,a)),a.total+=1,a[t]+=1,e.body?.classList.add("dsh-resize-dragging",`dsh-resize-${t}`)}function nt(e,t){let a=ce.get(e);if(a===void 0)return;a.total=Math.max(0,a.total-1),a[t]=Math.max(0,a[t]-1);let r=e.body;a.total===0&&r?.classList.remove("dsh-resize-dragging"),a[t]===0&&r?.classList.remove(`dsh-resize-${t}`),a.total===0&&ce.delete(e)}function rt(e,t){let a=e.ownerDocument,r=a.defaultView,i=et(a),o=null,m=null,E=null,b=null,p=null,w=0,C=!1;e.setAttribute(xe,""),e.setAttribute("data-dsh-resize-axis",t.axis),e.setAttribute("role","separator"),e.setAttribute("aria-orientation",t.axis==="x"?"vertical":"horizontal"),e.setAttribute("aria-label",t.label),I();function S(){if(r===null||typeof r.matchMedia!="function")return!1;try{return r.matchMedia(Mt).matches}catch{return!1}}function z(s){let l=S()?0:s;if(w=l,t.onElastic!==void 0){t.onElastic(l);return}e.style.setProperty(be,`${l}px`)}function T(){b?.cancel(),b=null,w=0,t.onElastic?.(0),e.style.setProperty(be,"0px")}function H(){b?.cancel(),b=null,(w!==0||e.style.getPropertyValue(be)!=="")&&z(0)}function L(){let s=w;if(s===0||S()){z(0);return}b?.cancel();let l=at(r),f,g=_=>{if(b!==f)return;let P=Math.min(1,Math.max(0,(_-l)/_t));if(P>=1){b=null,z(0);return}z(s*(1-P)**3),f=le(r,g),b=f};f=le(r,g),b=f}function J(){let s=t.bounds();return{min:t.valuemin??s.min,max:t.valuemax??s.max}}function I(){let s=J();e.setAttribute("aria-valuemin",String(s.min)),e.setAttribute("aria-valuemax",String(s.max)),A(void 0,s)}function D(){C||p!==null||(p=le(r,()=>{p=null,C||I()},0))}function A(s,l=J()){let f=s===void 0?o?.previewValue??t.value():s;e.setAttribute("aria-valuenow",String(tt(f??t.measure(),l)))}function B(s,l){return s.base+s.direction*(l-s.startPosition)}function N(s,l){let f=B(s,l),g=s.session.move(f);s.previewValue=g.value,A(g.value),t.preview(g.value),z(g.elastic*s.direction)}function v(){E?.cancel(),E=null,m=null}function pe(){let s=o,l=m;m=null,!(s===null||l===null)&&N(s,l)}function G(s){if(typeof e.releasePointerCapture=="function")try{e.releasePointerCapture(s.pointerId)}catch{}}function W(s){let l=o;if(l===null||te(s)!==l.pointerId)return;v();let f=ye(s,l.axis);N(l,f);let g=l.session.finish(B(l,f));o=null,nt(a,l.axis),G(l),g.kind==="commit"?(t.commit(g.value),A(g.value)):(t.restore(l.rest),A()),D(),L()}function y(s){let l=o;l!==null&&(v(),o=null,l.session.cancel(),nt(a,l.axis),G(l),t.restore(l.rest),A(),D(),s&&L())}function q(s){if(C||s.button!==0||o!==null||t.disabled?.()===!0)return;let l=te(s);if(l===null||(s.preventDefault(),typeof e.setPointerCapture!="function"))return;try{e.setPointerCapture(l)}catch{return}H();let f=t.measure(),g=t.value(),_=t.bounds(),P=f===0?g??_.min:f;o={pointerId:l,startPosition:ye(s,t.axis),base:P,direction:t.direction??1,axis:t.axis,previewValue:null,rest:g,session:Qe({base:P,rest:g,bounds:_,limit:t.limit??Xe("pane")})},Ot(a,t.axis)}function j(s){let l=o;if(l===null||te(s)!==l.pointerId||(m=ye(s,l.axis),E!==null))return;let f;f=le(r,()=>{E===f&&(E=null,pe())}),E=f}function K(s){W(s)}function M(s){let l=o;l===null||te(s)!==l.pointerId||y(!0)}function X(s){let l=o;l===null||te(s)!==l.pointerId||y(!0)}function ne(s){C||o===null||s.key!=="Escape"||(s.preventDefault(),s.stopPropagation(),y(!0))}function ae(s){if(C||s.isComposing||s.keyCode===229||o!==null)return;let l=s.altKey||s.ctrlKey||s.metaKey||s.shiftKey,f=Je(s.key,l,t.axis);if(f===null)return;if(s.preventDefault(),s.stopPropagation(),f.kind==="reset"){t.onReset?.(),A(),D();return}let g=t.bounds(),_=t.direction??1,P=f.kind==="min"?_===1?g.min:g.max:f.kind==="max"?_===1?g.max:g.min:tt(t.measure()+f.delta*_,g);t.commit(P),A(P),D()}function re(){C||(t.onReset?.(),A(),D())}return e.addEventListener("pointerenter",I),e.addEventListener("focus",I),e.addEventListener("pointerdown",q),e.addEventListener("pointermove",j),e.addEventListener("pointerup",K),e.addEventListener("pointercancel",M),e.addEventListener("lostpointercapture",X),e.addEventListener("keydown",ae),e.addEventListener("dblclick",re),r?.addEventListener("keydown",ne,!0),r?.addEventListener("resize",I),()=>{C||(C=!0,e.removeEventListener("pointerenter",I),e.removeEventListener("focus",I),e.removeEventListener("pointerdown",q),e.removeEventListener("pointermove",j),e.removeEventListener("pointerup",K),e.removeEventListener("pointercancel",M),e.removeEventListener("lostpointercapture",X),e.removeEventListener("keydown",ae),e.removeEventListener("dblclick",re),r?.removeEventListener("keydown",ne,!0),r?.removeEventListener("resize",I),p?.cancel(),p=null,v(),o!==null&&y(!1),H(),T(),e.removeAttribute(xe),e.removeAttribute("data-dsh-resize-axis"),i())}}function it(e,t){return`dsh-${e}.sidebar-collapsed.${t}`}function ot(e,t,a){if(e==null)return!1;try{return e.getItem(it(t,a))==="1"}catch{return!1}}function ve(e,t,a,r){if(e==null)return;let i=it(t,a);try{r?e.setItem(i,"1"):e.removeItem(i)}catch{}}var dt={branch:0,remote:1,tag:2};function lt(e,t={}){let a=e.refs.map(i=>({name:i.name,kind:i.kind,isDefault:i.isDefault})),r=new Set(a.map(i=>i.name));for(let i of t.current??[])i===""||r.has(i)||(r.add(i),a.push({name:i,kind:"branch",isDefault:!1}));return a.sort((i,o)=>{let m=dt[i.kind]-dt[o.kind];return m!==0?m:i.name<o.name?-1:i.name>o.name?1:0})}function ke(e){let t=e.refs.find(i=>i.kind==="branch")?.name,a=e.defaultBase??t??"HEAD",r=e.head.kind==="branch"?e.head.ref:"HEAD";return a===r?{base:a,head:"HEAD"}:{base:a,head:r}}function ct(e){return[...e]}function we(e){switch(e){case"added":return"A";case"modified":return"M";case"deleted":return"D";case"renamed":return"R";case"copied":return"C";case"type-changed":return"T";default:return"?"}}function ue(e){if(e.binary)return{additions:null,deletions:null,note:"binary"};if(e.status==="unknown")return{additions:null,deletions:null,note:"unknown"};let t=e.additions!==null&&e.additions>0?e.additions:null,a=e.deletions!==null&&e.deletions>0?e.deletions:null;return{additions:t,deletions:a,note:null}}function ut(e){let t=[];return e.additions!==null&&t.push(`+${String(e.additions)}`),e.deletions!==null&&t.push(`\u2212${String(e.deletions)}`),t.join(" ")}function Ce(e){let t=e.lastIndexOf("/");return t<0?{dir:"",name:e}:{dir:e.slice(0,t+1),name:e.slice(t+1)}}function Ee(e){let t=a=>(a.additions??0)+(a.deletions??0);return[...e].sort((a,r)=>{let i=t(r)-t(a);return i!==0?i:a.path<r.path?-1:a.path>r.path?1:0})}function mt(e){return{ahead:e.reading.ahead,behind:e.reading.behind,files:e.files.summary.files,additions:e.files.summary.additions,deletions:e.files.summary.deletions,commits:e.commits.commits.length,truncatedCommitList:e.commits.truncated}}function Ht(e){let t=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?t:`${t} ${e.heading}`}function Bt(e){return e==="add"?"+":e==="del"?"\u2212":" "}function st(e,t,a,r){return{kind:"line",key:`${String(t??"x")}:${String(a??"x")}`,lineKind:e,oldLine:t,newLine:a,sign:Bt(e),text:r}}function pt(e){if(e.kind==="binary")return[];if(e.kind==="deleted")return e.lines.map((a,r)=>st("del",r+1,null,a));let t=[];for(let a of e.hunks){t.push({kind:"hunk",header:Ht(a)});for(let r of a.lines)t.push(st(r.kind,r.oldLine,r.newLine,r.text))}return t}function Se(e){return e.path}function ft(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function Y(e,t){return e.replace(/\{(\w+)\}/gu,(a,r)=>t[r]??a)}var n=require("react/jsx-runtime"),Ne=Ve,Wt=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;function me(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Le(e,t){switch(e){case"added":return t.statusAdded;case"modified":return t.statusModified;case"deleted":return t.statusDeleted;case"renamed":return t.statusRenamed;case"copied":return t.statusCopied;case"type-changed":return t.statusTypeChanged;default:return t.statusUnknown}}function Te(e,t){switch(e){case"not-a-repo":return t.errorNotARepo;case"invalid-ref":return t.errorInvalidRef;case"no-merge-base":return t.errorNoMergeBase;case"no-session":return t.errorNoSession;case"too-large":return t.errorTooLarge;case"unreadable":return t.errorUnreadable;case"bad-request":return t.errorBadRequest;default:return t.errorUnknown}}function Fe(e,t){return e==="binary"?t.markBinary:e==="unknown"?t.markUnknown:null}function Kt({commit:e,selected:t,onSelect:a,onKey:r}){return(0,n.jsxs)("div",{className:"gx-compare-commit","data-testid":"commit-row","data-hash":e.hash,"data-selected":t?"true":"false",role:"option","aria-selected":t,tabIndex:t?0:-1,onClick:()=>a(e.hash),onKeyDown:i=>r(i,e.hash),children:[(0,n.jsx)("span",{className:"gx-compare-hash","data-rm":"commit-short",children:e.short}),(0,n.jsx)("span",{className:"gx-compare-subject","data-rm":"commit-subject",children:e.subject}),(0,n.jsxs)("span",{className:"gx-compare-meta","data-rm":"commit-meta",children:[e.author," \xB7 ",e.date]})]})}function ze({churn:e}){let t=ut(e).split(" "),a=e.additions===null?void 0:t[0],r=e.deletions===null?void 0:t[e.additions===null?0:1];return(0,n.jsxs)(n.Fragment,{children:[a===void 0?null:(0,n.jsx)("span",{className:"gx-add",children:a}),a===void 0||r===void 0?null:" ",r===void 0?null:(0,n.jsx)("span",{className:"gx-del",children:r})]})}function Ut({file:e,strings:t,selected:a,onSelect:r,onKey:i,onOpenInFiles:o}){let m=Ce(e.path),E=ue(e),b=Fe(E.note,t),p=e.status==="deleted",w=e.oldPath===void 0?void 0:`${e.oldPath} \u2192 ${e.path}`;return(0,n.jsxs)("div",{className:"gx-file gx-compare-file","data-testid":"file-row","data-path":e.path,"data-status":e.status,"data-deleted":p?"true":void 0,"data-selected":a?"true":"false",role:"option","aria-selected":a,tabIndex:a?0:-1,title:w,"aria-label":w,onClick:()=>r(e.path),onKeyDown:C=>i(C,e.path),children:[(0,n.jsx)("span",{className:"gx-badge","data-rm":"mark","data-status":e.status,title:Le(e.status,t),children:we(e.status)}),(0,n.jsxs)("span",{className:"gx-file-name","data-rm":"path",children:[m.dir===""?null:(0,n.jsx)("span",{className:"gx-file-dir",children:m.dir}),(0,n.jsx)("span",{"data-rm":"path-name",children:m.name})]}),(0,n.jsx)("span",{className:"gx-file-stats","data-rm":"churn","data-note":E.note??void 0,children:b??(0,n.jsx)(ze,{churn:E})}),o===void 0?null:(0,n.jsx)("button",{type:"button",className:"gx-btn gx-compare-open","data-rm":"open-in-files","aria-label":t.openInFiles,title:t.openInFiles,onClick:C=>{C.stopPropagation(),o(e.path)},children:"\u2197"})]})}function $t(e){let t=(0,u.useRef)(null),a=(0,u.useRef)(e);a.current=e;let r=(0,u.useRef)(void 0),i=(0,u.useRef)(null);if(i.current===null){let o=()=>a.current;i.current={axis:"x",direction:1,bounds:()=>({min:240,max:560}),measure:()=>{r.current=o().width;let m=t.current?.previousElementSibling,E=m instanceof HTMLElement?m.getBoundingClientRect().width:0;return E===0?o().width??240:E},value:()=>o().width,preview:m=>o().onWidth(m),commit:m=>{let E=o();E.onWidth(Ye(E.storage,m)),r.current=void 0},restore:m=>{o().onWidth(m),r.current=void 0},onReset:()=>{let m=o();qe(m.storage),m.onWidth(null),r.current=void 0},disabled:Wt,label:e.label,valuemin:240,valuemax:560}}return(0,u.useEffect)(()=>{let o=t.current,m=i.current;if(!(o===null||m===null))return rt(o,m)},[]),(0,n.jsx)("div",{ref:t,className:"gx-pane-handle",title:e.label,tabIndex:0,"data-testid":"compare-pane-handle"})}function O(e){let t=e.attribute===void 0?{}:{"data-rm":e.attribute};return(0,n.jsxs)("div",{className:e.compact===!0?"gx-empty gx-compare-notice":"gx-empty gx-compare-state",role:"note",...t,children:[(0,n.jsx)("strong",{children:e.title}),e.description===void 0?null:(0,n.jsx)("span",{children:e.description}),e.action===void 0?null:(0,n.jsx)("button",{type:"button",className:"gx-btn",onClick:e.action.onAction,children:e.action.label})]})}function Vt({phase:e,strings:t,onOpenInFiles:a,onOpenInGit:r}){if(e.kind==="file"){let i=e.file,o=i===void 0?void 0:ue(i),m=o===void 0?null:Fe(o.note,t);return(0,n.jsxs)("div",{className:"gx-detail-head",children:[(0,n.jsx)("span",{className:"gx-compare-title","data-rm":"detail-file-name",children:Se(e.diff)}),i===void 0?null:(0,n.jsx)("span",{className:"gx-compare-status",children:Le(i.status,t)}),o===void 0?null:(0,n.jsx)("span",{className:"gx-compare-total","data-rm":"detail-churn",children:m??(0,n.jsx)(ze,{churn:o})}),a===void 0?null:(0,n.jsx)("button",{type:"button",className:"gx-btn","data-rm":"open-in-files",onClick:()=>a(Se(e.diff)),children:t.openInFiles})]})}return e.kind==="commit"?(0,n.jsxs)("div",{className:"gx-detail-head",children:[(0,n.jsx)("span",{className:"gx-compare-title","data-rm":"detail-file-name",children:e.commit.short}),r===void 0?null:(0,n.jsx)("button",{type:"button",className:"gx-btn","data-rm":"open-in-git",onClick:()=>r(e.commit.hash),children:t.openInGit})]}):null}function Gt({phase:e,strings:t,bodyRef:a,onOpenInFiles:r,onOpenInGit:i,onSelectCommitFile:o}){return(0,n.jsxs)("div",{className:"gx-detail gx-compare-detail","data-rm":"detail",children:[(0,n.jsx)(Vt,{phase:e,strings:t,...r===void 0?{}:{onOpenInFiles:r},...i===void 0?{}:{onOpenInGit:i}}),(0,n.jsxs)("div",{className:"gx-detail-body","data-rm":"detail-body",ref:a,children:[e.kind==="none"?(0,n.jsx)(O,{title:t.detailEmpty,attribute:"detail-empty"}):null,e.kind==="loading"?(0,n.jsx)("p",{className:"gx-compare-note","data-rm":"detail-loading",children:t.loading}):null,e.kind==="error"?(0,n.jsx)(O,{title:Te(e.code,t),attribute:"detail-error",compact:!0}):null,e.kind==="commit"?(0,n.jsx)(Yt,{commit:e.commit,files:e.files,filesReady:e.filesReady,diff:e.diff,strings:t,onSelectFile:o,...e.selectedPath===void 0?{}:{selectedPath:e.selectedPath},...r===void 0?{}:{onOpenInFiles:r}}):null,e.kind==="file"?(0,n.jsx)(ht,{diff:e.diff,strings:t}):null]})]})}function Yt({commit:e,files:t,filesReady:a,selectedPath:r,diff:i,strings:o,onSelectFile:m,onOpenInFiles:E}){return(0,n.jsxs)("div",{"data-testid":"commit-detail",children:[(0,n.jsxs)("div",{className:"gx-compare-meta-block",children:[(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitHash}),(0,n.jsx)("span",{className:"gx-compare-kv-value","data-rm":"commit-detail-value",children:e.hash})]}),(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitSubject}),(0,n.jsx)("span",{className:"gx-compare-kv-value",children:e.subject})]}),(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitAuthor}),(0,n.jsx)("span",{className:"gx-compare-kv-value",children:e.author})]}),(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitDate}),(0,n.jsx)("span",{className:"gx-compare-kv-value",children:e.date})]}),e.refs===void 0?null:(0,n.jsxs)("div",{className:"gx-compare-kv",children:[(0,n.jsx)("span",{className:"gx-compare-kv-label",children:o.commitRefs}),(0,n.jsx)("span",{className:"gx-compare-kv-value",children:e.refs})]})]}),a?(0,n.jsxs)("div",{className:"gx-compare-files",children:[(0,n.jsx)("div",{className:"gx-compare-files-title",children:Y(o.commitFiles,{count:String(t.length)})}),t.length===0?null:(0,n.jsx)("div",{className:"gx-compare-files-list",role:"listbox","aria-label":Y(o.commitFiles,{count:String(t.length)}),children:t.map(b=>{let p=Ce(b.path),w=ue(b),C=Fe(w.note,o),S=b.path===r;return(0,n.jsxs)("button",{type:"button",className:"gx-file gx-compare-file","data-testid":"commit-file-row","data-path":b.path,"data-status":b.status,"data-deleted":b.status==="deleted"?"true":void 0,"data-selected":S?"true":"false",role:"option","aria-selected":S,onClick:()=>m(b.path),children:[(0,n.jsx)("span",{className:"gx-badge","data-rm":"mark","data-status":b.status,title:Le(b.status,o),children:we(b.status)}),(0,n.jsxs)("span",{className:"gx-file-name","data-rm":"path",children:[p.dir===""?null:(0,n.jsx)("span",{className:"gx-file-dir",children:p.dir}),(0,n.jsx)("span",{"data-rm":"path-name",children:p.name})]}),(0,n.jsx)("span",{className:"gx-file-stats","data-rm":"churn","data-note":w.note??void 0,children:C??(0,n.jsx)(ze,{churn:w})})]},b.path)})})]}):(0,n.jsx)("p",{className:"gx-compare-note","data-rm":"detail-loading",children:o.loading}),i.kind==="idle"?null:(0,n.jsxs)("div",{className:"gx-compare-commit-diff",children:[i.kind==="loading"?(0,n.jsx)("p",{className:"gx-compare-note","data-rm":"detail-loading",children:o.loading}):null,i.kind==="root"?(0,n.jsx)(O,{title:o.commitRoot,attribute:"detail-empty",compact:!0}):null,i.kind==="empty"?(0,n.jsx)(O,{title:o.commitEmpty,attribute:"detail-empty",compact:!0}):null,i.kind==="error"?(0,n.jsx)(O,{title:Te(i.code,o),attribute:"detail-error",compact:!0}):null,i.kind==="ready"?(0,n.jsx)(ht,{diff:i.diff,strings:o}):null]})]})}function ht({diff:e,strings:t}){if(e.kind==="binary"){let r=e.bytes===null?t.detailUnknownSize:ft(e.bytes);return(0,n.jsx)(O,{title:Y(t.detailBinary,{size:r}),attribute:"detail-binary",compact:!0})}let a=pt(e);return(0,n.jsxs)("div",{"data-rm":"detail-file",children:[e.kind==="text"&&e.truncated?(0,n.jsx)(O,{title:t.detailTruncated,attribute:"detail-truncated",compact:!0}):null,(0,n.jsx)("div",{className:"gx-compare-diff","data-rm":"diff",children:a.map(r=>r.kind==="hunk"?(0,n.jsx)("div",{className:"gx-compare-hunk","data-rm":"diff-hunk",children:r.header},`hunk:${r.header}`):(0,n.jsxs)("div",{className:"gx-compare-line","data-rm":"diff-line","data-kind":r.lineKind,children:[(0,n.jsx)("span",{className:"gx-compare-old","data-rm":"diff-old",children:r.oldLine??""}),(0,n.jsx)("span",{className:"gx-compare-new","data-rm":"diff-new",children:r.newLine??""}),(0,n.jsx)("span",{className:"gx-compare-sign","data-rm":"diff-sign",children:r.sign}),(0,n.jsx)("span",{className:"gx-compare-text","data-rm":"diff-text",children:r.text})]},r.key))})]})}function xt(e={}){return(e.installStyles??de)(),function(a){let{runtime:r,strings:i,memory:o,onOpenInFiles:m,onOpenInGit:E,onExit:b}=a,p=a.sessionId===""?void 0:a.sessionId,[w,C]=(0,u.useState)({kind:"idle"}),[S,z]=(0,u.useState)(()=>o.base),[T,H]=(0,u.useState)(()=>o.head),[L,J]=(0,u.useState)(()=>o.tab??"commits"),[I,D]=(0,u.useState)(()=>o.selectedCommit),[A,B]=(0,u.useState)(()=>o.selectedFile),[N,v]=(0,u.useState)({kind:"none"}),[pe,G]=(0,u.useState)(0),W=(0,u.useRef)(0),y=(0,u.useRef)(0),q=(0,u.useRef)(p),j=(0,u.useRef)(null),K=(0,u.useRef)(o.base!==void 0&&o.head!==void 0),M=(0,u.useRef)(o.tab===void 0?void 0:{tab:o.tab,commit:o.selectedCommit,file:o.selectedFile}),X=(0,u.useCallback)((d,c)=>{W.current+=1;let h=W.current;C({kind:"loading"}),(async()=>{try{let k=await r.loadRefs(d);if(W.current!==h)return;if(!k.ok){C({kind:"error",code:k.error.code});return}let x=c??ke(k.listing),F=K.current&&c!==void 0;z(x.base),H(x.head);let R=await r.loadCompare(d,x.base,x.head);if(W.current!==h||!R.ok&&R.error.code==="invalid-ref"&&F&&(K.current=!1,M.current=void 0,delete o.selectedCommit,delete o.selectedFile,x=ke(k.listing),z(x.base),H(x.head),R=await r.loadCompare(d,x.base,x.head),W.current!==h))return;K.current=!1,o.base=x.base,o.head=x.head,C(R.ok?{kind:"ready",listing:k.listing,compare:R.compare}:{kind:"error",code:R.error.code})}catch{if(W.current!==h)return;C({kind:"error",code:"unreadable"})}})()},[o,r]),ne=(0,u.useCallback)((d,c,h,k)=>{y.current+=1;let x=y.current;v({kind:"loading",path:h}),r.loadDiff(d,c.base,c.head,h).then(F=>{y.current===x&&v(F.ok?{kind:"file",diff:F.diff,...k===void 0?{}:{file:k}}:{kind:"error",code:F.error.code})},()=>{y.current===x&&v({kind:"error",code:"unreadable"})})},[r]),ae=(0,u.useCallback)((d,c)=>{y.current+=1;let h=y.current;v({kind:"commit",commit:c,files:[],filesReady:!1,diff:{kind:"idle"}});let k=`${c.hash}^`;r.loadCompare(d,k,c.hash).then(x=>{if(y.current!==h)return;if(!x.ok){let ee=x.error.code==="invalid-ref";v({kind:"commit",commit:c,files:[],filesReady:!0,diff:ee?{kind:"root"}:{kind:"error",code:x.error.code}});return}let F=Ee(x.compare.files.files),R=F[0];if(R===void 0){v({kind:"commit",commit:c,files:F,filesReady:!0,diff:{kind:"empty"}});return}v({kind:"commit",commit:c,files:F,filesReady:!0,selectedPath:R.path,diff:{kind:"loading",path:R.path}}),r.loadDiff(d,k,c.hash,R.path).then(ee=>{y.current===h&&v({kind:"commit",commit:c,files:F,filesReady:!0,selectedPath:R.path,diff:ee.ok?{kind:"ready",diff:ee.diff}:{kind:"error",code:ee.error.code}})},()=>{y.current===h&&v({kind:"commit",commit:c,files:F,filesReady:!0,selectedPath:R.path,diff:{kind:"error",code:"unreadable"}})})},()=>{y.current===h&&v({kind:"commit",commit:c,files:[],filesReady:!0,diff:{kind:"error",code:"unreadable"}})})},[r]),re=(0,u.useCallback)(d=>{if(p===void 0||p===""||N.kind!=="commit"||N.commit===void 0)return;let c=N.commit;y.current+=1;let h=y.current;v({...N,selectedPath:d,diff:{kind:"loading",path:d}}),r.loadDiff(p,`${c.hash}^`,c.hash,d).then(k=>{y.current===h&&v({...N,selectedPath:d,diff:k.ok?{kind:"ready",diff:k.diff}:{kind:"error",code:k.error.code}})},()=>{y.current===h&&v({...N,selectedPath:d,diff:{kind:"error",code:"unreadable"}})})},[N,r,p]);(0,u.useEffect)(()=>{if(p===void 0||p===""){W.current+=1,y.current+=1,q.current=p,C({kind:"idle"}),z(void 0),H(void 0),v({kind:"none"}),delete o.base,delete o.head,delete o.selectedCommit,delete o.selectedFile,o.tab="commits",M.current=void 0,K.current=!1;return}if(q.current!==p){q.current=p,y.current+=1,J("commits"),D(void 0),B(void 0),v({kind:"none"}),delete o.base,delete o.head,delete o.selectedCommit,delete o.selectedFile,o.tab="commits",M.current=void 0,K.current=!1,X(p,void 0);return}X(p,S===void 0||T===void 0?void 0:{base:S,head:T})},[p,pe,X]);let s=(0,u.useCallback)(d=>{y.current+=1,M.current=void 0,K.current=!1,delete o.selectedCommit,delete o.selectedFile,D(void 0),B(void 0),v({kind:"none"}),z(d.base),H(d.head),G(c=>c+1)},[o]);(0,u.useEffect)(()=>{let d=a.initialPair;d!==void 0&&(a.onFocusConsumed?.(),s(d))},[a.initialPair,a.onFocusConsumed,s]),(0,u.useEffect)(()=>{j.current!==null&&(j.current.scrollTop=0)},[N.kind==="file"?N.diff.path:"",N.kind==="commit"?N.selectedPath??"":"",N.kind]);let l=w.kind==="ready"?w.compare:void 0,f=w.kind==="ready"?w.listing:void 0,g=f?.root??"",_=(0,u.useMemo)(()=>me(),[]),[P,bt]=(0,u.useState)(()=>Ge(_)),[Z,De]=(0,u.useState)(!1),Pe=(0,u.useRef)(null),Ie=(0,u.useRef)(!1);(0,u.useEffect)(()=>{if(f!==void 0&&Pe.current!==g){if(Pe.current=g,Ie.current){ve(me(),Ne,g,Z);return}De(ot(me(),Ne,g))}},[f,g,Z]);let Ae=(0,u.useCallback)(()=>{Ie.current=!0;let d=!Z;f!==void 0&&ve(me(),Ne,g,d),De(d)},[f,Z,g]),Me=i.collapseSidebar??"Collapse the list",_e=i.expandSidebar??"Expand the list",yt=i.exit??"Back to history",V=l===void 0?void 0:mt(l),U=l===void 0?[]:ct(l.commits.commits),$=l===void 0?[]:Ee(l.files.files),ie=f===void 0?[]:lt(f,{current:[S??"",T??""]}),vt=l!==void 0&&U.length===0&&$.length===0,Oe=(d,c)=>{y.current+=1,M.current=void 0,delete o.selectedCommit,delete o.selectedFile,D(void 0),B(void 0),v({kind:"none"}),d==="base"?z(c):H(c),G(h=>h+1)},kt=()=>{S===void 0||T===void 0||(y.current+=1,M.current=void 0,delete o.selectedCommit,delete o.selectedFile,D(void 0),B(void 0),v({kind:"none"}),z(T),H(S),G(d=>d+1))},wt=()=>{p===void 0||p===""||S===void 0||T===void 0||G(d=>d+1)},Q=(d,c)=>{if(d==="commits"){o.selectedCommit=c,D(c);let h=U.find(k=>k.hash===c);if(h!==void 0){if(p===void 0||p===""){y.current+=1,v({kind:"commit",commit:h,files:[],filesReady:!1,diff:{kind:"idle"}});return}ae(p,h)}return}o.selectedFile=c,B(c),!(p===void 0||p===""||S===void 0||T===void 0)&&ne(p,{base:S,head:T},c,$.find(h=>h.path===c))};(0,u.useEffect)(()=>{let d=M.current;if(!(d===void 0||l===void 0)){if(M.current=void 0,d.tab==="commits"&&d.commit!==void 0&&U.some(c=>c.hash===d.commit)){Q("commits",d.commit);return}d.tab==="files"&&d.file!==void 0&&$.some(c=>c.path===d.file)&&Q("files",d.file)}},[l,U,$,Q]);let fe=L==="commits"?U:$,He=U.some(d=>d.hash===I)?I:U[0]?.hash,Be=$.some(d=>d.path===A)?A:$[0]?.path,oe=d=>{if(fe.length===0)return;let c=L==="commits"?U.findIndex(R=>R.hash===He):$.findIndex(R=>R.path===Be),h=Math.min(fe.length-1,Math.max(0,(c<0?0:c)+d)),k=fe[h];if(k===void 0)return;let x=L==="commits"?k.hash:k.path;L==="commits"?(o.selectedCommit=x,D(x)):(o.selectedFile=x,B(x));let F=L==="commits"?`[data-testid="commit-row"][data-hash="${CSS.escape(x)}"]`:`[data-testid="file-row"][data-path="${CSS.escape(x)}"]`;document.querySelector(F)?.focus()},We=(d,c)=>{if(d.key==="Enter"||d.key===" "){d.preventDefault(),Q(L,c);return}if(d.key==="ArrowDown"){d.preventDefault(),oe(1);return}if(d.key==="ArrowUp"){d.preventDefault(),oe(-1);return}let h=d.altKey||d.ctrlKey||d.metaKey||d.shiftKey;if(d.key==="PageDown"&&!h){d.preventDefault(),oe(10);return}d.key==="PageUp"&&!h&&(d.preventDefault(),oe(-10))},Ke=d=>{m?.(d)},Ct=d=>{E(d)},Ue=d=>{d!==L&&(o.tab=d,J(d),v({kind:"none"}))};return(0,n.jsxs)("div",{"data-testid":"git-compare","data-conversation-composer-overlay":"",children:[(0,n.jsxs)("div",{className:"gx-compare-bar","data-rm":"bar",children:[(0,n.jsxs)("label",{className:"gx-compare-field","data-rm":"base-field",children:[(0,n.jsx)("span",{className:"gx-compare-label","data-rm":"base-label",children:i.baseLabel}),(0,n.jsx)("select",{className:"gx-compare-select","data-rm":"base",value:S??"",onChange:d=>Oe("base",d.target.value),disabled:ie.length===0,children:ie.map(d=>(0,n.jsx)("option",{value:d.name,children:d.name},`base:${d.name}`))})]}),(0,n.jsx)("button",{type:"button",className:"gx-btn gx-compare-swap","data-rm":"swap","aria-label":i.swap,title:i.swap,onClick:kt,disabled:S===void 0||T===void 0,children:"\u21C4"}),(0,n.jsxs)("label",{className:"gx-compare-field","data-rm":"head-field",children:[(0,n.jsx)("span",{className:"gx-compare-label","data-rm":"head-label",children:i.headLabel}),(0,n.jsx)("select",{className:"gx-compare-select","data-rm":"head",value:T??"",onChange:d=>Oe("head",d.target.value),disabled:ie.length===0,children:ie.map(d=>(0,n.jsx)("option",{value:d.name,children:d.name},`head:${d.name}`))})]}),(0,n.jsx)("span",{className:"gx-compare-spacer"}),l===void 0||V===void 0?null:(0,n.jsxs)("div",{className:"gx-head-meta gx-compare-reading","data-rm":"summary",children:[(0,n.jsx)("span",{"data-rm":"ahead",children:Y(i.ahead,{count:String(V.ahead)})}),(0,n.jsx)("span",{"data-rm":"behind",children:Y(i.behind,{count:String(V.behind)})}),(0,n.jsx)("span",{className:"gx-compare-dot","aria-hidden":"true",children:"\xB7"}),(0,n.jsx)("span",{"data-rm":"files-count",children:Y(i.filesCount,{count:String(V.files)})}),(0,n.jsxs)("span",{"data-rm":"lines",children:[(0,n.jsxs)("span",{className:"gx-add","data-rm":"stat-add",children:["+",V.additions]})," ",(0,n.jsxs)("span",{className:"gx-del","data-rm":"stat-del",children:["\u2212",V.deletions]})]}),V.truncatedCommitList?(0,n.jsx)("span",{className:"gx-compare-truncated","data-rm":"commits-truncated",children:i.commitsTruncated}):null]}),(0,n.jsx)("button",{type:"button",className:"gx-btn","data-rm":"refresh","aria-label":i.refresh,title:i.refresh,onClick:wt,disabled:S===void 0||T===void 0,children:"\u21BB"}),(0,n.jsx)("button",{type:"button",className:"gx-btn","data-rm":"exit",onClick:b,children:yt})]}),w.kind==="idle"?(0,n.jsx)(O,{title:i.empty,description:i.emptyHint,attribute:"empty"}):null,w.kind==="loading"?(0,n.jsx)("div",{className:"gx-skeleton","data-rm":"loading",children:i.loading}):null,w.kind==="error"?(0,n.jsx)(O,{title:Te(w.code,i),attribute:"error"}):null,l!==void 0&&V!==void 0?(0,n.jsxs)("div",{className:"gx-compare-body","data-sidebar":Z?"collapsed":"open",style:P===null?void 0:{"--gx-left-col":`${P}px`},children:[Z?(0,n.jsx)("div",{className:"gx-sidebar-rail","data-testid":"compare-sidebar-rail",children:(0,n.jsx)("button",{type:"button",className:"gx-btn","data-testid":"compare-sidebar-expand",title:_e,"aria-label":_e,"aria-expanded":"false",onClick:Ae,children:"\xBB"})}):(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("section",{className:"gx-pane",children:[(0,n.jsxs)("header",{className:"gx-pane-head",children:[(0,n.jsxs)("div",{className:"gx-compare-tabs",role:"tablist",children:[(0,n.jsx)("button",{type:"button",role:"tab",className:"gx-compare-tab","data-rm":"tab-commits","data-testid":"compare-tab-commits","aria-selected":L==="commits",onClick:()=>Ue("commits"),children:i.tabCommits}),(0,n.jsx)("button",{type:"button",role:"tab",className:"gx-compare-tab","data-rm":"tab-files","data-testid":"compare-tab-files","aria-selected":L==="files",onClick:()=>Ue("files"),children:i.tabFiles})]}),(0,n.jsx)("span",{className:"gx-spacer"}),(0,n.jsx)("span",{className:"gx-pane-actions",children:(0,n.jsx)("button",{type:"button",className:"gx-btn","data-testid":"compare-sidebar-collapse",title:Me,"aria-label":Me,"aria-expanded":"true",onClick:Ae,children:"\xAB"})})]}),(0,n.jsx)("div",{className:"gx-scroll","data-rm":"list",tabIndex:0,"data-page-keys":"bare",children:(0,n.jsx)("div",{className:"gx-compare-rows","data-rm":"rows",role:"listbox","aria-label":L==="commits"?i.tabCommits:i.tabFiles,children:L==="commits"?U.map(d=>(0,n.jsx)(Kt,{commit:d,selected:d.hash===He,onSelect:c=>Q("commits",c),onKey:We},d.hash)):$.map(d=>(0,n.jsx)(Ut,{file:d,strings:i,selected:d.path===Be,onSelect:c=>Q("files",c),onKey:We,...m===void 0?{}:{onOpenInFiles:Ke}},d.path))})})]}),(0,n.jsx)($t,{width:P,storage:_,label:i.resizeHint??"Resize the list",onWidth:bt})]}),vt?(0,n.jsx)(O,{title:i.noDifference,attribute:"no-difference"}):(0,n.jsx)(Gt,{phase:N,strings:i,bodyRef:j,onSelectCommitFile:re,...m===void 0?{}:{onOpenInFiles:Ke},onOpenInGit:Ct})]}):null]})}}

    return module.exports.default ?? module.exports;
  }
});
