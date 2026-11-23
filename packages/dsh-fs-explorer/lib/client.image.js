window.__ModuleLoader__.load({
  id: "dsh-fs-explorer",
  chunk: "client.image.js",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
/*! dsh-fs-explorer | MIT
 * Bundles third-party code through dsh-preview-viewers: three.js and utif (MIT),
 * dxf-viewer (MPL-2.0), Google Draco and pdf.js (Apache-2.0).
 * Full license texts: see THIRD-PARTY-NOTICES.md in this package.
 */
"use strict";var x=Object.defineProperty;var K=Object.getOwnPropertyDescriptor;var O=Object.getOwnPropertyNames;var G=Object.prototype.hasOwnProperty;var H=(t,e)=>{for(var i in e)x(t,i,{get:e[i],enumerable:!0})},W=(t,e,i,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of O(e))!G.call(t,a)&&a!==i&&x(t,a,{get:()=>e[a],enumerable:!(o=K(e,a))||o.enumerable});return t};var q=t=>W(x({},"__esModule",{value:!0}),t);var re={};H(re,{FamilyView:()=>te,renderer:()=>ee});module.exports=q(re);var c=require("react");var $=new Map([["png","image/png"],["jpg","image/jpeg"],["jpeg","image/jpeg"],["gif","image/gif"],["webp","image/webp"],["bmp","image/bmp"],["ico","image/x-icon"],["svg","image/svg+xml"]]);function j(t){let e=t.slice(t.lastIndexOf("/")+1),i=e.lastIndexOf(".");return i<=0?null:e.slice(i+1).toLowerCase()}function S(t){let e=j(t);return e===null?null:$.get(e)??null}var C=require("react/jsx-runtime");function F(t){return(0,C.jsx)("p",{className:"preview-more-status",role:"status","aria-live":"polite",children:t.children})}var p=require("react/jsx-runtime");function _(t){let{bytes:e,path:i,t:o,onSettled:a}=t,[r,s]=(0,c.useState)({kind:"loading"}),[l,h]=(0,c.useState)(0),d=(0,c.useRef)(a);d.current=a;let n=(0,c.useMemo)(()=>S(i),[i]),u=(0,c.useMemo)(()=>n===null?null:URL.createObjectURL(new Blob([e],{type:n})),[n,e,l]);return(0,c.useEffect)(()=>()=>{u!==null&&URL.revokeObjectURL(u)},[u]),(0,c.useEffect)(()=>{n===null&&(s({kind:"failed",message:o("state.unsupported")}),d.current?.(!1,l))},[n,l,o]),r.kind==="failed"?(0,p.jsxs)("div",{className:"preview-more-status",role:"alert","data-testid":"preview-more-image-failed",children:[(0,p.jsx)("p",{children:o("state.failed")}),(0,p.jsx)("p",{className:"preview-more-detail",children:r.message}),(0,p.jsx)("button",{type:"button",className:"preview-more-action",onClick:()=>{s({kind:"loading"}),h(y=>y+1)},children:o("state.retry")})]}):u===null?(0,p.jsx)(F,{children:o("state.loading")}):(0,p.jsx)("div",{className:"preview-more-image-surface","data-testid":"preview-more-image",children:(0,p.jsx)("img",{className:"preview-more-image",src:u,alt:o("image.title"),onLoad:()=>{d.current?.(!0,l)},onError:()=>{s({kind:"failed",message:o("state.unsupported")}),d.current?.(!1,l)}},l)})}function A(t){let{t:e,customData:i,path:o}=t,a=i?.bytes,r=i?.path??o;return a===void 0?(0,p.jsx)(F,{children:e("state.loading")}):(0,p.jsx)(_,{bytes:a,path:r,t:e})}var v=require("react");var P="dsh-preview-more",X=`
.preview-more-scene,
.preview-more-raster {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 240px;
  overflow: hidden;
}

.preview-more-canvas {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  width: 100%;
  height: 100%;
  /* The drawing renders its own background, but the letterbox area around a
     raster page does not, and a white page on a white pane is invisible. */
  background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.08));
}

.preview-more-canvas > canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

/* The 3D canvas is a keyboard stop; inset so the ring survives overflow: hidden. */
.preview-more-canvas > canvas:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, currentColor);
  outline-offset: -2px;
}

/* A raster page keeps its aspect ratio inside the panel.
   object-fit does apply to a canvas, but only when both width and height are
   set: with max-width alone the computed value falls back to fill and the
   bitmap stretches. So the element is given the whole box and object-fit
   letterboxes the page inside it, which keeps a tall scan readable and does not
   distort a wide one. */
.preview-more-canvas-image,
.preview-more-image {
  display: block;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.preview-more-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  flex: 0 0 auto;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, currentColor);
  border-top: 1px solid var(--dsw-alias-border-l2, transparent);
}

.preview-more-facts {
  flex: 1 1 auto;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.preview-more-action {
  flex: 0 0 auto;
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l3, currentColor);
  border-radius: 4px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.preview-more-action:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12));
}

.preview-more-action:disabled {
  opacity: 0.45;
  cursor: default;
}

.preview-more-status {
  padding: 10px 12px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, currentColor);
  flex: 0 0 auto;
}

.preview-more-detail {
  margin: 4px 0 8px;
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
  font-size: 11px;
  opacity: 0.8;
  word-break: break-word;
}
`;function E(t){let e=`style[data-plugin-css="${P}"]`;if(t.querySelector(e)!==null)return N(t,!1);let i=t.createElement("style");i.dataset.pluginCss=P,i.textContent=X,t.head.append(i);let a=t.querySelectorAll(e)[0]??null,r=a!==i&&a!==null;return r&&i.remove(),N(t,!r)}var T=new WeakMap;function N(t,e){let i=T.get(t)??{count:0,tag:null};i.count+=1,e&&(i.tag=t.querySelector(`style[data-plugin-css="${P}"]`)),T.set(t,i);let o=!1;return()=>{o||(o=!0,i.count-=1,!(i.count>0)&&(T.delete(t),i.tag?.remove()))}}var Y="preview.surface.";function D(t){return e=>t(Y+e)}function Z(t){return t!==null&&typeof t=="object"}function L(t){let e=Z(t)?t:{},i=typeof e.code=="string"?e.code:"",o=typeof e.detail=="string"?e.detail:"",a=typeof e.message=="string"&&e.message!==""?e.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",r=`${i} ${o} ${a}`.toLowerCase(),s=typeof e.address=="string"&&e.address!==""?e.address:void 0,l=e.targetKind==="file"||e.targetKind==="directory"||e.targetKind==="missing"||e.targetKind==="other"?e.targetKind:void 0,h=typeof e.workspacePath=="string"?e.workspacePath:void 0,d=Array.isArray(e.actions)&&e.actions.length>0?e.actions:void 0,n=u=>({kind:u,code:i,message:a,...s===void 0?{}:{address:s},...l===void 0?{}:{targetKind:l},...h===void 0?{}:{workspacePath:h},...d===void 0?{}:{actions:d}});return r.includes("outside-workspace")||r.includes("outside the session workspace")?n("outside-workspace"):r.includes("symlink")?n("symlink"):r.includes("git/submodule")||r.includes("\u5B50\u6A21\u5757")?n("submodule"):r.includes("git/binary")||r.includes("\u63D0\u4EA4\u7248\u672C\u4E2D\u7684\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236")?n("commit-binary"):r.includes("eacces")||r.includes("eperm")||r.includes("permission")||r.includes("denied")||r.includes("forbidden")||r.includes("\u6743\u9650")?n("denied"):r.includes("not-found")||r.includes("not_found")||r.includes("enoent")||r.includes("no such file")||r.includes("deleted")||r.includes("\u4E0D\u5B58\u5728")?n("deleted"):r.includes("not-regular-file")||r.includes("not a regular file")||r.includes("not-text")||r.includes("utf-8")||r.includes("binary")?n("binary"):r.includes("too-large")||r.includes("too large")||r.includes("maxbytes")?n("too-large"):r.includes("unavailable")?n("unavailable"):n("unknown")}var f=require("react/jsx-runtime");function J(t,e){if(t.kind==="symlink"){if(t.targetKind==="directory")return e("preview.link.directory.title");if(t.targetKind==="missing")return e("preview.link.missing.title")}switch(t.kind){case"deleted":return e("preview.deleted.title");case"denied":return e("preview.denied.title");case"symlink":return e("preview.symlink.title");case"binary":return e("preview.binary.title");case"commit-binary":return e("preview.commitBinary.title");case"submodule":return e("preview.submodule.title");case"too-large":return e("preview.tooLarge.title");case"unavailable":return e("preview.unavailable.title");case"outside-workspace":return e("preview.link.outside.title");default:return e("preview.unknown.title")}}function Q(t,e){if(t.kind==="symlink"){if(t.targetKind==="directory")return e("preview.link.directory.description");if(t.targetKind==="missing")return e("preview.link.missing.description")}switch(t.kind){case"deleted":return e("preview.deleted.description");case"denied":return e("preview.denied.description");case"symlink":return e("preview.symlink.description");case"binary":return e("preview.binary.description");case"commit-binary":return e("preview.commitBinary.description");case"submodule":return e("preview.submodule.description");case"too-large":return e("preview.tooLarge.description");case"unavailable":return e("preview.unavailable.description");case"outside-workspace":return e("preview.link.outside.description");default:return e("preview.unknown.description")}}function M({failure:t,t:e,onRetry:i}){let o=t.address??t.message;return(0,f.jsxs)("div",{className:"fx-empty","data-state":"failed","data-testid":"fs-preview-failed","data-kind":t.kind,children:[(0,f.jsx)("strong",{children:J(t,e)}),(0,f.jsx)("span",{children:Q(t,e)}),o===""?null:(0,f.jsx)("code",{className:"fx-preview-hint","data-testid":t.address&&"fs-preview-target",children:o}),t.address===void 0&&(0,f.jsx)("button",{type:"button",className:"fx-btn",onClick:i,"data-testid":"fs-preview-retry",children:e("preview.retry")})]})}function z({t}){return(0,f.jsxs)("div",{className:"fx-loading",role:"status","aria-live":"polite","data-testid":"fs-preview-loading",children:[(0,f.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}),t("preview.loading")]})}var w=require("react/jsx-runtime");function B(t,e){function i({path:o,sessionId:a,readFile:r,t:s,visible:l=!0,annotate:h}){let[d,n]=(0,v.useState)(null),[u,y]=(0,v.useState)(null),[V,I]=(0,v.useState)(0),U=(0,v.useMemo)(()=>D(s),[s]);if((0,v.useEffect)(()=>{let m=globalThis.document;if(m===void 0)return;let k=E(m);return()=>k()},[]),(0,v.useEffect)(()=>{let m=new AbortController,k=!1;return n(null),y(null),(async()=>{try{let b=await r(a,o,m.signal);if(k||m.signal.aborted)return;n(b)}catch(b){if(k||m.signal.aborted)return;y(L(b))}})(),()=>{k=!0,m.abort()}},[r,a,o,V]),u!==null)return(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":t,"data-state":"failed",children:(0,w.jsx)(M,{failure:u,t:s,onRetry:()=>I(m=>m+1)})});if(d===null)return(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":t,"data-state":"loading",children:(0,w.jsx)(z,{t:s})});let g=h?.active===!0?h:void 0,R=g?.surface;return(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":t,"data-state":"ready",children:g!==void 0&&R!==void 0?(0,w.jsx)(R,{bytes:d,path:o,t:s,onExit:g.onExit,onFinish:g.onFinish,onRefuse:g.onRefuse}):(0,w.jsx)(e,{path:o,title:o,scope:{sessionId:a},customData:{bytes:d},t:U,readFile:r,visible:l})})}return i}var ee="image",te=B("image",A);

    return module.exports.default ?? module.exports;
  }
});
