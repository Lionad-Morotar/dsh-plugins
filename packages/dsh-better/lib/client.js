window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Fn=Object.defineProperty;var wa=Object.getOwnPropertyDescriptor;var va=Object.getOwnPropertyNames;var Sa=Object.prototype.hasOwnProperty;var ka=(e,n)=>{for(var t in n)Fn(e,t,{get:n[t],enumerable:!0})},xa=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of va(n))!Sa.call(e,o)&&o!==t&&Fn(e,o,{get:()=>n[o],enumerable:!(r=wa(n,o))||r.enumerable});return e};var Ea=e=>xa(Fn({},"__esModule",{value:!0}),e);var Iu={};ka(Iu,{boot:()=>Tu,clientPlugin:()=>ya,default:()=>Au,findShadowed:()=>ha,findShadowedSingle:()=>Bt,readSkillUsage:()=>ba});module.exports=Ea(Iu);var on=require("react");var Ut="dsh-better.skill-aliases";var Pe=Object.freeze({prefix:!0,rows:Object.freeze([])});function Ca(e,n){if(e!==void 0)try{e.setItem(Ut,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function rn(e,n){return typeof e=="string"?e:n}function Ra(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:rn(t.id,`alias-${n}`)||`alias-${n}`,keyword:rn(t.keyword,""),target:rn(t.target,""),params:rn(t.params,"")}}function La(e){if(typeof e!="object"||e===null||Array.isArray(e))return Pe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:Pe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let l=Ra(s,a);if(l===void 0)continue;let c=l.id,d=0;for(;i.has(c);)d+=1,c=`alias-${a}-${d}`;i.add(c),o.push({...l,id:c})}return{prefix:t,rows:o}}function Ta(e){if(e===void 0)return Pe;let n;try{n=e.getItem(Ut)}catch{return Pe}if(n===null||n==="")return Pe;try{return La(JSON.parse(n))}catch{return Pe}}function Aa(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function $t(e,n=Aa){let t=Ta(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}Ca(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,l=t.rows.map(c=>{if(c.id!==i)return c;let d={...c,...a,id:c.id};return s=d.keyword!==c.keyword||d.target!==c.target||d.params!==c.params,d});s&&o({...t,rows:l})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function zt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function qt(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function jt(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>zt(r)&&qt(r)===t)}function Vt(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(zt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let l of o){let c=qt(l);c===r?i.push(l):c.startsWith(r)?a.push(l):c.includes(r)&&s.push(l)}return[...i,...a,...s]}function Kt(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function Yt(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=jt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Jt(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=jt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Xt(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var D=require("react/jsx-runtime");function Ia(e){let{row:n,store:t,t:r}=e,o=Xt(n);return(0,D.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,D.jsx)("td",{children:(0,D.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,D.jsx)("td",{children:(0,D.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,D.jsx)("td",{children:(0,D.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,D.jsx)("td",{className:"dsh-better-alias-actions",children:(0,D.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function Qt(e){function n(){let t=(0,on.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,on.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,D.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,D.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,D.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,D.jsxs)("span",{children:[(0,D.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,D.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,D.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,D.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,D.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,D.jsx)("thead",{children:(0,D.jsxs)("tr",{children:[(0,D.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,D.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,D.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,D.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,D.jsx)("tbody",{children:t.rows.map(a=>(0,D.jsx)(Ia,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,D.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,D.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,D.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var Hn="alias",Pa="/",Oa=-1;function Na(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function Zt(e){return{trigger:Pa,name:Hn,order:Oa,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:Vt(r,t.query,!0).map(o=>Na(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Kt(t);return o===""?void 0:{text:o}}}}var er="dsh-better/aliases.css",_a=`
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
`;function nr(e){let n=`style[data-plugin-css=${JSON.stringify(er)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=er,t.textContent=_a,e.head.append(t),()=>t.remove()}var Se=require("react");var tr={draft:"",draftRev:-1,phase:"plain"};function or(e){return function(t){let r=(0,Se.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,Se.useSyncExternalStore)(l=>o===void 0?()=>{}:o.subscribe(l),()=>o===void 0?tr:o.getSnapshot(),()=>o===void 0?tr:o.getSnapshot()),s=(0,Se.useRef)(null);return(0,Se.useEffect)(()=>{let l=t.sessionId;if(l===void 0||a.phase!=="plain"||i===void 0)return;let c=i.menu.getSnapshot().open;if(c&&s.current===null)return;let d=Wn(r,a.draft);if(c){let m=s.current;if(m!==null&&(m.draftRev!==a.draftRev||m.spanEnd!==(d?.end??-1))){let h=setTimeout(()=>{let u=o?.getSnapshot()??a,p=e.controllerFor(l);if(p===void 0||u.phase!=="plain")return;s.current=null,p.dismiss();let f=Wn(e.store.getSnapshot(),u.draft);f!==void 0&&(e.bareMenuOpen.open=!0,rr(p,f,u.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:u.draftRev,spanEnd:f.end})},80);return()=>clearTimeout(h)}return}if(s.current=null,d===void 0)return;let g=setTimeout(()=>{let m=o?.getSnapshot()??a,h=e.controllerFor(l);if(h===void 0||m.phase!=="plain"||h.menu.getSnapshot().open)return;let u=Wn(e.store.getSnapshot(),m.draft);u!==void 0&&(e.bareMenuOpen.open=!0,rr(h,u,m.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:m.draftRev,spanEnd:u.end})},80);return()=>clearTimeout(g)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function Wn(e,n){return e.prefix?Yt(e,n):Jt(e,n)}function rr(e,n,t){e.toggleSource(Hn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}var ir="dsh-better.ime-switch",Oe=Object.freeze({enabled:!0});function Bn(e){if(e===void 0)return Oe;let n;try{n=e.getItem(ir)}catch{return Oe}if(n===null||n==="")return Oe;let t;try{t=JSON.parse(n)}catch{return Oe}if(typeof t!="object"||t===null||Array.isArray(t))return Oe;let r=t.enabled;return typeof r=="boolean"?{enabled:r}:Oe}function ar(e,n){if(e!==void 0)try{e.setItem(ir,JSON.stringify({enabled:n.enabled}))}catch{}}var lr=require("react"),Da="/better/api/ime",Ma=400,Fa=200,Ha=2e4,Wa=/[\p{L}\p{N}_]/u,Gn=/\s/u;function Ba(e,n,t){if(n===0)return!0;let r=e.charAt(n-1);return Gn.test(r)?!0:!(Wa.test(r)||t==="/"&&(r==="/"||r===":"&&n>=2&&!Gn.test(e.charAt(n-2))))}function sr(e){for(let n=e.length-1;n>=0;n--){let t=e.charAt(n);if(Gn.test(t))return!1;if(!(t!=="/"&&t!=="@")&&Ba(e,n,t))return!0}return!1}function dr(e,n){let t=n??globalThis.fetch?.bind(globalThis);if(t===void 0)return;let r=JSON.stringify({op:e});try{Promise.resolve(t(Da,{method:"POST",headers:{"content-type":"application/json"},body:r})).catch(()=>{})}catch{}}function ur(e){let n=e.now??Date.now,t=e.throttleMs??Ma,r,o=-1/0;return{consider(i,a){if(e.enabled?.()===!1)return!1;let s=JSON.stringify([i.draftRev,i.start,i.trigger]),l=e.isOpen?.()===!0;if(l&&s===r)return!1;let c=n();return l&&c-o<t?!1:(r=s,o=c,e.notify(a),!0)}}}function cr(e){let n=e.now??Date.now,t=!1,r=null,o=-1/0,i,a=()=>{i!==void 0&&(clearTimeout(i),i=void 0)},s=m=>{if(a(),t){r=m;return}t=!0,r=m,o=n(),e.notify("begin")},l=m=>{t&&(m!==void 0&&r!==m||(a(),t=!1,r=null,e.notify("end")))};return{attach:()=>{let{doc:m,win:h}=e;if(m===void 0||h===void 0)return()=>{};let u=w=>{w.key==="Escape"&&l()},p=w=>{let v=w.target;v instanceof Element&&v.closest("[data-composer-input]")!==null&&l()},f=()=>{m.visibilityState==="hidden"&&l()},y=()=>{l()};return m.addEventListener("keydown",u,!0),m.addEventListener("focusout",p,!0),m.addEventListener("visibilitychange",f),h.addEventListener("pagehide",y),()=>{m.removeEventListener("keydown",u,!0),m.removeEventListener("focusout",p,!0),m.removeEventListener("visibilitychange",f),h.removeEventListener("pagehide",y)}},isOpen:()=>t,ownerOf:()=>r,begin:s,close:l,settle:m=>{!t||r!==m||(a(),i=setTimeout(()=>{i=void 0,!(!t||r!==m)&&l(m)},Fa))},touch:m=>{if(!t||r!==m)return;let h=n();h-o<Ha||(o=h,e.notify("begin"))}}}function Ga(e,n){return e!=="plain"&&n==="plain"}function fr(e){return function(t){return(0,lr.useEffect)(()=>{let r=t.sessionId;if(r===void 0)return;let o=e.inputStoreFor(r),i=e.controllerFor(r);if(o===void 0||i===void 0)return;let a=!1,s,l=i.menu.getSnapshot().open,c=i.menu.subscribe(()=>{if(a)return;let m=i.menu.getSnapshot();if(!m.open){l&&(l=!1,sr(o.getSnapshot().draft)||e.settleRound?.(r)),s=void 0;return}l=!0;let h=m.hit;if(h==null)return;let{draftRev:u,phase:p}=o.getSnapshot();if(p!=="plain")return;let f=JSON.stringify([u,h.span.start,h.trigger]);f!==s&&(s=f,e.gate.consider({draftRev:u,start:h.span.start,trigger:h.trigger},r))}),d=o.getSnapshot().phase,g=o.subscribe(()=>{if(a)return;let m=o.getSnapshot();Ga(d,m.phase)&&e.closeRound(r),d=m.phase,m.phase==="plain"&&(e.touchRound?.(r),!l&&!sr(m.draft)&&e.settleRound?.(r))});return()=>{a=!0,c(),g(),e.closeRound(r)}},[t.sessionId,e.gate,e.closeRound,e.settleRound,e.inputStoreFor,e.controllerFor]),null}}function Ne(e){return e!==void 0&&e!=="plain"&&e!=="claimed"}function pr(e){return e==="sending"}var A=require("react");var Ua="[a-z0-9]+(?:-[a-z0-9]+)*",$a=new RegExp(`^/(${Ua})(?=\\s|$)`,"u");function _e(e,n){let t=$a.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function gr(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var Un=/\s/u;function za(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&Un.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!Un.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function mr(e,n,t){if(e==="")return;let r=_e(e,n);if(r===void 0||t.length===0)return;let i=za(e).slice(1);if(i.length===0)return;let a=Un.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],l=a?void 0:i[i.length-1];if(s===void 0)return;let c=t.find(g=>g.slot===s.text);if(c===void 0)return;if(l===void 0)return{name:r.name,slot:c.slot,query:"",start:e.length};let d=l.text;if(!d.startsWith("--"))return{name:r.name,slot:c.slot,query:d,start:l.start}}function qa(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function Ve(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=qa(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function hr(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function yr(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||Ve(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function $n(e){return`${e.trimEnd()} `}var ja=/\s/u;function br(e,n){let t=_e(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!ja.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function sn(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function an(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Ke(e,n,t,r){let o=an(t.start,n);if(o===void 0)return;let i=an(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function zn(e){return`${e} `}function wr(e,n,t,r){return r||e!=="ArrowUp"&&e!=="ArrowDown"&&e!=="ArrowLeft"&&e!=="ArrowRight"||sn(n,t).length===0?"pass":e==="ArrowRight"?"insert":e==="ArrowLeft"?"delete":"move"}function vr(e,n,t){if(e==="")return;let r=an(e.length-1,n);if(r===void 0)return;let o=an(e.length,n);if(!(o===void 0||r>=o))return{start:r,end:o,draftRev:t}}function Va(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var Ka=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,Ya=400,Sr=200,kr=6,Ja=240,xr={draft:"",draftRev:-1,phase:"plain"};function Xa(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function Ar(e){return e===void 0?void 0:Ka.exec(e)?.[1]}function Qa(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var Vn=240,Kn=640;function Ir(e){return!Number.isFinite(e)||e<=0?Kn:Math.max(Vn,Math.min(Kn,e-24))}function Za(e,n){let t=Ir(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?Vn:r<=80?320:r<200?480:Kn;return Math.min(Math.max(o,Vn),t)}function Pr(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function es(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=l=>{for(let c of Array.from(l.childNodes)){if(c.nodeType===3){let d=c.textContent??"",g=Math.min(o,d.length);if(g<=0)continue;if(i||(r.setStart(c,0),i=!0),r.setEnd(c,g),o-=g,o<=0)return!0;continue}if(a(c))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function Er(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(Ar(r.textContent??"")!==n)continue;let o=es(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function qn(e,n){let t=e.defaultView;t?.addEventListener("resize",n);let r=typeof t?.ResizeObserver=="function"?new t.ResizeObserver(n):void 0;for(let o of e.querySelectorAll("[data-composer-seat]"))o.closest('[hidden], [aria-hidden="true"]')===null&&r?.observe(o);return()=>{r?.disconnect(),t?.removeEventListener("resize",n)}}function dn(e){return e.defaultView?.innerWidth??0}function Or(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function ln(e){return e.defaultView?.innerHeight??0}function Cr(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let l=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(l!==void 0&&l.height>0)return{left:l.left,right:l.left,top:l.top,bottom:l.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function Rr(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function De(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function Lr(e,n,t,r){let o=hr(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function ns(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(ts(e,n,o,i===n.selected))}),t.style.width=`${Yn(e)}px`,t}function ts(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",Lr(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",Lr(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);c!==void 0&&s.insertText($n(t.slug),c)}),o}function rs(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");return r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0&&n.params.forEach((o,i)=>{t.append(os(e,n,o.flag,o.detail,i===n.selected))}),t.style.width=`${Yn(e)}px`,t}function Yn(e){return Math.min(320,Ir(dn(e)))}function Tr(e,n,t){if(t===void 0)return;let r=4,o=dn(e),i=Yn(e);n.style.width=`${i}px`;let a=Or(t,ln(e),n.offsetHeight,r);n.style.left=`${Pr(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${ln(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function os(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className=o?"dsh-better-skill-panel-param dsh-better-skill-panel-param-selected":"dsh-better-skill-panel-param",i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=t,i.append(a),r!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=r,i.append(s)}return i.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);c!==void 0&&s.insertText(zn(t),c)}),i}function Nr(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(S=>S.draft),l=a===void 0?void 0:a(S=>S.phase),c=a===void 0?void 0:a(S=>S.occurrences),d=(0,A.useSyncExternalStore)(S=>i===void 0?()=>{}:i.subscribe(S),()=>i===void 0?xr:i.getSnapshot(),()=>i===void 0?xr:i.getSnapshot()),g=s??d.draft,m=l??d.phase,[h,u]=(0,A.useState)(()=>new Set),[p,f]=(0,A.useState)(void 0),[y,w]=(0,A.useState)(void 0),[v,R]=(0,A.useState)(void 0),[I,W]=(0,A.useState)(void 0),[E,C]=(0,A.useState)(void 0),[b,P]=(0,A.useState)(void 0),[_,H]=(0,A.useState)(void 0),[q,k]=(0,A.useState)(void 0),[T,F]=(0,A.useState)(void 0),[j,Z]=(0,A.useState)(void 0);(0,A.useEffect)(()=>{if(o===void 0)return;let S=!0;return e.skillNamesFor(o).then(L=>{S&&u(L)},()=>{S&&u(new Set)}),()=>{S=!1}},[o]);let x=_e(g,S=>h.has(S)),O=gr(x,g,g.length)&&!Ne(m)?x?.name:void 0,N=br(g,S=>h.has(S)),$=N!==void 0&&!Ne(m)&&E!==g,G=mr(g,S=>h.has(S),p?.assists??[]),ee=p?.catalogs?.workflows??[],K=G!==void 0&&ee.length>0&&!Ne(m)&&q!==g&&!$,B=x?.name??y;(0,A.useEffect)(()=>{if(o===void 0||B===void 0){f(void 0);return}let S=!0;return e.loadProfile(o,B).then(L=>{S&&f(L)},()=>{S&&f(void 0)}),()=>{S=!1}},[o,B]),(0,A.useEffect)(()=>{if(r===void 0||O===void 0){R(void 0);return}let S=()=>R(Er(r,O));return S(),qn(r,S)},[r,O,g,o]);let ne=(0,A.useRef)(null),te=(0,A.useRef)(null),we=()=>{ne.current!==null&&clearTimeout(ne.current),ne.current=null},qe=()=>{te.current!==null&&clearTimeout(te.current),te.current=null};(0,A.useEffect)(()=>{if(r===void 0||o===void 0)return;let S=J=>{let V=J.target;if(!(V instanceof r.defaultView.Element))return;let de=V.closest("[data-composer-text-ref]");if(de===null)return;let re=Ar(de.textContent??"");re!==void 0&&(qe(),we(),ne.current=setTimeout(()=>{ne.current=null,w(re),R(Er(r,re)),W(e.loadUsage(o,re))},Ya))},L=J=>{let V=J.target;V instanceof r.defaultView.Element&&V.closest("[data-composer-text-ref]")!==null&&(we(),qe(),te.current=setTimeout(()=>{te.current=null,w(void 0)},Sr))};return r.addEventListener("pointerover",S,!0),r.addEventListener("pointerout",L,!0),()=>{we(),qe(),r.removeEventListener("pointerover",S,!0),r.removeEventListener("pointerout",L,!0)}},[r,o]),(0,A.useEffect)(()=>{if(r===void 0||y===void 0)return;let S=L=>{L.key==="Escape"&&w(void 0)};return r.addEventListener("keydown",S),()=>r.removeEventListener("keydown",S)},[r,y]);let ae=(0,A.useRef)(g);ae.current=g;let Ae=(0,A.useRef)(void 0);Ae.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let Ie=(0,A.useRef)([]);Ie.current=Va({draft:g,draftRev:d.draftRev,phase:m,occurrences:c??d.occurrences});let Dn=(0,A.useRef)(void 0),Mn=(0,A.useRef)(void 0);return(0,A.useEffect)(()=>{if(r===void 0||O===void 0||v===void 0)return;let S=Qa(p?.argumentHint);if(S.length===0)return;let L=is(r,v,S);return r.body.append(L),()=>L.remove()},[r,O,v,p]),(0,A.useEffect)(()=>{if(r===void 0||y===void 0||$)return;let S=as(r,e,{name:y,profile:p,usage:I,box:v,sessionId:o,getActions:()=>Ae.current,getDraft:()=>ae.current,onEnter:qe,onLeave:()=>{we(),qe(),te.current=setTimeout(()=>{te.current=null,w(void 0)},Sr)}});return r.body.append(S),()=>S.remove()},[r,y,p,I,v,o,$]),(0,A.useEffect)(()=>{if(r===void 0||!$){P(void 0);return}let S=()=>P(Cr(r));return S(),qn(r,S)},[r,$,g,o]),(0,A.useEffect)(()=>{if(r===void 0||!$||N===void 0)return;let S=sn(p?.params??[],N.query);if(S.length===0)return;let L=rs(r,{name:N.name,match:N,params:S,selected:De(_,S.length)??0,getActions:()=>Ae.current,getDraft:()=>ae.current,getOccurrences:()=>Ie.current});return Dn.current=L,r.body.append(L),Tr(r,L,b),()=>{Dn.current=void 0,L.remove()}},[r,$,N,p,b,_]),(0,A.useEffect)(()=>{H(void 0)},[N?.query]),(0,A.useEffect)(()=>{if(r===void 0||!$)return;let S=L=>{L.key==="Escape"&&C(ae.current)};return r.addEventListener("keydown",S),()=>r.removeEventListener("keydown",S)},[r,$]),(0,A.useEffect)(()=>{if(r===void 0||!$||N===void 0)return;let S=L=>{let J=wr(L.key,p?.params??[],N.query,L.isComposing);if(J==="pass")return;L.preventDefault(),L.stopPropagation();let V=sn(p?.params??[],N.query);if(J==="move"){let fe=V.length,pe=L.key==="ArrowUp"?"up":"down";H(ve=>Rr(De(ve,fe),fe,pe));return}let de=Ae.current,re=de?.captureInsertion?.();if(de?.insertText===void 0||re===void 0)return;if(J==="insert"){let fe=De(_,V.length),pe=fe===void 0?void 0:V[fe];if(pe===void 0)return;let ve=Ke(ae.current,Ie.current,N,re.draftRev);if(ve===void 0)return;de.insertText(zn(pe.flag),ve);return}let je=vr(ae.current,Ie.current,re.draftRev);je!==void 0&&de.insertText("",je)};return r.addEventListener("keydown",S,!0),()=>r.removeEventListener("keydown",S,!0)},[r,$,N,p,_]),(0,A.useEffect)(()=>{if(r===void 0||!$)return;let S=L=>{let J=Dn.current,V=L.target;J!==void 0&&V instanceof Node&&J.contains(V)||C(ae.current)};return r.addEventListener("pointerdown",S,!0),()=>r.removeEventListener("pointerdown",S,!0)},[r,$]),(0,A.useEffect)(()=>{if(r===void 0||!K){F(void 0);return}let S=()=>F(Cr(r));return S(),qn(r,S)},[r,K,g,o]),(0,A.useEffect)(()=>{Z(void 0)},[G?.query]),(0,A.useEffect)(()=>{if(r===void 0||!K||G===void 0)return;let S=Ve(ee,G.query);if(S.length===0)return;let L=ns(r,{name:G.name,slot:G.slot,match:G,entries:S,selected:De(j,S.length)??0,getActions:()=>Ae.current,getDraft:()=>ae.current,getOccurrences:()=>Ie.current});return Mn.current=L,r.body.append(L),Tr(r,L,T),()=>{Mn.current=void 0,L.remove()}},[r,K,G,ee,j,T]),(0,A.useEffect)(()=>{if(r===void 0||!K)return;let S=L=>{if(L.key==="Escape"){k(ae.current);return}if(L.key!=="ArrowUp"&&L.key!=="ArrowDown"&&L.key!=="Enter"&&L.key!=="Tab"||L.key==="Tab"&&L.shiftKey)return;let J=yr(L.key,ee,G?.query??"",L.isComposing);if(J==="pass")return;if(L.preventDefault(),L.stopPropagation(),J==="insert"){let re=Ve(ee,G?.query??""),je=De(j,re.length),fe=je===void 0?void 0:re[je];if(fe===void 0||G===void 0)return;let pe=Ae.current,ve=pe?.captureInsertion?.();if(pe?.insertText===void 0||ve===void 0)return;let Gt=Ke(ae.current,Ie.current,G,ve.draftRev);if(Gt===void 0)return;pe.insertText($n(fe.slug),Gt);return}let V=Ve(ee,G?.query??"").length,de=L.key==="ArrowUp"?"up":"down";Z(re=>Rr(De(re,V),V,de))};return r.addEventListener("keydown",S,!0),()=>r.removeEventListener("keydown",S,!0)},[r,K,G,ee,j]),(0,A.useEffect)(()=>{if(r===void 0||!K)return;let S=L=>{let J=Mn.current,V=L.target;J!==void 0&&V instanceof Node&&J.contains(V)||k(ae.current)};return r.addEventListener("pointerdown",S,!0),()=>r.removeEventListener("pointerdown",S,!0)},[r,K]),null}}function is(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+kr>dn(e)-Ja;return r.style.left=`${o?n.left:n.right+kr}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function as(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let d=e.createElement("div");d.className="dsh-better-skill-panel-desc",d.textContent=i,d.title=i,r.append(d)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let d=e.createElement("div");d.className="dsh-better-skill-panel-section",d.append(jn(e,n.translate("skill.metadata")));for(let g of s){let m=e.createElement("div");m.textContent=`${g}: ${a[g]??""}`,d.append(m)}r.append(d)}let l=t.profile?.path;if(l!==void 0&&l!==""){r.append(jn(e,n.translate("skill.path")));let d=e.createElement("div");d.className="dsh-better-skill-panel-path",d.textContent=l,r.append(d)}if(t.usage!==void 0){let d=e.createElement("div");d.className="dsh-better-skill-panel-counts",d.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(d.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(d)}let c=t.profile?.params??[];if(c.length>0&&t.getActions()?.insertText!==void 0){r.append(jn(e,n.translate("skill.params")));for(let d of c)r.append(ss(e,n,t,d.flag,d.detail))}{let g=dn(e),m=Za(i?.length??0,g);if(r.style.width=`${m}px`,t.box!==void 0){let h=Or(t.box,ln(e),r.offsetHeight,4);r.style.left=`${Pr(h.left,m,g,12)}px`,h.anchor==="above"?(r.style.bottom=`${ln(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${h.top}px`,r.style.bottom="")}}return r}function jn(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function ss(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let l=s.captureInsertion();s.insertText(Xa(t.getDraft(),r),l)}),i}var _r="dsh-better/skill-enhancer.css",ls=`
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
`;function Dr(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(_r)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=_r,t.textContent=ls,e.head.append(t),()=>t.remove()}function Mr(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var M=require("react");var ds="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function Fr(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${ds}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function Jn(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function Hr(e,n){let t=Jn(e,n)?.efforts;return t===void 0?[]:[...t]}function Wr(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function us(e){return e.length>1}function Br(e){return us(e)?e:[]}var se=require("react/jsx-runtime");function un(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function cs(e,n){let t=un(e);return Br(t===void 0?[]:Hr(n??[],t))}function Gr({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:l,t:c}){let d=cs(e,t),g=i.IconCheckOutlineRegular;return(0,se.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:l,children:[(0,se.jsxs)("span",{className:o.label,children:[(0,se.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,se.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,se.jsx)("span",{className:o.detail,children:e.detail}),d.length>0&&(0,se.jsx)("span",{className:o.badges,role:"group","aria-label":c?.("listbox.aria")??"",children:d.map(m=>(0,se.jsx)("button",{type:"button",className:m.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:m.description??m.name,onClick:h=>{h.stopPropagation(),s(m.id)},children:m.name},m.id))}),e.active===!0&&d.length===0&&(0,se.jsx)("span",{className:o.check,children:g===void 0?null:(0,se.jsx)(g,{})})]})}function cn(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function fn(e){let n=cn(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function Ur(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):cn(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var Xn=new WeakSet;async function $r(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||Xn.has(e))return;Xn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:fs(i)})}finally{Xn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function fs(e){return e instanceof Error?e.message:String(e)}var ps="@deepseek-ai/dsh-client-ui-primitives";function pn(e){if(e===null)return{};let n;try{n=e(ps)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=f=>typeof f=="function"||typeof f=="object"&&f!==null,o=f=>{let y=t[f];return r(y)?y:void 0},i=f=>{let y=t[f];return typeof y=="function"?y:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let l=o("MenuGroup");l!==void 0&&(a.MenuGroup=l);let c=o("IconCheckOutlineRegular");c!==void 0&&(a.IconCheckOutlineRegular=c);let d=o("IconDataOutlineRegular");d!==void 0&&(a.IconDataOutlineRegular=d);let g=o("IconChevronDownOutlineRegular");g!==void 0&&(a.IconChevronDownOutlineRegular=g);let m=o("Tag");m!==void 0&&(a.Tag=m);let h=i("useAnchoredMaxHeight");h!==void 0&&(a.useAnchoredMaxHeight=h);let u=i("observeStickyMenuGroups");u!==void 0&&(a.observeStickyMenuGroups=u);let p=i("rankByName");return p!==void 0&&(a.rankByName=p),a}function gs(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function ms(e,n){return gs(e.group).some(t=>t.includes(n))}function hs(e,n,t,r){return t==="fuzzy-label"?Ur(e,n,r):fn(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function zr(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return fn(e);let i=hs(e,o,t,r),a=new Set(i),s=fn(e).filter(l=>!a.has(l)&&ms(l,o));return[...i,...s]}var Y=require("react/jsx-runtime"),Kr="model",qr=320;function ys(e){return e.command!==Kr||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function bs(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var ws={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function Yr(e){let n=pn(e.load);function t(r){let o=r.popup,i=o?.state??ws,a=(0,M.useCallback)(d=>i.subscribe(d),[i]),s=(0,M.useCallback)(()=>i.getSnapshot(),[i]),l=(0,M.useSyncExternalStore)(a,s),c=e.native();return o===void 0||c===void 0?null:!ys(l)||o.settle===void 0?(0,Y.jsx)(c,{...r}):(0,Y.jsx)(vs,{popup:o,state:l,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function vs({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let l=(0,M.useRef)(null),c=(0,M.useRef)(null),d=(0,M.useRef)(null),g=(0,M.useMemo)(()=>Fr(o),[o]),m=n.searchMode,h=(0,M.useMemo)(()=>zr(n.options,n.search,m,r.rankByName),[n.options,n.search,m,r.rankByName]),u=(0,M.useMemo)(()=>cn(h),[h]),[p,f]=(0,M.useState)({}),[y,w]=(0,M.useState)(()=>jr(h));(0,M.useEffect)(()=>{w(jr(h))},[n.search,n.options]);let v=Vr(h,y),R=Ss(r,l,n);(0,M.useEffect)(()=>{let x=d.current;if(!(x===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(x)},[r.observeStickyMenuGroups,n.open,n.status,u]),(0,M.useEffect)(()=>{l.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[v,h]),(0,M.useEffect)(()=>{if(!n.open)return;let x=O=>{let N=l.current;N!==null&&O.target instanceof Node&&N.contains(O.target)||e.dismiss()};return o?.addEventListener("pointerdown",x,!0),()=>{o?.removeEventListener("pointerdown",x,!0)}},[o,e,n.open]),(0,M.useEffect)(()=>{n.open&&(bs(o?.defaultView?.navigator)||c.current?.focus())},[o,n.open]);let I=(0,M.useCallback)((x,O)=>{if(O===void 0||s===void 0){e.settle?.(e.binding,x);return}let N=un(x);if(N===void 0){e.settle?.(e.binding,x);return}$r(e,()=>s({...N,reasoningEffort:O}))},[e,s]),W=(0,M.useCallback)(x=>{let O=un(x);if(O===void 0)return;let N=Jn(i??[],O);return Wr(N?.efforts??[],{remembered:p[x.id],isCurrent:a?.provider===O.provider&&a?.model===O.model,currentEffort:a?.reasoningEffort,defaultEffort:N?.defaultEffort})},[i,a,p]),E=(0,M.useCallback)(x=>{I(x,W(x))},[W,I]),C=(0,M.useCallback)((x,O)=>{f(N=>({...N,[x.id]:O})),I(x,O)},[I]),b=(0,M.useCallback)(()=>{let x=h[v];x!==void 0&&E(x)},[v,E,h]),P=(0,M.useCallback)(x=>{h.length!==0&&w(O=>(Vr(h,O)+x+h.length)%h.length)},[h]),_=x=>{switch(x.key){case"ArrowDown":x.preventDefault(),P(1);return;case"ArrowUp":x.preventDefault(),P(-1);return;case"Enter":x.preventDefault(),b();return;case"Tab":if(!x.shiftKey&&h.length===0)return;x.preventDefault(),x.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":x.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(g===void 0)return null;let H=n.searchLabels?.placeholder??t?.("search.placeholder")??"",q=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,k=(x,O)=>(0,Y.jsx)(Gr,{option:x,active:O===v,catalog:i,pointed:O===v?W(x):void 0,classes:g,primitives:r,onChoose:()=>{E(x)},onPickEffort:N=>{C(x,N)},onHover:()=>{w(O)},t},x.id),T=0,F=u.map(({group:x,rows:O})=>{let N=O.map($=>k($,T++));return x===void 0?(0,Y.jsx)(M.Fragment,{children:N},"ungrouped"):r.MenuGroup===void 0?(0,Y.jsx)(M.Fragment,{children:N},`group:${x.name}`):(0,Y.jsx)(r.MenuGroup,{label:x.label,children:N},`group:${x.name}`)}),j=(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("input",{ref:c,className:g.search,type:"text",placeholder:H,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:x=>{e.setSearch(x.currentTarget.value)}}),n.submitting&&(0,Y.jsx)("div",{className:g.status,children:t?.("status.applying")??""}),!n.submitting&&h.length===0&&(0,Y.jsx)("div",{className:g.status,children:q}),h.length>0&&(0,Y.jsx)("div",{ref:d,role:"listbox","aria-label":t?.("listbox.aria")??"",className:g.viewport,children:F})]}),Z={className:g.card,style:{maxHeight:R},"aria-label":t?.("overlay.aria")??Kr,onKeyDown:_};return r.MenuSurface===void 0?(0,Y.jsx)("div",{ref:l,...Z,children:j}):(0,Y.jsx)(r.MenuSurface,{ref:l,...Z,children:j})}function jr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function Vr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function Ss(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?qr:r(n,qr,t)}var ie=require("react");var ks=/\s/u;function Ye(e){return ks.test(e)?`@"${e}"`:`@${e}`}var Qn="application/x-dsh-composer+json";var xs=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function Jr(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function Xr(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,l=s.path;typeof l!="string"||l===""||i.push({path:l,name:typeof s.name=="string"&&s.name!==""?s.name:et(l),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function Zn(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function Qr(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=Es(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function Es(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&Cs(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function Cs(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function Zr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return xs[n[1]?.toLowerCase()??""]}function et(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function eo(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var Me=require("react/jsx-runtime"),Rs="data-dsh-better-attach-item",Ls="data-dsh-better-attach-selected",Ts=4500,As=new Set(["a","c","x","insert"]),Is=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function to(e){function n(t){let r=e.native();return r===void 0?null:(0,Me.jsx)(Ps,{native:r,props:t,deps:e})}return n}function Ps({native:e,props:n,deps:t}){let r=(0,ie.useRef)(null),[o,i]=(0,ie.useState)(!1),[a,s]=(0,ie.useState)(null),l=(n.attachments??[]).length>0,c=(0,ie.useRef)(n);c.current=n;let d=(0,ie.useRef)(o);d.current=o;let g=(h,u)=>n.t?.(h,u)??t.translate()?.(h,u)??"",m=(0,ie.useRef)(g);return m.current=g,(0,ie.useEffect)(()=>{let h=r.current;if(h===null)return;let u=h.querySelector('[role="group"]');if(u!==null)for(let p of Array.from(u.children)){if(!(p instanceof HTMLElement))continue;p.toggleAttribute(Rs,!0);let f=Ds(p);f!==null&&f.toggleAttribute(Ls,o)}},[o,n.attachments]),(0,ie.useEffect)(()=>{if(a===null)return;let h=globalThis.setTimeout(()=>{s(null)},Ts);return()=>{globalThis.clearTimeout(h)}},[a]),(0,ie.useEffect)(()=>{let h=r.current;if(h===null)return;let u=h.closest("[data-composer-card]");if(!(u instanceof HTMLElement))return;let p=u.ownerDocument,f=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,y=()=>{d.current&&i(!1)},w=()=>{let b=u.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},v=b=>b instanceof Node&&u.contains(b),R=b=>{let P=b.key.toLowerCase();if(Is.has(P))return;let _=b.metaKey||b.ctrlKey;if(_&&!b.altKey&&P==="a"){v(b.target)&&f(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(_&&!b.altKey&&P==="c"&&d.current&&v(b.target)&&!w()){b.preventDefault(),Ns(c.current,t,s,m.current);return}_&&!b.altKey&&As.has(P)||y()},I=()=>{y()},W=b=>{let _=c.current.attachments??[],H=b.clipboardData;if(!d.current||_.length===0||H===null)return;let q=[],k=[];for(let T of _){let F=t.pathOf(T.file);if(F===""){k.push(T.file.name);continue}q.push({path:F,name:T.file.name,type:T.file.type,kind:T.kind})}if(q.length>0){let T=H.getData("text/plain");H.setData(Qn,Jr({text:T,attachments:q})),H.setData("text/plain",Zn(T,q.map(F=>F.path)))}k.length>0&&s(m.current("attach.copySkipped",{count:String(k.length)}))},E=b=>{let P=b.clipboardData;if(P===null||f(b.target)===null||Array.from(P.types).includes("Files"))return;let _=()=>c.current,H=Xr(P.getData(Qn)),q=H===void 0?Qr(P.getData("text/plain")):void 0;if(H===void 0&&q===void 0)return;let k=Os(c.current.phase?.(),m.current);if(k!==void 0){b.preventDefault(),b.stopPropagation(),s(k);return}if(b.preventDefault(),b.stopPropagation(),y(),H!==void 0){no(H,_,t,s,m.current);return}q!==void 0&&no({text:q.text,attachments:q.paths.map(T=>{let F=Zr(T)??"";return{path:T,name:et(T),type:F,kind:F===""?"file":"image"}})},_,t,s,m.current)};p.addEventListener("keydown",R,!0),u.addEventListener("paste",E,!0);let C=b=>{let P=b.relatedTarget;P instanceof Node&&u.contains(P)||y()};return u.addEventListener("focusout",C),p.addEventListener("copy",W),p.addEventListener("pointerdown",I,!0),()=>{p.removeEventListener("keydown",R,!0),p.removeEventListener("copy",W),u.removeEventListener("paste",E,!0),u.removeEventListener("focusout",C),p.removeEventListener("pointerdown",I,!0)}},[t]),(0,Me.jsxs)("div",{ref:r,className:l?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,Me.jsx)(e,{...n}),a!==null&&(0,Me.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function Os(e,n){return Ne(e)?n("attach.pasteBusy"):void 0}function Ns(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let l=n.pathOf(s.file);l===""?a+=1:i.push(l)}i.length>0&&globalThis.navigator?.clipboard?.writeText(Zn("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function no(e,n,t,r,o){let i=n();if(nt(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){nt(i,e.attachments.map(d=>d.path).join(`
`));return}let l=(i.attachments??[]).map(d=>t.pathOf(d.file)).filter(d=>d!==""),{accepted:c}=eo(e.attachments,l);c.length!==0&&(async()=>{let d=[],g=[],m=0;for(let u of c){let p=await _s(a,s,u);p.kind==="file"?d.push(p.file):p.kind==="mention"?g.push(p.mention):m+=1}let h=n();g.length>0&&nt(h,g.join(" ")),d.length>0&&h.onAddFiles?.(d),m>0&&r(o("attach.pasteMissing",{count:String(m)})),g.length>0&&r(o("attach.pasteReferenced",{count:String(g.length)}))})()}function nt(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function _s(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Ye(t.path)}:{kind:"missing"}}function Ds(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var Ms="better.focusComposer",Fs=Object.freeze(["focus input","focus composer","message input"]),Je="command.focusComposer",Hs=Object.freeze(["page","editable","terminal"]),Ws=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Bs="[data-composer-input], [role='textbox'][aria-multiline='true']";function oo(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Bs)!=null}function tt(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var ro=e=>typeof e=="string"&&e!==""?e:void 0;function Xe(e){let t=tt(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return ro(t.key);let r=tt(e,"sessions");return ro(r?.list?.getSnapshot?.()?.current)}function io(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=tt(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Gs(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Us(e,n){return{id:Ms,label:n,aliases:Fs,defaults:Ws,regions:Hs,modals:[],resolve:Gs(e)}}function ao(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Us(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var so=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Je]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","continue.menuAria":"\u8BBE\u5B9A\u5B9A\u65F6\u7EE7\u7EED","continue.schedule":"\u5B9A\u65F6\u7EE7\u7EED","continue.hours":"\u5C0F\u65F6","continue.minutes":"\u5206\u949F","continue.set":"\u8BBE\u5B9A","continue.scheduling":"\u8BBE\u5B9A\u4E2D\u2026","continue.retryAfter":"\u6309\u5EFA\u8BAE\u65F6\u95F4","continue.scheduled":"\u5DF2\u8BBE\u5B9A","continue.scheduleFailed":"\u5B9A\u65F6\u7EE7\u7EED\u8BBE\u5B9A\u5931\u8D25","continue.invalidDelay":"\u8BF7\u586B\u5199\u6709\u6548\u7684\u5C0F\u65F6\u6216\u5206\u949F","continue.taskTitle":"\u7EE7\u7EED\u672C\u4F1A\u8BDD","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002","input.nav":"\u8F93\u5165","input.heading":"\u8F93\u5165","input.triggerSwitch":"\u8F93\u5165\u89E6\u53D1\u65F6\u5207\u82F1\u6587","input.triggerSwitchHint":"\u6253\u51FA / \u6216 @ \u8BA9\u83DC\u5355\u5F00\u51FA\u65F6\u628A\u8F93\u5165\u6CD5\u5207\u5230\u82F1\u6587\uFF0C\u9009\u4E2D\u83DC\u5355\u9879\u3001\u6309 Esc\u3001\u79BB\u5F00\u8F93\u5165\u6846\u3001\u5207\u6362\u7A97\u53E3\u6216\u53D1\u5B8C\u6D88\u606F\u65F6\u5207\u56DE\u3002\u9700\u8981 macOS\uFF0C\u4E14\u8F93\u5165\u6CD5\u7528 Shift \u5207\u6362\u4E2D\u82F1\u6587\uFF08\u8C46\u5305\u3001\u641C\u72D7\u3001\u7CFB\u7EDF\u62FC\u97F3\u9ED8\u8BA4\u90FD\u662F\uFF09\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Je]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","continue.menuAria":"Schedule a later resume","continue.schedule":"Schedule a resume","continue.hours":"Hours","continue.minutes":"Minutes","continue.set":"Set","continue.scheduling":"Scheduling\u2026","continue.retryAfter":"Use suggested time","continue.scheduled":"Scheduled","continue.scheduleFailed":"Could not schedule the resume","continue.invalidDelay":"Enter a valid hour or minute","continue.taskTitle":"Resume this conversation","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen.","input.nav":"Input","input.heading":"Input","input.triggerSwitch":"Switch to English when a trigger opens","input.triggerSwitchHint":"When typing / or @ opens the trigger menu the input method moves to English, and returns when you pick a menu item, press Escape, leave the input box, switch windows, or finish sending a message. Needs macOS and an input method that toggles Chinese/English with Shift (Doubao, Sogou and Apple Pinyin all do by default)."}});var lo="dsh-better-effort",$s=`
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
`;function uo(e){if(e===void 0)return()=>{};if(e.getElementById(lo)!==null)return()=>{};let n=e.createElement("style");return n.id=lo,n.textContent=$s,e.head.append(n),()=>{n.remove()}}var po="dsh-better.layout-widths",Fe=Object.freeze({sidebar:null,rightbar:null});function go(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function gn(e){if(e===void 0)return Fe;let n;try{n=e.getItem(po)}catch{return Fe}if(n===null||n==="")return Fe;let t;try{t=JSON.parse(n)}catch{return Fe}if(typeof t!="object"||t===null||Array.isArray(t))return Fe;let r=t;return{sidebar:co(r.sidebar),rightbar:co(r.rightbar)}}function mo(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(po,JSON.stringify(t))}catch{}}function co(e){return go(e)?Math.round(e):null}function ho(e){if(typeof e!="string")return Fe;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:fo(n[0]),rightbar:fo(n[2])}}function fo(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return go(t)?Math.round(t):null}function yo(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function bo(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function wo(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var zs="[data-shell-bottom]",qs="[data-side]",js="data-better-floatbar",Vs="[data-sidebar-right-panel]",Ks='[class*="_sidebarCol"]',Ys='[class*="_rightbarCol"]',Js=600;function ot(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function So(e,n){let t=ot(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of wo(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function vo(e){return e.querySelector(zs)?.parentElement??null}function Xs(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=ho(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??rt(e.querySelector(Ks)),rightbar:Qs(e)??(r?null:o.rightbar??rt(e.querySelector(Ys)))}}function Qs(e){return e.hasAttribute(js)?rt(e.querySelector(Vs)):null}function rt(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function ko(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,l=()=>n.defaultView,c=()=>(r!==null&&r.isConnected||(r=vo(n)),r),d=()=>{let f=c();return f===null?null:Xs(f,l())},g=f=>{let y=f?.getAttribute("data-side");return y==="sidebar"||y==="rightbar"?y:null},m=f=>{let y=d();if(y===null)return;let w=yo(f.before,y,f.side);w.sidebar===void 0&&w.rightbar===void 0||mo(t,bo(gn(t),w))},h=f=>{if(s!==null)return;let y=f.target,w=typeof y?.closest=="function"?y.closest(qs):null;if(w===null)return;let v=d();v!==null&&(s={side:g(w),before:v})},u=()=>{let f=s;if(s=null,f===null)return;let y=l()?.requestAnimationFrame;if(y===void 0){m(f);return}y.call(l(),()=>m(f))},p=()=>{if(o=null,a)return;let f=vo(n);if(f!==null){r=f;return}if(i>=Js)return;i+=1;let y=l()?.requestAnimationFrame;y!==void 0&&(o=y.call(l(),p))};return{attach(){a=!1,i=0;let f=l();return f?.addEventListener("pointerdown",h,!0),f?.addEventListener("pointerup",u,!0),f?.addEventListener("pointercancel",u,!0),p(),()=>{a=!0,s=null,r=null,f?.removeEventListener("pointerdown",h,!0),f?.removeEventListener("pointerup",u,!0),f?.removeEventListener("pointercancel",u,!0),o!==null&&f?.cancelAnimationFrame(o),o=null}}}}var xo="dsh-better.panel-grow",He=Object.freeze({expandWindow:!0}),Zs=2;function mn(e){if(e===void 0)return He;let n;try{n=e.getItem(xo)}catch{return He}if(n===null||n==="")return He;let t;try{t=JSON.parse(n)}catch{return He}if(typeof t!="object"||t===null||Array.isArray(t))return He;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:He}function Eo(e,n){if(e!==void 0)try{e.setItem(xo,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function Co(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=el(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function Ro(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>Zs?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function el(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var hn=require("react"),X=require("react/jsx-runtime");function nl(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function To(e){let n=nl(e.translate),[t,r]=(0,hn.useState)(()=>e.float().float),[o,i]=(0,hn.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,hn.useState)(()=>e.grow().expandWindow);return(0,X.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,X.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,X.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,X.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,X.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:l=>{let c=l.target.checked;r(c),e.saveFloat({float:c})}})]}),(0,X.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,X.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,X.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,X.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:l=>{let c=l.target.checked;i(c),e.saveDismiss({dismissOnOutsideClick:c})}})]}),(0,X.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,X.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,X.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,X.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:l=>{let c=l.target.checked;s(c),e.saveGrow({expandWindow:c})}})]}),(0,X.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var tl=`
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
`,Lo="dsh-better/layout.css";function Ao(e){let n=`style[data-plugin-css=${JSON.stringify(Lo)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Lo,t.textContent=tl,e.head.append(t),()=>{t.remove()}}var Po=require("react"),ge=require("react/jsx-runtime");function rl(e){return{heading:e("input.heading"),triggerSwitch:e("input.triggerSwitch"),triggerSwitchHint:e("input.triggerSwitchHint")}}function Oo(e){let n=rl(e.translate),[t,r]=(0,Po.useState)(()=>e.enabled);return(0,ge.jsxs)("section",{className:"dsh-better-input-page","data-testid":"input-section",children:[(0,ge.jsx)("h2",{className:"dsh-better-input-heading",children:n.heading}),(0,ge.jsxs)("label",{className:"dsh-better-input-row",children:[(0,ge.jsx)("span",{className:"dsh-better-input-title",children:n.triggerSwitch}),(0,ge.jsx)("input",{type:"checkbox",className:"dsh-better-input-switch","data-testid":"ime-switch",checked:t,onChange:o=>{let i=o.target.checked;r(i),e.saveEnabled(i)}})]}),(0,ge.jsx)("p",{className:"dsh-better-input-hint","data-testid":"ime-switch-hint",children:n.triggerSwitchHint})]})}var ol=`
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
`,Io="dsh-better/input.css";function No(e){let n=`style[data-plugin-css=${JSON.stringify(Io)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Io,t.textContent=ol,e.head.append(t),()=>{t.remove()}}var il="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",al="[data-sidebar-right-panel]",sl="[data-rightbar-col]",ke="data-better-panel-grow",_o="dsh-better-panel-grow",ll=`
[${ke}] { transition: none !important; }
[${ke}] [data-side] { transition: none !important; }
[${ke}] [data-dockkit-host="dock"],
[${ke}] [data-dockkit-empty],
[${ke}] [data-dockkit-divider] { transition: none !important; }
`.trim(),it=Symbol.for("dsh-better.panel-grow");function Ho(e){let{layout:n,window:t,document:r}=e;if(Do(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,l,c=!1,d=(h,u)=>{o.call(n,h,u),a=u;try{let p=r.documentElement.dataset.fullscreen==="true",f=dl(r),y=Co({enabled:mn(e.storage).expandWindow,desktop:e.desktop,track:h,fullscreen:p||u,panelWidth:f,geometry:Mo(t),growth:s});Fo(t,y.action),s=y.growth,y.reason==="grown"&&l===void 0?l=ul(r):y.reason==="disabled"&&(l?.(),l=void 0)}catch{}},g=()=>{i.call(n);try{let h=r.documentElement.dataset.fullscreen==="true",u=Ro({desktop:e.desktop,fullscreen:h||a,geometry:Mo(t),growth:s});Fo(t,u.action),s=u.growth}catch{}};return n.openRightbar=d,n.closeRightbar=g,Object.defineProperty(n,it,{value:{open:d,close:g},enumerable:!1,configurable:!0}),()=>{c||(c=!0,s=null,l?.(),l=void 0,n.openRightbar===d&&(n.openRightbar=o),n.closeRightbar===g&&(n.closeRightbar=i),Do(n)?.open===d&&Reflect.deleteProperty(n,it))}}function Do(e){let n=e[it];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function dl(e){let t=(e.querySelector(il)??e.querySelector(al))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function Mo(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function Fo(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function ul(e){let n=e.querySelector(sl)?.parentElement;if(!(!n||n.setAttribute===void 0))return cl(e),n.setAttribute(ke,""),()=>n.removeAttribute?.(ke)}function cl(e){if(e.getElementById?.(_o)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=_o,n.textContent=ll,e.head.appendChild(n))}var Bo="dsh.float-dismiss",We=Object.freeze({dismissOnOutsideClick:!0});function bn(e){if(e===void 0)return We;let n;try{n=e.getItem(Bo)}catch{return We}if(n===null||n==="")return We;let t;try{t=JSON.parse(n)}catch{return We}if(typeof t!="object"||t===null||Array.isArray(t))return We;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:We}function Go(e,n){if(e!==void 0)try{e.setItem(Bo,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function Uo(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!at(e,fl)}function at(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var Wo=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function yn(e){let n=e;return n===null||typeof n!="object"||n.hidden===!0||typeof n.getAttribute=="function"&&n.getAttribute("aria-hidden")==="true"||n.closest?.('[hidden], [aria-hidden="true"]')!=null?!1:typeof n.checkVisibility=="function"?n.checkVisibility({visibilityProperty:!0}):typeof n.getClientRects=="function"?n.getClientRects().length>0:!0}function $o(e,n){if(typeof e.querySelectorAll=="function")return Array.from(e.querySelectorAll(Wo)).some(r=>r!==n&&yn(r));let t=e.querySelector(Wo);return t!==null&&t!==n&&yn(t)}var fl=["[data-dsh-float-surface]","[data-better-floatbar] [data-sidebar-right-panel][data-sidebar-right-open]","[data-side]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var zo="dsh-better.sidebar-float",Be=Object.freeze({float:!0});function xe(e){if(e===void 0)return Be;let n;try{n=e.getItem(zo)}catch{return Be}if(n===null||n==="")return Be;let t;try{t=JSON.parse(n)}catch{return Be}if(typeof t!="object"||t===null||Array.isArray(t))return Be;let r=t.float;return typeof r=="boolean"?{float:r}:Be}function qo(e,n){if(e!==void 0)try{e.setItem(zo,JSON.stringify({float:n.float}))}catch{}}var st="[data-rightbar-col]",jo="[data-sidebar-right-panel][data-sidebar-right-open]",me="data-better-floatbar",Vo="dsh-better-sidebar-float",Ko="[data-sidebar-right-toggle]",dt="data-dsh-float-surface",Yo="[data-sidebar-right-panel]["+dt+"]",pl=`
[${me}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${me}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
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
[${me}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
`.trim(),lt=Symbol.for("dsh-better.sidebar-float");function Qo(e){let{layout:n,document:t,storage:r}=e;if(Xo(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=t.defaultView??t,l=u=>{if(!xe(r).float||!bn(r).dismissOnOutsideClick)return;let p=wn(t);p!==null&&(at(u.target,"[data-sidebar-right-expand]")||Uo(u.target)&&Jo(t,p)?.click?.())};s.addEventListener?.("pointerdown",l,!0);let c=u=>{if(u.key!=="Escape"||u.defaultPrevented===!0||u.isComposing===!0||!xe(r).float)return;let p=wn(t);if(p===null||$o(t,p))return;let f=Jo(t,p);typeof f?.click=="function"&&(u.preventDefault?.(),u.stopPropagation?.(),f.click())};s.addEventListener?.("keydown",c,!0);let d=(u,p)=>{let f=xe(r).float;o.call(n,f?!1:u,p),f?gl(t,wn(t)??void 0):vn(t)},g=()=>{i.call(n),vn(t)};n.openRightbar=d,n.closeRightbar=g,Object.defineProperty(n,lt,{value:{open:d,close:g},enumerable:!1,configurable:!0});let h=wn(t);return h!==null&&xe(r).float&&d(!1,h.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,vn(t),s.removeEventListener?.("pointerdown",l,!0),s.removeEventListener?.("keydown",c,!0),n.openRightbar===d&&(n.openRightbar=o),n.closeRightbar===g&&(n.closeRightbar=i),Xo(n)?.open===d&&Reflect.deleteProperty(n,lt))}}function wn(e){return(typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(jo)):[e.querySelector(jo)].filter(t=>t!==null)).find(yn)??null}function Jo(e,n){return typeof n.querySelector=="function"?n.querySelector(Ko):e.querySelector(Ko)}function Xo(e){let n=e[lt];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function gl(e,n){let r=(n?.closest?.(st)??e.querySelector(st))?.parentElement;r!=null&&(vn(e),ml(e),r.setAttribute?.(me,""),n?.setAttribute?.(dt,""))}function vn(e){let n=typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(`[${me}]`)):[e.querySelector(`[${me}]`)].filter(r=>r!==null);if(n.length>0)for(let r of n)r.removeAttribute?.(me);else e.querySelector(st)?.parentElement?.removeAttribute?.(me);let t=typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(Yo)):[e.querySelector(Yo)].filter(r=>r!==null);for(let r of t)r.removeAttribute?.(dt)}function ml(e){if(e.getElementById?.(Vo)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Vo,n.textContent=pl,e.head.appendChild(n))}var Zo="[data-better-floatbar]",hl="[data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen'])",yl="[data-conversation-content] [data-composer-seat]";function ei(e,n){if(e.closest('[hidden], [aria-hidden="true"]')!==null||e.getClientRects().length===0)return!1;let t=n.getComputedStyle(e);return t.display!=="none"&&t.visibility!=="hidden"&&t.visibility!=="collapse"}function ni(e,n){let t=e.defaultView;if(t===null||typeof t.ResizeObserver!="function")return()=>{};let r,o,i,a,s=!1,l=!1,c,d=new Set,g,m,h=!1,u=k=>{k.padding!==void 0&&k.seat.style.getPropertyValue("padding-right")===k.padding&&(k.seatValue===""?k.seat.style.removeProperty("padding-right"):k.seat.style.setProperty("padding-right",k.seatValue,k.seatPriority),k.padding=void 0)},p=()=>{r!==void 0&&(u(r),r=void 0)},f=()=>{let k=g,T=m;g=void 0,m=void 0,!(k===void 0||T===void 0)&&(Math.abs(k-T)<1||n?.setRightbar?.(k))},y=(k,T)=>{k===i&&T===a||(_.disconnect(),i=k,a=T,k!==void 0&&_.observe(k),T!==void 0&&_.observe(T))},w=()=>{if(o=void 0,s||l)return;let k,T;for(let ee of e.querySelectorAll(Zo)){let K=Array.from(ee.querySelectorAll(hl)).find(ne=>ei(ne,t)),B=Array.from(ee.querySelectorAll(yl)).find(ne=>ne.closest("[data-conversation-content]")?.parentElement?.closest("[data-conversation-content]")==null&&ei(ne,t));if(K!==void 0&&B!==void 0){k=B,T=K;break}}if(y(k,T),k===void 0||T===void 0){p(),f();return}let F=k.getBoundingClientRect();if(F.width<=0){p(),f();return}let j=Math.round(T.getBoundingClientRect().width);!h&&m!==void 0&&Math.abs(j-m)>1&&(g=j,m=void 0),g??=j;let Z=Math.max(0,Math.floor(F.width-680-32-8));if(Z>0&&typeof n?.setRightbar=="function"){let ee=Math.max(300,Z),K=Math.min(h?j:g,ee);m=K,Math.abs(j-K)>1&&n.setRightbar(K)}r?.seat!==k&&(p(),r={seat:k,seatValue:k.style.getPropertyValue("padding-right"),seatPriority:k.style.getPropertyPriority("padding-right")});let x=T.getBoundingClientRect(),O=m===void 0?x.left:F.right-m;if(O>=F.right||x.right<=F.left||x.bottom<=F.top||x.top>=F.bottom){u(r);return}let N=F.right-O+8-16,$=Math.max(0,F.width-680-32),G=`${Math.ceil(Math.min(Math.max(0,N),$))}px`;r.padding=G,k.style.getPropertyValue("padding-right")!==G&&k.style.setProperty("padding-right",G)},v=()=>{!s&&o===void 0&&(o=t.requestAnimationFrame(w))},R=k=>{c!==void 0&&t.clearTimeout(c),c=t.setTimeout(()=>{c=void 0,d.size===0&&(l=!1,v())},k)},I=k=>{let T=k.target;T instanceof t.Node&&(i!==void 0&&T.contains(i)||a!==void 0&&T.contains(a))&&v()},W=k=>{let T=k.target;if(T?.closest?.("[data-side]")!=null){h=!0,d.add(k.pointerId);return}!l&&T?.closest?.("[data-sidebar-right-panel]")==null&&r===void 0&&!T?.closest?.("[data-composer-seat]")||(c!==void 0&&t.clearTimeout(c),c=void 0,l=!0,d.add(k.pointerId))},E=k=>{if(!d.delete(k.pointerId)||d.size!==0)return;let T=h;h=!1,T&&v(),g=void 0,m=void 0,R(750)},C=k=>{!d.delete(k.pointerId)||d.size!==0||(h=!1,g=void 0,m=void 0,R(0))},b=k=>{l&&d.size===0&&k.detail!==0&&R(0)},P=()=>{l&&(d.clear(),h=!1,R(0))},_=new t.ResizeObserver(v),H=`${Zo}, [data-sidebar-right-panel], [data-conversation-content], [data-composer-seat]`,q=new t.MutationObserver(k=>{k.some(F=>F.type==="attributes"||[...F.addedNodes,...F.removedNodes].some(j=>{if(j.nodeType!==1)return!1;let Z=j;return Z.matches(H)||Z.querySelector(H)!==null}))&&v()});return q.observe(e.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-better-floatbar","data-sidebar-right-panel","data-sidebar-right-open","hidden","aria-hidden"]}),t.addEventListener("resize",v),e.addEventListener("scroll",I,!0),t.addEventListener("pointerdown",W,!0),t.addEventListener("pointerup",E,!0),t.addEventListener("pointercancel",C,!0),t.addEventListener("click",b,!0),t.addEventListener("blur",P),v(),()=>{s||(s=!0,o!==void 0&&t.cancelAnimationFrame(o),c!==void 0&&t.clearTimeout(c),r!==void 0&&u(r),r=void 0,f(),q.disconnect(),_.disconnect(),t.removeEventListener("resize",v),e.removeEventListener("scroll",I,!0),t.removeEventListener("pointerdown",W,!0),t.removeEventListener("pointerup",E,!0),t.removeEventListener("pointercancel",C,!0),t.removeEventListener("click",b,!0),t.removeEventListener("blur",P))}}var ti="sessionCompaction";var ri="dsh-better-compaction",ut="dshBetter_compactionStat",bl=`
.${ut} {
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

`;function oi(e){if(e===void 0)return()=>{};if(e.getElementById(ri)!==null)return()=>{};let n=e.createElement("style");return n.id=ri,n.textContent=bl,e.head.append(n),()=>{n.remove()}}var ai=require("react/jsx-runtime");function wl(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function vl(){}function ii({useProjection:e,t:n}){let r=wl((e??vl)(ti),n);return r===null?null:(0,ai.jsx)("span",{className:ut,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var ct="conversation.composer.dock",si="better-compaction";var oe=require("react");var Sn="continue",pt="conversation.chat.turnTail",li="better-continue";var Sl=new Set(["aborted","interrupted"]),di=new Set(["RATE_LIMIT","QUOTA","ACCOUNT_QUOTA"]);function kl(e){let n=e?.reason,t=n?.kind;if(t!==void 0&&Sl.has(t))return!0;let r=n?.error?.code;return t==="error"&&typeof r=="string"&&di.has(r)}function ui(e){return kl(e.end)&&e.latest}function kn(e){let n=e?.reason?.error?.providerRetryAfterMs;return typeof n!="number"||!Number.isFinite(n)?null:ft(n)}var xl=10080*60*1e3;function ft(e){return Math.max(1,Math.ceil(e/6e4))*60}var El=/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/u,Cl=/before\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*UTC([+-]\d{1,2})(?::?(\d{2}))?/iu;function Rl(e,n){let[,t,r,o,i,a]=n;if(t===void 0||r===void 0||i===void 0)return null;let s=Number(t),l=Number(r),c=Number(o??"0"),g=(i.startsWith("-")?-1:1)*(Math.abs(Number(i))*60+Number(a??"0"));if(s>23||l>59||c>59||Math.abs(g)>840)return null;let m=new Date(e+g*6e4),h=m.getUTCFullYear(),u=m.getUTCMonth(),p=m.getUTCDate(),f=Date.UTC(h,u,p,s,l,c)-g*6e4;return f>e?f:f+1440*60*1e3}function Ll(e,n){if(typeof e!="string")return null;let t=Cl.exec(e);if(t!==null)return Rl(n,t);let r=El.exec(e);if(r===null)return null;let[,o,i,a,s,l,c]=r;if(o===void 0||i===void 0||a===void 0||s===void 0||l===void 0)return null;let d=[o,i,a,s,l,c??"0"].map(Number),[g,m,h,u,p,f]=d;if(g===void 0||m===void 0||h===void 0||u===void 0||p===void 0||f===void 0)return null;let y=new Date(g,m-1,h,u,p,f);return y.getFullYear()===g&&y.getMonth()===m-1&&y.getDate()===h&&y.getHours()===u&&y.getMinutes()===p&&y.getSeconds()===f?y.getTime():null}function Tl(e){if(e!==void 0)for(let n=e.length-1;n>=0;n-=1){let t=e[n]?.attempts;if(!(t===void 0||t.length===0))return t[t.length-1]}}function gt(e,n){let t=e?.code;if(typeof t!="string"||!di.has(t))return null;let r=e?.providerRetryAfterMs;if(typeof r=="number"&&Number.isFinite(r))return ft(r);let o=Ll(e?.message,n);if(o===null)return null;let i=o-n;return i<=0||i>xl?null:ft(i)}function ci(e,n){return gt(Tl(e)?.failure,n)}function pi(e,n){if(!Number.isFinite(e)||!Number.isFinite(n)||e<0||n<0)return null;let t=e*3600+n*60;return t>0?t:null}function Al(e,n,t){return{title:t,prompt:Sn,timing:{kind:"after",after_seconds:n},target:{kind:"session",sessionId:e}}}function Il(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}function fi(e){return e instanceof Error&&e.message.trim()?e.message:typeof e=="string"&&e.trim()?e:"\u5BBF\u4E3B\u672A\u7ED9\u51FA\u539F\u56E0"}async function gi(e,n,t,r){let o=Al(n,t,r),i;try{i=await e.create(o)}catch(a){throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${fi(a)}`)}if(Il(i))throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${fi(i.error)}`)}var mi="dsh-better-continue",Ce="dshBetter_continue",mt="dshBetter_continueStandalone",ht="dshBetter_continueRow",Ee="dshBetter_continueMenu",yt="dshBetter_continueError",xn="dshBetter_continueSchedule",bt="dshBetter_continueScheduleFields",En="dshBetter_continueScheduleField",Qe="dshBetter_continueScheduleInput",wt="dshBetter_continueScheduleActions",Re="dshBetter_continueScheduleAction",vt="dshBetter_continueScheduleError",St="dshBetter_continueScheduleStatus",Pl=`
.${ht} {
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
.${mt} {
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
.${yt} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}

/* Opaque on purpose: the panel floats over arbitrary transcript content. The
   skin may publish layer-2 as a translucent ground colour, so the solid twin
   pins alpha 1 while keeping the hue the skin chose. */
.${xn} {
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
  .${xn} {
    animation: none;
  }
}

.${bt} {
  display: flex;
  gap: 8px;
}

.${En} {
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

.${wt} {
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

.${vt} {
  color: var(--dsw-alias-state-business-primary);
}

.${St} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function hi(e){if(e===void 0)return()=>{};if(e.getElementById(mi)!==null)return()=>{};let n=e.createElement("style");return n.id=mi,n.textContent=Pl,e.head.append(n),()=>{n.remove()}}var U=require("react/jsx-runtime"),Ol="model-retry",yi=[];function Nl(e){return e instanceof Error?e.message:String(e)}function _l(e,n){return e.length>0&&e[e.length-1]===n}function kt(){}function bi(e){return e.trim()===""?Number.NaN:Number(e)}function Dl({t:e,hours:n=1,minutes:t=0,retryAfterSeconds:r=null,busy:o=!1,error:i=null,onHoursChange:a=()=>{},onMinutesChange:s=()=>{},onSubmit:l=()=>{},onRetryAfter:c=()=>{}}){let d=typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;return(0,U.jsxs)("div",{className:xn,"data-testid":"better-continue-schedule",role:"group","aria-label":e("continue.schedule"),children:[(0,U.jsxs)("div",{className:bt,children:[(0,U.jsxs)("label",{className:En,children:[(0,U.jsx)("span",{children:e("continue.hours")}),(0,U.jsx)("input",{className:Qe,"data-testid":"better-continue-hours",type:"number",min:"0",step:"1",value:n,"aria-label":e("continue.hours"),onChange:g=>a(bi(g.currentTarget.value))})]}),(0,U.jsxs)("label",{className:En,children:[(0,U.jsx)("span",{children:e("continue.minutes")}),(0,U.jsx)("input",{className:Qe,"data-testid":"better-continue-minutes",type:"number",min:"0",step:"1",value:t,"aria-label":e("continue.minutes"),onChange:g=>s(bi(g.currentTarget.value))})]})]}),(0,U.jsxs)("div",{className:wt,children:[(0,U.jsx)("button",{type:"button",className:Re,"data-testid":"better-continue-schedule-submit",disabled:o,onClick:l,children:e(o?"continue.scheduling":"continue.set")}),d===null?null:(0,U.jsx)("button",{type:"button",className:Re,"data-testid":"better-continue-retry-after",disabled:o,onClick:c,children:e("continue.retryAfter")})]}),i===null?null:(0,U.jsx)("span",{className:vt,role:"alert",children:i})]})}function Ml(e,n,t){let r=()=>t??kn(e)??gt(e?.reason?.error,Date.now())??ci(n,Date.now()),o;try{o=r()}catch{return null}return typeof o=="number"&&Number.isFinite(o)&&o>0?o:null}function wi({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a,scheduleContinue:s,retryAfterSeconds:l}){let c=t??kt,d=r??kt,g=o??kt,m=c(B=>B),h=d(B=>B),u=g(B=>B),[p,f]=(0,oe.useState)(!1),[y,w]=(0,oe.useState)(null),[v,R]=(0,oe.useState)(!1),[I,W]=(0,oe.useState)(1),[E,C]=(0,oe.useState)(0),[b,P]=(0,oe.useState)(!1),[_,H]=(0,oe.useState)(null),[q,k]=(0,oe.useState)(!1),T=(0,oe.useRef)(null),F=e===void 0?yi:m?.nodes?.turnDataSource?.(e.turn,Ol)?.getSnapshot()??yi;(0,oe.useEffect)(()=>{if(!v||typeof document>"u")return;let B=te=>{te.key==="Escape"&&R(!1)},ne=te=>{let we=T.current;we!==null&&te.target instanceof Node&&!we.contains(te.target)&&R(!1)};return document.addEventListener("keydown",B),document.addEventListener("pointerdown",ne),()=>{document.removeEventListener("keydown",B),document.removeEventListener("pointerdown",ne)}},[v]);let j=e!==void 0&&_l(m?.timeline.turnOrder??[],e.turn),Z=(h?.pendingSubmissions?.length??0)>0||pr(u?.phase);if(e===void 0||n===void 0||a===void 0||i===void 0||!ui({end:e.end?.data,latest:j}))return null;let x=Ml(e.end?.data,F,l),O=s,N=O===void 0?`${Ce} ${mt}`:Ce,$=()=>{f(!0),w(null),a(n).catch(B=>{f(!1),w(Nl(B))})},G=()=>{R(B=>!B),H(null),k(!1)},ee=()=>{x!==null&&(W(Math.floor(x/3600)),C(Math.floor(x%3600/60)))},K=()=>{let B=pi(I,E);if(B===null){H(i("continue.invalidDelay"));return}O===void 0||b||(P(!0),H(null),O(n,B).then(()=>{P(!1),R(!1),k(!0)}).catch(()=>{P(!1),H(i("continue.scheduleFailed"))}))};return(0,U.jsxs)("div",{className:ht,ref:T,children:[(0,U.jsx)("button",{type:"button",className:N,"data-testid":"better-continue",disabled:p||Z,onClick:$,children:i(p?"continue.sending":"continue.label")}),O===void 0?null:(0,U.jsx)("button",{type:"button",className:Ee,"data-testid":"better-continue-menu","aria-expanded":v,disabled:Z,"aria-haspopup":"dialog","aria-label":i("continue.menuAria"),onClick:G,children:"\u25BE"}),v&&O!==void 0?(0,U.jsx)(Dl,{t:i,hours:I,minutes:E,retryAfterSeconds:x,busy:b,error:_,onHoursChange:W,onMinutesChange:C,onSubmit:K,onRetryAfter:ee}):null,y===null?null:(0,U.jsx)("span",{className:yt,role:"alert",children:y}),q&&!v?(0,U.jsx)("span",{className:St,role:"status",children:i("continue.scheduled")}):null]})}var vi="dsh-better-settings-surface",Fl='[data-shortcut-modal="settings"]',Hl=`
${Fl} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function Si(e){if(e===void 0)return()=>{};if(e.getElementById(vi)!==null)return()=>{};let n=e.createElement("style");return n.id=vi,n.textContent=Hl,e.head.append(n),()=>{n.remove()}}var Wl="/better/api/image-path";async function ki(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var Bl=/^(?:blob:|data:|https?:)/iu;async function xt(e,n=Et()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!Bl.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function Et(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:ki,lookup:async e=>{try{let n=await fetch(`${Wl}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function Ct(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var xi="dsh-better-image-attachment",Ze="dshBetter_imageRef",Gl=`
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
`;function Ei(e){if(e===void 0)return()=>{};if(e.getElementById(xi)!==null)return()=>{};let n=e.createElement("style");return n.id=xi,n.textContent=Gl,e.head.append(n),()=>n.remove()}var en=require("react/jsx-runtime");function Ci(e){return(0,en.jsxs)("span",{className:Ze,title:e.raw,children:[(0,en.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,en.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var Ge=require("react/jsx-runtime"),Rt="better.image.reference";function Ri(){return(0,Ge.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,Ge.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,Ge.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,Ge.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Ti="lionad.image",Ul="@",Lt="better.image-attachment",$l="reference";function zl(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function Ai(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var ql=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function Ii(e){return ql.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function jl(e,n){let t=Ii(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function Vl(e,n,t=e,r=o=>o){let o=n?.trim()||Ai(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:jl(e,r),...Ii(e)===void 0?{appearance:"file"}:{},text:Ye(e),ref:JSON.stringify(i)}}function Pi(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:Ai(t.path)}}function Oi(e){let n=Pi(e);return n===void 0?`@${e}`:Ye(n.path)}function Kl(e){return Promise.resolve(Oi(e))}function Yl(e,n){let t={source:Ti,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function Jl(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=Vl(zl(t,n.cwdOf(r)),e.name,t,n.translate);return Yl({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,l)=>o.insertReference?.(s,l)??!1,insertText:(s,l)=>o.actions?.insertText?.(s,l)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var Xl=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function Ql(e=()=>!1){return{trigger:Ul,name:Ti,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Oi,serialize:Kl},openReference(n,t){let r=Pi(t.ref);if(r===void 0||!Xl.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var Li=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function Zl(e){return{id:Lt,order:20,match(n,t){Li.lastIndex=t;let r=Li.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:Lt,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function ed(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function nd(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function td(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:ed(r,"conversation")?.input?.for?.(r)}catch{return}}function Ni(e,n){let t=n.pathDeps??Et(),r=!1,o=e.inject?.(["inputTriggers"],d=>{d.inputTriggers!==void 0&&d.effect(()=>{let g=d.inputTriggers.registerSource(Ql(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,g()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],d=>{let g=d.uiConversation?.userText;g!==void 0&&d.effect(()=>g.register(Zl(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:Lt,priority:100},Ci)),l=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:Rt},Ri)),c=e.inject?.(["contextMenus"],d=>{d.contextMenus!==void 0&&d.effect(()=>d.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:g=>g.path===void 0&&/^https?:/iu.test(g.url)?[]:[{id:$l,label:n.translate("image.reference"),icon:{key:Rt},run:async()=>{await Jl(g,{translate:n.translate,resolvePath:m=>xt(m,t),currentSessionId:n.currentSessionId,cwdOf:m=>nd(e,m),inputFor:m=>td(e,m),canInsertReference:()=>r,notify:m=>d.contextMenus.notify(m)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),l?.(),c?.()}}var Tt="dsh-better-link-hover",le="dshBetter_linkHover",Cn="dshBetter_linkHoverAddress",Ue="dshBetter_linkHoverCopy",_i=`
.${le} {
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
.${le}::before,
.${le}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${le}::before {
  top: -20px;
}
.${le}::after {
  bottom: -20px;
}
.${le}[hidden] {
  display: none;
}
.${Cn} {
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
  .${le} {
    animation: none;
  }
}
`;function Di(e){if(e===void 0)return()=>{};if(e.getElementById(Tt)!==null)return()=>{};let n=e.createElement("style");return n.id=Tt,n.textContent=_i,e.head.append(n),()=>{n.remove()}}var rd=1200,od=300,Mi=8,Le=8,id='[data-slot="conversation.chat.flow"], [data-message-bubble]';function ad(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function sd(e,n,t){let r=Math.max(Le,Math.min(e.left,t.width-Le-n.width)),o=e.bottom+Mi,i=e.top-Mi-n.height,a=t.height-Le*2,s;return n.height<=a&&o+n.height<=t.height-Le?s=o:n.height<=a&&i>=Le?s=i:s=Math.max(Le,Math.min(o,t.height-Le-n.height)),{left:r,top:s}}async function ld(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return dd(e,n)}function dd(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function Fi(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=Di(e),o=null,i=null,a=null,s=null,l=null,c=null,d=()=>{c!==null&&(clearTimeout(c),c=null)},g=()=>{if(o!==null)return o;let E=e.createElement("div");E.className=le,E.setAttribute("role","tooltip"),E.hidden=!0;let C=e.createElement("span");C.className=Cn;let b=e.createElement("button");return b.className=Ue,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",P=>{P.preventDefault(),P.stopPropagation();let _=s?.href;_!==void 0&&ld(_,e).then(H=>{b.textContent=n.translate(H?"link.copied":"link.copyFailed"),l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,b.textContent=n.translate("link.copy")},rd)})}),E.append(C,b),e.body.append(E),o=E,i=C,a=b,E},m=E=>{let C=g(),b=E.getBoundingClientRect(),P=C.getBoundingClientRect(),_=sd({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:P.width,height:P.height},{width:t.innerWidth,height:t.innerHeight});C.style.left=`${_.left}px`,C.style.top=`${_.top}px`},h=()=>{s=null,d(),l!==null&&(clearTimeout(l),l=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},u=(E,C)=>{let b=g();s={anchor:E,href:C},i!==null&&(i.textContent=C),b.hidden=!1,m(E)},p=E=>{if(!(E instanceof t.Element))return;let C=E.closest("a");if(C===null||C.closest(id)===null)return;let b=C.getAttribute("href");if(b!==null&&ad(b))return{anchor:C,href:b.trim()}},f=E=>o!==null&&E instanceof t.Node&&o.contains(E),y=E=>{if(f(E.target)){d();return}let C=p(E.target);C!==void 0&&(d(),u(C.anchor,C.href))},w=E=>{if(s===null)return;let C=E.relatedTarget;if(f(C)||C instanceof t.Node&&s.anchor.contains(C))return;let b=E.target;if(b instanceof t.Node){if(s.anchor.contains(b)){d(),c=setTimeout(()=>{c=null,h()},od);return}f(b)&&h()}},v=E=>{let C=p(E.target);C!==void 0&&u(C.anchor,C.href)},R=E=>{if(s===null)return;let C=E.relatedTarget;f(C)||C instanceof t.Node&&s.anchor.contains(C)||h()},I=E=>{E.key==="Escape"&&s!==null&&h()},W=E=>{f(E.target)||h()};return e.addEventListener("mouseover",y,!0),e.addEventListener("mouseout",w,!0),e.addEventListener("focusin",v,!0),e.addEventListener("focusout",R,!0),e.addEventListener("keydown",I,!0),e.addEventListener("scroll",W,!0),()=>{e.removeEventListener("mouseover",y,!0),e.removeEventListener("mouseout",w,!0),e.removeEventListener("focusin",v,!0),e.removeEventListener("focusout",R,!0),e.removeEventListener("keydown",I,!0),e.removeEventListener("scroll",W,!0),d(),l!==null&&(clearTimeout(l),l=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function At(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Hi(e){if(e===void 0)return;let n=At(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function ud(e,n){let t=At(e.trim()),r=At(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Wi(e){let n=e.cwd,t=Hi(n)===void 0?e.workspacePath:n,r=Hi(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&ud(t,e.home)?"~":r}var It="dsh-better-session-repo",he="data-better-repo",ye="data-better-rename",Bi=`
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
`;function Pt(e){if(e===void 0)return()=>{};if(e.getElementById(It)!==null)return()=>{};let n=e.createElement("style");return n.id=It,n.textContent=Bi,e.head.append(n),()=>{n.remove()}}var cd="[data-conversation-header-corner]",fd='[class*="crumbCurrent"]';function Gi(e,n){let t=e.defaultView,r=e.documentElement,o=Pt(e),i,a,s,l,c=!1,d=()=>{a!==void 0&&(a.nav.removeAttribute(he),a.crumb?.removeAttribute(ye),a=void 0)},g=()=>{if(i!==void 0&&i.isConnected)return i;let v=(e.querySelector(cd)?.parentElement??null)?.querySelector("nav")??void 0;return i=v,v},m=()=>{if(c)return;let y=n.sessionId(),w=y===void 0?void 0:n.repoOf(y);if(w===void 0){d();return}let v=g();if(v===void 0){d();return}v.getAttribute(he)!==w&&v.setAttribute(he,w);let R=v.querySelector(fd);(a?.nav!==v||a.crumb!==R)&&(a?.crumb?.removeAttribute(ye),R?.setAttribute(ye,""),a={nav:v,crumb:R})},h=()=>{if(!(c||s!==void 0||l!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,m()});return}l=setTimeout(()=>{l=void 0,m()},16)}},u=y=>{if(c||y.defaultPrevented||y.button!==0||y.metaKey||y.ctrlKey||y.shiftKey||y.altKey)return;let w=y.target;if(w===null||typeof w.closest!="function")return;let v=w.closest(`[${he}]`);if(v===null)return;let R=v.querySelector(`[${ye}]`);if(R===null||!(w===R||R.contains(w)))return;let I=n.sessionId();if(I===void 0)return;y.preventDefault();let W=n.titleOf(I)??R.textContent??"";Promise.resolve(n.requestRename(I,W)).catch(()=>!1)},p;r!=null&&typeof MutationObserver=="function"&&(p=new MutationObserver(h),p.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",u);let f=n.observe?.(h);return m(),()=>{c||(c=!0,p?.disconnect(),e.removeEventListener("click",u),f?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),l!==void 0&&clearTimeout(l),s=void 0,l=void 0,d(),i=void 0,o())}}var pd="session.rename",gd="/rename";function Tn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function Ln(e,n){if(!(e===null||typeof e!="object"))return e[n]}function zi(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var Rn=e=>typeof e=="string"&&e!==""?e:void 0;function qi(e){let n=zi(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function ji(e){return Ln(Tn(e,"sessions"),"list")}function Ui(e){return Ln(Tn(e,"workspaces"),"list")}function md(e){return Rn(Ln(Ln(Tn(e,"remote"),"$host"),"home"))}function $i(e,n){let r=qi(ji(e))?.byId?.[n];return r??void 0}async function hd(e,n,t){let r=Tn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=c=>c.disabled!==!0&&c.children===void 0,s=i.find(c=>c.commandId===pd&&a(c))??i.find(c=>typeof c.id=="string"&&c.id.endsWith(gd)&&a(c)),l=typeof s?.id=="string"?s.id:void 0;return l===void 0||typeof o.select!="function"?!1:(o.select(l),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function yd(e){return{sessionId:()=>Xe(e),repoOf:n=>{let t=$i(e,n),o=qi(Ui(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Wi({cwd:Rn(t?.cwd),workspacePath:Rn(o?.path),home:md(e)})},titleOf:n=>Rn($i(e,n)?.displayTitle),requestRename:(n,t)=>hd(e,n,t),observe:n=>{let t=[];for(let r of[ji(e),Ui(e)]){let o=zi(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function Vi(e,n){return Gi(n,yd(e))}function bd(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function Ki(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:Sn}],"queue");if(bd(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var nn=require("react");function wd(e){let n=e.name.trim();return n===""?e.id:n}function Ot(e,n){if(e===void 0)return{model:n};let t=wd(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function Yi(e,n){let t=Ot(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function vd(e){return typeof e=="string"?e:e.en??""}function An(e,n){if(e!==void 0)try{return e(n)}catch{}return vd(n)}var Q=require("react/jsx-runtime"),Sd="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function kd(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${Sd}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function Ji(e){let n=pn(e.load),t=kd(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,Q.jsx)(i,{...o}):(0,Q.jsx)(xd,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function xd({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:l,resolveText:c}=e,d=Ed(i),g=a??r(),m=d?.current??null,h=m===null&&d?.status==="loading",u=Cd(d,m),p=g?.("trigger.fallback")??"",f=Yi(u,p),y=Ot(u,p),w=Rd(u,c),v=h?g?.("trigger.loading")??"":f,R=Ld(d,m,u,g),I=R===void 0?v:`${v} \xB7 ${R}`,W=h?g?.("trigger.loading")??"":m===null?g?.("trigger.selectAria")??"":R===void 0?g?.("trigger.aria",{model:v})??"":g?.("trigger.ariaEffort",{model:v,effort:R})??"",E=()=>{t(s)},C=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,P=n.Tag,_=o.badge;return(0,Q.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,Q.jsxs)("button",{type:"button",className:o.trigger,"aria-label":W,"aria-haspopup":"dialog","aria-expanded":"false",title:I,disabled:l,onClick:E,children:[C===void 0?null:(0,Q.jsx)(C,{className:o.triggerIcon,size:16}),(0,Q.jsx)("span",{className:o.triggerLabel,"data-provider-id":m?.provider,"data-model-id":m?.model,children:h?v:(0,Q.jsxs)(Q.Fragment,{children:[y.provider===void 0?null:`${y.provider} `,w===void 0||_===void 0||P===void 0?null:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(P,{className:_,tone:w.tone,children:w.text})," "]}),y.model]})}),R!==void 0&&(0,Q.jsx)("span",{className:o.triggerEffort,children:R}),b===void 0?null:(0,Q.jsx)(b,{className:o.chevron})]})})}function Ed(e){let n=(0,nn.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,nn.useCallback)(()=>e?.getSnapshot(),[e]);return(0,nn.useSyncExternalStore)(n,t)}function Cd(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function Rd(e,n){let t=e?.model.badge;if(t===void 0)return;let r=An(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function Ld(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function Xi(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function Qi(e){return{sessionId:e}}function Zi(){return{via:"enter",token:""}}var Nt="conversation.view",_t="settings.section",ta="tabs";var ue="chat",ra="dsh-better.tabs",tn="[data-conversation-tabs]";function oa(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function In(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===ue||t.has(r)||(t.add(r),n.push(r));return n}function Td(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(ra)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(In(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(In(Array.isArray(r.hidden)?r.hidden:[])),order:In(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function ea(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(ra,JSON.stringify(t))}catch{}}function Ad(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===ue||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function ia(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===ue||r.has(i)||r.set(i,oa(o.options.label,i))}for(let o of Ad(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function Dt(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function Id(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===ue||t.has(o)||(t.add(o),n.push({id:o,label:oa(r.options.label,o)}))}return n}function Pd(e,n,t){let r=new Set;for(let o of Id(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function Od(e,n,t){let r=ia(e,n),o=Dt(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let l=r.find(c=>c.label===s.label);return l===void 0?null:o.get(l.id)??null})}function Nd(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function _d(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||na(t.addedNodes,n)||na(t.removedNodes,n))return!0;return!1}function na(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(tn)===!0||r.querySelector?.(tn)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function Dd(e){let n=e.querySelector(tn);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:Md(a),hidden:a.hasAttribute(Pn),order:a.style?.order??"",mark:s=>{s?a.setAttribute(Pn,""):a.removeAttribute(Pn)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function Md(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function Fd(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function aa(e){let{ledger:n,storage:t}=e,r=e.readButtons??Dd,o=e.watch??Bd,i=Td(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,l,c=()=>{for(let g of[...s])g()},d=30;return{rows:()=>ia(n.entriesOfSlot(Nt),a),setEnabled(g,m){if(g===ue)return!1;let h=a.hidden.has(g);return m===!h?!1:(m?a.hidden.delete(g):a.hidden.add(g),ea(t,a),l?.(),c(),!0)},setOrder(g){let m=In(g);return m.length===a.order.length&&m.every((u,p)=>a.order[p]===u)?!1:(a.order=m,ea(t,a),l?.(),c(),!0)},subscribe(g){return s.add(g),()=>{s.delete(g)}},attach(g){let m=g.createElement("style");m.dataset.plugin="dsh-better",m.dataset.pluginCss=Hd,m.textContent=Wd,g.head.append(m);let h=g.defaultView?.requestAnimationFrame?.bind(g.defaultView),u=g.defaultView?.cancelAnimationFrame?.bind(g.defaultView),p=h===void 0?0:d,f,y=()=>{let R=n.entriesOfSlot(Nt),I=r(g);if(I===void 0||I.length===0){p>0&&h!==void 0&&(p-=1,f=h(()=>y()));return}p=d,f=void 0,Fd(I,Pd(R,a.hidden,I)),Nd(I,Od(R,a,I))},w=n.subscribe(Nt,y),v=o(g,y);return l=y,y(),()=>{w(),v(),l=void 0,f!==void 0&&u?.(f),m.remove()}}}}var Hd="dsh-better/strip.css",Pn="data-dsh-better-tab-hidden",Wd=`${tn} > button[${Pn}] { display: none; }`;function Bd(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(tn);_d(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var $e="data-dsh-better-tabs-row",Gd="data-dsh-better-tabs-fixed",Ud="data-dsh-better-tabs-dragging",$d=`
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
[data-dsh-better-tabs] [data-dsh-better-tabs-row="${ue}"] {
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
`,sa="dsh-better/tabs.css";function la(e){let n=`style[data-plugin-css=${JSON.stringify(sa)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=sa,t.textContent=$d,e.head.append(t),()=>t.remove()}function da(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{ua(t,e)};r(),n=e.controller.subscribe(r)}})}function ua(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(zd(t,o));let a=r.rows(),s=Dt(a),l=null,c=!1;for(let d of a)e.append(qd(t,n,d,s.get(d.id),{dragStart:()=>{l=d.id,c=!1},dragOver:g=>{l!==null&&(g.preventDefault(),l!==d.id&&jd(e,l,d.id,Vd(g,Mt(e,d.id)))&&(c=!0))},drop:g=>{g.preventDefault()},dragEnd:()=>{l=null,c&&r.setOrder(Kd(e)),ua(e,n)}}));if(a.length===0){let d=t.createElement("p");d.setAttribute("data-dsh-better-tabs-empty",""),d.textContent=o.empty,e.append(d)}}function zd(e,n){let t=e.createElement("div");t.setAttribute($e,ue),t.setAttribute(Gd,""),t.append(ca(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function qd(e,n,t,r,o){let i=e.createElement("label");i.setAttribute($e,t.id),i.setAttribute("draggable","true"),i.append(ca(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(Ud,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function ca(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function Mt(e,n){for(let t of e.querySelectorAll(`[${$e}]`))if(t.getAttribute($e)===n)return t;return null}function jd(e,n,t,r){let o=Mt(e,n),i=Mt(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function Vd(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function Kd(e){let n=[];for(let t of e.querySelectorAll(`[${$e}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute($e);r!==null&&r!==ue&&n.push(r)}return n}var ce="conversation.input.overlay",fa="settings.section",Qd="aliases",Zd=56,eu="layout",nu=57,tu="input",ru=58,ou="alias-watcher",pa=50,iu="skill-enhancer",ga=pa+1,au="dsh-better:ime-switch-watcher",su=ga+1,Ft="conversation.input.model",Ht="conversation.input.attachments",lu=-50,du=-60,ma="command-popup",uu=-100,z="better",cu="/better/api/skill-profile",fu=5e3,_n=null;function ha(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==ma)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var ya={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(z,so),"dsh-better: locale"),e.effect(()=>uo(n),"dsh-better: effort badge stylesheet"),e.effect(()=>oi(n),"dsh-better: compaction count stylesheet"),e.effect(()=>hi(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:Fi(n,{translate:Wt(e)}),"dsh-better: link address panel"),e.effect(()=>Ei(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Ni(e,{translate:Wt(e),currentSessionId:()=>Xe(e),openPath:u=>Eu(e,u)}),"dsh-better: image reference"),e.effect(()=>Si(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:Vi(e,n),"dsh-better: session title repository");let t=$t(be()),r=Wt(e),o={open:!1};e.effect(()=>{let u=be(),p=gn(u);e.inject?.(["layout"],w=>{So(w,p)});let y=(n===void 0?void 0:ko({document:n,storage:u}))?.attach();return()=>{y?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let u,p=!1,f=e.inject?.(["layout"],y=>{let w=y.layout;if(w==null||typeof w.openRightbar!="function"||typeof w.closeRightbar!="function")return;let v=Ho({layout:w,window:globalThis.window,document:n,storage:be(),desktop:globalThis.dshDesktop?.protocolVersion===1}),R=Qo({layout:w,document:n,storage:be()}),I=()=>{R(),v()};p?I():u=I});return()=>{p=!0,u?.(),u=void 0,typeof f=="function"&&f()}},"dsh-better: right panel presentation"),e.effect(()=>{if(n===void 0)return()=>{};let u,p=!1,f=e.inject?.(["layout"],y=>{let w=ni(n,ot(y));p?w():u=w});return()=>{p=!0,u?.(),u=void 0,typeof f=="function"&&f()}},"dsh-better: floating composer clearance"),e.effect(()=>e.slots.inject(ct,()=>e.slots.register({name:ct,id:si,order:-1,locale:z},ii)),"dsh-better: compaction count");let i;e.inject?.(["remote"],u=>{i=u,u.effect(()=>()=>{i=void 0},"dsh-better: schedule remote reader")});let a=()=>{let u=i?.remote?.schedule;return typeof u?.create=="function"?u:void 0},s=()=>{let u=e.locale.bind?.(z)?.("continue.taskTitle")?.trim();return u!==void 0&&u!==""?u:"\u7EE7\u7EED\u4EFB\u52A1 / Resume this conversation"};e.effect(()=>e.slots.inject(pt,()=>Nn(e.slots,{name:pt,id:li,order:20,locale:z,inject:(u,...p)=>({submitContinue:f=>Ki(e,f),get scheduleContinue(){if(a()!==void 0)return(f,y)=>{let w=a();return w===void 0?Promise.reject(new Error("schedule remote unavailable")):gi(w,f,y,s())}},retryAfterSeconds:vu(p[0])})},wi)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ce,()=>{let u={},f=Yr({load:_n,native:()=>ha(e.slots.entries(ce),u.component),document:n});return u.component=f,e.slots.register({name:ce,id:ma,priority:uu,locale:z,inject:y=>{let w=bu(e,y);return{popup:yu(e,y),catalog:w?.groups,current:w?.current??null,selectModel:v=>e.modelDirectories?.directoryFor?.(y)?.select?.(v)}}},f)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(Ft,()=>{let u={},f=Ji({load:_n,native:()=>Bt(e.slots.entries(Ft),u.component),openPicker:y=>mu(e,y),translate:()=>hu(e),document:n});return u.component=f,e.slots.register({name:Ft,priority:lu,locale:z,inject:y=>{let w=e.modelDirectories?.directoryFor?.(y),v=e.locale.resolveText;return{sessionId:y,available:!0,directory:w?.store,load:()=>{w?.load?.()},select:R=>w?.select?.(R),resolveText:R=>An(v?.bind(e.locale),R),renderSlot:(R,I,W)=>W?.fallback??null}}},f)}),"dsh-better: composer model trigger");let l;e.inject?.(["remote.workspaceFiles"],u=>{l=u["remote.workspaceFiles"],u.effect(()=>()=>{l=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(Ht,()=>{let u={},f=to({native:()=>Bt(e.slots.entries(Ht),u.component),pathOf:wu,reader:()=>l,translate:()=>e.locale.bind?.(z)});return u.component=f,e.slots.register({name:Ht,priority:du,locale:z,inject:y=>({sessionId:y,readFileDrag:pu(e),phase:()=>gu(e,y)?.getSnapshot().phase})},f)}),"dsh-better: composer attachment selection");let c;e.inject?.(["inputTriggers"],u=>{c=u.inputTriggers,u.effect(()=>()=>{c=void 0},"dsh-better: alias trigger service"),u.effect(()=>u.inputTriggers.registerSource(Zt({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(p,f)=>Cu(e,f)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ce,()=>{let u=or({store:t,bareMenuOpen:o,inputStoreFor:p=>{let f=e.sessions.scope?.(p);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)?.state}catch{return}},controllerFor:p=>{let f=e.sessions.scope?.(p);if(f===void 0)return;let y=Te(e,"inputTriggers")??c;if(y!==void 0)try{return y.sessionOf(f)}catch{return}}});return Nn(e.slots,{name:ce,id:ou,order:pa,inject:p=>({sessionId:p})},u)}),"dsh-better: alias selector watcher");let d=cr({notify:dr,doc:n,win:globalThis.window});e.effect(()=>d.attach(),"dsh-better: ime round restore points");let g=ur({notify:u=>d.begin(u),enabled:()=>Bn(be()).enabled,isOpen:()=>d.isOpen()});e.effect(()=>e.slots.inject(ce,()=>{let u=fr({gate:g,closeRound:p=>d.close(p),settleRound:p=>d.settle(p),touchRound:p=>d.touch(p),inputStoreFor:p=>{let f=e.sessions.scope?.(p);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)?.state}catch{return}},controllerFor:p=>{let f=e.sessions.scope?.(p);if(f===void 0)return;let y=Te(e,"inputTriggers")??c;if(y!==void 0)try{return y.sessionOf(f)}catch{return}}});return Nn(e.slots,{name:ce,id:au,order:su,inject:p=>({sessionId:p})},u)}),"dsh-better: ime switch watcher"),e.effect(()=>Dr(n),"dsh-better: skill enhancer stylesheet");let m=Su(e);e.effect(()=>e.slots.inject(ce,()=>{let u=Nr({scopeFor:p=>e.sessions.scope?.(p),inputStoreFor:p=>{let f=e.sessions.scope?.(p);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)?.state}catch{return}},actionsFor:p=>{let f=e.sessions.scope?.(p);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)}catch{return}},skillNamesFor:m.names,loadProfile:async(p,f)=>ku(e,p,f,await m.pathOf(p,f)),loadUsage:(p,f)=>ba(e,p,f),translate:r,document:n});return Nn(e.slots,{name:ce,id:iu,order:ga,inject:p=>({sessionId:p})},u)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(fa,()=>{let u=n===void 0?void 0:nr(n),p=Qt({store:t,translate:r}),f=On(e.slots,{name:fa,id:Qd,order:Zd,label:()=>e.locale.bind?.(z)?.("alias.nav")??"Skill aliases",locale:z},p);return()=>{f(),u?.()}}),"dsh-better: alias settings page");let h=aa({ledger:xu(e.slots),storage:be()});e.effect(()=>e.slots.inject(_t,()=>{let u=globalThis.document,p=u===void 0?void 0:la(u),f=On(e.slots,{name:_t,id:ta,order:55,label:()=>e.locale.bind?.(z)?.("tabs.nav")??"Tabs"},()=>{let y=Ru(_n);return y===null?null:da({React:y,controller:h,copy:Lu(e)})});return()=>{f(),p?.()}}),"dsh-better: tab management"),e.effect(()=>h.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let u=be(),p=n===void 0?void 0:Ao(n),f=On(e.slots,{name:"settings.section",id:eu,order:nu,label:()=>e.locale.bind?.(z)?.("layout.nav")??"Layout",locale:z},()=>To({float:()=>xe(u),saveFloat:y=>qo(u,y),dismiss:()=>bn(u),saveDismiss:y=>Go(u,y),grow:()=>mn(u),saveGrow:y=>Eo(u,y),translate:r}));return()=>{f(),p?.()}}),"dsh-better: layout settings page"),e.effect(()=>e.slots.inject("settings.section",()=>{let u=be(),p=n===void 0?void 0:No(n),f=On(e.slots,{name:"settings.section",id:tu,order:ru,label:()=>e.locale.bind?.(z)?.("input.nav")??"Input",locale:z},()=>Oo({enabled:Bn(u).enabled,saveEnabled:y=>ar(u,{enabled:y}),translate:r}));return()=>{f(),p?.()}}),"dsh-better: input settings page"),e.inject?.(["shortcuts"],u=>{u.effect(()=>ao(u.shortcuts,{currentSessionId:()=>Xe(e),composerMounted:()=>oo(n),focusComposer:p=>io(e,p)},()=>e.locale.bind?.(z)?.(Je)??"Focus message input",p=>console.warn(`dsh-better: focus command not registered (${p})`)),"dsh-better: focus composer shortcut")})}};function pu(e){return n=>Te(e,"fileDrag")?.read?.(n)}function gu(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function Bt(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function mu(e,n){if(n===void 0)return!1;let t=Xi(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,Qi(n),Zi()),!0)}function hu(e){return e.locale?.bind?.(z)}function yu(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function bu(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function wu(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function On(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function ze(e){return typeof e=="object"&&e!==null?e:void 0}function vu(e){let n=ze(e);if(n===void 0)return null;let t=ze(n.turn)??n,r=ze(t.end),o=ze(r?.data),i=ze(o?.reason),s=ze(i?.error)?.providerRetryAfterMs;return typeof s!="number"||!Number.isFinite(s)||s<=0?null:kn({reason:{error:{providerRetryAfterMs:s}}})}function Nn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function Su(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<fu)return;let s=Te(e,"remote.skills");if(s!==void 0)try{let l=await s.list({sessionId:o});if(!l.ok){t.set(o,Date.now());return}let c=new Map(l.value.skills.map(d=>[d.name,d]));return n.set(o,c),t.delete(o),c}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function ku(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${cu}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function ba(e,n,t){let r=e.sessions.list??Te(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=g=>{let h=o?.projectionsBySession?.[g]?.values?.skillUsage;if(typeof h!="object"||h===null)return;let u=h.counts;return typeof u=="object"&&u!==null?u:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,l=o?.byId?.[n]?.cwd;if(typeof l!="string"||l==="")return{session:s};let c=Object.keys(o?.byId??{}).map(g=>{let m=i(g),h=o?.byId?.[g]?.cwd;return{...typeof h=="string"?{cwd:h}:{},...m===void 0?{}:{usage:m}}}),d=Mr(c,l,t);return d===void 0?{session:s}:{session:s,workspace:d}}catch{return{session:0}}}function xu(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function Eu(e,n){let t=Te(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(Ct(n)),!0}catch{return!1}}function be(){try{return globalThis.localStorage}catch{return}}function Te(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function Cu(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Te(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,l=()=>{let c=a?.getSnapshot();if(!(c===void 0||c.draft.trim()===""||!c.draft.startsWith("/"))){try{let d=c.draft.trimStart().split(/\s/u)[0]??"";if(!d.startsWith("/")||(i.track?.(d,d.length,{tier:"plain"},c.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(l,25)}};setTimeout(l,0)}catch{}}function Wt(e){return(n,t)=>{try{return e.locale.bind?.(z)?.(n,t)??n}catch{return n}}}function Ru(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function Lu(e){let n=e.locale.bind?.(z),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function Tu(e){_n=e}var Au=ya;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
