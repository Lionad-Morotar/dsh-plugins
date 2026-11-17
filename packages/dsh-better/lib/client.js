window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Dn=Object.defineProperty;var sa=Object.getOwnPropertyDescriptor;var da=Object.getOwnPropertyNames;var la=Object.prototype.hasOwnProperty;var ua=(e,n)=>{for(var t in n)Dn(e,t,{get:n[t],enumerable:!0})},ca=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of da(n))!la.call(e,o)&&o!==t&&Dn(e,o,{get:()=>n[o],enumerable:!(r=sa(n,o))||r.enumerable});return e};var fa=e=>ca(Dn({},"__esModule",{value:!0}),e);var cu={};ua(cu,{boot:()=>lu,clientPlugin:()=>ia,default:()=>uu,findShadowed:()=>oa,findShadowedSingle:()=>_t,readSkillUsage:()=>aa});module.exports=fa(cu);var on=require("react");var Mt="dsh-better.skill-aliases";var Pe=Object.freeze({prefix:!0,rows:Object.freeze([])});function pa(e,n){if(e!==void 0)try{e.setItem(Mt,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function rn(e,n){return typeof e=="string"?e:n}function ga(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:rn(t.id,`alias-${n}`)||`alias-${n}`,keyword:rn(t.keyword,""),target:rn(t.target,""),params:rn(t.params,"")}}function ma(e){if(typeof e!="object"||e===null||Array.isArray(e))return Pe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:Pe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let d=ga(s,a);if(d===void 0)continue;let c=d.id,l=0;for(;i.has(c);)l+=1,c=`alias-${a}-${l}`;i.add(c),o.push({...d,id:c})}return{prefix:t,rows:o}}function ha(e){if(e===void 0)return Pe;let n;try{n=e.getItem(Mt)}catch{return Pe}if(n===null||n==="")return Pe;try{return ma(JSON.parse(n))}catch{return Pe}}function ya(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Ft(e,n=ya){let t=ha(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}pa(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,d=t.rows.map(c=>{if(c.id!==i)return c;let l={...c,...a,id:c.id};return s=l.keyword!==c.keyword||l.target!==c.target||l.params!==c.params,l});s&&o({...t,rows:d})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function Wt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function Ht(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function Bt(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>Wt(r)&&Ht(r)===t)}function Gt(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(Wt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let d of o){let c=Ht(d);c===r?i.push(d):c.startsWith(r)?a.push(d):c.includes(r)&&s.push(d)}return[...i,...a,...s]}function Ut(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function $t(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Bt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function zt(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Bt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function qt(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var O=require("react/jsx-runtime");function ba(e){let{row:n,store:t,t:r}=e,o=qt(n);return(0,O.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,O.jsx)("td",{children:(0,O.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,O.jsx)("td",{className:"dsh-better-alias-actions",children:(0,O.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function jt(e){function n(){let t=(0,on.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,on.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,O.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,O.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,O.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,O.jsxs)("span",{children:[(0,O.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,O.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,O.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,O.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,O.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,O.jsx)("thead",{children:(0,O.jsxs)("tr",{children:[(0,O.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,O.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,O.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,O.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,O.jsx)("tbody",{children:t.rows.map(a=>(0,O.jsx)(ba,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,O.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,O.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,O.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var Mn="alias",wa="/",va=-1;function Sa(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function Kt(e){return{trigger:wa,name:Mn,order:va,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:Gt(r,t.query,!0).map(o=>Sa(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Ut(t);return o===""?void 0:{text:o}}}}var Vt="dsh-better/aliases.css",ka=`
[data-testid="alias-page"] {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-better-alias-heading {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.dsh-better-alias-prefix {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 12px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  cursor: pointer;
}
.dsh-better-alias-prefix-title {
  display: block;
  font-size: 14px;
  line-height: 22px;
}
.dsh-better-alias-prefix-hint {
  display: block;
  margin-top: 2px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-alias-prefix input {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
.dsh-better-alias-table-wrap {
  margin-top: 14px;
  width: 100%;
}
.dsh-better-alias-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.dsh-better-alias-table th {
  padding: 4px 8px 6px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  text-align: left;
}
.dsh-better-alias-table th:nth-child(1) { width: 22%; }
.dsh-better-alias-table th:nth-child(2) { width: 34%; }
.dsh-better-alias-table th:nth-child(3) { width: 32%; }
.dsh-better-alias-table th:nth-child(4) { width: 40px; }
.dsh-better-alias-table td {
  padding: 3px 4px;
  vertical-align: middle;
}
.dsh-better-alias-input {
  box-sizing: border-box;
  width: 100%;
  padding: 6px 8px;
  border: 0.5px solid transparent;
  border-radius: 6px;
  background: color-mix(in srgb, currentColor 4%, transparent);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  outline: none;
}
.dsh-better-alias-input::placeholder {
  color: var(--dsw-alias-label-caption);
}
.dsh-better-alias-input:hover {
  border-color: var(--dsw-alias-border-l2);
}
.dsh-better-alias-input:focus {
  border-color: var(--dsw-alias-state-business-primary);
  background: transparent;
}
.dsh-better-alias-actions {
  text-align: right;
}
.dsh-better-alias-delete {
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}
.dsh-better-alias-delete:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dsh-better-alias-empty {
  margin: 10px 4px 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-alias-add {
  align-self: flex-start;
  margin-top: 12px;
  padding: 5px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-alias-add:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-better-alias-footnote {
  margin: 12px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 17px;
}
`;function Yt(e){let n=`style[data-plugin-css=${JSON.stringify(Vt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Vt,t.textContent=ka,e.head.append(t),()=>t.remove()}var Se=require("react");var Jt={draft:"",draftRev:-1,phase:"plain"};function Qt(e){return function(t){let r=(0,Se.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,Se.useSyncExternalStore)(d=>o===void 0?()=>{}:o.subscribe(d),()=>o===void 0?Jt:o.getSnapshot(),()=>o===void 0?Jt:o.getSnapshot()),s=(0,Se.useRef)(null);return(0,Se.useEffect)(()=>{let d=t.sessionId;if(d===void 0||a.phase!=="plain"||i===void 0)return;let c=i.menu.getSnapshot().open;if(c&&s.current===null)return;let l=Fn(r,a.draft);if(c){let h=s.current;if(h!==null&&(h.draftRev!==a.draftRev||h.spanEnd!==(l?.end??-1))){let y=setTimeout(()=>{let u=o?.getSnapshot()??a,f=e.controllerFor(d);if(f===void 0||u.phase!=="plain")return;s.current=null,f.dismiss();let g=Fn(e.store.getSnapshot(),u.draft);g!==void 0&&(e.bareMenuOpen.open=!0,Xt(f,g,u.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:u.draftRev,spanEnd:g.end})},80);return()=>clearTimeout(y)}return}if(s.current=null,l===void 0)return;let p=setTimeout(()=>{let h=o?.getSnapshot()??a,y=e.controllerFor(d);if(y===void 0||h.phase!=="plain"||y.menu.getSnapshot().open)return;let u=Fn(e.store.getSnapshot(),h.draft);u!==void 0&&(e.bareMenuOpen.open=!0,Xt(y,u,h.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:h.draftRev,spanEnd:u.end})},80);return()=>clearTimeout(p)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function Fn(e,n){return e.prefix?$t(e,n):zt(e,n)}function Xt(e,n,t){e.toggleSource(Mn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}var Zt="dsh-better.ime-switch",Oe=Object.freeze({enabled:!0});function Wn(e){if(e===void 0)return Oe;let n;try{n=e.getItem(Zt)}catch{return Oe}if(n===null||n==="")return Oe;let t;try{t=JSON.parse(n)}catch{return Oe}if(typeof t!="object"||t===null||Array.isArray(t))return Oe;let r=t.enabled;return typeof r=="boolean"?{enabled:r}:Oe}function er(e,n){if(e!==void 0)try{e.setItem(Zt,JSON.stringify({enabled:n.enabled}))}catch{}}var nr=require("react"),xa="/better/api/ime",Ea=400,Ca=2e4;function tr(e,n){let t=n??globalThis.fetch?.bind(globalThis);if(t===void 0)return;let r=JSON.stringify({op:e});try{Promise.resolve(t(xa,{method:"POST",headers:{"content-type":"application/json"},body:r})).catch(()=>{})}catch{}}function rr(e){let n=e.now??Date.now,t=e.throttleMs??Ea,r,o=-1/0;return{consider(i,a){if(e.enabled?.()===!1)return!1;let s=JSON.stringify([i.draftRev,i.start,i.trigger]);if(s===r)return!1;let d=n();return e.isOpen?.()===!0&&d-o<t?!1:(r=s,o=d,e.notify(a),!0)}}}function or(e){let n=e.now??Date.now,t=!1,r=null,o=-1/0,i=c=>{t||(t=!0,r=c,o=n(),e.notify("begin"))},a=c=>{t&&(c!==void 0&&r!==c||(t=!1,r=null,e.notify("end")))};return{attach:()=>{let{doc:c,win:l}=e;if(c===void 0||l===void 0)return()=>{};let p=f=>{f.key==="Escape"&&a()},h=f=>{let g=f.target;g instanceof Element&&g.closest("[data-composer-input]")!==null&&a()},y=()=>{c.visibilityState==="hidden"&&a()},u=()=>{a()};return c.addEventListener("keydown",p,!0),c.addEventListener("focusout",h,!0),c.addEventListener("visibilitychange",y),l.addEventListener("pagehide",u),()=>{c.removeEventListener("keydown",p,!0),c.removeEventListener("focusout",h,!0),c.removeEventListener("visibilitychange",y),l.removeEventListener("pagehide",u)}},isOpen:()=>t,ownerOf:()=>r,begin:i,close:a,touch:c=>{if(!t||r!==c)return;let l=n();l-o<Ca||(o=l,e.notify("begin"))}}}function Ra(e,n){return e!=="plain"&&n==="plain"}function ir(e){return function(t){return(0,nr.useEffect)(()=>{let r=t.sessionId;if(r===void 0)return;let o=e.inputStoreFor(r),i=e.controllerFor(r);if(o===void 0||i===void 0)return;let a=!1,s,d=i.menu.subscribe(()=>{if(a)return;let u=i.menu.getSnapshot();if(!u.open){s=void 0;return}let f=u.hit;if(f==null)return;let{draftRev:g,phase:m}=o.getSnapshot();if(m!=="plain")return;let v=JSON.stringify([g,f.span.start,f.trigger]);v!==s&&(s=v,e.gate.consider({draftRev:g,start:f.span.start,trigger:f.trigger},r))}),c=o.getSnapshot().phase,l=i.menu.getSnapshot().open,p=!1,h=i.menu.subscribe(()=>{if(a)return;i.menu.getSnapshot().open?(l=!0,p=!1):l&&(l=!1,o.getSnapshot().draft.trim()===""?e.closeRound(r):p=!0)}),y=o.subscribe(()=>{if(a)return;let u=o.getSnapshot();Ra(c,u.phase)&&e.closeRound(r),c=u.phase,u.phase==="plain"&&e.touchRound?.(r),p&&u.draft.trim()===""&&(p=!1,e.closeRound(r))});return()=>{a=!0,d(),y(),h()}},[t.sessionId,e.gate,e.closeRound,e.inputStoreFor,e.controllerFor]),null}}function ge(e){return e!==void 0&&e!=="plain"}var L=require("react");var La="[a-z0-9]+(?:-[a-z0-9]+)*",Ta=new RegExp(`^/(${La})(?=\\s|$)`,"u");function Ne(e,n){let t=Ta.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function ar(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var Hn=/\s/u;function Aa(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&Hn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!Hn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function sr(e,n,t){if(e==="")return;let r=Ne(e,n);if(r===void 0||t.length===0)return;let i=Aa(e).slice(1);if(i.length===0)return;let a=Hn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],d=a?void 0:i[i.length-1];if(s===void 0)return;let c=t.find(p=>p.slot===s.text);if(c===void 0)return;if(d===void 0)return{name:r.name,slot:c.slot,query:"",start:e.length};let l=d.text;if(!l.startsWith("--"))return{name:r.name,slot:c.slot,query:l,start:d.start}}function Ia(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function je(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=Ia(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function dr(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function lr(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||je(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function Bn(e){return`${e.trimEnd()} `}var Pa=/\s/u;function ur(e,n){let t=Ne(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!Pa.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function sn(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function an(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Ke(e,n,t,r){let o=an(t.start,n);if(o===void 0)return;let i=an(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Gn(e){return`${e} `}function cr(e,n,t,r){return r||e!=="ArrowUp"&&e!=="ArrowDown"&&e!=="ArrowLeft"&&e!=="ArrowRight"||sn(n,t).length===0?"pass":e==="ArrowRight"?"insert":e==="ArrowLeft"?"delete":"move"}function fr(e,n,t){if(e==="")return;let r=an(e.length-1,n);if(r===void 0)return;let o=an(e.length,n);if(!(o===void 0||r>=o))return{start:r,end:o,draftRev:t}}function Oa(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var Na=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,_a=400,pr=200,gr=6,Da=240,mr={draft:"",draftRev:-1,phase:"plain"};function Ma(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function Sr(e){return e===void 0?void 0:Na.exec(e)?.[1]}function Fa(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var $n=240,zn=640;function kr(e){return!Number.isFinite(e)||e<=0?zn:Math.max($n,Math.min(zn,e-24))}function Wa(e,n){let t=kr(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?$n:r<=80?320:r<200?480:zn;return Math.min(Math.max(o,$n),t)}function xr(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function Ha(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=d=>{for(let c of Array.from(d.childNodes)){if(c.nodeType===3){let l=c.textContent??"",p=Math.min(o,l.length);if(p<=0)continue;if(i||(r.setStart(c,0),i=!0),r.setEnd(c,p),o-=p,o<=0)return!0;continue}if(a(c))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function hr(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(Sr(r.textContent??"")!==n)continue;let o=Ha(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function ln(e){return e.defaultView?.innerWidth??0}function Er(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function dn(e){return e.defaultView?.innerHeight??0}function yr(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let d=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(d!==void 0&&d.height>0)return{left:d.left,right:d.left,top:d.top,bottom:d.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function br(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function _e(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function wr(e,n,t,r){let o=dr(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function Ba(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(Ga(e,n,o,i===n.selected))}),t.style.width=`${qn(e)}px`,t}function Ga(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",wr(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",wr(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),d=s?.captureInsertion?.();if(s?.insertText===void 0||d===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,d.draftRev);c!==void 0&&s.insertText(Bn(t.slug),c)}),o}function Ua(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");return r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0&&n.params.forEach((o,i)=>{t.append($a(e,n,o.flag,o.detail,i===n.selected))}),t.style.width=`${qn(e)}px`,t}function qn(e){return Math.min(320,kr(ln(e)))}function vr(e,n,t){if(t===void 0)return;let r=4,o=ln(e),i=qn(e);n.style.width=`${i}px`;let a=Er(t,dn(e),n.offsetHeight,r);n.style.left=`${xr(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${dn(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function $a(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className=o?"dsh-better-skill-panel-param dsh-better-skill-panel-param-selected":"dsh-better-skill-panel-param",i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=t,i.append(a),r!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=r,i.append(s)}return i.addEventListener("click",()=>{let s=n.getActions(),d=s?.captureInsertion?.();if(s?.insertText===void 0||d===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,d.draftRev);c!==void 0&&s.insertText(Gn(t),c)}),i}function Cr(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(w=>w.draft),d=a===void 0?void 0:a(w=>w.phase),c=a===void 0?void 0:a(w=>w.occurrences),l=(0,L.useSyncExternalStore)(w=>i===void 0?()=>{}:i.subscribe(w),()=>i===void 0?mr:i.getSnapshot(),()=>i===void 0?mr:i.getSnapshot()),p=s??l.draft,h=d??l.phase,[y,u]=(0,L.useState)(()=>new Set),[f,g]=(0,L.useState)(void 0),[m,v]=(0,L.useState)(void 0),[x,R]=(0,L.useState)(void 0),[A,F]=(0,L.useState)(void 0),[E,C]=(0,L.useState)(void 0),[b,I]=(0,L.useState)(void 0),[_,D]=(0,L.useState)(void 0),[V,Y]=(0,L.useState)(void 0),[W,J]=(0,L.useState)(void 0),[ie,we]=(0,L.useState)(void 0);(0,L.useEffect)(()=>{if(o===void 0)return;let w=!0;return e.skillNamesFor(o).then(S=>{w&&u(S)},()=>{w&&u(new Set)}),()=>{w=!1}},[o]);let k=Ne(p,w=>y.has(w)),P=ar(k,p,p.length)&&!ge(h)?k?.name:void 0,T=ur(p,w=>y.has(w)),U=T!==void 0&&!ge(h)&&E!==p,z=sr(p,w=>y.has(w),f?.assists??[]),ae=f?.catalogs?.workflows??[],te=z!==void 0&&ae.length>0&&!ge(h)&&V!==p&&!U,ze=k?.name??m;(0,L.useEffect)(()=>{if(o===void 0||ze===void 0){g(void 0);return}let w=!0;return e.loadProfile(o,ze).then(S=>{w&&g(S)},()=>{w&&g(void 0)}),()=>{w=!1}},[o,ze]),(0,L.useEffect)(()=>{if(r===void 0||P===void 0){R(void 0);return}let w=()=>R(hr(r,P));w();let S=r.defaultView;return S?.addEventListener("resize",w),()=>S?.removeEventListener("resize",w)},[r,P,p]);let M=(0,L.useRef)(null),re=(0,L.useRef)(null),se=()=>{M.current!==null&&clearTimeout(M.current),M.current=null},ce=()=>{re.current!==null&&clearTimeout(re.current),re.current=null};(0,L.useEffect)(()=>{if(r===void 0||o===void 0)return;let w=q=>{let G=q.target;if(!(G instanceof r.defaultView.Element))return;let de=G.closest("[data-composer-text-ref]");if(de===null)return;let X=Sr(de.textContent??"");X!==void 0&&(ce(),se(),M.current=setTimeout(()=>{M.current=null,v(X),R(hr(r,X)),F(e.loadUsage(o,X))},_a))},S=q=>{let G=q.target;G instanceof r.defaultView.Element&&G.closest("[data-composer-text-ref]")!==null&&(se(),ce(),re.current=setTimeout(()=>{re.current=null,v(void 0)},pr))};return r.addEventListener("pointerover",w,!0),r.addEventListener("pointerout",S,!0),()=>{se(),ce(),r.removeEventListener("pointerover",w,!0),r.removeEventListener("pointerout",S,!0)}},[r,o]),(0,L.useEffect)(()=>{if(r===void 0||m===void 0)return;let w=S=>{S.key==="Escape"&&v(void 0)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,m]);let ee=(0,L.useRef)(p);ee.current=p;let Ae=(0,L.useRef)(void 0);Ae.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let Ie=(0,L.useRef)([]);Ie.current=Oa({draft:p,draftRev:l.draftRev,phase:h,occurrences:c??l.occurrences});let Nn=(0,L.useRef)(void 0),_n=(0,L.useRef)(void 0);return(0,L.useEffect)(()=>{if(r===void 0||P===void 0||x===void 0)return;let w=Fa(f?.argumentHint);if(w.length===0)return;let S=za(r,x,w);return r.body.append(S),()=>S.remove()},[r,P,x,f]),(0,L.useEffect)(()=>{if(r===void 0||m===void 0||U)return;let w=qa(r,e,{name:m,profile:f,usage:A,box:x,sessionId:o,getActions:()=>Ae.current,getDraft:()=>ee.current,onEnter:ce,onLeave:()=>{se(),ce(),re.current=setTimeout(()=>{re.current=null,v(void 0)},pr)}});return r.body.append(w),()=>w.remove()},[r,m,f,A,x,o,U]),(0,L.useEffect)(()=>{if(r===void 0||!U){I(void 0);return}let w=()=>I(yr(r));w();let S=r.defaultView;return S?.addEventListener("resize",w),()=>S?.removeEventListener("resize",w)},[r,U,p]),(0,L.useEffect)(()=>{if(r===void 0||!U||T===void 0)return;let w=sn(f?.params??[],T.query);if(w.length===0)return;let S=Ua(r,{name:T.name,match:T,params:w,selected:_e(_,w.length)??0,getActions:()=>Ae.current,getDraft:()=>ee.current,getOccurrences:()=>Ie.current});return Nn.current=S,r.body.append(S),vr(r,S,b),()=>{Nn.current=void 0,S.remove()}},[r,U,T,f,b,_]),(0,L.useEffect)(()=>{D(void 0)},[T?.query]),(0,L.useEffect)(()=>{if(r===void 0||!U)return;let w=S=>{S.key==="Escape"&&C(ee.current)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,U]),(0,L.useEffect)(()=>{if(r===void 0||!U||T===void 0)return;let w=S=>{let q=cr(S.key,f?.params??[],T.query,S.isComposing);if(q==="pass")return;S.preventDefault(),S.stopPropagation();let G=sn(f?.params??[],T.query);if(q==="move"){let fe=G.length,pe=S.key==="ArrowUp"?"up":"down";D(ve=>br(_e(ve,fe),fe,pe));return}let de=Ae.current,X=de?.captureInsertion?.();if(de?.insertText===void 0||X===void 0)return;if(q==="insert"){let fe=_e(_,G.length),pe=fe===void 0?void 0:G[fe];if(pe===void 0)return;let ve=Ke(ee.current,Ie.current,T,X.draftRev);if(ve===void 0)return;de.insertText(Gn(pe.flag),ve);return}let qe=fr(ee.current,Ie.current,X.draftRev);qe!==void 0&&de.insertText("",qe)};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,U,T,f,_]),(0,L.useEffect)(()=>{if(r===void 0||!U)return;let w=S=>{let q=Nn.current,G=S.target;q!==void 0&&G instanceof Node&&q.contains(G)||C(ee.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,U]),(0,L.useEffect)(()=>{if(r===void 0||!te){J(void 0);return}let w=()=>J(yr(r));w();let S=r.defaultView;return S?.addEventListener("resize",w),()=>S?.removeEventListener("resize",w)},[r,te,p]),(0,L.useEffect)(()=>{we(void 0)},[z?.query]),(0,L.useEffect)(()=>{if(r===void 0||!te||z===void 0)return;let w=je(ae,z.query);if(w.length===0)return;let S=Ba(r,{name:z.name,slot:z.slot,match:z,entries:w,selected:_e(ie,w.length)??0,getActions:()=>Ae.current,getDraft:()=>ee.current,getOccurrences:()=>Ie.current});return _n.current=S,r.body.append(S),vr(r,S,W),()=>{_n.current=void 0,S.remove()}},[r,te,z,ae,ie,W]),(0,L.useEffect)(()=>{if(r===void 0||!te)return;let w=S=>{if(S.key==="Escape"){Y(ee.current);return}if(S.key!=="ArrowUp"&&S.key!=="ArrowDown"&&S.key!=="Enter"&&S.key!=="Tab"||S.key==="Tab"&&S.shiftKey)return;let q=lr(S.key,ae,z?.query??"",S.isComposing);if(q==="pass")return;if(S.preventDefault(),S.stopPropagation(),q==="insert"){let X=je(ae,z?.query??""),qe=_e(ie,X.length),fe=qe===void 0?void 0:X[qe];if(fe===void 0||z===void 0)return;let pe=Ae.current,ve=pe?.captureInsertion?.();if(pe?.insertText===void 0||ve===void 0)return;let Dt=Ke(ee.current,Ie.current,z,ve.draftRev);if(Dt===void 0)return;pe.insertText(Bn(fe.slug),Dt);return}let G=je(ae,z?.query??"").length,de=S.key==="ArrowUp"?"up":"down";we(X=>br(_e(X,G),G,de))};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,te,z,ae,ie]),(0,L.useEffect)(()=>{if(r===void 0||!te)return;let w=S=>{let q=_n.current,G=S.target;q!==void 0&&G instanceof Node&&q.contains(G)||Y(ee.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,te]),null}}function za(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+gr>ln(e)-Da;return r.style.left=`${o?n.left:n.right+gr}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function qa(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let l=e.createElement("div");l.className="dsh-better-skill-panel-desc",l.textContent=i,l.title=i,r.append(l)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let l=e.createElement("div");l.className="dsh-better-skill-panel-section",l.append(Un(e,n.translate("skill.metadata")));for(let p of s){let h=e.createElement("div");h.textContent=`${p}: ${a[p]??""}`,l.append(h)}r.append(l)}let d=t.profile?.path;if(d!==void 0&&d!==""){r.append(Un(e,n.translate("skill.path")));let l=e.createElement("div");l.className="dsh-better-skill-panel-path",l.textContent=d,r.append(l)}if(t.usage!==void 0){let l=e.createElement("div");l.className="dsh-better-skill-panel-counts",l.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(l.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(l)}let c=t.profile?.params??[];if(c.length>0&&t.getActions()?.insertText!==void 0){r.append(Un(e,n.translate("skill.params")));for(let l of c)r.append(ja(e,n,t,l.flag,l.detail))}{let p=ln(e),h=Wa(i?.length??0,p);if(r.style.width=`${h}px`,t.box!==void 0){let y=Er(t.box,dn(e),r.offsetHeight,4);r.style.left=`${xr(y.left,h,p,12)}px`,y.anchor==="above"?(r.style.bottom=`${dn(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${y.top}px`,r.style.bottom="")}}return r}function Un(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function ja(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let d=s.captureInsertion();s.insertText(Ma(t.getDraft(),r),d)}),i}var Rr="dsh-better/skill-enhancer.css",Ka=`
.dsh-better-skill-hint {
  position: absolute;
  z-index: 5;
  /* Bounded so a long hint wraps instead of running off the composer: some
     skills carry a one-line 349-character argument-hint, which would otherwise
     extend past the window edge and get clipped. The ch unit keeps the bound
     readable rather than tied to a pixel width that ignores font size. */
  max-width: min(52ch, calc(100vw - 40px));
  pointer-events: none;
  user-select: none;
  white-space: pre-wrap;
  color: var(--dsw-alias-label-caption);
  font-size: inherit;
  line-height: inherit;
}
.dsh-better-skill-hint[hidden] {
  display: none;
}
.dsh-better-skill-panel {
  position: fixed;
  z-index: 60;
  /* Width is chosen by the caller from the description's real length, so the
     stylesheet only bounds it: narrow enough to feel like a tooltip for skills
     with a one-line description, wide enough for the ~200-character ones that
     dominate the installed catalog. The 640px ceiling is where 200 Chinese
     characters land on ~4 lines; wider stops paying for itself because the
     panel would then cover the transcript it is anchored over. */
  min-width: 240px;
  max-width: min(640px, calc(100vw - 24px));
  max-height: min(420px, 60vh);
  overflow: auto;
  box-sizing: border-box;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: var(--dsw-radius-md, 12px);
  /* Opaque on purpose: the panel floats over arbitrary page content and must not
     pick it up through a translucent fill. Layer-2 is the host's raised-surface
     token, which is opaque on a stock theme \u2014 but a skin may publish it as a
     translucent ground colour so its picture shows through the shell's panels,
     so the solid twin below restores alpha 1 and keeps the skin's hue. A browser
     without relative-colour syntax drops it and keeps the previous declaration.
     menu-surface-fill stays out: it is translucent by design. */
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-skill-panel-title {
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
}
.dsh-better-skill-panel-desc {
  margin-bottom: 8px;
  color: var(--dsw-alias-label-secondary);
  /* Long descriptions (the catalog runs to 895 characters) must not turn the
     panel into a wall of text: four lines is roughly the 200-character budget
     the width above is sized for, and anything past it is reachable by hovering
     the title, which carries the full string. */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  overflow: hidden;
}
.dsh-better-skill-panel-section {
  margin-top: 8px;
}
.dsh-better-skill-panel-label {
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
  text-transform: none;
}
.dsh-better-skill-panel-path {
  color: var(--dsw-alias-label-secondary);
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
  font-size: 11px;
  word-break: break-all;
}
.dsh-better-skill-panel-param {
  display: flex;
  gap: 8px;
  align-items: baseline;
  width: 100%;
  padding: 3px 6px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dsh-better-skill-panel-param:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-better-skill-panel-param:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 1px;
}
/* The keyboard moves the highlight, so it has to be visible without the pointer:
   the same fill as hover, because a row that is current and a row under the
   pointer mean the same thing here \u2014 the same deal the catalogue panel struck. */
.dsh-better-skill-panel-param-selected {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-better-skill-panel-param-flag {
  flex: none;
  color: var(--dsw-alias-state-business-primary);
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
}
.dsh-better-skill-panel-param-detail {
  overflow: hidden;
  color: var(--dsw-alias-label-caption);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-better-skill-panel-counts {
  display: flex;
  gap: 12px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
}
/* The parameter candidate list. It shares the hover panel's surface treatment
   and z-index because the two never appear together: the hover panel is
   suppressed while this one is open, so a different fill or shadow would read as
   a glitch at the handover. The width is fixed by the caller rather than sized
   from content, because a list that resizes as the user types moves the row
   under the pointer. */
.dsh-better-skill-params {
  position: fixed;
  z-index: 60;
  min-width: 240px;
  max-width: min(640px, calc(100vw - 24px));
  max-height: min(420px, 60vh);
  overflow: auto;
  box-sizing: border-box;
  padding: 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: var(--dsw-radius-md, 12px);
  /* The hover panel's surface, opaque for the same reason. */
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-skill-params-title {
  padding: 2px 6px 4px;
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
}
/* The workflow catalogue panel. Its fill is the slash menu's, not the solid
   layer the hover panel uses: this list opens beside the skill alias menu, and
   a different card behind it reads as a second surface. The fill is translucent,
   so it also takes that menu's blur; without the blur the page shows through as
   noise instead of the menu's tint. */
.dsh-better-skill-catalog {
  position: fixed;
  z-index: 60;
  min-width: 240px;
  max-width: min(640px, calc(100vw - 24px));
  max-height: min(420px, 60vh);
  overflow: auto;
  box-sizing: border-box;
  padding: 6px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-specific-menu, #303136a3);
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(40px) saturate(150%));
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter, blur(40px) saturate(150%));
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-skill-catalog-title {
  padding: 2px 6px 4px;
  color: var(--dsw-alias-label-caption);
  font-size: 11px;
}
.dsh-better-skill-catalog-row {
  display: flex;
  gap: 8px;
  align-items: baseline;
  width: 100%;
  padding: 3px 6px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dsh-better-skill-catalog-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
/* The keyboard moves the highlight, so it has to be visible without the pointer:
   the same fill as hover, because a row that is current and a row under the
   pointer mean the same thing here. */
.dsh-better-skill-catalog-selected {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-better-skill-catalog-row:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 1px;
}
.dsh-better-skill-catalog-slug {
  flex: none;
  color: var(--dsw-alias-state-business-primary);
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
}
.dsh-better-skill-catalog-summary {
  overflow: hidden;
  color: var(--dsw-alias-label-caption);
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* The matched run inside a slug or a goal. A mark carries a browser default
   background, which is unreadable on the panel's own fill, so both are stated. */
.dsh-better-skill-catalog-mark {
  border-radius: 2px;
  background: var(--dsw-alias-interactive-bg-hover);
  color: inherit;
  font-weight: 600;
}
`;function Lr(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(Rr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Rr,t.textContent=Ka,e.head.append(t),()=>t.remove()}function Tr(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var N=require("react");var Va="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function Ar(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${Va}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function jn(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function Ir(e,n){let t=jn(e,n)?.efforts;return t===void 0?[]:[...t]}function Pr(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function Ya(e){return e.length>1}function Or(e){return Ya(e)?e:[]}var ne=require("react/jsx-runtime");function un(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function Ja(e,n){let t=un(e);return Or(t===void 0?[]:Ir(n??[],t))}function Nr({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:d,t:c}){let l=Ja(e,t),p=i.IconCheckOutlineRegular;return(0,ne.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:d,children:[(0,ne.jsxs)("span",{className:o.label,children:[(0,ne.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,ne.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,ne.jsx)("span",{className:o.detail,children:e.detail}),l.length>0&&(0,ne.jsx)("span",{className:o.badges,role:"group","aria-label":c?.("listbox.aria")??"",children:l.map(h=>(0,ne.jsx)("button",{type:"button",className:h.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:h.description??h.name,onClick:y=>{y.stopPropagation(),s(h.id)},children:h.name},h.id))}),e.active===!0&&l.length===0&&(0,ne.jsx)("span",{className:o.check,children:p===void 0?null:(0,ne.jsx)(p,{})})]})}function cn(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function fn(e){let n=cn(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function _r(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):cn(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var Kn=new WeakSet;async function Dr(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||Kn.has(e))return;Kn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:Xa(i)})}finally{Kn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function Xa(e){return e instanceof Error?e.message:String(e)}var Qa="@deepseek-ai/dsh-client-ui-primitives";function pn(e){if(e===null)return{};let n;try{n=e(Qa)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=g=>typeof g=="function"||typeof g=="object"&&g!==null,o=g=>{let m=t[g];return r(m)?m:void 0},i=g=>{let m=t[g];return typeof m=="function"?m:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let d=o("MenuGroup");d!==void 0&&(a.MenuGroup=d);let c=o("IconCheckOutlineRegular");c!==void 0&&(a.IconCheckOutlineRegular=c);let l=o("IconDataOutlineRegular");l!==void 0&&(a.IconDataOutlineRegular=l);let p=o("IconChevronDownOutlineRegular");p!==void 0&&(a.IconChevronDownOutlineRegular=p);let h=o("Tag");h!==void 0&&(a.Tag=h);let y=i("useAnchoredMaxHeight");y!==void 0&&(a.useAnchoredMaxHeight=y);let u=i("observeStickyMenuGroups");u!==void 0&&(a.observeStickyMenuGroups=u);let f=i("rankByName");return f!==void 0&&(a.rankByName=f),a}function Za(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function es(e,n){return Za(e.group).some(t=>t.includes(n))}function ns(e,n,t,r){return t==="fuzzy-label"?_r(e,n,r):fn(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function Mr(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return fn(e);let i=ns(e,o,t,r),a=new Set(i),s=fn(e).filter(d=>!a.has(d)&&es(d,o));return[...i,...s]}var $=require("react/jsx-runtime"),Br="model",Fr=320;function ts(e){return e.command!==Br||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function rs(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var os={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function Gr(e){let n=pn(e.load);function t(r){let o=r.popup,i=o?.state??os,a=(0,N.useCallback)(l=>i.subscribe(l),[i]),s=(0,N.useCallback)(()=>i.getSnapshot(),[i]),d=(0,N.useSyncExternalStore)(a,s),c=e.native();return o===void 0||c===void 0?null:!ts(d)||o.settle===void 0?(0,$.jsx)(c,{...r}):(0,$.jsx)(is,{popup:o,state:d,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function is({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let d=(0,N.useRef)(null),c=(0,N.useRef)(null),l=(0,N.useRef)(null),p=(0,N.useMemo)(()=>Ar(o),[o]),h=n.searchMode,y=(0,N.useMemo)(()=>Mr(n.options,n.search,h,r.rankByName),[n.options,n.search,h,r.rankByName]),u=(0,N.useMemo)(()=>cn(y),[y]),[f,g]=(0,N.useState)({}),[m,v]=(0,N.useState)(()=>Wr(y));(0,N.useEffect)(()=>{v(Wr(y))},[n.search,n.options]);let x=Hr(y,m),R=as(r,d,n);(0,N.useEffect)(()=>{let k=l.current;if(!(k===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(k)},[r.observeStickyMenuGroups,n.open,n.status,u]),(0,N.useEffect)(()=>{d.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[x,y]),(0,N.useEffect)(()=>{if(!n.open)return;let k=P=>{let T=d.current;T!==null&&P.target instanceof Node&&T.contains(P.target)||e.dismiss()};return o?.addEventListener("pointerdown",k,!0),()=>{o?.removeEventListener("pointerdown",k,!0)}},[o,e,n.open]),(0,N.useEffect)(()=>{n.open&&(rs(o?.defaultView?.navigator)||c.current?.focus())},[o,n.open]);let A=(0,N.useCallback)((k,P)=>{if(P===void 0||s===void 0){e.settle?.(e.binding,k);return}let T=un(k);if(T===void 0){e.settle?.(e.binding,k);return}Dr(e,()=>s({...T,reasoningEffort:P}))},[e,s]),F=(0,N.useCallback)(k=>{let P=un(k);if(P===void 0)return;let T=jn(i??[],P);return Pr(T?.efforts??[],{remembered:f[k.id],isCurrent:a?.provider===P.provider&&a?.model===P.model,currentEffort:a?.reasoningEffort,defaultEffort:T?.defaultEffort})},[i,a,f]),E=(0,N.useCallback)(k=>{A(k,F(k))},[F,A]),C=(0,N.useCallback)((k,P)=>{g(T=>({...T,[k.id]:P})),A(k,P)},[A]),b=(0,N.useCallback)(()=>{let k=y[x];k!==void 0&&E(k)},[x,E,y]),I=(0,N.useCallback)(k=>{y.length!==0&&v(P=>(Hr(y,P)+k+y.length)%y.length)},[y]),_=k=>{switch(k.key){case"ArrowDown":k.preventDefault(),I(1);return;case"ArrowUp":k.preventDefault(),I(-1);return;case"Enter":k.preventDefault(),b();return;case"Tab":if(!k.shiftKey&&y.length===0)return;k.preventDefault(),k.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":k.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(p===void 0)return null;let D=n.searchLabels?.placeholder??t?.("search.placeholder")??"",V=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,Y=(k,P)=>(0,$.jsx)(Nr,{option:k,active:P===x,catalog:i,pointed:P===x?F(k):void 0,classes:p,primitives:r,onChoose:()=>{E(k)},onPickEffort:T=>{C(k,T)},onHover:()=>{v(P)},t},k.id),W=0,J=u.map(({group:k,rows:P})=>{let T=P.map(U=>Y(U,W++));return k===void 0?(0,$.jsx)(N.Fragment,{children:T},"ungrouped"):r.MenuGroup===void 0?(0,$.jsx)(N.Fragment,{children:T},`group:${k.name}`):(0,$.jsx)(r.MenuGroup,{label:k.label,children:T},`group:${k.name}`)}),ie=(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("input",{ref:c,className:p.search,type:"text",placeholder:D,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:k=>{e.setSearch(k.currentTarget.value)}}),n.submitting&&(0,$.jsx)("div",{className:p.status,children:t?.("status.applying")??""}),!n.submitting&&y.length===0&&(0,$.jsx)("div",{className:p.status,children:V}),y.length>0&&(0,$.jsx)("div",{ref:l,role:"listbox","aria-label":t?.("listbox.aria")??"",className:p.viewport,children:J})]}),we={className:p.card,style:{maxHeight:R},"aria-label":t?.("overlay.aria")??Br,onKeyDown:_};return r.MenuSurface===void 0?(0,$.jsx)("div",{ref:d,...we,children:ie}):(0,$.jsx)(r.MenuSurface,{ref:d,...we,children:ie})}function Wr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function Hr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function as(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?Fr:r(n,Fr,t)}var Z=require("react");var ss=/\s/u;function Ve(e){return ss.test(e)?`@"${e}"`:`@${e}`}var Vn="application/x-dsh-composer+json";var ds=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function Ur(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function $r(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,d=s.path;typeof d!="string"||d===""||i.push({path:d,name:typeof s.name=="string"&&s.name!==""?s.name:Jn(d),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function Yn(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function zr(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=ls(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function ls(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&us(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function us(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function qr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return ds[n[1]?.toLowerCase()??""]}function Jn(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function jr(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var De=require("react/jsx-runtime"),cs="data-dsh-better-attach-item",fs="data-dsh-better-attach-selected",ps=4500,gs=new Set(["a","c","x","insert"]),ms=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function Vr(e){function n(t){let r=e.native();return r===void 0?null:(0,De.jsx)(hs,{native:r,props:t,deps:e})}return n}function hs({native:e,props:n,deps:t}){let r=(0,Z.useRef)(null),[o,i]=(0,Z.useState)(!1),[a,s]=(0,Z.useState)(null),d=(n.attachments??[]).length>0,c=(0,Z.useRef)(n);c.current=n;let l=(0,Z.useRef)(o);l.current=o;let p=(y,u)=>n.t?.(y,u)??t.translate()?.(y,u)??"",h=(0,Z.useRef)(p);return h.current=p,(0,Z.useEffect)(()=>{let y=r.current;if(y===null)return;let u=y.querySelector('[role="group"]');if(u!==null)for(let f of Array.from(u.children)){if(!(f instanceof HTMLElement))continue;f.toggleAttribute(cs,!0);let g=vs(f);g!==null&&g.toggleAttribute(fs,o)}},[o,n.attachments]),(0,Z.useEffect)(()=>{if(a===null)return;let y=globalThis.setTimeout(()=>{s(null)},ps);return()=>{globalThis.clearTimeout(y)}},[a]),(0,Z.useEffect)(()=>{let y=r.current;if(y===null)return;let u=y.closest("[data-composer-card]");if(!(u instanceof HTMLElement))return;let f=u.ownerDocument,g=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,m=()=>{l.current&&i(!1)},v=()=>{let b=u.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},x=b=>b instanceof Node&&u.contains(b),R=b=>{let I=b.key.toLowerCase();if(ms.has(I))return;let _=b.metaKey||b.ctrlKey;if(_&&!b.altKey&&I==="a"){x(b.target)&&g(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(_&&!b.altKey&&I==="c"&&l.current&&x(b.target)&&!v()){b.preventDefault(),bs(c.current,t,s,h.current);return}_&&!b.altKey&&gs.has(I)||m()},A=()=>{m()},F=b=>{let _=c.current.attachments??[],D=b.clipboardData;if(!l.current||_.length===0||D===null)return;let V=[],Y=[];for(let W of _){let J=t.pathOf(W.file);if(J===""){Y.push(W.file.name);continue}V.push({path:J,name:W.file.name,type:W.file.type,kind:W.kind})}if(V.length>0){let W=D.getData("text/plain");D.setData(Vn,Ur({text:W,attachments:V})),D.setData("text/plain",Yn(W,V.map(J=>J.path)))}Y.length>0&&s(h.current("attach.copySkipped",{count:String(Y.length)}))},E=b=>{let I=b.clipboardData;if(I===null||g(b.target)===null||Array.from(I.types).includes("Files"))return;let _=()=>c.current,D=$r(I.getData(Vn)),V=D===void 0?zr(I.getData("text/plain")):void 0;if(D===void 0&&V===void 0)return;let Y=ys(c.current.phase?.(),h.current);if(Y!==void 0){b.preventDefault(),b.stopPropagation(),s(Y);return}if(b.preventDefault(),b.stopPropagation(),m(),D!==void 0){Kr(D,_,t,s,h.current);return}V!==void 0&&Kr({text:V.text,attachments:V.paths.map(W=>{let J=qr(W)??"";return{path:W,name:Jn(W),type:J,kind:J===""?"file":"image"}})},_,t,s,h.current)};f.addEventListener("keydown",R,!0),u.addEventListener("paste",E,!0);let C=b=>{let I=b.relatedTarget;I instanceof Node&&u.contains(I)||m()};return u.addEventListener("focusout",C),f.addEventListener("copy",F),f.addEventListener("pointerdown",A,!0),()=>{f.removeEventListener("keydown",R,!0),f.removeEventListener("copy",F),u.removeEventListener("paste",E,!0),u.removeEventListener("focusout",C),f.removeEventListener("pointerdown",A,!0)}},[t]),(0,De.jsxs)("div",{ref:r,className:d?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,De.jsx)(e,{...n}),a!==null&&(0,De.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function ys(e,n){return ge(e)?n("attach.pasteBusy"):void 0}function bs(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let d=n.pathOf(s.file);d===""?a+=1:i.push(d)}i.length>0&&globalThis.navigator?.clipboard?.writeText(Yn("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function Kr(e,n,t,r,o){let i=n();if(Xn(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){Xn(i,e.attachments.map(l=>l.path).join(`
`));return}let d=(i.attachments??[]).map(l=>t.pathOf(l.file)).filter(l=>l!==""),{accepted:c}=jr(e.attachments,d);c.length!==0&&(async()=>{let l=[],p=[],h=0;for(let u of c){let f=await ws(a,s,u);f.kind==="file"?l.push(f.file):f.kind==="mention"?p.push(f.mention):h+=1}let y=n();p.length>0&&Xn(y,p.join(" ")),l.length>0&&y.onAddFiles?.(l),h>0&&r(o("attach.pasteMissing",{count:String(h)})),p.length>0&&r(o("attach.pasteReferenced",{count:String(p.length)}))})()}function Xn(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function ws(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Ve(t.path)}:{kind:"missing"}}function vs(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var Ss="better.focusComposer",ks=Object.freeze(["focus input","focus composer","message input"]),Ye="command.focusComposer",xs=Object.freeze(["page","editable","terminal"]),Es=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Cs="[data-composer-input], [role='textbox'][aria-multiline='true']";function Jr(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Cs)!=null}function Qn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var Yr=e=>typeof e=="string"&&e!==""?e:void 0;function Je(e){let t=Qn(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return Yr(t.key);let r=Qn(e,"sessions");return Yr(r?.list?.getSnapshot?.()?.current)}function Xr(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=Qn(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Rs(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Ls(e,n){return{id:Ss,label:n,aliases:ks,defaults:Es,regions:xs,modals:[],resolve:Rs(e)}}function Qr(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ls(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var Zr=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Ye]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","continue.menuAria":"\u8BBE\u5B9A\u5B9A\u65F6\u7EE7\u7EED","continue.schedule":"\u5B9A\u65F6\u7EE7\u7EED","continue.hours":"\u5C0F\u65F6","continue.minutes":"\u5206\u949F","continue.set":"\u8BBE\u5B9A","continue.scheduling":"\u8BBE\u5B9A\u4E2D\u2026","continue.retryAfter":"\u6309\u5EFA\u8BAE\u65F6\u95F4","continue.scheduled":"\u5DF2\u8BBE\u5B9A","continue.scheduleFailed":"\u5B9A\u65F6\u7EE7\u7EED\u8BBE\u5B9A\u5931\u8D25","continue.invalidDelay":"\u8BF7\u586B\u5199\u6709\u6548\u7684\u5C0F\u65F6\u6216\u5206\u949F","continue.taskTitle":"\u7EE7\u7EED\u672C\u4F1A\u8BDD","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002","input.nav":"\u8F93\u5165","input.heading":"\u8F93\u5165","input.triggerSwitch":"\u8F93\u5165\u89E6\u53D1\u65F6\u5207\u82F1\u6587","input.triggerSwitchHint":"\u6253\u51FA / \u6216 @ \u8BA9\u83DC\u5355\u5F00\u51FA\u65F6\uFF0C\u628A\u7CFB\u7EDF\u8F93\u5165\u6CD5\u5207\u5230\u82F1\u6587\uFF0C\u6309 Esc\u3001\u79BB\u5F00\u8F93\u5165\u6846\u3001\u5207\u6362\u7A97\u53E3\u6216\u53D1\u5B8C\u6D88\u606F\u65F6\u8FD8\u539F\u3002\u9700\u8981 macOS \u4E0E im-select\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Ye]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","continue.menuAria":"Schedule a later resume","continue.schedule":"Schedule a resume","continue.hours":"Hours","continue.minutes":"Minutes","continue.set":"Set","continue.scheduling":"Scheduling\u2026","continue.retryAfter":"Use suggested time","continue.scheduled":"Scheduled","continue.scheduleFailed":"Could not schedule the resume","continue.invalidDelay":"Enter a valid hour or minute","continue.taskTitle":"Resume this conversation","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen.","input.nav":"Input","input.heading":"Input","input.triggerSwitch":"Switch to English when a trigger opens","input.triggerSwitchHint":"When typing / or @ opens the trigger menu, the system input method moves to English and comes back when you press Escape, leave the input box, switch windows, or finish sending a message. Needs macOS and im-select."}});var eo="dsh-better-effort",Ts=`
.dshBetter_badges {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-left: 4px;
}
.dshBetter_badgeChip {
  font: inherit;
  font-size: 10px;
  line-height: 1;
  padding: 2px 5px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  white-space: nowrap;
}
.dshBetter_badgeChip:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dshBetter_badgeChipOn {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  /* The active row's own background is the same fill this chip uses, so the
     pointed level needs a stroke to stay readable against it. A shadow draws
     outside the box: no layout shift, and the border token keeps both themes. */
  box-shadow: 0 0 0 1px var(--dsw-alias-border-l1);
}
.dshBetter_badgeChip:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* The rail host exists to give the notice a positioning context and the rail a
   wrapper. With attachments it must add no spacing of its own: the composer card
   is a flex column with a 12px gap, so the wrapper simply stands in for the rail
   div that was the flex item before. */
.dshBetter_railHost {
  position: relative;
  min-width: 0;
}

/* While the draft has no attachments the host generates no box at all, so the
   card's flex layout is exactly what it was before this plugin: an empty wrapper
   would otherwise claim a gap slot and push the editor down. */
.dshBetter_railHostEmpty {
  display: contents;
}

/* A selected attachment is drawn as a ring on the attachment's own surface \u2014
   the thumbnail button for an image, the card for a file \u2014 never as a restyle:
   the shell keeps its markup, radius and hover states, and an outline reflows
   nothing when the mark appears or disappears.

   Inset, not around: the rail's track is overflow-x auto / overflow-y hidden and
   exactly as tall as its items, so anything painted outside an item is clipped
   away on the top and bottom edges and the mark reads as broken. Drawing inside
   keeps all four edges, and the element's own border radius keeps the ring
   concentric with the shape it belongs to.

   The mark is on the inner element rather than the rail item wrapper because a
   file card paints an opaque background over the wrapper's box: an inset ring on
   the wrapper is drawn underneath the card and never appears.

   The accent is state-business-primary because that is the token this theme
   actually populates with the product accent \u2014 it is the send button's own fill.
   brand-primary reads like the accent by name but resolves to the ink colour
   here, which would draw a black ring. */
[data-dsh-better-attach-selected] {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4176e6);
  outline-offset: -2px;
}

/* Floats above the rail rather than joining the card's column, so a notice can
   never shift the editor while it is on screen. */
.dshBetter_attachNotice {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 10px;
  z-index: 4;
  max-width: min(420px, 100%);
  padding: 6px 10px;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-specific-input-major);
  box-shadow: var(--dsw-elevation-panel);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  pointer-events: none;
}
`;function no(e){if(e===void 0)return()=>{};if(e.getElementById(eo)!==null)return()=>{};let n=e.createElement("style");return n.id=eo,n.textContent=Ts,e.head.append(n),()=>{n.remove()}}var oo="dsh-better.layout-widths",Me=Object.freeze({sidebar:null,rightbar:null});function io(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function gn(e){if(e===void 0)return Me;let n;try{n=e.getItem(oo)}catch{return Me}if(n===null||n==="")return Me;let t;try{t=JSON.parse(n)}catch{return Me}if(typeof t!="object"||t===null||Array.isArray(t))return Me;let r=t;return{sidebar:to(r.sidebar),rightbar:to(r.rightbar)}}function ao(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(oo,JSON.stringify(t))}catch{}}function to(e){return io(e)?Math.round(e):null}function so(e){if(typeof e!="string")return Me;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:ro(n[0]),rightbar:ro(n[2])}}function ro(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return io(t)?Math.round(t):null}function lo(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function uo(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function co(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var As="[data-shell-bottom]",Is="[data-side]",Ps="data-better-floatbar",Os="[data-sidebar-right-panel]",Ns='[class*="_sidebarCol"]',_s='[class*="_rightbarCol"]',Ds=600;function Ms(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function po(e,n){let t=Ms(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of co(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function fo(e){return e.querySelector(As)?.parentElement??null}function Fs(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=so(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??Zn(e.querySelector(Ns)),rightbar:Ws(e)??(r?null:o.rightbar??Zn(e.querySelector(_s)))}}function Ws(e){return e.hasAttribute(Ps)?Zn(e.querySelector(Os)):null}function Zn(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function go(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,d=()=>n.defaultView,c=()=>(r!==null&&r.isConnected||(r=fo(n)),r),l=()=>{let g=c();return g===null?null:Fs(g,d())},p=g=>{let m=g?.getAttribute("data-side");return m==="sidebar"||m==="rightbar"?m:null},h=g=>{let m=l();if(m===null)return;let v=lo(g.before,m,g.side);v.sidebar===void 0&&v.rightbar===void 0||ao(t,uo(gn(t),v))},y=g=>{if(s!==null)return;let m=g.target,v=typeof m?.closest=="function"?m.closest(Is):null;if(v===null)return;let x=l();x!==null&&(s={side:p(v),before:x})},u=()=>{let g=s;if(s=null,g===null)return;let m=d()?.requestAnimationFrame;if(m===void 0){h(g);return}m.call(d(),()=>h(g))},f=()=>{if(o=null,a)return;let g=fo(n);if(g!==null){r=g;return}if(i>=Ds)return;i+=1;let m=d()?.requestAnimationFrame;m!==void 0&&(o=m.call(d(),f))};return{attach(){a=!1,i=0;let g=d();return g?.addEventListener("pointerdown",y,!0),g?.addEventListener("pointerup",u,!0),g?.addEventListener("pointercancel",u,!0),f(),()=>{a=!0,s=null,r=null,g?.removeEventListener("pointerdown",y,!0),g?.removeEventListener("pointerup",u,!0),g?.removeEventListener("pointercancel",u,!0),o!==null&&g?.cancelAnimationFrame(o),o=null}}}}var mo="dsh-better.panel-grow",Fe=Object.freeze({expandWindow:!0}),Hs=2;function mn(e){if(e===void 0)return Fe;let n;try{n=e.getItem(mo)}catch{return Fe}if(n===null||n==="")return Fe;let t;try{t=JSON.parse(n)}catch{return Fe}if(typeof t!="object"||t===null||Array.isArray(t))return Fe;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:Fe}function ho(e,n){if(e!==void 0)try{e.setItem(mo,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function yo(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=Bs(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function bo(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>Hs?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function Bs(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var hn=require("react"),j=require("react/jsx-runtime");function Gs(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function vo(e){let n=Gs(e.translate),[t,r]=(0,hn.useState)(()=>e.float().float),[o,i]=(0,hn.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,hn.useState)(()=>e.grow().expandWindow);return(0,j.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,j.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,j.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,j.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,j.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:d=>{let c=d.target.checked;r(c),e.saveFloat({float:c})}})]}),(0,j.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,j.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,j.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,j.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:d=>{let c=d.target.checked;i(c),e.saveDismiss({dismissOnOutsideClick:c})}})]}),(0,j.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,j.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,j.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,j.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:d=>{let c=d.target.checked;s(c),e.saveGrow({expandWindow:c})}})]}),(0,j.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var Us=`
[data-testid="layout-section"] {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-better-layout-heading {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.dsh-better-layout-row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 12px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
}
.dsh-better-layout-row[data-disabled] {
  color: var(--dsw-alias-label-tertiary);
  cursor: default;
}
.dsh-better-layout-switch {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
.dsh-better-layout-switch:disabled {
  cursor: default;
}
.dsh-better-layout-hint {
  margin: 0;
  padding-top: 8px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-better-layout-row[data-disabled] + .dsh-better-layout-hint {
  opacity: 0.7;
}
`,wo="dsh-better/layout.css";function So(e){let n=`style[data-plugin-css=${JSON.stringify(wo)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=wo,t.textContent=Us,e.head.append(t),()=>{t.remove()}}var xo=require("react"),me=require("react/jsx-runtime");function $s(e){return{heading:e("input.heading"),triggerSwitch:e("input.triggerSwitch"),triggerSwitchHint:e("input.triggerSwitchHint")}}function Eo(e){let n=$s(e.translate),[t,r]=(0,xo.useState)(()=>e.enabled);return(0,me.jsxs)("section",{className:"dsh-better-input-page","data-testid":"input-section",children:[(0,me.jsx)("h2",{className:"dsh-better-input-heading",children:n.heading}),(0,me.jsxs)("label",{className:"dsh-better-input-row",children:[(0,me.jsx)("span",{className:"dsh-better-input-title",children:n.triggerSwitch}),(0,me.jsx)("input",{type:"checkbox",className:"dsh-better-input-switch","data-testid":"ime-switch",checked:t,onChange:o=>{let i=o.target.checked;r(i),e.saveEnabled(i)}})]}),(0,me.jsx)("p",{className:"dsh-better-input-hint","data-testid":"ime-switch-hint",children:n.triggerSwitchHint})]})}var zs=`
[data-testid="input-section"] {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-better-input-heading {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.dsh-better-input-row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 12px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
}
.dsh-better-input-switch {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
.dsh-better-input-hint {
  margin: 0;
  padding-top: 8px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
`,ko="dsh-better/input.css";function Co(e){let n=`style[data-plugin-css=${JSON.stringify(ko)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=ko,t.textContent=zs,e.head.append(t),()=>{t.remove()}}var qs="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",js="[data-sidebar-right-panel]",Ks="[data-rightbar-col]",ke="data-better-panel-grow",Ro="dsh-better-panel-grow",Vs=`
[${ke}] { transition: none !important; }
[${ke}] [data-side] { transition: none !important; }
[${ke}] [data-dockkit-host="dock"],
[${ke}] [data-dockkit-empty],
[${ke}] [data-dockkit-divider] { transition: none !important; }
`.trim(),et=Symbol.for("dsh-better.panel-grow");function Io(e){let{layout:n,window:t,document:r}=e;if(Lo(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,d,c=!1,l=(y,u)=>{o.call(n,y,u),a=u;try{let f=r.documentElement.dataset.fullscreen==="true",g=Ys(r),m=yo({enabled:mn(e.storage).expandWindow,desktop:e.desktop,track:y,fullscreen:f||u,panelWidth:g,geometry:To(t),growth:s});Ao(t,m.action),s=m.growth,m.reason==="grown"&&d===void 0?d=Js(r):m.reason==="disabled"&&(d?.(),d=void 0)}catch{}},p=()=>{i.call(n);try{let y=r.documentElement.dataset.fullscreen==="true",u=bo({desktop:e.desktop,fullscreen:y||a,geometry:To(t),growth:s});Ao(t,u.action),s=u.growth}catch{}};return n.openRightbar=l,n.closeRightbar=p,Object.defineProperty(n,et,{value:{open:l,close:p},enumerable:!1,configurable:!0}),()=>{c||(c=!0,s=null,d?.(),d=void 0,n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===p&&(n.closeRightbar=i),Lo(n)?.open===l&&Reflect.deleteProperty(n,et))}}function Lo(e){let n=e[et];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function Ys(e){let t=(e.querySelector(qs)??e.querySelector(js))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function To(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function Ao(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function Js(e){let n=e.querySelector(Ks)?.parentElement;if(!(!n||n.setAttribute===void 0))return Xs(e),n.setAttribute(ke,""),()=>n.removeAttribute?.(ke)}function Xs(e){if(e.getElementById?.(Ro)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Ro,n.textContent=Vs,e.head.appendChild(n))}var No="dsh.float-dismiss",We=Object.freeze({dismissOnOutsideClick:!0});function yn(e){if(e===void 0)return We;let n;try{n=e.getItem(No)}catch{return We}if(n===null||n==="")return We;let t;try{t=JSON.parse(n)}catch{return We}if(typeof t!="object"||t===null||Array.isArray(t))return We;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:We}function _o(e,n){if(e!==void 0)try{e.setItem(No,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function Do(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!nt(e,Qs)}function nt(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var Po=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function Oo(e){let n=e;return n===null||typeof n!="object"||n.hidden===!0||typeof n.getAttribute=="function"&&n.getAttribute("aria-hidden")==="true"?!1:typeof n.checkVisibility=="function"?n.checkVisibility():typeof n.getClientRects=="function"?n.getClientRects().length>0:!0}function Mo(e){if(typeof e.querySelectorAll=="function")return Array.from(e.querySelectorAll(Po)).some(Oo);let n=e.querySelector(Po);return n!==null&&Oo(n)}var Qs=["[data-dsh-float-surface]","[data-side]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var Fo="dsh-better.sidebar-float",He=Object.freeze({float:!0});function xe(e){if(e===void 0)return He;let n;try{n=e.getItem(Fo)}catch{return He}if(n===null||n==="")return He;let t;try{t=JSON.parse(n)}catch{return He}if(typeof t!="object"||t===null||Array.isArray(t))return He;let r=t.float;return typeof r=="boolean"?{float:r}:He}function Wo(e,n){if(e!==void 0)try{e.setItem(Fo,JSON.stringify({float:n.float}))}catch{}}var Uo="[data-rightbar-col]",bn="[data-sidebar-right-panel][data-sidebar-right-open]",Xe="data-better-floatbar",Ho="dsh-better-sidebar-float",Bo="[data-sidebar-right-toggle]",ot="data-dsh-float-surface",Zs="[data-sidebar-right-panel]["+ot+"]",ed=`
[${Xe}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${Xe}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
  margin: 10px 10px 10px 0;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-base);
  box-shadow: var(--dsw-elevation-prominent);
  overflow: hidden;
}
/* The docking kit draws a 1px left border on the first pane: in the native
   column that edge is the panel's own edge, but inside the card it reads as a
   second frame 10px in. The card already draws that edge. */
[${Xe}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
`.trim(),rt=Symbol.for("dsh-better.sidebar-float");function $o(e){let{layout:n,document:t,storage:r}=e;if(Go(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=u=>{xe(r).float&&yn(r).dismissOnOutsideClick&&t.querySelector(bn)!==null&&(nt(u.target,"[data-sidebar-right-expand]")||Do(u.target)&&t.querySelector(Bo)?.click?.())},d=t.defaultView??t;d.addEventListener?.("pointerdown",s,!0);let c=u=>{u.key==="Escape"&&(u.defaultPrevented===!0||u.isComposing===!0||xe(r).float&&t.querySelector(bn)!==null&&(Mo(t)||(u.preventDefault?.(),u.stopPropagation?.(),t.querySelector(Bo)?.click?.())))};d.addEventListener?.("keydown",c,!0);let l=(u,f)=>{let g=xe(r).float;o.call(n,g?!1:u,f),g?nd(t):tt(t)},p=()=>{i.call(n),tt(t)};n.openRightbar=l,n.closeRightbar=p,Object.defineProperty(n,rt,{value:{open:l,close:p},enumerable:!1,configurable:!0});let y=t.querySelector(bn);return y!==null&&xe(r).float&&l(!1,y.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,tt(t),d.removeEventListener?.("pointerdown",s,!0),d.removeEventListener?.("keydown",c,!0),n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===p&&(n.closeRightbar=i),Go(n)?.open===l&&Reflect.deleteProperty(n,rt))}}function Go(e){let n=e[rt];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function nd(e){let n=e.querySelector(Uo)?.parentElement;n!=null&&(td(e),n.setAttribute?.(Xe,""),e.querySelector(bn)?.setAttribute?.(ot,""))}function tt(e){e.querySelector(Uo)?.parentElement?.removeAttribute?.(Xe),e.querySelector(Zs)?.removeAttribute?.(ot)}function td(e){if(e.getElementById?.(Ho)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Ho,n.textContent=ed,e.head.appendChild(n))}var zo="sessionCompaction";var qo="dsh-better-compaction",it="dshBetter_compactionStat",rd=`
.${it} {
  flex: none;
  display: inline-flex;
  align-items: center;
  order: 1;
  color: var(--dsw-alias-label-tertiary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: default;
}

`;function jo(e){if(e===void 0)return()=>{};if(e.getElementById(qo)!==null)return()=>{};let n=e.createElement("style");return n.id=qo,n.textContent=rd,e.head.append(n),()=>{n.remove()}}var Vo=require("react/jsx-runtime");function od(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function id(){}function Ko({useProjection:e,t:n}){let r=od((e??id)(zo),n);return r===null?null:(0,Vo.jsx)("span",{className:it,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var at="conversation.composer.dock",Yo="better-compaction";var Q=require("react");var wn="continue",dt="conversation.chat.turnTail",Jo="better-continue";var ad=new Set(["aborted","interrupted"]),Xo=new Set(["RATE_LIMIT","QUOTA","ACCOUNT_QUOTA"]);function Qo(e){let n=e.end?.reason,t=n?.kind,r=t!==void 0&&ad.has(t),o=n?.error?.code,i=t==="error"&&typeof o=="string"&&Xo.has(o);return!r&&!i?!1:e.latest&&!e.pending}function vn(e){let n=e?.reason?.error?.providerRetryAfterMs;return typeof n!="number"||!Number.isFinite(n)?null:st(n)}var sd=10080*60*1e3;function st(e){return Math.max(1,Math.ceil(e/6e4))*60}var dd=/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/u;function ld(e){if(typeof e!="string")return null;let n=dd.exec(e);if(n===null)return null;let[,t,r,o,i,a,s]=n;if(t===void 0||r===void 0||o===void 0||i===void 0||a===void 0)return null;let d=[t,r,o,i,a,s??"0"].map(Number),[c,l,p,h,y,u]=d;if(c===void 0||l===void 0||p===void 0||h===void 0||y===void 0||u===void 0)return null;let f=new Date(c,l-1,p,h,y,u);return f.getFullYear()===c&&f.getMonth()===l-1&&f.getDate()===p&&f.getHours()===h&&f.getMinutes()===y&&f.getSeconds()===u?f.getTime():null}function ud(e){if(e!==void 0)for(let n=e.length-1;n>=0;n-=1){let t=e[n]?.attempts;if(!(t===void 0||t.length===0))return t[t.length-1]}}function Zo(e,n){let t=ud(e)?.failure,r=t?.code;if(typeof r!="string"||!Xo.has(r))return null;let o=t?.providerRetryAfterMs;if(typeof o=="number"&&Number.isFinite(o))return st(o);let i=ld(t?.message);if(i===null)return null;let a=i-n;return a<=0||a>sd?null:st(a)}function ni(e,n){if(!Number.isFinite(e)||!Number.isFinite(n)||e<0||n<0)return null;let t=e*3600+n*60;return t>0?t:null}function cd(e,n,t){return{title:t,prompt:wn,timing:{kind:"after",after_seconds:n},target:{kind:"session",sessionId:e}}}function fd(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}function ei(e){return e instanceof Error&&e.message.trim()?e.message:typeof e=="string"&&e.trim()?e:"\u5BBF\u4E3B\u672A\u7ED9\u51FA\u539F\u56E0"}async function ti(e,n,t,r){let o=cd(n,t,r),i;try{i=await e.create(o)}catch(a){throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${ei(a)}`)}if(fd(i))throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${ei(i.error)}`)}var ri="dsh-better-continue",Ce="dshBetter_continue",lt="dshBetter_continueStandalone",ut="dshBetter_continueRow",Ee="dshBetter_continueMenu",ct="dshBetter_continueError",Sn="dshBetter_continueSchedule",ft="dshBetter_continueScheduleFields",kn="dshBetter_continueScheduleField",Qe="dshBetter_continueScheduleInput",pt="dshBetter_continueScheduleActions",Re="dshBetter_continueScheduleAction",gt="dshBetter_continueScheduleError",mt="dshBetter_continueScheduleStatus",pd=`
.${ut} {
  position: relative;
  align-self: flex-end;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
}

.${Ce} {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  font: inherit;
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px) 0 0 var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

/* The left-only radius above exists to meet the arrow. On hosts without a
   schedule action the button stands alone, so every corner rounds off. It sits
   after the paired-shape rule because the two selectors share specificity. */
.${lt} {
  border-radius: var(--dsw-radius-sm, 6px);
}

.${Ce}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${Ce}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${Ce}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${Ee} {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  margin-left: -1px;
  font: inherit;
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 0 var(--dsw-radius-sm, 6px) var(--dsw-radius-sm, 6px) 0;
  cursor: pointer;
}

.${Ee}:hover:not(:disabled),
.${Ee}[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${Ee}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Ee}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${ct} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}

/* Opaque on purpose: the panel floats over arbitrary transcript content. The
   skin may publish layer-2 as a translucent ground colour, so the solid twin
   pins alpha 1 while keeping the hue the skin chose. */
.${Sn} {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  z-index: 60;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 220px;
  max-width: min(320px, calc(100vw - 24px));
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  animation: dshBetterContinuePanelIn 120ms ease-out;
}

@keyframes dshBetterContinuePanelIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .${Sn} {
    animation: none;
  }
}

.${ft} {
  display: flex;
  gap: 8px;
}

.${kn} {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  color: var(--dsw-alias-label-secondary);
}

.${Qe} {
  box-sizing: border-box;
  width: 100%;
  padding: 2px 6px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
}

.${Qe}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${pt} {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.${Re} {
  padding: 2px 8px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
}

.${Re}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.${Re}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Re}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${gt} {
  color: var(--dsw-alias-state-business-primary);
}

.${mt} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function oi(e){if(e===void 0)return()=>{};if(e.getElementById(ri)!==null)return()=>{};let n=e.createElement("style");return n.id=ri,n.textContent=pd,e.head.append(n),()=>{n.remove()}}var H=require("react/jsx-runtime"),gd="model-retry",ii=[];function md(e){return e instanceof Error?e.message:String(e)}function hd(e,n){return e.length>0&&e[e.length-1]===n}function ht(){}function ai(e){return e.trim()===""?Number.NaN:Number(e)}function yd({t:e,hours:n=1,minutes:t=0,retryAfterSeconds:r=null,busy:o=!1,error:i=null,onHoursChange:a=()=>{},onMinutesChange:s=()=>{},onSubmit:d=()=>{},onRetryAfter:c=()=>{}}){let l=typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;return(0,H.jsxs)("div",{className:Sn,"data-testid":"better-continue-schedule",role:"group","aria-label":e("continue.schedule"),children:[(0,H.jsxs)("div",{className:ft,children:[(0,H.jsxs)("label",{className:kn,children:[(0,H.jsx)("span",{children:e("continue.hours")}),(0,H.jsx)("input",{className:Qe,"data-testid":"better-continue-hours",type:"number",min:"0",step:"1",value:n,"aria-label":e("continue.hours"),onChange:p=>a(ai(p.currentTarget.value))})]}),(0,H.jsxs)("label",{className:kn,children:[(0,H.jsx)("span",{children:e("continue.minutes")}),(0,H.jsx)("input",{className:Qe,"data-testid":"better-continue-minutes",type:"number",min:"0",step:"1",value:t,"aria-label":e("continue.minutes"),onChange:p=>s(ai(p.currentTarget.value))})]})]}),(0,H.jsxs)("div",{className:pt,children:[(0,H.jsx)("button",{type:"button",className:Re,"data-testid":"better-continue-schedule-submit",disabled:o,onClick:d,children:e(o?"continue.scheduling":"continue.set")}),l===null?null:(0,H.jsx)("button",{type:"button",className:Re,"data-testid":"better-continue-retry-after",disabled:o,onClick:c,children:e("continue.retryAfter")})]}),i===null?null:(0,H.jsx)("span",{className:gt,role:"alert",children:i})]})}function si({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a,scheduleContinue:s,retryAfterSeconds:d}){let c=t??ht,l=r??ht,p=o??ht,h=c(M=>M),y=l(M=>M),u=p(M=>M),[f,g]=(0,Q.useState)(!1),[m,v]=(0,Q.useState)(null),[x,R]=(0,Q.useState)(!1),[A,F]=(0,Q.useState)(1),[E,C]=(0,Q.useState)(0),[b,I]=(0,Q.useState)(!1),[_,D]=(0,Q.useState)(null),[V,Y]=(0,Q.useState)(!1),W=(0,Q.useRef)(null),J=e===void 0?ii:h?.nodes?.turnDataSource?.(e.turn,gd)?.getSnapshot()??ii;(0,Q.useEffect)(()=>{if(!x||typeof document>"u")return;let M=se=>{se.key==="Escape"&&R(!1)},re=se=>{let ce=W.current;ce!==null&&se.target instanceof Node&&!ce.contains(se.target)&&R(!1)};return document.addEventListener("keydown",M),document.addEventListener("pointerdown",re),()=>{document.removeEventListener("keydown",M),document.removeEventListener("pointerdown",re)}},[x]);let ie=e!==void 0&&hd(h?.timeline.turnOrder??[],e.turn),we=(y?.pendingSubmissions?.length??0)>0||ge(u?.phase);if(e===void 0||n===void 0||a===void 0||i===void 0||!Qo({end:e.end?.data,latest:ie,pending:we}))return null;let k=d??vn(e.end?.data)??Zo(J,Date.now()),P=typeof k=="number"&&Number.isFinite(k)&&k>0?k:null,T=s,U=T===void 0?`${Ce} ${lt}`:Ce,z=()=>{g(!0),v(null),a(n).catch(M=>{g(!1),v(md(M))})},ae=()=>{R(M=>!M),D(null),Y(!1)},te=()=>{P!==null&&(F(Math.floor(P/3600)),C(Math.floor(P%3600/60)))},ze=()=>{let M=ni(A,E);if(M===null){D(i("continue.invalidDelay"));return}T===void 0||b||(I(!0),D(null),T(n,M).then(()=>{I(!1),R(!1),Y(!0)}).catch(()=>{I(!1),D(i("continue.scheduleFailed"))}))};return(0,H.jsxs)("div",{className:ut,ref:W,children:[(0,H.jsx)("button",{type:"button",className:U,"data-testid":"better-continue",disabled:f,onClick:z,children:i(f?"continue.sending":"continue.label")}),T===void 0?null:(0,H.jsx)("button",{type:"button",className:Ee,"data-testid":"better-continue-menu","aria-expanded":x,"aria-haspopup":"dialog","aria-label":i("continue.menuAria"),onClick:ae,children:"\u25BE"}),x&&T!==void 0?(0,H.jsx)(yd,{t:i,hours:A,minutes:E,retryAfterSeconds:P,busy:b,error:_,onHoursChange:F,onMinutesChange:C,onSubmit:ze,onRetryAfter:te}):null,m===null?null:(0,H.jsx)("span",{className:ct,role:"alert",children:m}),V&&!x?(0,H.jsx)("span",{className:mt,role:"status",children:i("continue.scheduled")}):null]})}var di="dsh-better-settings-surface",bd='[data-shortcut-modal="settings"]',wd=`
${bd} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function li(e){if(e===void 0)return()=>{};if(e.getElementById(di)!==null)return()=>{};let n=e.createElement("style");return n.id=di,n.textContent=wd,e.head.append(n),()=>{n.remove()}}var vd="/better/api/image-path";async function ui(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var Sd=/^(?:blob:|data:|https?:)/iu;async function yt(e,n=bt()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!Sd.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function bt(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:ui,lookup:async e=>{try{let n=await fetch(`${vd}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function wt(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var ci="dsh-better-image-attachment",Ze="dshBetter_imageRef",kd=`
.${Ze} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${Ze} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${Ze} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;function fi(e){if(e===void 0)return()=>{};if(e.getElementById(ci)!==null)return()=>{};let n=e.createElement("style");return n.id=ci,n.textContent=kd,e.head.append(n),()=>n.remove()}var en=require("react/jsx-runtime");function pi(e){return(0,en.jsxs)("span",{className:Ze,title:e.raw,children:[(0,en.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,en.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var Be=require("react/jsx-runtime"),vt="better.image.reference";function gi(){return(0,Be.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,Be.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,Be.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,Be.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var hi="lionad.image",xd="@",St="better.image-attachment",Ed="reference";function Cd(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function yi(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var Rd=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function bi(e){return Rd.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function Ld(e,n){let t=bi(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function Td(e,n,t=e,r=o=>o){let o=n?.trim()||yi(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:Ld(e,r),...bi(e)===void 0?{appearance:"file"}:{},text:Ve(e),ref:JSON.stringify(i)}}function wi(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:yi(t.path)}}function vi(e){let n=wi(e);return n===void 0?`@${e}`:Ve(n.path)}function Ad(e){return Promise.resolve(vi(e))}function Id(e,n){let t={source:hi,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function Pd(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=Td(Cd(t,n.cwdOf(r)),e.name,t,n.translate);return Id({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,d)=>o.insertReference?.(s,d)??!1,insertText:(s,d)=>o.actions?.insertText?.(s,d)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var Od=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function Nd(e=()=>!1){return{trigger:xd,name:hi,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:vi,serialize:Ad},openReference(n,t){let r=wi(t.ref);if(r===void 0||!Od.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var mi=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function _d(e){return{id:St,order:20,match(n,t){mi.lastIndex=t;let r=mi.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:St,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function Dd(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function Md(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function Fd(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:Dd(r,"conversation")?.input?.for?.(r)}catch{return}}function Si(e,n){let t=n.pathDeps??bt(),r=!1,o=e.inject?.(["inputTriggers"],l=>{l.inputTriggers!==void 0&&l.effect(()=>{let p=l.inputTriggers.registerSource(Nd(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,p()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],l=>{let p=l.uiConversation?.userText;p!==void 0&&l.effect(()=>p.register(_d(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:St,priority:100},pi)),d=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:vt},gi)),c=e.inject?.(["contextMenus"],l=>{l.contextMenus!==void 0&&l.effect(()=>l.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:p=>p.path===void 0&&/^https?:/iu.test(p.url)?[]:[{id:Ed,label:n.translate("image.reference"),icon:{key:vt},run:async()=>{await Pd(p,{translate:n.translate,resolvePath:h=>yt(h,t),currentSessionId:n.currentSessionId,cwdOf:h=>Md(e,h),inputFor:h=>Fd(e,h),canInsertReference:()=>r,notify:h=>l.contextMenus.notify(h)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),d?.(),c?.()}}var kt="dsh-better-link-hover",oe="dshBetter_linkHover",xn="dshBetter_linkHoverAddress",Ge="dshBetter_linkHoverCopy",ki=`
.${oe} {
  position: fixed;
  /* Above the shell's popovers (40s and 50s) and level with this package's
     skill panels (60), which never show at the same time as this one. */
  z-index: 60;
  display: flex;
  gap: 8px;
  align-items: flex-start;
  box-sizing: border-box;
  /* The width ceiling is the whole responsive story: 480px is where a long url
     lands on two or three lines, and the viewport term keeps a 24px gutter on a
     phone. Below that the panel simply shrinks. */
  width: max-content;
  max-width: min(480px, calc(100vw - 24px));
  padding: 8px 10px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  border-radius: var(--dsw-radius-md, 12px);
  /* Opaque on purpose: the panel floats over arbitrary transcript content and
     must not pick it up through a translucent fill. Layer-2 is opaque on a stock
     theme; a skin may publish it as a translucent ground colour so its picture
     shows through the shell's panels, so the solid twin restores alpha 1 while
     keeping the skin's hue. A browser without relative-colour syntax drops it
     and keeps the previous declaration. */
  background: var(--dsw-alias-bg-layer-2, #ffffff);
  background: rgb(from var(--dsw-alias-bg-layer-2, #ffffff) r g b / 1);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  animation: dshBetterLinkHoverIn 120ms ease-out;
}
/*
 * The panel is placed 8px off the link. That strip is not the panel, so a
 * pointer crossing it fires mouseout with the transcript as the destination
 * and the panel used to close before the copy button could be reached.
 * These two pads belong to the panel for hit testing only: one reaches up
 * toward a link above, one reaches down toward a link the panel flipped over.
 * They are invisible and wider than the gap, so the pointer never has to
 * cross a dead pixel to get to the button.
 */
.${oe}::before,
.${oe}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${oe}::before {
  top: -20px;
}
.${oe}::after {
  bottom: -20px;
}
.${oe}[hidden] {
  display: none;
}
.${xn} {
  flex: 1 1 auto;
  min-width: 0;
  /* A url has no spaces to break at, so the only thing that keeps a 300
     character address inside the panel is breaking anywhere. */
  overflow-wrap: anywhere;
  word-break: break-word;
  font-family: var(--dsw-font-mono, ui-monospace, monospace);
  font-size: 11px;
  line-height: 16px;
  user-select: text;
}
.${Ge} {
  /* Never shrinks: the button is the panel's one action, and a long address
     must not squeeze it off the row. */
  flex: none;
  align-self: flex-start;
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.12));
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  white-space: nowrap;
  cursor: pointer;
}
.${Ge}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${Ge}:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 1px;
}
@keyframes dshBetterLinkHoverIn {
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .${oe} {
    animation: none;
  }
}
`;function xi(e){if(e===void 0)return()=>{};if(e.getElementById(kt)!==null)return()=>{};let n=e.createElement("style");return n.id=kt,n.textContent=ki,e.head.append(n),()=>{n.remove()}}var Wd=1200,Hd=300,Ei=8,Le=8,Bd='[data-slot="conversation.chat.flow"], [data-message-bubble]';function Gd(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function Ud(e,n,t){let r=Math.max(Le,Math.min(e.left,t.width-Le-n.width)),o=e.bottom+Ei,i=e.top-Ei-n.height,a=t.height-Le*2,s;return n.height<=a&&o+n.height<=t.height-Le?s=o:n.height<=a&&i>=Le?s=i:s=Math.max(Le,Math.min(o,t.height-Le-n.height)),{left:r,top:s}}async function $d(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return zd(e,n)}function zd(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function Ci(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=xi(e),o=null,i=null,a=null,s=null,d=null,c=null,l=()=>{c!==null&&(clearTimeout(c),c=null)},p=()=>{if(o!==null)return o;let E=e.createElement("div");E.className=oe,E.setAttribute("role","tooltip"),E.hidden=!0;let C=e.createElement("span");C.className=xn;let b=e.createElement("button");return b.className=Ge,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",I=>{I.preventDefault(),I.stopPropagation();let _=s?.href;_!==void 0&&$d(_,e).then(D=>{b.textContent=n.translate(D?"link.copied":"link.copyFailed"),d!==null&&clearTimeout(d),d=setTimeout(()=>{d=null,b.textContent=n.translate("link.copy")},Wd)})}),E.append(C,b),e.body.append(E),o=E,i=C,a=b,E},h=E=>{let C=p(),b=E.getBoundingClientRect(),I=C.getBoundingClientRect(),_=Ud({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:I.width,height:I.height},{width:t.innerWidth,height:t.innerHeight});C.style.left=`${_.left}px`,C.style.top=`${_.top}px`},y=()=>{s=null,l(),d!==null&&(clearTimeout(d),d=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},u=(E,C)=>{let b=p();s={anchor:E,href:C},i!==null&&(i.textContent=C),b.hidden=!1,h(E)},f=E=>{if(!(E instanceof t.Element))return;let C=E.closest("a");if(C===null||C.closest(Bd)===null)return;let b=C.getAttribute("href");if(b!==null&&Gd(b))return{anchor:C,href:b.trim()}},g=E=>o!==null&&E instanceof t.Node&&o.contains(E),m=E=>{if(g(E.target)){l();return}let C=f(E.target);C!==void 0&&(l(),u(C.anchor,C.href))},v=E=>{if(s===null)return;let C=E.relatedTarget;if(g(C)||C instanceof t.Node&&s.anchor.contains(C))return;let b=E.target;if(b instanceof t.Node){if(s.anchor.contains(b)){l(),c=setTimeout(()=>{c=null,y()},Hd);return}g(b)&&y()}},x=E=>{let C=f(E.target);C!==void 0&&u(C.anchor,C.href)},R=E=>{if(s===null)return;let C=E.relatedTarget;g(C)||C instanceof t.Node&&s.anchor.contains(C)||y()},A=E=>{E.key==="Escape"&&s!==null&&y()},F=E=>{g(E.target)||y()};return e.addEventListener("mouseover",m,!0),e.addEventListener("mouseout",v,!0),e.addEventListener("focusin",x,!0),e.addEventListener("focusout",R,!0),e.addEventListener("keydown",A,!0),e.addEventListener("scroll",F,!0),()=>{e.removeEventListener("mouseover",m,!0),e.removeEventListener("mouseout",v,!0),e.removeEventListener("focusin",x,!0),e.removeEventListener("focusout",R,!0),e.removeEventListener("keydown",A,!0),e.removeEventListener("scroll",F,!0),l(),d!==null&&(clearTimeout(d),d=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function xt(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Ri(e){if(e===void 0)return;let n=xt(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function qd(e,n){let t=xt(e.trim()),r=xt(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Li(e){let n=e.cwd,t=Ri(n)===void 0?e.workspacePath:n,r=Ri(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&qd(t,e.home)?"~":r}var Et="dsh-better-session-repo",he="data-better-repo",ye="data-better-rename",Ti=`
[${he}]::before {
  content: attr(${he}) " /";
  display: block;
  /* The box is exactly as wide as the word, up to the ceiling the shell gives its
     own crumbs (220px), and never shrinks: a long session title may ellipsise
     before the repository does. There is deliberately no floor here \u2014 a minimum
     width is a minimum *box*, so the one-character label (\`~\`) would print its
     word and then leave the rest of the box as a gap before the title. */
  flex: 0 0 auto;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  /* The shell's own crumb separators are caption-coloured at the same size; the
     word itself sits with the ancestors, which are tertiary. */
  color: var(--dsw-alias-label-tertiary, rgba(0, 0, 0, 0.5));
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  user-select: none;
}
[${ye}] {
  cursor: pointer;
  /* The header is the window's drag region on desktop. A crumb left inside it
     never receives a click at all: the window manager takes the press. Told
     apart by that attribute, the crumb becomes a normal web target again, and
     the empty space around it still drags the window. */
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  [${ye}]:hover {
    /* The same fill the shell gives its own clickable crumbs, so the affordance
       reads as native rather than as a second design. */
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  }
}
`;function Ct(e){if(e===void 0)return()=>{};if(e.getElementById(Et)!==null)return()=>{};let n=e.createElement("style");return n.id=Et,n.textContent=Ti,e.head.append(n),()=>{n.remove()}}var jd="[data-conversation-header-corner]",Kd='[class*="crumbCurrent"]';function Ai(e,n){let t=e.defaultView,r=e.documentElement,o=Ct(e),i,a,s,d,c=!1,l=()=>{a!==void 0&&(a.nav.removeAttribute(he),a.crumb?.removeAttribute(ye),a=void 0)},p=()=>{if(i!==void 0&&i.isConnected)return i;let x=(e.querySelector(jd)?.parentElement??null)?.querySelector("nav")??void 0;return i=x,x},h=()=>{if(c)return;let m=n.sessionId(),v=m===void 0?void 0:n.repoOf(m);if(v===void 0){l();return}let x=p();if(x===void 0){l();return}x.getAttribute(he)!==v&&x.setAttribute(he,v);let R=x.querySelector(Kd);(a?.nav!==x||a.crumb!==R)&&(a?.crumb?.removeAttribute(ye),R?.setAttribute(ye,""),a={nav:x,crumb:R})},y=()=>{if(!(c||s!==void 0||d!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,h()});return}d=setTimeout(()=>{d=void 0,h()},16)}},u=m=>{if(c||m.defaultPrevented||m.button!==0||m.metaKey||m.ctrlKey||m.shiftKey||m.altKey)return;let v=m.target;if(v===null||typeof v.closest!="function")return;let x=v.closest(`[${he}]`);if(x===null)return;let R=x.querySelector(`[${ye}]`);if(R===null||!(v===R||R.contains(v)))return;let A=n.sessionId();if(A===void 0)return;m.preventDefault();let F=n.titleOf(A)??R.textContent??"";Promise.resolve(n.requestRename(A,F)).catch(()=>!1)},f;r!=null&&typeof MutationObserver=="function"&&(f=new MutationObserver(y),f.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",u);let g=n.observe?.(y);return h(),()=>{c||(c=!0,f?.disconnect(),e.removeEventListener("click",u),g?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),d!==void 0&&clearTimeout(d),s=void 0,d=void 0,l(),i=void 0,o())}}var Vd="session.rename",Yd="/rename";function Rn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function Cn(e,n){if(!(e===null||typeof e!="object"))return e[n]}function Oi(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var En=e=>typeof e=="string"&&e!==""?e:void 0;function Ni(e){let n=Oi(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function _i(e){return Cn(Rn(e,"sessions"),"list")}function Ii(e){return Cn(Rn(e,"workspaces"),"list")}function Jd(e){return En(Cn(Cn(Rn(e,"remote"),"$host"),"home"))}function Pi(e,n){let r=Ni(_i(e))?.byId?.[n];return r??void 0}async function Xd(e,n,t){let r=Rn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=c=>c.disabled!==!0&&c.children===void 0,s=i.find(c=>c.commandId===Vd&&a(c))??i.find(c=>typeof c.id=="string"&&c.id.endsWith(Yd)&&a(c)),d=typeof s?.id=="string"?s.id:void 0;return d===void 0||typeof o.select!="function"?!1:(o.select(d),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function Qd(e){return{sessionId:()=>Je(e),repoOf:n=>{let t=Pi(e,n),o=Ni(Ii(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Li({cwd:En(t?.cwd),workspacePath:En(o?.path),home:Jd(e)})},titleOf:n=>En(Pi(e,n)?.displayTitle),requestRename:(n,t)=>Xd(e,n,t),observe:n=>{let t=[];for(let r of[_i(e),Ii(e)]){let o=Oi(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function Di(e,n){return Ai(n,Qd(e))}function Zd(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function Mi(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:wn}],"queue");if(Zd(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var nn=require("react");function el(e){let n=e.name.trim();return n===""?e.id:n}function Rt(e,n){if(e===void 0)return{model:n};let t=el(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function Fi(e,n){let t=Rt(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function nl(e){return typeof e=="string"?e:e.en??""}function Ln(e,n){if(e!==void 0)try{return e(n)}catch{}return nl(n)}var K=require("react/jsx-runtime"),tl="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function rl(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${tl}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function Wi(e){let n=pn(e.load),t=rl(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,K.jsx)(i,{...o}):(0,K.jsx)(ol,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function ol({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:d,resolveText:c}=e,l=il(i),p=a??r(),h=l?.current??null,y=h===null&&l?.status==="loading",u=al(l,h),f=p?.("trigger.fallback")??"",g=Fi(u,f),m=Rt(u,f),v=sl(u,c),x=y?p?.("trigger.loading")??"":g,R=dl(l,h,u,p),A=R===void 0?x:`${x} \xB7 ${R}`,F=y?p?.("trigger.loading")??"":h===null?p?.("trigger.selectAria")??"":R===void 0?p?.("trigger.aria",{model:x})??"":p?.("trigger.ariaEffort",{model:x,effort:R})??"",E=()=>{t(s)},C=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,I=n.Tag,_=o.badge;return(0,K.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,K.jsxs)("button",{type:"button",className:o.trigger,"aria-label":F,"aria-haspopup":"dialog","aria-expanded":"false",title:A,disabled:d,onClick:E,children:[C===void 0?null:(0,K.jsx)(C,{className:o.triggerIcon,size:16}),(0,K.jsx)("span",{className:o.triggerLabel,"data-provider-id":h?.provider,"data-model-id":h?.model,children:y?x:(0,K.jsxs)(K.Fragment,{children:[m.provider===void 0?null:`${m.provider} `,v===void 0||_===void 0||I===void 0?null:(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(I,{className:_,tone:v.tone,children:v.text})," "]}),m.model]})}),R!==void 0&&(0,K.jsx)("span",{className:o.triggerEffort,children:R}),b===void 0?null:(0,K.jsx)(b,{className:o.chevron})]})})}function il(e){let n=(0,nn.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,nn.useCallback)(()=>e?.getSnapshot(),[e]);return(0,nn.useSyncExternalStore)(n,t)}function al(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function sl(e,n){let t=e?.model.badge;if(t===void 0)return;let r=Ln(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function dl(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function Hi(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function Bi(e){return{sessionId:e}}function Gi(){return{via:"enter",token:""}}var Lt="conversation.view",Tt="settings.section",zi="tabs";var le="chat",qi="dsh-better.tabs",tn="[data-conversation-tabs]";function ji(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function Tn(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===le||t.has(r)||(t.add(r),n.push(r));return n}function ll(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(qi)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(Tn(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(Tn(Array.isArray(r.hidden)?r.hidden:[])),order:Tn(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function Ui(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(qi,JSON.stringify(t))}catch{}}function ul(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===le||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function Ki(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===le||r.has(i)||r.set(i,ji(o.options.label,i))}for(let o of ul(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function At(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function cl(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===le||t.has(o)||(t.add(o),n.push({id:o,label:ji(r.options.label,o)}))}return n}function fl(e,n,t){let r=new Set;for(let o of cl(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function pl(e,n,t){let r=Ki(e,n),o=At(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let d=r.find(c=>c.label===s.label);return d===void 0?null:o.get(d.id)??null})}function gl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function ml(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||$i(t.addedNodes,n)||$i(t.removedNodes,n))return!0;return!1}function $i(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(tn)===!0||r.querySelector?.(tn)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function hl(e){let n=e.querySelector(tn);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:yl(a),hidden:a.hasAttribute(An),order:a.style?.order??"",mark:s=>{s?a.setAttribute(An,""):a.removeAttribute(An)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function yl(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function bl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function Vi(e){let{ledger:n,storage:t}=e,r=e.readButtons??hl,o=e.watch??Sl,i=ll(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,d,c=()=>{for(let p of[...s])p()},l=30;return{rows:()=>Ki(n.entriesOfSlot(Lt),a),setEnabled(p,h){if(p===le)return!1;let y=a.hidden.has(p);return h===!y?!1:(h?a.hidden.delete(p):a.hidden.add(p),Ui(t,a),d?.(),c(),!0)},setOrder(p){let h=Tn(p);return h.length===a.order.length&&h.every((u,f)=>a.order[f]===u)?!1:(a.order=h,Ui(t,a),d?.(),c(),!0)},subscribe(p){return s.add(p),()=>{s.delete(p)}},attach(p){let h=p.createElement("style");h.dataset.plugin="dsh-better",h.dataset.pluginCss=wl,h.textContent=vl,p.head.append(h);let y=p.defaultView?.requestAnimationFrame?.bind(p.defaultView),u=p.defaultView?.cancelAnimationFrame?.bind(p.defaultView),f=y===void 0?0:l,g,m=()=>{let R=n.entriesOfSlot(Lt),A=r(p);if(A===void 0||A.length===0){f>0&&y!==void 0&&(f-=1,g=y(()=>m()));return}f=l,g=void 0,bl(A,fl(R,a.hidden,A)),gl(A,pl(R,a,A))},v=n.subscribe(Lt,m),x=o(p,m);return d=m,m(),()=>{v(),x(),d=void 0,g!==void 0&&u?.(g),h.remove()}}}}var wl="dsh-better/strip.css",An="data-dsh-better-tab-hidden",vl=`${tn} > button[${An}] { display: none; }`;function Sl(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(tn);ml(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var Ue="data-dsh-better-tabs-row",kl="data-dsh-better-tabs-fixed",xl="data-dsh-better-tabs-dragging",El=`
[data-dsh-better-tabs] {
  display: flex;
  flex-direction: column;
  width: 100%;
  color: var(--dsw-alias-label-primary);
}
[data-dsh-better-tabs] [data-dsh-better-tabs-heading] {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-row] {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  min-height: 52px;
  padding: 12px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  font-size: 14px;
  line-height: 22px;
  cursor: grab;
  user-select: none;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-row]:last-of-type {
  border-bottom: none;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-row="${le}"] {
  cursor: default;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-row][data-dsh-better-tabs-dragging] {
  opacity: 0.5;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-lead] {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-pos] {
  flex-shrink: 0;
  box-sizing: border-box;
  min-width: 22px;
  padding: 0 5px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-name] {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-note] {
  flex-shrink: 0;
  margin-left: auto;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-check] {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
[data-dsh-better-tabs] [data-dsh-better-tabs-empty] {
  margin: 0;
  padding-top: 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  line-height: 20px;
}
`,Yi="dsh-better/tabs.css";function Ji(e){let n=`style[data-plugin-css=${JSON.stringify(Yi)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Yi,t.textContent=El,e.head.append(t),()=>t.remove()}function Xi(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{Qi(t,e)};r(),n=e.controller.subscribe(r)}})}function Qi(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(Cl(t,o));let a=r.rows(),s=At(a),d=null,c=!1;for(let l of a)e.append(Rl(t,n,l,s.get(l.id),{dragStart:()=>{d=l.id,c=!1},dragOver:p=>{d!==null&&(p.preventDefault(),d!==l.id&&Ll(e,d,l.id,Tl(p,It(e,l.id)))&&(c=!0))},drop:p=>{p.preventDefault()},dragEnd:()=>{d=null,c&&r.setOrder(Al(e)),Qi(e,n)}}));if(a.length===0){let l=t.createElement("p");l.setAttribute("data-dsh-better-tabs-empty",""),l.textContent=o.empty,e.append(l)}}function Cl(e,n){let t=e.createElement("div");t.setAttribute(Ue,le),t.setAttribute(kl,""),t.append(Zi(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function Rl(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(Ue,t.id),i.setAttribute("draggable","true"),i.append(Zi(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(xl,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function Zi(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function It(e,n){for(let t of e.querySelectorAll(`[${Ue}]`))if(t.getAttribute(Ue)===n)return t;return null}function Ll(e,n,t,r){let o=It(e,n),i=It(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function Tl(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function Al(e){let n=[];for(let t of e.querySelectorAll(`[${Ue}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(Ue);r!==null&&r!==le&&n.push(r)}return n}var ue="conversation.input.overlay",ea="settings.section",Nl="aliases",_l=56,Dl="layout",Ml=57,Fl="input",Wl=58,Hl="alias-watcher",na=50,Bl="skill-enhancer",ta=na+1,Gl="dsh-better:ime-switch-watcher",Ul=ta+1,Pt="conversation.input.model",Ot="conversation.input.attachments",$l=-50,zl=-60,ra="command-popup",ql=-100,B="better",jl="/better/api/skill-profile",Kl=5e3,On=null;function oa(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==ra)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var ia={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(B,Zr),"dsh-better: locale"),e.effect(()=>no(n),"dsh-better: effort badge stylesheet"),e.effect(()=>jo(n),"dsh-better: compaction count stylesheet"),e.effect(()=>oi(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:Ci(n,{translate:Nt(e)}),"dsh-better: link address panel"),e.effect(()=>fi(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Si(e,{translate:Nt(e),currentSessionId:()=>Je(e),openPath:u=>iu(e,u)}),"dsh-better: image reference"),e.effect(()=>li(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:Di(e,n),"dsh-better: session title repository");let t=Ft(be()),r=Nt(e),o={open:!1};e.effect(()=>{let u=be(),f=gn(u);e.inject?.(["layout"],v=>{po(v,f)});let m=(n===void 0?void 0:go({document:n,storage:u}))?.attach();return()=>{m?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let u,f=!1,g=e.inject?.(["layout"],m=>{let v=m.layout;if(v==null||typeof v.openRightbar!="function"||typeof v.closeRightbar!="function")return;let x=Io({layout:v,window:globalThis.window,document:n,storage:be(),desktop:globalThis.dshDesktop?.protocolVersion===1}),R=$o({layout:v,document:n,storage:be()}),A=()=>{R(),x()};f?A():u=A});return()=>{f=!0,u?.(),u=void 0,typeof g=="function"&&g()}},"dsh-better: right panel presentation"),e.effect(()=>e.slots.inject(at,()=>e.slots.register({name:at,id:Yo,order:-1,locale:B},Ko)),"dsh-better: compaction count");let i;e.inject?.(["remote"],u=>{i=u,u.effect(()=>()=>{i=void 0},"dsh-better: schedule remote reader")});let a=()=>{let u=i?.remote?.schedule;return typeof u?.create=="function"?u:void 0},s=()=>{let u=e.locale.bind?.(B)?.("continue.taskTitle")?.trim();return u!==void 0&&u!==""?u:"\u7EE7\u7EED\u4EFB\u52A1 / Resume this conversation"};e.effect(()=>e.slots.inject(dt,()=>Pn(e.slots,{name:dt,id:Jo,order:20,locale:B,inject:(u,...f)=>({submitContinue:g=>Mi(e,g),get scheduleContinue(){if(a()!==void 0)return(g,m)=>{let v=a();return v===void 0?Promise.reject(new Error("schedule remote unavailable")):ti(v,g,m,s())}},retryAfterSeconds:nu(f[0])})},si)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ue,()=>{let u={},g=Gr({load:On,native:()=>oa(e.slots.entries(ue),u.component),document:n});return u.component=g,e.slots.register({name:ue,id:ra,priority:ql,locale:B,inject:m=>{let v=Zl(e,m);return{popup:Ql(e,m),catalog:v?.groups,current:v?.current??null,selectModel:x=>e.modelDirectories?.directoryFor?.(m)?.select?.(x)}}},g)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(Pt,()=>{let u={},g=Wi({load:On,native:()=>_t(e.slots.entries(Pt),u.component),openPicker:m=>Jl(e,m),translate:()=>Xl(e),document:n});return u.component=g,e.slots.register({name:Pt,priority:$l,locale:B,inject:m=>{let v=e.modelDirectories?.directoryFor?.(m),x=e.locale.resolveText;return{sessionId:m,available:!0,directory:v?.store,load:()=>{v?.load?.()},select:R=>v?.select?.(R),resolveText:R=>Ln(x?.bind(e.locale),R),renderSlot:(R,A,F)=>F?.fallback??null}}},g)}),"dsh-better: composer model trigger");let d;e.inject?.(["remote.workspaceFiles"],u=>{d=u["remote.workspaceFiles"],u.effect(()=>()=>{d=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(Ot,()=>{let u={},g=Vr({native:()=>_t(e.slots.entries(Ot),u.component),pathOf:eu,reader:()=>d,translate:()=>e.locale.bind?.(B)});return u.component=g,e.slots.register({name:Ot,priority:zl,locale:B,inject:m=>({sessionId:m,readFileDrag:Vl(e),phase:()=>Yl(e,m)?.getSnapshot().phase})},g)}),"dsh-better: composer attachment selection");let c;e.inject?.(["inputTriggers"],u=>{c=u.inputTriggers,u.effect(()=>()=>{c=void 0},"dsh-better: alias trigger service"),u.effect(()=>u.inputTriggers.registerSource(Kt({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(f,g)=>au(e,g)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ue,()=>{let u=Qt({store:t,bareMenuOpen:o,inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},controllerFor:f=>{let g=e.sessions.scope?.(f);if(g===void 0)return;let m=Te(e,"inputTriggers")??c;if(m!==void 0)try{return m.sessionOf(g)}catch{return}}});return Pn(e.slots,{name:ue,id:Hl,order:na,inject:f=>({sessionId:f})},u)}),"dsh-better: alias selector watcher");let l=or({notify:tr,doc:n,win:globalThis.window});e.effect(()=>l.attach(),"dsh-better: ime round restore points");let p=rr({notify:u=>l.begin(u),enabled:()=>Wn(be()).enabled,isOpen:()=>l.isOpen()});e.effect(()=>e.slots.inject(ue,()=>{let u=ir({gate:p,closeRound:f=>l.close(f),touchRound:f=>l.touch(f),inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},controllerFor:f=>{let g=e.sessions.scope?.(f);if(g===void 0)return;let m=Te(e,"inputTriggers")??c;if(m!==void 0)try{return m.sessionOf(g)}catch{return}}});return Pn(e.slots,{name:ue,id:Gl,order:Ul,inject:f=>({sessionId:f})},u)}),"dsh-better: ime switch watcher"),e.effect(()=>Lr(n),"dsh-better: skill enhancer stylesheet");let h=tu(e);e.effect(()=>e.slots.inject(ue,()=>{let u=Cr({scopeFor:f=>e.sessions.scope?.(f),inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},actionsFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)}catch{return}},skillNamesFor:h.names,loadProfile:async(f,g)=>ru(e,f,g,await h.pathOf(f,g)),loadUsage:(f,g)=>aa(e,f,g),translate:r,document:n});return Pn(e.slots,{name:ue,id:Bl,order:ta,inject:f=>({sessionId:f})},u)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(ea,()=>{let u=n===void 0?void 0:Yt(n),f=jt({store:t,translate:r}),g=In(e.slots,{name:ea,id:Nl,order:_l,label:()=>e.locale.bind?.(B)?.("alias.nav")??"Skill aliases",locale:B},f);return()=>{g(),u?.()}}),"dsh-better: alias settings page");let y=Vi({ledger:ou(e.slots),storage:be()});e.effect(()=>e.slots.inject(Tt,()=>{let u=globalThis.document,f=u===void 0?void 0:Ji(u),g=In(e.slots,{name:Tt,id:zi,order:55,label:()=>e.locale.bind?.(B)?.("tabs.nav")??"Tabs"},()=>{let m=su(On);return m===null?null:Xi({React:m,controller:y,copy:du(e)})});return()=>{g(),f?.()}}),"dsh-better: tab management"),e.effect(()=>y.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let u=be(),f=n===void 0?void 0:So(n),g=In(e.slots,{name:"settings.section",id:Dl,order:Ml,label:()=>e.locale.bind?.(B)?.("layout.nav")??"Layout",locale:B},()=>vo({float:()=>xe(u),saveFloat:m=>Wo(u,m),dismiss:()=>yn(u),saveDismiss:m=>_o(u,m),grow:()=>mn(u),saveGrow:m=>ho(u,m),translate:r}));return()=>{g(),f?.()}}),"dsh-better: layout settings page"),e.effect(()=>e.slots.inject("settings.section",()=>{let u=be(),f=n===void 0?void 0:Co(n),g=In(e.slots,{name:"settings.section",id:Fl,order:Wl,label:()=>e.locale.bind?.(B)?.("input.nav")??"Input",locale:B},()=>Eo({enabled:Wn(u).enabled,saveEnabled:m=>er(u,{enabled:m}),translate:r}));return()=>{g(),f?.()}}),"dsh-better: input settings page"),e.inject?.(["shortcuts"],u=>{u.effect(()=>Qr(u.shortcuts,{currentSessionId:()=>Je(e),composerMounted:()=>Jr(n),focusComposer:f=>Xr(e,f)},()=>e.locale.bind?.(B)?.(Ye)??"Focus message input",f=>console.warn(`dsh-better: focus command not registered (${f})`)),"dsh-better: focus composer shortcut")})}};function Vl(e){return n=>Te(e,"fileDrag")?.read?.(n)}function Yl(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function _t(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function Jl(e,n){if(n===void 0)return!1;let t=Hi(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,Bi(n),Gi()),!0)}function Xl(e){return e.locale?.bind?.(B)}function Ql(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function Zl(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function eu(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function In(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function $e(e){return typeof e=="object"&&e!==null?e:void 0}function nu(e){let n=$e(e);if(n===void 0)return null;let t=$e(n.turn)??n,r=$e(t.end),o=$e(r?.data),i=$e(o?.reason),s=$e(i?.error)?.providerRetryAfterMs;return typeof s!="number"||!Number.isFinite(s)||s<=0?null:vn({reason:{error:{providerRetryAfterMs:s}}})}function Pn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function tu(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<Kl)return;let s=Te(e,"remote.skills");if(s!==void 0)try{let d=await s.list({sessionId:o});if(!d.ok){t.set(o,Date.now());return}let c=new Map(d.value.skills.map(l=>[l.name,l]));return n.set(o,c),t.delete(o),c}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function ru(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${jl}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function aa(e,n,t){let r=e.sessions.list??Te(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=p=>{let y=o?.projectionsBySession?.[p]?.values?.skillUsage;if(typeof y!="object"||y===null)return;let u=y.counts;return typeof u=="object"&&u!==null?u:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,d=o?.byId?.[n]?.cwd;if(typeof d!="string"||d==="")return{session:s};let c=Object.keys(o?.byId??{}).map(p=>{let h=i(p),y=o?.byId?.[p]?.cwd;return{...typeof y=="string"?{cwd:y}:{},...h===void 0?{}:{usage:h}}}),l=Tr(c,d,t);return l===void 0?{session:s}:{session:s,workspace:l}}catch{return{session:0}}}function ou(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function iu(e,n){let t=Te(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(wt(n)),!0}catch{return!1}}function be(){try{return globalThis.localStorage}catch{return}}function Te(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function au(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Te(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,d=()=>{let c=a?.getSnapshot();if(!(c===void 0||c.draft.trim()===""||!c.draft.startsWith("/"))){try{let l=c.draft.trimStart().split(/\s/u)[0]??"";if(!l.startsWith("/")||(i.track?.(l,l.length,{tier:"plain"},c.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(d,25)}};setTimeout(d,0)}catch{}}function Nt(e){return(n,t)=>{try{return e.locale.bind?.(B)?.(n,t)??n}catch{return n}}}function su(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function du(e){let n=e.locale.bind?.(B),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function lu(e){On=e}var uu=ia;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
