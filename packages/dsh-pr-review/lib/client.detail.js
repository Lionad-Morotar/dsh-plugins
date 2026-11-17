window.__ModuleLoader__.load({
  id: "dsh-pr-review",
  chunk: "client.detail.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var w=Object.defineProperty;var A=Object.getOwnPropertyDescriptor;var F=Object.getOwnPropertyNames;var M=Object.prototype.hasOwnProperty;var N=(e,n)=>{for(var t in n)w(e,t,{get:n[t],enumerable:!0})},I=(e,n,t,d)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of F(n))!M.call(e,r)&&r!==t&&w(e,r,{get:()=>n[r],enumerable:!(d=A(n,r))||d.enumerable});return e};var _=e=>I(w({},"__esModule",{value:!0}),e);var Z={};N(Z,{DiffBody:()=>W,ThreadList:()=>X,ensureStyles:()=>H,indexComments:()=>V,renderer:()=>U});module.exports=_(Z);var p=require("react");function k(e,n){return e.replace(/\{(\w+)\}/gu,(t,d)=>n[d]??t)}var B="\u2212";function v(e){return e<1024?`${String(e)} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function O(e){let n=`@@ -${String(e.oldStart)},${String(e.oldLines)} +${String(e.newStart)},${String(e.newLines)} @@`;return e.heading===void 0||e.heading===""?n:`${n} ${e.heading}`}function z(e){return e==="add"?"+":e==="del"?B:" "}function g(e,n,t,d){return{kind:"line",key:`${String(n??"x")}:${String(t??"x")}`,lineKind:e,oldLine:n,newLine:t,sign:z(e),text:d}}function j(e,n){let t=[],d=[{old:"",new:n.join(`
`)}],r=[],u=0,f=0,o=a=>{let m=g("context",a+u,a,n[a-1]??"");t.push(m),r.push({key:m.key,block:0,side:"new",line:a-1}),f=a};for(let a of e.hunks){let m=a.lines.find(s=>s.newLine!==null)?.newLine??a.newStart+1;for(let s=f+1;s<m;s+=1)o(s);let c=a.lines.some(s=>s.kind==="del")?d.push({old:a.lines.filter(s=>s.kind!=="add").map(s=>s.text).join(`
`),new:""})-1:0,i=0;for(let s of a.lines){let h=g(s.kind,s.oldLine,s.newLine,s.text);t.push(h),s.kind==="del"?(r.push({key:h.key,block:c,side:"old",line:i}),i+=1,u+=1):(r.push({key:h.key,block:0,side:"new",line:(s.newLine??1)-1}),s.kind==="context"?i+=1:u-=1,f=s.newLine??f)}}for(let a=f+1;a<=n.length;a+=1)o(a);return{mode:"full",rows:t,highlight:{blocks:d,lines:r,firstLine:n[0]}}}function C(e){if(e.kind==="binary")return{mode:"diff",rows:[],highlight:null};if(e.kind==="deleted"){let o=e.lines.map((a,m)=>g("del",m+1,null,a));return{mode:"diff",rows:o,highlight:{blocks:[{old:e.lines.join(`
`),new:""}],lines:o.map((a,m)=>({key:a.key,block:0,side:"old",line:m})),firstLine:e.lines[0]}}}if(e.kind==="added"){let o=e.lines.map((a,m)=>g("add",null,m+1,a));return{mode:"file",rows:o,highlight:{blocks:[{old:"",new:e.lines.join(`
`)}],lines:o.map((a,m)=>({key:a.key,block:0,side:"new",line:m})),firstLine:e.lines[0]}}}let n=[],t=[],d=[],r;e.hunks.forEach((o,a)=>{n.push({kind:"hunk",header:O(o)});let m=[],y=[];for(let c of o.lines){let i=g(c.kind,c.oldLine,c.newLine,c.text);n.push(i),c.kind==="del"?(d.push({key:i.key,block:a,side:"old",line:m.length}),m.push(c.text)):c.kind==="add"?(d.push({key:i.key,block:a,side:"new",line:y.length}),y.push(c.text)):(d.push({key:i.key,block:a,side:"new",line:y.length}),m.push(c.text),y.push(c.text)),r===void 0&&(c.oldLine===1||c.newLine===1)&&(r=c.text)}t.push({old:m.join(`
`),new:y.join(`
`)})});let u=e.full;return u!==void 0&&!e.truncated&&e.hunks.every(o=>o.newLines===0||o.newStart+o.newLines-1<=u.length)&&u!==void 0?j(e,u):{mode:"diff",rows:n,highlight:{blocks:t,lines:d,firstLine:r}}}function b(e,n){return`${e}:${String(n)}`}function L(e){let n=new Map;for(let f of e)n.set(f.id,f);let t=f=>{let o=f,a=new Set;for(;o.inReplyToId!==null;){if(a.has(o.id))return o;a.add(o.id);let m=n.get(o.inReplyToId);if(m===void 0)return o;o=m}return o},d=[],r=new Map;for(let f of e){let o=t(f);if(o.id===f.id){d.push(f);continue}let a=r.get(o.id)??[];a.push(f),r.set(o.id,a)}let u=(f,o)=>{let a=Date.parse(f.createdAt)-Date.parse(o.createdAt);return Number.isFinite(a)&&a!==0?a:f.id-o.id};return d.sort(u),d.map(f=>({root:f,replies:(r.get(f.id)??[]).sort(u)}))}function S(e){let n=new Map,t=[];for(let d of e){let{path:r,newLine:u}=d.root;if(r===null||u===null){t.push(d);continue}let f=b(r,u),o=n.get(f)??[];o.push(d),n.set(f,o)}return{byLine:n,general:t}}function D(e){return e.authorName!==""?e.authorName:e.authorLogin}function P(e){let n=new Date(e);if(!Number.isFinite(n.getTime()))return e;let t=d=>String(d).padStart(2,"0");return`${String(n.getFullYear())}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}`}var x=new Map;var T=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function K(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function G(e){return`hl-syn-${e}`}function R(e,n){let t=T.map(r=>`  --${n}-syn-${r.id}: ${K(r.id)};`),d=T.map(r=>{let u=[`color: var(--${n}-syn-${r.id})`];return r.italic===!0&&u.push("font-style: italic"),r.weight!==void 0&&u.push(`font-weight: ${r.weight}`),r.underline===!0&&u.push("text-decoration: underline"),`${e} .${G(r.id)} { ${u.join("; ")}; }`});return[`${e} {`,...t,"}","",...d,""].join(`
`)}var E="data-dsh-pr-review-detail",q=`${R('[data-testid="pr-review"]',"prr")}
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
`;function H(e=typeof document>"u"?void 0:document){if(e===void 0)return;let n=e.querySelector(`style[${E}]`);if(n!==null)return n;let t=e.createElement("style");return t.setAttribute(E,""),t.textContent=q,e.head.append(t),t}var l=require("react/jsx-runtime"),U="detail";function V(e){return S(L(e))}function Y({text:e,spans:n}){if(n===void 0||n.length===0)return(0,l.jsx)(l.Fragment,{children:e});let t=[],d=0;return n.forEach((r,u)=>{r.from>d&&t.push(e.slice(d,r.from)),t.push((0,l.jsx)("span",{className:r.className,children:e.slice(r.from,r.to)},u)),d=r.to}),d<e.length&&t.push(e.slice(d)),(0,l.jsx)(l.Fragment,{children:t})}function W({diff:e,strings:n,highlighter:t,threadsByLine:d,ThreadList:r}){let u=(0,p.useMemo)(()=>C(e),[e]),[f,o]=(0,p.useState)(x),a=(0,p.useRef)(null);if((0,p.useLayoutEffect)(()=>{let i=a.current;if(i===null)return;let s=u.mode==="full"?i.querySelector('[data-testid="diff-line"][data-kind="add"],[data-testid="diff-line"][data-kind="del"]'):null;if(s===null){i.scrollTop=0;return}let h=s.getBoundingClientRect().top-i.getBoundingClientRect().top;i.scrollTop=Math.max(0,i.scrollTop+h-60)},[u]),(0,p.useEffect)(()=>{let i=u.highlight;if(i===null)return;let s=!0;return o(x),t.highlight(e.path,i).then(h=>{s&&o(h)},()=>{s&&o(x)}),()=>{s=!1}},[u,e.path,t]),e.kind==="binary"){let i=e.bytes===null?n.diffUnknownSize:v(e.bytes);return(0,l.jsx)("p",{"data-rm":"diff-binary",children:k(n.diffBinary,{size:i})})}let m=u.rows;if(m.length===0)return(0,l.jsx)("p",{"data-rm":"diff-nochange",children:n.diffNoChange});let y=u.mode==="file",c=u.mode==="full"?m.find(i=>i.kind==="line"&&i.lineKind!=="context")?.key:void 0;return(0,l.jsxs)(l.Fragment,{children:[e.kind==="text"&&e.truncated?(0,l.jsx)("p",{"data-rm":"diff-truncated","data-testid":"diff-truncated",children:n.diffTruncated}):null,(0,l.jsx)("div",{"data-rm":"diff","data-testid":"pr-diff-body","data-mode":u.mode,ref:a,"data-page-keys":"own",tabIndex:-1,children:m.map(i=>{if(i.kind==="hunk")return(0,l.jsx)("div",{"data-rm":"diff-hunk","data-testid":"diff-hunk",children:i.header},`hunk:${i.header}`);let s=i.newLine!==null&&d!==void 0&&r!==void 0?d.get(b(e.path,i.newLine)):void 0;return(0,l.jsxs)(p.Fragment,{children:[(0,l.jsxs)("div",{"data-rm":"diff-line","data-testid":"diff-line","data-kind":i.lineKind,"data-new-line":i.newLine??void 0,"data-old-line":i.oldLine??void 0,...i.key===c?{"data-first-change":"true"}:{},children:[y?null:(0,l.jsx)("span",{"data-rm":"diff-old","data-testid":"diff-old",children:i.oldLine??""}),(0,l.jsx)("span",{"data-rm":"diff-new","data-testid":"diff-new",children:y?i.newLine??i.oldLine:i.newLine??""}),y?null:(0,l.jsx)("span",{"data-rm":"diff-sign","data-testid":"diff-sign",children:i.sign}),(0,l.jsx)("span",{"data-rm":"diff-text","data-testid":"diff-text",children:(0,l.jsx)(Y,{text:i.text,spans:f.get(i.key)})})]}),s!==void 0&&s.length>0&&r!==void 0?(0,l.jsx)("div",{"data-rm":"line-threads","data-testid":"line-threads","data-line":i.newLine??void 0,children:(0,l.jsx)(r,{threads:s})}):null]},i.key)})})]})}function $({comment:e}){return(0,l.jsxs)("div",{"data-rm":"comment",children:[(0,l.jsxs)("div",{"data-rm":"comment-head",children:[(0,l.jsx)("span",{"data-rm":"comment-author","data-testid":"comment-author",children:D(e)}),(0,l.jsx)("span",{"data-rm":"comment-time",children:P(e.createdAt)})]}),(0,l.jsx)("div",{"data-rm":"comment-body","data-testid":"comment-body",children:e.body})]})}function X({threads:e}){return(0,l.jsx)("div",{"data-rm":"threads",children:e.map(n=>(0,l.jsxs)("div",{"data-rm":"thread","data-testid":"comment-thread","data-comment-id":n.root.id,children:[(0,l.jsx)($,{comment:n.root}),n.replies.map(t=>(0,l.jsx)("div",{"data-rm":"reply","data-testid":"comment-reply","data-comment-id":t.id,children:(0,l.jsx)($,{comment:t})},t.id))]},n.root.id))})}

    return module.exports.default ?? module.exports;
  }
});
