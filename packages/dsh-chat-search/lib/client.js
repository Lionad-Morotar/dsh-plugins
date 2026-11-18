window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var be=Object.defineProperty;var nt=Object.getOwnPropertyDescriptor;var rt=Object.getOwnPropertyNames;var at=Object.prototype.hasOwnProperty;var ot=(e,r)=>{for(var t in r)be(e,t,{get:r[t],enumerable:!0})},it=(e,r,t,f)=>{if(r&&typeof r=="object"||typeof r=="function")for(let h of rt(r))!at.call(e,h)&&h!==t&&be(e,h,{get:()=>r[h],enumerable:!(f=nt(r,h))||f.enumerable});return e};var lt=e=>it(be({},"__esModule",{value:!0}),e);var qt={};ot(qt,{COMMAND_ID:()=>Ge,NEXT_COMMAND_ID:()=>Ke,PREV_COMMAND_ID:()=>je,TRIGGER_ID:()=>qe,TRIGGER_ORDER:()=>We,TRIGGER_SLOT:()=>Ee,apply:()=>Ye,clearPaintLayers:()=>ze,clientPlugin:()=>Xe,commandSpec:()=>Ue,default:()=>jt,jumperDeps:()=>Je,name:()=>$t,registerCommand:()=>he});module.exports=lt(qt);var ae="chat-search-all",ne="chat-search-active";var st="data-chat-search-overlay";var ve={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"},ct=["data-text-interaction-exclude","data-chat-search-panel"],ut=new Set(["SCRIPT","STYLE","NOSCRIPT"]),dt=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),ft=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function ye(){let e=globalThis,r=e.CSS?.highlights,t=e.Highlight;return r===void 0||typeof t!="function"?null:{registry:r,ctor:t}}function Me(e,r,t){for(let f=e.parentElement;f!==null;f=f.parentElement){let h=t.get(f);if(h===void 0){let x=f.getAttribute("hidden"),u=x==="until-found",b=f.ownerDocument.defaultView?.getComputedStyle(f);h=ut.has(f.tagName)||ct.some(S=>f.hasAttribute(S))||x!==null&&!u||f.hasAttribute("data-turn-process-hidden")&&!u||f.matches('.sr-only, .katex-mathml, [aria-hidden="true"]:not(.katex-html)')||b?.display==="none"||b?.visibility==="hidden"||b?.visibility==="collapse",t.set(f,h)}if(h)return!0;if(f===r)break}return!1}function ht(e,r){for(let t=e.parentElement;t!==null;t=t.parentElement){if(dt.has(t.tagName))return t;for(let f of ft)if(t.hasAttribute(f))return t;if(t===r)break}return r}function pt(e,r){let t=r.createTreeWalker(e,5),f=[],h=[],x=[],u=0,b=null,S=!1,D=null,q=new WeakMap,N=()=>{x.length!==0&&(f.push({text:h.join(""),segments:x,root:D??e}),h=[],x=[],u=0)};for(let G=t.nextNode();G!==null;G=t.nextNode()){if(G.nodeType===1){let P=G;P.tagName==="BR"&&!Me(P,e,q)&&(S=!0);continue}if(G.nodeType!==3)continue;let I=G;if(Me(I,e,q))continue;let m=I.nodeValue??"";if(m==="")continue;let R=ht(I,e);x.length>0&&(S||R!==b)&&N(),S=!1,D=R,x.push({node:I,start:u,end:u+m.length}),h.push(m),u+=m.length,b=R}return N(),f}function gt(e){let t=e.closest("[data-chat-turn]")?.getAttribute("data-chat-turn");if(t==null)return null;let f=Number.parseInt(t,10);return Number.isFinite(f)?f:null}function mt(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function bt(e,r){let t=e.codePointAt(r);return r+(t!==void 0&&t>65535?2:1)}function yt(e,r){let t=[];r.lastIndex=0;let f=-1;for(;;){let h=r.exec(e);if(h===null||h.index===f||(f=h.index,t.push([h.index,h.index+h[0].length]),h[0].length===0&&(r.lastIndex=bt(e,r.lastIndex)),r.lastIndex>e.length))break}return t}function vt(e,r){for(let t of e)if(t.end>r)return t}function xt(e,r){for(let t=e.length-1;t>=0;t-=1){let f=e[t];if(f!==void 0&&f.start<=r)return f}}function Ie(e,r){return e<0?0:e>r?r:e}function wt(e,r,t,f){let h=vt(r,t),x=xt(r,f);if(h===void 0||x===void 0)return;let u=e.createRange();return u.setStart(h.node,Ie(t-h.start,h.end-h.start)),u.setEnd(x.node,Ie(f-x.start,x.end-x.start)),u}function Et(e){let r=e.getClientRects;if(typeof r!="function")return;let t=r.call(e);return t.length>0?t[0]:void 0}function Oe(e){let r=e?.ownerDocument??globalThis.document;if(r===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=r,f=e??t.body,h=[],x=[],u=-1,b=null,S=null;function D(){t.removeEventListener("scroll",N,!0),t.defaultView?.removeEventListener("resize",N),S?.remove(),S=null}function q(){if(S!==null)return S;let m=t.createElement("div");return m.setAttribute(st,""),m.style.position="fixed",m.style.pointerEvents="none",m.style.zIndex="0",t.body.append(m),S=m,t.addEventListener("scroll",N,{capture:!0,passive:!0}),t.defaultView?.addEventListener("resize",N),m}function N(){let m=b??(u>=0?h[u]:void 0);if(m===void 0){D();return}let R=q(),P=Et(m);R.hidden=P===void 0,P!==void 0&&(R.style.left=`${P.left}px`,R.style.top=`${P.top}px`,R.style.width=`${P.width}px`,R.style.height=`${P.height}px`)}function G(){let m=ye();if(m===null){N();return}let R=b??(u>=0?h[u]:void 0);if(R===void 0){m.registry.delete(ne);return}m.registry.set(ne,new m.ctor(R))}function I(){let m=ye();m!==null&&m.registry.set(ae,new m.ctor(...h))}return{apply(m,R){let P=mt(m),W=[];for(let O of pt(f,t)){let F=gt(O.root),C=O.root.closest("[data-chat-node-key]")?.getAttribute("data-chat-node-key")??null;for(let[_,j]of yt(O.text,P)){let $=wt(t,O.segments,_,j);$!==void 0&&W.push({range:$,turn:F,nodeKey:C,text:O.text.slice(_,j)})}}return x=W,h=W.map(O=>O.range),b=null,u=R>=0&&R<h.length?R:-1,I(),G(),{total:h.length,ranges:h,spans:x}},setActive(m){b=null,u=m>=0&&m<h.length?m:-1,G()},setActiveRange(m){b=m,u=-1,G()},spans(){return x},clear(){let m=ye();m!==null&&(m.registry.delete(ae),m.registry.delete(ne)),D(),h=[],x=[],b=null,u=-1}}}var xe="data-chat-search-landed";var Tt="data-chat-turn";var St="[data-conversation-scroll]";function De(e,r){return e.bottom>r.top&&e.top<r.bottom?e.top-r.top<r.height/2:!1}function Rt(e){let r=e.scrollIntoView;return typeof r=="function"?r:null}function At(e){let r=e.ownerDocument.defaultView;return r!==null&&typeof r.matchMedia=="function"&&r.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}function Ht(e){let r=e.ownerDocument.defaultView;if(r===null)return;let t=e.getBoundingClientRect(),f=t.top+t.height/2,h=e.parentElement,x=0;for(;h!==null&&x<8;){let u=r.getComputedStyle(h);if([u.overflowY,u.overflow].some(S=>S==="auto"||S==="scroll")){let S=h.getBoundingClientRect(),D=S.top+S.height/2;h.scrollTop+=f-D}h=h.parentElement,x+=1}}async function Lt(e){let r=Rt(e);if(r===null){Ht(e);return}let t=r.call(e,{behavior:At(e),block:"center",inline:"nearest"});t!==void 0&&await t}var Ct="p,li,pre,td,th,blockquote,h1,h2,h3,h4,h5,h6";function kt(e){let r=e.startContainer.nodeType===1?e.startContainer:e.startContainer.parentElement;return r===null?null:r.closest(Ct)??r.closest(`[${Tt}]`)??(r.namespaceURI==="http://www.w3.org/1999/xhtml"?r:null)}function Pe(e={}){let r=e.maxRetries??2,t=e.nextFrame??(n=>{requestAnimationFrame(n)}),f=e.schedule??((n,o)=>setTimeout(n,o)),h=e.cancel??(n=>clearTimeout(n)),x=new Map,u=0,b=new Map;function S(n){typeof n.scrollTo=="function"&&n.scrollTo({top:n.scrollTop,behavior:"instant"})}function D(){u+=1;for(let n of b.keys())S(n);b.clear()}function q(n){let o=x.get(n);o!==void 0&&h(o),n.setAttribute(xe,"");let l=f(()=>{x.delete(n),n.removeAttribute(xe)},1200);x.set(n,l)}function N(){for(let[n,o]of x)h(o),n.removeAttribute(xe);x.clear()}function G(){return globalThis.document}function I(){return e.scrollport!==void 0?e.scrollport():G()?.querySelector(St)??null}function m(){let n=I();if(n!==null)return n.getBoundingClientRect();let o=G()?.defaultView?.innerHeight??0;return{top:0,bottom:o,height:o}}function R(){return new Promise(n=>{t(()=>n())})}async function P(n,o){for(let l=0;l<40&&o===u;l+=1)if(await R(),o===u&&De(n.getBoundingClientRect(),m()))return!0;return o===u&&De(n.getBoundingClientRect(),m())}async function W(n,o){let l=0;for(;o===u&&(await Lt(n),o===u);){if(await P(n,o))return{landed:!0,attempts:l};if(l>=r)break;l+=1}return{landed:!1,attempts:l}}async function O(n,o){let l=[],p=n.startContainer.parentElement;for(;p!==null;){if(p.hasAttribute("hidden")){if(p.getAttribute("hidden")!=="until-found")return!1;l.push(p)}p=p.parentElement}l.reverse();for(let i of l){if(o!==u||!i.isConnected)return!1;let c=i.ownerDocument.defaultView?.Event??Event;i.dispatchEvent(new c("beforematch"));for(let y=0;y<40&&i.hasAttribute("hidden")&&o===u;y+=1)await R();if(i.hasAttribute("hidden")||o!==u)return!1;await R()}return n.startContainer.isConnected}function F(n){if(typeof n.getClientRects!="function")return null;for(let o of Array.from(n.getClientRects()))if(o.height>0&&Number.isFinite(o.top))return o;return null}function C(n){let o=[],l=I(),p=n.startContainer.ownerDocument?.defaultView;if(p==null)return o;let i=n.startContainer.parentElement;for(;i!==null;){let c=p.getComputedStyle(i),y=[c.overflowX,c.overflow].some(E=>E==="auto"||E==="scroll")&&i.scrollWidth>i.clientWidth+1,w=[c.overflowY,c.overflow].some(E=>E==="auto"||E==="scroll")&&i.scrollHeight>i.clientHeight+1;if((y||w||i===l&&(i.scrollWidth>i.clientWidth+1||i.scrollHeight>i.clientHeight+1))&&o.push({port:i,x:y,y:w}),i===l)break;i=i.parentElement}return o}function _(n){let o=F(n),l=n.startContainer.ownerDocument?.defaultView;if(o===null||l===null||l===void 0)return null;let p=I(),i=n.startContainer.parentElement;for(;i!==null;){let c=l.getComputedStyle(i);if(["hidden","clip"].includes(c.overflowX)&&i.scrollWidth>i.clientWidth+1){let y=i.getBoundingClientRect();if(o.right>y.right+1||o.left<y.left-1)return i}if(i===p)break;i=i.parentElement}return null}function j(n){let o=I(),l=n.startContainer.parentElement;for(;l!==null;){if(l.matches('[role="button"][aria-expanded="false"][data-disclosure-row], [role="button"][aria-expanded="false"][data-expandable]'))return l;if(l===o)break;l=l.parentElement}return null}function $(n,o,l){let p=n.ownerDocument.createTreeWalker(n,4),i=0;for(let c=p.nextNode();c!==null;c=p.nextNode()){if(c===o)return i+l;i+=(c.nodeValue??"").length}return-1}function z(n,o,l){let p=n.ownerDocument.createTreeWalker(n,4),i=0,c=null;for(let y=p.nextNode();y!==null;y=p.nextNode()){let w=y.nodeValue??"";for(let E=w.indexOf(o);E>=0;E=w.indexOf(o,E+1)){let L=l<0?0:Math.abs(i+E-l),T=n.ownerDocument.createRange();T.setStart(y,E),T.setEnd(y,E+o.length);let B=_(T)!==null||y.parentElement?.closest("[hidden]")!==null,V={range:T,distance:L,clipped:B};if((c===null||V.clipped===!1&&c.clipped||V.clipped===c.clipped&&V.distance<c.distance)&&(c=V),l<0&&!B)return V.range}i+=w.length}return c?.clipped===!0?null:c?.range??null}function K(n){let o=n.getAttribute("data-chat-anchor-key");if(o!==null){for(let i of n.ownerDocument.querySelectorAll("[data-chat-anchor-key]"))if(i.getAttribute("data-chat-anchor-key")===o)return i}let l=n.getAttribute("data-chat-node-key"),p=n.getAttribute("data-chat-group-part");if(l===null)return null;for(let i of n.ownerDocument.querySelectorAll("[data-chat-node-key]"))if(i.getAttribute("data-chat-node-key")===l&&i.getAttribute("data-chat-group-part")===p)return i;return null}function oe(n){let o=n.startContainer.ownerDocument?.defaultView,l=I()??n.startContainer.parentElement;if(o==null||l===null)return!1;let p=l;return typeof p.getAnimations!="function"?!1:p.getAnimations({subtree:!0}).some(i=>i.playState==="running"&&i.effect?.getTiming().iterations!==1/0)}async function J(n,o){let l="",p=0;for(let i=0;i<40&&o===u;i+=1){if(!n.startContainer.isConnected)return!1;let c=F(n),y=C(n).map(({port:L})=>[L.scrollTop,L.scrollHeight,L.clientHeight,L.scrollWidth,L.clientWidth].join(":")),w=[c?.top,c?.left,c?.width,c?.height,...y].join("|");if(p=!oe(n)&&w===l?p+1:0,p>=2)return!0;l=w,await R()}return n.startContainer.isConnected}async function ie(n,o){if(_(n)===null)return{range:n,container:null};let l=j(n);if(l===null)return null;let p=l.closest("[data-chat-node-key]")??l.parentElement;if(p===null)return null;let i=n.toString();if(i==="")return null;let c=$(p,n.startContainer,n.startOffset);l.click();for(let y=0;y<40&&o===u;y+=1){await R();let w=K(p);if(w===null)continue;let E=w.querySelector('[role="button"][data-disclosure-row], [role="button"][data-expandable]');if(E?.getAttribute("aria-expanded")==="true"||E===null)break}if(o!==u)return null;for(let y=0;y<40&&o===u;y+=1){let w=K(p);if(w!==null){let E=z(w,i,c);if(E!==null&&E.startContainer.isConnected){if(!await J(E,o))continue;if(E.startContainer.isConnected)return{range:E,container:p}}}await R()}return null}function re(n){return n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2}async function M(n,o,l,p){let i=n.ownerDocument.defaultView,c=n.scrollTop,y=n.scrollLeft,w=o-c,E=l-y;if(Math.abs(w)<=1&&Math.abs(E)<=1)return;if(typeof i?.matchMedia=="function"&&i.matchMedia("(prefers-reduced-motion: reduce)").matches||i===null){n.scrollTop=o,n.scrollLeft=l;return}let T=i.performance.now(),B=200;for(;;){if(p!==u)return;let V=Math.min(1,(i.performance.now()-T)/B),ce=re(V);if(n.scrollTop=c+w*ce,n.scrollLeft=y+E*ce,V>=1)return;await R()}}async function Q(n,o,l){let p=0;for(let i=0;i<4&&l===u;i+=1){if(await R(),await R(),l!==u||!n.startContainer.isConnected)return!1;if(!U(n)&&(p>=2||(p+=1,!await X(n,o,l))))return!1}return l===u&&n.startContainer.isConnected&&U(n)}function U(n){let o=F(n);if(o===null)return!1;for(let{port:p,x:i,y:c}of C(n)){let y=p.getBoundingClientRect();if(c&&(o.bottom<=y.top||o.top>=y.bottom)||i&&(o.right<=y.left||o.left>=y.right))return!1}let l=_(n);if(l!==null){let p=l.getBoundingClientRect();if(o.right>p.right+1||o.left<p.left-1)return!1}return!0}async function X(n,o,l){for(let p=0;p<3&&l===u;p+=1){if(!await J(n,l))return!1;let i=C(n);for(let c of b.keys())i.some(y=>y.port===c)||(S(c),b.delete(c));for(let{port:c,x:y,y:w}of i){if(l!==u)return!1;let E=c.ownerDocument.defaultView?.KeyboardEvent??KeyboardEvent;c.dispatchEvent(new E("keydown",{key:"PageDown",bubbles:!1}));let L=F(n);if(L===null)return!1;let T=c.getBoundingClientRect(),B=w?Math.min(Math.max(0,c.scrollTop+L.top+L.height/2-T.top-c.clientHeight/2),c.scrollHeight-c.clientHeight):c.scrollTop,V=y?Math.min(Math.max(0,c.scrollLeft+L.left+L.width/2-T.left-c.clientWidth/2),c.scrollWidth-c.clientWidth):c.scrollLeft;Math.abs(B-c.scrollTop)>1||Math.abs(V-c.scrollLeft)>1?(b.set(c,l),await M(c,B,V,l),b.get(c)===l&&b.delete(c)):b.has(c)&&(S(c),b.delete(c))}if(l!==u)return!1;if(U(n))return!0}return!1}return{async jumpRange(n){let o=++u,l=await O(n,o);if(o!==u)return{status:"cancelled",attempts:0};if(!l)return{status:"unreachable",attempts:0};let p=await ie(n,o);if(o!==u)return{status:"cancelled",attempts:0};if(p===null)return{status:"unreachable",attempts:0};let i=p.range,c=p.container;if(!i.startContainer.isConnected)return{status:"unreachable",attempts:0};let y=kt(i);if(y===null||!y.isConnected)return{status:"unreachable",attempts:0};let w=F(i)!==null,E=w?{landed:await X(i,y,o),attempts:0}:await W(y,o);if(o!==u)return{status:"cancelled",attempts:E.attempts};let L=E.landed&&w?await Q(i,y,o):E.landed;if(o!==u)return{status:"cancelled",attempts:E.attempts};let T=i;if(c!==null){let B=K(c),V=n.toString();if(B!==null&&V!==""){let ee=z(B,V,$(B,i.startContainer,i.startOffset));ee!==null&&ee.startContainer.isConnected&&(T=ee)}B?.querySelector('[role="button"][data-disclosure-row], [role="button"][data-expandable]')?.getAttribute("aria-expanded")!=="true"&&(L=!1),L&&!U(T)&&(L=await X(T,y,o))}return L&&w&&(await R(),await R(),L=T.startContainer.isConnected&&U(T)),L&&q(y),{status:L?"landed":c===null?"failed":"unreachable",attempts:E.attempts,...T===n?{}:{range:T}}},async page(n,o){D();let l=u;if(e.loadThrough===void 0)return"unreachable";try{await e.loadThrough(n)}catch{return l===u?"unreachable":"cancelled"}for(let p=0;p<40&&l===u;p+=1)if(await R(),o?.()??p>=1)return"ready";return l===u?"unreachable":"cancelled"},cancel(){D()},dispose(){D(),N()}}}function _e(e){return`(?<![\\p{L}\\p{N}\\p{M}_])(?:${e})(?![\\p{L}\\p{N}\\p{M}_])`}var Mt="/chat-search/api/search",It=150;function we(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function Ot(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}async function Dt(e){let r;try{r=await e.text()}catch{return{kind:"unavailable"}}let t;try{t=r.trim()===""?void 0:JSON.parse(r)}catch{return{kind:"unavailable"}}let f=typeof t=="object"&&t!==null?t:null;if(!e.ok){let h=f?.error;if(typeof h=="string"){let x=f?.message;return{kind:"rejected",message:typeof x=="string"?x:h}}return{kind:"unavailable"}}return f===null||typeof f.total!="number"?{kind:"unavailable"}:{kind:"answer",answer:f}}function Pt(e){return`Invalid pattern: ${e.includes(": ")?e.slice(e.lastIndexOf(": ")+2):e}`}function $e(e={}){let r=globalThis.document;if(r===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=r,f=e.schedule??((a,s)=>setTimeout(a,s)),h=e.cancel??(a=>clearTimeout(a)),x=e.fetch??((a,s)=>fetch(a,s)),u=null,b=null,S=null,D=null,q=null,N=null,G=null,I=null,m="literal",R=!1,P=!1,W=null,O=null,F=0,C=[],_=0,j=0,$=0,z=null,K=!0,oe="",J=!1,ie=null,re=null,M=null,Q=null,U="",X="",n=null,o=!1,l=null,p=!1,i=!1;function c(){return e.transcript!==void 0?e.transcript():Ot(t)}function y(){let s=globalThis.CSS?.highlights;s!==void 0&&(s.delete(ae),s.delete(ne))}function w(){let a=c();return(N===null||G!==a)&&(N?.clear(),N=Oe(a??void 0),G=a),N}function E(){return I===null&&(I=Pe(e.jumper??{})),I}function L(){let a=b?.value??"";if(a.trim()==="")return{error:""};let s=m==="literal"?a.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&"):a,d=P&&m==="literal"?_e(s):s,v=R?"gu":"giu";try{return{pattern:new RegExp(d,v)}}catch(g){return{error:g instanceof Error?g.message:"invalid pattern"}}}function T(){let s=(b?.value.trim()??"")!=="",d=z;if(S!==null){let k=!s||i||p;if(S.hidden=k,S.removeAttribute("data-pending"),!k&&D!==null&&q!==null){let A=j===0&&!J&&K;S.toggleAttribute("data-chat-search-empty-count",A),D.hidden=A,D.textContent=A?"":String(j===0?0:_+1),A?q.textContent="No results":q.textContent=J?`/${j}\u2026`:`/${j}`,J&&S.setAttribute("data-pending","")}}let v=C.length>0||$>0;for(let k of[ie,re])k!==null&&(k.disabled=!s||!v,k.title=k.disabled?"No matches to step through":k===re?"Next match (Enter)":"Previous match (Shift+Enter)");if(M===null)return;let g=[];if(X!==""&&g.push(X),i&&g.push("Nothing to search here. Open a chat first."),!K&&s&&g.push("Loaded messages only"),d!==null){if(d.unitTruncated===!0&&g.push("Some long messages were only partly searched"),(d.stopReason==="char-budget"||d.stopReason==="time-budget")&&d.totalChars>0){let Y=Math.round(d.scannedChars/d.totalChars*100);g.push(`Partial results (${Y}% of conversation searched)`)}d.stopReason==="event-hit-cap"&&g.push("One message has more matches than listed"),d.total>$&&g.push(`${d.total-$} matches in older messages`);let A=d.hits?.length??0;d.total>A&&g.push(`${d.total-A} matches are past the listing limit`)}if(U!==""){M.hidden=!1,M.setAttribute("data-tone","error"),M.setAttribute("role","alert"),M.textContent=U,M.removeAttribute("title");return}M.setAttribute("data-tone","note"),M.setAttribute("role","status"),M.hidden=g.length===0,M.textContent=g[0]??"",g.length>1?M.title=g.join(`
`):M.removeAttribute("title")}function B(a){U=a,T()}async function V(a,s){let d=await E().jumpRange(a);return s!==F||d.status==="cancelled"?null:(d.status==="landed"?(U="",w().setActiveRange(d.range??a),T()):B(d.status==="unreachable"?"Can't reveal this match":"Couldn't scroll to this match"),d)}async function ce(){let a=F,s=L();if("error"in s){p=!0,b?.setAttribute("aria-invalid","true"),B(Pt(s.error)),w().clear(),C=[],j=0,$=0,z=null,T();return}if(U="",X="",p=!1,b?.removeAttribute("aria-invalid"),i=c()===null,i){N?.clear(),C=[],j=0,$=0,z=null,K=!0,T();return}let d=w().apply(s.pattern,0);C=[],_=0,n=null,o=!1,$=d.total,j=d.total,z=null,K=!0,T();let v=e.sessionId?.()??we(t);if(v===null){C=[],K=!1,T();return}O?.abort(),J=!0,T();let g=new AbortController;O=g;try{let k=await x(Mt,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:v,pattern:b?.value??"",mode:m,caseSensitive:R,wholeWord:P,maxHits:5e3}),signal:g.signal});if(g.signal.aborted)return;let A=await Dt(k);if(g.signal.aborted)return;if(A.kind==="unavailable"){C=[],K=!1,z=null,T();return}if(A.kind==="rejected"){B(A.message),C=[],K=!1,z=null,T();return}let Y=A.answer;if(Y.degraded===!0){C=[],K=!1,z=null,T();return}C=Y.hits??[],_=0,j=Y.total,z=Y,K=!0,T();let te=C[0];te===void 0||typeof te.text!="string"?w().setActiveRange(null):Ae(te,0,s.pattern,a)}catch(k){if(g.signal.aborted)return;B("Search request failed"),M!==null&&k instanceof Error&&(M.title=k.message)}finally{O===g&&(O=null),g.signal.aborted||(J=!1,T())}}function ee(){F+=1,I?.cancel(),O?.abort(),O=null,J=!1,W!==null&&h(W),W=f(()=>{W=null,ce()},It)}function Te(a,s){let d=s.filter(v=>v.nodeKey===a.nodeKey&&v.text===a.text);return{nodeKey:a.nodeKey,text:a.text,occurrence:Math.max(0,d.indexOf(a))}}function Se(a){return n===null?null:a.filter(d=>d.nodeKey===n.nodeKey&&d.text===n.text)[n.occurrence]??null}function Qe(a,s){return a.find(d=>d.range.startContainer===s.startContainer&&d.range.startOffset===s.startOffset&&d.range.endContainer===s.endContainer&&d.range.endOffset===s.endOffset)??null}function Re(a,s){if(typeof a.text!="string")return null;let d=A=>A.text===a.text&&(a.nodeKey===void 0?a.turn!==null&&A.nodeKey===void 0&&A.turn===a.turn:A.nodeKey===a.nodeKey),v=w().spans().filter(A=>A.text===a.text&&(a.nodeKey===void 0?a.turn!==null&&A.turn===a.turn:A.nodeKey===a.nodeKey)),g=C.filter(d);if(v.length===0||v.length!==g.length||a.nodeKey===void 0&&v.length!==1)return null;let k=C.slice(0,s).filter(d).length;return v[k]??null}async function Ae(a,s,d,v){let g=Re(a,s);if(w().setActiveRange(g?.range??null),X=g===null?"Looking for this match in loaded messages":"",T(),g===null){let Y=await E().page(a.seq,()=>{let te=c();return te===null||typeof a.text!="string"?!1:a.nodeKey===void 0?te.textContent?.includes(a.text)===!0:[...te.querySelectorAll("[data-chat-node-key]")].some(Z=>Z.getAttribute("data-chat-node-key")===a.nodeKey&&Z.textContent?.includes(a.text)===!0)});if(v!==F||Y==="cancelled")return;Y==="ready"&&($=w().apply(d,-1).total,g=Re(a,s))}if(v!==F)return;if(g===null){X="Can't locate this match in the rendered conversation",U="",T();return}X="",w().setActiveRange(g.range),T();let k=await V(g.range,v);if(k?.range===void 0||v!==F)return;$=w().apply(d,-1).total,k.range.startContainer.isConnected&&w().setActiveRange(k.range)}async function de(a){let s=L();if("error"in s)return;let d=++F;if(J&&(O?.abort(),O=null,J=!1,K=!1),C.length===0){let A=w().spans();if(A.length===0){if($===0)return;_=(_+a+$)%$,T();return}let Y=Se(A);_=((Y===null?a>0?-1:0:A.indexOf(Y))+a+A.length)%A.length;let Z=A[_]??null;if(Z!==null&&(n=Te(Z,A)),X=Z===null?"This match is inside a collapsed step":"",w().setActiveRange(Z?.range??null),T(),Z!==null){let ke=await V(Z.range,d);if(ke?.status!=="landed"||d!==F)return;let me=ke.range??Z.range,le=w().apply(s.pattern,-1);$=le.total,K||(j=le.total);let ue=Qe(le.spans,me)??Se(le.spans);ue!==null&&ue.range.startContainer.isConnected?(n=Te(ue,le.spans),_=le.spans.indexOf(ue),w().setActiveRange(ue.range)):(n=null,w().setActiveRange(me.startContainer.isConnected?me:null)),T()}return}_=((o?_:a>0?-1:0)+a+C.length)%C.length;let g=_,k=C[g];k!==void 0&&(await Ae(k,g,s.pattern,d),o=!0)}function Ze(){let a=t.createElement("div");u=a,a.setAttribute("data-chat-search-panel",""),a.setAttribute("role","search"),a.setAttribute("aria-label","Find in conversation"),a.setAttribute("data-page-keys","bare"),a.addEventListener("keydown",g=>{g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),fe())});let s=t.createElement("div");s.setAttribute("data-chat-search-row","");let d=t.createElement("div");d.setAttribute("data-chat-search-field",""),b=t.createElement("input"),b.type="search",b.setAttribute("data-chat-search-input",""),b.setAttribute("data-page-keys","bare"),b.setAttribute("aria-label","Search this conversation"),b.setAttribute("placeholder","Search this conversation"),b.addEventListener("input",()=>{oe=b?.value??"",ee()}),b.addEventListener("keydown",g=>{g.key==="Enter"&&(g.preventDefault(),de(g.shiftKey?-1:1))}),d.append(b,pe(".*","Use regular expression",()=>m==="regex",()=>{m=m==="regex"?"literal":"regex",ee()}),pe("Aa","Match case",()=>R,()=>{R=!R,ee()}),pe("ab","Match whole word",()=>P,()=>{P=!P,ee()})),Q!==null&&m==="regex"&&(Q.disabled=!0,Q.title="Whole word applies to plain-text search only"),S=t.createElement("span"),S.setAttribute("data-chat-search-count",""),S.setAttribute("aria-live","polite"),S.setAttribute("aria-atomic","true"),D=t.createElement("span"),D.setAttribute("data-chat-search-current",""),q=t.createElement("span"),q.setAttribute("data-chat-search-total",""),S.append(D,q),S.hidden=!0,ie=He("Previous match (Shift+Enter)","M 10 3 L 5 8 L 10 13",()=>{de(-1)}),re=He("Next match (Enter)","M 6 3 L 11 8 L 6 13",()=>{de(1)}),ie.setAttribute("data-chat-search-nav","previous"),re.setAttribute("data-chat-search-nav","next");let v=t.createElement("button");return v.type="button",v.setAttribute("data-chat-search-close",""),v.setAttribute("aria-label","Close search"),v.title="Close (Esc)",v.append(Le("M 4 4 L 12 12 M 12 4 L 4 12")),v.addEventListener("click",()=>fe()),s.append(d,S,ie,re,v),M=t.createElement("div"),M.setAttribute("data-chat-search-status",""),M.setAttribute("data-tone","note"),M.hidden=!0,a.append(s,M),a}function pe(a,s,d,v){let g=t.createElement("button");return g.type="button",g.setAttribute("data-chat-search-toggle",""),g.textContent=a,g.setAttribute("aria-label",s),g.title=s,g.setAttribute("aria-pressed",String(d())),g.addEventListener("click",()=>{v(),g.setAttribute("aria-pressed",String(d())),Q?.toggleAttribute("disabled",m==="regex"),Q!==null&&(Q.title=m==="regex"?"Whole word applies to plain-text search only":"Match whole word")}),a==="ab"&&(Q=g),g}function He(a,s,d){let v=t.createElement("button");return v.type="button",v.setAttribute("aria-label",a),v.title=a,v.append(Le(s)),v.addEventListener("click",d),v}function Le(a){let s=t.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("aria-hidden","true"),s.setAttribute("viewBox","0 0 16 16"),s.setAttribute("width","16"),s.setAttribute("height","16"),s.setAttribute("fill","none"),s.setAttribute("stroke","currentColor"),s.setAttribute("stroke-width","1.6"),s.setAttribute("stroke-linecap","round");let d=t.createElementNS("http://www.w3.org/2000/svg","path");return d.setAttribute("d",a),s.append(d),s}function ge(){if(u===null)return;let a=t.querySelector("[data-conversation-header-corner]")??t.querySelector("[data-conversation-header]"),s=16;if(a===null){u.style.top=`${s}px`,u.style.right=`${s}px`;return}let d=a.getBoundingClientRect();u.style.top=`${Math.round(d.bottom+s/2)}px`,u.style.right=`${Math.max(s,Math.round(t.defaultView?.innerWidth??0)-d.right)}px`}function et(){if(u!==null){b?.focus(),b?.select();return}let a=t.activeElement;l=a!==null&&typeof a.focus=="function"?a:null;let s=Ze();if((e.host?.()??t.body).append(s),ge(),t.defaultView?.addEventListener("resize",ge),b!==null){let v=oe===""?tt():"";v!==""&&(oe=v),b.value=oe,b.focus(),b.select(),oe.trim()!==""&&ee()}Ce(!0)}function tt(){let a=c(),s=t.defaultView?.getSelection?.();if(a===null||s===null||s===void 0||s.rangeCount===0)return"";let d=s.getRangeAt(0);return a.contains(d.commonAncestorContainer)?(s.toString().split(`
`)[0]?.trim()??"").slice(0,120):""}function Ce(a){t.querySelector("[data-chat-search-trigger]")?.setAttribute("aria-expanded",String(a))}function fe(){F+=1,I?.dispose(),I=null,W!==null&&(h(W),W=null),O?.abort(),O=null,t.defaultView?.removeEventListener("resize",ge),N?.clear(),y(),u?.remove(),u=null,b=null,S=null,D=null,q=null,M=null,ie=null,re=null,Q=null,U="",p=!1,J=!1,C=[],_=0,j=0,$=0,z=null,K=!0,i=!1,Ce(!1);let a=l;if(l=null,a!==null&&a.isConnected){a.focus();return}t.querySelector("[data-chat-search-trigger]")?.focus()}return{open:et,close:fe,isOpen:()=>u!==null,step(a){de(a)},dispose(){fe(),I?.dispose(),N=null,I=null}}}var Ne="dsh-chat-search",Fe="data-plugin-css",H="data-chat-search-panel",_t=`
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

[${H}] {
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

[${H}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* The input and its three toggles share one bordered box, so the row reads as a
   single field with controls inside it rather than four unrelated widgets. */
[${H}] [data-chat-search-field] {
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

[${H}] [data-chat-search-field]:focus-within {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  outline: 2px solid color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 22%, transparent);
  outline-offset: -1px;
}

[${H}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 2px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

[${H}] [data-chat-search-input]:focus {
  outline: none;
}

[${H}] [data-chat-search-input][aria-invalid="true"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${H}] [data-chat-search-toggle] {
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

[${H}] [data-chat-search-toggle]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.04));
}

[${H}] [data-chat-search-toggle][aria-pressed="true"] {
  border-color: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 45%, transparent);
  background: color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #3b82f6);
}

[${H}] [data-chat-search-toggle]:disabled {
  opacity: 0.4;
  cursor: default;
}

[${H}] [data-chat-search-count] {
  flex: none;
  min-width: 5ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Position first, total second: the reader is tracking a location, and the
   denominator is stable context. */
[${H}] [data-chat-search-current] {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}

[${H}] [data-chat-search-total] {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${H}] [data-chat-search-count][data-pending] {
  opacity: 0.55;
}

[${H}] [data-chat-search-count][data-chat-search-empty-count] {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, inherit);
}

[${H}] [data-chat-search-nav],
[${H}] [data-chat-search-close] {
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

[${H}] [data-chat-search-nav]:hover,
[${H}] [data-chat-search-close]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${H}] [data-chat-search-nav]:focus-visible,
[${H}] [data-chat-search-close]:focus-visible,
[${H}] [data-chat-search-toggle]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${H}] [data-chat-search-nav]:disabled {
  opacity: 0.35;
  cursor: default;
}

[${H}] [data-chat-search-nav] > svg,
[${H}] [data-chat-search-close] > svg {
  display: block;
}

[${H}] [data-chat-search-status] {
  padding: 0 2px;
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

[${H}] [data-chat-search-status][data-tone="error"] {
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

::highlight(${ae}) {
  background-color: var(${ve.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

/* The current match is the one the reader is looking for, so it gets an opaque
   fill and an explicit text colour. A translucent amber over light body text
   made the active hit the hardest thing in the panel to read in a dark theme,
   and a 32%-vs-72% difference is too small to rank hits at this type size. */
::highlight(${ne}) {
  background-color: var(${ve.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
}
`;function Be(e){let r=`style[${Fe}="${Ne}"]`;if(e.querySelector(r)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(Fe,Ne),t.textContent=_t,e.head.append(t),()=>t.remove()}var se=require("react/jsx-runtime");function Ve({open:e}){let r=/Mac|iPhone|iPad/u.test(navigator.userAgent)?"\u2318F":"Ctrl+F";return(0,se.jsx)("button",{type:"button","data-chat-search-trigger":"","aria-label":"Search this conversation","aria-expanded":"false",title:`Search this conversation (${r})`,onClick:e,children:(0,se.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[(0,se.jsx)("circle",{cx:"7",cy:"7",r:"4.25"}),(0,se.jsx)("path",{d:"M10.2 10.2 13.5 13.5"})]})})}var $t="dsh-chat-search",Ge="chat-search.open",Ke="chat-search.next",je="chat-search.prev",Ee="conversation.session.header.utilities",qe="chat-search",We=80,Nt=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],Ft=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),Bt=Object.freeze({open:Ge,next:Ke,previous:je});function Vt(e){return Object.freeze(Object.fromEntries(Nt.map(r=>[r,Ft[e]])))}var Gt=Object.freeze(["search conversation","find in chat","regex search"]);function Ue(e,r,t="open"){return{id:Bt[t],label:r,aliases:Gt,defaults:Vt(t),regions:["page"],modals:[],resolve:f=>f.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function he(e,r,t,f="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ue(r,t,f))}catch{return()=>{}}}var Kt="data-chat-search-overlay";function ze(e){let t=globalThis.CSS?.highlights;t!==void 0&&(t.delete(ae),t.delete(ne));for(let f of e.querySelectorAll(`[${Kt}]`))f.remove()}function Je(e,r){let t;try{t=e.get?.("sessions")??e.sessions}catch{t=e.sessions}return t===void 0||typeof t.binding!="function"?{}:{loadThrough:async f=>{let h=we(r);if(h===null)throw new Error("dsh-chat-search: no session to page");let x=t.binding?.(h)?.session;if(x?.loadThrough===void 0)throw new Error("dsh-chat-search: history paging unavailable");await x.loadThrough(f)}}}function Ye(e){let r=globalThis.document;if(r===void 0)return;let t=$e({jumper:Je(e,r)}),f=()=>t.open(),h=()=>"Search this conversation";e.effect?.(()=>Be(r),"dsh-chat-search: stylesheet"),e.effect?.(()=>he(e.shortcuts,f,h),"dsh-chat-search: shortcut"),e.effect?.(()=>he(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>"Next match","next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>he(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>"Previous match","previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>ze(r),"dsh-chat-search: paint layers");let x=e.slots;x!==void 0&&x.inject(Ee,()=>x.register({name:Ee,id:qe,order:We,inject:()=>({open:f})},Ve))}var Xe={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return Ye(e),()=>{}}},jt=Xe;

    return module.exports.default ?? module.exports;
  }
});
