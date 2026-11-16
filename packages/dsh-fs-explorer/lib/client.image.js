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
"use strict";var b=Object.defineProperty;var V=Object.getOwnPropertyDescriptor;var U=Object.getOwnPropertyNames;var G=Object.prototype.hasOwnProperty;var O=(r,e)=>{for(var t in e)b(r,t,{get:e[t],enumerable:!0})},W=(r,e,t,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of U(e))!G.call(r,i)&&i!==t&&b(r,i,{get:()=>e[i],enumerable:!(a=V(e,i))||a.enumerable});return r};var z=r=>W(b({},"__esModule",{value:!0}),r);var Q={};O(Q,{FamilyView:()=>J,renderer:()=>Z});module.exports=z(Q);var s=require("react");var H=new Map([["png","image/png"],["jpg","image/jpeg"],["jpeg","image/jpeg"],["gif","image/gif"],["webp","image/webp"],["bmp","image/bmp"],["ico","image/x-icon"],["svg","image/svg+xml"]]);function q(r){let e=r.slice(r.lastIndexOf("/")+1),t=e.lastIndexOf(".");return t<=0?null:e.slice(t+1).toLowerCase()}function R(r){let e=q(r);return e===null?null:H.get(e)??null}var P=require("react/jsx-runtime");function x(r){return(0,P.jsx)("p",{className:"preview-more-status",role:"status","aria-live":"polite",children:r.children})}var n=require("react/jsx-runtime");function j(r){let{bytes:e,path:t,t:a,onSettled:i}=r,[o,c]=(0,s.useState)({kind:"loading"}),[u,g]=(0,s.useState)(0),v=(0,s.useRef)(i);v.current=i;let m=(0,s.useMemo)(()=>R(t),[t]),f=(0,s.useMemo)(()=>m===null?null:URL.createObjectURL(new Blob([e],{type:m})),[m,e,u]);return(0,s.useEffect)(()=>()=>{f!==null&&URL.revokeObjectURL(f)},[f]),(0,s.useEffect)(()=>{m===null&&(c({kind:"failed",message:a("state.unsupported")}),v.current?.(!1,u))},[m,u,a]),o.kind==="failed"?(0,n.jsxs)("div",{className:"preview-more-status",role:"alert","data-testid":"preview-more-image-failed",children:[(0,n.jsx)("p",{children:a("state.failed")}),(0,n.jsx)("p",{className:"preview-more-detail",children:o.message}),(0,n.jsx)("button",{type:"button",className:"preview-more-action",onClick:()=>{c({kind:"loading"}),g(k=>k+1)},children:a("state.retry")})]}):f===null?(0,n.jsx)(x,{children:a("state.loading")}):(0,n.jsx)("div",{className:"preview-more-image-surface","data-testid":"preview-more-image",children:(0,n.jsx)("img",{className:"preview-more-image",src:f,alt:a("image.title"),onLoad:()=>{v.current?.(!0,u)},onError:()=>{c({kind:"failed",message:a("state.unsupported")}),v.current?.(!1,u)}},u)})}function S(r){let{t:e,customData:t,path:a}=r,i=t?.bytes,o=t?.path??a;return i===void 0?(0,n.jsx)(x,{children:e("state.loading")}):(0,n.jsx)(j,{bytes:i,path:o,t:e})}var d=require("react");var T="dsh-preview-more",$=`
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
`;function N(r){let e=`style[data-plugin-css="${T}"]`;if(r.querySelector(e)!==null)return C(r,!1);let t=r.createElement("style");t.dataset.pluginCss=T,t.textContent=$,r.head.append(t);let i=r.querySelectorAll(e)[0]??null,o=i!==t&&i!==null;return o&&t.remove(),C(r,!o)}var F=new WeakMap;function C(r,e){let t=F.get(r)??{count:0,tag:null};t.count+=1,e&&(t.tag=r.querySelector(`style[data-plugin-css="${T}"]`)),F.set(r,t);let a=!1;return()=>{a||(a=!0,t.count-=1,!(t.count>0)&&(F.delete(r),t.tag?.remove()))}}var _="preview.surface.";function D(r){return e=>r(_+e)}function K(r){return r!==null&&typeof r=="object"}function A(r){let e=K(r)?r:{},t=typeof e.code=="string"?e.code:"",a=typeof e.detail=="string"?e.detail:"",i=typeof e.message=="string"&&e.message!==""?e.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",o=`${t} ${a} ${i}`.toLowerCase();return o.includes("symlink")?{kind:"symlink",code:t,message:i}:o.includes("git/submodule")||o.includes("\u5B50\u6A21\u5757")?{kind:"submodule",code:t,message:i}:o.includes("git/binary")||o.includes("\u63D0\u4EA4\u7248\u672C\u4E2D\u7684\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236")?{kind:"commit-binary",code:t,message:i}:o.includes("eacces")||o.includes("eperm")||o.includes("permission")||o.includes("denied")||o.includes("forbidden")||o.includes("\u6743\u9650")?{kind:"denied",code:t,message:i}:o.includes("not-found")||o.includes("not_found")||o.includes("enoent")||o.includes("no such file")||o.includes("deleted")||o.includes("\u4E0D\u5B58\u5728")?{kind:"deleted",code:t,message:i}:o.includes("not-regular-file")||o.includes("not a regular file")?{kind:"binary",code:t,message:i}:o.includes("not-text")||o.includes("utf-8")||o.includes("binary")?{kind:"binary",code:t,message:i}:o.includes("too-large")||o.includes("too large")||o.includes("maxbytes")?{kind:"too-large",code:t,message:i}:o.includes("unavailable")?{kind:"unavailable",code:t,message:i}:{kind:"unknown",code:t,message:i}}var p=require("react/jsx-runtime");function X(r,e){switch(r.kind){case"deleted":return e("preview.deleted.title");case"denied":return e("preview.denied.title");case"symlink":return e("preview.symlink.title");case"binary":return e("preview.binary.title");case"commit-binary":return e("preview.commitBinary.title");case"submodule":return e("preview.submodule.title");case"too-large":return e("preview.tooLarge.title");case"unavailable":return e("preview.unavailable.title");default:return e("preview.unknown.title")}}function Y(r,e){switch(r.kind){case"deleted":return e("preview.deleted.description");case"denied":return e("preview.denied.description");case"symlink":return e("preview.symlink.description");case"binary":return e("preview.binary.description");case"commit-binary":return e("preview.commitBinary.description");case"submodule":return e("preview.submodule.description");case"too-large":return e("preview.tooLarge.description");case"unavailable":return e("preview.unavailable.description");default:return e("preview.unknown.description")}}function E({failure:r,t:e,onRetry:t}){return(0,p.jsxs)("div",{className:"fx-empty","data-state":"failed","data-testid":"fs-preview-failed","data-kind":r.kind,children:[(0,p.jsx)("strong",{children:X(r,e)}),(0,p.jsx)("span",{children:Y(r,e)}),r.message===""?null:(0,p.jsx)("code",{className:"fx-preview-hint",children:r.message}),(0,p.jsx)("button",{type:"button",className:"fx-btn",onClick:t,"data-testid":"fs-preview-retry",children:e("preview.retry")})]})}function M({t:r}){return(0,p.jsxs)("div",{className:"fx-loading",role:"status","aria-live":"polite","data-testid":"fs-preview-loading",children:[(0,p.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}),r("preview.loading")]})}var w=require("react/jsx-runtime");function L(r,e){function t({path:a,sessionId:i,readFile:o,t:c,visible:u=!0}){let[g,v]=(0,d.useState)(null),[m,f]=(0,d.useState)(null),[k,B]=(0,d.useState)(0),I=(0,d.useMemo)(()=>D(c),[c]);return(0,d.useEffect)(()=>{let l=globalThis.document;if(l===void 0)return;let h=N(l);return()=>h()},[]),(0,d.useEffect)(()=>{let l=new AbortController,h=!1;return v(null),f(null),(async()=>{try{let y=await o(i,a,l.signal);if(h||l.signal.aborted)return;v(y)}catch(y){if(h||l.signal.aborted)return;f(A(y))}})(),()=>{h=!0,l.abort()}},[o,i,a,k]),m!==null?(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":r,"data-state":"failed",children:(0,w.jsx)(E,{failure:m,t:c,onRetry:()=>B(l=>l+1)})}):g===null?(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":r,"data-state":"loading",children:(0,w.jsx)(M,{t:c})}):(0,w.jsx)("div",{className:"fx-family","data-testid":"fs-preview-family","data-family":r,"data-state":"ready",children:(0,w.jsx)(e,{path:a,title:a,scope:{sessionId:i},customData:{bytes:g},t:I,readFile:o,visible:u})})}return t}var Z="image",J=L("image",S);

    return module.exports.default ?? module.exports;
  }
});
