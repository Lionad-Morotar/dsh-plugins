window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var be=Object.defineProperty;var Ze=Object.getOwnPropertyDescriptor;var et=Object.getOwnPropertyNames;var tt=Object.prototype.hasOwnProperty;var nt=(e,r)=>{for(var t in r)be(e,t,{get:r[t],enumerable:!0})},rt=(e,r,t,p)=>{if(r&&typeof r=="object"||typeof r=="function")for(let g of et(r))!tt.call(e,g)&&g!==t&&be(e,g,{get:()=>r[g],enumerable:!(p=Ze(r,g))||p.enumerable});return e};var at=e=>rt(be({},"__esModule",{value:!0}),e);var qt={};nt(qt,{COMMAND_ID:()=>Fe,NEXT_COMMAND_ID:()=>Be,PREV_COMMAND_ID:()=>Ve,TRIGGER_ID:()=>Ge,TRIGGER_ORDER:()=>Ke,TRIGGER_SLOT:()=>Ee,apply:()=>Ue,clearPaintLayers:()=>qe,clientPlugin:()=>ze,commandSpec:()=>je,default:()=>jt,jumperDeps:()=>We,name:()=>$t,registerCommand:()=>pe});module.exports=at(qt);var le="chat-search-all",re="chat-search-active";var ot="data-chat-search-overlay";var ve={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},it=["data-text-interaction-exclude","data-chat-search-panel"],lt=new Set(["SCRIPT","STYLE","NOSCRIPT"]),st=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),ct=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function ye(){let e=globalThis,r=e.CSS?.highlights,t=e.Highlight;return r===void 0||typeof t!="function"?null:{registry:r,ctor:t}}function Le(e,r,t){for(let p=e.parentElement;p!==null;p=p.parentElement){let g=t.get(p);if(g===void 0){let x=p.getAttribute("hidden"),u=x==="until-found",w=p.ownerDocument.defaultView?.getComputedStyle(p);g=lt.has(p.tagName)||it.some(E=>p.hasAttribute(E))||x!==null&&!u||p.hasAttribute("data-turn-process-hidden")&&!u||p.matches('.sr-only, .katex-mathml, [aria-hidden="true"]:not(.katex-html)')||w?.display==="none"||w?.visibility==="hidden"||w?.visibility==="collapse",t.set(p,g)}if(g)return!0;if(p===r)break}return!1}function ut(e,r){for(let t=e.parentElement;t!==null;t=t.parentElement){if(st.has(t.tagName))return t;for(let p of ct)if(t.hasAttribute(p))return t;if(t===r)break}return r}function dt(e,r){let t=r.createTreeWalker(e,5),p=[],g=[],x=[],u=0,w=null,E=!1,D=null,q=new WeakMap,$=()=>{x.length!==0&&(p.push({text:g.join(""),segments:x,root:D??e}),g=[],x=[],u=0)};for(let V=t.nextNode();V!==null;V=t.nextNode()){if(V.nodeType===1){let P=V;P.tagName==="BR"&&!Le(P,e,q)&&(E=!0);continue}if(V.nodeType!==3)continue;let C=V;if(Le(C,e,q))continue;let y=C.nodeValue??"";if(y==="")continue;let T=ut(C,e);x.length>0&&(E||T!==w)&&$(),E=!1,D=T,x.push({node:C,start:u,end:u+y.length}),g.push(y),u+=y.length,w=T}return $(),p}function ft(e){let t=e.closest("[data-chat-turn]")?.getAttribute("data-chat-turn");if(t==null)return null;let p=Number.parseInt(t,10);return Number.isFinite(p)?p:null}function ht(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function pt(e,r){let t=e.codePointAt(r);return r+(t!==void 0&&t>65535?2:1)}function gt(e,r){let t=[];r.lastIndex=0;let p=-1;for(;;){let g=r.exec(e);if(g===null||g.index===p||(p=g.index,t.push([g.index,g.index+g[0].length]),g[0].length===0&&(r.lastIndex=pt(e,r.lastIndex)),r.lastIndex>e.length))break}return t}function mt(e,r){for(let t of e)if(t.end>r)return t}function bt(e,r){for(let t=e.length-1;t>=0;t-=1){let p=e[t];if(p!==void 0&&p.start<=r)return p}}function Ce(e,r){return e<0?0:e>r?r:e}function yt(e,r,t,p){let g=mt(r,t),x=bt(r,p);if(g===void 0||x===void 0)return;let u=e.createRange();return u.setStart(g.node,Ce(t-g.start,g.end-g.start)),u.setEnd(x.node,Ce(p-x.start,x.end-x.start)),u}function vt(e){let r=e.getClientRects;if(typeof r!="function")return;let t=r.call(e);return t.length>0?t[0]:void 0}function ke(e){let r=e?.ownerDocument??globalThis.document;if(r===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=r,p=e??t.body,g=[],x=[],u=-1,w=null,E=null;function D(){t.removeEventListener("scroll",$,!0),t.defaultView?.removeEventListener("resize",$),E?.remove(),E=null}function q(){if(E!==null)return E;let y=t.createElement("div");return y.setAttribute(ot,""),y.style.position="fixed",y.style.pointerEvents="none",y.style.zIndex="0",t.body.append(y),E=y,t.addEventListener("scroll",$,{capture:!0,passive:!0}),t.defaultView?.addEventListener("resize",$),y}function $(){let y=w??(u>=0?g[u]:void 0);if(y===void 0){D();return}let T=q(),P=vt(y);T.hidden=P===void 0,P!==void 0&&(T.style.left=`${P.left}px`,T.style.top=`${P.top}px`,T.style.width=`${P.width}px`,T.style.height=`${P.height}px`)}function V(){let y=ye();if(y===null){$();return}let T=w??(u>=0?g[u]:void 0);if(T===void 0){y.registry.delete(re);return}y.registry.set(re,new y.ctor(T))}function C(){let y=ye();y!==null&&y.registry.set(le,new y.ctor(...g))}return{apply(y,T){let P=ht(y),U=[];for(let O of dt(p,t)){let N=ft(O.root),M=O.root.closest("[data-chat-node-key]")?.getAttribute("data-chat-node-key")??null;for(let[G,j]of gt(O.text,P)){let _=yt(t,O.segments,G,j);_!==void 0&&U.push({range:_,turn:N,nodeKey:M,text:O.text.slice(G,j)})}}return x=U,g=U.map(O=>O.range),w=null,u=T>=0&&T<g.length?T:-1,C(),V(),{total:g.length,ranges:g,spans:x}},setActive(y){w=null,u=y>=0&&y<g.length?y:-1,V()},setActiveRange(y){w=y,u=-1,V()},spans(){return x},clear(){let y=ye();y!==null&&(y.registry.delete(le),y.registry.delete(re)),D(),g=[],x=[],w=null,u=-1}}}var we="data-chat-search-landed";var wt="data-chat-turn";var xt="[data-conversation-scroll]";function Me(e,r){return e.bottom>r.top&&e.top<r.bottom?e.top-r.top<r.height/2:!1}function Et(e){let r=e.scrollIntoView;return typeof r=="function"?r:null}function Tt(e){let r=e.ownerDocument.defaultView;return r!==null&&typeof r.matchMedia=="function"&&r.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}function St(e){let r=e.ownerDocument.defaultView;if(r===null)return;let t=e.getBoundingClientRect(),p=t.top+t.height/2,g=e.parentElement,x=0;for(;g!==null&&x<8;){let u=r.getComputedStyle(g);if([u.overflowY,u.overflow].some(E=>E==="auto"||E==="scroll")){let E=g.getBoundingClientRect(),D=E.top+E.height/2;g.scrollTop+=p-D}g=g.parentElement,x+=1}}async function Rt(e){let r=Et(e);if(r===null){St(e);return}let t=r.call(e,{behavior:Tt(e),block:"center",inline:"nearest"});t!==void 0&&await t}var At="p,li,pre,td,th,blockquote,h1,h2,h3,h4,h5,h6";function Ht(e){let r=e.startContainer.nodeType===1?e.startContainer:e.startContainer.parentElement;return r===null?null:r.closest(At)??r.closest(`[${wt}]`)??(r.namespaceURI==="http://www.w3.org/1999/xhtml"?r:null)}function Ie(e={}){let r=e.maxRetries??2,t=e.nextFrame??(n=>{requestAnimationFrame(n)}),p=e.schedule??((n,o)=>setTimeout(n,o)),g=e.cancel??(n=>clearTimeout(n)),x=new Map,u=0,w=new Map;function E(n){typeof n.scrollTo=="function"&&n.scrollTo({top:n.scrollTop,behavior:"instant"})}function D(){u+=1;for(let n of w.keys())E(n);w.clear()}function q(n){let o=x.get(n);o!==void 0&&g(o),n.setAttribute(we,"");let i=p(()=>{x.delete(n),n.removeAttribute(we)},1200);x.set(n,i)}function $(){for(let[n,o]of x)g(o),n.removeAttribute(we);x.clear()}function V(){return globalThis.document}function C(){return e.scrollport!==void 0?e.scrollport():V()?.querySelector(xt)??null}function y(){let n=C();if(n!==null)return n.getBoundingClientRect();let o=V()?.defaultView?.innerHeight??0;return{top:0,bottom:o,height:o}}function T(){return new Promise(n=>{t(()=>n())})}async function P(n,o){for(let i=0;i<40&&o===u;i+=1)if(await T(),o===u&&Me(n.getBoundingClientRect(),y()))return!0;return o===u&&Me(n.getBoundingClientRect(),y())}async function U(n,o){let i=0;for(;o===u&&(await Rt(n),o===u);){if(await P(n,o))return{landed:!0,attempts:i};if(i>=r)break;i+=1}return{landed:!1,attempts:i}}async function O(n,o){let i=[],f=n.startContainer.parentElement;for(;f!==null;){if(f.hasAttribute("hidden")){if(f.getAttribute("hidden")!=="until-found")return!1;i.push(f)}f=f.parentElement}i.reverse();for(let l of i){if(o!==u||!l.isConnected)return!1;let d=l.ownerDocument.defaultView?.Event??Event;l.dispatchEvent(new d("beforematch"));for(let s=0;s<40&&l.hasAttribute("hidden")&&o===u;s+=1)await T();if(l.hasAttribute("hidden")||o!==u)return!1;await T()}return n.startContainer.isConnected}function N(n){if(typeof n.getClientRects!="function")return null;for(let o of Array.from(n.getClientRects()))if(o.height>0&&Number.isFinite(o.top))return o;return null}function M(n){let o=[],i=C(),f=n.startContainer.ownerDocument?.defaultView;if(f==null)return o;let l=n.startContainer.parentElement;for(;l!==null;){let d=f.getComputedStyle(l),s=[d.overflowX,d.overflow].some(m=>m==="auto"||m==="scroll")&&l.scrollWidth>l.clientWidth+1,S=[d.overflowY,d.overflow].some(m=>m==="auto"||m==="scroll")&&l.scrollHeight>l.clientHeight+1;if((s||S||l===i&&(l.scrollWidth>l.clientWidth+1||l.scrollHeight>l.clientHeight+1))&&o.push({port:l,x:s,y:S}),l===i)break;l=l.parentElement}return o}function G(n){let o=N(n),i=n.startContainer.ownerDocument?.defaultView;if(o===null||i===null||i===void 0)return null;let f=C(),l=n.startContainer.parentElement;for(;l!==null;){let d=i.getComputedStyle(l);if(["hidden","clip"].includes(d.overflowX)&&l.scrollWidth>l.clientWidth+1){let s=l.getBoundingClientRect();if(o.right>s.right+1||o.left<s.left-1)return l}if(l===f)break;l=l.parentElement}return null}function j(n){let o=C(),i=n.startContainer.parentElement;for(;i!==null;){if(i.matches('[role="button"][aria-expanded="false"][data-disclosure-row], [role="button"][aria-expanded="false"][data-expandable]'))return i;if(i===o)break;i=i.parentElement}return null}function _(n,o,i){let f=n.ownerDocument.createTreeWalker(n,4),l=0;for(let d=f.nextNode();d!==null;d=f.nextNode()){if(d===o)return l+i;l+=(d.nodeValue??"").length}return-1}function z(n,o,i){let f=n.ownerDocument.createTreeWalker(n,4),l=0,d=null;for(let s=f.nextNode();s!==null;s=f.nextNode()){let S=s.nodeValue??"";for(let m=S.indexOf(o);m>=0;m=S.indexOf(o,m+1)){let H=i<0?0:Math.abs(l+m-i),L=n.ownerDocument.createRange();L.setStart(s,m),L.setEnd(s,m+o.length);let F=G(L)!==null||s.parentElement?.closest("[hidden]")!==null,B={range:L,distance:H,clipped:F};if((d===null||B.clipped===!1&&d.clipped||B.clipped===d.clipped&&B.distance<d.distance)&&(d=B),i<0&&!F)return B.range}l+=S.length}return d?.clipped===!0?null:d?.range??null}function K(n){let o=n.getAttribute("data-chat-anchor-key");if(o!==null){for(let l of n.ownerDocument.querySelectorAll("[data-chat-anchor-key]"))if(l.getAttribute("data-chat-anchor-key")===o)return l}let i=n.getAttribute("data-chat-node-key"),f=n.getAttribute("data-chat-group-part");if(i===null)return null;for(let l of n.ownerDocument.querySelectorAll("[data-chat-node-key]"))if(l.getAttribute("data-chat-node-key")===i&&l.getAttribute("data-chat-group-part")===f)return l;return null}function se(n){let o=n.startContainer.ownerDocument?.defaultView,i=C()??n.startContainer.parentElement;if(o==null||i===null)return!1;let f=i;return typeof f.getAnimations!="function"?!1:f.getAnimations({subtree:!0}).some(l=>l.playState==="running"&&l.effect?.getTiming().iterations!==1/0)}async function J(n){let o=C();if(o===null)return!0;let i="",f=0;for(let l=0;l<120&&n===u;l+=1){let d=[o.scrollTop,o.scrollHeight,o.clientHeight].join(":");if(f=d===i?f+1:0,f>=4)return!0;i=d,await T()}return n===u}async function ae(n,o){let i="",f=0;for(let l=0;l<120&&o===u;l+=1){if(!n.startContainer.isConnected)return!1;let d=N(n),s=M(n).map(({port:H})=>[H.scrollTop,H.scrollHeight,H.clientHeight,H.scrollWidth,H.clientWidth].join(":")),S=[d?.top,d?.left,d?.width,d?.height,...s].join("|");if(f=!se(n)&&S===i?f+1:0,f>=6)return!0;i=S,await T()}return n.startContainer.isConnected}async function oe(n,o){if(G(n)===null)return{range:n,container:null};let i=j(n);if(i===null)return null;let f=i.closest("[data-chat-node-key]")??i.parentElement;if(f===null)return null;let l=n.toString();if(l==="")return null;let d=_(f,n.startContainer,n.startOffset);i.click();for(let s=0;s<40&&o===u;s+=1){await T();let S=K(f);if(S===null)continue;let m=S.querySelector('[role="button"][data-disclosure-row], [role="button"][data-expandable]');if(m?.getAttribute("aria-expanded")==="true"||m===null)break}if(o!==u)return null;for(let s=0;s<40&&o===u;s+=1){let S=K(f);if(S!==null){let m=z(S,l,d);if(m!==null&&m.startContainer.isConnected){if(!await ae(m,o))continue;if(m.startContainer.isConnected)return{range:m,container:f}}}await T()}return null}function k(n){return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}async function Z(n,o,i,f){let l=n.ownerDocument.defaultView,d=n.scrollTop,s=n.scrollLeft,S=o-d,m=i-s;if(Math.abs(S)<=1&&Math.abs(m)<=1)return;let H=typeof l?.matchMedia=="function"&&l.matchMedia("(prefers-reduced-motion: reduce)").matches,L=Math.abs(S)>n.clientHeight*.5||Math.abs(m)>n.clientWidth*.5;if(H||L||l===null){n.scrollTop=o,n.scrollLeft=i;return}let F=l.performance.now(),B=200;for(;;){if(f!==u)return;let te=Math.min(1,(l.performance.now()-F)/B),X=k(te);if(n.scrollTop=d+S*X,n.scrollLeft=s+m*X,te>=1)return;await T()}}async function ee(n,o,i){let f=0,l="",d=0,s=0;for(let S=0;S<60&&i===u;S+=1){if(await T(),i!==u||!n.startContainer.isConnected)return!1;let m=N(n),H=M(n).map(({port:F})=>[F.scrollTop,F.scrollHeight,F.clientHeight].join(":")),L=[m?.top,m?.height,...H].join("|");if(d=L===l?d+1:0,l=L,W(n)){if(s+=1,s>=12&&d>=4)return!0;continue}if(s=0,!(d<6)){if(!await J(i)||f>=2||(f+=1,!await Y(n,o,i)))return!1;d=0}}return i===u&&n.startContainer.isConnected&&W(n)}function W(n){let o=N(n);if(o===null)return!1;for(let{port:f,x:l,y:d}of M(n)){let s=f.getBoundingClientRect();if(d&&(o.bottom<=s.top||o.top>=s.bottom)||l&&(o.right<=s.left||o.left>=s.right))return!1}let i=G(n);if(i!==null){let f=i.getBoundingClientRect();if(o.right>f.right+1||o.left<f.left-1)return!1}return!0}async function Y(n,o,i){for(let f=0;f<3&&i===u;f+=1){if(!await J(i)||!await ae(n,i))return!1;let l=M(n);for(let s of w.keys())l.some(S=>S.port===s)||(E(s),w.delete(s));let d=null;for(let{port:s,x:S,y:m}of l){if(i!==u)return!1;let H=s.ownerDocument.defaultView?.KeyboardEvent??KeyboardEvent;s.dispatchEvent(new H("keydown",{key:"PageDown",bubbles:!1}));let L=d===null?N(n):d.getBoundingClientRect();if(L===null)return!1;let F=s.getBoundingClientRect(),B=s.scrollTop+L.top-F.top,te=s.scrollHeight-s.clientHeight,X=m?Math.min(Math.max(Math.min(24,te),B-s.clientHeight/2+L.height/2),te):s.scrollTop,fe=S?Math.min(Math.max(0,s.scrollLeft+L.left+L.width/2-F.left-s.clientWidth/2),s.scrollWidth-s.clientWidth):s.scrollLeft;d=s,Math.abs(X-s.scrollTop)>1||Math.abs(fe-s.scrollLeft)>1?(w.set(s,i),await Z(s,X,fe,i),w.get(s)===i&&w.delete(s)):w.has(s)&&(E(s),w.delete(s))}if(i!==u)return!1;if(W(n))return!0}return!1}return{async jumpRange(n){let o=++u,i=await O(n,o);if(o!==u)return{status:"cancelled",attempts:0};if(!i)return{status:"unreachable",attempts:0};let f=await oe(n,o);if(o!==u)return{status:"cancelled",attempts:0};if(f===null)return{status:"unreachable",attempts:0};let l=f.range,d=f.container;if(!l.startContainer.isConnected)return{status:"unreachable",attempts:0};let s=Ht(l);if(s===null||!s.isConnected)return{status:"unreachable",attempts:0};let S=N(l)!==null,m=S?{landed:await Y(l,s,o),attempts:0}:await U(s,o);if(o!==u)return{status:"cancelled",attempts:m.attempts};let H=m.landed&&S?await ee(l,s,o):m.landed;if(o!==u)return{status:"cancelled",attempts:m.attempts};let L=l;if(d!==null){let F=K(d),B=n.toString();if(F!==null&&B!==""){let X=z(F,B,_(F,l.startContainer,l.startOffset));X!==null&&X.startContainer.isConnected&&(L=X)}F?.querySelector('[role="button"][data-disclosure-row], [role="button"][data-expandable]')?.getAttribute("aria-expanded")!=="true"&&(H=!1),H&&!W(L)&&(H=await Y(L,s,o))}return H&&S&&(await T(),await T(),H=L.startContainer.isConnected&&W(L)),H&&q(s),{status:H?"landed":d===null?"failed":"unreachable",attempts:m.attempts,...L===n?{}:{range:L}}},async page(n,o){D();let i=u;if(e.loadThrough===void 0)return"unreachable";try{await e.loadThrough(n)}catch{return i===u?"unreachable":"cancelled"}for(let f=0;f<40&&i===u;f+=1)if(await T(),o?.()??f>=1)return"ready";return i===u?"unreachable":"cancelled"},cancel(){D()},dispose(){D(),$()}}}function Oe(e){return`(?<![\\p{L}\\p{N}\\p{M}_])(?:${e})(?![\\p{L}\\p{N}\\p{M}_])`}var Lt="/chat-search/api/search",Ct=150,kt=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function Mt(e){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true")return!1;let r=e.checkVisibility;return typeof r=="function"?r.call(e,{visibilityProperty:!0}):!0}function It(e){return Array.from(e.querySelectorAll(kt)).some(Mt)}function xe(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function Ot(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}async function Dt(e){let r;try{r=await e.text()}catch{return{kind:"unavailable"}}let t;try{t=r.trim()===""?void 0:JSON.parse(r)}catch{return{kind:"unavailable"}}let p=typeof t=="object"&&t!==null?t:null;if(!e.ok){let g=p?.error;if(typeof g=="string"){let x=p?.message;return{kind:"rejected",message:typeof x=="string"?x:g}}return{kind:"unavailable"}}return p===null||typeof p.total!="number"?{kind:"unavailable"}:{kind:"answer",answer:p}}function Pt(e){return`Invalid pattern: ${e.includes(": ")?e.slice(e.lastIndexOf(": ")+2):e}`}function De(e={}){let r=globalThis.document;if(r===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=r,p=e.schedule??((a,c)=>setTimeout(a,c)),g=e.cancel??(a=>clearTimeout(a)),x=e.fetch??((a,c)=>fetch(a,c)),u=null,w=null,E=null,D=null,q=null,$=null,V=null,C=null,y="literal",T=!1,P=!1,U=null,O=null,N=0,M=[],G=0,j=0,_=0,z=null,K=!0,se="",J=!1,ae=null,oe=null,k=null,Z=null,ee="",W="",Y=null,n=null,o=!1,i=!1;function f(){return e.transcript!==void 0?e.transcript():Ot(t)}function l(){let c=globalThis.CSS?.highlights;c!==void 0&&(c.delete(le),c.delete(re))}function d(){let a=f();return($===null||V!==a)&&($?.clear(),$=ke(a??void 0),V=a),$}function s(){return C===null&&(C=Ie(e.jumper??{})),C}function S(){let a=w?.value??"";if(a.trim()==="")return{error:""};let c=y==="literal"?a.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):a,h=P&&y==="literal"?Oe(c):c,v=T?"gu":"giu";try{return{pattern:new RegExp(h,v)}}catch(b){return{error:b instanceof Error?b.message:"invalid pattern"}}}function m(){let c=(w?.value.trim()??"")!=="",h=z;if(E!==null){let I=!c||i||o;if(E.hidden=I,E.removeAttribute("data-pending"),!I&&D!==null&&q!==null){let R=j===0&&!J&&K;E.toggleAttribute("data-chat-search-empty-count",R),D.hidden=R,D.textContent=R?"":String(j===0?0:G+1),R?q.textContent="No results":q.textContent=J?`/${j}\u2026`:`/${j}`,J&&E.setAttribute("data-pending","")}}let v=M.length>0||_>0;for(let I of[ae,oe])I!==null&&(I.disabled=!c||!v,I.title=I.disabled?"No matches to step through":I===oe?"Next match (Enter)":"Previous match (Shift+Enter)");if(k===null)return;let b=[];if(W!==""&&b.push(W),i&&b.push("Nothing to search here. Open a chat first."),!K&&c&&b.push("Loaded messages only"),h!==null){if(h.unitTruncated===!0&&b.push("Some long messages were only partly searched"),(h.stopReason==="char-budget"||h.stopReason==="time-budget")&&h.totalChars>0){let Q=Math.round(h.scannedChars/h.totalChars*100);b.push(`Partial results (${Q}% of conversation searched)`)}h.stopReason==="event-hit-cap"&&b.push("One message has more matches than listed"),h.total>_&&b.push(`${h.total-_} matches in older messages`);let R=h.hits?.length??0;h.total>R&&b.push(`${h.total-R} matches are past the listing limit`)}if(ee!==""){k.hidden=!1,k.setAttribute("data-tone","error"),k.setAttribute("role","alert"),k.textContent=ee,k.removeAttribute("title");return}k.setAttribute("data-tone","note"),k.setAttribute("role","status"),k.hidden=b.length===0,k.textContent=b[0]??"",b.length>1?k.title=b.join(`
`):k.removeAttribute("title")}function H(a){ee=a,m()}async function L(a,c){let h=await s().jumpRange(a);return c!==N||h.status==="cancelled"?null:(h.status==="landed"?(ee="",d().setActiveRange(h.range??a),m()):H(h.status==="unreachable"?"Can't reveal this match":"Couldn't scroll to this match"),h)}async function F(){let a=N,c=S();if("error"in c){o=!0,w?.setAttribute("aria-invalid","true"),H(Pt(c.error)),d().clear(),M=[],j=0,_=0,z=null,m();return}if(ee="",W="",o=!1,w?.removeAttribute("aria-invalid"),i=f()===null,i){$?.clear(),M=[],j=0,_=0,z=null,K=!0,m();return}let h=d().apply(c.pattern,0);M=[],G=0,Y=null,_=h.total,j=h.total,z=null,K=!0,m();let v=e.sessionId?.()??xe(t);if(v===null){M=[],K=!1,m();return}O?.abort(),J=!0,m();let b=new AbortController;O=b;try{let I=await x(Lt,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:v,pattern:w?.value??"",mode:y,caseSensitive:T,wholeWord:P,maxHits:5e3}),signal:b.signal});if(b.signal.aborted)return;let R=await Dt(I);if(b.signal.aborted)return;if(R.kind==="unavailable"){M=[],K=!1,z=null,m();return}if(R.kind==="rejected"){H(R.message),M=[],K=!1,z=null,m();return}let Q=R.answer;if(Q.degraded===!0){M=[],K=!1,z=null,m();return}M=Q.hits??[],G=0,j=Q.total,z=Q,K=!0,m()}catch(I){if(b.signal.aborted)return;H("Search request failed"),k!==null&&I instanceof Error&&(k.title=I.message)}finally{O===b&&(O=null),b.signal.aborted||(J=!1,m())}}function B(){N+=1,C?.cancel(),O?.abort(),O=null,J=!1,U!==null&&g(U),U=p(()=>{U=null,F()},Ct)}function te(a,c){let h=c.filter(v=>v.nodeKey===a.nodeKey&&v.text===a.text);return{nodeKey:a.nodeKey,text:a.text,occurrence:Math.max(0,h.indexOf(a))}}function X(a){return Y===null?null:a.filter(h=>h.nodeKey===Y.nodeKey&&h.text===Y.text)[Y.occurrence]??null}function fe(a,c){return a.find(h=>h.range.startContainer===c.startContainer&&h.range.startOffset===c.startOffset&&h.range.endContainer===c.endContainer&&h.range.endOffset===c.endOffset)??null}function Te(a,c){if(typeof a.text!="string")return null;let h=R=>R.text===a.text&&(a.nodeKey===void 0?a.turn!==null&&R.nodeKey===void 0&&R.turn===a.turn:R.nodeKey===a.nodeKey),v=d().spans().filter(R=>R.text===a.text&&(a.nodeKey===void 0?a.turn!==null&&R.turn===a.turn:R.nodeKey===a.nodeKey)),b=M.filter(h);if(v.length===0||v.length!==b.length||a.nodeKey===void 0&&v.length!==1)return null;let I=M.slice(0,c).filter(h).length;return v[I]??null}async function Je(a,c,h,v){let b=Te(a,c);if(d().setActiveRange(b?.range??null),W=b===null?"Looking for this match in loaded messages":"",m(),b===null){let Q=await s().page(a.seq,()=>{let ie=f();return ie===null||typeof a.text!="string"?!1:a.nodeKey===void 0?ie.textContent?.includes(a.text)===!0:[...ie.querySelectorAll("[data-chat-node-key]")].some(ne=>ne.getAttribute("data-chat-node-key")===a.nodeKey&&ne.textContent?.includes(a.text)===!0)});if(v!==N||Q==="cancelled")return;Q==="ready"&&(_=d().apply(h,-1).total,b=Te(a,c))}if(v!==N)return;if(b===null){W="Can't locate this match in the rendered conversation",ee="",m();return}W="",d().setActiveRange(b.range),m();let I=await L(b.range,v);if(I?.range===void 0||v!==N)return;_=d().apply(h,-1).total,I.range.startContainer.isConnected&&d().setActiveRange(I.range)}async function he(a){let c=S();if("error"in c)return;let h=++N;J&&(O?.abort(),O=null,J=!1,K=!1);let v=d().spans();if(v.length===0&&M.length>0){W="Looking for this match in loaded messages",m(),await Je(M[0],0,c.pattern,h);return}if(v.length===0){if(_===0)return;G=(G+a+_)%_,m();return}let b=X(v);G=((b===null?a>0?-1:0:v.indexOf(b))+a+v.length)%v.length;let R=v[G]??null;if(R!==null&&(Y=te(R,v)),W=R===null?"This match is inside a collapsed step":"",d().setActiveRange(R?.range??null),m(),R===null)return;let Q=await L(R.range,h);if(Q?.status!=="landed"||h!==N)return;let ie=Q.range??R.range,ne=d().apply(c.pattern,-1);_=ne.total,K||(j=ne.total);let de=fe(ne.spans,ie)??X(ne.spans);de!==null&&de.range.startContainer.isConnected?(Y=te(de,ne.spans),G=ne.spans.indexOf(de),d().setActiveRange(de.range)):(Y=null,d().setActiveRange(ie.startContainer.isConnected?ie:null)),m()}function Ye(){let a=t.createElement("div");u=a,a.setAttribute("data-chat-search-panel",""),a.setAttribute("role","search"),a.setAttribute("aria-label","Find in conversation"),a.setAttribute("data-page-keys","bare"),a.addEventListener("keydown",b=>{b.key==="Escape"&&(b.preventDefault(),b.stopPropagation(),ue())});let c=t.createElement("div");c.setAttribute("data-chat-search-row","");let h=t.createElement("div");h.setAttribute("data-chat-search-field",""),w=t.createElement("input"),w.type="search",w.setAttribute("data-chat-search-input",""),w.setAttribute("data-page-keys","bare"),w.setAttribute("aria-label","Search this conversation"),w.setAttribute("placeholder","Search this conversation"),w.addEventListener("input",()=>{se=w?.value??"",B()}),w.addEventListener("keydown",b=>{b.key==="Enter"&&(b.preventDefault(),he(b.shiftKey?-1:1))}),h.append(w,ge(".*","Use regular expression",()=>y==="regex",()=>{y=y==="regex"?"literal":"regex",B()}),ge("Aa","Match case",()=>T,()=>{T=!T,B()}),ge("ab","Match whole word",()=>P,()=>{P=!P,B()})),Z!==null&&y==="regex"&&(Z.disabled=!0,Z.title="Whole word applies to plain-text search only"),E=t.createElement("span"),E.setAttribute("data-chat-search-count",""),E.setAttribute("aria-live","polite"),E.setAttribute("aria-atomic","true"),D=t.createElement("span"),D.setAttribute("data-chat-search-current",""),q=t.createElement("span"),q.setAttribute("data-chat-search-total",""),E.append(D,q),E.hidden=!0,ae=Se("Previous match (Shift+Enter)","M 10 3 L 5 8 L 10 13",()=>{he(-1)}),oe=Se("Next match (Enter)","M 6 3 L 11 8 L 6 13",()=>{he(1)}),ae.setAttribute("data-chat-search-nav","previous"),oe.setAttribute("data-chat-search-nav","next");let v=t.createElement("button");return v.type="button",v.setAttribute("data-chat-search-close",""),v.setAttribute("aria-label","Close search"),v.title="Close (Esc)",v.append(Re("M 4 4 L 12 12 M 12 4 L 4 12")),v.addEventListener("click",()=>ue()),c.append(h,E,ae,oe,v),k=t.createElement("div"),k.setAttribute("data-chat-search-status",""),k.setAttribute("data-tone","note"),k.hidden=!0,a.append(c,k),a}function ge(a,c,h,v){let b=t.createElement("button");return b.type="button",b.setAttribute("data-chat-search-toggle",""),b.textContent=a,b.setAttribute("aria-label",c),b.title=c,b.setAttribute("aria-pressed",String(h())),b.addEventListener("click",()=>{v(),b.setAttribute("aria-pressed",String(h())),Z?.toggleAttribute("disabled",y==="regex"),Z!==null&&(Z.title=y==="regex"?"Whole word applies to plain-text search only":"Match whole word")}),a==="ab"&&(Z=b),b}function Se(a,c,h){let v=t.createElement("button");return v.type="button",v.setAttribute("aria-label",a),v.title=a,v.append(Re(c)),v.addEventListener("click",h),v}function Re(a){let c=t.createElementNS("http://www.w3.org/2000/svg","svg");c.setAttribute("aria-hidden","true"),c.setAttribute("viewBox","0 0 16 16"),c.setAttribute("width","16"),c.setAttribute("height","16"),c.setAttribute("fill","none"),c.setAttribute("stroke","currentColor"),c.setAttribute("stroke-width","1.6"),c.setAttribute("stroke-linecap","round");let h=t.createElementNS("http://www.w3.org/2000/svg","path");return h.setAttribute("d",a),c.append(h),c}function me(){if(u===null)return;let a=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),c=16;if(a===null){u.style.top=`${c}px`,u.style.right=`${c}px`;return}let h=a.getBoundingClientRect();u.style.top=`${Math.round(h.bottom+c/2)}px`,u.style.right=`${Math.max(c,Math.round(t.defaultView?.innerWidth??0)-h.right)}px`}function Xe(){if(u!==null){w?.focus(),w?.select();return}let a=t.activeElement;n=a!==null&&typeof a.focus=="function"?a:null;let c=Ye();if((e.host?.()??t.body).append(c),t.addEventListener("keydown",He,!0),me(),t.defaultView?.addEventListener("resize",me),w!==null){let v=se===""?Qe():"";v!==""&&(se=v),w.value=se,w.focus(),w.select(),se.trim()!==""&&B()}Ae(!0)}function Qe(){let a=f(),c=t.defaultView?.getSelection?.();if(a===null||c===null||c===void 0||c.rangeCount===0)return"";let h=c.getRangeAt(0);return a.contains(h.commonAncestorContainer)?(c.toString().split(`
`)[0]?.trim()??"").slice(0,120):""}function Ae(a){t.querySelector("[data-chat-search-trigger]")?.setAttribute("aria-expanded",String(a))}function He(a){a.key!=="Escape"||u===null||It(t)||(a.preventDefault(),a.stopPropagation(),ue())}function ue(){N+=1,t.removeEventListener("keydown",He,!0),C?.dispose(),C=null,U!==null&&(g(U),U=null),O?.abort(),O=null,t.defaultView?.removeEventListener("resize",me),$?.clear(),l(),u?.remove(),u=null,w=null,E=null,D=null,q=null,k=null,ae=null,oe=null,Z=null,ee="",o=!1,J=!1,M=[],G=0,j=0,_=0,z=null,K=!0,i=!1,Ae(!1);let a=n;if(n=null,a!==null&&a.isConnected){a.focus();return}t.querySelector("[data-chat-search-trigger]")?.focus()}return{open:Xe,close:ue,isOpen:()=>u!==null,step(a){he(a)},dispose(){ue(),C?.dispose(),$=null,C=null}}}var Pe="dsh-chat-search",_e="data-plugin-css",A="data-chat-search-panel",_t=`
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

[${A}] {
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

[${A}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* The input and its three toggles share one bordered box, so the row reads as a
   single field with controls inside it rather than four unrelated widgets. */
[${A}] [data-chat-search-field] {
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

[${A}] [data-chat-search-field]:focus-within {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  outline: 2px solid color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 22%, transparent);
  outline-offset: -1px;
}

[${A}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 2px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

[${A}] [data-chat-search-input]:focus {
  outline: none;
}

[${A}] [data-chat-search-input][aria-invalid="true"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${A}] [data-chat-search-toggle] {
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

[${A}] [data-chat-search-toggle]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
}

[${A}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 45%, transparent);
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${A}] [data-chat-search-toggle]:disabled {
  opacity: 0.4;
  cursor: default;
}

[${A}] [data-chat-search-count] {
  flex: none;
  min-width: 5ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Position first, total second: the reader is tracking a location, and the
   denominator is stable context. */
[${A}] [data-chat-search-current] {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}

[${A}] [data-chat-search-total] {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${A}] [data-chat-search-count][data-pending] {
  opacity: 0.55;
}

[${A}] [data-chat-search-count][data-chat-search-empty-count] {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${A}] [data-chat-search-nav],
[${A}] [data-chat-search-close] {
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

[${A}] [data-chat-search-nav]:hover,
[${A}] [data-chat-search-close]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${A}] [data-chat-search-nav]:focus-visible,
[${A}] [data-chat-search-close]:focus-visible,
[${A}] [data-chat-search-toggle]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${A}] [data-chat-search-nav]:disabled {
  opacity: 0.35;
  cursor: default;
}

[${A}] [data-chat-search-nav] > svg,
[${A}] [data-chat-search-close] > svg {
  display: block;
}

[${A}] [data-chat-search-status] {
  padding: 0 2px;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${A}] [data-chat-search-status][data-tone="error"] {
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
/* A wash, not an outline. A 2px ring around the whole row read as "the match is
   this entire message", which is the opposite of what the text highlight is
   saying; the row only needs to say "you are here". */
[data-chat-search-landed] {
  animation: dsh-chat-search-landed 600ms ease-out;
  border-radius: 6px;
}

@keyframes dsh-chat-search-landed {
  from {
    background-color: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 12%, transparent);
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

::highlight(${le}) {
  background-color: var(${ve.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

/* The current match is the one the reader is looking for, so it gets an opaque
   fill and an explicit text colour. A translucent amber over light body text
   made the active hit the hardest thing in the panel to read in a dark theme,
   and a 32%-vs-72% difference is too small to rank hits at this type size. */
::highlight(${re}) {
  background-color: var(${ve.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
}
`;function $e(e){let r=`style[${_e}="${Pe}"]`;if(e.querySelector(r)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(_e,Pe),t.textContent=_t,e.head.append(t),()=>t.remove()}var ce=require("react/jsx-runtime");function Ne({open:e}){let r=/Mac|iPhone|iPad/u.test(navigator.userAgent)?"\u2318F":"Ctrl+F";return(0,ce.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation","aria-expanded":"false",title:`Search this conversation (${r})`,onClick:e,children:(0,ce.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[(0,ce.jsx)("circle",{cx:"7",cy:"7",r:"4.25"}),(0,ce.jsx)("path",{d:"M10.2 10.2 13.5 13.5"})]})})}var $t="dsh-chat-search",Fe="chat-search.open",Be="chat-search.next",Ve="chat-search.prev",Ee="conversation.session.header.utilities",Ge="chat-search",Ke=80,Nt=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],Ft=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),Bt=Object.freeze({open:Fe,next:Be,previous:Ve});function Vt(e){return Object.freeze(Object.fromEntries(Nt.map(r=>[r,Ft[e]])))}var Gt=Object.freeze(["search conversation","find in chat","regex search"]);function je(e,r,t="open"){return{id:Bt[t],label:r,aliases:Gt,defaults:Vt(t),regions:["page"],modals:[],resolve:p=>p.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function pe(e,r,t,p="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(je(r,t,p))}catch{return()=>{}}}var Kt="data-chat-search-overlay";function qe(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete(le),t.delete(re));for(let p of e.querySelectorAll(`[${Kt}]`))p.remove()}function We(e,r){let t;try{t=e.get?.("sessions")??e.sessions}catch{t=e.sessions}return t===void 0||typeof t.binding!="function"?{}:{loadThrough:async p=>{let g=xe(r);if(g===null)throw new Error("dsh-chat-search: no session to page");let x=t.binding?.(g)?.session;if(x?.loadThrough===void 0)throw new Error("dsh-chat-search: history paging unavailable");await x.loadThrough(p)}}}function Ue(e){let r=globalThis.document;if(r===void 0)return;let t=De({jumper:We(e,r)}),p=()=>t.open(),g=()=>"Search this conversation";e.effect?.(()=>$e(r),"dsh-chat-search: stylesheet"),e.effect?.(()=>pe(e.shortcuts,p,g),"dsh-chat-search: shortcut"),e.effect?.(()=>pe(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>"Next match","next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>pe(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>"Previous match","previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>qe(r),"dsh-chat-search: paint layers");let x=e.slots;x!==void 0&&x.inject(Ee,()=>x.register({name:Ee,id:Ge,order:Ke,inject:()=>({open:p})},Ne))}var ze={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return Ue(e),()=>{}}},jt=ze;

    return module.exports.default ?? module.exports;
  }
});
