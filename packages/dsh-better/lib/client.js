window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Dn=Object.defineProperty;var ua=Object.getOwnPropertyDescriptor;var ca=Object.getOwnPropertyNames;var fa=Object.prototype.hasOwnProperty;var pa=(e,n)=>{for(var t in n)Dn(e,t,{get:n[t],enumerable:!0})},ga=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of ca(n))!fa.call(e,o)&&o!==t&&Dn(e,o,{get:()=>n[o],enumerable:!(r=ua(n,o))||r.enumerable});return e};var ma=e=>ga(Dn({},"__esModule",{value:!0}),e);var wu={};pa(wu,{boot:()=>yu,clientPlugin:()=>da,default:()=>bu,findShadowed:()=>sa,findShadowedSingle:()=>Mt,readSkillUsage:()=>la});module.exports=ma(wu);var on=require("react");var Wt="dsh-better.skill-aliases";var Pe=Object.freeze({prefix:!0,rows:Object.freeze([])});function ha(e,n){if(e!==void 0)try{e.setItem(Wt,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function rn(e,n){return typeof e=="string"?e:n}function ya(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:rn(t.id,`alias-${n}`)||`alias-${n}`,keyword:rn(t.keyword,""),target:rn(t.target,""),params:rn(t.params,"")}}function ba(e){if(typeof e!="object"||e===null||Array.isArray(e))return Pe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:Pe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let d=ya(s,a);if(d===void 0)continue;let c=d.id,u=0;for(;i.has(c);)u+=1,c=`alias-${a}-${u}`;i.add(c),o.push({...d,id:c})}return{prefix:t,rows:o}}function wa(e){if(e===void 0)return Pe;let n;try{n=e.getItem(Wt)}catch{return Pe}if(n===null||n==="")return Pe;try{return ba(JSON.parse(n))}catch{return Pe}}function Sa(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Ht(e,n=Sa){let t=wa(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}ha(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,d=t.rows.map(c=>{if(c.id!==i)return c;let u={...c,...a,id:c.id};return s=u.keyword!==c.keyword||u.target!==c.target||u.params!==c.params,u});s&&o({...t,rows:d})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function Bt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function Ut(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function Gt(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>Bt(r)&&Ut(r)===t)}function $t(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(Bt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let d of o){let c=Ut(d);c===r?i.push(d):c.startsWith(r)?a.push(d):c.includes(r)&&s.push(d)}return[...i,...a,...s]}function zt(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function qt(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Gt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function jt(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Gt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Kt(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var P=require("react/jsx-runtime");function va(e){let{row:n,store:t,t:r}=e,o=Kt(n);return(0,P.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,P.jsx)("td",{className:"dsh-better-alias-actions",children:(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function Vt(e){function n(){let t=(0,on.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,on.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,P.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,P.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,P.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,P.jsxs)("span",{children:[(0,P.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,P.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,P.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,P.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,P.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,P.jsx)("thead",{children:(0,P.jsxs)("tr",{children:[(0,P.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,P.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,P.jsx)("tbody",{children:t.rows.map(a=>(0,P.jsx)(va,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,P.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,P.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var Mn="alias",ka="/",xa=-1;function Ea(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function Yt(e){return{trigger:ka,name:Mn,order:xa,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:$t(r,t.query,!0).map(o=>Ea(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=zt(t);return o===""?void 0:{text:o}}}}var Jt="dsh-better/aliases.css",Ca=`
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
`;function Xt(e){let n=`style[data-plugin-css=${JSON.stringify(Jt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Jt,t.textContent=Ca,e.head.append(t),()=>t.remove()}var ke=require("react");var Qt={draft:"",draftRev:-1,phase:"plain"};function er(e){return function(t){let r=(0,ke.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,ke.useSyncExternalStore)(d=>o===void 0?()=>{}:o.subscribe(d),()=>o===void 0?Qt:o.getSnapshot(),()=>o===void 0?Qt:o.getSnapshot()),s=(0,ke.useRef)(null);return(0,ke.useEffect)(()=>{let d=t.sessionId;if(d===void 0||a.phase!=="plain"||i===void 0)return;let c=i.menu.getSnapshot().open;if(c&&s.current===null)return;let u=Fn(r,a.draft);if(c){let g=s.current;if(g!==null&&(g.draftRev!==a.draftRev||g.spanEnd!==(u?.end??-1))){let y=setTimeout(()=>{let l=o?.getSnapshot()??a,m=e.controllerFor(d);if(m===void 0||l.phase!=="plain")return;s.current=null,m.dismiss();let f=Fn(e.store.getSnapshot(),l.draft);f!==void 0&&(e.bareMenuOpen.open=!0,Zt(m,f,l.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:l.draftRev,spanEnd:f.end})},80);return()=>clearTimeout(y)}return}if(s.current=null,u===void 0)return;let p=setTimeout(()=>{let g=o?.getSnapshot()??a,y=e.controllerFor(d);if(y===void 0||g.phase!=="plain"||y.menu.getSnapshot().open)return;let l=Fn(e.store.getSnapshot(),g.draft);l!==void 0&&(e.bareMenuOpen.open=!0,Zt(y,l,g.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:g.draftRev,spanEnd:l.end})},80);return()=>clearTimeout(p)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function Fn(e,n){return e.prefix?qt(e,n):jt(e,n)}function Zt(e,n,t){e.toggleSource(Mn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}var nr="dsh-better.ime-switch",Oe=Object.freeze({enabled:!0});function Wn(e){if(e===void 0)return Oe;let n;try{n=e.getItem(nr)}catch{return Oe}if(n===null||n==="")return Oe;let t;try{t=JSON.parse(n)}catch{return Oe}if(typeof t!="object"||t===null||Array.isArray(t))return Oe;let r=t.enabled;return typeof r=="boolean"?{enabled:r}:Oe}function tr(e,n){if(e!==void 0)try{e.setItem(nr,JSON.stringify({enabled:n.enabled}))}catch{}}var or=require("react"),Ra="/better/api/ime",Ta=400,La=200,Aa=2e4,Ia=/[\p{L}\p{N}_]/u,Hn=/\s/u;function Pa(e,n,t){if(n===0)return!0;let r=e.charAt(n-1);return Hn.test(r)?!0:!(Ia.test(r)||t==="/"&&(r==="/"||r===":"&&n>=2&&!Hn.test(e.charAt(n-2))))}function rr(e){for(let n=e.length-1;n>=0;n--){let t=e.charAt(n);if(Hn.test(t))return!1;if(!(t!=="/"&&t!=="@")&&Pa(e,n,t))return!0}return!1}function ir(e,n){let t=n??globalThis.fetch?.bind(globalThis);if(t===void 0)return;let r=JSON.stringify({op:e});try{Promise.resolve(t(Ra,{method:"POST",headers:{"content-type":"application/json"},body:r})).catch(()=>{})}catch{}}function ar(e){let n=e.now??Date.now,t=e.throttleMs??Ta,r,o=-1/0;return{consider(i,a){if(e.enabled?.()===!1)return!1;let s=JSON.stringify([i.draftRev,i.start,i.trigger]),d=e.isOpen?.()===!0;if(d&&s===r)return!1;let c=n();return d&&c-o<t?!1:(r=s,o=c,e.notify(a),!0)}}}function sr(e){let n=e.now??Date.now,t=!1,r=null,o=-1/0,i,a=()=>{i!==void 0&&(clearTimeout(i),i=void 0)},s=g=>{if(a(),t){r=g;return}t=!0,r=g,o=n(),e.notify("begin")},d=g=>{t&&(g!==void 0&&r!==g||(a(),t=!1,r=null,e.notify("end")))};return{attach:()=>{let{doc:g,win:y}=e;if(g===void 0||y===void 0)return()=>{};let l=S=>{S.key==="Escape"&&d()},m=S=>{let v=S.target;v instanceof Element&&v.closest("[data-composer-input]")!==null&&d()},f=()=>{g.visibilityState==="hidden"&&d()},h=()=>{d()};return g.addEventListener("keydown",l,!0),g.addEventListener("focusout",m,!0),g.addEventListener("visibilitychange",f),y.addEventListener("pagehide",h),()=>{g.removeEventListener("keydown",l,!0),g.removeEventListener("focusout",m,!0),g.removeEventListener("visibilitychange",f),y.removeEventListener("pagehide",h)}},isOpen:()=>t,ownerOf:()=>r,begin:s,close:d,settle:g=>{!t||r!==g||(a(),i=setTimeout(()=>{i=void 0,!(!t||r!==g)&&d(g)},La))},touch:g=>{if(!t||r!==g)return;let y=n();y-o<Aa||(o=y,e.notify("begin"))}}}function Oa(e,n){return e!=="plain"&&n==="plain"}function dr(e){return function(t){return(0,or.useEffect)(()=>{let r=t.sessionId;if(r===void 0)return;let o=e.inputStoreFor(r),i=e.controllerFor(r);if(o===void 0||i===void 0)return;let a=!1,s,d=i.menu.getSnapshot().open,c=i.menu.subscribe(()=>{if(a)return;let g=i.menu.getSnapshot();if(!g.open){d&&(d=!1,rr(o.getSnapshot().draft)||e.settleRound?.(r)),s=void 0;return}d=!0;let y=g.hit;if(y==null)return;let{draftRev:l,phase:m}=o.getSnapshot();if(m!=="plain")return;let f=JSON.stringify([l,y.span.start,y.trigger]);f!==s&&(s=f,e.gate.consider({draftRev:l,start:y.span.start,trigger:y.trigger},r))}),u=o.getSnapshot().phase,p=o.subscribe(()=>{if(a)return;let g=o.getSnapshot();Oa(u,g.phase)&&e.closeRound(r),u=g.phase,g.phase==="plain"&&(e.touchRound?.(r),!d&&!rr(g.draft)&&e.settleRound?.(r))});return()=>{a=!0,c(),p(),e.closeRound(r)}},[t.sessionId,e.gate,e.closeRound,e.settleRound,e.inputStoreFor,e.controllerFor]),null}}function ge(e){return e!==void 0&&e!=="plain"}var T=require("react");var Na="[a-z0-9]+(?:-[a-z0-9]+)*",_a=new RegExp(`^/(${Na})(?=\\s|$)`,"u");function Ne(e,n){let t=_a.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function lr(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var Bn=/\s/u;function Da(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&Bn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!Bn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function ur(e,n,t){if(e==="")return;let r=Ne(e,n);if(r===void 0||t.length===0)return;let i=Da(e).slice(1);if(i.length===0)return;let a=Bn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],d=a?void 0:i[i.length-1];if(s===void 0)return;let c=t.find(p=>p.slot===s.text);if(c===void 0)return;if(d===void 0)return{name:r.name,slot:c.slot,query:"",start:e.length};let u=d.text;if(!u.startsWith("--"))return{name:r.name,slot:c.slot,query:u,start:d.start}}function Ma(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function je(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=Ma(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function cr(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function fr(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||je(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function Un(e){return`${e.trimEnd()} `}var Fa=/\s/u;function pr(e,n){let t=Ne(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!Fa.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function sn(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function an(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Ke(e,n,t,r){let o=an(t.start,n);if(o===void 0)return;let i=an(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Gn(e){return`${e} `}function gr(e,n,t,r){return r||e!=="ArrowUp"&&e!=="ArrowDown"&&e!=="ArrowLeft"&&e!=="ArrowRight"||sn(n,t).length===0?"pass":e==="ArrowRight"?"insert":e==="ArrowLeft"?"delete":"move"}function mr(e,n,t){if(e==="")return;let r=an(e.length-1,n);if(r===void 0)return;let o=an(e.length,n);if(!(o===void 0||r>=o))return{start:r,end:o,draftRev:t}}function Wa(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var Ha=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,Ba=400,hr=200,yr=6,Ua=240,br={draft:"",draftRev:-1,phase:"plain"};function Ga(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function Er(e){return e===void 0?void 0:Ha.exec(e)?.[1]}function $a(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var zn=240,qn=640;function Cr(e){return!Number.isFinite(e)||e<=0?qn:Math.max(zn,Math.min(qn,e-24))}function za(e,n){let t=Cr(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?zn:r<=80?320:r<200?480:qn;return Math.min(Math.max(o,zn),t)}function Rr(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function qa(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=d=>{for(let c of Array.from(d.childNodes)){if(c.nodeType===3){let u=c.textContent??"",p=Math.min(o,u.length);if(p<=0)continue;if(i||(r.setStart(c,0),i=!0),r.setEnd(c,p),o-=p,o<=0)return!0;continue}if(a(c))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function wr(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(Er(r.textContent??"")!==n)continue;let o=qa(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function ln(e){return e.defaultView?.innerWidth??0}function Tr(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function dn(e){return e.defaultView?.innerHeight??0}function Sr(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let d=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(d!==void 0&&d.height>0)return{left:d.left,right:d.left,top:d.top,bottom:d.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function vr(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function _e(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function kr(e,n,t,r){let o=cr(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function ja(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(Ka(e,n,o,i===n.selected))}),t.style.width=`${jn(e)}px`,t}function Ka(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",kr(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",kr(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),d=s?.captureInsertion?.();if(s?.insertText===void 0||d===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,d.draftRev);c!==void 0&&s.insertText(Un(t.slug),c)}),o}function Va(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");return r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0&&n.params.forEach((o,i)=>{t.append(Ya(e,n,o.flag,o.detail,i===n.selected))}),t.style.width=`${jn(e)}px`,t}function jn(e){return Math.min(320,Cr(ln(e)))}function xr(e,n,t){if(t===void 0)return;let r=4,o=ln(e),i=jn(e);n.style.width=`${i}px`;let a=Tr(t,dn(e),n.offsetHeight,r);n.style.left=`${Rr(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${dn(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function Ya(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className=o?"dsh-better-skill-panel-param dsh-better-skill-panel-param-selected":"dsh-better-skill-panel-param",i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=t,i.append(a),r!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=r,i.append(s)}return i.addEventListener("click",()=>{let s=n.getActions(),d=s?.captureInsertion?.();if(s?.insertText===void 0||d===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,d.draftRev);c!==void 0&&s.insertText(Gn(t),c)}),i}function Lr(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(w=>w.draft),d=a===void 0?void 0:a(w=>w.phase),c=a===void 0?void 0:a(w=>w.occurrences),u=(0,T.useSyncExternalStore)(w=>i===void 0?()=>{}:i.subscribe(w),()=>i===void 0?br:i.getSnapshot(),()=>i===void 0?br:i.getSnapshot()),p=s??u.draft,g=d??u.phase,[y,l]=(0,T.useState)(()=>new Set),[m,f]=(0,T.useState)(void 0),[h,S]=(0,T.useState)(void 0),[v,R]=(0,T.useState)(void 0),[A,M]=(0,T.useState)(void 0),[E,C]=(0,T.useState)(void 0),[b,I]=(0,T.useState)(void 0),[_,D]=(0,T.useState)(void 0),[Y,J]=(0,T.useState)(void 0),[F,X]=(0,T.useState)(void 0),[oe,we]=(0,T.useState)(void 0);(0,T.useEffect)(()=>{if(o===void 0)return;let w=!0;return e.skillNamesFor(o).then(k=>{w&&l(k)},()=>{w&&l(new Set)}),()=>{w=!1}},[o]);let x=Ne(p,w=>y.has(w)),N=lr(x,p,p.length)&&!ge(g)?x?.name:void 0,L=pr(p,w=>y.has(w)),W=L!==void 0&&!ge(g)&&E!==p,H=ur(p,w=>y.has(w),m?.assists??[]),ie=m?.catalogs?.workflows??[],te=H!==void 0&&ie.length>0&&!ge(g)&&Y!==p&&!W,ze=x?.name??h;(0,T.useEffect)(()=>{if(o===void 0||ze===void 0){f(void 0);return}let w=!0;return e.loadProfile(o,ze).then(k=>{w&&f(k)},()=>{w&&f(void 0)}),()=>{w=!1}},[o,ze]),(0,T.useEffect)(()=>{if(r===void 0||N===void 0){R(void 0);return}let w=()=>R(wr(r,N));w();let k=r.defaultView;return k?.addEventListener("resize",w),()=>k?.removeEventListener("resize",w)},[r,N,p]);let Se=(0,T.useRef)(null),ae=(0,T.useRef)(null),B=()=>{Se.current!==null&&clearTimeout(Se.current),Se.current=null},ce=()=>{ae.current!==null&&clearTimeout(ae.current),ae.current=null};(0,T.useEffect)(()=>{if(r===void 0||o===void 0)return;let w=j=>{let $=j.target;if(!($ instanceof r.defaultView.Element))return;let de=$.closest("[data-composer-text-ref]");if(de===null)return;let Q=Er(de.textContent??"");Q!==void 0&&(ce(),B(),Se.current=setTimeout(()=>{Se.current=null,S(Q),R(wr(r,Q)),M(e.loadUsage(o,Q))},Ba))},k=j=>{let $=j.target;$ instanceof r.defaultView.Element&&$.closest("[data-composer-text-ref]")!==null&&(B(),ce(),ae.current=setTimeout(()=>{ae.current=null,S(void 0)},hr))};return r.addEventListener("pointerover",w,!0),r.addEventListener("pointerout",k,!0),()=>{B(),ce(),r.removeEventListener("pointerover",w,!0),r.removeEventListener("pointerout",k,!0)}},[r,o]),(0,T.useEffect)(()=>{if(r===void 0||h===void 0)return;let w=k=>{k.key==="Escape"&&S(void 0)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,h]);let q=(0,T.useRef)(p);q.current=p;let se=(0,T.useRef)(void 0);se.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let Ie=(0,T.useRef)([]);Ie.current=Wa({draft:p,draftRev:u.draftRev,phase:g,occurrences:c??u.occurrences});let Nn=(0,T.useRef)(void 0),_n=(0,T.useRef)(void 0);return(0,T.useEffect)(()=>{if(r===void 0||N===void 0||v===void 0)return;let w=$a(m?.argumentHint);if(w.length===0)return;let k=Ja(r,v,w);return r.body.append(k),()=>k.remove()},[r,N,v,m]),(0,T.useEffect)(()=>{if(r===void 0||h===void 0||W)return;let w=Xa(r,e,{name:h,profile:m,usage:A,box:v,sessionId:o,getActions:()=>se.current,getDraft:()=>q.current,onEnter:ce,onLeave:()=>{B(),ce(),ae.current=setTimeout(()=>{ae.current=null,S(void 0)},hr)}});return r.body.append(w),()=>w.remove()},[r,h,m,A,v,o,W]),(0,T.useEffect)(()=>{if(r===void 0||!W){I(void 0);return}let w=()=>I(Sr(r));w();let k=r.defaultView;return k?.addEventListener("resize",w),()=>k?.removeEventListener("resize",w)},[r,W,p]),(0,T.useEffect)(()=>{if(r===void 0||!W||L===void 0)return;let w=sn(m?.params??[],L.query);if(w.length===0)return;let k=Va(r,{name:L.name,match:L,params:w,selected:_e(_,w.length)??0,getActions:()=>se.current,getDraft:()=>q.current,getOccurrences:()=>Ie.current});return Nn.current=k,r.body.append(k),xr(r,k,b),()=>{Nn.current=void 0,k.remove()}},[r,W,L,m,b,_]),(0,T.useEffect)(()=>{D(void 0)},[L?.query]),(0,T.useEffect)(()=>{if(r===void 0||!W)return;let w=k=>{k.key==="Escape"&&C(q.current)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,W]),(0,T.useEffect)(()=>{if(r===void 0||!W||L===void 0)return;let w=k=>{let j=gr(k.key,m?.params??[],L.query,k.isComposing);if(j==="pass")return;k.preventDefault(),k.stopPropagation();let $=sn(m?.params??[],L.query);if(j==="move"){let fe=$.length,pe=k.key==="ArrowUp"?"up":"down";D(ve=>vr(_e(ve,fe),fe,pe));return}let de=se.current,Q=de?.captureInsertion?.();if(de?.insertText===void 0||Q===void 0)return;if(j==="insert"){let fe=_e(_,$.length),pe=fe===void 0?void 0:$[fe];if(pe===void 0)return;let ve=Ke(q.current,Ie.current,L,Q.draftRev);if(ve===void 0)return;de.insertText(Gn(pe.flag),ve);return}let qe=mr(q.current,Ie.current,Q.draftRev);qe!==void 0&&de.insertText("",qe)};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,W,L,m,_]),(0,T.useEffect)(()=>{if(r===void 0||!W)return;let w=k=>{let j=Nn.current,$=k.target;j!==void 0&&$ instanceof Node&&j.contains($)||C(q.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,W]),(0,T.useEffect)(()=>{if(r===void 0||!te){X(void 0);return}let w=()=>X(Sr(r));w();let k=r.defaultView;return k?.addEventListener("resize",w),()=>k?.removeEventListener("resize",w)},[r,te,p]),(0,T.useEffect)(()=>{we(void 0)},[H?.query]),(0,T.useEffect)(()=>{if(r===void 0||!te||H===void 0)return;let w=je(ie,H.query);if(w.length===0)return;let k=ja(r,{name:H.name,slot:H.slot,match:H,entries:w,selected:_e(oe,w.length)??0,getActions:()=>se.current,getDraft:()=>q.current,getOccurrences:()=>Ie.current});return _n.current=k,r.body.append(k),xr(r,k,F),()=>{_n.current=void 0,k.remove()}},[r,te,H,ie,oe,F]),(0,T.useEffect)(()=>{if(r===void 0||!te)return;let w=k=>{if(k.key==="Escape"){J(q.current);return}if(k.key!=="ArrowUp"&&k.key!=="ArrowDown"&&k.key!=="Enter"&&k.key!=="Tab"||k.key==="Tab"&&k.shiftKey)return;let j=fr(k.key,ie,H?.query??"",k.isComposing);if(j==="pass")return;if(k.preventDefault(),k.stopPropagation(),j==="insert"){let Q=je(ie,H?.query??""),qe=_e(oe,Q.length),fe=qe===void 0?void 0:Q[qe];if(fe===void 0||H===void 0)return;let pe=se.current,ve=pe?.captureInsertion?.();if(pe?.insertText===void 0||ve===void 0)return;let Ft=Ke(q.current,Ie.current,H,ve.draftRev);if(Ft===void 0)return;pe.insertText(Un(fe.slug),Ft);return}let $=je(ie,H?.query??"").length,de=k.key==="ArrowUp"?"up":"down";we(Q=>vr(_e(Q,$),$,de))};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,te,H,ie,oe]),(0,T.useEffect)(()=>{if(r===void 0||!te)return;let w=k=>{let j=_n.current,$=k.target;j!==void 0&&$ instanceof Node&&j.contains($)||J(q.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,te]),null}}function Ja(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+yr>ln(e)-Ua;return r.style.left=`${o?n.left:n.right+yr}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function Xa(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let u=e.createElement("div");u.className="dsh-better-skill-panel-desc",u.textContent=i,u.title=i,r.append(u)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let u=e.createElement("div");u.className="dsh-better-skill-panel-section",u.append($n(e,n.translate("skill.metadata")));for(let p of s){let g=e.createElement("div");g.textContent=`${p}: ${a[p]??""}`,u.append(g)}r.append(u)}let d=t.profile?.path;if(d!==void 0&&d!==""){r.append($n(e,n.translate("skill.path")));let u=e.createElement("div");u.className="dsh-better-skill-panel-path",u.textContent=d,r.append(u)}if(t.usage!==void 0){let u=e.createElement("div");u.className="dsh-better-skill-panel-counts",u.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(u.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(u)}let c=t.profile?.params??[];if(c.length>0&&t.getActions()?.insertText!==void 0){r.append($n(e,n.translate("skill.params")));for(let u of c)r.append(Qa(e,n,t,u.flag,u.detail))}{let p=ln(e),g=za(i?.length??0,p);if(r.style.width=`${g}px`,t.box!==void 0){let y=Tr(t.box,dn(e),r.offsetHeight,4);r.style.left=`${Rr(y.left,g,p,12)}px`,y.anchor==="above"?(r.style.bottom=`${dn(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${y.top}px`,r.style.bottom="")}}return r}function $n(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function Qa(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let d=s.captureInsertion();s.insertText(Ga(t.getDraft(),r),d)}),i}var Ar="dsh-better/skill-enhancer.css",Za=`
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
`;function Ir(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(Ar)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Ar,t.textContent=Za,e.head.append(t),()=>t.remove()}function Pr(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var O=require("react");var es="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function Or(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${es}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function Kn(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function Nr(e,n){let t=Kn(e,n)?.efforts;return t===void 0?[]:[...t]}function _r(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function ns(e){return e.length>1}function Dr(e){return ns(e)?e:[]}var ne=require("react/jsx-runtime");function un(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function ts(e,n){let t=un(e);return Dr(t===void 0?[]:Nr(n??[],t))}function Mr({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:d,t:c}){let u=ts(e,t),p=i.IconCheckOutlineRegular;return(0,ne.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:d,children:[(0,ne.jsxs)("span",{className:o.label,children:[(0,ne.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,ne.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,ne.jsx)("span",{className:o.detail,children:e.detail}),u.length>0&&(0,ne.jsx)("span",{className:o.badges,role:"group","aria-label":c?.("listbox.aria")??"",children:u.map(g=>(0,ne.jsx)("button",{type:"button",className:g.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:g.description??g.name,onClick:y=>{y.stopPropagation(),s(g.id)},children:g.name},g.id))}),e.active===!0&&u.length===0&&(0,ne.jsx)("span",{className:o.check,children:p===void 0?null:(0,ne.jsx)(p,{})})]})}function cn(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function fn(e){let n=cn(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function Fr(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):cn(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var Vn=new WeakSet;async function Wr(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||Vn.has(e))return;Vn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:rs(i)})}finally{Vn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function rs(e){return e instanceof Error?e.message:String(e)}var os="@deepseek-ai/dsh-client-ui-primitives";function pn(e){if(e===null)return{};let n;try{n=e(os)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=f=>typeof f=="function"||typeof f=="object"&&f!==null,o=f=>{let h=t[f];return r(h)?h:void 0},i=f=>{let h=t[f];return typeof h=="function"?h:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let d=o("MenuGroup");d!==void 0&&(a.MenuGroup=d);let c=o("IconCheckOutlineRegular");c!==void 0&&(a.IconCheckOutlineRegular=c);let u=o("IconDataOutlineRegular");u!==void 0&&(a.IconDataOutlineRegular=u);let p=o("IconChevronDownOutlineRegular");p!==void 0&&(a.IconChevronDownOutlineRegular=p);let g=o("Tag");g!==void 0&&(a.Tag=g);let y=i("useAnchoredMaxHeight");y!==void 0&&(a.useAnchoredMaxHeight=y);let l=i("observeStickyMenuGroups");l!==void 0&&(a.observeStickyMenuGroups=l);let m=i("rankByName");return m!==void 0&&(a.rankByName=m),a}function is(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function as(e,n){return is(e.group).some(t=>t.includes(n))}function ss(e,n,t,r){return t==="fuzzy-label"?Fr(e,n,r):fn(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function Hr(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return fn(e);let i=ss(e,o,t,r),a=new Set(i),s=fn(e).filter(d=>!a.has(d)&&as(d,o));return[...i,...s]}var z=require("react/jsx-runtime"),$r="model",Br=320;function ds(e){return e.command!==$r||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function ls(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var us={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function zr(e){let n=pn(e.load);function t(r){let o=r.popup,i=o?.state??us,a=(0,O.useCallback)(u=>i.subscribe(u),[i]),s=(0,O.useCallback)(()=>i.getSnapshot(),[i]),d=(0,O.useSyncExternalStore)(a,s),c=e.native();return o===void 0||c===void 0?null:!ds(d)||o.settle===void 0?(0,z.jsx)(c,{...r}):(0,z.jsx)(cs,{popup:o,state:d,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function cs({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let d=(0,O.useRef)(null),c=(0,O.useRef)(null),u=(0,O.useRef)(null),p=(0,O.useMemo)(()=>Or(o),[o]),g=n.searchMode,y=(0,O.useMemo)(()=>Hr(n.options,n.search,g,r.rankByName),[n.options,n.search,g,r.rankByName]),l=(0,O.useMemo)(()=>cn(y),[y]),[m,f]=(0,O.useState)({}),[h,S]=(0,O.useState)(()=>Ur(y));(0,O.useEffect)(()=>{S(Ur(y))},[n.search,n.options]);let v=Gr(y,h),R=fs(r,d,n);(0,O.useEffect)(()=>{let x=u.current;if(!(x===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(x)},[r.observeStickyMenuGroups,n.open,n.status,l]),(0,O.useEffect)(()=>{d.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[v,y]),(0,O.useEffect)(()=>{if(!n.open)return;let x=N=>{let L=d.current;L!==null&&N.target instanceof Node&&L.contains(N.target)||e.dismiss()};return o?.addEventListener("pointerdown",x,!0),()=>{o?.removeEventListener("pointerdown",x,!0)}},[o,e,n.open]),(0,O.useEffect)(()=>{n.open&&(ls(o?.defaultView?.navigator)||c.current?.focus())},[o,n.open]);let A=(0,O.useCallback)((x,N)=>{if(N===void 0||s===void 0){e.settle?.(e.binding,x);return}let L=un(x);if(L===void 0){e.settle?.(e.binding,x);return}Wr(e,()=>s({...L,reasoningEffort:N}))},[e,s]),M=(0,O.useCallback)(x=>{let N=un(x);if(N===void 0)return;let L=Kn(i??[],N);return _r(L?.efforts??[],{remembered:m[x.id],isCurrent:a?.provider===N.provider&&a?.model===N.model,currentEffort:a?.reasoningEffort,defaultEffort:L?.defaultEffort})},[i,a,m]),E=(0,O.useCallback)(x=>{A(x,M(x))},[M,A]),C=(0,O.useCallback)((x,N)=>{f(L=>({...L,[x.id]:N})),A(x,N)},[A]),b=(0,O.useCallback)(()=>{let x=y[v];x!==void 0&&E(x)},[v,E,y]),I=(0,O.useCallback)(x=>{y.length!==0&&S(N=>(Gr(y,N)+x+y.length)%y.length)},[y]),_=x=>{switch(x.key){case"ArrowDown":x.preventDefault(),I(1);return;case"ArrowUp":x.preventDefault(),I(-1);return;case"Enter":x.preventDefault(),b();return;case"Tab":if(!x.shiftKey&&y.length===0)return;x.preventDefault(),x.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":x.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(p===void 0)return null;let D=n.searchLabels?.placeholder??t?.("search.placeholder")??"",Y=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,J=(x,N)=>(0,z.jsx)(Mr,{option:x,active:N===v,catalog:i,pointed:N===v?M(x):void 0,classes:p,primitives:r,onChoose:()=>{E(x)},onPickEffort:L=>{C(x,L)},onHover:()=>{S(N)},t},x.id),F=0,X=l.map(({group:x,rows:N})=>{let L=N.map(W=>J(W,F++));return x===void 0?(0,z.jsx)(O.Fragment,{children:L},"ungrouped"):r.MenuGroup===void 0?(0,z.jsx)(O.Fragment,{children:L},`group:${x.name}`):(0,z.jsx)(r.MenuGroup,{label:x.label,children:L},`group:${x.name}`)}),oe=(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("input",{ref:c,className:p.search,type:"text",placeholder:D,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:x=>{e.setSearch(x.currentTarget.value)}}),n.submitting&&(0,z.jsx)("div",{className:p.status,children:t?.("status.applying")??""}),!n.submitting&&y.length===0&&(0,z.jsx)("div",{className:p.status,children:Y}),y.length>0&&(0,z.jsx)("div",{ref:u,role:"listbox","aria-label":t?.("listbox.aria")??"",className:p.viewport,children:X})]}),we={className:p.card,style:{maxHeight:R},"aria-label":t?.("overlay.aria")??$r,onKeyDown:_};return r.MenuSurface===void 0?(0,z.jsx)("div",{ref:d,...we,children:oe}):(0,z.jsx)(r.MenuSurface,{ref:d,...we,children:oe})}function Ur(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function Gr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function fs(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?Br:r(n,Br,t)}var ee=require("react");var ps=/\s/u;function Ve(e){return ps.test(e)?`@"${e}"`:`@${e}`}var Yn="application/x-dsh-composer+json";var gs=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function qr(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function jr(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,d=s.path;typeof d!="string"||d===""||i.push({path:d,name:typeof s.name=="string"&&s.name!==""?s.name:Xn(d),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function Jn(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function Kr(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=ms(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function ms(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&hs(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function hs(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function Vr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return gs[n[1]?.toLowerCase()??""]}function Xn(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function Yr(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var De=require("react/jsx-runtime"),ys="data-dsh-better-attach-item",bs="data-dsh-better-attach-selected",ws=4500,Ss=new Set(["a","c","x","insert"]),vs=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function Xr(e){function n(t){let r=e.native();return r===void 0?null:(0,De.jsx)(ks,{native:r,props:t,deps:e})}return n}function ks({native:e,props:n,deps:t}){let r=(0,ee.useRef)(null),[o,i]=(0,ee.useState)(!1),[a,s]=(0,ee.useState)(null),d=(n.attachments??[]).length>0,c=(0,ee.useRef)(n);c.current=n;let u=(0,ee.useRef)(o);u.current=o;let p=(y,l)=>n.t?.(y,l)??t.translate()?.(y,l)??"",g=(0,ee.useRef)(p);return g.current=p,(0,ee.useEffect)(()=>{let y=r.current;if(y===null)return;let l=y.querySelector('[role="group"]');if(l!==null)for(let m of Array.from(l.children)){if(!(m instanceof HTMLElement))continue;m.toggleAttribute(ys,!0);let f=Rs(m);f!==null&&f.toggleAttribute(bs,o)}},[o,n.attachments]),(0,ee.useEffect)(()=>{if(a===null)return;let y=globalThis.setTimeout(()=>{s(null)},ws);return()=>{globalThis.clearTimeout(y)}},[a]),(0,ee.useEffect)(()=>{let y=r.current;if(y===null)return;let l=y.closest("[data-composer-card]");if(!(l instanceof HTMLElement))return;let m=l.ownerDocument,f=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,h=()=>{u.current&&i(!1)},S=()=>{let b=l.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},v=b=>b instanceof Node&&l.contains(b),R=b=>{let I=b.key.toLowerCase();if(vs.has(I))return;let _=b.metaKey||b.ctrlKey;if(_&&!b.altKey&&I==="a"){v(b.target)&&f(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(_&&!b.altKey&&I==="c"&&u.current&&v(b.target)&&!S()){b.preventDefault(),Es(c.current,t,s,g.current);return}_&&!b.altKey&&Ss.has(I)||h()},A=()=>{h()},M=b=>{let _=c.current.attachments??[],D=b.clipboardData;if(!u.current||_.length===0||D===null)return;let Y=[],J=[];for(let F of _){let X=t.pathOf(F.file);if(X===""){J.push(F.file.name);continue}Y.push({path:X,name:F.file.name,type:F.file.type,kind:F.kind})}if(Y.length>0){let F=D.getData("text/plain");D.setData(Yn,qr({text:F,attachments:Y})),D.setData("text/plain",Jn(F,Y.map(X=>X.path)))}J.length>0&&s(g.current("attach.copySkipped",{count:String(J.length)}))},E=b=>{let I=b.clipboardData;if(I===null||f(b.target)===null||Array.from(I.types).includes("Files"))return;let _=()=>c.current,D=jr(I.getData(Yn)),Y=D===void 0?Kr(I.getData("text/plain")):void 0;if(D===void 0&&Y===void 0)return;let J=xs(c.current.phase?.(),g.current);if(J!==void 0){b.preventDefault(),b.stopPropagation(),s(J);return}if(b.preventDefault(),b.stopPropagation(),h(),D!==void 0){Jr(D,_,t,s,g.current);return}Y!==void 0&&Jr({text:Y.text,attachments:Y.paths.map(F=>{let X=Vr(F)??"";return{path:F,name:Xn(F),type:X,kind:X===""?"file":"image"}})},_,t,s,g.current)};m.addEventListener("keydown",R,!0),l.addEventListener("paste",E,!0);let C=b=>{let I=b.relatedTarget;I instanceof Node&&l.contains(I)||h()};return l.addEventListener("focusout",C),m.addEventListener("copy",M),m.addEventListener("pointerdown",A,!0),()=>{m.removeEventListener("keydown",R,!0),m.removeEventListener("copy",M),l.removeEventListener("paste",E,!0),l.removeEventListener("focusout",C),m.removeEventListener("pointerdown",A,!0)}},[t]),(0,De.jsxs)("div",{ref:r,className:d?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,De.jsx)(e,{...n}),a!==null&&(0,De.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function xs(e,n){return ge(e)?n("attach.pasteBusy"):void 0}function Es(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let d=n.pathOf(s.file);d===""?a+=1:i.push(d)}i.length>0&&globalThis.navigator?.clipboard?.writeText(Jn("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function Jr(e,n,t,r,o){let i=n();if(Qn(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){Qn(i,e.attachments.map(u=>u.path).join(`
`));return}let d=(i.attachments??[]).map(u=>t.pathOf(u.file)).filter(u=>u!==""),{accepted:c}=Yr(e.attachments,d);c.length!==0&&(async()=>{let u=[],p=[],g=0;for(let l of c){let m=await Cs(a,s,l);m.kind==="file"?u.push(m.file):m.kind==="mention"?p.push(m.mention):g+=1}let y=n();p.length>0&&Qn(y,p.join(" ")),u.length>0&&y.onAddFiles?.(u),g>0&&r(o("attach.pasteMissing",{count:String(g)})),p.length>0&&r(o("attach.pasteReferenced",{count:String(p.length)}))})()}function Qn(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function Cs(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Ve(t.path)}:{kind:"missing"}}function Rs(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var Ts="better.focusComposer",Ls=Object.freeze(["focus input","focus composer","message input"]),Ye="command.focusComposer",As=Object.freeze(["page","editable","terminal"]),Is=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Ps="[data-composer-input], [role='textbox'][aria-multiline='true']";function Zr(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Ps)!=null}function Zn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var Qr=e=>typeof e=="string"&&e!==""?e:void 0;function Je(e){let t=Zn(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return Qr(t.key);let r=Zn(e,"sessions");return Qr(r?.list?.getSnapshot?.()?.current)}function eo(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=Zn(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Os(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Ns(e,n){return{id:Ts,label:n,aliases:Ls,defaults:Is,regions:As,modals:[],resolve:Os(e)}}function no(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ns(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var to=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Ye]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","continue.menuAria":"\u8BBE\u5B9A\u5B9A\u65F6\u7EE7\u7EED","continue.schedule":"\u5B9A\u65F6\u7EE7\u7EED","continue.hours":"\u5C0F\u65F6","continue.minutes":"\u5206\u949F","continue.set":"\u8BBE\u5B9A","continue.scheduling":"\u8BBE\u5B9A\u4E2D\u2026","continue.retryAfter":"\u6309\u5EFA\u8BAE\u65F6\u95F4","continue.scheduled":"\u5DF2\u8BBE\u5B9A","continue.scheduleFailed":"\u5B9A\u65F6\u7EE7\u7EED\u8BBE\u5B9A\u5931\u8D25","continue.invalidDelay":"\u8BF7\u586B\u5199\u6709\u6548\u7684\u5C0F\u65F6\u6216\u5206\u949F","continue.taskTitle":"\u7EE7\u7EED\u672C\u4F1A\u8BDD","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002","input.nav":"\u8F93\u5165","input.heading":"\u8F93\u5165","input.triggerSwitch":"\u8F93\u5165\u89E6\u53D1\u65F6\u5207\u82F1\u6587","input.triggerSwitchHint":"\u6253\u51FA / \u6216 @ \u8BA9\u83DC\u5355\u5F00\u51FA\u65F6\u628A\u8F93\u5165\u6CD5\u5207\u5230\u82F1\u6587\uFF0C\u9009\u4E2D\u83DC\u5355\u9879\u3001\u6309 Esc\u3001\u79BB\u5F00\u8F93\u5165\u6846\u3001\u5207\u6362\u7A97\u53E3\u6216\u53D1\u5B8C\u6D88\u606F\u65F6\u5207\u56DE\u3002\u9700\u8981 macOS\uFF0C\u4E14\u8F93\u5165\u6CD5\u7528 Shift \u5207\u6362\u4E2D\u82F1\u6587\uFF08\u8C46\u5305\u3001\u641C\u72D7\u3001\u7CFB\u7EDF\u62FC\u97F3\u9ED8\u8BA4\u90FD\u662F\uFF09\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Ye]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","continue.menuAria":"Schedule a later resume","continue.schedule":"Schedule a resume","continue.hours":"Hours","continue.minutes":"Minutes","continue.set":"Set","continue.scheduling":"Scheduling\u2026","continue.retryAfter":"Use suggested time","continue.scheduled":"Scheduled","continue.scheduleFailed":"Could not schedule the resume","continue.invalidDelay":"Enter a valid hour or minute","continue.taskTitle":"Resume this conversation","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen.","input.nav":"Input","input.heading":"Input","input.triggerSwitch":"Switch to English when a trigger opens","input.triggerSwitchHint":"When typing / or @ opens the trigger menu the input method moves to English, and returns when you pick a menu item, press Escape, leave the input box, switch windows, or finish sending a message. Needs macOS and an input method that toggles Chinese/English with Shift (Doubao, Sogou and Apple Pinyin all do by default)."}});var ro="dsh-better-effort",_s=`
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
`;function oo(e){if(e===void 0)return()=>{};if(e.getElementById(ro)!==null)return()=>{};let n=e.createElement("style");return n.id=ro,n.textContent=_s,e.head.append(n),()=>{n.remove()}}var so="dsh-better.layout-widths",Me=Object.freeze({sidebar:null,rightbar:null});function lo(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function gn(e){if(e===void 0)return Me;let n;try{n=e.getItem(so)}catch{return Me}if(n===null||n==="")return Me;let t;try{t=JSON.parse(n)}catch{return Me}if(typeof t!="object"||t===null||Array.isArray(t))return Me;let r=t;return{sidebar:io(r.sidebar),rightbar:io(r.rightbar)}}function uo(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(so,JSON.stringify(t))}catch{}}function io(e){return lo(e)?Math.round(e):null}function co(e){if(typeof e!="string")return Me;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:ao(n[0]),rightbar:ao(n[2])}}function ao(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return lo(t)?Math.round(t):null}function fo(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function po(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function go(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var Ds="[data-shell-bottom]",Ms="[data-side]",Fs="data-better-floatbar",Ws="[data-sidebar-right-panel]",Hs='[class*="_sidebarCol"]',Bs='[class*="_rightbarCol"]',Us=600;function Gs(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function ho(e,n){let t=Gs(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of go(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function mo(e){return e.querySelector(Ds)?.parentElement??null}function $s(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=co(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??et(e.querySelector(Hs)),rightbar:zs(e)??(r?null:o.rightbar??et(e.querySelector(Bs)))}}function zs(e){return e.hasAttribute(Fs)?et(e.querySelector(Ws)):null}function et(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function yo(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,d=()=>n.defaultView,c=()=>(r!==null&&r.isConnected||(r=mo(n)),r),u=()=>{let f=c();return f===null?null:$s(f,d())},p=f=>{let h=f?.getAttribute("data-side");return h==="sidebar"||h==="rightbar"?h:null},g=f=>{let h=u();if(h===null)return;let S=fo(f.before,h,f.side);S.sidebar===void 0&&S.rightbar===void 0||uo(t,po(gn(t),S))},y=f=>{if(s!==null)return;let h=f.target,S=typeof h?.closest=="function"?h.closest(Ms):null;if(S===null)return;let v=u();v!==null&&(s={side:p(S),before:v})},l=()=>{let f=s;if(s=null,f===null)return;let h=d()?.requestAnimationFrame;if(h===void 0){g(f);return}h.call(d(),()=>g(f))},m=()=>{if(o=null,a)return;let f=mo(n);if(f!==null){r=f;return}if(i>=Us)return;i+=1;let h=d()?.requestAnimationFrame;h!==void 0&&(o=h.call(d(),m))};return{attach(){a=!1,i=0;let f=d();return f?.addEventListener("pointerdown",y,!0),f?.addEventListener("pointerup",l,!0),f?.addEventListener("pointercancel",l,!0),m(),()=>{a=!0,s=null,r=null,f?.removeEventListener("pointerdown",y,!0),f?.removeEventListener("pointerup",l,!0),f?.removeEventListener("pointercancel",l,!0),o!==null&&f?.cancelAnimationFrame(o),o=null}}}}var bo="dsh-better.panel-grow",Fe=Object.freeze({expandWindow:!0}),qs=2;function mn(e){if(e===void 0)return Fe;let n;try{n=e.getItem(bo)}catch{return Fe}if(n===null||n==="")return Fe;let t;try{t=JSON.parse(n)}catch{return Fe}if(typeof t!="object"||t===null||Array.isArray(t))return Fe;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:Fe}function wo(e,n){if(e!==void 0)try{e.setItem(bo,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function So(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=js(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function vo(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>qs?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function js(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var hn=require("react"),K=require("react/jsx-runtime");function Ks(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function xo(e){let n=Ks(e.translate),[t,r]=(0,hn.useState)(()=>e.float().float),[o,i]=(0,hn.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,hn.useState)(()=>e.grow().expandWindow);return(0,K.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,K.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,K.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,K.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,K.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:d=>{let c=d.target.checked;r(c),e.saveFloat({float:c})}})]}),(0,K.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,K.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,K.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,K.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:d=>{let c=d.target.checked;i(c),e.saveDismiss({dismissOnOutsideClick:c})}})]}),(0,K.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,K.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,K.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,K.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:d=>{let c=d.target.checked;s(c),e.saveGrow({expandWindow:c})}})]}),(0,K.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var Vs=`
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
`,ko="dsh-better/layout.css";function Eo(e){let n=`style[data-plugin-css=${JSON.stringify(ko)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=ko,t.textContent=Vs,e.head.append(t),()=>{t.remove()}}var Ro=require("react"),me=require("react/jsx-runtime");function Ys(e){return{heading:e("input.heading"),triggerSwitch:e("input.triggerSwitch"),triggerSwitchHint:e("input.triggerSwitchHint")}}function To(e){let n=Ys(e.translate),[t,r]=(0,Ro.useState)(()=>e.enabled);return(0,me.jsxs)("section",{className:"dsh-better-input-page","data-testid":"input-section",children:[(0,me.jsx)("h2",{className:"dsh-better-input-heading",children:n.heading}),(0,me.jsxs)("label",{className:"dsh-better-input-row",children:[(0,me.jsx)("span",{className:"dsh-better-input-title",children:n.triggerSwitch}),(0,me.jsx)("input",{type:"checkbox",className:"dsh-better-input-switch","data-testid":"ime-switch",checked:t,onChange:o=>{let i=o.target.checked;r(i),e.saveEnabled(i)}})]}),(0,me.jsx)("p",{className:"dsh-better-input-hint","data-testid":"ime-switch-hint",children:n.triggerSwitchHint})]})}var Js=`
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
`,Co="dsh-better/input.css";function Lo(e){let n=`style[data-plugin-css=${JSON.stringify(Co)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Co,t.textContent=Js,e.head.append(t),()=>{t.remove()}}var Xs="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",Qs="[data-sidebar-right-panel]",Zs="[data-rightbar-col]",xe="data-better-panel-grow",Ao="dsh-better-panel-grow",ed=`
[${xe}] { transition: none !important; }
[${xe}] [data-side] { transition: none !important; }
[${xe}] [data-dockkit-host="dock"],
[${xe}] [data-dockkit-empty],
[${xe}] [data-dockkit-divider] { transition: none !important; }
`.trim(),nt=Symbol.for("dsh-better.panel-grow");function No(e){let{layout:n,window:t,document:r}=e;if(Io(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,d,c=!1,u=(y,l)=>{o.call(n,y,l),a=l;try{let m=r.documentElement.dataset.fullscreen==="true",f=nd(r),h=So({enabled:mn(e.storage).expandWindow,desktop:e.desktop,track:y,fullscreen:m||l,panelWidth:f,geometry:Po(t),growth:s});Oo(t,h.action),s=h.growth,h.reason==="grown"&&d===void 0?d=td(r):h.reason==="disabled"&&(d?.(),d=void 0)}catch{}},p=()=>{i.call(n);try{let y=r.documentElement.dataset.fullscreen==="true",l=vo({desktop:e.desktop,fullscreen:y||a,geometry:Po(t),growth:s});Oo(t,l.action),s=l.growth}catch{}};return n.openRightbar=u,n.closeRightbar=p,Object.defineProperty(n,nt,{value:{open:u,close:p},enumerable:!1,configurable:!0}),()=>{c||(c=!0,s=null,d?.(),d=void 0,n.openRightbar===u&&(n.openRightbar=o),n.closeRightbar===p&&(n.closeRightbar=i),Io(n)?.open===u&&Reflect.deleteProperty(n,nt))}}function Io(e){let n=e[nt];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function nd(e){let t=(e.querySelector(Xs)??e.querySelector(Qs))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function Po(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function Oo(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function td(e){let n=e.querySelector(Zs)?.parentElement;if(!(!n||n.setAttribute===void 0))return rd(e),n.setAttribute(xe,""),()=>n.removeAttribute?.(xe)}function rd(e){if(e.getElementById?.(Ao)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Ao,n.textContent=ed,e.head.appendChild(n))}var Mo="dsh.float-dismiss",We=Object.freeze({dismissOnOutsideClick:!0});function yn(e){if(e===void 0)return We;let n;try{n=e.getItem(Mo)}catch{return We}if(n===null||n==="")return We;let t;try{t=JSON.parse(n)}catch{return We}if(typeof t!="object"||t===null||Array.isArray(t))return We;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:We}function Fo(e,n){if(e!==void 0)try{e.setItem(Mo,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function Wo(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!tt(e,od)}function tt(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var _o=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function Do(e){let n=e;return n===null||typeof n!="object"||n.hidden===!0||typeof n.getAttribute=="function"&&n.getAttribute("aria-hidden")==="true"?!1:typeof n.checkVisibility=="function"?n.checkVisibility():typeof n.getClientRects=="function"?n.getClientRects().length>0:!0}function Ho(e){if(typeof e.querySelectorAll=="function")return Array.from(e.querySelectorAll(_o)).some(Do);let n=e.querySelector(_o);return n!==null&&Do(n)}var od=["[data-dsh-float-surface]","[data-side]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var Bo="dsh-better.sidebar-float",He=Object.freeze({float:!0});function Ee(e){if(e===void 0)return He;let n;try{n=e.getItem(Bo)}catch{return He}if(n===null||n==="")return He;let t;try{t=JSON.parse(n)}catch{return He}if(typeof t!="object"||t===null||Array.isArray(t))return He;let r=t.float;return typeof r=="boolean"?{float:r}:He}function Uo(e,n){if(e!==void 0)try{e.setItem(Bo,JSON.stringify({float:n.float}))}catch{}}var qo="[data-rightbar-col]",bn="[data-sidebar-right-panel][data-sidebar-right-open]",Xe="data-better-floatbar",Go="dsh-better-sidebar-float",$o="[data-sidebar-right-toggle]",it="data-dsh-float-surface",id="[data-sidebar-right-panel]["+it+"]",ad=`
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
`.trim(),ot=Symbol.for("dsh-better.sidebar-float");function jo(e){let{layout:n,document:t,storage:r}=e;if(zo(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=l=>{Ee(r).float&&yn(r).dismissOnOutsideClick&&t.querySelector(bn)!==null&&(tt(l.target,"[data-sidebar-right-expand]")||Wo(l.target)&&t.querySelector($o)?.click?.())},d=t.defaultView??t;d.addEventListener?.("pointerdown",s,!0);let c=l=>{l.key==="Escape"&&(l.defaultPrevented===!0||l.isComposing===!0||Ee(r).float&&t.querySelector(bn)!==null&&(Ho(t)||(l.preventDefault?.(),l.stopPropagation?.(),t.querySelector($o)?.click?.())))};d.addEventListener?.("keydown",c,!0);let u=(l,m)=>{let f=Ee(r).float;o.call(n,f?!1:l,m),f?sd(t):rt(t)},p=()=>{i.call(n),rt(t)};n.openRightbar=u,n.closeRightbar=p,Object.defineProperty(n,ot,{value:{open:u,close:p},enumerable:!1,configurable:!0});let y=t.querySelector(bn);return y!==null&&Ee(r).float&&u(!1,y.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,rt(t),d.removeEventListener?.("pointerdown",s,!0),d.removeEventListener?.("keydown",c,!0),n.openRightbar===u&&(n.openRightbar=o),n.closeRightbar===p&&(n.closeRightbar=i),zo(n)?.open===u&&Reflect.deleteProperty(n,ot))}}function zo(e){let n=e[ot];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function sd(e){let n=e.querySelector(qo)?.parentElement;n!=null&&(dd(e),n.setAttribute?.(Xe,""),e.querySelector(bn)?.setAttribute?.(it,""))}function rt(e){e.querySelector(qo)?.parentElement?.removeAttribute?.(Xe),e.querySelector(id)?.removeAttribute?.(it)}function dd(e){if(e.getElementById?.(Go)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Go,n.textContent=ad,e.head.appendChild(n))}var Ko="sessionCompaction";var Vo="dsh-better-compaction",at="dshBetter_compactionStat",ld=`
.${at} {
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

`;function Yo(e){if(e===void 0)return()=>{};if(e.getElementById(Vo)!==null)return()=>{};let n=e.createElement("style");return n.id=Vo,n.textContent=ld,e.head.append(n),()=>{n.remove()}}var Xo=require("react/jsx-runtime");function ud(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function cd(){}function Jo({useProjection:e,t:n}){let r=ud((e??cd)(Ko),n);return r===null?null:(0,Xo.jsx)("span",{className:at,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var st="conversation.composer.dock",Qo="better-compaction";var Z=require("react");var wn="continue",lt="conversation.chat.turnTail",Zo="better-continue";var fd=new Set(["aborted","interrupted"]),ei=new Set(["RATE_LIMIT","QUOTA","ACCOUNT_QUOTA"]);function ni(e){let n=e.end?.reason,t=n?.kind,r=t!==void 0&&fd.has(t),o=n?.error?.code,i=t==="error"&&typeof o=="string"&&ei.has(o);return!r&&!i?!1:e.latest&&!e.pending}function Sn(e){let n=e?.reason?.error?.providerRetryAfterMs;return typeof n!="number"||!Number.isFinite(n)?null:dt(n)}var pd=10080*60*1e3;function dt(e){return Math.max(1,Math.ceil(e/6e4))*60}var gd=/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/u,md=/before\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*UTC([+-]\d{1,2})(?::?(\d{2}))?/iu;function hd(e,n){let[,t,r,o,i,a]=n;if(t===void 0||r===void 0||i===void 0)return null;let s=Number(t),d=Number(r),c=Number(o??"0"),p=(i.startsWith("-")?-1:1)*(Math.abs(Number(i))*60+Number(a??"0"));if(s>23||d>59||c>59||Math.abs(p)>840)return null;let g=new Date(e+p*6e4),y=g.getUTCFullYear(),l=g.getUTCMonth(),m=g.getUTCDate(),f=Date.UTC(y,l,m,s,d,c)-p*6e4;return f>e?f:f+1440*60*1e3}function yd(e,n){if(typeof e!="string")return null;let t=md.exec(e);if(t!==null)return hd(n,t);let r=gd.exec(e);if(r===null)return null;let[,o,i,a,s,d,c]=r;if(o===void 0||i===void 0||a===void 0||s===void 0||d===void 0)return null;let u=[o,i,a,s,d,c??"0"].map(Number),[p,g,y,l,m,f]=u;if(p===void 0||g===void 0||y===void 0||l===void 0||m===void 0||f===void 0)return null;let h=new Date(p,g-1,y,l,m,f);return h.getFullYear()===p&&h.getMonth()===g-1&&h.getDate()===y&&h.getHours()===l&&h.getMinutes()===m&&h.getSeconds()===f?h.getTime():null}function bd(e){if(e!==void 0)for(let n=e.length-1;n>=0;n-=1){let t=e[n]?.attempts;if(!(t===void 0||t.length===0))return t[t.length-1]}}function ut(e,n){let t=e?.code;if(typeof t!="string"||!ei.has(t))return null;let r=e?.providerRetryAfterMs;if(typeof r=="number"&&Number.isFinite(r))return dt(r);let o=yd(e?.message,n);if(o===null)return null;let i=o-n;return i<=0||i>pd?null:dt(i)}function ti(e,n){return ut(bd(e)?.failure,n)}function oi(e,n){if(!Number.isFinite(e)||!Number.isFinite(n)||e<0||n<0)return null;let t=e*3600+n*60;return t>0?t:null}function wd(e,n,t){return{title:t,prompt:wn,timing:{kind:"after",after_seconds:n},target:{kind:"session",sessionId:e}}}function Sd(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}function ri(e){return e instanceof Error&&e.message.trim()?e.message:typeof e=="string"&&e.trim()?e:"\u5BBF\u4E3B\u672A\u7ED9\u51FA\u539F\u56E0"}async function ii(e,n,t,r){let o=wd(n,t,r),i;try{i=await e.create(o)}catch(a){throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${ri(a)}`)}if(Sd(i))throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${ri(i.error)}`)}var ai="dsh-better-continue",Re="dshBetter_continue",ct="dshBetter_continueStandalone",ft="dshBetter_continueRow",Ce="dshBetter_continueMenu",pt="dshBetter_continueError",vn="dshBetter_continueSchedule",gt="dshBetter_continueScheduleFields",kn="dshBetter_continueScheduleField",Qe="dshBetter_continueScheduleInput",mt="dshBetter_continueScheduleActions",Te="dshBetter_continueScheduleAction",ht="dshBetter_continueScheduleError",yt="dshBetter_continueScheduleStatus",vd=`
.${ft} {
  position: relative;
  align-self: flex-end;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
}

.${Re} {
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
.${ct} {
  border-radius: var(--dsw-radius-sm, 6px);
}

.${Re}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${Re}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${Re}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${Ce} {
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

.${Ce}:hover:not(:disabled),
.${Ce}[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${Ce}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Ce}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${pt} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}

/* Opaque on purpose: the panel floats over arbitrary transcript content. The
   skin may publish layer-2 as a translucent ground colour, so the solid twin
   pins alpha 1 while keeping the hue the skin chose. */
.${vn} {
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
  .${vn} {
    animation: none;
  }
}

.${gt} {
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

.${mt} {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.${Te} {
  padding: 2px 8px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
}

.${Te}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.${Te}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Te}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${ht} {
  color: var(--dsw-alias-state-business-primary);
}

.${yt} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function si(e){if(e===void 0)return()=>{};if(e.getElementById(ai)!==null)return()=>{};let n=e.createElement("style");return n.id=ai,n.textContent=vd,e.head.append(n),()=>{n.remove()}}var U=require("react/jsx-runtime"),kd="model-retry",di=[];function xd(e){return e instanceof Error?e.message:String(e)}function Ed(e,n){return e.length>0&&e[e.length-1]===n}function bt(){}function li(e){return e.trim()===""?Number.NaN:Number(e)}function Cd({t:e,hours:n=1,minutes:t=0,retryAfterSeconds:r=null,busy:o=!1,error:i=null,onHoursChange:a=()=>{},onMinutesChange:s=()=>{},onSubmit:d=()=>{},onRetryAfter:c=()=>{}}){let u=typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;return(0,U.jsxs)("div",{className:vn,"data-testid":"better-continue-schedule",role:"group","aria-label":e("continue.schedule"),children:[(0,U.jsxs)("div",{className:gt,children:[(0,U.jsxs)("label",{className:kn,children:[(0,U.jsx)("span",{children:e("continue.hours")}),(0,U.jsx)("input",{className:Qe,"data-testid":"better-continue-hours",type:"number",min:"0",step:"1",value:n,"aria-label":e("continue.hours"),onChange:p=>a(li(p.currentTarget.value))})]}),(0,U.jsxs)("label",{className:kn,children:[(0,U.jsx)("span",{children:e("continue.minutes")}),(0,U.jsx)("input",{className:Qe,"data-testid":"better-continue-minutes",type:"number",min:"0",step:"1",value:t,"aria-label":e("continue.minutes"),onChange:p=>s(li(p.currentTarget.value))})]})]}),(0,U.jsxs)("div",{className:mt,children:[(0,U.jsx)("button",{type:"button",className:Te,"data-testid":"better-continue-schedule-submit",disabled:o,onClick:d,children:e(o?"continue.scheduling":"continue.set")}),u===null?null:(0,U.jsx)("button",{type:"button",className:Te,"data-testid":"better-continue-retry-after",disabled:o,onClick:c,children:e("continue.retryAfter")})]}),i===null?null:(0,U.jsx)("span",{className:ht,role:"alert",children:i})]})}function ui({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a,scheduleContinue:s,retryAfterSeconds:d}){let c=t??bt,u=r??bt,p=o??bt,g=c(B=>B),y=u(B=>B),l=p(B=>B),[m,f]=(0,Z.useState)(!1),[h,S]=(0,Z.useState)(null),[v,R]=(0,Z.useState)(!1),[A,M]=(0,Z.useState)(1),[E,C]=(0,Z.useState)(0),[b,I]=(0,Z.useState)(!1),[_,D]=(0,Z.useState)(null),[Y,J]=(0,Z.useState)(!1),F=(0,Z.useRef)(null),X=e===void 0?di:g?.nodes?.turnDataSource?.(e.turn,kd)?.getSnapshot()??di;(0,Z.useEffect)(()=>{if(!v||typeof document>"u")return;let B=q=>{q.key==="Escape"&&R(!1)},ce=q=>{let se=F.current;se!==null&&q.target instanceof Node&&!se.contains(q.target)&&R(!1)};return document.addEventListener("keydown",B),document.addEventListener("pointerdown",ce),()=>{document.removeEventListener("keydown",B),document.removeEventListener("pointerdown",ce)}},[v]);let oe=e!==void 0&&Ed(g?.timeline.turnOrder??[],e.turn),we=(y?.pendingSubmissions?.length??0)>0||ge(l?.phase);if(e===void 0||n===void 0||a===void 0||i===void 0||!ni({end:e.end?.data,latest:oe,pending:we}))return null;let x=Date.now(),N=e.end?.data?.reason?.error,L=d??Sn(e.end?.data)??ut(N,x)??ti(X,x),W=typeof L=="number"&&Number.isFinite(L)&&L>0?L:null,H=s,ie=H===void 0?`${Re} ${ct}`:Re,te=()=>{f(!0),S(null),a(n).catch(B=>{f(!1),S(xd(B))})},ze=()=>{R(B=>!B),D(null),J(!1)},Se=()=>{W!==null&&(M(Math.floor(W/3600)),C(Math.floor(W%3600/60)))},ae=()=>{let B=oi(A,E);if(B===null){D(i("continue.invalidDelay"));return}H===void 0||b||(I(!0),D(null),H(n,B).then(()=>{I(!1),R(!1),J(!0)}).catch(()=>{I(!1),D(i("continue.scheduleFailed"))}))};return(0,U.jsxs)("div",{className:ft,ref:F,children:[(0,U.jsx)("button",{type:"button",className:ie,"data-testid":"better-continue",disabled:m,onClick:te,children:i(m?"continue.sending":"continue.label")}),H===void 0?null:(0,U.jsx)("button",{type:"button",className:Ce,"data-testid":"better-continue-menu","aria-expanded":v,"aria-haspopup":"dialog","aria-label":i("continue.menuAria"),onClick:ze,children:"\u25BE"}),v&&H!==void 0?(0,U.jsx)(Cd,{t:i,hours:A,minutes:E,retryAfterSeconds:W,busy:b,error:_,onHoursChange:M,onMinutesChange:C,onSubmit:ae,onRetryAfter:Se}):null,h===null?null:(0,U.jsx)("span",{className:pt,role:"alert",children:h}),Y&&!v?(0,U.jsx)("span",{className:yt,role:"status",children:i("continue.scheduled")}):null]})}var ci="dsh-better-settings-surface",Rd='[data-shortcut-modal="settings"]',Td=`
${Rd} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function fi(e){if(e===void 0)return()=>{};if(e.getElementById(ci)!==null)return()=>{};let n=e.createElement("style");return n.id=ci,n.textContent=Td,e.head.append(n),()=>{n.remove()}}var Ld="/better/api/image-path";async function pi(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var Ad=/^(?:blob:|data:|https?:)/iu;async function wt(e,n=St()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!Ad.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function St(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:pi,lookup:async e=>{try{let n=await fetch(`${Ld}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function vt(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var gi="dsh-better-image-attachment",Ze="dshBetter_imageRef",Id=`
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
`;function mi(e){if(e===void 0)return()=>{};if(e.getElementById(gi)!==null)return()=>{};let n=e.createElement("style");return n.id=gi,n.textContent=Id,e.head.append(n),()=>n.remove()}var en=require("react/jsx-runtime");function hi(e){return(0,en.jsxs)("span",{className:Ze,title:e.raw,children:[(0,en.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,en.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var Be=require("react/jsx-runtime"),kt="better.image.reference";function yi(){return(0,Be.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,Be.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,Be.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,Be.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var wi="lionad.image",Pd="@",xt="better.image-attachment",Od="reference";function Nd(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function Si(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var _d=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function vi(e){return _d.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function Dd(e,n){let t=vi(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function Md(e,n,t=e,r=o=>o){let o=n?.trim()||Si(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:Dd(e,r),...vi(e)===void 0?{appearance:"file"}:{},text:Ve(e),ref:JSON.stringify(i)}}function ki(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:Si(t.path)}}function xi(e){let n=ki(e);return n===void 0?`@${e}`:Ve(n.path)}function Fd(e){return Promise.resolve(xi(e))}function Wd(e,n){let t={source:wi,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function Hd(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=Md(Nd(t,n.cwdOf(r)),e.name,t,n.translate);return Wd({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,d)=>o.insertReference?.(s,d)??!1,insertText:(s,d)=>o.actions?.insertText?.(s,d)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var Bd=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function Ud(e=()=>!1){return{trigger:Pd,name:wi,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:xi,serialize:Fd},openReference(n,t){let r=ki(t.ref);if(r===void 0||!Bd.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var bi=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function Gd(e){return{id:xt,order:20,match(n,t){bi.lastIndex=t;let r=bi.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:xt,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function $d(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function zd(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function qd(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:$d(r,"conversation")?.input?.for?.(r)}catch{return}}function Ei(e,n){let t=n.pathDeps??St(),r=!1,o=e.inject?.(["inputTriggers"],u=>{u.inputTriggers!==void 0&&u.effect(()=>{let p=u.inputTriggers.registerSource(Ud(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,p()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],u=>{let p=u.uiConversation?.userText;p!==void 0&&u.effect(()=>p.register(Gd(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:xt,priority:100},hi)),d=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:kt},yi)),c=e.inject?.(["contextMenus"],u=>{u.contextMenus!==void 0&&u.effect(()=>u.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:p=>p.path===void 0&&/^https?:/iu.test(p.url)?[]:[{id:Od,label:n.translate("image.reference"),icon:{key:kt},run:async()=>{await Hd(p,{translate:n.translate,resolvePath:g=>wt(g,t),currentSessionId:n.currentSessionId,cwdOf:g=>zd(e,g),inputFor:g=>qd(e,g),canInsertReference:()=>r,notify:g=>u.contextMenus.notify(g)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),d?.(),c?.()}}var Et="dsh-better-link-hover",re="dshBetter_linkHover",xn="dshBetter_linkHoverAddress",Ue="dshBetter_linkHoverCopy",Ci=`
.${re} {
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
.${re}::before,
.${re}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${re}::before {
  top: -20px;
}
.${re}::after {
  bottom: -20px;
}
.${re}[hidden] {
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
.${Ue} {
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
.${Ue}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${Ue}:focus-visible {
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
  .${re} {
    animation: none;
  }
}
`;function Ri(e){if(e===void 0)return()=>{};if(e.getElementById(Et)!==null)return()=>{};let n=e.createElement("style");return n.id=Et,n.textContent=Ci,e.head.append(n),()=>{n.remove()}}var jd=1200,Kd=300,Ti=8,Le=8,Vd='[data-slot="conversation.chat.flow"], [data-message-bubble]';function Yd(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function Jd(e,n,t){let r=Math.max(Le,Math.min(e.left,t.width-Le-n.width)),o=e.bottom+Ti,i=e.top-Ti-n.height,a=t.height-Le*2,s;return n.height<=a&&o+n.height<=t.height-Le?s=o:n.height<=a&&i>=Le?s=i:s=Math.max(Le,Math.min(o,t.height-Le-n.height)),{left:r,top:s}}async function Xd(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return Qd(e,n)}function Qd(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function Li(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=Ri(e),o=null,i=null,a=null,s=null,d=null,c=null,u=()=>{c!==null&&(clearTimeout(c),c=null)},p=()=>{if(o!==null)return o;let E=e.createElement("div");E.className=re,E.setAttribute("role","tooltip"),E.hidden=!0;let C=e.createElement("span");C.className=xn;let b=e.createElement("button");return b.className=Ue,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",I=>{I.preventDefault(),I.stopPropagation();let _=s?.href;_!==void 0&&Xd(_,e).then(D=>{b.textContent=n.translate(D?"link.copied":"link.copyFailed"),d!==null&&clearTimeout(d),d=setTimeout(()=>{d=null,b.textContent=n.translate("link.copy")},jd)})}),E.append(C,b),e.body.append(E),o=E,i=C,a=b,E},g=E=>{let C=p(),b=E.getBoundingClientRect(),I=C.getBoundingClientRect(),_=Jd({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:I.width,height:I.height},{width:t.innerWidth,height:t.innerHeight});C.style.left=`${_.left}px`,C.style.top=`${_.top}px`},y=()=>{s=null,u(),d!==null&&(clearTimeout(d),d=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},l=(E,C)=>{let b=p();s={anchor:E,href:C},i!==null&&(i.textContent=C),b.hidden=!1,g(E)},m=E=>{if(!(E instanceof t.Element))return;let C=E.closest("a");if(C===null||C.closest(Vd)===null)return;let b=C.getAttribute("href");if(b!==null&&Yd(b))return{anchor:C,href:b.trim()}},f=E=>o!==null&&E instanceof t.Node&&o.contains(E),h=E=>{if(f(E.target)){u();return}let C=m(E.target);C!==void 0&&(u(),l(C.anchor,C.href))},S=E=>{if(s===null)return;let C=E.relatedTarget;if(f(C)||C instanceof t.Node&&s.anchor.contains(C))return;let b=E.target;if(b instanceof t.Node){if(s.anchor.contains(b)){u(),c=setTimeout(()=>{c=null,y()},Kd);return}f(b)&&y()}},v=E=>{let C=m(E.target);C!==void 0&&l(C.anchor,C.href)},R=E=>{if(s===null)return;let C=E.relatedTarget;f(C)||C instanceof t.Node&&s.anchor.contains(C)||y()},A=E=>{E.key==="Escape"&&s!==null&&y()},M=E=>{f(E.target)||y()};return e.addEventListener("mouseover",h,!0),e.addEventListener("mouseout",S,!0),e.addEventListener("focusin",v,!0),e.addEventListener("focusout",R,!0),e.addEventListener("keydown",A,!0),e.addEventListener("scroll",M,!0),()=>{e.removeEventListener("mouseover",h,!0),e.removeEventListener("mouseout",S,!0),e.removeEventListener("focusin",v,!0),e.removeEventListener("focusout",R,!0),e.removeEventListener("keydown",A,!0),e.removeEventListener("scroll",M,!0),u(),d!==null&&(clearTimeout(d),d=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function Ct(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Ai(e){if(e===void 0)return;let n=Ct(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function Zd(e,n){let t=Ct(e.trim()),r=Ct(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Ii(e){let n=e.cwd,t=Ai(n)===void 0?e.workspacePath:n,r=Ai(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&Zd(t,e.home)?"~":r}var Rt="dsh-better-session-repo",he="data-better-repo",ye="data-better-rename",Pi=`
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
`;function Tt(e){if(e===void 0)return()=>{};if(e.getElementById(Rt)!==null)return()=>{};let n=e.createElement("style");return n.id=Rt,n.textContent=Pi,e.head.append(n),()=>{n.remove()}}var el="[data-conversation-header-corner]",nl='[class*="crumbCurrent"]';function Oi(e,n){let t=e.defaultView,r=e.documentElement,o=Tt(e),i,a,s,d,c=!1,u=()=>{a!==void 0&&(a.nav.removeAttribute(he),a.crumb?.removeAttribute(ye),a=void 0)},p=()=>{if(i!==void 0&&i.isConnected)return i;let v=(e.querySelector(el)?.parentElement??null)?.querySelector("nav")??void 0;return i=v,v},g=()=>{if(c)return;let h=n.sessionId(),S=h===void 0?void 0:n.repoOf(h);if(S===void 0){u();return}let v=p();if(v===void 0){u();return}v.getAttribute(he)!==S&&v.setAttribute(he,S);let R=v.querySelector(nl);(a?.nav!==v||a.crumb!==R)&&(a?.crumb?.removeAttribute(ye),R?.setAttribute(ye,""),a={nav:v,crumb:R})},y=()=>{if(!(c||s!==void 0||d!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,g()});return}d=setTimeout(()=>{d=void 0,g()},16)}},l=h=>{if(c||h.defaultPrevented||h.button!==0||h.metaKey||h.ctrlKey||h.shiftKey||h.altKey)return;let S=h.target;if(S===null||typeof S.closest!="function")return;let v=S.closest(`[${he}]`);if(v===null)return;let R=v.querySelector(`[${ye}]`);if(R===null||!(S===R||R.contains(S)))return;let A=n.sessionId();if(A===void 0)return;h.preventDefault();let M=n.titleOf(A)??R.textContent??"";Promise.resolve(n.requestRename(A,M)).catch(()=>!1)},m;r!=null&&typeof MutationObserver=="function"&&(m=new MutationObserver(y),m.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",l);let f=n.observe?.(y);return g(),()=>{c||(c=!0,m?.disconnect(),e.removeEventListener("click",l),f?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),d!==void 0&&clearTimeout(d),s=void 0,d=void 0,u(),i=void 0,o())}}var tl="session.rename",rl="/rename";function Rn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function Cn(e,n){if(!(e===null||typeof e!="object"))return e[n]}function Di(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var En=e=>typeof e=="string"&&e!==""?e:void 0;function Mi(e){let n=Di(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function Fi(e){return Cn(Rn(e,"sessions"),"list")}function Ni(e){return Cn(Rn(e,"workspaces"),"list")}function ol(e){return En(Cn(Cn(Rn(e,"remote"),"$host"),"home"))}function _i(e,n){let r=Mi(Fi(e))?.byId?.[n];return r??void 0}async function il(e,n,t){let r=Rn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=c=>c.disabled!==!0&&c.children===void 0,s=i.find(c=>c.commandId===tl&&a(c))??i.find(c=>typeof c.id=="string"&&c.id.endsWith(rl)&&a(c)),d=typeof s?.id=="string"?s.id:void 0;return d===void 0||typeof o.select!="function"?!1:(o.select(d),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function al(e){return{sessionId:()=>Je(e),repoOf:n=>{let t=_i(e,n),o=Mi(Ni(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Ii({cwd:En(t?.cwd),workspacePath:En(o?.path),home:ol(e)})},titleOf:n=>En(_i(e,n)?.displayTitle),requestRename:(n,t)=>il(e,n,t),observe:n=>{let t=[];for(let r of[Fi(e),Ni(e)]){let o=Di(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function Wi(e,n){return Oi(n,al(e))}function sl(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function Hi(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:wn}],"queue");if(sl(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var nn=require("react");function dl(e){let n=e.name.trim();return n===""?e.id:n}function Lt(e,n){if(e===void 0)return{model:n};let t=dl(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function Bi(e,n){let t=Lt(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function ll(e){return typeof e=="string"?e:e.en??""}function Tn(e,n){if(e!==void 0)try{return e(n)}catch{}return ll(n)}var V=require("react/jsx-runtime"),ul="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function cl(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${ul}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function Ui(e){let n=pn(e.load),t=cl(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,V.jsx)(i,{...o}):(0,V.jsx)(fl,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function fl({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:d,resolveText:c}=e,u=pl(i),p=a??r(),g=u?.current??null,y=g===null&&u?.status==="loading",l=gl(u,g),m=p?.("trigger.fallback")??"",f=Bi(l,m),h=Lt(l,m),S=ml(l,c),v=y?p?.("trigger.loading")??"":f,R=hl(u,g,l,p),A=R===void 0?v:`${v} \xB7 ${R}`,M=y?p?.("trigger.loading")??"":g===null?p?.("trigger.selectAria")??"":R===void 0?p?.("trigger.aria",{model:v})??"":p?.("trigger.ariaEffort",{model:v,effort:R})??"",E=()=>{t(s)},C=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,I=n.Tag,_=o.badge;return(0,V.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,V.jsxs)("button",{type:"button",className:o.trigger,"aria-label":M,"aria-haspopup":"dialog","aria-expanded":"false",title:A,disabled:d,onClick:E,children:[C===void 0?null:(0,V.jsx)(C,{className:o.triggerIcon,size:16}),(0,V.jsx)("span",{className:o.triggerLabel,"data-provider-id":g?.provider,"data-model-id":g?.model,children:y?v:(0,V.jsxs)(V.Fragment,{children:[h.provider===void 0?null:`${h.provider} `,S===void 0||_===void 0||I===void 0?null:(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(I,{className:_,tone:S.tone,children:S.text})," "]}),h.model]})}),R!==void 0&&(0,V.jsx)("span",{className:o.triggerEffort,children:R}),b===void 0?null:(0,V.jsx)(b,{className:o.chevron})]})})}function pl(e){let n=(0,nn.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,nn.useCallback)(()=>e?.getSnapshot(),[e]);return(0,nn.useSyncExternalStore)(n,t)}function gl(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function ml(e,n){let t=e?.model.badge;if(t===void 0)return;let r=Tn(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function hl(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function Gi(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function $i(e){return{sessionId:e}}function zi(){return{via:"enter",token:""}}var At="conversation.view",It="settings.section",Ki="tabs";var le="chat",Vi="dsh-better.tabs",tn="[data-conversation-tabs]";function Yi(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function Ln(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===le||t.has(r)||(t.add(r),n.push(r));return n}function yl(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(Vi)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(Ln(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(Ln(Array.isArray(r.hidden)?r.hidden:[])),order:Ln(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function qi(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(Vi,JSON.stringify(t))}catch{}}function bl(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===le||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function Ji(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===le||r.has(i)||r.set(i,Yi(o.options.label,i))}for(let o of bl(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function Pt(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function wl(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===le||t.has(o)||(t.add(o),n.push({id:o,label:Yi(r.options.label,o)}))}return n}function Sl(e,n,t){let r=new Set;for(let o of wl(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function vl(e,n,t){let r=Ji(e,n),o=Pt(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let d=r.find(c=>c.label===s.label);return d===void 0?null:o.get(d.id)??null})}function kl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function xl(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||ji(t.addedNodes,n)||ji(t.removedNodes,n))return!0;return!1}function ji(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(tn)===!0||r.querySelector?.(tn)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function El(e){let n=e.querySelector(tn);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:Cl(a),hidden:a.hasAttribute(An),order:a.style?.order??"",mark:s=>{s?a.setAttribute(An,""):a.removeAttribute(An)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function Cl(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function Rl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function Xi(e){let{ledger:n,storage:t}=e,r=e.readButtons??El,o=e.watch??Al,i=yl(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,d,c=()=>{for(let p of[...s])p()},u=30;return{rows:()=>Ji(n.entriesOfSlot(At),a),setEnabled(p,g){if(p===le)return!1;let y=a.hidden.has(p);return g===!y?!1:(g?a.hidden.delete(p):a.hidden.add(p),qi(t,a),d?.(),c(),!0)},setOrder(p){let g=Ln(p);return g.length===a.order.length&&g.every((l,m)=>a.order[m]===l)?!1:(a.order=g,qi(t,a),d?.(),c(),!0)},subscribe(p){return s.add(p),()=>{s.delete(p)}},attach(p){let g=p.createElement("style");g.dataset.plugin="dsh-better",g.dataset.pluginCss=Tl,g.textContent=Ll,p.head.append(g);let y=p.defaultView?.requestAnimationFrame?.bind(p.defaultView),l=p.defaultView?.cancelAnimationFrame?.bind(p.defaultView),m=y===void 0?0:u,f,h=()=>{let R=n.entriesOfSlot(At),A=r(p);if(A===void 0||A.length===0){m>0&&y!==void 0&&(m-=1,f=y(()=>h()));return}m=u,f=void 0,Rl(A,Sl(R,a.hidden,A)),kl(A,vl(R,a,A))},S=n.subscribe(At,h),v=o(p,h);return d=h,h(),()=>{S(),v(),d=void 0,f!==void 0&&l?.(f),g.remove()}}}}var Tl="dsh-better/strip.css",An="data-dsh-better-tab-hidden",Ll=`${tn} > button[${An}] { display: none; }`;function Al(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(tn);xl(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var Ge="data-dsh-better-tabs-row",Il="data-dsh-better-tabs-fixed",Pl="data-dsh-better-tabs-dragging",Ol=`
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
`,Qi="dsh-better/tabs.css";function Zi(e){let n=`style[data-plugin-css=${JSON.stringify(Qi)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Qi,t.textContent=Ol,e.head.append(t),()=>t.remove()}function ea(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{na(t,e)};r(),n=e.controller.subscribe(r)}})}function na(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(Nl(t,o));let a=r.rows(),s=Pt(a),d=null,c=!1;for(let u of a)e.append(_l(t,n,u,s.get(u.id),{dragStart:()=>{d=u.id,c=!1},dragOver:p=>{d!==null&&(p.preventDefault(),d!==u.id&&Dl(e,d,u.id,Ml(p,Ot(e,u.id)))&&(c=!0))},drop:p=>{p.preventDefault()},dragEnd:()=>{d=null,c&&r.setOrder(Fl(e)),na(e,n)}}));if(a.length===0){let u=t.createElement("p");u.setAttribute("data-dsh-better-tabs-empty",""),u.textContent=o.empty,e.append(u)}}function Nl(e,n){let t=e.createElement("div");t.setAttribute(Ge,le),t.setAttribute(Il,""),t.append(ta(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function _l(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(Ge,t.id),i.setAttribute("draggable","true"),i.append(ta(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(Pl,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function ta(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function Ot(e,n){for(let t of e.querySelectorAll(`[${Ge}]`))if(t.getAttribute(Ge)===n)return t;return null}function Dl(e,n,t,r){let o=Ot(e,n),i=Ot(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function Ml(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function Fl(e){let n=[];for(let t of e.querySelectorAll(`[${Ge}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(Ge);r!==null&&r!==le&&n.push(r)}return n}var ue="conversation.input.overlay",ra="settings.section",Ul="aliases",Gl=56,$l="layout",zl=57,ql="input",jl=58,Kl="alias-watcher",oa=50,Vl="skill-enhancer",ia=oa+1,Yl="dsh-better:ime-switch-watcher",Jl=ia+1,Nt="conversation.input.model",_t="conversation.input.attachments",Xl=-50,Ql=-60,aa="command-popup",Zl=-100,G="better",eu="/better/api/skill-profile",nu=5e3,On=null;function sa(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==aa)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var da={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(G,to),"dsh-better: locale"),e.effect(()=>oo(n),"dsh-better: effort badge stylesheet"),e.effect(()=>Yo(n),"dsh-better: compaction count stylesheet"),e.effect(()=>si(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:Li(n,{translate:Dt(e)}),"dsh-better: link address panel"),e.effect(()=>mi(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Ei(e,{translate:Dt(e),currentSessionId:()=>Je(e),openPath:l=>pu(e,l)}),"dsh-better: image reference"),e.effect(()=>fi(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:Wi(e,n),"dsh-better: session title repository");let t=Ht(be()),r=Dt(e),o={open:!1};e.effect(()=>{let l=be(),m=gn(l);e.inject?.(["layout"],S=>{ho(S,m)});let h=(n===void 0?void 0:yo({document:n,storage:l}))?.attach();return()=>{h?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let l,m=!1,f=e.inject?.(["layout"],h=>{let S=h.layout;if(S==null||typeof S.openRightbar!="function"||typeof S.closeRightbar!="function")return;let v=No({layout:S,window:globalThis.window,document:n,storage:be(),desktop:globalThis.dshDesktop?.protocolVersion===1}),R=jo({layout:S,document:n,storage:be()}),A=()=>{R(),v()};m?A():l=A});return()=>{m=!0,l?.(),l=void 0,typeof f=="function"&&f()}},"dsh-better: right panel presentation"),e.effect(()=>e.slots.inject(st,()=>e.slots.register({name:st,id:Qo,order:-1,locale:G},Jo)),"dsh-better: compaction count");let i;e.inject?.(["remote"],l=>{i=l,l.effect(()=>()=>{i=void 0},"dsh-better: schedule remote reader")});let a=()=>{let l=i?.remote?.schedule;return typeof l?.create=="function"?l:void 0},s=()=>{let l=e.locale.bind?.(G)?.("continue.taskTitle")?.trim();return l!==void 0&&l!==""?l:"\u7EE7\u7EED\u4EFB\u52A1 / Resume this conversation"};e.effect(()=>e.slots.inject(lt,()=>Pn(e.slots,{name:lt,id:Zo,order:20,locale:G,inject:(l,...m)=>({submitContinue:f=>Hi(e,f),get scheduleContinue(){if(a()!==void 0)return(f,h)=>{let S=a();return S===void 0?Promise.reject(new Error("schedule remote unavailable")):ii(S,f,h,s())}},retryAfterSeconds:lu(m[0])})},ui)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ue,()=>{let l={},f=zr({load:On,native:()=>sa(e.slots.entries(ue),l.component),document:n});return l.component=f,e.slots.register({name:ue,id:aa,priority:Zl,locale:G,inject:h=>{let S=su(e,h);return{popup:au(e,h),catalog:S?.groups,current:S?.current??null,selectModel:v=>e.modelDirectories?.directoryFor?.(h)?.select?.(v)}}},f)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(Nt,()=>{let l={},f=Ui({load:On,native:()=>Mt(e.slots.entries(Nt),l.component),openPicker:h=>ou(e,h),translate:()=>iu(e),document:n});return l.component=f,e.slots.register({name:Nt,priority:Xl,locale:G,inject:h=>{let S=e.modelDirectories?.directoryFor?.(h),v=e.locale.resolveText;return{sessionId:h,available:!0,directory:S?.store,load:()=>{S?.load?.()},select:R=>S?.select?.(R),resolveText:R=>Tn(v?.bind(e.locale),R),renderSlot:(R,A,M)=>M?.fallback??null}}},f)}),"dsh-better: composer model trigger");let d;e.inject?.(["remote.workspaceFiles"],l=>{d=l["remote.workspaceFiles"],l.effect(()=>()=>{d=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(_t,()=>{let l={},f=Xr({native:()=>Mt(e.slots.entries(_t),l.component),pathOf:du,reader:()=>d,translate:()=>e.locale.bind?.(G)});return l.component=f,e.slots.register({name:_t,priority:Ql,locale:G,inject:h=>({sessionId:h,readFileDrag:tu(e),phase:()=>ru(e,h)?.getSnapshot().phase})},f)}),"dsh-better: composer attachment selection");let c;e.inject?.(["inputTriggers"],l=>{c=l.inputTriggers,l.effect(()=>()=>{c=void 0},"dsh-better: alias trigger service"),l.effect(()=>l.inputTriggers.registerSource(Yt({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(m,f)=>gu(e,f)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ue,()=>{let l=er({store:t,bareMenuOpen:o,inputStoreFor:m=>{let f=e.sessions.scope?.(m);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)?.state}catch{return}},controllerFor:m=>{let f=e.sessions.scope?.(m);if(f===void 0)return;let h=Ae(e,"inputTriggers")??c;if(h!==void 0)try{return h.sessionOf(f)}catch{return}}});return Pn(e.slots,{name:ue,id:Kl,order:oa,inject:m=>({sessionId:m})},l)}),"dsh-better: alias selector watcher");let u=sr({notify:ir,doc:n,win:globalThis.window});e.effect(()=>u.attach(),"dsh-better: ime round restore points");let p=ar({notify:l=>u.begin(l),enabled:()=>Wn(be()).enabled,isOpen:()=>u.isOpen()});e.effect(()=>e.slots.inject(ue,()=>{let l=dr({gate:p,closeRound:m=>u.close(m),settleRound:m=>u.settle(m),touchRound:m=>u.touch(m),inputStoreFor:m=>{let f=e.sessions.scope?.(m);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)?.state}catch{return}},controllerFor:m=>{let f=e.sessions.scope?.(m);if(f===void 0)return;let h=Ae(e,"inputTriggers")??c;if(h!==void 0)try{return h.sessionOf(f)}catch{return}}});return Pn(e.slots,{name:ue,id:Yl,order:Jl,inject:m=>({sessionId:m})},l)}),"dsh-better: ime switch watcher"),e.effect(()=>Ir(n),"dsh-better: skill enhancer stylesheet");let g=uu(e);e.effect(()=>e.slots.inject(ue,()=>{let l=Lr({scopeFor:m=>e.sessions.scope?.(m),inputStoreFor:m=>{let f=e.sessions.scope?.(m);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)?.state}catch{return}},actionsFor:m=>{let f=e.sessions.scope?.(m);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)}catch{return}},skillNamesFor:g.names,loadProfile:async(m,f)=>cu(e,m,f,await g.pathOf(m,f)),loadUsage:(m,f)=>la(e,m,f),translate:r,document:n});return Pn(e.slots,{name:ue,id:Vl,order:ia,inject:m=>({sessionId:m})},l)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(ra,()=>{let l=n===void 0?void 0:Xt(n),m=Vt({store:t,translate:r}),f=In(e.slots,{name:ra,id:Ul,order:Gl,label:()=>e.locale.bind?.(G)?.("alias.nav")??"Skill aliases",locale:G},m);return()=>{f(),l?.()}}),"dsh-better: alias settings page");let y=Xi({ledger:fu(e.slots),storage:be()});e.effect(()=>e.slots.inject(It,()=>{let l=globalThis.document,m=l===void 0?void 0:Zi(l),f=In(e.slots,{name:It,id:Ki,order:55,label:()=>e.locale.bind?.(G)?.("tabs.nav")??"Tabs"},()=>{let h=mu(On);return h===null?null:ea({React:h,controller:y,copy:hu(e)})});return()=>{f(),m?.()}}),"dsh-better: tab management"),e.effect(()=>y.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let l=be(),m=n===void 0?void 0:Eo(n),f=In(e.slots,{name:"settings.section",id:$l,order:zl,label:()=>e.locale.bind?.(G)?.("layout.nav")??"Layout",locale:G},()=>xo({float:()=>Ee(l),saveFloat:h=>Uo(l,h),dismiss:()=>yn(l),saveDismiss:h=>Fo(l,h),grow:()=>mn(l),saveGrow:h=>wo(l,h),translate:r}));return()=>{f(),m?.()}}),"dsh-better: layout settings page"),e.effect(()=>e.slots.inject("settings.section",()=>{let l=be(),m=n===void 0?void 0:Lo(n),f=In(e.slots,{name:"settings.section",id:ql,order:jl,label:()=>e.locale.bind?.(G)?.("input.nav")??"Input",locale:G},()=>To({enabled:Wn(l).enabled,saveEnabled:h=>tr(l,{enabled:h}),translate:r}));return()=>{f(),m?.()}}),"dsh-better: input settings page"),e.inject?.(["shortcuts"],l=>{l.effect(()=>no(l.shortcuts,{currentSessionId:()=>Je(e),composerMounted:()=>Zr(n),focusComposer:m=>eo(e,m)},()=>e.locale.bind?.(G)?.(Ye)??"Focus message input",m=>console.warn(`dsh-better: focus command not registered (${m})`)),"dsh-better: focus composer shortcut")})}};function tu(e){return n=>Ae(e,"fileDrag")?.read?.(n)}function ru(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function Mt(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function ou(e,n){if(n===void 0)return!1;let t=Gi(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,$i(n),zi()),!0)}function iu(e){return e.locale?.bind?.(G)}function au(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function su(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function du(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function In(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function $e(e){return typeof e=="object"&&e!==null?e:void 0}function lu(e){let n=$e(e);if(n===void 0)return null;let t=$e(n.turn)??n,r=$e(t.end),o=$e(r?.data),i=$e(o?.reason),s=$e(i?.error)?.providerRetryAfterMs;return typeof s!="number"||!Number.isFinite(s)||s<=0?null:Sn({reason:{error:{providerRetryAfterMs:s}}})}function Pn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function uu(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<nu)return;let s=Ae(e,"remote.skills");if(s!==void 0)try{let d=await s.list({sessionId:o});if(!d.ok){t.set(o,Date.now());return}let c=new Map(d.value.skills.map(u=>[u.name,u]));return n.set(o,c),t.delete(o),c}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function cu(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${eu}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function la(e,n,t){let r=e.sessions.list??Ae(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=p=>{let y=o?.projectionsBySession?.[p]?.values?.skillUsage;if(typeof y!="object"||y===null)return;let l=y.counts;return typeof l=="object"&&l!==null?l:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,d=o?.byId?.[n]?.cwd;if(typeof d!="string"||d==="")return{session:s};let c=Object.keys(o?.byId??{}).map(p=>{let g=i(p),y=o?.byId?.[p]?.cwd;return{...typeof y=="string"?{cwd:y}:{},...g===void 0?{}:{usage:g}}}),u=Pr(c,d,t);return u===void 0?{session:s}:{session:s,workspace:u}}catch{return{session:0}}}function fu(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function pu(e,n){let t=Ae(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(vt(n)),!0}catch{return!1}}function be(){try{return globalThis.localStorage}catch{return}}function Ae(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function gu(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Ae(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,d=()=>{let c=a?.getSnapshot();if(!(c===void 0||c.draft.trim()===""||!c.draft.startsWith("/"))){try{let u=c.draft.trimStart().split(/\s/u)[0]??"";if(!u.startsWith("/")||(i.track?.(u,u.length,{tier:"plain"},c.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(d,25)}};setTimeout(d,0)}catch{}}function Dt(e){return(n,t)=>{try{return e.locale.bind?.(G)?.(n,t)??n}catch{return n}}}function mu(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function hu(e){let n=e.locale.bind?.(G),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function yu(e){On=e}var bu=da;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
