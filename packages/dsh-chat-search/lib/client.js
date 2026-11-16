window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var te=Object.defineProperty;var Ne=Object.getOwnPropertyDescriptor;var Fe=Object.getOwnPropertyNames;var Ge=Object.prototype.hasOwnProperty;var Be=(e,n)=>{for(var t in n)te(e,t,{get:n[t],enumerable:!0})},je=(e,n,t,i)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Fe(n))!Ge.call(e,o)&&o!==t&&te(e,o,{get:()=>n[o],enumerable:!(i=Ne(n,o))||i.enumerable});return e};var Ve=e=>je(te({},"__esModule",{value:!0}),e);var At={};Be(At,{COMMAND_ID:()=>we,NEXT_COMMAND_ID:()=>Te,PREV_COMMAND_ID:()=>Ee,TRIGGER_ID:()=>Se,TRIGGER_ORDER:()=>Ae,TRIGGER_SLOT:()=>ie,apply:()=>ke,clearPaintLayers:()=>Le,clientPlugin:()=>Ce,commandSpec:()=>Re,default:()=>St,jumperDeps:()=>He,name:()=>bt,registerCommand:()=>W});module.exports=Ve(At);var $="chat-search-all",D="chat-search-active";var qe="data-chat-search-overlay";var re={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},Ue=["hidden","data-turn-process-hidden","data-text-interaction-exclude","data-chat-search-panel"],Je=new Set(["SCRIPT","STYLE","NOSCRIPT"]),ze=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),Ke=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function ne(){let e=globalThis,n=e.CSS?.highlights,t=e.Highlight;return n===void 0||typeof t!="function"?null:{registry:n,ctor:t}}function de(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(Je.has(t.tagName))return!0;for(let i of Ue)if(t.hasAttribute(i))return!0;if(t===n)break}return!1}function Ye(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(ze.has(t.tagName))return t;for(let i of Ke)if(t.hasAttribute(i))return t;if(t===n)break}return n}function We(e,n){let t=n.createTreeWalker(e,5),i=[],o=[],d=[],f=0,p=null,m=!1,E=()=>{d.length!==0&&(i.push({text:o.join(""),segments:d}),o=[],d=[],f=0)};for(let T=t.nextNode();T!==null;T=t.nextNode()){if(T.nodeType===1){let L=T;L.tagName==="BR"&&!de(L,e)&&(m=!0);continue}if(T.nodeType!==3)continue;let s=T;if(de(s,e))continue;let y=s.nodeValue??"";if(y==="")continue;let x=Ye(s,e);d.length>0&&(m||x!==p)&&E(),m=!1,d.push({node:s,start:f,end:f+y.length}),o.push(y),f+=y.length,p=x}return E(),i}function Xe(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function Qe(e,n){let t=e.codePointAt(n);return n+(t!==void 0&&t>65535?2:1)}function Ze(e,n){let t=[];n.lastIndex=0;let i=-1;for(;;){let o=n.exec(e);if(o===null||o.index===i||(i=o.index,t.push([o.index,o.index+o[0].length]),o[0].length===0&&(n.lastIndex=Qe(e,n.lastIndex)),n.lastIndex>e.length))break}return t}function et(e,n){for(let t of e)if(t.end>n)return t}function tt(e,n){for(let t=e.length-1;t>=0;t-=1){let i=e[t];if(i!==void 0&&i.start<=n)return i}}function he(e,n){return e<0?0:e>n?n:e}function nt(e,n,t,i){let o=et(n,t),d=tt(n,i);if(o===void 0||d===void 0)return;let f=e.createRange();return f.setStart(o.node,he(t-o.start,o.end-o.start)),f.setEnd(d.node,he(i-d.start,d.end-d.start)),f}function rt(e){let n=e.getClientRects;if(typeof n!="function")return;let t=n.call(e);return t.length>0?t[0]:void 0}function fe(e){let n=e?.ownerDocument??globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=n,i=e??t.body,o=[],d=-1,f=null;function p(){if(f!==null)return f;let s=t.createElement("div");return s.setAttribute(qe,""),s.style.position="fixed",s.style.pointerEvents="none",s.style.zIndex="0",t.body.append(s),f=s,s}function m(){let s=d>=0?o[d]:void 0;if(s===void 0){f?.remove(),f=null;return}let y=p(),x=rt(s);x!==void 0&&(y.style.left=`${x.left}px`,y.style.top=`${x.top}px`,y.style.width=`${x.width}px`,y.style.height=`${x.height}px`)}function E(){let s=ne();if(s===null){m();return}let y=d>=0?o[d]:void 0;if(y===void 0){s.registry.delete(D);return}s.registry.set(D,new s.ctor(y))}function T(){let s=ne();s!==null&&s.registry.set($,new s.ctor(...o))}return{apply(s,y){let x=Xe(s),L=[];for(let l of We(i,t))for(let[g,S]of Ze(l.text,x)){let v=nt(t,l.segments,g,S);v!==void 0&&L.push(v)}return o=L,d=y>=0&&y<o.length?y:-1,T(),E(),{total:o.length,ranges:o}},setActive(s){d=s>=0&&s<o.length?s:-1,E()},clear(){let s=ne();s!==null&&(s.registry.delete($),s.registry.delete(D)),f?.remove(),f=null,o=[],d=-1}}}var pe="data-chat-search-landed";var at="data-chat-turn",ot='[data-slot="conversation.chat.flow"]',it="[data-conversation-scroll]";function st(e,n){return e.bottom>n.top&&e.top<n.bottom?e.top-n.top<n.height/2:!1}function lt(e){let n=e.scrollIntoView;return typeof n=="function"?n:null}function ct(e){let n=e.ownerDocument.defaultView;if(n===null)return;let t=e.getBoundingClientRect(),i=t.top+t.height/2,o=e.parentElement,d=0;for(;o!==null&&d<8;){let f=n.getComputedStyle(o);if([f.overflowY,f.overflow].some(m=>m==="auto"||m==="scroll")){let m=o.getBoundingClientRect(),E=m.top+m.height/2;o.scrollTop+=i-E}o=o.parentElement,d+=1}}function ut(e){lt(e)?.call(e,{block:"center",inline:"nearest"}),ct(e)}function ae(e,n){return e.querySelector(`[${at}="${n}"]`)}function ge(e={}){let n=e.maxRetries??2,t=e.nextFrame??(l=>{requestAnimationFrame(l)}),i=e.schedule??((l,g)=>setTimeout(l,g)),o=e.cancel??(l=>clearTimeout(l)),d=new Set;function f(l){l.setAttribute(pe,"");let g=i(()=>{d.delete(g),l.removeAttribute(pe)},1200);d.add(g)}function p(){for(let l of d)o(l);d.clear()}function m(){return globalThis.document}function E(){if(e.root!==void 0)return e.root();let l=m();return l===void 0?null:l.querySelector(ot)?.parentElement??null}function T(){return e.scrollport!==void 0?e.scrollport():m()?.querySelector(it)??null}function s(){let l=T();if(l!==null)return l.getBoundingClientRect();let g=m()?.defaultView?.innerHeight??0;return{top:0,bottom:g,height:g}}function y(){return new Promise(l=>{t(()=>l())})}async function x(l){let g=0;for(;;){if(ut(l),await y(),st(l.getBoundingClientRect(),s()))return{landed:!0,attempts:g};if(g>=n)return{landed:!1,attempts:g};g+=1}}async function L(l,g){for(let S=0;S<40;S+=1){let v=ae(l,g);if(v!==null)return v;await y()}return ae(l,g)}return{async jump(l){let g=E();if(g===null)return{status:"unreachable",attempts:0};if(l.turn===null)return{status:"unreachable",attempts:0};let S=ae(g,l.turn);if(S===null){if(e.loadThrough===void 0)return{status:"unreachable",attempts:0};try{await e.loadThrough(l.seq)}catch{return{status:"unreachable",attempts:0}}if(S=await L(g,l.turn),S===null)return{status:"unreachable",attempts:0}}let v=await x(S);return v.landed&&f(S),{status:v.landed?"landed":"failed",attempts:v.attempts}},dispose(){p()}}}var dt="/chat-search/api/search",ht=150;function oe(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function ft(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}async function pt(e){let n;try{n=await e.text()}catch{return{kind:"unavailable"}}let t;try{t=n.trim()===""?void 0:JSON.parse(n)}catch{return{kind:"unavailable"}}let i=typeof t=="object"&&t!==null?t:null;if(!e.ok){let o=i?.error;if(typeof o=="string"){let d=i?.message;return{kind:"rejected",message:typeof d=="string"?d:o}}return{kind:"unavailable"}}return i===null||typeof i.total!="number"?{kind:"unavailable"}:{kind:"answer",answer:i}}function gt(e){return`Invalid pattern: ${e.includes(": ")?e.slice(e.lastIndexOf(": ")+2):e}`}function me(e={}){let n=globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=n,i=e.schedule??((r,a)=>setTimeout(r,a)),o=e.cancel??(r=>clearTimeout(r)),d=e.fetch??((r,a)=>fetch(r,a)),f=null,p=null,m=null,E=null,T=null,s=null,y=null,x="literal",L=!1,l=!1,g=null,S=null,v=[],H=0,O=0,C=0,M=null,I=!0,j="",_=!1,V=null,N=null,w=null,P=null,F="",X=null,J=!1,q=!1;function Q(){return e.transcript!==void 0?e.transcript():ft(t)}function Ie(){let a=globalThis.CSS?.highlights;a!==void 0&&(a.delete($),a.delete(D))}function G(){return s===null&&(s=fe(Q()??void 0)),s}function Oe(){return y===null&&(y=ge(e.jumper??{})),y}function se(){let r=p?.value??"";if(r.trim()==="")return{error:""};let a=x==="literal"?r.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):r,c=l&&x==="literal"?`\\b${a}\\b`:a,h=L?"gu":"giu";try{return{pattern:new RegExp(c,h)}}catch(u){return{error:u instanceof Error?u.message:"invalid pattern"}}}function A(){let a=(p?.value.trim()??"")!=="",c=M;if(m!==null){let R=!a||q||J;if(m.hidden=R,m.removeAttribute("data-pending"),!R&&E!==null&&T!==null){let k=O===0&&!_&&I;m.toggleAttribute("data-chat-search-empty-count",k),E.hidden=k,E.textContent=k?"":String(O===0?0:H+1),k?T.textContent="No results":T.textContent=_?`/${O}\u2026`:`/${O}`,_&&m.setAttribute("data-pending","")}}let h=v.length>0||C>0;for(let R of[V,N])R!==null&&(R.disabled=!a||!h,R.title=R.disabled?"No matches to step through":R===N?"Next match (Enter)":"Previous match (Shift+Enter)");if(w===null)return;let u=[];if(q&&u.push("Nothing to search here. Open a chat first."),!I&&a&&u.push("Loaded messages only"),c!==null){if((c.stopReason==="char-budget"||c.stopReason==="time-budget")&&c.totalChars>0){let _e=Math.round(c.scannedChars/c.totalChars*100);u.push(`Partial results (${_e}% of conversation searched)`)}c.stopReason==="event-hit-cap"&&u.push("One message has more matches than listed"),c.total>C&&u.push(`${c.total-C} matches in older messages`);let k=c.hits?.length??0;c.total>k&&u.push(`${c.total-k} matches are past the listing limit`)}if(F!==""){w.hidden=!1,w.setAttribute("data-tone","error"),w.setAttribute("role","alert"),w.textContent=F,w.removeAttribute("title");return}w.setAttribute("data-tone","note"),w.setAttribute("role","status"),w.hidden=u.length===0,w.textContent=u[0]??"",u.length>1?w.title=u.join(`
`):w.removeAttribute("title")}function z(r){F=r,A()}async function Me(){let r=se();if("error"in r){J=!0,p?.setAttribute("aria-invalid","true"),z(gt(r.error)),G().clear(),v=[],O=0,C=0,M=null,A();return}if(F="",J=!1,p?.removeAttribute("aria-invalid"),q=Q()===null,q){s?.clear(),v=[],O=0,C=0,M=null,I=!0,A();return}let a=G().apply(r.pattern,0);H=0,C=a.total,O=a.total,M=null,I=!0,A();let c=e.sessionId?.()??oe(t);if(c===null){v=[],I=!1,A();return}S?.abort(),_=!0,A();let h=new AbortController;S=h;try{let u=await d(dt,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:c,pattern:p?.value??"",mode:x,caseSensitive:L,wholeWord:l,maxHits:5e3}),signal:h.signal});if(h.signal.aborted)return;let R=await pt(u);if(h.signal.aborted)return;if(R.kind==="unavailable"){v=[],I=!1,M=null,A();return}if(R.kind==="rejected"){z(R.message),v=[],I=!1,M=null,A();return}let k=R.answer;if(k.degraded===!0){v=[],I=!1,M=null,A();return}v=k.hits??[],H=0,O=k.total,M=k,I=!0,A(),v.length>0&&G().setActive(0)}catch(u){if(h.signal.aborted)return;z("Search request failed"),w!==null&&u instanceof Error&&(w.title=u.message)}finally{S===h&&(S=null),h.signal.aborted||(_=!1,A())}}function U(){g!==null&&o(g),g=i(()=>{g=null,Me()},ht)}async function K(r){let a=se();if("error"in a)return;if(v.length===0){if(C===0)return;H=(H+r+C)%C,G().setActive(H),A();return}H=(H+r+v.length)%v.length;let c=v[H];if(c===void 0)return;G().setActive(H),A();let h=await Oe().jump({seq:c.seq,turn:c.turn});C=G().apply(a.pattern,H).total,h.status==="landed"?F="":z(h.status==="unreachable"?"Can't reach this match, the message it belongs to is not loaded":"Couldn't scroll to this match"),A()}function De(){let r=t.createElement("div");f=r,r.setAttribute("data-chat-search-panel",""),r.setAttribute("role","search"),r.setAttribute("aria-label","Find in conversation"),r.setAttribute("data-page-keys","own"),r.addEventListener("keydown",u=>{u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),Y())});let a=t.createElement("div");a.setAttribute("data-chat-search-row","");let c=t.createElement("div");c.setAttribute("data-chat-search-field",""),p=t.createElement("input"),p.type="search",p.setAttribute("data-chat-search-input",""),p.setAttribute("data-page-keys","own"),p.setAttribute("aria-label","Search this conversation"),p.setAttribute("placeholder","Search this conversation"),p.addEventListener("input",()=>{j=p?.value??"",U()}),p.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),K(u.shiftKey?-1:1))}),c.append(p,Z(".*","Use regular expression",()=>x==="regex",()=>{x=x==="regex"?"literal":"regex",U()}),Z("Aa","Match case",()=>L,()=>{L=!L,U()}),Z("ab","Match whole word",()=>l,()=>{l=!l,U()})),P!==null&&x==="regex"&&(P.disabled=!0,P.title="Whole word applies to plain-text search only"),m=t.createElement("span"),m.setAttribute("data-chat-search-count",""),m.setAttribute("aria-live","polite"),m.setAttribute("aria-atomic","true"),E=t.createElement("span"),E.setAttribute("data-chat-search-current",""),T=t.createElement("span"),T.setAttribute("data-chat-search-total",""),m.append(E,T),m.hidden=!0,V=le("Previous match (Shift+Enter)","M 10 3 L 5 8 L 10 13",()=>{K(-1)}),N=le("Next match (Enter)","M 6 3 L 11 8 L 6 13",()=>{K(1)}),V.setAttribute("data-chat-search-nav","previous"),N.setAttribute("data-chat-search-nav","next");let h=t.createElement("button");return h.type="button",h.setAttribute("data-chat-search-close",""),h.setAttribute("aria-label","Close search"),h.title="Close (Esc)",h.append(ce("M 4 4 L 12 12 M 12 4 L 4 12")),h.addEventListener("click",()=>Y()),a.append(c,m,V,N,h),w=t.createElement("div"),w.setAttribute("data-chat-search-status",""),w.setAttribute("data-tone","note"),w.hidden=!0,r.append(a,w),r}function Z(r,a,c,h){let u=t.createElement("button");return u.type="button",u.setAttribute("data-chat-search-toggle",""),u.textContent=r,u.setAttribute("aria-label",a),u.title=a,u.setAttribute("aria-pressed",String(c())),u.addEventListener("click",()=>{h(),u.setAttribute("aria-pressed",String(c())),P?.toggleAttribute("disabled",x==="regex"),P!==null&&(P.title=x==="regex"?"Whole word applies to plain-text search only":"Match whole word")}),r==="ab"&&(P=u),u}function le(r,a,c){let h=t.createElement("button");return h.type="button",h.setAttribute("aria-label",r),h.title=r,h.append(ce(a)),h.addEventListener("click",c),h}function ce(r){let a=t.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("aria-hidden","true"),a.setAttribute("viewBox","0 0 16 16"),a.setAttribute("width","16"),a.setAttribute("height","16"),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.6"),a.setAttribute("stroke-linecap","round");let c=t.createElementNS("http://www.w3.org/2000/svg","path");return c.setAttribute("d",r),a.append(c),a}function ee(){if(f===null)return;let r=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),a=16;if(r===null){f.style.top=`${a}px`,f.style.right=`${a}px`;return}let c=r.getBoundingClientRect();f.style.top=`${Math.round(c.bottom+a/2)}px`,f.style.right=`${Math.max(a,Math.round(t.defaultView?.innerWidth??0)-c.right)}px`}function Pe(){if(f!==null){p?.focus(),p?.select();return}let r=t.activeElement;X=r!==null&&typeof r.focus=="function"?r:null;let a=De();if((e.host?.()??t.body).append(a),ee(),t.defaultView?.addEventListener("resize",ee),p!==null){let h=j===""?$e():"";h!==""&&(j=h),p.value=j,p.focus(),p.select(),j.trim()!==""&&U()}ue(!0)}function $e(){let r=Q(),a=t.defaultView?.getSelection?.();if(r===null||a===null||a===void 0||a.rangeCount===0)return"";let c=a.getRangeAt(0);return r.contains(c.commonAncestorContainer)?(a.toString().split(`
`)[0]?.trim()??"").slice(0,120):""}function ue(r){t.querySelector("[data-chat-search-trigger]")?.setAttribute("aria-expanded",String(r))}function Y(){g!==null&&(o(g),g=null),S?.abort(),S=null,t.defaultView?.removeEventListener("resize",ee),s?.clear(),Ie(),f?.remove(),f=null,p=null,m=null,E=null,T=null,w=null,V=null,N=null,P=null,F="",J=!1,_=!1,v=[],H=0,O=0,C=0,M=null,I=!0,q=!1,ue(!1);let r=X;if(X=null,r!==null&&r.isConnected){r.focus();return}t.querySelector("[data-chat-search-trigger]")?.focus()}return{open:Pe,close:Y,isOpen:()=>f!==null,step(r){K(r)},dispose(){Y(),y?.dispose(),s=null,y=null}}}var be="dsh-chat-search",ye="data-plugin-css",b="data-chat-search-panel",mt=`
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

[${b}] {
  position: fixed;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 6px;
  /* Wide enough for a finder, never wider than the window: a fixed 360px card
     ran its left edge off screen on a narrow pane. */
  width: min(360px, calc(100vw - 32px));
  padding: 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: 12px;
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  font: var(--dsw-font-xs-13, 13px/20px system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, #1b1b1f);
}

[${b}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* The input and its three toggles share one bordered box, so the row reads as a
   single field with controls inside it rather than four unrelated widgets. */
[${b}] [data-chat-search-field] {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 2px;
  min-width: 0;
  padding: 2px 4px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, transparent);
}

[${b}] [data-chat-search-field]:focus-within {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  outline: 2px solid color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 22%, transparent);
  outline-offset: -1px;
}

[${b}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 2px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

[${b}] [data-chat-search-input]:focus {
  outline: none;
}

[${b}] [data-chat-search-input][aria-invalid="true"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${b}] [data-chat-search-toggle] {
  flex: none;
  min-width: 20px;
  height: 20px;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  line-height: 1;
  cursor: pointer;
}

[${b}] [data-chat-search-toggle]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
}

[${b}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 45%, transparent);
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${b}] [data-chat-search-toggle]:disabled {
  opacity: 0.4;
  cursor: default;
}

[${b}] [data-chat-search-count] {
  flex: none;
  min-width: 5ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Position first, total second: the reader is tracking a location, and the
   denominator is stable context. */
[${b}] [data-chat-search-current] {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}

[${b}] [data-chat-search-total] {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${b}] [data-chat-search-count][data-pending] {
  opacity: 0.55;
}

[${b}] [data-chat-search-count][data-chat-search-empty-count] {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${b}] [data-chat-search-nav],
[${b}] [data-chat-search-close] {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
}

[${b}] [data-chat-search-nav]:hover,
[${b}] [data-chat-search-close]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${b}] [data-chat-search-nav]:focus-visible,
[${b}] [data-chat-search-close]:focus-visible,
[${b}] [data-chat-search-toggle]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${b}] [data-chat-search-nav]:disabled {
  opacity: 0.35;
  cursor: default;
}

[${b}] [data-chat-search-nav] > svg,
[${b}] [data-chat-search-close] > svg {
  display: block;
}

[${b}] [data-chat-search-status] {
  padding: 0 2px;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${b}] [data-chat-search-status][data-tone="error"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

/* Fallback overlay for hosts without the Custom Highlight API: the rectangle is
   the only thing marking the current hit there, so it needs a visible fill and
   edge rather than geometry alone. */
[data-chat-search-overlay] {
  position: fixed;
  pointer-events: none;
  z-index: 999;
  border-radius: 2px;
  outline: 2px solid var(--dsw-alias-state-warn-primary, #f59e0b);
  outline-offset: 1px;
  background: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 25%, transparent);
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

::highlight(${$}) {
  background-color: var(${re.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

/* The current match is the one the reader is looking for, so it gets an opaque
   fill and an explicit text colour. A translucent amber over light body text
   made the active hit the hardest thing in the panel to read in a dark theme,
   and a 32%-vs-72% difference is too small to rank hits at this type size. */
::highlight(${D}) {
  background-color: var(${re.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
}
`;function ve(e){let n=`style[${ye}="${be}"]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(ye,be),t.textContent=mt,e.head.append(t),()=>t.remove()}var B=require("react/jsx-runtime");function xe({open:e}){let n=/Mac|iPhone|iPad/u.test(navigator.userAgent)?"\u2318F":"Ctrl+F";return(0,B.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation","aria-expanded":"false",title:`Search this conversation (${n})`,onClick:e,children:(0,B.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[(0,B.jsx)("circle",{cx:"7",cy:"7",r:"4.25"}),(0,B.jsx)("path",{d:"M10.2 10.2 13.5 13.5"})]})})}var bt="dsh-chat-search",we="chat-search.open",Te="chat-search.next",Ee="chat-search.prev",ie="conversation.session.header.utilities",Se="chat-search",Ae=80,yt=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],vt=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),xt=Object.freeze({open:we,next:Te,previous:Ee});function wt(e){return Object.freeze(Object.fromEntries(yt.map(n=>[n,vt[e]])))}var Tt=Object.freeze(["search conversation","find in chat","regex search"]);function Re(e,n,t="open"){return{id:xt[t],label:n,aliases:Tt,defaults:wt(t),regions:["page"],modals:[],resolve:i=>i.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function W(e,n,t,i="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Re(n,t,i))}catch{return()=>{}}}var Et="data-chat-search-overlay";function Le(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete($),t.delete(D));for(let i of e.querySelectorAll(`[${Et}]`))i.remove()}function He(e,n){let t;try{t=e.get?.("sessions")??e.sessions}catch{t=e.sessions}return t===void 0||typeof t.binding!="function"?{}:{loadThrough:async i=>{let o=oe(n);if(o===null)throw new Error("dsh-chat-search: no session to page");await t?.binding?.(o)?.session?.loadThrough?.(i)}}}function ke(e){let n=globalThis.document;if(n===void 0)return;let t=me({jumper:He(e,n)}),i=()=>t.open(),o=()=>"Search this conversation";e.effect?.(()=>ve(n),"dsh-chat-search: stylesheet"),e.effect?.(()=>W(e.shortcuts,i,o),"dsh-chat-search: shortcut"),e.effect?.(()=>W(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>"Next match","next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>W(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>"Previous match","previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>Le(n),"dsh-chat-search: paint layers");let d=e.slots;d!==void 0&&d.inject(ie,()=>d.register({name:ie,id:Se,order:Ae,inject:()=>({open:i})},xe))}var Ce={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return ke(e),()=>{}}},St=Ce;

    return module.exports.default ?? module.exports;
  }
});
