window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  chunk: "client.detail.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var $=Object.defineProperty;var me=Object.getOwnPropertyDescriptor;var ye=Object.getOwnPropertyNames;var ge=Object.prototype.hasOwnProperty;var he=(e,n)=>{for(var t in n)$(e,t,{get:n[t],enumerable:!0})},be=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of ye(n))!ge.call(e,a)&&a!==t&&$(e,a,{get:()=>n[a],enumerable:!(r=me(n,a))||r.enumerable});return e};var we=e=>be($({},"__esModule",{value:!0}),e);var Be={};he(Be,{DiffBody:()=>He,DiffToolbar:()=>Ne,FocusIntake:()=>Oe,MetaHeader:()=>Ae,RowMenu:()=>qe,ThreadList:()=>Me,ensureStyles:()=>de,indexComments:()=>Fe,insertReference:()=>fe,prReferencePayload:()=>ue,renderer:()=>Ie,writeQuote:()=>z});module.exports=we(Be);var h=require("react"),le=require("react-dom");function H(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}function W(e){return e.authorName!==""?e.authorName:e.authorLogin}function M(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function xe(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function j(e,n){let t=xe(e);return t==="open"?n.stateOpen:t==="closed"?n.stateClosed:t==="merged"?n.stateMerged:n.stateUnknown}function A(e,n,t){return`https://gitee.com/${e}/${n}/pulls/${String(t)}`}function U(e,n){return e.replace(/\{(\w+)\}/gu,(t,r)=>n[r]??t)}var ve="\u2212";function V(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function ke(e){let n=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?n:`${n} ${e.heading}`}function Re(e){return e==="add"?"+":e==="del"?ve:" "}function E(e,n,t,r){return{kind:"line",key:`${String(n??"x")}:${String(t??"x")}`,lineKind:e,oldLine:n,newLine:t,sign:Re(e),text:r}}function Pe(e,n){let t=[],r=[{old:"",new:n.join(`
`)}],a=[],d=0,l=0,s=i=>{let c=E("context",i+d,i,n[i-1]??"");t.push(c),a.push({key:c.key,block:0,side:"new",line:i-1}),l=i};for(let i of e.hunks){let c=i.lines.find(u=>u.newLine!==null)?.newLine??i.newStart+1;for(let u=l+1;u<c;u+=1)s(u);let p=i.lines.some(u=>u.kind==="del")?r.push({old:i.lines.filter(u=>u.kind!=="add").map(u=>u.text).join(`
`),new:""})-1:0,g=0;for(let u of i.lines){let R=E(u.kind,u.oldLine,u.newLine,u.text);t.push(R),u.kind==="del"?(a.push({key:R.key,block:p,side:"old",line:g}),g+=1,d+=1):(a.push({key:R.key,block:0,side:"new",line:(u.newLine??1)-1}),u.kind==="context"?g+=1:d-=1,l=u.newLine??l)}}for(let i=l+1;i<=n.length;i+=1)s(i);return{mode:"full",rows:t,highlight:{blocks:r,lines:a,firstLine:n[0]}}}function K(e){if(e.kind==="binary")return{mode:"diff",rows:[],highlight:null};if(e.kind==="deleted"){let s=e.lines.map((i,c)=>E("del",c+1,null,i));return{mode:"diff",rows:s,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:s.map((i,c)=>({key:i.key,block:0,side:"old",line:c})),firstLine:e.lines[0]}}}if(e.kind==="added"){let s=e.lines.map((i,c)=>E("add",null,c+1,i));return{mode:"file",rows:s,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:s.map((i,c)=>({key:i.key,block:0,side:"new",line:c})),firstLine:e.lines[0]}}}let n=[],t=[],r=[],a;e.hunks.forEach((s,i)=>{n.push({kind:"hunk",header:ke(s)});let c=[],y=[];for(let p of s.lines){let g=E(p.kind,p.oldLine,p.newLine,p.text);n.push(g),p.kind==="del"?(r.push({key:g.key,block:i,side:"old",line:c.length}),c.push(p.text)):p.kind==="add"?(r.push({key:g.key,block:i,side:"new",line:y.length}),y.push(p.text)):(r.push({key:g.key,block:i,side:"new",line:y.length}),c.push(p.text),y.push(p.text)),a===void 0&&(p.oldLine===1||p.newLine===1)&&(a=p.text)}t.push({old:c.join(`
`),new:y.join(`
`)})});let d=e.full;return d!==void 0&&!e.truncated&&e.hunks.every(s=>s.newLines===0||s.newStart+s.newLines-1<=d.length)&&d!==void 0?Pe(e,d):{mode:"diff",rows:n,highlight:{blocks:t,lines:r,firstLine:a}}}function N(e,n){return`${e}:${String(n)}`}function G(e){let n=new Map;for(let l of e)n.set(l.id,l);let t=l=>{let s=l,i=new Set;for(;s.inReplyToId!==null;){if(i.has(s.id))return s;i.add(s.id);let c=n.get(s.inReplyToId);if(c===void 0)return s;s=c}return s},r=[],a=new Map;for(let l of e){let s=t(l);if(s.id===l.id){r.push(l);continue}let i=a.get(s.id)??[];i.push(l),a.set(s.id,i)}let d=(l,s)=>{let i=Date.parse(l.createdAt)-Date.parse(s.createdAt);return Number.isFinite(i)&&i!==0?i:l.id-s.id};return r.sort(d),r.map(l=>({root:l,replies:(a.get(l.id)??[]).sort(d)}))}function Q(e){let n=new Map,t=[];for(let r of e){let{path:a,newLine:d}=r.root;if(a===null||d===null){t.push(r);continue}let l=N(a,d),s=n.get(l)??[];s.push(r),n.set(l,s)}return{byLine:n,general:t}}function Y(e){return e.authorName!==""?e.authorName:e.authorLogin}function X(e){let n=new Date(e);if(!Number.isFinite(n.getTime()))return e;let t=r=>String(r).padStart(2,"0");return`${String(n.getFullYear())}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`}var B="pr:gitee:";function J(e){return e===void 0?"":e[0]===e[1]?`#L${String(e[0])}`:`#L${String(e[0])}-L${String(e[1])}`}function Se(e){return e===""||e.startsWith("/")?!1:e.split("/").every(n=>n!==""&&n!=="."&&n!=="..")}function q(e){if(e===void 0||!e.startsWith(B))return;let n=e.slice(B.length),t=n.indexOf("#"),r=t<0?n:n.slice(0,t),a=t<0?void 0:n.slice(t+1),d=r.split(":");if(d.length<2||d.length>3)return;let l=(d[0]??"").split("/");if(l.length!==2)return;let s=H(l[0]??""),i=H(l[1]??"");if(s===void 0||i===void 0||!/^\d+$/u.test(d[1]??""))return;let c=Number(d[1]);if(!Number.isSafeInteger(c)||c<1)return;let y=d[2];if(!(y!==void 0&&!Se(y))){if(a!==void 0){if(y===void 0)return;let p=/^L(\d+)(?:-L(\d+))?$/u.exec(a);if(p===null)return;let g=Number(p[1]),u=p[2]===void 0?g:Number(p[2]);return g<1||u<1||!Number.isSafeInteger(g)||!Number.isSafeInteger(u)?void 0:{owner:s,repo:i,number:c,path:y,lines:g<=u?[g,u]:[u,g]}}return y===void 0?{owner:s,repo:i,number:c}:{owner:s,repo:i,number:c,path:y}}}function Z(e){let n=e.path===void 0?`${e.owner}/${e.repo}`:`${e.path}${J(e.lines)}`;return`PR #${String(e.number)} \xB7 ${n}`}function _(e){let n=`[gitee pr ${e.owner}/${e.repo}#${String(e.number)}]`;return e.path===void 0?n:`${n} ${e.path}${J(e.lines)}`}var I=new Map;var ee="lionad.pr-review";var te=require("react"),v=require("react/jsx-runtime");function Te(e){return e<=1?"h4":e===2?"h5":"h6"}var Ce=/(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(_[^_]+_)|(\[[^\]]+\]\([^)\s]+\))/gu;function F(e){let n=[],t=0,r=0;for(let a of e.matchAll(Ce)){let d=a.index??0;d>t&&n.push(e.slice(t,d));let l=a[0];if(l.startsWith("`"))n.push((0,v.jsx)("code",{"data-rm":"md-code-inline",children:l.slice(1,-1)},r++));else if(l.startsWith("**"))n.push((0,v.jsx)("strong",{children:l.slice(2,-2)},r++));else if(l.startsWith("*")||l.startsWith("_"))n.push((0,v.jsx)("em",{children:l.slice(1,-1)},r++));else{let s=/^\[([^\]]+)\]\(([^)\s]+)\)$/u.exec(l),i=s?.[1]??l,c=s?.[2]??"";/^https?:\/\//u.test(c)?n.push((0,v.jsx)("a",{href:c,target:"_blank",rel:"noopener noreferrer","data-rm":"md-link",children:i},r++)):n.push(i)}t=d+l.length}return t<e.length&&n.push(e.slice(t)),n}function ne(e){return/^\s*([-*+]|\d+\.)\s+/u.test(e)}function re({text:e}){let n=e.replace(/\r\n?/gu,`
`).split(`
`),t=[],r=0,a=0;for(;r<n.length;){let d=n[r]??"",l=/^\s*(```|~~~)/u.exec(d);if(l!==null){let c=l[1]??"```",y=[];for(r+=1;r<n.length&&!(n[r]??"").trimStart().startsWith(c);)y.push(n[r]??""),r+=1;r+=1,t.push((0,v.jsx)("pre",{"data-rm":"md-code",children:(0,v.jsx)("code",{children:y.join(`
`)})},a++));continue}if(d.trim()===""){r+=1;continue}let s=/^(#{1,6})\s+(.*)$/u.exec(d);if(s!==null){let c=Te((s[1]??"#").length);t.push((0,v.jsx)(c,{"data-rm":"md-heading",children:F(s[2]??"")},a++)),r+=1;continue}if(/^\s*(---+|\*\*\*+|___+)\s*$/u.test(d)){t.push((0,v.jsx)("hr",{"data-rm":"md-hr"},a++)),r+=1;continue}if(/^\s*>/u.test(d)){let c=[];for(;r<n.length&&/^\s*>/u.test(n[r]??"");)c.push((n[r]??"").replace(/^\s*>\s?/u,"")),r+=1;t.push((0,v.jsx)("blockquote",{"data-rm":"md-quote",children:F(c.join(" "))},a++));continue}if(ne(d)){let c=/^\s*\d+\./u.test(d),y=[];for(;r<n.length&&ne(n[r]??"");)y.push((n[r]??"").replace(/^\s*([-*+]|\d+\.)\s+/u,"")),r+=1;let p=c?"ol":"ul";t.push((0,v.jsx)(p,{"data-rm":"md-list",children:y.map((g,u)=>(0,v.jsx)("li",{children:F(g)},u))},a++));continue}let i=[];for(;r<n.length&&(n[r]??"").trim()!==""&&!/^\s*(```|~~~|#{1,6}\s|>|([-*+]|\d+\.)\s)/u.test(n[r]??"")&&!/^\s*(---+|\*\*\*+|___+)\s*$/u.test(n[r]??"");)i.push(n[r]??""),r+=1;t.push((0,v.jsx)("p",{"data-rm":"md-para",children:F(i.join(" "))},a++))}return(0,v.jsx)(te.Fragment,{children:t})}var ie=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function Le(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function Ee(e){return`hl-syn-${e}`}function ae(e,n){let t=ie.map(a=>`  --${n}-syn-${a.id}: ${Le(a.id)};`),r=ie.map(a=>{let d=[`color: var(--${n}-syn-${a.id})`];return a.italic===!0&&d.push("font-style: italic"),a.weight!==void 0&&d.push(`font-weight: ${a.weight}`),a.underline===!0&&d.push("text-decoration: underline"),`${e} .${Ee(a.id)} { ${d.join("; ")}; }`});return[`${e} {`,...t,"}","",...r,""].join(`
`)}var oe="data-dsh-pr-review-detail",De=`${ae('[data-testid="pr-review"]',"prr")}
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
`;function de(e=typeof document>"u"?void 0:document){if(e===void 0)return;let n=e.querySelector(`style[${oe}]`);if(n!==null)return n;let t=e.createElement("style");return t.setAttribute(oe,""),t.textContent=De,e.head.append(t),t}var o=require("react/jsx-runtime"),Ie="detail";function Fe(e){return Q(G(e))}function $e({text:e,spans:n}){if(n===void 0||n.length===0)return(0,o.jsx)(o.Fragment,{children:e});let t=[],r=0;return n.forEach((a,d)=>{a.from>r&&t.push(e.slice(r,a.from)),t.push((0,o.jsx)("span",{className:a.className,children:e.slice(a.from,a.to)},d)),r=a.to}),r<e.length&&t.push(e.slice(r)),(0,o.jsx)(o.Fragment,{children:t})}function He({diff:e,strings:n,highlighter:t,threadsByLine:r,ThreadList:a,onSelectionChange:d,selection:l,focusRange:s}){let i=(0,h.useMemo)(()=>K(e),[e]),[c,y]=(0,h.useState)(I),p=(0,h.useRef)(null),g=(0,h.useRef)(void 0);(0,h.useLayoutEffect)(()=>{let f=p.current;if(f===null)return;let w=s!==void 0?f.querySelector(`[data-new-line="${String(s.from)}"]`):i.mode==="full"?f.querySelector('[data-testid="diff-line"][data-kind="add"],[data-testid="diff-line"][data-kind="del"]'):null;if(w===null){f.scrollTop=0;return}let k=w.getBoundingClientRect().top-f.getBoundingClientRect().top;f.scrollTop=Math.max(0,f.scrollTop+k-60)},[i,s]);let u=f=>{let k=(f instanceof Element?f.closest('[data-testid="diff-line"]'):null)?.getAttribute("data-new-line");if(k==null)return;let L=Number(k);return Number.isInteger(L)&&L>=1?L:void 0},R=f=>{g.current=u(f.target)},T=f=>{let w=g.current;if(g.current=void 0,w===void 0||d===void 0)return;let k=u(f.target)??w;d(w<=k?{from:w,to:k}:{from:k,to:w})};if((0,h.useEffect)(()=>{let f=i.highlight;if(f===null)return;let w=!0;return y(I),t.highlight(e.path,f).then(k=>{w&&y(k)},()=>{w&&y(I)}),()=>{w=!1}},[i,e.path,t]),e.kind==="binary"){let f=e.bytes===null?n.diffUnknownSize:V(e.bytes);return(0,o.jsx)("p",{"data-rm":"diff-binary",children:U(n.diffBinary,{size:f})})}let C=i.rows;if(C.length===0)return(0,o.jsx)("p",{"data-rm":"diff-nochange",children:n.diffNoChange});let P=i.mode==="file",D=i.mode==="full"?C.find(f=>f.kind==="line"&&f.lineKind!=="context")?.key:void 0;return(0,o.jsxs)(o.Fragment,{children:[e.kind==="text"&&e.truncated?(0,o.jsx)("p",{"data-rm":"diff-truncated","data-testid":"diff-truncated",children:n.diffTruncated}):null,(0,o.jsx)("div",{"data-rm":"diff","data-testid":"pr-diff-body","data-mode":i.mode,ref:p,"data-page-keys":"own",tabIndex:-1,onPointerDown:R,onPointerUp:T,children:C.map(f=>{if(f.kind==="hunk")return(0,o.jsx)("div",{"data-rm":"diff-hunk","data-testid":"diff-hunk",children:f.header},`hunk:${f.header}`);let w=f.newLine!==null&&r!==void 0&&a!==void 0?r.get(N(e.path,f.newLine)):void 0;return(0,o.jsxs)(h.Fragment,{children:[(0,o.jsxs)("div",{"data-rm":"diff-line","data-testid":"diff-line","data-kind":f.lineKind,"data-new-line":f.newLine??void 0,"data-old-line":f.oldLine??void 0,...f.key===D?{"data-first-change":"true"}:{},...l!==void 0&&f.newLine!==null&&f.newLine>=l.from&&f.newLine<=l.to?{"data-selected":"true"}:{},...s!==void 0&&f.newLine!==null&&f.newLine>=s.from&&f.newLine<=s.to?{"data-focus":"true"}:{},children:[P?null:(0,o.jsx)("span",{"data-rm":"diff-old","data-testid":"diff-old",children:f.oldLine??""}),(0,o.jsx)("span",{"data-rm":"diff-new","data-testid":"diff-new",children:P?f.newLine??f.oldLine:f.newLine??""}),P?null:(0,o.jsx)("span",{"data-rm":"diff-sign","data-testid":"diff-sign",children:f.sign}),(0,o.jsx)("span",{"data-rm":"diff-text","data-testid":"diff-text",children:(0,o.jsx)($e,{text:f.text,spans:c.get(f.key)})})]}),w!==void 0&&w.length>0&&a!==void 0?(0,o.jsx)("div",{"data-rm":"line-threads","data-testid":"line-threads","data-line":f.newLine??void 0,children:(0,o.jsx)(a,{threads:w})}):null]},f.key)})})]})}function se({comment:e}){return(0,o.jsxs)("div",{"data-rm":"comment",children:[(0,o.jsxs)("div",{"data-rm":"comment-head",children:[(0,o.jsx)("span",{"data-rm":"comment-author","data-testid":"comment-author",children:Y(e)}),(0,o.jsx)("span",{"data-rm":"comment-time",children:X(e.createdAt)})]}),(0,o.jsx)("div",{"data-rm":"comment-body","data-testid":"comment-body",children:e.body})]})}function Me({threads:e}){return(0,o.jsx)("div",{"data-rm":"threads",children:e.map(n=>(0,o.jsxs)("div",{"data-rm":"thread","data-testid":"comment-thread","data-comment-id":n.root.id,children:[(0,o.jsx)(se,{comment:n.root}),n.replies.map(t=>(0,o.jsx)("div",{"data-rm":"reply","data-testid":"comment-reply","data-comment-id":t.id,children:(0,o.jsx)(se,{comment:t})},t.id))]},n.root.id))})}function ue(e){let n={owner:e.owner,repo:e.repo,number:e.number,...e.path===void 0?{}:{path:e.path},...e.path!==void 0&&e.lines!==void 0?{lines:e.lines}:{}},t=_(e);return{kind:"pr.review",label:Z(e),clipboardText:t,modelText:t,ref:JSON.stringify(n)}}function fe(e,n){let t={source:ee,ref:n.ref,label:n.label,clipboardText:n.clipboardText};if(e.canInsertReference){let a=e.captureSpan();if(a!==void 0){if(e.insertReference(t,a))return"reference";let d=e.captureSpan();if(d!==void 0&&e.insertReference(t,d))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.clipboardText,r)?"text":"failed"}function Ae({pull:e,strings:n,onQuote:t,openUrl:r,onNotice:a}){let d=e.labels??[],l=e.testers??[],s=e.body??"",i=(0,h.useRef)(null),[c,y]=(0,h.useState)(!1),[p,g]=(0,h.useState)(!1);return(0,h.useLayoutEffect)(()=>{if(p)return;let u=i.current;if(u===null){y(!1);return}let R=()=>{y(u.scrollHeight>u.clientHeight+1)};if(R(),typeof ResizeObserver>"u")return;let T=new ResizeObserver(R);return T.observe(u),()=>{T.disconnect()}},[s,p]),(0,o.jsxs)("div",{"data-rm":"pull-meta","data-testid":"pr-meta","data-expanded":p?"true":void 0,children:[(0,o.jsxs)("div",{"data-rm":"meta-title",children:[(0,o.jsxs)("span",{"data-rm":"meta-number",children:["#",e.number]}),(0,o.jsx)("h3",{"data-rm":"meta-name",title:e.title,children:e.title}),(0,o.jsx)("span",{"data-rm":"meta-state",children:j(e.state,n)}),e.draft?(0,o.jsx)("span",{"data-rm":"draft",children:n.draft}):null,e.mergeable===!1?(0,o.jsx)("span",{"data-rm":"merge-conflict","data-testid":"merge-conflict",children:n.mergeableConflict}):null,(0,o.jsx)("button",{type:"button","data-rm":"open","data-testid":"open-pull",disabled:r===void 0,onClick:()=>{let u=null;try{u=window.open(r??"","_blank","noopener,noreferrer")}catch{u=null}a(u===null?n.openBlocked:void 0)},children:n.openInBrowser}),(0,o.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-pull",onClick:t,children:n.quotePull})]}),(0,o.jsxs)("div",{"data-rm":"meta-sub",children:[(0,o.jsx)("span",{"data-rm":"meta-author",children:W(e)}),(0,o.jsx)("span",{"data-rm":"meta-branches",title:M(e),children:M(e)}),e.assignees.length>0?(0,o.jsxs)("span",{"data-rm":"meta-assignees",children:[(0,o.jsx)("span",{"data-rm":"assignees-label",children:n.assigneesLabel}),e.assignees.map(u=>(0,o.jsxs)("span",{"data-rm":"assignee","data-accept":u.accept?"true":"false",children:[u.login," \xB7 ",u.accept?n.accepted:n.pendingReview]},u.login))]}):null,l.length>0?(0,o.jsxs)("span",{"data-rm":"meta-testers","data-testid":"pr-testers",children:[(0,o.jsx)("span",{"data-rm":"testers-label",children:n.testersLabel}),l.map(u=>(0,o.jsxs)("span",{"data-rm":"tester","data-accept":u.accept?"true":"false",children:[u.login," \xB7 ",u.accept?n.accepted:n.pendingReview]},u.login))]}):null]}),d.length>0?(0,o.jsx)("div",{"data-rm":"meta-labels","data-testid":"pr-labels",children:d.map(u=>(0,o.jsx)("span",{"data-rm":"label",children:u},u))}):null,s!==""?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("div",{"data-rm":"meta-body","data-testid":"pr-body","data-clipped":c&&!p?"true":void 0,ref:i,children:(0,o.jsx)(re,{text:s})}),c||p?(0,o.jsx)("button",{type:"button","data-rm":"meta-more","data-testid":"pr-meta-more","aria-expanded":p,onClick:()=>{g(u=>!u)},children:p?n.metaCollapse:n.metaExpand}):null]}):null]})}function Ne({selection:e,onQuote:n,strings:t}){return(0,o.jsxs)("div",{"data-rm":"diff-toolbar",children:[(0,o.jsx)("span",{"data-rm":"selection-label","data-testid":"selection-label",children:e===void 0?"":e.from===e.to?`L${String(e.from)}`:`L${String(e.from)}-L${String(e.to)}`}),(0,o.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-lines",disabled:e===void 0,onClick:n,children:t.quoteLines})]})}function z(e,n){if(e.sessionId===void 0)return;let t=e.resolveReference?.(e.sessionId),r=ue(n);fe({captureSpan:()=>{let d=e.inputActions?.captureInsertion?.();return d===void 0?void 0:{start:d.start,end:d.end,draftRev:d.draftRev}},insertReference:(d,l)=>t?.insertReference?.(d,l)??!1,insertText:(d,l)=>e.inputActions?.insertText?.(d,l)??!1,canInsertReference:e.referenceSourceAvailable?.()===!0},r)!=="failed"?t?.focus?.():t?.notify?.("error",e.failedText)}function qe({x:e,y:n,kind:t,owner:r,repo:a,number:d,path:l,trigger:s,labels:i,quoteDeps:c,onClose:y,onNotice:p}){let g=(0,h.useRef)(null),[u,R]=(0,h.useState)({left:e,top:n}),[T,C]=(0,h.useState)(void 0),P=(0,h.useRef)(y);P.current=y;let D=(0,h.useRef)(s);D.current=s,(0,h.useLayoutEffect)(()=>{let m=g.current;if(m===null)return;let b=8,x=m.offsetWidth,S=m.offsetHeight;R({left:Math.min(Math.max(e,b),Math.max(b,window.innerWidth-x-b)),top:Math.min(Math.max(n,b),Math.max(b,window.innerHeight-S-b))})},[e,n]),(0,h.useEffect)(()=>{let m=x=>{x.target instanceof Node&&g.current?.contains(x.target)===!0||P.current()},b=x=>{x.key!=="Escape"||x.isComposing||(x.preventDefault(),x.stopPropagation(),P.current())};return document.addEventListener("pointerdown",m),document.addEventListener("keydown",b,!0),g.current?.querySelector('[role="menuitem"]')?.focus({preventScroll:!0}),()=>{document.removeEventListener("pointerdown",m),document.removeEventListener("keydown",b,!0);let x=D.current;x.isConnected&&x.focus({preventScroll:!0})}},[]);let f=m=>{let b=Array.from(g.current?.querySelectorAll('[role="menuitem"]')??[]);if(b.length===0)return;let x=b.indexOf(document.activeElement),S;m.key==="ArrowDown"?S=x<0?0:(x+1)%b.length:m.key==="ArrowUp"?S=x<=0?b.length-1:x-1:m.key==="Home"?S=0:m.key==="End"&&(S=b.length-1),S!==void 0&&(m.preventDefault(),m.stopPropagation(),b[S]?.focus({preventScroll:!0}))},w=m=>{P.current(),setTimeout(m,0)},k=()=>{let m=null;try{m=window.open(A(r,a,d),"_blank","noopener,noreferrer")}catch{m=null}p(m===null?i.openBlocked:void 0)},L=m=>{let b=typeof navigator>"u"?void 0:navigator.clipboard;if(b?.writeText===void 0){p(i.copyFailed);return}b.writeText(m).then(()=>p(void 0),()=>p(i.copyFailed))},O=()=>{if(t==="pull"){z(c,{owner:r,repo:a,number:d});return}l!==void 0&&z(c,{owner:r,repo:a,number:d,path:l})},pe=t==="pull"?[{id:"open",label:i.openInBrowser,run:k},{id:"copy-link",label:i.copyPullLink,run:()=>L(A(r,a,d))},{id:"quote",label:i.quoteToInput,run:O}]:[{id:"copy-path",label:i.copyPath,run:()=>{l!==void 0&&L(l)}},{id:"quote",label:i.quoteToInput,run:O}];return(0,le.createPortal)((0,o.jsx)("div",{ref:g,role:"menu","data-testid":"pr-context-menu",style:{..._e,...u},onKeyDown:f,onContextMenu:m=>m.preventDefault(),children:pe.map(m=>(0,o.jsx)("button",{type:"button",role:"menuitem","data-testid":"pr-context-menu-item","data-action":m.id,style:T===m.id?ze:ce,onMouseEnter:()=>C(m.id),onMouseLeave:()=>C(b=>b===m.id?void 0:b),onClick:()=>w(m.run),children:m.label},m.id))}),document.body)}var _e={position:"fixed",zIndex:60,minWidth:184,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.35))",borderRadius:8,background:"rgb(from var(--dsw-alias-bg-layer-2, Canvas) r g b / 1)",color:"var(--dsw-alias-label-primary, inherit)",boxShadow:"0 10px 28px rgba(0, 0, 0, 0.22)",fontFamily:"var(--dsh-font-sans, ui-sans-serif, system-ui, sans-serif)",fontSize:"var(--dsh-content-font-size, 14px)",lineHeight:1.45},ce={display:"block",width:"100%",minHeight:28,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"},ze={...ce,background:"var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12))"};function Oe({rawFocus:e,onFocusTarget:n,onConsumed:t}){return(0,h.useEffect)(()=>{if(e===void 0)return;let r=q(e);r!==void 0&&n(r),t()},[e,n,t]),null}

    return module.exports.default ?? module.exports;
  }
});
