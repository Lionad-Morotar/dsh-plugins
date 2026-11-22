window.__ModuleLoader__.load({
  id: "dsh-chat-search",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var ye=Object.defineProperty;var kt=Object.getOwnPropertyDescriptor;var Ot=Object.getOwnPropertyNames;var Dt=Object.prototype.hasOwnProperty;var Pt=(e,n)=>{for(var t in n)ye(e,t,{get:n[t],enumerable:!0})},It=(e,n,t,o)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Ot(n))!Dt.call(e,r)&&r!==t&&ye(e,r,{get:()=>n[r],enumerable:!(o=kt(n,r))||o.enumerable});return e};var $t=e=>It(ye({},"__esModule",{value:!0}),e);var xn={};Pt(xn,{COMMAND_ID:()=>Ce,NEXT_COMMAND_ID:()=>Me,PREV_COMMAND_ID:()=>ke,TRIGGER_ID:()=>Tt,TRIGGER_ORDER:()=>Et,TRIGGER_SLOT:()=>De,apply:()=>Lt,clearPaintLayers:()=>St,clientPlugin:()=>At,commandSpec:()=>Oe,default:()=>vn,jumperDeps:()=>Rt,name:()=>bn,registerCommand:()=>ie});module.exports=$t(xn);function Nt(e){return`(?<![\\p{L}\\p{N}_\\p{M}])(?:${e})(?![\\p{L}\\p{N}_\\p{M}])`}function _t(e){return e.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&")}function _e(e,n){let t=e.codePointAt(n);return n+(t!==void 0&&t>65535?2:1)}function Be(e,n,t,o){let r=n==="literal"?_t(e):e,s=o&&n==="literal"?Nt(r):r,l=t?"gu":"giu";try{return{regex:new RegExp(s,l)}}catch(a){return{error:"invalid-pattern",message:a instanceof Error?a.message:"pattern could not be compiled"}}}var Bt=["data-text-interaction-exclude","data-chat-search-panel"],Ft=new Set(["SCRIPT","STYLE","NOSCRIPT"]),Wt=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DD","DETAILS","DIALOG","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SUMMARY","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),Vt=["data-chat-anchor-key","data-chat-node-key","data-chat-turn"];function Fe(e,n,t){for(let o=e.parentElement;o!==null;o=o.parentElement){let r=t.get(o);if(r===void 0){let s=o.getAttribute("hidden"),l=s==="until-found",a=o.ownerDocument.defaultView?.getComputedStyle(o);r=Ft.has(o.tagName)||Bt.some(u=>o.hasAttribute(u))||s!==null&&!l||o.hasAttribute("data-turn-process-hidden")&&!l||o.matches('.sr-only, .katex-mathml, [aria-hidden="true"]:not(.katex-html)')||a?.display==="none"||a?.visibility==="hidden"||a?.visibility==="collapse",t.set(o,r)}if(r)return!0;if(o===n)break}return!1}function Kt(e,n){for(let t=e.parentElement;t!==null;t=t.parentElement){if(Wt.has(t.tagName))return t;for(let o of Vt)if(t.hasAttribute(o))return t;if(t===n)break}return n}function Ve(e,n){let t=n.createTreeWalker(e,5),o=[],r=[],s=[],l=0,a=null,u=!1,m=null,w=new WeakMap,M=()=>{s.length!==0&&(o.push({text:r.join(""),segments:s,root:m??e}),r=[],s=[],l=0)};for(let T=t.nextNode();T!==null;T=t.nextNode()){if(T.nodeType===1){let A=T;A.tagName==="BR"&&!Fe(A,e,w)&&(u=!0);continue}if(T.nodeType!==3)continue;let E=T;if(Fe(E,e,w))continue;let p=E.nodeValue??"";if(p==="")continue;let x=Kt(E,e);s.length>0&&(u||x!==a)&&M(),u=!1,m=x,s.push({node:E,start:l,end:l+p.length}),r.push(p),l+=p.length,a=x}return M(),o}function Ke(e){let t=e.closest("[data-chat-turn]")?.getAttribute("data-chat-turn");if(t==null)return null;let o=Number.parseInt(t,10);return Number.isFinite(o)?o:null}function qe(e){return e.flags.includes("g")?e:new RegExp(e.source,`${e.flags}g`)}function je(e,n){let t=[];n.lastIndex=0;let o=-1;for(;;){let r=n.exec(e);if(r===null||r.index===o||(o=r.index,t.push([r.index,r.index+r[0].length]),r[0].length===0&&(n.lastIndex=_e(e,n.lastIndex)),n.lastIndex>e.length))break}return t}function qt(e,n){for(let t of e)if(t.end>n)return t}function jt(e,n){for(let t=e.length-1;t>=0;t-=1){let o=e[t];if(o!==void 0&&o.start<=n)return o}}function We(e,n){return e<0?0:e>n?n:e}function Ge(e,n,t,o){let r=qt(n,t),s=jt(n,o);if(r===void 0||s===void 0)return;let l=e.createRange();return l.setStart(r.node,We(t-r.start,r.end-r.start)),l.setEnd(s.node,We(o-s.start,s.end-s.start)),l}function Ue(e){let n=e.getClientRects;if(typeof n!="function")return;let t=n.call(e);return t.length>0?t[0]:void 0}var de="chat-search-all",ae="chat-search-active",Ye="data-chat-search-overlay",Gt="0",be={all:"--dsh-chat-search-all",active:"--dsh-chat-search-active"};function ze(){let e=globalThis,n=e.CSS?.highlights,t=e.Highlight;return n===void 0||typeof t!="function"?null:{registry:n,ctor:t}}function le(e){let t=globalThis.CSS?.highlights;if(t!==void 0&&(t.delete(de),t.delete(ae)),e!==void 0)for(let o of e.querySelectorAll(`[${Ye}]`))o.remove()}function Je(e){let n=e?.ownerDocument??globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to highlight in");let t=n,o=e??t.body,r=[],s=[],l=-1,a=null,u=null;function m(){t.removeEventListener("scroll",M,!0),t.defaultView?.removeEventListener("resize",M),u?.remove(),u=null}function w(){if(u!==null)return u;let p=t.createElement("div");return p.setAttribute(Ye,""),p.style.position="fixed",p.style.pointerEvents="none",p.style.zIndex=Gt,t.body.append(p),u=p,t.addEventListener("scroll",M,{capture:!0,passive:!0}),t.defaultView?.addEventListener("resize",M),p}function M(){let p=a??(l>=0?r[l]:void 0);if(p===void 0){m();return}let x=w(),A=Ue(p);x.hidden=A===void 0,A!==void 0&&(x.style.left=`${A.left}px`,x.style.top=`${A.top}px`,x.style.width=`${A.width}px`,x.style.height=`${A.height}px`)}function T(){let p=ze();if(p===null){M();return}let x=a??(l>=0?r[l]:void 0);if(x===void 0){p.registry.delete(ae);return}p.registry.set(ae,new p.ctor(x))}function E(){let p=ze();p!==null&&p.registry.set(de,new p.ctor(...r))}return{apply(p,x){let A=qe(p),_=[];for(let H of Ve(o,t)){let k=Ke(H.root),N=H.root.closest("[data-chat-node-key]")?.getAttribute("data-chat-node-key")??null;for(let[K,B]of je(H.text,A)){let W=Ge(t,H.segments,K,B);W!==void 0&&_.push({range:W,turn:k,nodeKey:N,text:H.text.slice(K,B)})}}return s=_,r=_.map(H=>H.range),a=null,l=x>=0&&x<r.length?x:-1,E(),T(),{total:r.length,ranges:r,spans:s}},setActive(p){a=null,l=p>=0&&p<r.length?p:-1,T()},setActiveRange(p){a=p,l=-1,T()},spans(){return s},clear(){le(),m(),r=[],s=[],a=null,l=-1}}}var Ut={searchLandmark:"Find in conversation",searchPlaceholder:"Search this conversation",searchLabel:"Search this conversation",clearInput:"Clear search",regexToggle:"Use regular expression",caseToggle:"Match case",wholeWordToggle:"Match whole word",wholeWordDisabled:"Whole word applies to plain-text search only",prevMatch:"Previous match (Shift+Enter)",nextMatch:"Next match (Enter)",noMatchesToStep:"No matches to step through",closeLabel:"Close search",closeTitle:"Close (Esc)",noResults:"No results",noTranscript:"Nothing to search here. Open a chat first.",loadedOnly:"Loaded messages only",unitTruncated:"Some long messages were only partly searched",partialResults:e=>`Partial results (${e}% of conversation searched)`,eventHitCap:"One message has more matches than listed",olderMatches:e=>`${e} matches in older messages`,pastListingLimit:e=>`${e} matches are past the listing limit`,invalidPattern:e=>`Invalid pattern: ${e}`,requestFailed:"Search request failed",lookingForMatch:"Looking for this match in loaded messages",cannotLocateMatch:"Can't locate this match in the rendered conversation",collapsedMatch:"This match is inside a collapsed step",cannotRevealMatch:"Can't reveal this match",cannotScrollMatch:"Couldn't scroll to this match",commandOpen:"Search this conversation",commandNext:"Next match",commandPrev:"Previous match"},zt={searchLandmark:"\u5BF9\u8BDD\u5185\u67E5\u627E",searchPlaceholder:"\u641C\u7D22\u5F53\u524D\u5BF9\u8BDD",searchLabel:"\u641C\u7D22\u5F53\u524D\u5BF9\u8BDD",clearInput:"\u6E05\u7A7A\u641C\u7D22\u8BCD",regexToggle:"\u4F7F\u7528\u6B63\u5219\u8868\u8FBE\u5F0F",caseToggle:"\u533A\u5206\u5927\u5C0F\u5199",wholeWordToggle:"\u5168\u5B57\u5339\u914D",wholeWordDisabled:"\u5168\u5B57\u5339\u914D\u4EC5\u9002\u7528\u4E8E\u7EAF\u6587\u672C\u641C\u7D22",prevMatch:"\u4E0A\u4E00\u4E2A\u5339\u914D (Shift+Enter)",nextMatch:"\u4E0B\u4E00\u4E2A\u5339\u914D (Enter)",noMatchesToStep:"\u6682\u65E0\u53EF\u8DF3\u8F6C\u7684\u5339\u914D",closeLabel:"\u5173\u95ED\u641C\u7D22",closeTitle:"\u5173\u95ED (Esc)",noResults:"\u65E0\u7ED3\u679C",noTranscript:"\u5F53\u524D\u89C6\u56FE\u65E0\u53EF\u641C\u7D22\u5185\u5BB9\uFF0C\u8BF7\u5148\u6253\u5F00\u5BF9\u8BDD\u3002",loadedOnly:"\u4EC5\u641C\u7D22\u5DF2\u52A0\u8F7D\u6D88\u606F",unitTruncated:"\u90E8\u5206\u8D85\u957F\u6D88\u606F\u4EC5\u641C\u7D22\u4E86\u524D\u6BB5",partialResults:e=>`\u90E8\u5206\u7ED3\u679C\uFF08\u5DF2\u641C\u7D22 ${e}% \u5BF9\u8BDD\uFF09`,eventHitCap:"\u5355\u6761\u6D88\u606F\u5339\u914D\u8FC7\u591A\uFF0C\u4EC5\u5217\u51FA\u524D\u6BB5",olderMatches:e=>`\u53E6\u6709 ${e} \u5904\u5339\u914D\u5728\u66F4\u65E9\u7684\u5386\u53F2\u6D88\u606F\u4E2D`,pastListingLimit:e=>`\u53E6\u6709 ${e} \u5904\u5339\u914D\u8D85\u51FA\u5217\u8868\u4E0A\u9650`,invalidPattern:e=>`\u65E0\u6548\u6B63\u5219\uFF1A${e}`,requestFailed:"\u641C\u7D22\u8BF7\u6C42\u5931\u8D25",lookingForMatch:"\u6B63\u5728\u52A0\u8F7D\u5386\u53F2\u4EE5\u5B9A\u4F4D\u8BE5\u5339\u914D",cannotLocateMatch:"\u65E0\u6CD5\u5728\u5F53\u524D\u6E32\u67D3\u5185\u5BB9\u4E2D\u5B9A\u4F4D\u8BE5\u5339\u914D",collapsedMatch:"\u8BE5\u5339\u914D\u4F4D\u4E8E\u6298\u53E0\u6B65\u9AA4\u5185",cannotRevealMatch:"\u65E0\u6CD5\u5C55\u5F00\u6B64\u5339\u914D",cannotScrollMatch:"\u65E0\u6CD5\u6EDA\u52A8\u5230\u6B64\u5339\u914D",commandOpen:"\u641C\u7D22\u5F53\u524D\u5BF9\u8BDD",commandNext:"\u4E0B\u4E00\u4E2A\u5339\u914D",commandPrev:"\u4E0A\u4E00\u4E2A\u5339\u914D"};function Yt(e){let n=e?.documentElement?.getAttribute("lang")??"",t=typeof navigator<"u"?navigator.language??"":"";return(n||t).toLowerCase().startsWith("zh")?"zh":"en"}function j(e){return Yt(e)==="zh"?zt:Ut}var Jt="data-chat-turn",Xt="p,li,pre,td,th,blockquote,h1,h2,h3,h4,h5,h6";function ve(e,n){return e.bottom>n.top&&e.top<n.bottom?e.top-n.top<n.height/2:!1}function Xe(e){let n=e.startContainer.nodeType===1?e.startContainer:e.startContainer.parentElement;return n===null?null:n.closest(Xt)??n.closest(`[${Jt}]`)??(n.namespaceURI==="http://www.w3.org/1999/xhtml"?n:null)}function Z(e){if(typeof e.getClientRects!="function")return null;for(let n of Array.from(e.getClientRects()))if(n.height>0&&Number.isFinite(n.top))return n;return null}function se(e,n){let t=[],o=e.startContainer.ownerDocument?.defaultView;if(o==null)return t;let r=e.startContainer.parentElement;for(;r!==null;){let s=o.getComputedStyle(r),l=[s.overflowX,s.overflow].some(u=>u==="auto"||u==="scroll")&&r.scrollWidth>r.clientWidth+1,a=[s.overflowY,s.overflow].some(u=>u==="auto"||u==="scroll")&&r.scrollHeight>r.clientHeight+1;if((l||a||r===n&&(r.scrollWidth>r.clientWidth+1||r.scrollHeight>r.clientHeight+1))&&t.push({port:r,x:l,y:a}),r===n)break;r=r.parentElement}return t}function he(e,n){let t=Z(e),o=e.startContainer.ownerDocument?.defaultView;if(t===null||o===null||o===void 0)return null;let r=e.startContainer.parentElement;for(;r!==null;){let s=o.getComputedStyle(r);if(["hidden","clip"].includes(s.overflowX)&&r.scrollWidth>r.clientWidth+1){let l=r.getBoundingClientRect();if(t.right>l.right+1||t.left<l.left-1)return r}if(r===n)break;r=r.parentElement}return null}function Qe(e,n){let t=e.startContainer.parentElement;for(;t!==null;){if(t.matches('[role="button"][aria-expanded="false"][data-disclosure-row], [role="button"][aria-expanded="false"][data-expandable]'))return t;if(t===n)break;t=t.parentElement}return null}function xe(e,n,t){let o=e.ownerDocument.createTreeWalker(e,4),r=0;for(let s=o.nextNode();s!==null;s=o.nextNode()){if(s===n)return r+t;r+=(s.nodeValue??"").length}return-1}function we(e,n,t,o){let r=e.ownerDocument.createTreeWalker(e,4),s=0,l=null;for(let a=r.nextNode();a!==null;a=r.nextNode()){let u=a.nodeValue??"";for(let m=u.indexOf(n);m>=0;m=u.indexOf(n,m+1)){let w=t<0?0:Math.abs(s+m-t),M=e.ownerDocument.createRange();M.setStart(a,m),M.setEnd(a,m+n.length);let T=he(M,o)!==null||a.parentElement?.closest("[hidden]")!==null,E={range:M,distance:w,clipped:T};if((l===null||!E.clipped&&l.clipped||E.clipped===l.clipped&&E.distance<l.distance)&&(l=E),t<0&&!T)return E.range}s+=u.length}return l?.clipped===!0?null:l?.range??null}function pe(e){let n=e.getAttribute("data-chat-anchor-key");if(n!==null){for(let r of e.ownerDocument.querySelectorAll("[data-chat-anchor-key]"))if(r.getAttribute("data-chat-anchor-key")===n)return r}let t=e.getAttribute("data-chat-node-key"),o=e.getAttribute("data-chat-group-part");if(t===null)return null;for(let r of e.ownerDocument.querySelectorAll("[data-chat-node-key]"))if(r.getAttribute("data-chat-node-key")===t&&r.getAttribute("data-chat-group-part")===o)return r;return null}function Ze(e,n){let t=e.startContainer.ownerDocument?.defaultView,o=n??e.startContainer.parentElement;if(t==null||o===null)return!1;let r=o;return typeof r.getAnimations!="function"?!1:r.getAnimations({subtree:!0}).some(s=>s.playState==="running"&&s.effect?.getTiming().iterations!==1/0)}function ee(e,n){let t=Z(e);if(t===null)return!1;for(let{port:r,x:s,y:l}of se(e,n)){let a=r.getBoundingClientRect();if(l&&(t.bottom<=a.top||t.top>=a.bottom)||s&&(t.right<=a.left||t.left>=a.right))return!1}let o=he(e,n);if(o!==null){let r=o.getBoundingClientRect();if(t.right>r.right+1||t.left<r.left-1)return!1}return!0}function Qt(e){let n=e.scrollIntoView;return typeof n=="function"?n:null}function Zt(e){let n=e.ownerDocument.defaultView;return n!==null&&typeof n.matchMedia=="function"&&n.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}function en(e){let n=e.ownerDocument.defaultView;if(n===null)return;let t=e.getBoundingClientRect(),o=t.top+t.height/2,r=e.parentElement,s=0;for(;r!==null&&s<8;){let l=n.getComputedStyle(r);if([l.overflowY,l.overflow].some(u=>u==="auto"||u==="scroll")){let u=r.getBoundingClientRect(),m=u.top+u.height/2;r.scrollTop+=o-m}r=r.parentElement,s+=1}}async function et(e){let n=Qt(e);if(n===null){en(e);return}let t=n.call(e,{behavior:Zt(e),block:"center",inline:"nearest"});t!==void 0&&await t}function tn(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}async function tt(e,n,t,o,r){let s=e.ownerDocument.defaultView,l=e.scrollTop,a=e.scrollLeft,u=n-l,m=t-a;if(Math.abs(u)<=1&&Math.abs(m)<=1)return;let w=typeof s?.matchMedia=="function"&&s.matchMedia("(prefers-reduced-motion: reduce)").matches,M=Math.abs(u)>e.clientHeight*.5||Math.abs(m)>e.clientWidth*.5;if(w||M||s===null){e.scrollTop=n,e.scrollLeft=t;return}let T=s.performance.now();for(;;){if(!o())return;let E=Math.min(1,(s.performance.now()-T)/200),p=tn(E);if(e.scrollTop=l+u*p,e.scrollLeft=a+m*p,E>=1)return;await r()}}var nn=40,te=40,rn=24,on=2,an="[data-conversation-scroll]",Te="data-chat-search-landed",ln=1200;function nt(e={}){let n=e.maxRetries??on,t=e.nextFrame??(i=>{requestAnimationFrame(i)}),o=e.schedule??((i,c)=>setTimeout(i,c)),r=e.cancel??(i=>clearTimeout(i)),s=new Map,l=0,a=new Map;function u(i){typeof i.scrollTo=="function"&&i.scrollTo({top:i.scrollTop,behavior:"instant"})}function m(){l+=1;for(let i of a.keys())u(i);a.clear()}function w(i){let c=s.get(i);c!==void 0&&r(c),i.setAttribute(Te,"");let f=o(()=>{s.delete(i),i.removeAttribute(Te)},ln);s.set(i,f)}function M(){for(let[i,c]of s)r(c),i.removeAttribute(Te);s.clear()}function T(){return globalThis.document}function E(){return e.scrollport!==void 0?e.scrollport():T()?.querySelector(an)??null}function p(){let i=E();if(i!==null)return i.getBoundingClientRect();let c=T()?.defaultView?.innerHeight??0;return{top:0,bottom:c,height:c}}function x(){return new Promise(i=>t(()=>i()))}async function A(i,c){for(let f=0;f<te&&c===l;f+=1)if(await x(),c===l&&ve(i.getBoundingClientRect(),p()))return!0;return c===l&&ve(i.getBoundingClientRect(),p())}async function _(i,c){let f=0;for(;c===l&&(await et(i),c===l);){if(await A(i,c))return{landed:!0,attempts:f};if(f>=n)break;f+=1}return{landed:!1,attempts:f}}async function H(i,c){let f=[],v=i.startContainer.parentElement;for(;v!==null;){if(v.hasAttribute("hidden")){if(v.getAttribute("hidden")!=="until-found")return!1;f.push(v)}v=v.parentElement}f.reverse();for(let g of f){if(c!==l||!g.isConnected)return!1;let S=g.ownerDocument.defaultView?.Event??Event;g.dispatchEvent(new S("beforematch"));for(let h=0;h<te&&g.hasAttribute("hidden")&&c===l;h+=1)await x();if(g.hasAttribute("hidden")||c!==l)return!1;await x()}return i.startContainer.isConnected}async function k(i){let c=E();if(c===null)return!0;let f="",v=0;for(let g=0;g<te*3&&i===l;g+=1){let S=[c.scrollTop,c.scrollHeight,c.clientHeight].join(":");if(v=S===f?v+1:0,v>=4)return!0;f=S,await x()}return i===l}async function N(i,c){let f=E(),v="",g=0;for(let S=0;S<te*3&&c===l;S+=1){if(!i.startContainer.isConnected)return!1;let h=Z(i),P=se(i,f).map(({port:I})=>[I.scrollTop,I.scrollHeight,I.clientHeight,I.scrollWidth,I.clientWidth].join(":")),O=[h?.top,h?.left,h?.width,h?.height,...P].join("|");if(g=!Ze(i,f)&&O===v?g+1:0,g>=6)return!0;v=O,await x()}return i.startContainer.isConnected}async function K(i,c){let f=E();if(he(i,f)===null)return{range:i,container:null};let v=Qe(i,f);if(v===null)return null;let g=v.closest("[data-chat-node-key]")??v.parentElement;if(g===null)return null;let S=i.toString();if(S==="")return null;let h=xe(g,i.startContainer,i.startOffset);v.click();for(let P=0;P<te&&c===l;P+=1){await x();let O=pe(g);if(O===null)continue;let C=O.querySelector('[role="button"][data-disclosure-row], [role="button"][data-expandable]');if(C?.getAttribute("aria-expanded")==="true"||C===null)break}if(c!==l)return null;for(let P=0;P<te&&c===l;P+=1){let O=pe(g);if(O!==null){let C=we(O,S,h,f);if(C!==null&&C.startContainer.isConnected){if(!await N(C,c))continue;if(C.startContainer.isConnected)return{range:C,container:g}}}await x()}return null}async function B(i,c){let f=E();for(let v=0;v<3&&c===l;v+=1){if(!await k(c)||!await N(i,c))return!1;let g=se(i,f);for(let h of a.keys())g.some(P=>P.port===h)||(u(h),a.delete(h));let S=null;for(let{port:h,x:P,y:O}of g){if(c!==l)return!1;let C=h.ownerDocument.defaultView?.KeyboardEvent??KeyboardEvent;h.dispatchEvent(new C("keydown",{key:"PageDown",bubbles:!1}));let I=S===null?Z(i):S.getBoundingClientRect();if(I===null)return!1;let L=h.getBoundingClientRect(),z=h.scrollTop+I.top-L.top,X=h.scrollHeight-h.clientHeight,D=O?Math.min(Math.max(Math.min(rn,X),z-h.clientHeight/2+I.height/2),X):h.scrollTop,G=P?Math.min(Math.max(0,h.scrollLeft+I.left+I.width/2-L.left-h.clientWidth/2),h.scrollWidth-h.clientWidth):h.scrollLeft;S=h,Math.abs(D-h.scrollTop)>1||Math.abs(G-h.scrollLeft)>1?(a.set(h,c),await tt(h,D,G,()=>c===l,x),a.get(h)===c&&a.delete(h)):a.has(h)&&(u(h),a.delete(h))}if(c!==l)return!1;if(ee(i,f))return!0}return!1}async function W(i,c){let f=E(),v=0,g="",S=0,h=0;for(let P=0;P<60&&c===l;P+=1){if(await x(),c!==l||!i.startContainer.isConnected)return!1;let O=Z(i),C=se(i,f).map(({port:L})=>[L.scrollTop,L.scrollHeight,L.clientHeight].join(":")),I=[O?.top,O?.height,...C].join("|");if(S=I===g?S+1:0,g=I,ee(i,f)){if(h+=1,h>=12&&S>=4)return!0;continue}if(h=0,!(S<6)){if(!await k(c)||v>=2||(v+=1,!await B(i,c)))return!1;S=0}}return c===l&&i.startContainer.isConnected&&ee(i,f)}return{async jumpRange(i){let c=++l,f=await H(i,c);if(c!==l)return{status:"cancelled",attempts:0};if(!f)return{status:"unreachable",attempts:0};let v=await K(i,c);if(c!==l)return{status:"cancelled",attempts:0};if(v===null)return{status:"unreachable",attempts:0};let g=v.range,S=v.container;if(!g.startContainer.isConnected)return{status:"unreachable",attempts:0};let h=Xe(g);if(h===null||!h.isConnected)return{status:"unreachable",attempts:0};let P=Z(g)!==null,O=P?{landed:await B(g,c),attempts:0}:await _(h,c);if(c!==l)return{status:"cancelled",attempts:O.attempts};let C=O.landed&&P?await W(g,c):O.landed;if(c!==l)return{status:"cancelled",attempts:O.attempts};let I=E(),L=g;if(S!==null){let z=pe(S),X=i.toString();if(z!==null&&X!==""){let G=we(z,X,xe(z,g.startContainer,g.startOffset),I);G!==null&&G.startContainer.isConnected&&(L=G)}z?.querySelector('[role="button"][data-disclosure-row], [role="button"][data-expandable]')?.getAttribute("aria-expanded")!=="true"&&(C=!1),C&&!ee(L,I)&&(C=await B(L,c))}return C&&P&&(await x(),await x(),C=L.startContainer.isConnected&&ee(L,I)),C&&w(h),{status:C?"landed":S===null?"failed":"unreachable",attempts:O.attempts,...L===i?{}:{range:L}}},async page(i,c){m();let f=l;if(e.loadThrough===void 0)return"unreachable";try{await e.loadThrough(i)}catch{return f===l?"unreachable":"cancelled"}for(let v=0;v<nn&&f===l;v+=1)if(await x(),c?.()??v>=1)return"ready";return f===l?"unreachable":"cancelled"},cancel(){m()},dispose(){m(),M()}}}function Ee(e,n,t=16){let o=e.createElementNS("http://www.w3.org/2000/svg","svg");o.setAttribute("aria-hidden","true"),o.setAttribute("viewBox","0 0 16 16"),o.setAttribute("width",String(t)),o.setAttribute("height",String(t)),o.setAttribute("fill","none"),o.setAttribute("stroke","currentColor"),o.setAttribute("stroke-width","1.6"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round");let r=e.createElementNS("http://www.w3.org/2000/svg","path");return r.setAttribute("d",n),o.append(r),o}function rt(e,n,t,o,r,s){let l=e.createElement("button");return l.type="button",l.setAttribute("data-chat-search-nav",o),l.setAttribute("data-testid",r),l.setAttribute("aria-label",n),l.title=n,l.append(Ee(e,t)),l.addEventListener("click",s),l}function ot(e,n,t){let o=e.createElement("div");o.setAttribute("data-chat-search-panel",""),o.setAttribute("data-testid","chat-search-panel"),o.setAttribute("role","search"),o.setAttribute("aria-label",n.searchLandmark),o.setAttribute("data-page-keys","bare"),o.addEventListener("keydown",N=>{N.key==="Escape"&&(N.preventDefault(),N.stopPropagation(),t.onClose())});let r=e.createElement("div");r.setAttribute("data-chat-search-row","");let s=e.createElement("div");s.setAttribute("data-chat-search-field","");let l=e.createElement("input");l.type="search",l.setAttribute("data-chat-search-input",""),l.setAttribute("data-testid","chat-search-input"),l.setAttribute("data-page-keys","bare"),l.setAttribute("aria-label",n.searchLabel),l.setAttribute("placeholder",n.searchPlaceholder),l.setAttribute("autocomplete","off"),l.setAttribute("spellcheck","false"),l.addEventListener("input",t.onInput),l.addEventListener("keydown",t.onInputKeydown);let a=e.createElement("button");a.type="button",a.setAttribute("data-chat-search-clear",""),a.setAttribute("data-testid","chat-search-clear"),a.setAttribute("aria-label",n.clearInput),a.title=n.clearInput,a.tabIndex=-1,a.hidden=!0,a.append(Ee(e,"M 4.5 4.5 L 11.5 11.5 M 11.5 4.5 L 4.5 11.5",13)),a.addEventListener("click",t.onClear);let u,m=(N,K,B,W,i)=>{let c=e.createElement("button");return c.type="button",c.setAttribute("data-chat-search-toggle",""),c.setAttribute("data-testid",B),c.textContent=N,c.setAttribute("aria-label",K),c.title=K,c.setAttribute("aria-pressed",String(W())),c.addEventListener("click",()=>{i(),c.setAttribute("aria-pressed",String(W()));let f=t.isRegex();u.toggleAttribute("disabled",f),u.title=f?n.wholeWordDisabled:n.wholeWordToggle}),c},w=m(".*",n.regexToggle,"chat-search-toggle-regex",t.isRegex,t.onToggleRegex),M=m("Aa",n.caseToggle,"chat-search-toggle-case",t.isCaseSensitive,t.onToggleCase);u=m("ab",n.wholeWordToggle,"chat-search-toggle-word",t.isWholeWord,t.onToggleWholeWord),t.isRegex()&&(u.disabled=!0,u.title=n.wholeWordDisabled),s.append(l,a,w,M,u);let T=e.createElement("span");T.setAttribute("data-chat-search-count",""),T.setAttribute("data-testid","chat-search-count"),T.setAttribute("aria-live","polite"),T.setAttribute("aria-atomic","true");let E=e.createElement("span");E.setAttribute("data-chat-search-current","");let p=e.createElement("span");p.setAttribute("data-chat-search-total",""),T.append(E,p),T.hidden=!0;let x=e.createElement("span");x.setAttribute("data-chat-search-divider",""),x.setAttribute("aria-hidden","true");let A=rt(e,n.prevMatch,"M 4 10 L 8 6 L 12 10","previous","chat-search-prev",()=>t.onStep(-1)),_=rt(e,n.nextMatch,"M 4 6 L 8 10 L 12 6","next","chat-search-next",()=>t.onStep(1)),H=e.createElement("button");H.type="button",H.setAttribute("data-chat-search-close",""),H.setAttribute("data-testid","chat-search-close"),H.setAttribute("aria-label",n.closeLabel),H.title=n.closeTitle,H.append(Ee(e,"M 4 4 L 12 12 M 12 4 L 4 12")),H.addEventListener("click",t.onClose),r.append(s,T,x,A,_,H);let k=e.createElement("div");return k.setAttribute("data-chat-search-status",""),k.setAttribute("data-testid","chat-search-status"),k.setAttribute("data-tone","note"),k.hidden=!0,o.append(r,k),{root:o,input:l,clearButton:a,wholeWordButton:u,countLabel:T,countCurrent:E,countTotal:p,prevButton:A,nextButton:_,statusLabel:k}}function Se(e,n){let t=e.querySelector("[data-conversation-header-corner]")??e.querySelector("[data-conversation-header]"),o=16;if(t===null){n.style.top=`${o}px`,n.style.right=`${o}px`;return}let r=t.getBoundingClientRect();n.style.top=`${Math.round(r.bottom+o/2)}px`,n.style.right=`${Math.max(o,Math.round(e.defaultView?.innerWidth??0)-r.right)}px`}function at(e,n){let t=e.defaultView?.getSelection?.();if(n===null||t===null||t===void 0||t.rangeCount===0)return"";let o=t.getRangeAt(0);return n.contains(o.commonAncestorContainer)?(t.toString().split(`
`)[0]?.trim()??"").slice(0,120):""}function Re(e,n){e.querySelector("[data-chat-search-trigger]")?.setAttribute("aria-expanded",String(n))}var st="dsh-chat-search:history";function it(e){try{return e.defaultView?.localStorage??null}catch{return null}}function lt(e){let n=it(e);if(n===null)return[];try{let t=n.getItem(st);if(t===null)return[];let o=JSON.parse(t);return Array.isArray(o)?o.filter(r=>typeof r=="string"&&r.trim()!=="").slice(0,10):[]}catch{return[]}}function sn(e,n){let t=it(e);if(t!==null)try{t.setItem(st,JSON.stringify(n))}catch{}}function ct(e){let n=lt(e),t=-1,o="";return{record(r){let s=r.trim();if(s==="")return;let l=lt(e),a=l.length>0?l:n;n=[s,...a.filter(u=>u!==s)].slice(0,10),sn(e,n),t=-1,o=""},resetCursor(){t=-1,o=""},move(r,s){if(n.length===0)return null;if(r===-1){t===-1&&(o=s);let a=Math.min(t+1,n.length-1);return a===t?null:(t=a,n[t]??null)}return t===-1?null:(t=t-1,t===-1?o:n[t]??null)}}}function Le(e,n){let t=n.filter(o=>o.nodeKey===e.nodeKey&&o.text===e.text);return{nodeKey:e.nodeKey,text:e.text,occurrence:Math.max(0,t.indexOf(e))}}function Ae(e,n){return e===null?null:n.filter(o=>o.nodeKey===e.nodeKey&&o.text===e.text)[e.occurrence]??null}function ut(e,n){return e.find(t=>t.range.startContainer===n.startContainer&&t.range.startOffset===n.startOffset&&t.range.endContainer===n.endContainer&&t.range.endOffset===n.endOffset)??null}function He(e,n,t,o){if(typeof e.text!="string")return null;let r=u=>u.text===e.text&&(e.nodeKey===void 0?e.turn!==null&&u.nodeKey===void 0&&u.turn===e.turn:u.nodeKey===e.nodeKey),s=o.filter(u=>u.text===e.text&&(e.nodeKey===void 0?e.turn!==null&&u.turn===e.turn:u.nodeKey===e.nodeKey)),l=t.filter(r);if(s.length===0||s.length!==l.length||e.nodeKey===void 0&&s.length!==1)return null;let a=t.slice(0,n).filter(r).length;return s[a]??null}var dt="/chat-search/api/search";var cn=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function un(e){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true")return!1;let n=e.checkVisibility;return typeof n=="function"?n.call(e,{visibilityProperty:!0}):!0}function ht(e){return Array.from(e.querySelectorAll(cn)).some(un)}function fe(e){return e.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session")??null}function pt(e){return e.querySelector('[data-slot="conversation.chat.flow"]')?.parentElement??null}async function ft(e){let n;try{n=await e.text()}catch{return{kind:"unavailable"}}let t;try{t=n.trim()===""?void 0:JSON.parse(n)}catch{return{kind:"unavailable"}}let o=typeof t=="object"&&t!==null?t:null;if(!e.ok){let r=o?.error;if(typeof r=="string"){let s=o?.message;return{kind:"rejected",message:typeof s=="string"?s:r}}return{kind:"unavailable"}}return o===null||typeof o.total!="number"?{kind:"unavailable"}:{kind:"answer",answer:o}}function gt(e,n){let t=e.includes(": ")?e.slice(e.lastIndexOf(": ")+2):e;return n!==void 0?n.invalidPattern(t):`Invalid pattern: ${t}`}function mt(e,n){let t=e.query.trim()!=="",o=!t||e.transcriptMissing||e.builtPatternIsInvalid,r=!o&&e.hostTotal===0&&!e.pendingAnswer&&e.hostCountUsable,s=o||r?"":String(e.hostTotal===0?0:e.current+1),l=o?"":r?n.noResults:e.pendingAnswer?`/${e.hostTotal}\u2026`:`/${e.hostTotal}`,a=e.hostHitsLength>0||e.domTotal>0,u=!t||!a;if(e.errorText!=="")return{countHidden:o,countEmpty:r,countCurrentText:s,countTotalText:l,countPending:!o&&e.pendingAnswer,navDisabled:u,statusHidden:!1,statusTone:"error",statusRole:"alert",statusText:e.errorText,statusTitle:null};let m=[];e.stepNote!==""&&m.push(e.stepNote),e.transcriptMissing&&m.push(n.noTranscript),!e.hostCountUsable&&t&&m.push(n.loadedOnly);let w=e.lastAnswer;if(w!==null){if(w.unitTruncated===!0&&m.push(n.unitTruncated),(w.stopReason==="char-budget"||w.stopReason==="time-budget")&&w.totalChars>0){let E=Math.round(w.scannedChars/w.totalChars*100);m.push(n.partialResults(E))}w.stopReason==="event-hit-cap"&&m.push(n.eventHitCap),w.total>e.domTotal&&m.push(n.olderMatches(w.total-e.domTotal));let T=w.hits?.length??0;w.total>T&&m.push(n.pastListingLimit(w.total-T))}return{countHidden:o,countEmpty:r,countCurrentText:s,countTotalText:l,countPending:!o&&e.pendingAnswer,navDisabled:u,statusHidden:m.length===0,statusTone:"note",statusRole:"status",statusText:m[0]??"",statusTitle:m.length>1?m.join(`
`):null}}function yt(e={}){let n=globalThis.document;if(n===void 0)throw new Error("dsh-chat-search: no document to mount the panel in");let t=n,o=e.schedule??((d,R)=>setTimeout(d,R)),r=e.cancel??(d=>clearTimeout(d)),s=e.fetch??((d,R)=>fetch(d,R)),l=ct(t),a=null,u=null,m=null,w=null,M=null,T=null,E="literal",p=!1,x=!1,A=null,_=null,H=0,k=[],N=0,K=0,B=0,W=null,i=!0,c="",f=!1,v="",g="",S=null,h=null,P=!1,O=!1;function C(){return e.transcript!==void 0?e.transcript():pt(t)}function I(){return e.sessionId?.()??fe(t)}function L(){let d=C();return(u===null||m!==d)&&(u?.clear(),u=Je(d??void 0),m=d),u}function z(){return w===null&&(w=nt(e.jumper??{})),w}function X(){let d=a?.input.value??"";if(d.trim()==="")return{kind:"empty"};let R=Be(d,E,p,x);return"error"in R?{kind:"error",message:R.message}:{kind:"ok",pattern:R.regex}}function D(){if(a===null)return;let d=j(t),R=a.input.value;a.clearButton.hidden=R==="";let y=mt({query:R,transcriptMissing:O,builtPatternIsInvalid:P,hostTotal:K,domTotal:B,hostHitsLength:k.length,current:N,pendingAnswer:f,hostCountUsable:i,lastAnswer:W,errorText:v,stepNote:g},d);a.countLabel.hidden=y.countHidden,a.countLabel.toggleAttribute("data-pending",y.countPending),a.countLabel.toggleAttribute("data-chat-search-empty-count",y.countEmpty),a.countCurrent.hidden=y.countEmpty,a.countCurrent.textContent=y.countCurrentText,a.countTotal.textContent=y.countTotalText;for(let $ of[a.prevButton,a.nextButton])$.disabled=y.navDisabled,$.title=y.navDisabled?d.noMatchesToStep:$===a.nextButton?d.nextMatch:d.prevMatch;a.statusLabel.hidden=y.statusHidden,a.statusLabel.setAttribute("data-tone",y.statusTone),a.statusLabel.setAttribute("role",y.statusRole),a.statusLabel.textContent=y.statusText,y.statusTitle!==null?a.statusLabel.title=y.statusTitle:a.statusLabel.removeAttribute("title")}function G(d){v=d,D()}function ce(){u?.clear(),k=[],N=0,K=0,B=0,W=null,S=null}async function Pe(d,R){let y=await z().jumpRange(d);if(R!==H||y.status==="cancelled")return null;if(y.status==="landed")v="",L().setActiveRange(y.range??d),D();else{let $=j(t);G(y.status==="unreachable"?$.cannotRevealMatch:$.cannotScrollMatch)}return y}async function Ie(){let d=j(t),R=X();if(R.kind==="empty"){v="",g="",P=!1,O=!1,a?.input.removeAttribute("aria-invalid"),ce(),D();return}if(R.kind==="error"){P=!0,a?.input.setAttribute("aria-invalid","true"),ce(),G(gt(R.message,d));return}if(v="",g="",P=!1,a?.input.removeAttribute("aria-invalid"),O=C()===null,O){ce(),i=!0,D();return}let y=L().apply(R.pattern,0);k=[],N=0,S=null,B=y.total,K=y.total,W=null,i=!0,D();let $=I();if(T=$,$===null){k=[],i=!1,D();return}_?.abort(),f=!0,D();let F=new AbortController;_=F;try{let V=await s(dt,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId:$,pattern:a?.input.value??"",mode:E,caseSensitive:p,wholeWord:x,maxHits:5e3}),signal:F.signal});if(F.signal.aborted)return;let Y=await ft(V);if(F.signal.aborted)return;if(Y.kind==="unavailable"){k=[],i=!1,W=null,D();return}if(Y.kind==="rejected"){G(Y.message),k=[],i=!1,W=null,D();return}let q=Y.answer;if(q.degraded===!0){k=[],i=!1,W=null,D();return}k=q.hits??[],N=0,K=q.total,W=q,i=!0,D()}catch(V){if(F.signal.aborted)return;G(d.requestFailed),a!==null&&V instanceof Error&&(a.statusLabel.title=V.message)}finally{_===F&&(_=null),F.signal.aborted||(f=!1,D())}}function Q(){H+=1,w?.cancel(),_?.abort(),_=null,f=!1,A!==null&&r(A),D(),A=o(()=>{A=null,Ie()},150)}async function Ht(d,R,y,$){let F=j(t),V=He(d,R,k,L().spans());if(L().setActiveRange(V?.range??null),g=V===null?F.lookingForMatch:"",D(),V===null){let re=await z().page(d.seq,()=>{let U=C();return U===null||typeof d.text!="string"?!1:d.nodeKey===void 0?U.textContent?.includes(d.text)===!0:[...U.querySelectorAll("[data-chat-node-key]")].some(J=>J.getAttribute("data-chat-node-key")===d.nodeKey&&J.textContent?.includes(d.text)===!0)});if($!==H||re==="cancelled")return;if(re==="ready"){let U=L().apply(y,-1);B=U.total,V=He(d,R,k,U.spans)}}if($!==H)return;if(V===null){g=F.cannotLocateMatch,v="",D();return}g="",L().setActiveRange(V.range),D();let Y=await Pe(V.range,$);if(Y?.range===void 0||$!==H)return;B=L().apply(y,-1).total,Y.range.startContainer.isConnected&&L().setActiveRange(Y.range)}async function ge(d){A!==null&&(r(A),A=null,await Ie());let R=X();if(R.kind!=="ok")return;a!==null&&a.input.value.trim()!==""&&l.record(a.input.value);let y=j(t),$=++H;f&&(_?.abort(),_=null,f=!1,i=!1);let F=L().spans();if(F.length===0&&k.length>0){g=y.lookingForMatch,D(),await Ht(k[0],0,R.pattern,$);return}if(F.length===0){if(B===0)return;N=(N+d+B)%B,D();return}let V=Ae(S,F);N=((V===null?d>0?-1:0:F.indexOf(V))+d+F.length)%F.length;let q=F[N]??null;if(q!==null&&(S=Le(q,F)),g=q===null?y.collapsedMatch:"",L().setActiveRange(q?.range??null),D(),q===null)return;let re=await Pe(q.range,$);if(re?.status!=="landed"||$!==H)return;let U=re.range??q.range,J=L().apply(R.pattern,-1);B=J.total,i||(K=J.total);let oe=ut(J.spans,U)??Ae(S,J.spans);oe!==null&&oe.range.startContainer.isConnected?(S=Le(oe,J.spans),N=J.spans.indexOf(oe),L().setActiveRange(oe.range)):(S=null,L().setActiveRange(U.startContainer.isConnected?U:null)),D()}function Ct(){let d=t.defaultView?.MutationObserver;typeof d=="function"&&(T=I(),M=new d(()=>{let R=I();R!==T&&(T=R,ce(),a!==null&&a.input.value.trim()!==""?Q():D())}),M.observe(t.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-conversation-session"]}))}function $e(){a!==null&&Se(t,a.root)}function Ne(d){d.key!=="Escape"||a===null||ht(t)||(d.preventDefault(),d.stopPropagation(),ue())}function me(d){a!==null&&(a.input.value=d,c=d,Q())}function Mt(){let d=at(t,C());if(a!==null){d!==""&&d!==a.input.value&&(l.resetCursor(),me(d)),a.input.focus(),a.input.select();return}let R=t.activeElement;h=R!==null&&typeof R.focus=="function"?R:null,a=ot(t,j(t),{isRegex:()=>E==="regex",isCaseSensitive:()=>p,isWholeWord:()=>x,onInput:()=>{l.resetCursor(),c=a?.input.value??"",Q()},onClear:()=>{l.resetCursor(),me(""),a?.input.focus()},onInputKeydown:y=>{if(y.key==="Enter"){y.preventDefault(),ge(y.shiftKey?-1:1);return}if((y.key==="ArrowUp"||y.key==="ArrowDown")&&!y.altKey&&!y.metaKey&&!y.ctrlKey){let $=l.move(y.key==="ArrowUp"?-1:1,a?.input.value??"");$!==null&&(y.preventDefault(),me($))}},onToggleRegex:()=>{E=E==="regex"?"literal":"regex",Q()},onToggleCase:()=>{p=!p,Q()},onToggleWholeWord:()=>{x=!x,Q()},onStep:y=>{ge(y)},onClose:()=>ue()}),(e.host?.()??t.body).append(a.root),t.addEventListener("keydown",Ne,!0),Se(t,a.root),t.defaultView?.addEventListener("resize",$e),Ct(),d!==""&&(c=d),a.input.value=c,a.clearButton.hidden=c==="",a.input.focus(),a.input.select(),c.trim()!==""&&Q(),Re(t,!0)}function ue(){H+=1,t.removeEventListener("keydown",Ne,!0),t.defaultView?.removeEventListener("resize",$e),M?.disconnect(),M=null,w?.dispose(),w=null,A!==null&&(r(A),A=null),_?.abort(),_=null,u?.clear(),le(t),a?.root.remove(),a=null,v="",g="",P=!1,f=!1,k=[],N=0,K=0,B=0,W=null,S=null,i=!0,O=!1,Re(t,!1);let d=h;if(h=null,d!==null&&d.isConnected){d.focus();return}t.querySelector("[data-chat-search-trigger]")?.focus()}return{open:Mt,close:ue,isOpen:()=>a!==null,step(d){ge(d)},dispose(){ue(),w?.dispose(),u=null,w=null}}}var Ce="chat-search.open",Me="chat-search.next",ke="chat-search.prev",hn=["desktop:macos","desktop:windows","desktop:linux","web:macos","web:windows","web:linux"],pn=Object.freeze({open:{code:"KeyF",modifiers:["primary"]},next:{code:"KeyG",modifiers:["primary"]},previous:{code:"KeyG",modifiers:["primary","shift"]}}),fn=Object.freeze({open:Ce,next:Me,previous:ke});function gn(e){return Object.freeze(Object.fromEntries(hn.map(n=>[n,pn[e]])))}var mn=Object.freeze(["search conversation","find in chat","regex search"]);function Oe(e,n,t="open"){return{id:fn[t],label:n,aliases:mn,defaults:gn(t),regions:["page"],modals:[],resolve:o=>o.modal!==null?{status:"pass"}:{status:"handled",run:e}}}function ie(e,n,t,o="open"){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Oe(n,t,o))}catch{return()=>{}}}var bt="dsh-chat-search",vt="data-plugin-css",b="data-chat-search-panel",yn=`
[data-chat-search-trigger] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #6b6b76);
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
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
  width: min(420px, calc(100vw - 32px));
  padding: 8px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: 12px;
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  font: var(--dsw-font-xs-13, 13px/20px system-ui, sans-serif);
  color: var(--dsw-alias-label-primary, #1b1b1f);
  animation: dsh-chat-search-enter 120ms ease-out;
}

@keyframes dsh-chat-search-enter {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

[${b}] [data-chat-search-row] {
  display: flex;
  align-items: center;
  gap: 4px;
}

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
  transition: border-color 120ms ease;
}

[${b}] [data-chat-search-field]:focus-within {
  border-color: var(--dsw-alias-state-business-primary, #3b82f6);
  outline: 2px solid color-mix(in oklab, var(--dsw-alias-state-business-primary, #3b82f6) 22%, transparent);
  outline-offset: -1px;
}

[${b}] [data-chat-search-field]:has([aria-invalid="true"]) {
  border-color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${b}] [data-chat-search-field]:has([aria-invalid="true"]):focus-within {
  outline-color: color-mix(in oklab, var(--dsw-alias-state-error-primary, #dc2626) 24%, transparent);
}

[${b}] [data-chat-search-input] {
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px 4px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

[${b}] [data-chat-search-input]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

[${b}] [data-chat-search-input]:focus {
  outline: none;
}

[${b}] [data-chat-search-input][aria-invalid="true"] {
  color: var(--dsw-alias-state-error-primary, #dc2626);
}

[${b}] [data-chat-search-clear] {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary, #6b6b76));
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

[${b}] [data-chat-search-clear]:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${b}] [data-chat-search-toggle] {
  flex: none;
  min-width: 22px;
  height: 22px;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

[${b}] [data-chat-search-toggle]:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, inherit);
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
  min-width: 4.5ch;
  padding: 0 2px;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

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

[${b}] [data-chat-search-divider] {
  flex: none;
  width: 1px;
  height: 16px;
  margin: 0 2px;
  background: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.1));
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
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

[${b}] [data-chat-search-nav]:hover:not(:disabled),
[${b}] [data-chat-search-close]:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, inherit);
}

[${b}] [data-chat-search-nav]:focus-visible,
[${b}] [data-chat-search-close]:focus-visible,
[${b}] [data-chat-search-toggle]:focus-visible,
[${b}] [data-chat-search-clear]:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, #3b82f6);
  outline-offset: -1px;
}

[${b}] [data-chat-search-nav]:disabled {
  opacity: 0.35;
  cursor: default;
}

[${b}] [data-chat-search-nav] > svg,
[${b}] [data-chat-search-close] > svg,
[${b}] [data-chat-search-clear] > svg {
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

[data-chat-search-overlay] {
  position: fixed;
  pointer-events: none;
  z-index: 999;
  border-radius: 2px;
  outline: 2px solid var(--dsw-alias-state-warn-primary, #f59e0b);
  outline-offset: 1px;
  background: color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 25%, transparent);
}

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
  [${b}],
  [data-chat-search-landed] {
    animation: none;
  }
  [data-chat-search-trigger],
  [${b}] [data-chat-search-field],
  [${b}] [data-chat-search-clear],
  [${b}] [data-chat-search-toggle],
  [${b}] [data-chat-search-nav],
  [${b}] [data-chat-search-close] {
    transition: none;
  }
}

::highlight(${de}) {
  background-color: var(${be.all}, color-mix(in oklab, var(--dsw-alias-state-warn-primary, #f59e0b) 32%, transparent));
}

::highlight(${ae}) {
  background-color: var(${be.active}, var(--dsw-alias-state-warn-primary, #f59e0b));
  color: var(--dsw-alias-label-inverse, #1b1b1f);
}
`;function xt(e){let n=`style[${vt}="${bt}"]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.setAttribute(vt,bt),t.textContent=yn,e.head.append(t),()=>t.remove()}var ne=require("react/jsx-runtime");function wt({open:e}){let n=globalThis.document,t=j(n),o=typeof navigator<"u"?navigator.userAgent:"",r=/Mac|iPhone|iPad/u.test(o)?"\u2318F":"Ctrl+F";return(0,ne.jsx)("button",{type:"button","data-chat-search-trigger":"","data-testid":"chat-search-trigger","aria-label":t.searchLabel,"aria-expanded":"false",title:`${t.searchLabel} (${r})`,onClick:e,children:(0,ne.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[(0,ne.jsx)("circle",{cx:"7",cy:"7",r:"4.25"}),(0,ne.jsx)("path",{d:"M10.2 10.2 13.5 13.5"})]})})}var bn="dsh-chat-search",De="conversation.session.header.utilities",Tt="chat-search",Et=80;function St(e){le(e)}function Rt(e,n){let t;try{t=e.get?.("sessions")??e.sessions}catch{t=e.sessions}return t===void 0||typeof t.binding!="function"?{}:{loadThrough:async o=>{let r=fe(n);if(r===null)throw new Error("dsh-chat-search: no session to page");let s=t.binding?.(r)?.session;if(s?.loadThrough===void 0)throw new Error("dsh-chat-search: history paging unavailable");await s.loadThrough(o)}}}function Lt(e){let n=globalThis.document;if(n===void 0)return;let t=yt({jumper:Rt(e,n)}),o=()=>t.open();e.effect?.(()=>xt(n),"dsh-chat-search: stylesheet"),e.effect?.(()=>ie(e.shortcuts,o,()=>j(n).commandOpen),"dsh-chat-search: shortcut"),e.effect?.(()=>ie(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(1)},()=>j(n).commandNext,"next"),"dsh-chat-search: next shortcut"),e.effect?.(()=>ie(e.shortcuts,()=>{t.isOpen()||t.open(),t.step(-1)},()=>j(n).commandPrev,"previous"),"dsh-chat-search: previous shortcut"),e.effect?.(()=>()=>t.dispose(),"dsh-chat-search: panel"),e.effect?.(()=>()=>St(n),"dsh-chat-search: paint layers");let r=e.slots;r!==void 0&&r.inject(De,()=>r.register({name:De,id:Tt,order:Et,inject:()=>({open:o})},wt))}var At={name:"dsh-chat-search",inject:["shortcuts","slots"],apply(e){return Lt(e),()=>{}}},vn=At;

    return module.exports.default ?? module.exports;
  }
});
