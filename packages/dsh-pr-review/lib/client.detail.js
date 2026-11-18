window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  chunk: "client.detail.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var C=Object.defineProperty;var ie=Object.getOwnPropertyDescriptor;var ae=Object.getOwnPropertyNames;var oe=Object.prototype.hasOwnProperty;var de=(e,n)=>{for(var t in n)C(e,t,{get:n[t],enumerable:!0})},se=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of ae(n))!oe.call(e,a)&&a!==t&&C(e,a,{get:()=>n[a],enumerable:!(r=ie(n,a))||r.enumerable});return e};var le=e=>se(C({},"__esModule",{value:!0}),e);var Ie={};de(Ie,{DiffBody:()=>Pe,DiffToolbar:()=>Ce,FocusIntake:()=>De,MetaHeader:()=>Te,ThreadList:()=>Se,ensureStyles:()=>J,indexComments:()=>ke,insertReference:()=>ne,prReferencePayload:()=>ee,renderer:()=>ve,writeQuote:()=>Le});module.exports=le(Ie);var b=require("react");function L(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}function H(e){return e.authorName!==""?e.authorName:e.authorLogin}function D(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function ue(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function A(e,n){let t=ue(e);return t==="open"?n.stateOpen:t==="closed"?n.stateClosed:t==="merged"?n.stateMerged:n.stateUnknown}function N(e,n){return e.replace(/\{(\w+)\}/gu,(t,r)=>n[r]??t)}var fe="\u2212";function M(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function ce(e){let n=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?n:`${n} ${e.heading}`}function pe(e){return e==="add"?"+":e==="del"?fe:" "}function v(e,n,t,r){return{kind:"line",key:`${String(n??"x")}:${String(t??"x")}`,lineKind:e,oldLine:n,newLine:t,sign:pe(e),text:r}}function me(e,n){let t=[],r=[{old:"",new:n.join(`
`)}],a=[],o=0,i=0,l=s=>{let f=v("context",s+o,s,n[s-1]??"");t.push(f),a.push({key:f.key,block:0,side:"new",line:s-1}),i=s};for(let s of e.hunks){let f=s.lines.find(c=>c.newLine!==null)?.newLine??s.newStart+1;for(let c=i+1;c<f;c+=1)l(c);let p=s.lines.some(c=>c.kind==="del")?r.push({old:s.lines.filter(c=>c.kind!=="add").map(c=>c.text).join(`
`),new:""})-1:0,g=0;for(let c of s.lines){let x=v(c.kind,c.oldLine,c.newLine,c.text);t.push(x),c.kind==="del"?(a.push({key:x.key,block:p,side:"old",line:g}),g+=1,o+=1):(a.push({key:x.key,block:0,side:"new",line:(c.newLine??1)-1}),c.kind==="context"?g+=1:o-=1,i=c.newLine??i)}}for(let s=i+1;s<=n.length;s+=1)l(s);return{mode:"full",rows:t,highlight:{blocks:r,lines:a,firstLine:n[0]}}}function _(e){if(e.kind==="binary")return{mode:"diff",rows:[],highlight:null};if(e.kind==="deleted"){let l=e.lines.map((s,f)=>v("del",f+1,null,s));return{mode:"diff",rows:l,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:l.map((s,f)=>({key:s.key,block:0,side:"old",line:f})),firstLine:e.lines[0]}}}if(e.kind==="added"){let l=e.lines.map((s,f)=>v("add",null,f+1,s));return{mode:"file",rows:l,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:l.map((s,f)=>({key:s.key,block:0,side:"new",line:f})),firstLine:e.lines[0]}}}let n=[],t=[],r=[],a;e.hunks.forEach((l,s)=>{n.push({kind:"hunk",header:ce(l)});let f=[],m=[];for(let p of l.lines){let g=v(p.kind,p.oldLine,p.newLine,p.text);n.push(g),p.kind==="del"?(r.push({key:g.key,block:s,side:"old",line:f.length}),f.push(p.text)):p.kind==="add"?(r.push({key:g.key,block:s,side:"new",line:m.length}),m.push(p.text)):(r.push({key:g.key,block:s,side:"new",line:m.length}),f.push(p.text),m.push(p.text)),a===void 0&&(p.oldLine===1||p.newLine===1)&&(a=p.text)}t.push({old:f.join(`
`),new:m.join(`
`)})});let o=e.full;return o!==void 0&&!e.truncated&&e.hunks.every(l=>l.newLines===0||l.newStart+l.newLines-1<=o.length)&&o!==void 0?me(e,o):{mode:"diff",rows:n,highlight:{blocks:t,lines:r,firstLine:a}}}function I(e,n){return`${e}:${String(n)}`}function q(e){let n=new Map;for(let i of e)n.set(i.id,i);let t=i=>{let l=i,s=new Set;for(;l.inReplyToId!==null;){if(s.has(l.id))return l;s.add(l.id);let f=n.get(l.inReplyToId);if(f===void 0)return l;l=f}return l},r=[],a=new Map;for(let i of e){let l=t(i);if(l.id===i.id){r.push(i);continue}let s=a.get(l.id)??[];s.push(i),a.set(l.id,s)}let o=(i,l)=>{let s=Date.parse(i.createdAt)-Date.parse(l.createdAt);return Number.isFinite(s)&&s!==0?s:i.id-l.id};return r.sort(o),r.map(i=>({root:i,replies:(a.get(i.id)??[]).sort(o)}))}function O(e){let n=new Map,t=[];for(let r of e){let{path:a,newLine:o}=r.root;if(a===null||o===null){t.push(r);continue}let i=I(a,o),l=n.get(i)??[];l.push(r),n.set(i,l)}return{byLine:n,general:t}}function z(e){return e.authorName!==""?e.authorName:e.authorLogin}function j(e){let n=new Date(e);if(!Number.isFinite(n.getTime()))return e;let t=r=>String(r).padStart(2,"0");return`${String(n.getFullYear())}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`}var $="pr:gitee:";function B(e){return e===void 0?"":e[0]===e[1]?`#L${String(e[0])}`:`#L${String(e[0])}-L${String(e[1])}`}function ge(e){return e===""||e.startsWith("/")?!1:e.split("/").every(n=>n!==""&&n!=="."&&n!=="..")}function E(e){if(e===void 0||!e.startsWith($))return;let n=e.slice($.length),t=n.indexOf("#"),r=t<0?n:n.slice(0,t),a=t<0?void 0:n.slice(t+1),o=r.split(":");if(o.length<2||o.length>3)return;let i=(o[0]??"").split("/");if(i.length!==2)return;let l=L(i[0]??""),s=L(i[1]??"");if(l===void 0||s===void 0||!/^\d+$/u.test(o[1]??""))return;let f=Number(o[1]);if(!Number.isSafeInteger(f)||f<1)return;let m=o[2];if(!(m!==void 0&&!ge(m))){if(a!==void 0){if(m===void 0)return;let p=/^L(\d+)(?:-L(\d+))?$/u.exec(a);if(p===null)return;let g=Number(p[1]),c=p[2]===void 0?g:Number(p[2]);return g<1||c<1||!Number.isSafeInteger(g)||!Number.isSafeInteger(c)?void 0:{owner:l,repo:s,number:f,path:m,lines:g<=c?[g,c]:[c,g]}}return m===void 0?{owner:l,repo:s,number:f}:{owner:l,repo:s,number:f,path:m}}}function V(e){let n=e.path===void 0?`${e.owner}/${e.repo}`:`${e.path}${B(e.lines)}`;return`PR #${String(e.number)} \xB7 ${n}`}function F(e){let n=`[gitee pr ${e.owner}/${e.repo}#${String(e.number)}]`;return e.path===void 0?n:`${n} ${e.path}${B(e.lines)}`}var k=new Map;var W="lionad.pr-review";var G=require("react"),h=require("react/jsx-runtime");function ye(e){return e<=1?"h4":e===2?"h5":"h6"}var he=/(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(_[^_]+_)|(\[[^\]]+\]\([^)\s]+\))/gu;function R(e){let n=[],t=0,r=0;for(let a of e.matchAll(he)){let o=a.index??0;o>t&&n.push(e.slice(t,o));let i=a[0];if(i.startsWith("`"))n.push((0,h.jsx)("code",{"data-rm":"md-code-inline",children:i.slice(1,-1)},r++));else if(i.startsWith("**"))n.push((0,h.jsx)("strong",{children:i.slice(2,-2)},r++));else if(i.startsWith("*")||i.startsWith("_"))n.push((0,h.jsx)("em",{children:i.slice(1,-1)},r++));else{let l=/^\[([^\]]+)\]\(([^)\s]+)\)$/u.exec(i),s=l?.[1]??i,f=l?.[2]??"";/^https?:\/\//u.test(f)?n.push((0,h.jsx)("a",{href:f,target:"_blank",rel:"noopener noreferrer","data-rm":"md-link",children:s},r++)):n.push(s)}t=o+i.length}return t<e.length&&n.push(e.slice(t)),n}function U(e){return/^\s*([-*+]|\d+\.)\s+/u.test(e)}function K({text:e}){let n=e.replace(/\r\n?/gu,`
`).split(`
`),t=[],r=0,a=0;for(;r<n.length;){let o=n[r]??"",i=/^\s*(```|~~~)/u.exec(o);if(i!==null){let f=i[1]??"```",m=[];for(r+=1;r<n.length&&!(n[r]??"").trimStart().startsWith(f);)m.push(n[r]??""),r+=1;r+=1,t.push((0,h.jsx)("pre",{"data-rm":"md-code",children:(0,h.jsx)("code",{children:m.join(`
`)})},a++));continue}if(o.trim()===""){r+=1;continue}let l=/^(#{1,6})\s+(.*)$/u.exec(o);if(l!==null){let f=ye((l[1]??"#").length);t.push((0,h.jsx)(f,{"data-rm":"md-heading",children:R(l[2]??"")},a++)),r+=1;continue}if(/^\s*(---+|\*\*\*+|___+)\s*$/u.test(o)){t.push((0,h.jsx)("hr",{"data-rm":"md-hr"},a++)),r+=1;continue}if(/^\s*>/u.test(o)){let f=[];for(;r<n.length&&/^\s*>/u.test(n[r]??"");)f.push((n[r]??"").replace(/^\s*>\s?/u,"")),r+=1;t.push((0,h.jsx)("blockquote",{"data-rm":"md-quote",children:R(f.join(" "))},a++));continue}if(U(o)){let f=/^\s*\d+\./u.test(o),m=[];for(;r<n.length&&U(n[r]??"");)m.push((n[r]??"").replace(/^\s*([-*+]|\d+\.)\s+/u,"")),r+=1;let p=f?"ol":"ul";t.push((0,h.jsx)(p,{"data-rm":"md-list",children:m.map((g,c)=>(0,h.jsx)("li",{children:R(g)},c))},a++));continue}let s=[];for(;r<n.length&&(n[r]??"").trim()!==""&&!/^\s*(```|~~~|#{1,6}\s|>|([-*+]|\d+\.)\s)/u.test(n[r]??"")&&!/^\s*(---+|\*\*\*+|___+)\s*$/u.test(n[r]??"");)s.push(n[r]??""),r+=1;t.push((0,h.jsx)("p",{"data-rm":"md-para",children:R(s.join(" "))},a++))}return(0,h.jsx)(G.Fragment,{children:t})}var Q=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function be(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function we(e){return`hl-syn-${e}`}function Y(e,n){let t=Q.map(a=>`  --${n}-syn-${a.id}: ${be(a.id)};`),r=Q.map(a=>{let o=[`color: var(--${n}-syn-${a.id})`];return a.italic===!0&&o.push("font-style: italic"),a.weight!==void 0&&o.push(`font-weight: ${a.weight}`),a.underline===!0&&o.push("text-decoration: underline"),`${e} .${we(a.id)} { ${o.join("; ")}; }`});return[`${e} {`,...t,"}","",...r,""].join(`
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
   startup sheet, where the pull rows also spend it. */
[data-testid="pr-review"] [data-rm="pull-meta"] {
  flex: none;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.05));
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
   as a code block: comfortable line height, headings a step above the body. */
[data-testid="pr-review"] [data-rm="meta-body"] {
  margin-top: 10px;
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 1.6;
  color: var(--dsw-alias-label-primary, #2b2723);
  overflow-wrap: anywhere;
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
`;function J(e=typeof document>"u"?void 0:document){if(e===void 0)return;let n=e.querySelector(`style[${X}]`);if(n!==null)return n;let t=e.createElement("style");return t.setAttribute(X,""),t.textContent=xe,e.head.append(t),t}var d=require("react/jsx-runtime"),ve="detail";function ke(e){return O(q(e))}function Re({text:e,spans:n}){if(n===void 0||n.length===0)return(0,d.jsx)(d.Fragment,{children:e});let t=[],r=0;return n.forEach((a,o)=>{a.from>r&&t.push(e.slice(r,a.from)),t.push((0,d.jsx)("span",{className:a.className,children:e.slice(a.from,a.to)},o)),r=a.to}),r<e.length&&t.push(e.slice(r)),(0,d.jsx)(d.Fragment,{children:t})}function Pe({diff:e,strings:n,highlighter:t,threadsByLine:r,ThreadList:a,onSelectionChange:o,selection:i,focusRange:l}){let s=(0,b.useMemo)(()=>_(e),[e]),[f,m]=(0,b.useState)(k),p=(0,b.useRef)(null),g=(0,b.useRef)(void 0);(0,b.useLayoutEffect)(()=>{let u=p.current;if(u===null)return;let y=l!==void 0?u.querySelector(`[data-new-line="${String(l.from)}"]`):s.mode==="full"?u.querySelector('[data-testid="diff-line"][data-kind="add"],[data-testid="diff-line"][data-kind="del"]'):null;if(y===null){u.scrollTop=0;return}let w=y.getBoundingClientRect().top-u.getBoundingClientRect().top;u.scrollTop=Math.max(0,u.scrollTop+w-60)},[s,l]);let c=u=>{let w=(u instanceof Element?u.closest('[data-testid="diff-line"]'):null)?.getAttribute("data-new-line");if(w==null)return;let T=Number(w);return Number.isInteger(T)&&T>=1?T:void 0},x=u=>{g.current=c(u.target)},te=u=>{let y=g.current;if(g.current=void 0,y===void 0||o===void 0)return;let w=c(u.target)??y;o(y<=w?{from:y,to:w}:{from:w,to:y})};if((0,b.useEffect)(()=>{let u=s.highlight;if(u===null)return;let y=!0;return m(k),t.highlight(e.path,u).then(w=>{y&&m(w)},()=>{y&&m(k)}),()=>{y=!1}},[s,e.path,t]),e.kind==="binary"){let u=e.bytes===null?n.diffUnknownSize:M(e.bytes);return(0,d.jsx)("p",{"data-rm":"diff-binary",children:N(n.diffBinary,{size:u})})}let P=s.rows;if(P.length===0)return(0,d.jsx)("p",{"data-rm":"diff-nochange",children:n.diffNoChange});let S=s.mode==="file",re=s.mode==="full"?P.find(u=>u.kind==="line"&&u.lineKind!=="context")?.key:void 0;return(0,d.jsxs)(d.Fragment,{children:[e.kind==="text"&&e.truncated?(0,d.jsx)("p",{"data-rm":"diff-truncated","data-testid":"diff-truncated",children:n.diffTruncated}):null,(0,d.jsx)("div",{"data-rm":"diff","data-testid":"pr-diff-body","data-mode":s.mode,ref:p,"data-page-keys":"own",tabIndex:-1,onPointerDown:x,onPointerUp:te,children:P.map(u=>{if(u.kind==="hunk")return(0,d.jsx)("div",{"data-rm":"diff-hunk","data-testid":"diff-hunk",children:u.header},`hunk:${u.header}`);let y=u.newLine!==null&&r!==void 0&&a!==void 0?r.get(I(e.path,u.newLine)):void 0;return(0,d.jsxs)(b.Fragment,{children:[(0,d.jsxs)("div",{"data-rm":"diff-line","data-testid":"diff-line","data-kind":u.lineKind,"data-new-line":u.newLine??void 0,"data-old-line":u.oldLine??void 0,...u.key===re?{"data-first-change":"true"}:{},...i!==void 0&&u.newLine!==null&&u.newLine>=i.from&&u.newLine<=i.to?{"data-selected":"true"}:{},...l!==void 0&&u.newLine!==null&&u.newLine>=l.from&&u.newLine<=l.to?{"data-focus":"true"}:{},children:[S?null:(0,d.jsx)("span",{"data-rm":"diff-old","data-testid":"diff-old",children:u.oldLine??""}),(0,d.jsx)("span",{"data-rm":"diff-new","data-testid":"diff-new",children:S?u.newLine??u.oldLine:u.newLine??""}),S?null:(0,d.jsx)("span",{"data-rm":"diff-sign","data-testid":"diff-sign",children:u.sign}),(0,d.jsx)("span",{"data-rm":"diff-text","data-testid":"diff-text",children:(0,d.jsx)(Re,{text:u.text,spans:f.get(u.key)})})]}),y!==void 0&&y.length>0&&a!==void 0?(0,d.jsx)("div",{"data-rm":"line-threads","data-testid":"line-threads","data-line":u.newLine??void 0,children:(0,d.jsx)(a,{threads:y})}):null]},u.key)})})]})}function Z({comment:e}){return(0,d.jsxs)("div",{"data-rm":"comment",children:[(0,d.jsxs)("div",{"data-rm":"comment-head",children:[(0,d.jsx)("span",{"data-rm":"comment-author","data-testid":"comment-author",children:z(e)}),(0,d.jsx)("span",{"data-rm":"comment-time",children:j(e.createdAt)})]}),(0,d.jsx)("div",{"data-rm":"comment-body","data-testid":"comment-body",children:e.body})]})}function Se({threads:e}){return(0,d.jsx)("div",{"data-rm":"threads",children:e.map(n=>(0,d.jsxs)("div",{"data-rm":"thread","data-testid":"comment-thread","data-comment-id":n.root.id,children:[(0,d.jsx)(Z,{comment:n.root}),n.replies.map(t=>(0,d.jsx)("div",{"data-rm":"reply","data-testid":"comment-reply","data-comment-id":t.id,children:(0,d.jsx)(Z,{comment:t})},t.id))]},n.root.id))})}function ee(e){let n={owner:e.owner,repo:e.repo,number:e.number,...e.path===void 0?{}:{path:e.path},...e.path!==void 0&&e.lines!==void 0?{lines:e.lines}:{}},t=F(e);return{kind:"pr.review",label:V(e),clipboardText:t,modelText:t,ref:JSON.stringify(n)}}function ne(e,n){let t={source:W,ref:n.ref,label:n.label,clipboardText:n.clipboardText};if(e.canInsertReference){let a=e.captureSpan();if(a!==void 0){if(e.insertReference(t,a))return"reference";let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.clipboardText,r)?"text":"failed"}function Te({pull:e,strings:n,onQuote:t}){let r=e.labels??[],a=e.testers??[],o=e.body??"";return(0,d.jsxs)("div",{"data-rm":"pull-meta","data-testid":"pr-meta",children:[(0,d.jsxs)("div",{"data-rm":"meta-title",children:[(0,d.jsxs)("span",{"data-rm":"meta-number",children:["#",e.number]}),(0,d.jsx)("h3",{"data-rm":"meta-name",title:e.title,children:e.title}),(0,d.jsx)("span",{"data-rm":"meta-state",children:A(e.state,n)}),e.draft?(0,d.jsx)("span",{"data-rm":"draft",children:n.draft}):null,e.mergeable===!1?(0,d.jsx)("span",{"data-rm":"merge-conflict","data-testid":"merge-conflict",children:n.mergeableConflict}):null,(0,d.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-pull",onClick:t,children:n.quotePull})]}),(0,d.jsxs)("div",{"data-rm":"meta-sub",children:[(0,d.jsx)("span",{"data-rm":"meta-author",children:H(e)}),(0,d.jsx)("span",{"data-rm":"meta-branches",title:D(e),children:D(e)}),e.assignees.length>0?(0,d.jsxs)("span",{"data-rm":"meta-assignees",children:[(0,d.jsx)("span",{"data-rm":"assignees-label",children:n.assigneesLabel}),e.assignees.map(i=>(0,d.jsxs)("span",{"data-rm":"assignee","data-accept":i.accept?"true":"false",children:[i.login," \xB7 ",i.accept?n.accepted:n.pendingReview]},i.login))]}):null,a.length>0?(0,d.jsxs)("span",{"data-rm":"meta-testers","data-testid":"pr-testers",children:[(0,d.jsx)("span",{"data-rm":"testers-label",children:n.testersLabel}),a.map(i=>(0,d.jsxs)("span",{"data-rm":"tester","data-accept":i.accept?"true":"false",children:[i.login," \xB7 ",i.accept?n.accepted:n.pendingReview]},i.login))]}):null]}),r.length>0?(0,d.jsx)("div",{"data-rm":"meta-labels","data-testid":"pr-labels",children:r.map(i=>(0,d.jsx)("span",{"data-rm":"label",children:i},i))}):null,o!==""?(0,d.jsx)("div",{"data-rm":"meta-body","data-testid":"pr-body",children:(0,d.jsx)(K,{text:o})}):null]})}function Ce({selection:e,onQuote:n,strings:t}){return(0,d.jsxs)("div",{"data-rm":"diff-toolbar",children:[(0,d.jsx)("span",{"data-rm":"selection-label","data-testid":"selection-label",children:e===void 0?"":e.from===e.to?`L${String(e.from)}`:`L${String(e.from)}-L${String(e.to)}`}),(0,d.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-lines",disabled:e===void 0,onClick:n,children:t.quoteLines})]})}function Le(e,n){if(e.sessionId===void 0)return;let t=e.resolveReference?.(e.sessionId),r=ee(n);ne({captureSpan:()=>{let o=e.inputActions?.captureInsertion?.();return o===void 0?void 0:{start:o.start,end:o.end,draftRev:o.draftRev}},insertReference:(o,i)=>t?.insertReference?.(o,i)??!1,insertText:(o,i)=>e.inputActions?.insertText?.(o,i)??!1,canInsertReference:e.referenceSourceAvailable?.()===!0},r)!=="failed"?t?.focus?.():t?.notify?.("error",e.failedText)}function De({rawFocus:e,onFocusTarget:n,onConsumed:t}){return(0,b.useEffect)(()=>{if(e===void 0)return;let r=E(e);r!==void 0&&n(r),t()},[e,n,t]),null}

    return module.exports.default ?? module.exports;
  }
});
