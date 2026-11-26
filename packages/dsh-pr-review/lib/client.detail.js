window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  chunk: "client.detail.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var C=Object.defineProperty;var ie=Object.getOwnPropertyDescriptor;var ae=Object.getOwnPropertyNames;var oe=Object.prototype.hasOwnProperty;var de=(e,n)=>{for(var t in n)C(e,t,{get:n[t],enumerable:!0})},se=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let i of ae(n))!oe.call(e,i)&&i!==t&&C(e,i,{get:()=>n[i],enumerable:!(r=ie(n,i))||r.enumerable});return e};var le=e=>se(C({},"__esModule",{value:!0}),e);var Ie={};de(Ie,{DiffBody:()=>Pe,DiffToolbar:()=>Ce,FocusIntake:()=>Ee,MetaHeader:()=>Te,ThreadList:()=>Se,ensureStyles:()=>J,indexComments:()=>ke,insertReference:()=>ne,prReferencePayload:()=>ee,renderer:()=>ve,writeQuote:()=>Le});module.exports=le(Ie);var y=require("react");function L(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}function H(e){return e.authorName!==""?e.authorName:e.authorLogin}function E(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function ue(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function A(e,n){let t=ue(e);return t==="open"?n.stateOpen:t==="closed"?n.stateClosed:t==="merged"?n.stateMerged:n.stateUnknown}function N(e,n){return e.replace(/\{(\w+)\}/gu,(t,r)=>n[r]??t)}var fe="\u2212";function M(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function ce(e){let n=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?n:`${n} ${e.heading}`}function pe(e){return e==="add"?"+":e==="del"?fe:" "}function v(e,n,t,r){return{kind:"line",key:`${String(n??"x")}:${String(t??"x")}`,lineKind:e,oldLine:n,newLine:t,sign:pe(e),text:r}}function me(e,n){let t=[],r=[{old:"",new:n.join(`
`)}],i=[],d=0,l=0,s=o=>{let u=v("context",o+d,o,n[o-1]??"");t.push(u),i.push({key:u.key,block:0,side:"new",line:o-1}),l=o};for(let o of e.hunks){let u=o.lines.find(p=>p.newLine!==null)?.newLine??o.newStart+1;for(let p=l+1;p<u;p+=1)s(p);let c=o.lines.some(p=>p.kind==="del")?r.push({old:o.lines.filter(p=>p.kind!=="add").map(p=>p.text).join(`
`),new:""})-1:0,g=0;for(let p of o.lines){let x=v(p.kind,p.oldLine,p.newLine,p.text);t.push(x),p.kind==="del"?(i.push({key:x.key,block:c,side:"old",line:g}),g+=1,d+=1):(i.push({key:x.key,block:0,side:"new",line:(p.newLine??1)-1}),p.kind==="context"?g+=1:d-=1,l=p.newLine??l)}}for(let o=l+1;o<=n.length;o+=1)s(o);return{mode:"full",rows:t,highlight:{blocks:r,lines:i,firstLine:n[0]}}}function q(e){if(e.kind==="binary")return{mode:"diff",rows:[],highlight:null};if(e.kind==="deleted"){let s=e.lines.map((o,u)=>v("del",u+1,null,o));return{mode:"diff",rows:s,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:s.map((o,u)=>({key:o.key,block:0,side:"old",line:u})),firstLine:e.lines[0]}}}if(e.kind==="added"){let s=e.lines.map((o,u)=>v("add",null,u+1,o));return{mode:"file",rows:s,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:s.map((o,u)=>({key:o.key,block:0,side:"new",line:u})),firstLine:e.lines[0]}}}let n=[],t=[],r=[],i;e.hunks.forEach((s,o)=>{n.push({kind:"hunk",header:ce(s)});let u=[],m=[];for(let c of s.lines){let g=v(c.kind,c.oldLine,c.newLine,c.text);n.push(g),c.kind==="del"?(r.push({key:g.key,block:o,side:"old",line:u.length}),u.push(c.text)):c.kind==="add"?(r.push({key:g.key,block:o,side:"new",line:m.length}),m.push(c.text)):(r.push({key:g.key,block:o,side:"new",line:m.length}),u.push(c.text),m.push(c.text)),i===void 0&&(c.oldLine===1||c.newLine===1)&&(i=c.text)}t.push({old:u.join(`
`),new:m.join(`
`)})});let d=e.full;return d!==void 0&&!e.truncated&&e.hunks.every(s=>s.newLines===0||s.newStart+s.newLines-1<=d.length)&&d!==void 0?me(e,d):{mode:"diff",rows:n,highlight:{blocks:t,lines:r,firstLine:i}}}function I(e,n){return`${e}:${String(n)}`}function _(e){let n=new Map;for(let l of e)n.set(l.id,l);let t=l=>{let s=l,o=new Set;for(;s.inReplyToId!==null;){if(o.has(s.id))return s;o.add(s.id);let u=n.get(s.inReplyToId);if(u===void 0)return s;s=u}return s},r=[],i=new Map;for(let l of e){let s=t(l);if(s.id===l.id){r.push(l);continue}let o=i.get(s.id)??[];o.push(l),i.set(s.id,o)}let d=(l,s)=>{let o=Date.parse(l.createdAt)-Date.parse(s.createdAt);return Number.isFinite(o)&&o!==0?o:l.id-s.id};return r.sort(d),r.map(l=>({root:l,replies:(i.get(l.id)??[]).sort(d)}))}function z(e){let n=new Map,t=[];for(let r of e){let{path:i,newLine:d}=r.root;if(i===null||d===null){t.push(r);continue}let l=I(i,d),s=n.get(l)??[];s.push(r),n.set(l,s)}return{byLine:n,general:t}}function O(e){return e.authorName!==""?e.authorName:e.authorLogin}function j(e){let n=new Date(e);if(!Number.isFinite(n.getTime()))return e;let t=r=>String(r).padStart(2,"0");return`${String(n.getFullYear())}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`}var $="pr:gitee:";function B(e){return e===void 0?"":e[0]===e[1]?`#L${String(e[0])}`:`#L${String(e[0])}-L${String(e[1])}`}function ge(e){return e===""||e.startsWith("/")?!1:e.split("/").every(n=>n!==""&&n!=="."&&n!=="..")}function D(e){if(e===void 0||!e.startsWith($))return;let n=e.slice($.length),t=n.indexOf("#"),r=t<0?n:n.slice(0,t),i=t<0?void 0:n.slice(t+1),d=r.split(":");if(d.length<2||d.length>3)return;let l=(d[0]??"").split("/");if(l.length!==2)return;let s=L(l[0]??""),o=L(l[1]??"");if(s===void 0||o===void 0||!/^\d+$/u.test(d[1]??""))return;let u=Number(d[1]);if(!Number.isSafeInteger(u)||u<1)return;let m=d[2];if(!(m!==void 0&&!ge(m))){if(i!==void 0){if(m===void 0)return;let c=/^L(\d+)(?:-L(\d+))?$/u.exec(i);if(c===null)return;let g=Number(c[1]),p=c[2]===void 0?g:Number(c[2]);return g<1||p<1||!Number.isSafeInteger(g)||!Number.isSafeInteger(p)?void 0:{owner:s,repo:o,number:u,path:m,lines:g<=p?[g,p]:[p,g]}}return m===void 0?{owner:s,repo:o,number:u}:{owner:s,repo:o,number:u,path:m}}}function V(e){let n=e.path===void 0?`${e.owner}/${e.repo}`:`${e.path}${B(e.lines)}`;return`PR #${String(e.number)} \xB7 ${n}`}function F(e){let n=`[gitee pr ${e.owner}/${e.repo}#${String(e.number)}]`;return e.path===void 0?n:`${n} ${e.path}${B(e.lines)}`}var k=new Map;var W="lionad.pr-review";var G=require("react"),b=require("react/jsx-runtime");function ye(e){return e<=1?"h4":e===2?"h5":"h6"}var he=/(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(_[^_]+_)|(\[[^\]]+\]\([^)\s]+\))/gu;function R(e){let n=[],t=0,r=0;for(let i of e.matchAll(he)){let d=i.index??0;d>t&&n.push(e.slice(t,d));let l=i[0];if(l.startsWith("`"))n.push((0,b.jsx)("code",{"data-rm":"md-code-inline",children:l.slice(1,-1)},r++));else if(l.startsWith("**"))n.push((0,b.jsx)("strong",{children:l.slice(2,-2)},r++));else if(l.startsWith("*")||l.startsWith("_"))n.push((0,b.jsx)("em",{children:l.slice(1,-1)},r++));else{let s=/^\[([^\]]+)\]\(([^)\s]+)\)$/u.exec(l),o=s?.[1]??l,u=s?.[2]??"";/^https?:\/\//u.test(u)?n.push((0,b.jsx)("a",{href:u,target:"_blank",rel:"noopener noreferrer","data-rm":"md-link",children:o},r++)):n.push(o)}t=d+l.length}return t<e.length&&n.push(e.slice(t)),n}function U(e){return/^\s*([-*+]|\d+\.)\s+/u.test(e)}function K({text:e}){let n=e.replace(/\r\n?/gu,`
`).split(`
`),t=[],r=0,i=0;for(;r<n.length;){let d=n[r]??"",l=/^\s*(```|~~~)/u.exec(d);if(l!==null){let u=l[1]??"```",m=[];for(r+=1;r<n.length&&!(n[r]??"").trimStart().startsWith(u);)m.push(n[r]??""),r+=1;r+=1,t.push((0,b.jsx)("pre",{"data-rm":"md-code",children:(0,b.jsx)("code",{children:m.join(`
`)})},i++));continue}if(d.trim()===""){r+=1;continue}let s=/^(#{1,6})\s+(.*)$/u.exec(d);if(s!==null){let u=ye((s[1]??"#").length);t.push((0,b.jsx)(u,{"data-rm":"md-heading",children:R(s[2]??"")},i++)),r+=1;continue}if(/^\s*(---+|\*\*\*+|___+)\s*$/u.test(d)){t.push((0,b.jsx)("hr",{"data-rm":"md-hr"},i++)),r+=1;continue}if(/^\s*>/u.test(d)){let u=[];for(;r<n.length&&/^\s*>/u.test(n[r]??"");)u.push((n[r]??"").replace(/^\s*>\s?/u,"")),r+=1;t.push((0,b.jsx)("blockquote",{"data-rm":"md-quote",children:R(u.join(" "))},i++));continue}if(U(d)){let u=/^\s*\d+\./u.test(d),m=[];for(;r<n.length&&U(n[r]??"");)m.push((n[r]??"").replace(/^\s*([-*+]|\d+\.)\s+/u,"")),r+=1;let c=u?"ol":"ul";t.push((0,b.jsx)(c,{"data-rm":"md-list",children:m.map((g,p)=>(0,b.jsx)("li",{children:R(g)},p))},i++));continue}let o=[];for(;r<n.length&&(n[r]??"").trim()!==""&&!/^\s*(```|~~~|#{1,6}\s|>|([-*+]|\d+\.)\s)/u.test(n[r]??"")&&!/^\s*(---+|\*\*\*+|___+)\s*$/u.test(n[r]??"");)o.push(n[r]??""),r+=1;t.push((0,b.jsx)("p",{"data-rm":"md-para",children:R(o.join(" "))},i++))}return(0,b.jsx)(G.Fragment,{children:t})}var Q=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function be(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function we(e){return`hl-syn-${e}`}function Y(e,n){let t=Q.map(i=>`  --${n}-syn-${i.id}: ${be(i.id)};`),r=Q.map(i=>{let d=[`color: var(--${n}-syn-${i.id})`];return i.italic===!0&&d.push("font-style: italic"),i.weight!==void 0&&d.push(`font-weight: ${i.weight}`),i.underline===!0&&d.push("text-decoration: underline"),`${e} .${we(i.id)} { ${d.join("; ")}; }`});return[`${e} {`,...t,"}","",...r,""].join(`
`)}var X="data-dsh-pr-review-detail",xe=`${Y('[data-testid="pr-review"]',"prr")}
/* Diff rows: two number gutters, a sign, then the text. A whole-file view
   keeps both gutters: the old number is what a reviewer cross-references
   against the base branch. */
[data-testid="pr-review"] [data-rm="diff"] {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  /* No horizontal scroll: a long line wraps rather than turning the pane
     into a two-axis scroller. */
  overflow-x: hidden;
  outline: none;
}

[data-testid="pr-review"] [data-rm="diff-hunk"] {
  padding: 2px 10px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  background: var(--dsw-alias-bg-layer-3, rgba(0, 0, 0, 0.05));
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

[data-testid="pr-review"] [data-rm="diff-line"] {
  display: grid;
  grid-template-columns: 3.2em 3.2em 1.2em minmax(0, 1fr);
  align-items: baseline;
  /* Compact: a diff is read by scanning, and 20px is the tightest line that
     still separates two rows of a mono face at this size. */
  line-height: 20px;
  min-height: 20px;
}

/* One gutter for an added file: every line is new, so the second column,
   the sign and the tint would repeat the header's +N three ways. */
[data-testid="pr-review"] [data-rm="diff"][data-mode="file"] [data-rm="diff-line"] {
  grid-template-columns: 3.2em minmax(0, 1fr);
}

[data-testid="pr-review"] [data-rm="diff"][data-mode="file"] [data-rm="diff-line"][data-kind="add"] {
  background: none;
}

[data-testid="pr-review"] [data-rm="diff-old"],
[data-testid="pr-review"] [data-rm="diff-new"] {
  text-align: right;
  padding-right: 6px;
  color: var(--dsw-alias-label-tertiary, #a39c91);
  font-variant-numeric: tabular-nums;
  user-select: none;
}

[data-testid="pr-review"] [data-rm="diff-sign"] {
  text-align: center;
  color: var(--dsw-alias-label-secondary, #6b655c);
  user-select: none;
}

[data-testid="pr-review"] [data-rm="diff-text"] {
  padding-right: 10px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary, #14110d);
}

/* The two state colours are mixed with the surface rather than used at full
   strength: a solid green block behind every added line is unreadable in a
   dark theme, and the mix keeps the text's contrast against the panel. */
[data-testid="pr-review"] [data-rm="diff-line"][data-kind="add"] {
  background: color-mix(in srgb, var(--rm-add) 14%, transparent);
}

[data-testid="pr-review"] [data-rm="diff-line"][data-kind="add"] [data-rm="diff-sign"] {
  color: var(--rm-add);
}

[data-testid="pr-review"] [data-rm="diff-line"][data-kind="del"] {
  background: color-mix(in srgb, var(--rm-del) 14%, transparent);
}

[data-testid="pr-review"] [data-rm="diff-line"][data-kind="del"] [data-rm="diff-sign"] {
  color: var(--rm-del);
}

/* Line comment threads: cards under the line they anchor. The band resets
   to the prose face because it sits inside the mono diff, and a comment is
   read as sentences, not as code. */
[data-testid="pr-review"] [data-rm="line-threads"] {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px 10px 8px 24px;
  font-family: var(--dsh-font-sans, ui-sans-serif, system-ui, sans-serif);
  font-size: calc(var(--dsh-content-font-size, 14px) * 12 / 14);
  line-height: 1.5;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.02));
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

[data-testid="pr-review"] [data-rm="threads"] {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

[data-testid="pr-review"] [data-rm="thread"] {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

[data-testid="pr-review"] [data-rm="comment"] {
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.08));
  border-radius: 6px;
  padding: 6px 10px;
  background: var(--dsw-alias-bg-layer-1, #ffffff);
}

[data-testid="pr-review"] [data-rm="comment-head"] {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-bottom: 2px;
}

[data-testid="pr-review"] [data-rm="comment-author"] {
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #14110d);
}

[data-testid="pr-review"] [data-rm="comment-time"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="comment-body"] {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary, #14110d);
}

/* A reply is indented under its root and ruled off from it: the thread is
   read as one conversation, and the rule is what says "this answers that". */
[data-testid="pr-review"] [data-rm="reply"] {
  margin-left: 18px;
  padding-left: 10px;
  border-left: 2px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
}

/* The quote gesture's range: an accent tint and inset rule, distinct from the
   add/del tints and readable over both. Later in the sheet than the kind
   tints at equal specificity, so a selected add line shows the selection. */
[data-testid="pr-review"] [data-rm="diff-line"][data-selected="true"] {
  box-shadow: inset 2px 0 0 var(--rm-accent);
  background: color-mix(in srgb, var(--rm-accent) 10%, transparent);
}

/* A focus arrival's lines: the same accent, stronger, so the landing is
   visible even on a context line. */
[data-testid="pr-review"] [data-rm="diff-line"][data-focus="true"] {
  box-shadow: inset 3px 0 0 var(--rm-accent);
  background: color-mix(in srgb, var(--rm-accent) 16%, transparent);
}

/* Meta header: the pull's identity, read before any of its files. It rides
   here because the header is the chunk's; the draft badge style stays in the
   startup sheet, where the pull rows also spend it.

   The column exists for the description: the identity rows keep their size and
   the band below them is the only child that may give way. The header itself
   never shrinks and never scrolls \u2014 a scroll container here would wear a
   phantom scrollbar from sub-pixel rounding every time, and a header squeezed
   by a short window reads as a clipped document. A window too short for the
   whole header scrolls the pane instead, which is one scrollbar for everything
   and a bar the reader can see. */
[data-testid="pr-review"] [data-rm="pull-meta"] {
  flex: none;
  display: flex;
  flex-direction: column;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
}

[data-testid="pr-review"] [data-rm="pull-meta"] > :not([data-rm="meta-body"]) {
  flex: none;
}

[data-testid="pr-review"] [data-rm="meta-title"] {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

[data-testid="pr-review"] [data-rm="meta-number"] {
  flex: none;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="meta-name"] {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(var(--dsh-content-font-size, 14px) * 15 / 14);
  font-weight: 600;
}

[data-testid="pr-review"] [data-rm="meta-state"] {
  flex: none;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--rm-accent);
}

[data-testid="pr-review"] [data-rm="meta-sub"] {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin-top: 4px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="meta-branches"] {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

[data-testid="pr-review"] [data-rm="meta-assignees"] {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 10px;
}

[data-testid="pr-review"] [data-rm="assignees-label"] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="assignee"][data-accept="true"] {
  color: var(--rm-add);
}

/* The diff toolbar: the selection readout beside the quote-lines gesture.
   The quote button's own style stays in the startup sheet, where the file
   list's quote-file button also spends it. */
[data-testid="pr-review"] [data-rm="diff-toolbar"] {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 2px 6px;
}

[data-testid="pr-review"] [data-rm="selection-label"] {
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* The platform's mergeable verdict, drawn only when it is false: a conflict the
   reader must see before trusting the diff. */
[data-testid="pr-review"] [data-rm="merge-conflict"] {
  flex: none;
  padding: 0 6px;
  border-radius: 4px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--rm-del, #c0392b);
  background: color-mix(in srgb, var(--rm-del, #c0392b) 14%, transparent);
}

[data-testid="pr-review"] [data-rm="meta-testers"] {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 10px;
}

[data-testid="pr-review"] [data-rm="testers-label"] {
  color: var(--dsw-alias-label-tertiary, #a39c91);
}

[data-testid="pr-review"] [data-rm="tester"][data-accept="true"] {
  color: var(--rm-add);
}

/* Labels: the platform's chips, read at a glance below the identity line. */
[data-testid="pr-review"] [data-rm="meta-labels"] {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

[data-testid="pr-review"] [data-rm="label"] {
  padding: 1px 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.08));
  border-radius: 999px;
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* The description, rendered as markdown in this chunk. It reads as prose, not
   as a code block: comfortable line height, headings a step above the body.

   It is clamped here, and the clamp is the whole fix for a body longer than
   the pane: without it the header grows past the pane's height, the review
   split underneath is squeezed to nothing and the pane's own overflow clip
   leaves the reader no scrollbar to find the rest with. Fifteen em is roughly
   nine lines of prose \u2014 enough to read what the pull is about, never enough to
   cost the review surface. */
[data-testid="pr-review"] [data-rm="meta-body"] {
  flex: none;
  max-height: 15em;
  overflow: hidden;
  margin-top: 10px;
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 1.6;
  color: var(--dsw-alias-label-primary, #2b2723);
  overflow-wrap: anywhere;
}

/* Clipped text says so: the last line fades into the band's edge instead of
   stopping at it, and the entry below it is named for what it does. */
[data-testid="pr-review"] [data-rm="meta-body"][data-clipped="true"] {
  -webkit-mask-image: linear-gradient(to bottom, #000000 calc(100% - 2em), transparent);
  mask-image: linear-gradient(to bottom, #000000 calc(100% - 2em), transparent);
}

/* The way out of the clamp, under the band it belongs to. In the expanded
   state it is the only thing pinned to the bottom of the pane, so the reader
   can always put the review surface back. */
[data-testid="pr-review"] [data-rm="meta-more"] {
  flex: none;
  align-self: flex-start;
  margin-top: 8px;
  padding: 1px 8px;
  font-size: var(--rm-code);
  color: var(--dsw-alias-label-secondary, #6b655c);
}

/* Expanded: the description is what the reader is doing, so the review surface
   and the conversation under it yield the pane. The header takes the scroll
   and the identity rows stay put above it. */
[data-testid="pr-review"] [data-rm="detail-pane"]:has([data-rm="pull-meta"][data-expanded="true"]) > :not([data-rm="pull-meta"]) {
  display: none;
}

[data-testid="pr-review"] [data-rm="pull-meta"][data-expanded="true"] {
  flex: 1 1 auto;
  overflow: hidden;
}

[data-testid="pr-review"] [data-rm="pull-meta"][data-expanded="true"] [data-rm="meta-body"] {
  flex: 1 1 auto;
  min-height: 0;
  max-height: none;
  overflow-y: auto;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-heading"] {
  margin: 10px 0 4px;
  font-size: calc(var(--dsh-content-font-size, 14px) * 15 / 14);
  font-weight: 600;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-para"] {
  margin: 6px 0;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-list"] {
  margin: 6px 0;
  padding-left: 20px;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-quote"] {
  margin: 6px 0;
  padding-left: 10px;
  border-left: 3px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.12));
  color: var(--dsw-alias-label-secondary, #6b655c);
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-code"] {
  margin: 6px 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #2b2723) 6%, transparent);
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
  overflow-x: auto;
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-code-inline"] {
  padding: 0 4px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #2b2723) 8%, transparent);
  font-family: var(--rm-mono);
  font-size: var(--rm-code);
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-hr"] {
  margin: 10px 0;
  border: none;
  border-top: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.08));
}

[data-testid="pr-review"] [data-rm="meta-body"] [data-rm="md-link"] {
  color: var(--rm-accent);
  text-decoration: underline;
}
`;function J(e=typeof document>"u"?void 0:document){if(e===void 0)return;let n=e.querySelector(`style[${X}]`);if(n!==null)return n;let t=e.createElement("style");return t.setAttribute(X,""),t.textContent=xe,e.head.append(t),t}var a=require("react/jsx-runtime"),ve="detail";function ke(e){return z(_(e))}function Re({text:e,spans:n}){if(n===void 0||n.length===0)return(0,a.jsx)(a.Fragment,{children:e});let t=[],r=0;return n.forEach((i,d)=>{i.from>r&&t.push(e.slice(r,i.from)),t.push((0,a.jsx)("span",{className:i.className,children:e.slice(i.from,i.to)},d)),r=i.to}),r<e.length&&t.push(e.slice(r)),(0,a.jsx)(a.Fragment,{children:t})}function Pe({diff:e,strings:n,highlighter:t,threadsByLine:r,ThreadList:i,onSelectionChange:d,selection:l,focusRange:s}){let o=(0,y.useMemo)(()=>q(e),[e]),[u,m]=(0,y.useState)(k),c=(0,y.useRef)(null),g=(0,y.useRef)(void 0);(0,y.useLayoutEffect)(()=>{let f=c.current;if(f===null)return;let h=s!==void 0?f.querySelector(`[data-new-line="${String(s.from)}"]`):o.mode==="full"?f.querySelector('[data-testid="diff-line"][data-kind="add"],[data-testid="diff-line"][data-kind="del"]'):null;if(h===null){f.scrollTop=0;return}let w=h.getBoundingClientRect().top-f.getBoundingClientRect().top;f.scrollTop=Math.max(0,f.scrollTop+w-60)},[o,s]);let p=f=>{let w=(f instanceof Element?f.closest('[data-testid="diff-line"]'):null)?.getAttribute("data-new-line");if(w==null)return;let T=Number(w);return Number.isInteger(T)&&T>=1?T:void 0},x=f=>{g.current=p(f.target)},te=f=>{let h=g.current;if(g.current=void 0,h===void 0||d===void 0)return;let w=p(f.target)??h;d(h<=w?{from:h,to:w}:{from:w,to:h})};if((0,y.useEffect)(()=>{let f=o.highlight;if(f===null)return;let h=!0;return m(k),t.highlight(e.path,f).then(w=>{h&&m(w)},()=>{h&&m(k)}),()=>{h=!1}},[o,e.path,t]),e.kind==="binary"){let f=e.bytes===null?n.diffUnknownSize:M(e.bytes);return(0,a.jsx)("p",{"data-rm":"diff-binary",children:N(n.diffBinary,{size:f})})}let P=o.rows;if(P.length===0)return(0,a.jsx)("p",{"data-rm":"diff-nochange",children:n.diffNoChange});let S=o.mode==="file",re=o.mode==="full"?P.find(f=>f.kind==="line"&&f.lineKind!=="context")?.key:void 0;return(0,a.jsxs)(a.Fragment,{children:[e.kind==="text"&&e.truncated?(0,a.jsx)("p",{"data-rm":"diff-truncated","data-testid":"diff-truncated",children:n.diffTruncated}):null,(0,a.jsx)("div",{"data-rm":"diff","data-testid":"pr-diff-body","data-mode":o.mode,ref:c,"data-page-keys":"own",tabIndex:-1,onPointerDown:x,onPointerUp:te,children:P.map(f=>{if(f.kind==="hunk")return(0,a.jsx)("div",{"data-rm":"diff-hunk","data-testid":"diff-hunk",children:f.header},`hunk:${f.header}`);let h=f.newLine!==null&&r!==void 0&&i!==void 0?r.get(I(e.path,f.newLine)):void 0;return(0,a.jsxs)(y.Fragment,{children:[(0,a.jsxs)("div",{"data-rm":"diff-line","data-testid":"diff-line","data-kind":f.lineKind,"data-new-line":f.newLine??void 0,"data-old-line":f.oldLine??void 0,...f.key===re?{"data-first-change":"true"}:{},...l!==void 0&&f.newLine!==null&&f.newLine>=l.from&&f.newLine<=l.to?{"data-selected":"true"}:{},...s!==void 0&&f.newLine!==null&&f.newLine>=s.from&&f.newLine<=s.to?{"data-focus":"true"}:{},children:[S?null:(0,a.jsx)("span",{"data-rm":"diff-old","data-testid":"diff-old",children:f.oldLine??""}),(0,a.jsx)("span",{"data-rm":"diff-new","data-testid":"diff-new",children:S?f.newLine??f.oldLine:f.newLine??""}),S?null:(0,a.jsx)("span",{"data-rm":"diff-sign","data-testid":"diff-sign",children:f.sign}),(0,a.jsx)("span",{"data-rm":"diff-text","data-testid":"diff-text",children:(0,a.jsx)(Re,{text:f.text,spans:u.get(f.key)})})]}),h!==void 0&&h.length>0&&i!==void 0?(0,a.jsx)("div",{"data-rm":"line-threads","data-testid":"line-threads","data-line":f.newLine??void 0,children:(0,a.jsx)(i,{threads:h})}):null]},f.key)})})]})}function Z({comment:e}){return(0,a.jsxs)("div",{"data-rm":"comment",children:[(0,a.jsxs)("div",{"data-rm":"comment-head",children:[(0,a.jsx)("span",{"data-rm":"comment-author","data-testid":"comment-author",children:O(e)}),(0,a.jsx)("span",{"data-rm":"comment-time",children:j(e.createdAt)})]}),(0,a.jsx)("div",{"data-rm":"comment-body","data-testid":"comment-body",children:e.body})]})}function Se({threads:e}){return(0,a.jsx)("div",{"data-rm":"threads",children:e.map(n=>(0,a.jsxs)("div",{"data-rm":"thread","data-testid":"comment-thread","data-comment-id":n.root.id,children:[(0,a.jsx)(Z,{comment:n.root}),n.replies.map(t=>(0,a.jsx)("div",{"data-rm":"reply","data-testid":"comment-reply","data-comment-id":t.id,children:(0,a.jsx)(Z,{comment:t})},t.id))]},n.root.id))})}function ee(e){let n={owner:e.owner,repo:e.repo,number:e.number,...e.path===void 0?{}:{path:e.path},...e.path!==void 0&&e.lines!==void 0?{lines:e.lines}:{}},t=F(e);return{kind:"pr.review",label:V(e),clipboardText:t,modelText:t,ref:JSON.stringify(n)}}function ne(e,n){let t={source:W,ref:n.ref,label:n.label,clipboardText:n.clipboardText};if(e.canInsertReference){let i=e.captureSpan();if(i!==void 0){if(e.insertReference(t,i))return"reference";let d=e.captureSpan();if(d!==void 0&&e.insertReference(t,d))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.clipboardText,r)?"text":"failed"}function Te({pull:e,strings:n,onQuote:t}){let r=e.labels??[],i=e.testers??[],d=e.body??"",l=(0,y.useRef)(null),[s,o]=(0,y.useState)(!1),[u,m]=(0,y.useState)(!1);return(0,y.useLayoutEffect)(()=>{if(u)return;let c=l.current;if(c===null){o(!1);return}let g=()=>{o(c.scrollHeight>c.clientHeight+1)};if(g(),typeof ResizeObserver>"u")return;let p=new ResizeObserver(g);return p.observe(c),()=>{p.disconnect()}},[d,u]),(0,a.jsxs)("div",{"data-rm":"pull-meta","data-testid":"pr-meta","data-expanded":u?"true":void 0,children:[(0,a.jsxs)("div",{"data-rm":"meta-title",children:[(0,a.jsxs)("span",{"data-rm":"meta-number",children:["#",e.number]}),(0,a.jsx)("h3",{"data-rm":"meta-name",title:e.title,children:e.title}),(0,a.jsx)("span",{"data-rm":"meta-state",children:A(e.state,n)}),e.draft?(0,a.jsx)("span",{"data-rm":"draft",children:n.draft}):null,e.mergeable===!1?(0,a.jsx)("span",{"data-rm":"merge-conflict","data-testid":"merge-conflict",children:n.mergeableConflict}):null,(0,a.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-pull",onClick:t,children:n.quotePull})]}),(0,a.jsxs)("div",{"data-rm":"meta-sub",children:[(0,a.jsx)("span",{"data-rm":"meta-author",children:H(e)}),(0,a.jsx)("span",{"data-rm":"meta-branches",title:E(e),children:E(e)}),e.assignees.length>0?(0,a.jsxs)("span",{"data-rm":"meta-assignees",children:[(0,a.jsx)("span",{"data-rm":"assignees-label",children:n.assigneesLabel}),e.assignees.map(c=>(0,a.jsxs)("span",{"data-rm":"assignee","data-accept":c.accept?"true":"false",children:[c.login," \xB7 ",c.accept?n.accepted:n.pendingReview]},c.login))]}):null,i.length>0?(0,a.jsxs)("span",{"data-rm":"meta-testers","data-testid":"pr-testers",children:[(0,a.jsx)("span",{"data-rm":"testers-label",children:n.testersLabel}),i.map(c=>(0,a.jsxs)("span",{"data-rm":"tester","data-accept":c.accept?"true":"false",children:[c.login," \xB7 ",c.accept?n.accepted:n.pendingReview]},c.login))]}):null]}),r.length>0?(0,a.jsx)("div",{"data-rm":"meta-labels","data-testid":"pr-labels",children:r.map(c=>(0,a.jsx)("span",{"data-rm":"label",children:c},c))}):null,d!==""?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{"data-rm":"meta-body","data-testid":"pr-body","data-clipped":s&&!u?"true":void 0,ref:l,children:(0,a.jsx)(K,{text:d})}),s||u?(0,a.jsx)("button",{type:"button","data-rm":"meta-more","data-testid":"pr-meta-more","aria-expanded":u,onClick:()=>{m(c=>!c)},children:u?n.metaCollapse:n.metaExpand}):null]}):null]})}function Ce({selection:e,onQuote:n,strings:t}){return(0,a.jsxs)("div",{"data-rm":"diff-toolbar",children:[(0,a.jsx)("span",{"data-rm":"selection-label","data-testid":"selection-label",children:e===void 0?"":e.from===e.to?`L${String(e.from)}`:`L${String(e.from)}-L${String(e.to)}`}),(0,a.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-lines",disabled:e===void 0,onClick:n,children:t.quoteLines})]})}function Le(e,n){if(e.sessionId===void 0)return;let t=e.resolveReference?.(e.sessionId),r=ee(n);ne({captureSpan:()=>{let d=e.inputActions?.captureInsertion?.();return d===void 0?void 0:{start:d.start,end:d.end,draftRev:d.draftRev}},insertReference:(d,l)=>t?.insertReference?.(d,l)??!1,insertText:(d,l)=>e.inputActions?.insertText?.(d,l)??!1,canInsertReference:e.referenceSourceAvailable?.()===!0},r)!=="failed"?t?.focus?.():t?.notify?.("error",e.failedText)}function Ee({rawFocus:e,onFocusTarget:n,onConsumed:t}){return(0,y.useEffect)(()=>{if(e===void 0)return;let r=D(e);r!==void 0&&n(r),t()},[e,n,t]),null}

    return module.exports.default ?? module.exports;
  }
});
