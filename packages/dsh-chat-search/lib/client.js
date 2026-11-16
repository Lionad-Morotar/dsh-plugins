window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var j=Object.defineProperty;var Se=Object.getOwnPropertyDescriptor;var Re=Object.getOwnPropertyNames;var we=Object.prototype.hasOwnProperty;var He=(e,n)=>{for(var t in n)j(e,t,{get:n[t],enumerable:!0})},Le=(e,n,t,l)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Re(n))!we.call(e,r)&&r!==t&&j(e,r,{get:()=>n[r],enumerable:!(l=Se(n,r))||l.enumerable});return e};var Ae=e=>Le(j({},"__esModule",{value:!0}),e);var ct={};He(ct,{COMMAND_ID:()=>le,NEXT_COMMAND_ID:()=>ce,PREV_COMMAND_ID:()=>ue,TRIGGER_ID:()=>de,TRIGGER_ORDER:()=>he,TRIGGER_SLOT:()=>K,apply:()=>me,clearPaintLayers:()=>pe,clientPlugin:()=>ge,commandSpec:()=>fe,default:()=>lt,name:()=>tt,registerCommand:()=>G});module.exports=Ae(ct);var C="chat-search-all",L="chat-search-active";var Ce="data-chat-search-overlay";var q={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},Ie=["hidden","data-turn-process-hidden","data-text-interaction-exclude","data-chat-search-panel"],Oe=new Set(["SCRIPT","STYLE","NOSCRIPT"]),De=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),ke=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function U(){let e=globalThis,n=e.CSS?.highlights,t=e.Highlight;return n===void 0||typeof t!="function"?null:{registry:n,ctor:t}}function X(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(Oe.has(t.tagName))return!0;for(let l of Ie)if(t.hasAttribute(l))return!0;if(t===n)break}return!1}function Pe(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(De.has(t.tagName))return t;for(let l of ke)if(t.hasAttribute(l))return t;if(t===n)break}return n}function _e(e,n){let t=n.createTreeWalker(e,5),l=[],r=[],c=[],u=0,g=null,m=!1,x=()=>{c.length!==0&&(l.push({text:r.join(""),segments:c}),r=[],c=[],u=0)};for(let b=t.nextNode();b!==null;b=t.nextNode()){if(b.nodeType===1){let E=b;E.tagName==="BR"&&!X(E,e)&&(m=!0);continue}if(b.nodeType!==3)continue;let o=b;if(X(o,e))continue;let f=o.nodeValue??"";if(f==="")continue;let v=Pe(o,e);c.length>0&&(m||v!==g)&&x(),m=!1,c.push({node:o,start:u,end:u+f.length}),r.push(f),u+=f.length,g=v}return x(),l}function Me(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function Ne(e,n){let t=e.codePointAt(n);return n+(t!==void 0&&t>65535?2:1)}function $e(e,n){let t=[];n.lastIndex=0;let l=-1;for(;;){let r=n.exec(e);if(r===null||r.index===l||(l=r.index,t.push([r.index,r.index+r[0].length]),r[0].length===0&&(n.lastIndex=Ne(e,n.lastIndex)),n.lastIndex>e.length))break}return t}function Ge(e,n){for(let t of e)if(t.end>n)return t}function Fe(e,n){for(let t=e.length-1;t>=0;t-=1){let l=e[t];if(l!==void 0&&l.start<=n)return l}}function Q(e,n){return e<0?0:e>n?n:e}function Be(e,n,t,l){let r=Ge(n,t),c=Fe(n,l);if(r===void 0||c===void 0)return;let u=e.createRange();return u.setStart(r.node,Q(t-r.start,r.end-r.start)),u.setEnd(c.node,Q(l-c.start,c.end-c.start)),u}function Ve(e){let n=e.getClientRects;if(typeof n!="function")return;let t=n.call(e);return t.length>0?t[0]:void 0}function Z(e){let n=e?.ownerDocument??globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=n,l=e??t.body,r=[],c=-1,u=null;function g(){if(u!==null)return u;let o=t.createElement("div");return o.setAttribute(Ce,""),o.style.position="fixed",o.style.pointerEvents="none",o.style.zIndex="0",t.body.append(o),u=o,o}function m(){let o=c>=0?r[c]:void 0;if(o===void 0){u?.remove(),u=null;return}let f=g(),v=Ve(o);v!==void 0&&(f.style.left=`${v.left}px`,f.style.top=`${v.top}px`,f.style.width=`${v.width}px`,f.style.height=`${v.height}px`)}function x(){let o=U();if(o===null){m();return}let f=c>=0?r[c]:void 0;if(f===void 0){o.registry.delete(L);return}o.registry.set(L,new o.ctor(f))}function b(){let o=U();o!==null&&o.registry.set(C,new o.ctor(...r))}return{apply(o,f){let v=Me(o),E=[];for(let i of _e(l,t))for(let[d,T]of $e(i.text,v)){let y=Be(t,i.segments,d,T);y!==void 0&&E.push(y)}return r=E,c=f>=0&&f<r.length?f:-1,b(),x(),{total:r.length,ranges:r}},setActive(o){c=o>=0&&o<r.length?o:-1,x()},clear(){let o=U();o!==null&&(o.registry.delete(C),o.registry.delete(L)),u?.remove(),u=null,r=[],c=-1}}}var ee="data-chat-search-landed";var je="data-chat-turn",Ue='[data-slot="conversation.chat.flow"]',qe="[data-conversation-scroll]";function Je(e,n){return e.bottom>n.top&&e.top<n.bottom?e.top-n.top<n.height/2:!1}function Ke(e){let n=e.scrollIntoView;return typeof n=="function"?n:null}function Ye(e){let n=e.ownerDocument.defaultView;if(n===null)return;let t=e.getBoundingClientRect(),l=t.top+t.height/2,r=e.parentElement,c=0;for(;r!==null&&c<8;){let u=n.getComputedStyle(r);if([u.overflowY,u.overflow].some(m=>m==="auto"||m==="scroll")){let m=r.getBoundingClientRect(),x=m.top+m.height/2;r.scrollTop+=l-x}r=r.parentElement,c+=1}}function ze(e){Ke(e)?.call(e,{block:"center",inline:"nearest"}),Ye(e)}function J(e,n){return e.querySelector(`[${je}="${n}"]`)}function te(e={}){let n=e.maxRetries??2,t=e.nextFrame??(i=>{requestAnimationFrame(i)}),l=e.schedule??((i,d)=>setTimeout(i,d)),r=e.cancel??(i=>clearTimeout(i)),c=new Set;function u(i){i.setAttribute(ee,"");let d=l(()=>{c.delete(d),i.removeAttribute(ee)},1200);c.add(d)}function g(){for(let i of c)r(i);c.clear()}function m(){return globalThis.document}function x(){if(e.root!==void 0)return e.root();let i=m();return i===void 0?null:i.querySelector(Ue)?.parentElement??null}function b(){return e.scrollport!==void 0?e.scrollport():m()?.querySelector(qe)??null}function o(){let i=b();if(i!==null)return i.getBoundingClientRect();let d=m()?.defaultView?.innerHeight??0;return{top:0,bottom:d,height:d}}function f(){return new Promise(i=>{t(()=>i())})}async function v(i){let d=0;for(;;){if(ze(i),await f(),Je(i.getBoundingClientRect(),o()))return{landed:!0,attempts:d};if(d>=n)return{landed:!1,attempts:d};d+=1}}async function E(i,d){for(let T=0;T<10;T+=1){let y=J(i,d);if(y!==null)return y;await f()}return J(i,d)}return{async jump(i){let d=x();if(d===null)return{status:"unreachable",attempts:0};if(i.turn===null)return{status:"unreachable",attempts:0};let T=J(d,i.turn);if(T===null){if(e.loadThrough===void 0)return{status:"unreachable",attempts:0};try{await e.loadThrough(i.seq)}catch{return{status:"unreachable",attempts:0}}if(T=await E(d,i.turn),T===null)return{status:"unreachable",attempts:0}}let y=await v(T);return y.landed&&u(T),{status:y.landed?"landed":"failed",attempts:y.attempts}},dispose(){g()}}}var We="/chat-search/api/search",Xe=150;function Qe(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function Ze(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}function ne(e={}){let n=globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=n,l=e.schedule??((a,s)=>setTimeout(a,s)),r=e.cancel??(a=>clearTimeout(a)),c=e.fetch??((a,s)=>fetch(a,s)),u=null,g=null,m=null,x=null,b=null,o=null,f=null,v="literal",E=!1,i=!1,d=null,T=null,y=[],w=0,H=0,I=0,O=null,D=!0,M=!1;function Y(){return e.transcript!==void 0?e.transcript():Ze(t)}function ye(){let s=globalThis.CSS?.highlights;s!==void 0&&(s.delete(C),s.delete(L))}function P(){return o===null&&(o=Z(Y()??void 0)),o}function be(){return f===null&&(f=te(e.jumper??{})),f}function z(){let a=g?.value??"";if(a.trim()==="")return{error:""};let s=v==="literal"?a.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):a,h=i&&v==="literal"?`\\b${s}\\b`:s,p=E?"gu":"giu";try{return{pattern:new RegExp(h,p)}}catch(S){return{error:S instanceof Error?S.message:"invalid pattern"}}}function A(){let a=O;if(m!==null){let h=H===0?0:w+1;m.textContent=`${h}/${H}`}if(x===null)return;let s=[];if(M&&s.push("no conversation content in this view, switch back to the chat view to search"),D||s.push("loaded content only, whole-session count unavailable"),a!==null){if(a.stopReason==="char-budget"||a.stopReason==="time-budget"){let p=(a.scannedChars/1048576).toFixed(1),S=(a.totalChars/(1024*1024)).toFixed(1);s.push(`scanned ${p}/${S} MiB`)}a.stopReason==="event-hit-cap"&&s.push("some hits in one message are not listed"),I<H&&s.push(`${H-I} outside the loaded window`)}x.textContent=s.join(" \xB7 ")}function F(a){b!==null&&(b.textContent=a)}async function ve(){let a=z();if("error"in a){F(a.error),P().clear(),y=[],H=0,I=0,O=null,A();return}if(b!==null&&(b.textContent=""),M=Y()===null,M){o?.clear(),y=[],H=0,I=0,O=null,D=!0,A();return}let s=P().apply(a.pattern,0);w=0,I=s.total,H=s.total,O=null,D=!0,A();let h=e.sessionId?.()??Qe(t);if(h===null){y=[],D=!1,A();return}T?.abort();let p=new AbortController;T=p;try{let S=await c(We,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:h,pattern:g?.value??"",mode:v,caseSensitive:E,wholeWord:i}),signal:p.signal});if(p.signal.aborted)return;let k=await S.json();if(p.signal.aborted)return;if(k.degraded===!0){y=[],D=!1,O=null,A();return}y=k.hits??[],w=0,H=k.total,O=k,D=!0,A(),y.length>0&&P().setActive(0)}catch(S){if(p.signal.aborted)return;F(S instanceof Error?S.message:"search failed")}finally{T===p&&(T=null)}}function N(){d!==null&&r(d),d=l(()=>{d=null,ve()},Xe)}async function $(a){if(y.length===0)return;let s=z();if("error"in s)return;w=(w+a+y.length)%y.length;let h=y[w];if(h===void 0)return;P().setActive(w),A();let p=await be().jump({seq:h.seq,turn:h.turn});I=P().apply(s.pattern,w).total,A(),p.status!=="landed"&&F(p.status==="unreachable"?"hit is outside loaded history":"could not scroll to hit")}function Te(){let a=t.createElement("div");u=a,a.setAttribute("data-chat-search-panel",""),a.setAttribute("data-page-keys","own");let s=t.createElement("div");s.setAttribute("data-chat-search-row",""),g=t.createElement("input"),g.type="search",g.setAttribute("data-chat-search-input",""),g.setAttribute("data-page-keys","own"),g.setAttribute("placeholder","Search this conversation"),g.addEventListener("input",N),g.addEventListener("keydown",_=>{_.key==="Enter"&&(_.preventDefault(),$(_.shiftKey?-1:1)),_.key==="Escape"&&(_.preventDefault(),V())}),m=t.createElement("span"),m.setAttribute("data-chat-search-count",""),m.textContent="0/0",s.append(g,m);let h=t.createElement("div");h.setAttribute("data-chat-search-row",""),h.append(B("Regex",()=>v==="regex",()=>{v=v==="regex"?"literal":"regex",N()}),B("Aa",()=>E,()=>{E=!E,N()}),B("Whole word",()=>i,()=>{i=!i,N()}));let p=t.createElement("div");p.setAttribute("data-chat-search-row","");let S=W("Previous",()=>{$(-1)}),k=W("Next",()=>{$(1)});return p.append(S,k),b=t.createElement("div"),b.setAttribute("data-chat-search-error",""),x=t.createElement("div"),x.setAttribute("data-chat-search-note",""),a.append(s,h,p,b,x),a}function B(a,s,h){let p=t.createElement("button");return p.type="button",p.setAttribute("data-chat-search-toggle",""),p.textContent=a,p.setAttribute("aria-pressed",String(s())),p.addEventListener("click",()=>{h(),p.setAttribute("aria-pressed",String(s()))}),p}function W(a,s){let h=t.createElement("button");return h.type="button",h.setAttribute("data-chat-search-nav",""),h.textContent=a,h.addEventListener("click",s),h}function xe(){if(u===null)return;let a=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),s=16;if(a===null){u.style.top=`${s}px`,u.style.right=`${s}px`;return}let h=a.getBoundingClientRect();u.style.top=`${Math.round(h.bottom+s/2)}px`,u.style.right=`${Math.max(s,Math.round(t.defaultView?.innerWidth??0)-h.right)}px`}function Ee(){if(u!==null){g?.focus();return}let a=Te();(e.host?.()??t.body).append(a),xe(),g?.focus()}function V(){d!==null&&(r(d),d=null),T?.abort(),T=null,o?.clear(),ye(),u?.remove(),u=null,g=null,m=null,x=null,b=null,y=[],w=0,H=0,I=0,O=null,D=!0,M=!1}return{open:Ee,close:V,isOpen:()=>u!==null,step(a){$(a)},dispose(){V(),f?.dispose(),o=null,f=null}}}var re="dsh-chat-search",oe="data-plugin-css",R="data-chat-search-panel",et=`
[${R}] {
  position: fixed;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 360px;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: 12px;
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  font: var(--dsw-font-xs-13, 13px/20px system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, #1b1b1f);
}

[${R}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 8px;
}

[${R}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, transparent);
  color: inherit;
  font: inherit;
}

[${R}] [data-chat-search-input]:focus {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${R}] [data-chat-search-toggle] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
}

[${R}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${R}] [data-chat-search-count] {
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${R}] [data-chat-search-note] {
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${R}] [data-chat-search-error] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${R}] [data-chat-search-nav] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

[${R}] [data-chat-search-nav]:disabled {
  opacity: 0.5;
  cursor: default;
}

/*
 * The landing flash. A data attribute rather than a class because the host owns
 * the row's class list and rewrites it on re-render. Reduced motion keeps a
 * static outline: the point is to show where the jump went, and that survives
 * without the animation.
 */
[data-chat-search-landed] {
  animation: dsh-chat-search-landed 600ms ease-out;
  outline: 2px solid var(--dsw-alias-state-warn-primary, #f59e0b);
  outline-offset: 2px;
  border-radius: 6px;
}

@keyframes dsh-chat-search-landed {
  from {
    background-color: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 22%, transparent);
  }
  to {
    background-color: transparent;
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-chat-search-landed] {
    animation: none;
  }
}

::highlight(${C}) {
  background-color: var(${q.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

::highlight(${L}) {
  background-color: var(${q.active}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 72%, transparent));
}
`;function ae(e){let n=`style[${oe}="${re}"]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(oe,re),t.textContent=et,e.head.append(t),()=>t.remove()}var se=require("react/jsx-runtime");function ie({open:e}){return(0,se.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation",title:"Search this conversation",onClick:e,style:{display:"inline-flex",alignItems:"center",justifyContent:"center",width:28,height:28,padding:0,border:"none",borderRadius:6,background:"transparent",color:"var(--dsw-alias-label-secondary, currentColor)",font:"inherit",lineHeight:1,cursor:"pointer"},children:"\u2315"})}var tt="dsh-chat-search",le="chat-search.open",ce="chat-search.next",ue="chat-search.prev",K="conversation.session.header.utilities",de="chat-search",he=80,nt=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],rt=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),ot=Object.freeze({open:le,next:ce,previous:ue});function at(e){return Object.freeze(Object.fromEntries(nt.map(n=>[n,rt[e]])))}var it=Object.freeze(["search conversation","find in chat","regex search"]);function fe(e,n,t="open"){return{id:ot[t],label:n,aliases:it,defaults:at(t),regions:["page"],modals:[],resolve:l=>l.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function G(e,n,t,l="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(fe(n,t,l))}catch{return()=>{}}}var st="data-chat-search-overlay";function pe(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete(C),t.delete(L));for(let l of e.querySelectorAll(`[${st}]`))l.remove()}function me(e){let n=globalThis.document;if(n===void 0)return;let t=ne(),l=()=>t.open(),r=()=>"Search this conversation";e.effect?.(()=>ae(n),"dsh-chat-search: stylesheet"),e.effect?.(()=>G(e.shortcuts,l,r),"dsh-chat-search: shortcut"),e.effect?.(()=>G(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>"Next match","next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>G(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>"Previous match","previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>pe(n),"dsh-chat-search: paint layers");let c=e.slots;c!==void 0&&c.inject(K,()=>c.register({name:K,id:de,order:he,inject:()=>({open:l})},ie))}var ge={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return me(e),()=>{}}},lt=ge;

    return module.exports.default ?? module.exports;
  }
});
