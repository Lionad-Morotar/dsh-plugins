window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  chunk: "client.detail.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var S=Object.defineProperty;var G=Object.getOwnPropertyDescriptor;var U=Object.getOwnPropertyNames;var K=Object.prototype.hasOwnProperty;var W=(e,n)=>{for(var r in n)S(e,r,{get:n[r],enumerable:!0})},Y=(e,n,r,d)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of U(n))!K.call(e,o)&&o!==r&&S(e,o,{get:()=>n[o],enumerable:!(d=G(n,o))||d.enumerable});return e};var X=e=>Y(S({},"__esModule",{value:!0}),e);var fe={};W(fe,{DiffBody:()=>de,ThreadList:()=>se,ensureStyles:()=>q,indexComments:()=>oe,insertReference:()=>ue,prReferencePayload:()=>le,renderer:()=>ie});module.exports=X(fe);var y=require("react");function L(e,n){return e.replace(/\{(\w+)\}/gu,(r,d)=>n[d]??r)}var J="\u2212";function D(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function Z(e){let n=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?n:`${n} ${e.heading}`}function Q(e){return e==="add"?"+":e==="del"?J:" "}function x(e,n,r,d){return{kind:"line",key:`${String(n??"x")}:${String(r??"x")}`,lineKind:e,oldLine:n,newLine:r,sign:Q(e),text:d}}function ee(e,n){let r=[],d=[{old:"",new:n.join(`
`)}],o=[],u=0,l=0,a=i=>{let c=x("context",i+u,i,n[i-1]??"");r.push(c),o.push({key:c.key,block:0,side:"new",line:i-1}),l=i};for(let i of e.hunks){let c=i.lines.find(f=>f.newLine!==null)?.newLine??i.newStart+1;for(let f=l+1;f<c;f+=1)a(f);let p=i.lines.some(f=>f.kind==="del")?d.push({old:i.lines.filter(f=>f.kind!=="add").map(f=>f.text).join(`
`),new:""})-1:0,g=0;for(let f of i.lines){let w=x(f.kind,f.oldLine,f.newLine,f.text);r.push(w),f.kind==="del"?(o.push({key:w.key,block:p,side:"old",line:g}),g+=1,u+=1):(o.push({key:w.key,block:0,side:"new",line:(f.newLine??1)-1}),f.kind==="context"?g+=1:u-=1,l=f.newLine??l)}}for(let i=l+1;i<=n.length;i+=1)a(i);return{mode:"full",rows:r,highlight:{blocks:d,lines:o,firstLine:n[0]}}}function E(e){if(e.kind==="binary")return{mode:"diff",rows:[],highlight:null};if(e.kind==="deleted"){let a=e.lines.map((i,c)=>x("del",c+1,null,i));return{mode:"diff",rows:a,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:a.map((i,c)=>({key:i.key,block:0,side:"old",line:c})),firstLine:e.lines[0]}}}if(e.kind==="added"){let a=e.lines.map((i,c)=>x("add",null,c+1,i));return{mode:"file",rows:a,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:a.map((i,c)=>({key:i.key,block:0,side:"new",line:c})),firstLine:e.lines[0]}}}let n=[],r=[],d=[],o;e.hunks.forEach((a,i)=>{n.push({kind:"hunk",header:Z(a)});let c=[],b=[];for(let p of a.lines){let g=x(p.kind,p.oldLine,p.newLine,p.text);n.push(g),p.kind==="del"?(d.push({key:g.key,block:i,side:"old",line:c.length}),c.push(p.text)):p.kind==="add"?(d.push({key:g.key,block:i,side:"new",line:b.length}),b.push(p.text)):(d.push({key:g.key,block:i,side:"new",line:b.length}),c.push(p.text),b.push(p.text)),o===void 0&&(p.oldLine===1||p.newLine===1)&&(o=p.text)}r.push({old:c.join(`
`),new:b.join(`
`)})});let u=e.full;return u!==void 0&&!e.truncated&&e.hunks.every(a=>a.newLines===0||a.newStart+a.newLines-1<=u.length)&&u!==void 0?ee(e,u):{mode:"diff",rows:n,highlight:{blocks:r,lines:d,firstLine:o}}}function C(e,n){return`${e}:${String(n)}`}function I(e){let n=new Map;for(let l of e)n.set(l.id,l);let r=l=>{let a=l,i=new Set;for(;a.inReplyToId!==null;){if(i.has(a.id))return a;i.add(a.id);let c=n.get(a.inReplyToId);if(c===void 0)return a;a=c}return a},d=[],o=new Map;for(let l of e){let a=r(l);if(a.id===l.id){d.push(l);continue}let i=o.get(a.id)??[];i.push(l),o.set(a.id,i)}let u=(l,a)=>{let i=Date.parse(l.createdAt)-Date.parse(a.createdAt);return Number.isFinite(i)&&i!==0?i:l.id-a.id};return d.sort(u),d.map(l=>({root:l,replies:(o.get(l.id)??[]).sort(u)}))}function F(e){let n=new Map,r=[];for(let d of e){let{path:o,newLine:u}=d.root;if(o===null||u===null){r.push(d);continue}let l=C(o,u),a=n.get(l)??[];a.push(d),n.set(l,a)}return{byLine:n,general:r}}function $(e){return e.authorName!==""?e.authorName:e.authorLogin}function H(e){let n=new Date(e);if(!Number.isFinite(n.getTime()))return e;let r=d=>String(d).padStart(2,"0");return`${String(n.getFullYear())}-${r(n.getMonth()+1)}-${r(n.getDate())} ${r(n.getHours())}:${r(n.getMinutes())}`}function N(e){return e===void 0?"":e[0]===e[1]?`#L${String(e[0])}`:`#L${String(e[0])}-L${String(e[1])}`}function A(e){let n=e.path===void 0?`${e.owner}/${e.repo}`:`${e.path}${N(e.lines)}`;return`PR #${String(e.number)} \xB7 ${n}`}function T(e){let n=`[gitee pr ${e.owner}/${e.repo}#${String(e.number)}]`;return e.path===void 0?n:`${n} ${e.path}${N(e.lines)}`}var v=new Map;var M="lionad.pr-review";var O=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function ne(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function re(e){return`hl-syn-${e}`}function _(e,n){let r=O.map(o=>`  --${n}-syn-${o.id}: ${ne(o.id)};`),d=O.map(o=>{let u=[`color: var(--${n}-syn-${o.id})`];return o.italic===!0&&u.push("font-style: italic"),o.weight!==void 0&&u.push(`font-weight: ${o.weight}`),o.underline===!0&&u.push("text-decoration: underline"),`${e} .${re(o.id)} { ${u.join("; ")}; }`});return[`${e} {`,...r,"}","",...d,""].join(`
`)}var j="data-dsh-pr-review-detail",te=`${_('[data-testid="pr-review"]',"prr")}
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
`;function q(e=typeof document>"u"?void 0:document){if(e===void 0)return;let n=e.querySelector(`style[${j}]`);if(n!==null)return n;let r=e.createElement("style");return r.setAttribute(j,""),r.textContent=te,e.head.append(r),r}var s=require("react/jsx-runtime"),ie="detail";function oe(e){return F(I(e))}function ae({text:e,spans:n}){if(n===void 0||n.length===0)return(0,s.jsx)(s.Fragment,{children:e});let r=[],d=0;return n.forEach((o,u)=>{o.from>d&&r.push(e.slice(d,o.from)),r.push((0,s.jsx)("span",{className:o.className,children:e.slice(o.from,o.to)},u)),d=o.to}),d<e.length&&r.push(e.slice(d)),(0,s.jsx)(s.Fragment,{children:r})}function de({diff:e,strings:n,highlighter:r,threadsByLine:d,ThreadList:o,onSelectionChange:u,selection:l,focusRange:a}){let i=(0,y.useMemo)(()=>E(e),[e]),[c,b]=(0,y.useState)(v),p=(0,y.useRef)(null),g=(0,y.useRef)(void 0);(0,y.useLayoutEffect)(()=>{let t=p.current;if(t===null)return;let m=a!==void 0?t.querySelector(`[data-new-line="${String(a.from)}"]`):i.mode==="full"?t.querySelector('[data-testid="diff-line"][data-kind="add"],[data-testid="diff-line"][data-kind="del"]'):null;if(m===null){t.scrollTop=0;return}let h=m.getBoundingClientRect().top-t.getBoundingClientRect().top;t.scrollTop=Math.max(0,t.scrollTop+h-60)},[i,a]);let f=t=>{let h=(t instanceof Element?t.closest('[data-testid="diff-line"]'):null)?.getAttribute("data-new-line");if(h==null)return;let R=Number(h);return Number.isInteger(R)&&R>=1?R:void 0},w=t=>{g.current=f(t.target)},V=t=>{let m=g.current;if(g.current=void 0,m===void 0||u===void 0)return;let h=f(t.target)??m;u(m<=h?{from:m,to:h}:{from:h,to:m})};if((0,y.useEffect)(()=>{let t=i.highlight;if(t===null)return;let m=!0;return b(v),r.highlight(e.path,t).then(h=>{m&&b(h)},()=>{m&&b(v)}),()=>{m=!1}},[i,e.path,r]),e.kind==="binary"){let t=e.bytes===null?n.diffUnknownSize:D(e.bytes);return(0,s.jsx)("p",{"data-rm":"diff-binary",children:L(n.diffBinary,{size:t})})}let k=i.rows;if(k.length===0)return(0,s.jsx)("p",{"data-rm":"diff-nochange",children:n.diffNoChange});let P=i.mode==="file",z=i.mode==="full"?k.find(t=>t.kind==="line"&&t.lineKind!=="context")?.key:void 0;return(0,s.jsxs)(s.Fragment,{children:[e.kind==="text"&&e.truncated?(0,s.jsx)("p",{"data-rm":"diff-truncated","data-testid":"diff-truncated",children:n.diffTruncated}):null,(0,s.jsx)("div",{"data-rm":"diff","data-testid":"pr-diff-body","data-mode":i.mode,ref:p,"data-page-keys":"own",tabIndex:-1,onPointerDown:w,onPointerUp:V,children:k.map(t=>{if(t.kind==="hunk")return(0,s.jsx)("div",{"data-rm":"diff-hunk","data-testid":"diff-hunk",children:t.header},`hunk:${t.header}`);let m=t.newLine!==null&&d!==void 0&&o!==void 0?d.get(C(e.path,t.newLine)):void 0;return(0,s.jsxs)(y.Fragment,{children:[(0,s.jsxs)("div",{"data-rm":"diff-line","data-testid":"diff-line","data-kind":t.lineKind,"data-new-line":t.newLine??void 0,"data-old-line":t.oldLine??void 0,...t.key===z?{"data-first-change":"true"}:{},...l!==void 0&&t.newLine!==null&&t.newLine>=l.from&&t.newLine<=l.to?{"data-selected":"true"}:{},...a!==void 0&&t.newLine!==null&&t.newLine>=a.from&&t.newLine<=a.to?{"data-focus":"true"}:{},children:[P?null:(0,s.jsx)("span",{"data-rm":"diff-old","data-testid":"diff-old",children:t.oldLine??""}),(0,s.jsx)("span",{"data-rm":"diff-new","data-testid":"diff-new",children:P?t.newLine??t.oldLine:t.newLine??""}),P?null:(0,s.jsx)("span",{"data-rm":"diff-sign","data-testid":"diff-sign",children:t.sign}),(0,s.jsx)("span",{"data-rm":"diff-text","data-testid":"diff-text",children:(0,s.jsx)(ae,{text:t.text,spans:c.get(t.key)})})]}),m!==void 0&&m.length>0&&o!==void 0?(0,s.jsx)("div",{"data-rm":"line-threads","data-testid":"line-threads","data-line":t.newLine??void 0,children:(0,s.jsx)(o,{threads:m})}):null]},t.key)})})]})}function B({comment:e}){return(0,s.jsxs)("div",{"data-rm":"comment",children:[(0,s.jsxs)("div",{"data-rm":"comment-head",children:[(0,s.jsx)("span",{"data-rm":"comment-author","data-testid":"comment-author",children:$(e)}),(0,s.jsx)("span",{"data-rm":"comment-time",children:H(e.createdAt)})]}),(0,s.jsx)("div",{"data-rm":"comment-body","data-testid":"comment-body",children:e.body})]})}function se({threads:e}){return(0,s.jsx)("div",{"data-rm":"threads",children:e.map(n=>(0,s.jsxs)("div",{"data-rm":"thread","data-testid":"comment-thread","data-comment-id":n.root.id,children:[(0,s.jsx)(B,{comment:n.root}),n.replies.map(r=>(0,s.jsx)("div",{"data-rm":"reply","data-testid":"comment-reply","data-comment-id":r.id,children:(0,s.jsx)(B,{comment:r})},r.id))]},n.root.id))})}function le(e){let n={owner:e.owner,repo:e.repo,number:e.number,...e.path===void 0?{}:{path:e.path},...e.path!==void 0&&e.lines!==void 0?{lines:e.lines}:{}},r=T(e);return{kind:"pr.review",label:A(e),clipboardText:r,modelText:r,ref:JSON.stringify(n)}}function ue(e,n){let r={source:M,ref:n.ref,label:n.label,clipboardText:n.clipboardText};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(r,o))return"reference";let u=e.captureSpan();if(u!==void 0&&e.insertReference(r,u))return"reference"}}let d=e.captureSpan();return d===void 0?"failed":e.insertText(n.clipboardText,d)?"text":"failed"}

    return module.exports.default ?? module.exports;
  }
});
