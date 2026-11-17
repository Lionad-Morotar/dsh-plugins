window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  chunk: "client.detail.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var S=Object.defineProperty;var Z=Object.getOwnPropertyDescriptor;var ee=Object.getOwnPropertyNames;var ne=Object.prototype.hasOwnProperty;var te=(e,n)=>{for(var t in n)S(e,t,{get:n[t],enumerable:!0})},re=(e,n,t,i)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of ee(n))!ne.call(e,a)&&a!==t&&S(e,a,{get:()=>n[a],enumerable:!(i=Z(n,a))||i.enumerable});return e};var ie=e=>re(S({},"__esModule",{value:!0}),e);var Re={};te(Re,{DiffBody:()=>he,DiffToolbar:()=>xe,FocusIntake:()=>ke,MetaHeader:()=>we,ThreadList:()=>be,ensureStyles:()=>W,indexComments:()=>ye,insertReference:()=>Y,prReferencePayload:()=>Q,renderer:()=>me,writeQuote:()=>ve});module.exports=ie(Re);var h=require("react");function C(e){if(!(e==="."||e===".."))return/^[A-Za-z0-9_.-]+$/u.test(e)?e:void 0}function F(e){return e.authorName!==""?e.authorName:e.authorLogin}function T(e){return`${e.head.ref} \u2192 ${e.base.ref}`}function oe(e){return e==="open"||e==="closed"||e==="merged"?e:"unknown"}function $(e,n){let t=oe(e);return t==="open"?n.stateOpen:t==="closed"?n.stateClosed:t==="merged"?n.stateMerged:n.stateUnknown}function H(e,n){return e.replace(/\{(\w+)\}/gu,(t,i)=>n[i]??t)}var ae="\u2212";function A(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function de(e){let n=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?n:`${n} ${e.heading}`}function se(e){return e==="add"?"+":e==="del"?ae:" "}function x(e,n,t,i){return{kind:"line",key:`${String(n??"x")}:${String(t??"x")}`,lineKind:e,oldLine:n,newLine:t,sign:se(e),text:i}}function le(e,n){let t=[],i=[{old:"",new:n.join(`
`)}],a=[],l=0,u=0,s=r=>{let c=x("context",r+l,r,n[r-1]??"");t.push(c),a.push({key:c.key,block:0,side:"new",line:r-1}),u=r};for(let r of e.hunks){let c=r.lines.find(f=>f.newLine!==null)?.newLine??r.newStart+1;for(let f=u+1;f<c;f+=1)s(f);let p=r.lines.some(f=>f.kind==="del")?i.push({old:r.lines.filter(f=>f.kind!=="add").map(f=>f.text).join(`
`),new:""})-1:0,m=0;for(let f of r.lines){let w=x(f.kind,f.oldLine,f.newLine,f.text);t.push(w),f.kind==="del"?(a.push({key:w.key,block:p,side:"old",line:m}),m+=1,l+=1):(a.push({key:w.key,block:0,side:"new",line:(f.newLine??1)-1}),f.kind==="context"?m+=1:l-=1,u=f.newLine??u)}}for(let r=u+1;r<=n.length;r+=1)s(r);return{mode:"full",rows:t,highlight:{blocks:i,lines:a,firstLine:n[0]}}}function N(e){if(e.kind==="binary")return{mode:"diff",rows:[],highlight:null};if(e.kind==="deleted"){let s=e.lines.map((r,c)=>x("del",c+1,null,r));return{mode:"diff",rows:s,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:s.map((r,c)=>({key:r.key,block:0,side:"old",line:c})),firstLine:e.lines[0]}}}if(e.kind==="added"){let s=e.lines.map((r,c)=>x("add",null,c+1,r));return{mode:"file",rows:s,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:s.map((r,c)=>({key:r.key,block:0,side:"new",line:c})),firstLine:e.lines[0]}}}let n=[],t=[],i=[],a;e.hunks.forEach((s,r)=>{n.push({kind:"hunk",header:de(s)});let c=[],y=[];for(let p of s.lines){let m=x(p.kind,p.oldLine,p.newLine,p.text);n.push(m),p.kind==="del"?(i.push({key:m.key,block:r,side:"old",line:c.length}),c.push(p.text)):p.kind==="add"?(i.push({key:m.key,block:r,side:"new",line:y.length}),y.push(p.text)):(i.push({key:m.key,block:r,side:"new",line:y.length}),c.push(p.text),y.push(p.text)),a===void 0&&(p.oldLine===1||p.newLine===1)&&(a=p.text)}t.push({old:c.join(`
`),new:y.join(`
`)})});let l=e.full;return l!==void 0&&!e.truncated&&e.hunks.every(s=>s.newLines===0||s.newStart+s.newLines-1<=l.length)&&l!==void 0?le(e,l):{mode:"diff",rows:n,highlight:{blocks:t,lines:i,firstLine:a}}}function L(e,n){return`${e}:${String(n)}`}function M(e){let n=new Map;for(let u of e)n.set(u.id,u);let t=u=>{let s=u,r=new Set;for(;s.inReplyToId!==null;){if(r.has(s.id))return s;r.add(s.id);let c=n.get(s.inReplyToId);if(c===void 0)return s;s=c}return s},i=[],a=new Map;for(let u of e){let s=t(u);if(s.id===u.id){i.push(u);continue}let r=a.get(s.id)??[];r.push(u),a.set(s.id,r)}let l=(u,s)=>{let r=Date.parse(u.createdAt)-Date.parse(s.createdAt);return Number.isFinite(r)&&r!==0?r:u.id-s.id};return i.sort(l),i.map(u=>({root:u,replies:(a.get(u.id)??[]).sort(l)}))}function q(e){let n=new Map,t=[];for(let i of e){let{path:a,newLine:l}=i.root;if(a===null||l===null){t.push(i);continue}let u=L(a,l),s=n.get(u)??[];s.push(i),n.set(u,s)}return{byLine:n,general:t}}function O(e){return e.authorName!==""?e.authorName:e.authorLogin}function _(e){let n=new Date(e);if(!Number.isFinite(n.getTime()))return e;let t=i=>String(i).padStart(2,"0");return`${String(n.getFullYear())}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`}var E="pr:gitee:";function z(e){return e===void 0?"":e[0]===e[1]?`#L${String(e[0])}`:`#L${String(e[0])}-L${String(e[1])}`}function ue(e){return e===""||e.startsWith("/")?!1:e.split("/").every(n=>n!==""&&n!=="."&&n!=="..")}function D(e){if(e===void 0||!e.startsWith(E))return;let n=e.slice(E.length),t=n.indexOf("#"),i=t<0?n:n.slice(0,t),a=t<0?void 0:n.slice(t+1),l=i.split(":");if(l.length<2||l.length>3)return;let u=(l[0]??"").split("/");if(u.length!==2)return;let s=C(u[0]??""),r=C(u[1]??"");if(s===void 0||r===void 0||!/^\d+$/u.test(l[1]??""))return;let c=Number(l[1]);if(!Number.isSafeInteger(c)||c<1)return;let y=l[2];if(!(y!==void 0&&!ue(y))){if(a!==void 0){if(y===void 0)return;let p=/^L(\d+)(?:-L(\d+))?$/u.exec(a);if(p===null)return;let m=Number(p[1]),f=p[2]===void 0?m:Number(p[2]);return m<1||f<1||!Number.isSafeInteger(m)||!Number.isSafeInteger(f)?void 0:{owner:s,repo:r,number:c,path:y,lines:m<=f?[m,f]:[f,m]}}return y===void 0?{owner:s,repo:r,number:c}:{owner:s,repo:r,number:c,path:y}}}function j(e){let n=e.path===void 0?`${e.owner}/${e.repo}`:`${e.path}${z(e.lines)}`;return`PR #${String(e.number)} \xB7 ${n}`}function I(e){let n=`[gitee pr ${e.owner}/${e.repo}#${String(e.number)}]`;return e.path===void 0?n:`${n} ${e.path}${z(e.lines)}`}var v=new Map;var B="lionad.pr-review";var V=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function fe(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function ce(e){return`hl-syn-${e}`}function U(e,n){let t=V.map(a=>`  --${n}-syn-${a.id}: ${fe(a.id)};`),i=V.map(a=>{let l=[`color: var(--${n}-syn-${a.id})`];return a.italic===!0&&l.push("font-style: italic"),a.weight!==void 0&&l.push(`font-weight: ${a.weight}`),a.underline===!0&&l.push("text-decoration: underline"),`${e} .${ce(a.id)} { ${l.join("; ")}; }`});return[`${e} {`,...t,"}","",...i,""].join(`
`)}var G="data-dsh-pr-review-detail",pe=`${U('[data-testid="pr-review"]',"prr")}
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
`;function W(e=typeof document>"u"?void 0:document){if(e===void 0)return;let n=e.querySelector(`style[${G}]`);if(n!==null)return n;let t=e.createElement("style");return t.setAttribute(G,""),t.textContent=pe,e.head.append(t),t}var o=require("react/jsx-runtime"),me="detail";function ye(e){return q(M(e))}function ge({text:e,spans:n}){if(n===void 0||n.length===0)return(0,o.jsx)(o.Fragment,{children:e});let t=[],i=0;return n.forEach((a,l)=>{a.from>i&&t.push(e.slice(i,a.from)),t.push((0,o.jsx)("span",{className:a.className,children:e.slice(a.from,a.to)},l)),i=a.to}),i<e.length&&t.push(e.slice(i)),(0,o.jsx)(o.Fragment,{children:t})}function he({diff:e,strings:n,highlighter:t,threadsByLine:i,ThreadList:a,onSelectionChange:l,selection:u,focusRange:s}){let r=(0,h.useMemo)(()=>N(e),[e]),[c,y]=(0,h.useState)(v),p=(0,h.useRef)(null),m=(0,h.useRef)(void 0);(0,h.useLayoutEffect)(()=>{let d=p.current;if(d===null)return;let g=s!==void 0?d.querySelector(`[data-new-line="${String(s.from)}"]`):r.mode==="full"?d.querySelector('[data-testid="diff-line"][data-kind="add"],[data-testid="diff-line"][data-kind="del"]'):null;if(g===null){d.scrollTop=0;return}let b=g.getBoundingClientRect().top-d.getBoundingClientRect().top;d.scrollTop=Math.max(0,d.scrollTop+b-60)},[r,s]);let f=d=>{let b=(d instanceof Element?d.closest('[data-testid="diff-line"]'):null)?.getAttribute("data-new-line");if(b==null)return;let P=Number(b);return Number.isInteger(P)&&P>=1?P:void 0},w=d=>{m.current=f(d.target)},X=d=>{let g=m.current;if(m.current=void 0,g===void 0||l===void 0)return;let b=f(d.target)??g;l(g<=b?{from:g,to:b}:{from:b,to:g})};if((0,h.useEffect)(()=>{let d=r.highlight;if(d===null)return;let g=!0;return y(v),t.highlight(e.path,d).then(b=>{g&&y(b)},()=>{g&&y(v)}),()=>{g=!1}},[r,e.path,t]),e.kind==="binary"){let d=e.bytes===null?n.diffUnknownSize:A(e.bytes);return(0,o.jsx)("p",{"data-rm":"diff-binary",children:H(n.diffBinary,{size:d})})}let k=r.rows;if(k.length===0)return(0,o.jsx)("p",{"data-rm":"diff-nochange",children:n.diffNoChange});let R=r.mode==="file",J=r.mode==="full"?k.find(d=>d.kind==="line"&&d.lineKind!=="context")?.key:void 0;return(0,o.jsxs)(o.Fragment,{children:[e.kind==="text"&&e.truncated?(0,o.jsx)("p",{"data-rm":"diff-truncated","data-testid":"diff-truncated",children:n.diffTruncated}):null,(0,o.jsx)("div",{"data-rm":"diff","data-testid":"pr-diff-body","data-mode":r.mode,ref:p,"data-page-keys":"own",tabIndex:-1,onPointerDown:w,onPointerUp:X,children:k.map(d=>{if(d.kind==="hunk")return(0,o.jsx)("div",{"data-rm":"diff-hunk","data-testid":"diff-hunk",children:d.header},`hunk:${d.header}`);let g=d.newLine!==null&&i!==void 0&&a!==void 0?i.get(L(e.path,d.newLine)):void 0;return(0,o.jsxs)(h.Fragment,{children:[(0,o.jsxs)("div",{"data-rm":"diff-line","data-testid":"diff-line","data-kind":d.lineKind,"data-new-line":d.newLine??void 0,"data-old-line":d.oldLine??void 0,...d.key===J?{"data-first-change":"true"}:{},...u!==void 0&&d.newLine!==null&&d.newLine>=u.from&&d.newLine<=u.to?{"data-selected":"true"}:{},...s!==void 0&&d.newLine!==null&&d.newLine>=s.from&&d.newLine<=s.to?{"data-focus":"true"}:{},children:[R?null:(0,o.jsx)("span",{"data-rm":"diff-old","data-testid":"diff-old",children:d.oldLine??""}),(0,o.jsx)("span",{"data-rm":"diff-new","data-testid":"diff-new",children:R?d.newLine??d.oldLine:d.newLine??""}),R?null:(0,o.jsx)("span",{"data-rm":"diff-sign","data-testid":"diff-sign",children:d.sign}),(0,o.jsx)("span",{"data-rm":"diff-text","data-testid":"diff-text",children:(0,o.jsx)(ge,{text:d.text,spans:c.get(d.key)})})]}),g!==void 0&&g.length>0&&a!==void 0?(0,o.jsx)("div",{"data-rm":"line-threads","data-testid":"line-threads","data-line":d.newLine??void 0,children:(0,o.jsx)(a,{threads:g})}):null]},d.key)})})]})}function K({comment:e}){return(0,o.jsxs)("div",{"data-rm":"comment",children:[(0,o.jsxs)("div",{"data-rm":"comment-head",children:[(0,o.jsx)("span",{"data-rm":"comment-author","data-testid":"comment-author",children:O(e)}),(0,o.jsx)("span",{"data-rm":"comment-time",children:_(e.createdAt)})]}),(0,o.jsx)("div",{"data-rm":"comment-body","data-testid":"comment-body",children:e.body})]})}function be({threads:e}){return(0,o.jsx)("div",{"data-rm":"threads",children:e.map(n=>(0,o.jsxs)("div",{"data-rm":"thread","data-testid":"comment-thread","data-comment-id":n.root.id,children:[(0,o.jsx)(K,{comment:n.root}),n.replies.map(t=>(0,o.jsx)("div",{"data-rm":"reply","data-testid":"comment-reply","data-comment-id":t.id,children:(0,o.jsx)(K,{comment:t})},t.id))]},n.root.id))})}function Q(e){let n={owner:e.owner,repo:e.repo,number:e.number,...e.path===void 0?{}:{path:e.path},...e.path!==void 0&&e.lines!==void 0?{lines:e.lines}:{}},t=I(e);return{kind:"pr.review",label:j(e),clipboardText:t,modelText:t,ref:JSON.stringify(n)}}function Y(e,n){let t={source:B,ref:n.ref,label:n.label,clipboardText:n.clipboardText};if(e.canInsertReference){let a=e.captureSpan();if(a!==void 0){if(e.insertReference(t,a))return"reference";let l=e.captureSpan();if(l!==void 0&&e.insertReference(t,l))return"reference"}}let i=e.captureSpan();return i===void 0?"failed":e.insertText(n.clipboardText,i)?"text":"failed"}function we({pull:e,strings:n,onQuote:t}){return(0,o.jsxs)("div",{"data-rm":"pull-meta","data-testid":"pr-meta",children:[(0,o.jsxs)("div",{"data-rm":"meta-title",children:[(0,o.jsxs)("span",{"data-rm":"meta-number",children:["#",e.number]}),(0,o.jsx)("h3",{"data-rm":"meta-name",title:e.title,children:e.title}),(0,o.jsx)("span",{"data-rm":"meta-state",children:$(e.state,n)}),e.draft?(0,o.jsx)("span",{"data-rm":"draft",children:n.draft}):null,(0,o.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-pull",onClick:t,children:n.quotePull})]}),(0,o.jsxs)("div",{"data-rm":"meta-sub",children:[(0,o.jsx)("span",{"data-rm":"meta-author",children:F(e)}),(0,o.jsx)("span",{"data-rm":"meta-branches",title:T(e),children:T(e)}),e.assignees.length>0?(0,o.jsxs)("span",{"data-rm":"meta-assignees",children:[(0,o.jsx)("span",{"data-rm":"assignees-label",children:n.assigneesLabel}),e.assignees.map(i=>(0,o.jsxs)("span",{"data-rm":"assignee","data-accept":i.accept?"true":"false",children:[i.login," \xB7 ",i.accept?n.accepted:n.pendingReview]},i.login))]}):null]})]})}function xe({selection:e,onQuote:n,strings:t}){return(0,o.jsxs)("div",{"data-rm":"diff-toolbar",children:[(0,o.jsx)("span",{"data-rm":"selection-label","data-testid":"selection-label",children:e===void 0?"":e.from===e.to?`L${String(e.from)}`:`L${String(e.from)}-L${String(e.to)}`}),(0,o.jsx)("button",{type:"button","data-rm":"quote","data-testid":"quote-lines",disabled:e===void 0,onClick:n,children:t.quoteLines})]})}function ve(e,n){if(e.sessionId===void 0)return;let t=e.resolveReference?.(e.sessionId),i=Q(n);Y({captureSpan:()=>{let l=e.inputActions?.captureInsertion?.();return l===void 0?void 0:{start:l.start,end:l.end,draftRev:l.draftRev}},insertReference:(l,u)=>t?.insertReference?.(l,u)??!1,insertText:(l,u)=>e.inputActions?.insertText?.(l,u)??!1,canInsertReference:e.referenceSourceAvailable?.()===!0},i)!=="failed"?t?.focus?.():t?.notify?.("error",e.failedText)}function ke({rawFocus:e,onFocusTarget:n,onConsumed:t}){return(0,h.useEffect)(()=>{if(e===void 0)return;let i=D(e);i!==void 0&&n(i),t()},[e,n,t]),null}

    return module.exports.default ?? module.exports;
  }
});
