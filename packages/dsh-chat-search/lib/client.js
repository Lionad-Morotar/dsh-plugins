window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var U=Object.defineProperty;var Se=Object.getOwnPropertyDescriptor;var we=Object.getOwnPropertyNames;var Re=Object.prototype.hasOwnProperty;var He=(e,n)=>{for(var t in n)U(e,t,{get:n[t],enumerable:!0})},Ae=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of we(n))!Re.call(e,r)&&r!==t&&U(e,r,{get:()=>n[r],enumerable:!(a=Se(n,r))||a.enumerable});return e};var Le=e=>Ae(U({},"__esModule",{value:!0}),e);var ut={};He(ut,{COMMAND_ID:()=>le,NEXT_COMMAND_ID:()=>ce,PREV_COMMAND_ID:()=>ue,TRIGGER_ID:()=>de,TRIGGER_ORDER:()=>he,TRIGGER_SLOT:()=>Y,apply:()=>me,clearPaintLayers:()=>pe,clientPlugin:()=>ge,commandSpec:()=>fe,default:()=>ct,name:()=>nt,registerCommand:()=>B});module.exports=Le(ut);var O="chat-search-all",I="chat-search-active";var ke="data-chat-search-overlay";var J={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},Ce=["hidden","data-turn-process-hidden","data-text-interaction-exclude","data-chat-search-panel"],Ie=new Set(["SCRIPT","STYLE","NOSCRIPT"]),Oe=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),De=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function q(){let e=globalThis,n=e.CSS?.highlights,t=e.Highlight;return n===void 0||typeof t!="function"?null:{registry:n,ctor:t}}function Q(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(Ie.has(t.tagName))return!0;for(let a of Ce)if(t.hasAttribute(a))return!0;if(t===n)break}return!1}function Pe(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(Oe.has(t.tagName))return t;for(let a of De)if(t.hasAttribute(a))return t;if(t===n)break}return n}function Me(e,n){let t=n.createTreeWalker(e,5),a=[],r=[],c=[],u=0,y=null,m=!1,T=()=>{c.length!==0&&(a.push({text:r.join(""),segments:c}),r=[],c=[],u=0)};for(let b=t.nextNode();b!==null;b=t.nextNode()){if(b.nodeType===1){let E=b;E.tagName==="BR"&&!Q(E,e)&&(m=!0);continue}if(b.nodeType!==3)continue;let o=b;if(Q(o,e))continue;let f=o.nodeValue??"";if(f==="")continue;let v=Pe(o,e);c.length>0&&(m||v!==y)&&T(),m=!1,c.push({node:o,start:u,end:u+f.length}),r.push(f),u+=f.length,y=v}return T(),a}function _e(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function Ne(e,n){let t=e.codePointAt(n);return n+(t!==void 0&&t>65535?2:1)}function $e(e,n){let t=[];n.lastIndex=0;let a=-1;for(;;){let r=n.exec(e);if(r===null||r.index===a||(a=r.index,t.push([r.index,r.index+r[0].length]),r[0].length===0&&(n.lastIndex=Ne(e,n.lastIndex)),n.lastIndex>e.length))break}return t}function Ge(e,n){for(let t of e)if(t.end>n)return t}function Fe(e,n){for(let t=e.length-1;t>=0;t-=1){let a=e[t];if(a!==void 0&&a.start<=n)return a}}function Z(e,n){return e<0?0:e>n?n:e}function Be(e,n,t,a){let r=Ge(n,t),c=Fe(n,a);if(r===void 0||c===void 0)return;let u=e.createRange();return u.setStart(r.node,Z(t-r.start,r.end-r.start)),u.setEnd(c.node,Z(a-c.start,c.end-c.start)),u}function je(e){let n=e.getClientRects;if(typeof n!="function")return;let t=n.call(e);return t.length>0?t[0]:void 0}function ee(e){let n=e?.ownerDocument??globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=n,a=e??t.body,r=[],c=-1,u=null;function y(){if(u!==null)return u;let o=t.createElement("div");return o.setAttribute(ke,""),o.style.position="fixed",o.style.pointerEvents="none",o.style.zIndex="0",t.body.append(o),u=o,o}function m(){let o=c>=0?r[c]:void 0;if(o===void 0){u?.remove(),u=null;return}let f=y(),v=je(o);v!==void 0&&(f.style.left=`${v.left}px`,f.style.top=`${v.top}px`,f.style.width=`${v.width}px`,f.style.height=`${v.height}px`)}function T(){let o=q();if(o===null){m();return}let f=c>=0?r[c]:void 0;if(f===void 0){o.registry.delete(I);return}o.registry.set(I,new o.ctor(f))}function b(){let o=q();o!==null&&o.registry.set(O,new o.ctor(...r))}return{apply(o,f){let v=_e(o),E=[];for(let s of Me(a,t))for(let[d,x]of $e(s.text,v)){let g=Be(t,s.segments,d,x);g!==void 0&&E.push(g)}return r=E,c=f>=0&&f<r.length?f:-1,b(),T(),{total:r.length,ranges:r}},setActive(o){c=o>=0&&o<r.length?o:-1,T()},clear(){let o=q();o!==null&&(o.registry.delete(O),o.registry.delete(I)),u?.remove(),u=null,r=[],c=-1}}}var te="data-chat-search-landed";var Ve="data-chat-turn",Ue='[data-slot="conversation.chat.flow"]',qe="[data-conversation-scroll]";function Je(e,n){return e.bottom>n.top&&e.top<n.bottom?e.top-n.top<n.height/2:!1}function Ke(e){let n=e.scrollIntoView;return typeof n=="function"?n:null}function Ye(e){let n=e.ownerDocument.defaultView;if(n===null)return;let t=e.getBoundingClientRect(),a=t.top+t.height/2,r=e.parentElement,c=0;for(;r!==null&&c<8;){let u=n.getComputedStyle(r);if([u.overflowY,u.overflow].some(m=>m==="auto"||m==="scroll")){let m=r.getBoundingClientRect(),T=m.top+m.height/2;r.scrollTop+=a-T}r=r.parentElement,c+=1}}function We(e){Ke(e)?.call(e,{block:"center",inline:"nearest"}),Ye(e)}function K(e,n){return e.querySelector(`[${Ve}="${n}"]`)}function ne(e={}){let n=e.maxRetries??2,t=e.nextFrame??(s=>{requestAnimationFrame(s)}),a=e.schedule??((s,d)=>setTimeout(s,d)),r=e.cancel??(s=>clearTimeout(s)),c=new Set;function u(s){s.setAttribute(te,"");let d=a(()=>{c.delete(d),s.removeAttribute(te)},1200);c.add(d)}function y(){for(let s of c)r(s);c.clear()}function m(){return globalThis.document}function T(){if(e.root!==void 0)return e.root();let s=m();return s===void 0?null:s.querySelector(Ue)?.parentElement??null}function b(){return e.scrollport!==void 0?e.scrollport():m()?.querySelector(qe)??null}function o(){let s=b();if(s!==null)return s.getBoundingClientRect();let d=m()?.defaultView?.innerHeight??0;return{top:0,bottom:d,height:d}}function f(){return new Promise(s=>{t(()=>s())})}async function v(s){let d=0;for(;;){if(We(s),await f(),Je(s.getBoundingClientRect(),o()))return{landed:!0,attempts:d};if(d>=n)return{landed:!1,attempts:d};d+=1}}async function E(s,d){for(let x=0;x<10;x+=1){let g=K(s,d);if(g!==null)return g;await f()}return K(s,d)}return{async jump(s){let d=T();if(d===null)return{status:"unreachable",attempts:0};if(s.turn===null)return{status:"unreachable",attempts:0};let x=K(d,s.turn);if(x===null){if(e.loadThrough===void 0)return{status:"unreachable",attempts:0};try{await e.loadThrough(s.seq)}catch{return{status:"unreachable",attempts:0}}if(x=await E(d,s.turn),x===null)return{status:"unreachable",attempts:0}}let g=await v(x);return g.landed&&u(x),{status:g.landed?"landed":"failed",attempts:g.attempts}},dispose(){y()}}}var ze="/chat-search/api/search",Xe=150;function Qe(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function Ze(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}async function et(e){let n;try{n=await e.text()}catch{return{kind:"unavailable"}}let t;try{t=n.trim()===""?void 0:JSON.parse(n)}catch{return{kind:"unavailable"}}let a=typeof t=="object"&&t!==null?t:null;if(!e.ok){let r=a?.error;if(typeof r=="string"){let c=a?.message;return{kind:"rejected",message:typeof c=="string"?c:r}}return{kind:"unavailable"}}return a===null||typeof a.total!="number"?{kind:"unavailable"}:{kind:"answer",answer:a}}function re(e={}){let n=globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=n,a=e.schedule??((i,l)=>setTimeout(i,l)),r=e.cancel??(i=>clearTimeout(i)),c=e.fetch??((i,l)=>fetch(i,l)),u=null,y=null,m=null,T=null,b=null,o=null,f=null,v="literal",E=!1,s=!1,d=null,x=null,g=[],A=0,L=0,D=0,k=null,C=!0,N=!1;function W(){return e.transcript!==void 0?e.transcript():Ze(t)}function ye(){let l=globalThis.CSS?.highlights;l!==void 0&&(l.delete(O),l.delete(I))}function _(){return o===null&&(o=ee(W()??void 0)),o}function be(){return f===null&&(f=ne(e.jumper??{})),f}function z(){let i=y?.value??"";if(i.trim()==="")return{error:""};let l=v==="literal"?i.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):i,h=s&&v==="literal"?`\\b${l}\\b`:l,p=E?"gu":"giu";try{return{pattern:new RegExp(h,p)}}catch(S){return{error:S instanceof Error?S.message:"invalid pattern"}}}function R(){let i=k;if(m!==null){let h=L===0?0:A+1;m.textContent=`${h}/${L}`}if(T===null)return;let l=[];if(N&&l.push("no conversation content in this view, switch back to the chat view to search"),C||l.push("loaded content only, whole-session count unavailable"),i!==null){if(i.stopReason==="char-budget"||i.stopReason==="time-budget"){let p=(i.scannedChars/1048576).toFixed(1),S=(i.totalChars/(1024*1024)).toFixed(1);l.push(`scanned ${p}/${S} MiB`)}i.stopReason==="event-hit-cap"&&l.push("some hits in one message are not listed"),D<L&&l.push(`${L-D} outside the loaded window`)}T.textContent=l.join(" \xB7 ")}function $(i){b!==null&&(b.textContent=i)}async function ve(){let i=z();if("error"in i){$(i.error),_().clear(),g=[],L=0,D=0,k=null,R();return}if(b!==null&&(b.textContent=""),N=W()===null,N){o?.clear(),g=[],L=0,D=0,k=null,C=!0,R();return}let l=_().apply(i.pattern,0);A=0,D=l.total,L=l.total,k=null,C=!0,R();let h=e.sessionId?.()??Qe(t);if(h===null){g=[],C=!1,R();return}x?.abort();let p=new AbortController;x=p;try{let S=await c(ze,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:h,pattern:y?.value??"",mode:v,caseSensitive:E,wholeWord:s}),signal:p.signal});if(p.signal.aborted)return;let P=await et(S);if(p.signal.aborted)return;if(P.kind==="unavailable"){g=[],C=!1,k=null,R();return}if(P.kind==="rejected"){$(P.message),g=[],C=!1,k=null,R();return}let H=P.answer;if(H.degraded===!0){g=[],C=!1,k=null,R();return}g=H.hits??[],A=0,L=H.total,k=H,C=!0,R(),g.length>0&&_().setActive(0)}catch(S){if(p.signal.aborted)return;$(S instanceof Error?S.message:"search failed")}finally{x===p&&(x=null)}}function G(){d!==null&&r(d),d=a(()=>{d=null,ve()},Xe)}async function F(i){if(g.length===0)return;let l=z();if("error"in l)return;A=(A+i+g.length)%g.length;let h=g[A];if(h===void 0)return;_().setActive(A),R();let p=await be().jump({seq:h.seq,turn:h.turn});D=_().apply(l.pattern,A).total,R(),p.status!=="landed"&&$(p.status==="unreachable"?"hit is outside loaded history":"could not scroll to hit")}function xe(){let i=t.createElement("div");u=i,i.setAttribute("data-chat-search-panel",""),i.setAttribute("data-page-keys","own");let l=t.createElement("div");l.setAttribute("data-chat-search-row",""),y=t.createElement("input"),y.type="search",y.setAttribute("data-chat-search-input",""),y.setAttribute("data-page-keys","own"),y.setAttribute("placeholder","Search this conversation"),y.addEventListener("input",G),y.addEventListener("keydown",H=>{H.key==="Enter"&&(H.preventDefault(),F(H.shiftKey?-1:1)),H.key==="Escape"&&(H.preventDefault(),V())}),m=t.createElement("span"),m.setAttribute("data-chat-search-count",""),m.textContent="0/0",l.append(y,m);let h=t.createElement("div");h.setAttribute("data-chat-search-row",""),h.append(j("Regex",()=>v==="regex",()=>{v=v==="regex"?"literal":"regex",G()}),j("Aa",()=>E,()=>{E=!E,G()}),j("Whole word",()=>s,()=>{s=!s,G()}));let p=t.createElement("div");p.setAttribute("data-chat-search-row","");let S=X("Previous",()=>{F(-1)}),P=X("Next",()=>{F(1)});return p.append(S,P),b=t.createElement("div"),b.setAttribute("data-chat-search-error",""),T=t.createElement("div"),T.setAttribute("data-chat-search-note",""),i.append(l,h,p,b,T),i}function j(i,l,h){let p=t.createElement("button");return p.type="button",p.setAttribute("data-chat-search-toggle",""),p.textContent=i,p.setAttribute("aria-pressed",String(l())),p.addEventListener("click",()=>{h(),p.setAttribute("aria-pressed",String(l()))}),p}function X(i,l){let h=t.createElement("button");return h.type="button",h.setAttribute("data-chat-search-nav",""),h.textContent=i,h.addEventListener("click",l),h}function Te(){if(u===null)return;let i=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),l=16;if(i===null){u.style.top=`${l}px`,u.style.right=`${l}px`;return}let h=i.getBoundingClientRect();u.style.top=`${Math.round(h.bottom+l/2)}px`,u.style.right=`${Math.max(l,Math.round(t.defaultView?.innerWidth??0)-h.right)}px`}function Ee(){if(u!==null){y?.focus();return}let i=xe();(e.host?.()??t.body).append(i),Te(),y?.focus()}function V(){d!==null&&(r(d),d=null),x?.abort(),x=null,o?.clear(),ye(),u?.remove(),u=null,y=null,m=null,T=null,b=null,g=[],A=0,L=0,D=0,k=null,C=!0,N=!1}return{open:Ee,close:V,isOpen:()=>u!==null,step(i){F(i)},dispose(){V(),f?.dispose(),o=null,f=null}}}var oe="dsh-chat-search",ae="data-plugin-css",w="data-chat-search-panel",tt=`
[data-chat-search-trigger] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #6b6b76);
  cursor: pointer;
}

[data-chat-search-trigger]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  color: var(--dsw-alias-label-primary, #1b1b1f);
}

[data-chat-search-trigger]:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4d6bfe);
  outline-offset: 1px;
}

[data-chat-search-trigger] > svg {
  display: block;
}

[${w}] {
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

[${w}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 8px;
}

[${w}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, transparent);
  color: inherit;
  font: inherit;
}

[${w}] [data-chat-search-input]:focus {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${w}] [data-chat-search-toggle] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
}

[${w}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${w}] [data-chat-search-count] {
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${w}] [data-chat-search-note] {
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${w}] [data-chat-search-error] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${w}] [data-chat-search-nav] {
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

[${w}] [data-chat-search-nav]:disabled {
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

::highlight(${O}) {
  background-color: var(${J.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

::highlight(${I}) {
  background-color: var(${J.active}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 72%, transparent));
}
`;function ie(e){let n=`style[${ae}="${oe}"]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(ae,oe),t.textContent=tt,e.head.append(t),()=>t.remove()}var M=require("react/jsx-runtime");function se({open:e}){return(0,M.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation",title:"Search this conversation",onClick:e,children:(0,M.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[(0,M.jsx)("circle",{cx:"7",cy:"7",r:"4.25"}),(0,M.jsx)("path",{d:"M10.2 10.2 13.5 13.5"})]})})}var nt="dsh-chat-search",le="chat-search.open",ce="chat-search.next",ue="chat-search.prev",Y="conversation.session.header.utilities",de="chat-search",he=80,rt=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],ot=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),at=Object.freeze({open:le,next:ce,previous:ue});function it(e){return Object.freeze(Object.fromEntries(rt.map(n=>[n,ot[e]])))}var st=Object.freeze(["search conversation","find in chat","regex search"]);function fe(e,n,t="open"){return{id:at[t],label:n,aliases:st,defaults:it(t),regions:["page"],modals:[],resolve:a=>a.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function B(e,n,t,a="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(fe(n,t,a))}catch{return()=>{}}}var lt="data-chat-search-overlay";function pe(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete(O),t.delete(I));for(let a of e.querySelectorAll(`[${lt}]`))a.remove()}function me(e){let n=globalThis.document;if(n===void 0)return;let t=re(),a=()=>t.open(),r=()=>"Search this conversation";e.effect?.(()=>ie(n),"dsh-chat-search: stylesheet"),e.effect?.(()=>B(e.shortcuts,a,r),"dsh-chat-search: shortcut"),e.effect?.(()=>B(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>"Next match","next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>B(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>"Previous match","previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>pe(n),"dsh-chat-search: paint layers");let c=e.slots;c!==void 0&&c.inject(Y,()=>c.register({name:Y,id:de,order:he,inject:()=>({open:a})},se))}var ge={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return me(e),()=>{}}},ct=ge;

    return module.exports.default ?? module.exports;
  }
});
