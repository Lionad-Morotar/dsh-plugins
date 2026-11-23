window.__ModuleLoader__.load({
  id: "dsh-preview-more",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
/*! dsh-preview-more | MIT
 * Bundles third-party code: three.js and utif (MIT),
 * dxf-viewer (MPL-2.0), Google Draco and pdf.js (Apache-2.0).
 * Full license texts: see THIRD-PARTY-NOTICES.md in this package.
 */
"use strict";var m=Object.defineProperty;var O=Object.getOwnPropertyDescriptor;var V=Object.getOwnPropertyNames;var j=Object.prototype.hasOwnProperty;var B=(e,t)=>{for(var n in t)m(e,n,{get:t[n],enumerable:!0})},z=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of V(t))!j.call(e,r)&&r!==n&&m(e,r,{get:()=>t[r],enumerable:!(o=O(t,r))||o.enumerable});return e};var _=e=>z(m({},"__esModule",{value:!0}),e);var te={};B(te,{boot:()=>Z,clientPlugin:()=>K,default:()=>ee,loadChunk:()=>v});module.exports=_(te);var p=[{family:"scene3d",extensions:["glb","gltf","obj","stl","3mf"],titleKey:"scene3d.title",claims:["workbench","sidebar"]},{family:"raster",extensions:["tif","tiff","avif"],titleKey:"raster.title",claims:["workbench","sidebar"]},{family:"cad",extensions:["dxf"],titleKey:"cad.title",claims:["workbench","sidebar"]},{family:"image",extensions:["png","jpg","jpeg","gif","webp","bmp","ico","svg"],titleKey:"image.title",claims:["workbench"]},{family:"pdf",extensions:["pdf"],titleKey:"pdf.title",claims:["workbench"]}];function x(){return p.flatMap(e=>[...e.extensions])}function b(e){return p.filter(t=>t.claims.includes(e)).map(t=>t.family)}function F(e){return p.find(t=>t.family===e)?.extensions??[]}function P(e){let t=e.slice(e.lastIndexOf("/")+1),n=t.lastIndexOf(".");if(n<=0)return null;let o=t.slice(n+1).toLowerCase();return p.find(r=>r.extensions.includes(o))?.family??null}var w="dsh-preview-more",q=`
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
`;function C(e){let t=`style[data-plugin-css="${w}"]`;if(e.querySelector(t)!==null)return A(e,!1);let n=e.createElement("style");n.dataset.pluginCss=w,n.textContent=q,e.head.append(n);let r=e.querySelectorAll(t)[0]??null,i=r!==n&&r!==null;return i&&n.remove(),A(e,!i)}var g=new WeakMap;function A(e,t){let n=g.get(e)??{count:0,tag:null};n.count+=1,t&&(n.tag=e.querySelector(`style[data-plugin-css="${w}"]`)),g.set(e,n);let o=!1;return()=>{o||(o=!0,n.count-=1,!(n.count>0)&&(g.delete(e),n.tag?.remove()))}}var N="dsh-preview-more";function S(e,t){if(typeof e.inject!="function")return;let{React:n,t:o,family:r}=t,i=N+":"+r,a=n.lazy(async()=>({default:(await t.loadChunk(r)).Viewer})),s=function(d){return n.createElement(n.Suspense,{fallback:null},n.createElement(a,{...d,t:o,readFile:t.readFile}))};e.inject(["betterSidebar"],l=>{let d=l.get("betterSidebar");if(!(d===void 0||typeof d.registerFileViewer!="function"))return d.registerFileViewer({id:i,title:()=>o(r+".title"),exts:F(r),priority:10,fetchStrategy:"custom",load:async(k,I,M)=>({bytes:await t.readFile(I.sessionId,k,M??new AbortController().signal),path:k}),component:s})})}var R="previewMoreAddress";function c(e){return e!==null&&typeof e=="object"}function $(e){try{return e()}catch{return}}function U(e){return c(e)?(c(e.details)?e.details:void 0)?.kind==="symlink"?!0:(typeof e.message=="string"?e.message:"").toLowerCase().includes("symlink"):!1}function W(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(c(e)){let t=e.code;if(typeof t=="string")return t}return"unknown error"}function u(e,t){return new Error("read failed: "+(t??W(e)),{cause:e})}function E(e){switch(e){case"file":case"directory":case"missing":case"other":return e;default:return}}function G(e){let t=c(e)?e:void 0;if(t===void 0||t.ok===!1)return;let n=t.ok===!0&&"value"in t?t.value:e,o=c(n)?n:void 0;if(o===void 0)return;if(o.ok===!1){let s=c(o.refusal)?o.refusal:void 0,l=E(s?.kind),d=s?.address;return typeof d!="string"||d===""||l===void 0?void 0:{absolutePath:d,symlink:!0,kind:l,outside:!0}}if(o.ok!==!0)return;let r=c(o.located)?o.located:void 0;if(r===void 0)return;let{absolutePath:i}=r,a=E(r.kind);if(!(typeof i!="string"||i===""||a===void 0))return{absolutePath:i,symlink:r.symlink===!0,kind:a}}function X(e){let t=$(()=>typeof e.get=="function"?e.get("connection"):void 0),n=c(t)?t.rpc:void 0;if(!c(n)||typeof n.call!="function")return;let o=n;return(r,i,a)=>o.call("/api",r,i,a)}function T(e){return async(t,n,o)=>{let r=X(e);if(r!==void 0)try{let i=await r(R+"/locate",{args:{request:{sessionId:t,path:n}}},o);return G(i)}catch{return}}}function L(e){let{readBytes:t,locate:n}=e;return async(o,r,i)=>{let a=await t(o,r,i);if(a.ok)return a.value.data;if(!U(a.error))throw u(a.error);let s;try{s=await n(o,r,i)}catch{s=void 0}if(s===void 0)throw u(a.error);if(s.outside===!0)throw u(a.error,`the link target is outside the workspace: ${s.absolutePath}`);if(s.kind!=="file")throw u(a.error);let l=await t(o,s.absolutePath,i);if(l.ok)return l.value.data;throw u(l.error)}}var y="previewMore";function D(){return{zh:{"scene3d.title":"3D \u6A21\u578B","raster.title":"\u56FE\u7247","cad.title":"CAD \u56FE\u7EB8","image.title":"\u56FE\u7247","pdf.title":"PDF \u6587\u6863","pdf.page":"\u7B2C {current} / {total} \u9875","pdf.previous":"\u4E0A\u4E00\u9875","pdf.next":"\u4E0B\u4E00\u9875","pdf.error.password":"\u8FD9\u4E2A PDF \u9700\u8981\u5BC6\u7801\u624D\u80FD\u6253\u5F00","pdf.error.invalid":"\u8FD9\u4E2A PDF \u5DF2\u635F\u574F\u6216\u4E0D\u662F\u6709\u6548\u7684 PDF","pdf.error.missing":"\u627E\u4E0D\u5230\u8FD9\u4E2A PDF \u7684\u5185\u5BB9","pdf.error.unknown":"\u65E0\u6CD5\u6253\u5F00\u8FD9\u4E2A PDF","pdf.error.render":"\u8FD9\u4E00\u9875\u65E0\u6CD5\u7ED8\u5236","state.loading":"\u6B63\u5728\u8BFB\u53D6\u2026","state.decoding":"\u6B63\u5728\u89E3\u7801\u2026","state.failed":"\u65E0\u6CD5\u9884\u89C8\u8BE5\u6587\u4EF6","state.retry":"\u91CD\u8BD5","state.unsupported":"\u8BE5\u683C\u5F0F\u6682\u4E0D\u652F\u6301","raster.noPages":"\u8FD9\u4E2A\u6587\u4EF6\u91CC\u6CA1\u6709\u9875\u9762","raster.pageMissing":"\u8FD9\u4E00\u9875\u5728\u6587\u4EF6\u91CC\u627E\u4E0D\u5230","raster.emptyPage":"\u8FD9\u4E00\u9875\u6CA1\u6709\u50CF\u7D20","scene3d.reset":"\u91CD\u7F6E\u89C6\u89D2","scene3d.wireframe":"\u7EBF\u6846","scene3d.facts":"\u7F51\u683C\u6570 {meshes} \xB7 \u4E09\u89D2\u9762 {triangles}","scene3d.label":"3D \u6A21\u578B\uFF0C{facts}\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C+ / - \u7F29\u653E","raster.page":"\u7B2C {current} / {total} \u9875","raster.previous":"\u4E0A\u4E00\u9875","raster.next":"\u4E0B\u4E00\u9875","cad.fit":"\u9002\u5E94\u7A97\u53E3","cad.layers":"\u56FE\u5C42 {count}"},en:{"scene3d.title":"3D model","raster.title":"Image","cad.title":"CAD drawing","image.title":"Image","pdf.title":"PDF document","pdf.page":"Page {current} of {total}","pdf.previous":"Previous page","pdf.next":"Next page","pdf.error.password":"This PDF is password protected","pdf.error.invalid":"This file is damaged or is not a valid PDF","pdf.error.missing":"The content of this PDF could not be found","pdf.error.unknown":"This PDF could not be opened","pdf.error.render":"This page could not be drawn","state.loading":"Reading\u2026","state.decoding":"Decoding\u2026","state.failed":"This file cannot be previewed","state.retry":"Retry","state.unsupported":"This format is not supported yet","raster.noPages":"This file has no pages","raster.pageMissing":"That page is not in this file","raster.emptyPage":"That page has no pixels","scene3d.reset":"Reset view","scene3d.wireframe":"Wireframe","scene3d.facts":"{meshes} meshes \xB7 {triangles} triangles","scene3d.label":"3D model, {facts}. Arrow keys rotate, + / - zoom","raster.page":"Page {current} of {total}","raster.previous":"Previous page","raster.next":"Next page","cad.fit":"Fit view","cad.layers":"{count} layers"}}}var f=null,h=new Map;function v(e){let t=h.get(e);if(t!==void 0)return t;if(f===null)return Promise.reject(new Error("dsh-preview-more: the loader require was not handed over"));let n=f.async("./client."+e+".js").then(o=>{let r=o;if(typeof r.Body!="function"||typeof r.Viewer!="function")throw new Error("dsh-preview-more: chunk "+e+" is missing Body or Viewer");return r});return n.catch(()=>h.delete(e)),h.set(e,n),n}function H(){if(f===null)throw new Error("dsh-preview-more: the loader require was not handed over");return f("react")}var Y="dsh-preview-more/";function J(e){return L({readBytes:(t,n,o)=>e.remote.workspaceFiles.readBytes(t,n,{},o),locate:T(e)})}function Q(e,t,n){let o=e.lazy(async()=>({default:n(await t())}));return function(i){return e.createElement(e.Suspense,{fallback:null},e.createElement(o,i))}}var K={name:"dsh-preview-more",inject:["documentPreviews","slots","locale","remote","remote.workspaceFiles"],apply(e){let t=H(),n=e.locale.bind(y),o=J(e),r=i=>{e.effect(i,"dsh-preview-more: registration")};r(()=>e.locale.register(y,D())),r(()=>{let i=globalThis.document;return i===void 0?(()=>{}):C(i)});for(let i of b("sidebar")){let a=x().filter(d=>P("x."+d)===i);if(a.length===0)continue;let s=Y+i;r(()=>e.documentPreviews.register({id:s,extensions:a,binaryExtensions:a,priority:"extension",title:()=>n(i+".title"),loading:"renderer",wrap:!1}));let l=Q(t,()=>v(i),d=>d.Body);r(()=>e.slots.inject("sidebar.right.tab.document",()=>e.slots.register({name:"sidebar.right.tab.document",key:s,locale:y,inject:()=>({readFile:o})},l))),S(e,{React:t,t:n,readFile:o,family:i,loadChunk:v})}}};function Z(e){f=e}var ee=K;

module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
