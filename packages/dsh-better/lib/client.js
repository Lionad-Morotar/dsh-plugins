window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
var Fn=Object.defineProperty;var ba=Object.getOwnPropertyDescriptor;var wa=Object.getOwnPropertyNames;var va=Object.prototype.hasOwnProperty;var Sa=(e,n)=>{for(var t in n)Fn(e,t,{get:n[t],enumerable:!0})},ka=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of wa(n))!va.call(e,o)&&o!==t&&Fn(e,o,{get:()=>n[o],enumerable:!(r=ba(n,o))||r.enumerable});return e};var xa=e=>ka(Fn({},"__esModule",{value:!0}),e);var Iu={};Sa(Iu,{boot:()=>Tu,clientPlugin:()=>ha,default:()=>Au,findShadowed:()=>ma,findShadowedSingle:()=>Wt,readSkillUsage:()=>ya});module.exports=xa(Iu);var on=require("react");var Ut="dsh-better.skill-aliases";var Pe=Object.freeze({prefix:!0,rows:Object.freeze([])});function Ea(e,n){if(e!==void 0)try{e.setItem(Ut,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function rn(e,n){return typeof e=="string"?e:n}function Ca(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:rn(t.id,`alias-${n}`)||`alias-${n}`,keyword:rn(t.keyword,""),target:rn(t.target,""),params:rn(t.params,"")}}function Ra(e){if(typeof e!="object"||e===null||Array.isArray(e))return Pe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:Pe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let l=Ca(s,a);if(l===void 0)continue;let c=l.id,u=0;for(;i.has(c);)u+=1,c=`alias-${a}-${u}`;i.add(c),o.push({...l,id:c})}return{prefix:t,rows:o}}function La(e){if(e===void 0)return Pe;let n;try{n=e.getItem(Ut)}catch{return Pe}if(n===null||n==="")return Pe;try{return Ra(JSON.parse(n))}catch{return Pe}}function Ta(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Gt(e,n=Ta){let t=La(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}Ea(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,l=t.rows.map(c=>{if(c.id!==i)return c;let u={...c,...a,id:c.id};return s=u.keyword!==c.keyword||u.target!==c.target||u.params!==c.params,u});s&&o({...t,rows:l})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function $t(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function zt(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function qt(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>$t(r)&&zt(r)===t)}function jt(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter($t);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let l of o){let c=zt(l);c===r?i.push(l):c.startsWith(r)?a.push(l):c.includes(r)&&s.push(l)}return[...i,...a,...s]}function Vt(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function Kt(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=qt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Yt(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=qt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Jt(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var N=require("react/jsx-runtime");function Aa(e){let{row:n,store:t,t:r}=e,o=Jt(n);return(0,N.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,N.jsx)("td",{children:(0,N.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,N.jsx)("td",{children:(0,N.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,N.jsx)("td",{children:(0,N.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,N.jsx)("td",{className:"dsh-better-alias-actions",children:(0,N.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function Xt(e){function n(){let t=(0,on.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,on.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,N.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,N.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,N.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,N.jsxs)("span",{children:[(0,N.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,N.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,N.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,N.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,N.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,N.jsx)("thead",{children:(0,N.jsxs)("tr",{children:[(0,N.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,N.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,N.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,N.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,N.jsx)("tbody",{children:t.rows.map(a=>(0,N.jsx)(Aa,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,N.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,N.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,N.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var Hn="alias",Ia="/",Pa=-1;function Oa(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function Qt(e){return{trigger:Ia,name:Hn,order:Pa,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:jt(r,t.query,!0).map(o=>Oa(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Vt(t);return o===""?void 0:{text:o}}}}var Zt="dsh-better/aliases.css",Na=`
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
`;function er(e){let n=`style[data-plugin-css=${JSON.stringify(Zt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Zt,t.textContent=Na,e.head.append(t),()=>t.remove()}var Se=require("react");var nr={draft:"",draftRev:-1,phase:"plain"};function rr(e){return function(t){let r=(0,Se.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,Se.useSyncExternalStore)(l=>o===void 0?()=>{}:o.subscribe(l),()=>o===void 0?nr:o.getSnapshot(),()=>o===void 0?nr:o.getSnapshot()),s=(0,Se.useRef)(null);return(0,Se.useEffect)(()=>{let l=t.sessionId;if(l===void 0||a.phase!=="plain"||i===void 0)return;let c=i.menu.getSnapshot().open;if(c&&s.current===null)return;let u=Wn(r,a.draft);if(c){let m=s.current;if(m!==null&&(m.draftRev!==a.draftRev||m.spanEnd!==(u?.end??-1))){let h=setTimeout(()=>{let d=o?.getSnapshot()??a,p=e.controllerFor(l);if(p===void 0||d.phase!=="plain")return;s.current=null,p.dismiss();let f=Wn(e.store.getSnapshot(),d.draft);f!==void 0&&(e.bareMenuOpen.open=!0,tr(p,f,d.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:d.draftRev,spanEnd:f.end})},80);return()=>clearTimeout(h)}return}if(s.current=null,u===void 0)return;let g=setTimeout(()=>{let m=o?.getSnapshot()??a,h=e.controllerFor(l);if(h===void 0||m.phase!=="plain"||h.menu.getSnapshot().open)return;let d=Wn(e.store.getSnapshot(),m.draft);d!==void 0&&(e.bareMenuOpen.open=!0,tr(h,d,m.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:m.draftRev,spanEnd:d.end})},80);return()=>clearTimeout(g)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function Wn(e,n){return e.prefix?Kt(e,n):Yt(e,n)}function tr(e,n,t){e.toggleSource(Hn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}var or="dsh-better.ime-switch",Oe=Object.freeze({enabled:!0});function Bn(e){if(e===void 0)return Oe;let n;try{n=e.getItem(or)}catch{return Oe}if(n===null||n==="")return Oe;let t;try{t=JSON.parse(n)}catch{return Oe}if(typeof t!="object"||t===null||Array.isArray(t))return Oe;let r=t.enabled;return typeof r=="boolean"?{enabled:r}:Oe}function ir(e,n){if(e!==void 0)try{e.setItem(or,JSON.stringify({enabled:n.enabled}))}catch{}}var sr=require("react"),_a="/better/api/ime",Da=400,Ma=200,Fa=2e4,Ha=/[\p{L}\p{N}_]/u,Un=/\s/u;function Wa(e,n,t){if(n===0)return!0;let r=e.charAt(n-1);return Un.test(r)?!0:!(Ha.test(r)||t==="/"&&(r==="/"||r===":"&&n>=2&&!Un.test(e.charAt(n-2))))}function ar(e){for(let n=e.length-1;n>=0;n--){let t=e.charAt(n);if(Un.test(t))return!1;if(!(t!=="/"&&t!=="@")&&Wa(e,n,t))return!0}return!1}function lr(e,n){let t=n??globalThis.fetch?.bind(globalThis);if(t===void 0)return;let r=JSON.stringify({op:e});try{Promise.resolve(t(_a,{method:"POST",headers:{"content-type":"application/json"},body:r})).catch(()=>{})}catch{}}function dr(e){let n=e.now??Date.now,t=e.throttleMs??Da,r,o=-1/0;return{consider(i,a){if(e.enabled?.()===!1)return!1;let s=JSON.stringify([i.draftRev,i.start,i.trigger]),l=e.isOpen?.()===!0;if(l&&s===r)return!1;let c=n();return l&&c-o<t?!1:(r=s,o=c,e.notify(a),!0)}}}function ur(e){let n=e.now??Date.now,t=!1,r=null,o=-1/0,i,a=()=>{i!==void 0&&(clearTimeout(i),i=void 0)},s=m=>{if(a(),t){r=m;return}t=!0,r=m,o=n(),e.notify("begin")},l=m=>{t&&(m!==void 0&&r!==m||(a(),t=!1,r=null,e.notify("end")))};return{attach:()=>{let{doc:m,win:h}=e;if(m===void 0||h===void 0)return()=>{};let d=v=>{v.key==="Escape"&&l()},p=v=>{let k=v.target;k instanceof Element&&k.closest("[data-composer-input]")!==null&&l()},f=()=>{m.visibilityState==="hidden"&&l()},y=()=>{l()};return m.addEventListener("keydown",d,!0),m.addEventListener("focusout",p,!0),m.addEventListener("visibilitychange",f),h.addEventListener("pagehide",y),()=>{m.removeEventListener("keydown",d,!0),m.removeEventListener("focusout",p,!0),m.removeEventListener("visibilitychange",f),h.removeEventListener("pagehide",y)}},isOpen:()=>t,ownerOf:()=>r,begin:s,close:l,settle:m=>{!t||r!==m||(a(),i=setTimeout(()=>{i=void 0,!(!t||r!==m)&&l(m)},Ma))},touch:m=>{if(!t||r!==m)return;let h=n();h-o<Fa||(o=h,e.notify("begin"))}}}function Ba(e,n){return e!=="plain"&&n==="plain"}function cr(e){return function(t){return(0,sr.useEffect)(()=>{let r=t.sessionId;if(r===void 0)return;let o=e.inputStoreFor(r),i=e.controllerFor(r);if(o===void 0||i===void 0)return;let a=!1,s,l=i.menu.getSnapshot().open,c=i.menu.subscribe(()=>{if(a)return;let m=i.menu.getSnapshot();if(!m.open){l&&(l=!1,ar(o.getSnapshot().draft)||e.settleRound?.(r)),s=void 0;return}l=!0;let h=m.hit;if(h==null)return;let{draftRev:d,phase:p}=o.getSnapshot();if(p!=="plain")return;let f=JSON.stringify([d,h.span.start,h.trigger]);f!==s&&(s=f,e.gate.consider({draftRev:d,start:h.span.start,trigger:h.trigger},r))}),u=o.getSnapshot().phase,g=o.subscribe(()=>{if(a)return;let m=o.getSnapshot();Ba(u,m.phase)&&e.closeRound(r),u=m.phase,m.phase==="plain"&&(e.touchRound?.(r),!l&&!ar(m.draft)&&e.settleRound?.(r))});return()=>{a=!0,c(),g(),e.closeRound(r)}},[t.sessionId,e.gate,e.closeRound,e.settleRound,e.inputStoreFor,e.controllerFor]),null}}var T=require("react");var Ua="[a-z0-9]+(?:-[a-z0-9]+)*",Ga=new RegExp(`^/(${Ua})(?=\\s|$)`,"u");function Ne(e,n){let t=Ga.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function fr(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var Gn=/\s/u;function $a(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&Gn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!Gn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function pr(e,n,t){if(e==="")return;let r=Ne(e,n);if(r===void 0||t.length===0)return;let i=$a(e).slice(1);if(i.length===0)return;let a=Gn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],l=a?void 0:i[i.length-1];if(s===void 0)return;let c=t.find(g=>g.slot===s.text);if(c===void 0)return;if(l===void 0)return{name:r.name,slot:c.slot,query:"",start:e.length};let u=l.text;if(!u.startsWith("--"))return{name:r.name,slot:c.slot,query:u,start:l.start}}function za(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function Ve(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=za(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function gr(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function mr(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||Ve(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function $n(e){return`${e.trimEnd()} `}var qa=/\s/u;function hr(e,n){let t=Ne(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!qa.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function sn(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function an(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Ke(e,n,t,r){let o=an(t.start,n);if(o===void 0)return;let i=an(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function zn(e){return`${e} `}function yr(e,n,t,r){return r||e!=="ArrowUp"&&e!=="ArrowDown"&&e!=="ArrowLeft"&&e!=="ArrowRight"||sn(n,t).length===0?"pass":e==="ArrowRight"?"insert":e==="ArrowLeft"?"delete":"move"}function br(e,n,t){if(e==="")return;let r=an(e.length-1,n);if(r===void 0)return;let o=an(e.length,n);if(!(o===void 0||r>=o))return{start:r,end:o,draftRev:t}}function _e(e){return e!==void 0&&e!=="plain"&&e!=="claimed"}function wr(e){return e==="sending"}function ja(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var Va=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,Ka=400,vr=200,Sr=6,Ya=240,kr={draft:"",draftRev:-1,phase:"plain"};function Ja(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function Tr(e){return e===void 0?void 0:Va.exec(e)?.[1]}function Xa(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var Vn=240,Kn=640;function Ar(e){return!Number.isFinite(e)||e<=0?Kn:Math.max(Vn,Math.min(Kn,e-24))}function Qa(e,n){let t=Ar(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?Vn:r<=80?320:r<200?480:Kn;return Math.min(Math.max(o,Vn),t)}function Ir(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function Za(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=l=>{for(let c of Array.from(l.childNodes)){if(c.nodeType===3){let u=c.textContent??"",g=Math.min(o,u.length);if(g<=0)continue;if(i||(r.setStart(c,0),i=!0),r.setEnd(c,g),o-=g,o<=0)return!0;continue}if(a(c))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function xr(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(Tr(r.textContent??"")!==n)continue;let o=Za(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function qn(e,n){let t=e.defaultView;t?.addEventListener("resize",n);let r=typeof t?.ResizeObserver=="function"?new t.ResizeObserver(n):void 0;for(let o of e.querySelectorAll("[data-composer-seat]"))o.closest('[hidden], [aria-hidden="true"]')===null&&r?.observe(o);return()=>{r?.disconnect(),t?.removeEventListener("resize",n)}}function dn(e){return e.defaultView?.innerWidth??0}function Pr(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function ln(e){return e.defaultView?.innerHeight??0}function Er(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let l=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(l!==void 0&&l.height>0)return{left:l.left,right:l.left,top:l.top,bottom:l.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function Cr(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function De(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function Rr(e,n,t,r){let o=gr(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function es(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(ns(e,n,o,i===n.selected))}),t.style.width=`${Yn(e)}px`,t}function ns(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",Rr(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",Rr(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);c!==void 0&&s.insertText($n(t.slug),c)}),o}function ts(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");return r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0&&n.params.forEach((o,i)=>{t.append(rs(e,n,o.flag,o.detail,i===n.selected))}),t.style.width=`${Yn(e)}px`,t}function Yn(e){return Math.min(320,Ar(dn(e)))}function Lr(e,n,t){if(t===void 0)return;let r=4,o=dn(e),i=Yn(e);n.style.width=`${i}px`;let a=Pr(t,ln(e),n.offsetHeight,r);n.style.left=`${Ir(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${ln(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function rs(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className=o?"dsh-better-skill-panel-param dsh-better-skill-panel-param-selected":"dsh-better-skill-panel-param",i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=t,i.append(a),r!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=r,i.append(s)}return i.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let c=Ke(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);c!==void 0&&s.insertText(zn(t),c)}),i}function Or(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(S=>S.draft),l=a===void 0?void 0:a(S=>S.phase),c=a===void 0?void 0:a(S=>S.occurrences),u=(0,T.useSyncExternalStore)(S=>i===void 0?()=>{}:i.subscribe(S),()=>i===void 0?kr:i.getSnapshot(),()=>i===void 0?kr:i.getSnapshot()),g=s??u.draft,m=l??u.phase,[h,d]=(0,T.useState)(()=>new Set),[p,f]=(0,T.useState)(void 0),[y,v]=(0,T.useState)(void 0),[k,R]=(0,T.useState)(void 0),[A,M]=(0,T.useState)(void 0),[E,w]=(0,T.useState)(void 0),[b,L]=(0,T.useState)(void 0),[I,D]=(0,T.useState)(void 0),[G,z]=(0,T.useState)(void 0),[F,W]=(0,T.useState)(void 0),[re,ue]=(0,T.useState)(void 0);(0,T.useEffect)(()=>{if(o===void 0)return;let S=!0;return e.skillNamesFor(o).then(C=>{S&&d(C)},()=>{S&&d(new Set)}),()=>{S=!1}},[o]);let x=Ne(g,S=>h.has(S)),P=fr(x,g,g.length)&&!_e(m)?x?.name:void 0,O=hr(g,S=>h.has(S)),q=O!==void 0&&!_e(m)&&E!==g,V=pr(g,S=>h.has(S),p?.assists??[]),ae=p?.catalogs?.workflows??[],oe=V!==void 0&&ae.length>0&&!_e(m)&&G!==g&&!q,B=x?.name??y;(0,T.useEffect)(()=>{if(o===void 0||B===void 0){f(void 0);return}let S=!0;return e.loadProfile(o,B).then(C=>{S&&f(C)},()=>{S&&f(void 0)}),()=>{S=!1}},[o,B]),(0,T.useEffect)(()=>{if(r===void 0||P===void 0){R(void 0);return}let S=()=>R(xr(r,P));return S(),qn(r,S)},[r,P,g,o]);let ce=(0,T.useRef)(null),Z=(0,T.useRef)(null),we=()=>{ce.current!==null&&clearTimeout(ce.current),ce.current=null},qe=()=>{Z.current!==null&&clearTimeout(Z.current),Z.current=null};(0,T.useEffect)(()=>{if(r===void 0||o===void 0)return;let S=K=>{let $=K.target;if(!($ instanceof r.defaultView.Element))return;let se=$.closest("[data-composer-text-ref]");if(se===null)return;let X=Tr(se.textContent??"");X!==void 0&&(qe(),we(),ce.current=setTimeout(()=>{ce.current=null,v(X),R(xr(r,X)),M(e.loadUsage(o,X))},Ka))},C=K=>{let $=K.target;$ instanceof r.defaultView.Element&&$.closest("[data-composer-text-ref]")!==null&&(we(),qe(),Z.current=setTimeout(()=>{Z.current=null,v(void 0)},vr))};return r.addEventListener("pointerover",S,!0),r.addEventListener("pointerout",C,!0),()=>{we(),qe(),r.removeEventListener("pointerover",S,!0),r.removeEventListener("pointerout",C,!0)}},[r,o]),(0,T.useEffect)(()=>{if(r===void 0||y===void 0)return;let S=C=>{C.key==="Escape"&&v(void 0)};return r.addEventListener("keydown",S),()=>r.removeEventListener("keydown",S)},[r,y]);let ne=(0,T.useRef)(g);ne.current=g;let Ae=(0,T.useRef)(void 0);Ae.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let Ie=(0,T.useRef)([]);Ie.current=ja({draft:g,draftRev:u.draftRev,phase:m,occurrences:c??u.occurrences});let Dn=(0,T.useRef)(void 0),Mn=(0,T.useRef)(void 0);return(0,T.useEffect)(()=>{if(r===void 0||P===void 0||k===void 0)return;let S=Xa(p?.argumentHint);if(S.length===0)return;let C=os(r,k,S);return r.body.append(C),()=>C.remove()},[r,P,k,p]),(0,T.useEffect)(()=>{if(r===void 0||y===void 0||q)return;let S=is(r,e,{name:y,profile:p,usage:A,box:k,sessionId:o,getActions:()=>Ae.current,getDraft:()=>ne.current,onEnter:qe,onLeave:()=>{we(),qe(),Z.current=setTimeout(()=>{Z.current=null,v(void 0)},vr)}});return r.body.append(S),()=>S.remove()},[r,y,p,A,k,o,q]),(0,T.useEffect)(()=>{if(r===void 0||!q){L(void 0);return}let S=()=>L(Er(r));return S(),qn(r,S)},[r,q,g,o]),(0,T.useEffect)(()=>{if(r===void 0||!q||O===void 0)return;let S=sn(p?.params??[],O.query);if(S.length===0)return;let C=ts(r,{name:O.name,match:O,params:S,selected:De(I,S.length)??0,getActions:()=>Ae.current,getDraft:()=>ne.current,getOccurrences:()=>Ie.current});return Dn.current=C,r.body.append(C),Lr(r,C,b),()=>{Dn.current=void 0,C.remove()}},[r,q,O,p,b,I]),(0,T.useEffect)(()=>{D(void 0)},[O?.query]),(0,T.useEffect)(()=>{if(r===void 0||!q)return;let S=C=>{C.key==="Escape"&&w(ne.current)};return r.addEventListener("keydown",S),()=>r.removeEventListener("keydown",S)},[r,q]),(0,T.useEffect)(()=>{if(r===void 0||!q||O===void 0)return;let S=C=>{let K=yr(C.key,p?.params??[],O.query,C.isComposing);if(K==="pass")return;C.preventDefault(),C.stopPropagation();let $=sn(p?.params??[],O.query);if(K==="move"){let fe=$.length,pe=C.key==="ArrowUp"?"up":"down";D(ve=>Cr(De(ve,fe),fe,pe));return}let se=Ae.current,X=se?.captureInsertion?.();if(se?.insertText===void 0||X===void 0)return;if(K==="insert"){let fe=De(I,$.length),pe=fe===void 0?void 0:$[fe];if(pe===void 0)return;let ve=Ke(ne.current,Ie.current,O,X.draftRev);if(ve===void 0)return;se.insertText(zn(pe.flag),ve);return}let je=br(ne.current,Ie.current,X.draftRev);je!==void 0&&se.insertText("",je)};return r.addEventListener("keydown",S,!0),()=>r.removeEventListener("keydown",S,!0)},[r,q,O,p,I]),(0,T.useEffect)(()=>{if(r===void 0||!q)return;let S=C=>{let K=Dn.current,$=C.target;K!==void 0&&$ instanceof Node&&K.contains($)||w(ne.current)};return r.addEventListener("pointerdown",S,!0),()=>r.removeEventListener("pointerdown",S,!0)},[r,q]),(0,T.useEffect)(()=>{if(r===void 0||!oe){W(void 0);return}let S=()=>W(Er(r));return S(),qn(r,S)},[r,oe,g,o]),(0,T.useEffect)(()=>{ue(void 0)},[V?.query]),(0,T.useEffect)(()=>{if(r===void 0||!oe||V===void 0)return;let S=Ve(ae,V.query);if(S.length===0)return;let C=es(r,{name:V.name,slot:V.slot,match:V,entries:S,selected:De(re,S.length)??0,getActions:()=>Ae.current,getDraft:()=>ne.current,getOccurrences:()=>Ie.current});return Mn.current=C,r.body.append(C),Lr(r,C,F),()=>{Mn.current=void 0,C.remove()}},[r,oe,V,ae,re,F]),(0,T.useEffect)(()=>{if(r===void 0||!oe)return;let S=C=>{if(C.key==="Escape"){z(ne.current);return}if(C.key!=="ArrowUp"&&C.key!=="ArrowDown"&&C.key!=="Enter"&&C.key!=="Tab"||C.key==="Tab"&&C.shiftKey)return;let K=mr(C.key,ae,V?.query??"",C.isComposing);if(K==="pass")return;if(C.preventDefault(),C.stopPropagation(),K==="insert"){let X=Ve(ae,V?.query??""),je=De(re,X.length),fe=je===void 0?void 0:X[je];if(fe===void 0||V===void 0)return;let pe=Ae.current,ve=pe?.captureInsertion?.();if(pe?.insertText===void 0||ve===void 0)return;let Bt=Ke(ne.current,Ie.current,V,ve.draftRev);if(Bt===void 0)return;pe.insertText($n(fe.slug),Bt);return}let $=Ve(ae,V?.query??"").length,se=C.key==="ArrowUp"?"up":"down";ue(X=>Cr(De(X,$),$,se))};return r.addEventListener("keydown",S,!0),()=>r.removeEventListener("keydown",S,!0)},[r,oe,V,ae,re]),(0,T.useEffect)(()=>{if(r===void 0||!oe)return;let S=C=>{let K=Mn.current,$=C.target;K!==void 0&&$ instanceof Node&&K.contains($)||z(ne.current)};return r.addEventListener("pointerdown",S,!0),()=>r.removeEventListener("pointerdown",S,!0)},[r,oe]),null}}function os(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+Sr>dn(e)-Ya;return r.style.left=`${o?n.left:n.right+Sr}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function is(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let u=e.createElement("div");u.className="dsh-better-skill-panel-desc",u.textContent=i,u.title=i,r.append(u)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let u=e.createElement("div");u.className="dsh-better-skill-panel-section",u.append(jn(e,n.translate("skill.metadata")));for(let g of s){let m=e.createElement("div");m.textContent=`${g}: ${a[g]??""}`,u.append(m)}r.append(u)}let l=t.profile?.path;if(l!==void 0&&l!==""){r.append(jn(e,n.translate("skill.path")));let u=e.createElement("div");u.className="dsh-better-skill-panel-path",u.textContent=l,r.append(u)}if(t.usage!==void 0){let u=e.createElement("div");u.className="dsh-better-skill-panel-counts",u.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(u.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(u)}let c=t.profile?.params??[];if(c.length>0&&t.getActions()?.insertText!==void 0){r.append(jn(e,n.translate("skill.params")));for(let u of c)r.append(as(e,n,t,u.flag,u.detail))}{let g=dn(e),m=Qa(i?.length??0,g);if(r.style.width=`${m}px`,t.box!==void 0){let h=Pr(t.box,ln(e),r.offsetHeight,4);r.style.left=`${Ir(h.left,m,g,12)}px`,h.anchor==="above"?(r.style.bottom=`${ln(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${h.top}px`,r.style.bottom="")}}return r}function jn(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function as(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let l=s.captureInsertion();s.insertText(Ja(t.getDraft(),r),l)}),i}var Nr="dsh-better/skill-enhancer.css",ss=`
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
`;function _r(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(Nr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Nr,t.textContent=ss,e.head.append(t),()=>t.remove()}function Dr(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var _=require("react");var ls="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function Mr(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${ls}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function Jn(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function Fr(e,n){let t=Jn(e,n)?.efforts;return t===void 0?[]:[...t]}function Hr(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function ds(e){return e.length>1}function Wr(e){return ds(e)?e:[]}var te=require("react/jsx-runtime");function un(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function us(e,n){let t=un(e);return Wr(t===void 0?[]:Fr(n??[],t))}function Br({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:l,t:c}){let u=us(e,t),g=i.IconCheckOutlineRegular;return(0,te.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:l,children:[(0,te.jsxs)("span",{className:o.label,children:[(0,te.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,te.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,te.jsx)("span",{className:o.detail,children:e.detail}),u.length>0&&(0,te.jsx)("span",{className:o.badges,role:"group","aria-label":c?.("listbox.aria")??"",children:u.map(m=>(0,te.jsx)("button",{type:"button",className:m.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:m.description??m.name,onClick:h=>{h.stopPropagation(),s(m.id)},children:m.name},m.id))}),e.active===!0&&u.length===0&&(0,te.jsx)("span",{className:o.check,children:g===void 0?null:(0,te.jsx)(g,{})})]})}function cn(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function fn(e){let n=cn(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function Ur(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):cn(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var Xn=new WeakSet;async function Gr(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||Xn.has(e))return;Xn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:cs(i)})}finally{Xn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function cs(e){return e instanceof Error?e.message:String(e)}var fs="@deepseek-ai/dsh-client-ui-primitives";function pn(e){if(e===null)return{};let n;try{n=e(fs)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=f=>typeof f=="function"||typeof f=="object"&&f!==null,o=f=>{let y=t[f];return r(y)?y:void 0},i=f=>{let y=t[f];return typeof y=="function"?y:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let l=o("MenuGroup");l!==void 0&&(a.MenuGroup=l);let c=o("IconCheckOutlineRegular");c!==void 0&&(a.IconCheckOutlineRegular=c);let u=o("IconDataOutlineRegular");u!==void 0&&(a.IconDataOutlineRegular=u);let g=o("IconChevronDownOutlineRegular");g!==void 0&&(a.IconChevronDownOutlineRegular=g);let m=o("Tag");m!==void 0&&(a.Tag=m);let h=i("useAnchoredMaxHeight");h!==void 0&&(a.useAnchoredMaxHeight=h);let d=i("observeStickyMenuGroups");d!==void 0&&(a.observeStickyMenuGroups=d);let p=i("rankByName");return p!==void 0&&(a.rankByName=p),a}function ps(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function gs(e,n){return ps(e.group).some(t=>t.includes(n))}function ms(e,n,t,r){return t==="fuzzy-label"?Ur(e,n,r):fn(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function $r(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return fn(e);let i=ms(e,o,t,r),a=new Set(i),s=fn(e).filter(l=>!a.has(l)&&gs(l,o));return[...i,...s]}var j=require("react/jsx-runtime"),Vr="model",zr=320;function hs(e){return e.command!==Vr||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function ys(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var bs={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function Kr(e){let n=pn(e.load);function t(r){let o=r.popup,i=o?.state??bs,a=(0,_.useCallback)(u=>i.subscribe(u),[i]),s=(0,_.useCallback)(()=>i.getSnapshot(),[i]),l=(0,_.useSyncExternalStore)(a,s),c=e.native();return o===void 0||c===void 0?null:!hs(l)||o.settle===void 0?(0,j.jsx)(c,{...r}):(0,j.jsx)(ws,{popup:o,state:l,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function ws({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let l=(0,_.useRef)(null),c=(0,_.useRef)(null),u=(0,_.useRef)(null),g=(0,_.useMemo)(()=>Mr(o),[o]),m=n.searchMode,h=(0,_.useMemo)(()=>$r(n.options,n.search,m,r.rankByName),[n.options,n.search,m,r.rankByName]),d=(0,_.useMemo)(()=>cn(h),[h]),[p,f]=(0,_.useState)({}),[y,v]=(0,_.useState)(()=>qr(h));(0,_.useEffect)(()=>{v(qr(h))},[n.search,n.options]);let k=jr(h,y),R=vs(r,l,n);(0,_.useEffect)(()=>{let x=u.current;if(!(x===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(x)},[r.observeStickyMenuGroups,n.open,n.status,d]),(0,_.useEffect)(()=>{l.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[k,h]),(0,_.useEffect)(()=>{if(!n.open)return;let x=P=>{let O=l.current;O!==null&&P.target instanceof Node&&O.contains(P.target)||e.dismiss()};return o?.addEventListener("pointerdown",x,!0),()=>{o?.removeEventListener("pointerdown",x,!0)}},[o,e,n.open]),(0,_.useEffect)(()=>{n.open&&(ys(o?.defaultView?.navigator)||c.current?.focus())},[o,n.open]);let A=(0,_.useCallback)((x,P)=>{if(P===void 0||s===void 0){e.settle?.(e.binding,x);return}let O=un(x);if(O===void 0){e.settle?.(e.binding,x);return}Gr(e,()=>s({...O,reasoningEffort:P}))},[e,s]),M=(0,_.useCallback)(x=>{let P=un(x);if(P===void 0)return;let O=Jn(i??[],P);return Hr(O?.efforts??[],{remembered:p[x.id],isCurrent:a?.provider===P.provider&&a?.model===P.model,currentEffort:a?.reasoningEffort,defaultEffort:O?.defaultEffort})},[i,a,p]),E=(0,_.useCallback)(x=>{A(x,M(x))},[M,A]),w=(0,_.useCallback)((x,P)=>{f(O=>({...O,[x.id]:P})),A(x,P)},[A]),b=(0,_.useCallback)(()=>{let x=h[k];x!==void 0&&E(x)},[k,E,h]),L=(0,_.useCallback)(x=>{h.length!==0&&v(P=>(jr(h,P)+x+h.length)%h.length)},[h]),I=x=>{switch(x.key){case"ArrowDown":x.preventDefault(),L(1);return;case"ArrowUp":x.preventDefault(),L(-1);return;case"Enter":x.preventDefault(),b();return;case"Tab":if(!x.shiftKey&&h.length===0)return;x.preventDefault(),x.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":x.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(g===void 0)return null;let D=n.searchLabels?.placeholder??t?.("search.placeholder")??"",G=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,z=(x,P)=>(0,j.jsx)(Br,{option:x,active:P===k,catalog:i,pointed:P===k?M(x):void 0,classes:g,primitives:r,onChoose:()=>{E(x)},onPickEffort:O=>{w(x,O)},onHover:()=>{v(P)},t},x.id),F=0,W=d.map(({group:x,rows:P})=>{let O=P.map(q=>z(q,F++));return x===void 0?(0,j.jsx)(_.Fragment,{children:O},"ungrouped"):r.MenuGroup===void 0?(0,j.jsx)(_.Fragment,{children:O},`group:${x.name}`):(0,j.jsx)(r.MenuGroup,{label:x.label,children:O},`group:${x.name}`)}),re=(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)("input",{ref:c,className:g.search,type:"text",placeholder:D,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:x=>{e.setSearch(x.currentTarget.value)}}),n.submitting&&(0,j.jsx)("div",{className:g.status,children:t?.("status.applying")??""}),!n.submitting&&h.length===0&&(0,j.jsx)("div",{className:g.status,children:G}),h.length>0&&(0,j.jsx)("div",{ref:u,role:"listbox","aria-label":t?.("listbox.aria")??"",className:g.viewport,children:W})]}),ue={className:g.card,style:{maxHeight:R},"aria-label":t?.("overlay.aria")??Vr,onKeyDown:I};return r.MenuSurface===void 0?(0,j.jsx)("div",{ref:l,...ue,children:re}):(0,j.jsx)(r.MenuSurface,{ref:l,...ue,children:re})}function qr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function jr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function vs(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?zr:r(n,zr,t)}var ee=require("react");var Ss=/\s/u;function Ye(e){return Ss.test(e)?`@"${e}"`:`@${e}`}var Qn="application/x-dsh-composer+json";var ks=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function Yr(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function Jr(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,l=s.path;typeof l!="string"||l===""||i.push({path:l,name:typeof s.name=="string"&&s.name!==""?s.name:et(l),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function Zn(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function Xr(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=xs(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function xs(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&Es(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function Es(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function Qr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return ks[n[1]?.toLowerCase()??""]}function et(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function Zr(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var Me=require("react/jsx-runtime"),Cs="data-dsh-better-attach-item",Rs="data-dsh-better-attach-selected",Ls=4500,Ts=new Set(["a","c","x","insert"]),As=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function no(e){function n(t){let r=e.native();return r===void 0?null:(0,Me.jsx)(Is,{native:r,props:t,deps:e})}return n}function Is({native:e,props:n,deps:t}){let r=(0,ee.useRef)(null),[o,i]=(0,ee.useState)(!1),[a,s]=(0,ee.useState)(null),l=(n.attachments??[]).length>0,c=(0,ee.useRef)(n);c.current=n;let u=(0,ee.useRef)(o);u.current=o;let g=(h,d)=>n.t?.(h,d)??t.translate()?.(h,d)??"",m=(0,ee.useRef)(g);return m.current=g,(0,ee.useEffect)(()=>{let h=r.current;if(h===null)return;let d=h.querySelector('[role="group"]');if(d!==null)for(let p of Array.from(d.children)){if(!(p instanceof HTMLElement))continue;p.toggleAttribute(Cs,!0);let f=_s(p);f!==null&&f.toggleAttribute(Rs,o)}},[o,n.attachments]),(0,ee.useEffect)(()=>{if(a===null)return;let h=globalThis.setTimeout(()=>{s(null)},Ls);return()=>{globalThis.clearTimeout(h)}},[a]),(0,ee.useEffect)(()=>{let h=r.current;if(h===null)return;let d=h.closest("[data-composer-card]");if(!(d instanceof HTMLElement))return;let p=d.ownerDocument,f=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,y=()=>{u.current&&i(!1)},v=()=>{let b=d.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},k=b=>b instanceof Node&&d.contains(b),R=b=>{let L=b.key.toLowerCase();if(As.has(L))return;let I=b.metaKey||b.ctrlKey;if(I&&!b.altKey&&L==="a"){k(b.target)&&f(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(I&&!b.altKey&&L==="c"&&u.current&&k(b.target)&&!v()){b.preventDefault(),Os(c.current,t,s,m.current);return}I&&!b.altKey&&Ts.has(L)||y()},A=()=>{y()},M=b=>{let I=c.current.attachments??[],D=b.clipboardData;if(!u.current||I.length===0||D===null)return;let G=[],z=[];for(let F of I){let W=t.pathOf(F.file);if(W===""){z.push(F.file.name);continue}G.push({path:W,name:F.file.name,type:F.file.type,kind:F.kind})}if(G.length>0){let F=D.getData("text/plain");D.setData(Qn,Yr({text:F,attachments:G})),D.setData("text/plain",Zn(F,G.map(W=>W.path)))}z.length>0&&s(m.current("attach.copySkipped",{count:String(z.length)}))},E=b=>{let L=b.clipboardData;if(L===null||f(b.target)===null||Array.from(L.types).includes("Files"))return;let I=()=>c.current,D=Jr(L.getData(Qn)),G=D===void 0?Xr(L.getData("text/plain")):void 0;if(D===void 0&&G===void 0)return;let z=Ps(c.current.phase?.(),m.current);if(z!==void 0){b.preventDefault(),b.stopPropagation(),s(z);return}if(b.preventDefault(),b.stopPropagation(),y(),D!==void 0){eo(D,I,t,s,m.current);return}G!==void 0&&eo({text:G.text,attachments:G.paths.map(F=>{let W=Qr(F)??"";return{path:F,name:et(F),type:W,kind:W===""?"file":"image"}})},I,t,s,m.current)};p.addEventListener("keydown",R,!0),d.addEventListener("paste",E,!0);let w=b=>{let L=b.relatedTarget;L instanceof Node&&d.contains(L)||y()};return d.addEventListener("focusout",w),p.addEventListener("copy",M),p.addEventListener("pointerdown",A,!0),()=>{p.removeEventListener("keydown",R,!0),p.removeEventListener("copy",M),d.removeEventListener("paste",E,!0),d.removeEventListener("focusout",w),p.removeEventListener("pointerdown",A,!0)}},[t]),(0,Me.jsxs)("div",{ref:r,className:l?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,Me.jsx)(e,{...n}),a!==null&&(0,Me.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function Ps(e,n){return _e(e)?n("attach.pasteBusy"):void 0}function Os(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let l=n.pathOf(s.file);l===""?a+=1:i.push(l)}i.length>0&&globalThis.navigator?.clipboard?.writeText(Zn("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function eo(e,n,t,r,o){let i=n();if(nt(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){nt(i,e.attachments.map(u=>u.path).join(`
`));return}let l=(i.attachments??[]).map(u=>t.pathOf(u.file)).filter(u=>u!==""),{accepted:c}=Zr(e.attachments,l);c.length!==0&&(async()=>{let u=[],g=[],m=0;for(let d of c){let p=await Ns(a,s,d);p.kind==="file"?u.push(p.file):p.kind==="mention"?g.push(p.mention):m+=1}let h=n();g.length>0&&nt(h,g.join(" ")),u.length>0&&h.onAddFiles?.(u),m>0&&r(o("attach.pasteMissing",{count:String(m)})),g.length>0&&r(o("attach.pasteReferenced",{count:String(g.length)}))})()}function nt(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function Ns(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Ye(t.path)}:{kind:"missing"}}function _s(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var Ds="better.focusComposer",Ms=Object.freeze(["focus input","focus composer","message input"]),Je="command.focusComposer",Fs=Object.freeze(["page","editable","terminal"]),Hs=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Ws="[data-composer-input], [role='textbox'][aria-multiline='true']";function ro(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Ws)!=null}function tt(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var to=e=>typeof e=="string"&&e!==""?e:void 0;function Xe(e){let t=tt(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return to(t.key);let r=tt(e,"sessions");return to(r?.list?.getSnapshot?.()?.current)}function oo(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=tt(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Bs(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Us(e,n){return{id:Ds,label:n,aliases:Ms,defaults:Hs,regions:Fs,modals:[],resolve:Bs(e)}}function io(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Us(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var ao=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Je]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","continue.menuAria":"\u8BBE\u5B9A\u5B9A\u65F6\u7EE7\u7EED","continue.schedule":"\u5B9A\u65F6\u7EE7\u7EED","continue.hours":"\u5C0F\u65F6","continue.minutes":"\u5206\u949F","continue.set":"\u8BBE\u5B9A","continue.scheduling":"\u8BBE\u5B9A\u4E2D\u2026","continue.retryAfter":"\u6309\u5EFA\u8BAE\u65F6\u95F4","continue.scheduled":"\u5DF2\u8BBE\u5B9A","continue.scheduleFailed":"\u5B9A\u65F6\u7EE7\u7EED\u8BBE\u5B9A\u5931\u8D25","continue.invalidDelay":"\u8BF7\u586B\u5199\u6709\u6548\u7684\u5C0F\u65F6\u6216\u5206\u949F","continue.taskTitle":"\u7EE7\u7EED\u672C\u4F1A\u8BDD","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002","input.nav":"\u8F93\u5165","input.heading":"\u8F93\u5165","input.triggerSwitch":"\u8F93\u5165\u89E6\u53D1\u65F6\u5207\u82F1\u6587","input.triggerSwitchHint":"\u6253\u51FA / \u6216 @ \u8BA9\u83DC\u5355\u5F00\u51FA\u65F6\u628A\u8F93\u5165\u6CD5\u5207\u5230\u82F1\u6587\uFF0C\u9009\u4E2D\u83DC\u5355\u9879\u3001\u6309 Esc\u3001\u79BB\u5F00\u8F93\u5165\u6846\u3001\u5207\u6362\u7A97\u53E3\u6216\u53D1\u5B8C\u6D88\u606F\u65F6\u5207\u56DE\u3002\u9700\u8981 macOS\uFF0C\u4E14\u8F93\u5165\u6CD5\u7528 Shift \u5207\u6362\u4E2D\u82F1\u6587\uFF08\u8C46\u5305\u3001\u641C\u72D7\u3001\u7CFB\u7EDF\u62FC\u97F3\u9ED8\u8BA4\u90FD\u662F\uFF09\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Je]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","continue.menuAria":"Schedule a later resume","continue.schedule":"Schedule a resume","continue.hours":"Hours","continue.minutes":"Minutes","continue.set":"Set","continue.scheduling":"Scheduling\u2026","continue.retryAfter":"Use suggested time","continue.scheduled":"Scheduled","continue.scheduleFailed":"Could not schedule the resume","continue.invalidDelay":"Enter a valid hour or minute","continue.taskTitle":"Resume this conversation","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen.","input.nav":"Input","input.heading":"Input","input.triggerSwitch":"Switch to English when a trigger opens","input.triggerSwitchHint":"When typing / or @ opens the trigger menu the input method moves to English, and returns when you pick a menu item, press Escape, leave the input box, switch windows, or finish sending a message. Needs macOS and an input method that toggles Chinese/English with Shift (Doubao, Sogou and Apple Pinyin all do by default)."}});var so="dsh-better-effort",Gs=`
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
`;function lo(e){if(e===void 0)return()=>{};if(e.getElementById(so)!==null)return()=>{};let n=e.createElement("style");return n.id=so,n.textContent=Gs,e.head.append(n),()=>{n.remove()}}var fo="dsh-better.layout-widths",Fe=Object.freeze({sidebar:null,rightbar:null});function po(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function gn(e){if(e===void 0)return Fe;let n;try{n=e.getItem(fo)}catch{return Fe}if(n===null||n==="")return Fe;let t;try{t=JSON.parse(n)}catch{return Fe}if(typeof t!="object"||t===null||Array.isArray(t))return Fe;let r=t;return{sidebar:uo(r.sidebar),rightbar:uo(r.rightbar)}}function go(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(fo,JSON.stringify(t))}catch{}}function uo(e){return po(e)?Math.round(e):null}function mo(e){if(typeof e!="string")return Fe;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:co(n[0]),rightbar:co(n[2])}}function co(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return po(t)?Math.round(t):null}function ho(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function yo(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function bo(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var $s="[data-shell-bottom]",zs="[data-side]",qs="data-better-floatbar",js="[data-sidebar-right-panel]",Vs='[class*="_sidebarCol"]',Ks='[class*="_rightbarCol"]',Ys=600;function Js(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function vo(e,n){let t=Js(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of bo(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function wo(e){return e.querySelector($s)?.parentElement??null}function Xs(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=mo(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??rt(e.querySelector(Vs)),rightbar:Qs(e)??(r?null:o.rightbar??rt(e.querySelector(Ks)))}}function Qs(e){return e.hasAttribute(qs)?rt(e.querySelector(js)):null}function rt(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function So(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,l=()=>n.defaultView,c=()=>(r!==null&&r.isConnected||(r=wo(n)),r),u=()=>{let f=c();return f===null?null:Xs(f,l())},g=f=>{let y=f?.getAttribute("data-side");return y==="sidebar"||y==="rightbar"?y:null},m=f=>{let y=u();if(y===null)return;let v=ho(f.before,y,f.side);v.sidebar===void 0&&v.rightbar===void 0||go(t,yo(gn(t),v))},h=f=>{if(s!==null)return;let y=f.target,v=typeof y?.closest=="function"?y.closest(zs):null;if(v===null)return;let k=u();k!==null&&(s={side:g(v),before:k})},d=()=>{let f=s;if(s=null,f===null)return;let y=l()?.requestAnimationFrame;if(y===void 0){m(f);return}y.call(l(),()=>m(f))},p=()=>{if(o=null,a)return;let f=wo(n);if(f!==null){r=f;return}if(i>=Ys)return;i+=1;let y=l()?.requestAnimationFrame;y!==void 0&&(o=y.call(l(),p))};return{attach(){a=!1,i=0;let f=l();return f?.addEventListener("pointerdown",h,!0),f?.addEventListener("pointerup",d,!0),f?.addEventListener("pointercancel",d,!0),p(),()=>{a=!0,s=null,r=null,f?.removeEventListener("pointerdown",h,!0),f?.removeEventListener("pointerup",d,!0),f?.removeEventListener("pointercancel",d,!0),o!==null&&f?.cancelAnimationFrame(o),o=null}}}}var ko="dsh-better.panel-grow",He=Object.freeze({expandWindow:!0}),Zs=2;function mn(e){if(e===void 0)return He;let n;try{n=e.getItem(ko)}catch{return He}if(n===null||n==="")return He;let t;try{t=JSON.parse(n)}catch{return He}if(typeof t!="object"||t===null||Array.isArray(t))return He;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:He}function xo(e,n){if(e!==void 0)try{e.setItem(ko,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function Eo(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=el(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function Co(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>Zs?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function el(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var hn=require("react"),Y=require("react/jsx-runtime");function nl(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function Lo(e){let n=nl(e.translate),[t,r]=(0,hn.useState)(()=>e.float().float),[o,i]=(0,hn.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,hn.useState)(()=>e.grow().expandWindow);return(0,Y.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,Y.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,Y.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,Y.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,Y.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:l=>{let c=l.target.checked;r(c),e.saveFloat({float:c})}})]}),(0,Y.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,Y.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,Y.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,Y.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:l=>{let c=l.target.checked;i(c),e.saveDismiss({dismissOnOutsideClick:c})}})]}),(0,Y.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,Y.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,Y.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,Y.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:l=>{let c=l.target.checked;s(c),e.saveGrow({expandWindow:c})}})]}),(0,Y.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var tl=`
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
`,Ro="dsh-better/layout.css";function To(e){let n=`style[data-plugin-css=${JSON.stringify(Ro)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Ro,t.textContent=tl,e.head.append(t),()=>{t.remove()}}var Io=require("react"),ge=require("react/jsx-runtime");function rl(e){return{heading:e("input.heading"),triggerSwitch:e("input.triggerSwitch"),triggerSwitchHint:e("input.triggerSwitchHint")}}function Po(e){let n=rl(e.translate),[t,r]=(0,Io.useState)(()=>e.enabled);return(0,ge.jsxs)("section",{className:"dsh-better-input-page","data-testid":"input-section",children:[(0,ge.jsx)("h2",{className:"dsh-better-input-heading",children:n.heading}),(0,ge.jsxs)("label",{className:"dsh-better-input-row",children:[(0,ge.jsx)("span",{className:"dsh-better-input-title",children:n.triggerSwitch}),(0,ge.jsx)("input",{type:"checkbox",className:"dsh-better-input-switch","data-testid":"ime-switch",checked:t,onChange:o=>{let i=o.target.checked;r(i),e.saveEnabled(i)}})]}),(0,ge.jsx)("p",{className:"dsh-better-input-hint","data-testid":"ime-switch-hint",children:n.triggerSwitchHint})]})}var ol=`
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
`,Ao="dsh-better/input.css";function Oo(e){let n=`style[data-plugin-css=${JSON.stringify(Ao)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Ao,t.textContent=ol,e.head.append(t),()=>{t.remove()}}var il="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",al="[data-sidebar-right-panel]",sl="[data-rightbar-col]",ke="data-better-panel-grow",No="dsh-better-panel-grow",ll=`
[${ke}] { transition: none !important; }
[${ke}] [data-side] { transition: none !important; }
[${ke}] [data-dockkit-host="dock"],
[${ke}] [data-dockkit-empty],
[${ke}] [data-dockkit-divider] { transition: none !important; }
`.trim(),ot=Symbol.for("dsh-better.panel-grow");function Fo(e){let{layout:n,window:t,document:r}=e;if(_o(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,l,c=!1,u=(h,d)=>{o.call(n,h,d),a=d;try{let p=r.documentElement.dataset.fullscreen==="true",f=dl(r),y=Eo({enabled:mn(e.storage).expandWindow,desktop:e.desktop,track:h,fullscreen:p||d,panelWidth:f,geometry:Do(t),growth:s});Mo(t,y.action),s=y.growth,y.reason==="grown"&&l===void 0?l=ul(r):y.reason==="disabled"&&(l?.(),l=void 0)}catch{}},g=()=>{i.call(n);try{let h=r.documentElement.dataset.fullscreen==="true",d=Co({desktop:e.desktop,fullscreen:h||a,geometry:Do(t),growth:s});Mo(t,d.action),s=d.growth}catch{}};return n.openRightbar=u,n.closeRightbar=g,Object.defineProperty(n,ot,{value:{open:u,close:g},enumerable:!1,configurable:!0}),()=>{c||(c=!0,s=null,l?.(),l=void 0,n.openRightbar===u&&(n.openRightbar=o),n.closeRightbar===g&&(n.closeRightbar=i),_o(n)?.open===u&&Reflect.deleteProperty(n,ot))}}function _o(e){let n=e[ot];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function dl(e){let t=(e.querySelector(il)??e.querySelector(al))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function Do(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function Mo(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function ul(e){let n=e.querySelector(sl)?.parentElement;if(!(!n||n.setAttribute===void 0))return cl(e),n.setAttribute(ke,""),()=>n.removeAttribute?.(ke)}function cl(e){if(e.getElementById?.(No)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=No,n.textContent=ll,e.head.appendChild(n))}var Wo="dsh.float-dismiss",We=Object.freeze({dismissOnOutsideClick:!0});function bn(e){if(e===void 0)return We;let n;try{n=e.getItem(Wo)}catch{return We}if(n===null||n==="")return We;let t;try{t=JSON.parse(n)}catch{return We}if(typeof t!="object"||t===null||Array.isArray(t))return We;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:We}function Bo(e,n){if(e!==void 0)try{e.setItem(Wo,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function Uo(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!it(e,fl)}function it(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var Ho=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function yn(e){let n=e;return n===null||typeof n!="object"||n.hidden===!0||typeof n.getAttribute=="function"&&n.getAttribute("aria-hidden")==="true"||n.closest?.('[hidden], [aria-hidden="true"]')!=null?!1:typeof n.checkVisibility=="function"?n.checkVisibility({visibilityProperty:!0}):typeof n.getClientRects=="function"?n.getClientRects().length>0:!0}function Go(e,n){if(typeof e.querySelectorAll=="function")return Array.from(e.querySelectorAll(Ho)).some(r=>r!==n&&yn(r));let t=e.querySelector(Ho);return t!==null&&t!==n&&yn(t)}var fl=["[data-dsh-float-surface]","[data-better-floatbar] [data-sidebar-right-panel][data-sidebar-right-open]","[data-side]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var $o="dsh-better.sidebar-float",Be=Object.freeze({float:!0});function xe(e){if(e===void 0)return Be;let n;try{n=e.getItem($o)}catch{return Be}if(n===null||n==="")return Be;let t;try{t=JSON.parse(n)}catch{return Be}if(typeof t!="object"||t===null||Array.isArray(t))return Be;let r=t.float;return typeof r=="boolean"?{float:r}:Be}function zo(e,n){if(e!==void 0)try{e.setItem($o,JSON.stringify({float:n.float}))}catch{}}var at="[data-rightbar-col]",qo="[data-sidebar-right-panel][data-sidebar-right-open]",me="data-better-floatbar",jo="dsh-better-sidebar-float",Vo="[data-sidebar-right-toggle]",lt="data-dsh-float-surface",Ko="[data-sidebar-right-panel]["+lt+"]",pl=`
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
`.trim(),st=Symbol.for("dsh-better.sidebar-float");function Xo(e){let{layout:n,document:t,storage:r}=e;if(Jo(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=t.defaultView??t,l=d=>{if(!xe(r).float||!bn(r).dismissOnOutsideClick)return;let p=wn(t);p!==null&&(it(d.target,"[data-sidebar-right-expand]")||Uo(d.target)&&Yo(t,p)?.click?.())};s.addEventListener?.("pointerdown",l,!0);let c=d=>{if(d.key!=="Escape"||d.defaultPrevented===!0||d.isComposing===!0||!xe(r).float)return;let p=wn(t);if(p===null||Go(t,p))return;let f=Yo(t,p);typeof f?.click=="function"&&(d.preventDefault?.(),d.stopPropagation?.(),f.click())};s.addEventListener?.("keydown",c,!0);let u=(d,p)=>{let f=xe(r).float;o.call(n,f?!1:d,p),f?gl(t,wn(t)??void 0):vn(t)},g=()=>{i.call(n),vn(t)};n.openRightbar=u,n.closeRightbar=g,Object.defineProperty(n,st,{value:{open:u,close:g},enumerable:!1,configurable:!0});let h=wn(t);return h!==null&&xe(r).float&&u(!1,h.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,vn(t),s.removeEventListener?.("pointerdown",l,!0),s.removeEventListener?.("keydown",c,!0),n.openRightbar===u&&(n.openRightbar=o),n.closeRightbar===g&&(n.closeRightbar=i),Jo(n)?.open===u&&Reflect.deleteProperty(n,st))}}function wn(e){return(typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(qo)):[e.querySelector(qo)].filter(t=>t!==null)).find(yn)??null}function Yo(e,n){return typeof n.querySelector=="function"?n.querySelector(Vo):e.querySelector(Vo)}function Jo(e){let n=e[st];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function gl(e,n){let r=(n?.closest?.(at)??e.querySelector(at))?.parentElement;r!=null&&(vn(e),ml(e),r.setAttribute?.(me,""),n?.setAttribute?.(lt,""))}function vn(e){let n=typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(`[${me}]`)):[e.querySelector(`[${me}]`)].filter(r=>r!==null);if(n.length>0)for(let r of n)r.removeAttribute?.(me);else e.querySelector(at)?.parentElement?.removeAttribute?.(me);let t=typeof e.querySelectorAll=="function"?Array.from(e.querySelectorAll(Ko)):[e.querySelector(Ko)].filter(r=>r!==null);for(let r of t)r.removeAttribute?.(lt)}function ml(e){if(e.getElementById?.(jo)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=jo,n.textContent=pl,e.head.appendChild(n))}var Qo="[data-better-floatbar]",hl="[data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen'])",yl="[data-conversation-content] [data-composer-seat]";function Zo(e,n){if(e.closest('[hidden], [aria-hidden="true"]')!==null||e.getClientRects().length===0)return!1;let t=n.getComputedStyle(e);return t.display!=="none"&&t.visibility!=="hidden"&&t.visibility!=="collapse"}function ei(e){let n=e.defaultView;if(n===null||typeof n.ResizeObserver!="function")return()=>{};let t,r,o,i,a=!1,s=!1,l,c=new Set,u=()=>{t!==void 0&&(t.seat.style.getPropertyValue("padding-right")===t.last&&(t.value===""?t.seat.style.removeProperty("padding-right"):t.seat.style.setProperty("padding-right",t.value,t.priority)),t=void 0)},g=(w,b)=>{w===o&&b===i||(A.disconnect(),o=w,i=b,w!==void 0&&A.observe(w),b!==void 0&&A.observe(b))},m=()=>{if(r=void 0,a||s)return;let w,b;for(let G of e.querySelectorAll(Qo)){let z=Array.from(G.querySelectorAll(hl)).find(W=>Zo(W,n)),F=Array.from(G.querySelectorAll(yl)).find(W=>W.closest("[data-conversation-content]")?.parentElement?.closest("[data-conversation-content]")==null&&Zo(W,n));if(z!==void 0&&F!==void 0){w=F,b=z;break}}if(g(w,b),w===void 0||b===void 0){u();return}let L=w.getBoundingClientRect(),I=b.getBoundingClientRect();if(I.left>=L.right||I.right<=L.left||I.bottom<=L.top||I.top>=L.bottom){u();return}let D=`${Math.ceil(L.right-I.left+8)}px`;t?.seat!==w&&(u(),t={seat:w,value:w.style.getPropertyValue("padding-right"),priority:w.style.getPropertyPriority("padding-right"),last:D}),t.last=D,w.style.getPropertyValue("padding-right")!==D&&w.style.setProperty("padding-right",D)},h=()=>{!a&&r===void 0&&(r=n.requestAnimationFrame(m))},d=w=>{l!==void 0&&n.clearTimeout(l),l=n.setTimeout(()=>{l=void 0,c.size===0&&(s=!1,h())},w)},p=w=>{let b=w.target;b instanceof n.Node&&(o!==void 0&&b.contains(o)||i!==void 0&&b.contains(i))&&h()},f=w=>{let b=w.target;!s&&b?.closest?.("[data-sidebar-right-panel], [data-side]")||!s&&t===void 0&&!b?.closest?.("[data-composer-seat]")||(l!==void 0&&n.clearTimeout(l),l=void 0,s=!0,c.add(w.pointerId))},y=w=>{!c.delete(w.pointerId)||c.size!==0||d(750)},v=w=>{c.delete(w.pointerId)&&c.size===0&&d(0)},k=w=>{s&&c.size===0&&w.detail!==0&&d(0)},R=()=>{s&&(c.clear(),d(0))},A=new n.ResizeObserver(h),M=`${Qo}, [data-sidebar-right-panel], [data-conversation-content], [data-composer-seat]`,E=new n.MutationObserver(w=>{w.some(L=>L.type==="attributes"||[...L.addedNodes,...L.removedNodes].some(I=>{if(I.nodeType!==1)return!1;let D=I;return D.matches(M)||D.querySelector(M)!==null}))&&h()});return E.observe(e.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-better-floatbar","data-sidebar-right-panel","data-sidebar-right-open","hidden","aria-hidden"]}),n.addEventListener("resize",h),e.addEventListener("scroll",p,!0),n.addEventListener("pointerdown",f,!0),n.addEventListener("pointerup",y,!0),n.addEventListener("pointercancel",v,!0),n.addEventListener("click",k,!0),n.addEventListener("blur",R),h(),()=>{a||(a=!0,r!==void 0&&n.cancelAnimationFrame(r),l!==void 0&&n.clearTimeout(l),E.disconnect(),A.disconnect(),n.removeEventListener("resize",h),e.removeEventListener("scroll",p,!0),n.removeEventListener("pointerdown",f,!0),n.removeEventListener("pointerup",y,!0),n.removeEventListener("pointercancel",v,!0),n.removeEventListener("click",k,!0),n.removeEventListener("blur",R),u())}}var ni="sessionCompaction";var ti="dsh-better-compaction",dt="dshBetter_compactionStat",bl=`
.${dt} {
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

`;function ri(e){if(e===void 0)return()=>{};if(e.getElementById(ti)!==null)return()=>{};let n=e.createElement("style");return n.id=ti,n.textContent=bl,e.head.append(n),()=>{n.remove()}}var ii=require("react/jsx-runtime");function wl(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function vl(){}function oi({useProjection:e,t:n}){let r=wl((e??vl)(ni),n);return r===null?null:(0,ii.jsx)("span",{className:dt,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var ut="conversation.composer.dock",ai="better-compaction";var Q=require("react");var Sn="continue",ft="conversation.chat.turnTail",si="better-continue";var Sl=new Set(["aborted","interrupted"]),li=new Set(["RATE_LIMIT","QUOTA","ACCOUNT_QUOTA"]);function kl(e){let n=e?.reason,t=n?.kind;if(t!==void 0&&Sl.has(t))return!0;let r=n?.error?.code;return t==="error"&&typeof r=="string"&&li.has(r)}function di(e){return kl(e.end)&&e.latest}function kn(e){let n=e?.reason?.error?.providerRetryAfterMs;return typeof n!="number"||!Number.isFinite(n)?null:ct(n)}var xl=10080*60*1e3;function ct(e){return Math.max(1,Math.ceil(e/6e4))*60}var El=/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/u,Cl=/before\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*UTC([+-]\d{1,2})(?::?(\d{2}))?/iu;function Rl(e,n){let[,t,r,o,i,a]=n;if(t===void 0||r===void 0||i===void 0)return null;let s=Number(t),l=Number(r),c=Number(o??"0"),g=(i.startsWith("-")?-1:1)*(Math.abs(Number(i))*60+Number(a??"0"));if(s>23||l>59||c>59||Math.abs(g)>840)return null;let m=new Date(e+g*6e4),h=m.getUTCFullYear(),d=m.getUTCMonth(),p=m.getUTCDate(),f=Date.UTC(h,d,p,s,l,c)-g*6e4;return f>e?f:f+1440*60*1e3}function Ll(e,n){if(typeof e!="string")return null;let t=Cl.exec(e);if(t!==null)return Rl(n,t);let r=El.exec(e);if(r===null)return null;let[,o,i,a,s,l,c]=r;if(o===void 0||i===void 0||a===void 0||s===void 0||l===void 0)return null;let u=[o,i,a,s,l,c??"0"].map(Number),[g,m,h,d,p,f]=u;if(g===void 0||m===void 0||h===void 0||d===void 0||p===void 0||f===void 0)return null;let y=new Date(g,m-1,h,d,p,f);return y.getFullYear()===g&&y.getMonth()===m-1&&y.getDate()===h&&y.getHours()===d&&y.getMinutes()===p&&y.getSeconds()===f?y.getTime():null}function Tl(e){if(e!==void 0)for(let n=e.length-1;n>=0;n-=1){let t=e[n]?.attempts;if(!(t===void 0||t.length===0))return t[t.length-1]}}function pt(e,n){let t=e?.code;if(typeof t!="string"||!li.has(t))return null;let r=e?.providerRetryAfterMs;if(typeof r=="number"&&Number.isFinite(r))return ct(r);let o=Ll(e?.message,n);if(o===null)return null;let i=o-n;return i<=0||i>xl?null:ct(i)}function ui(e,n){return pt(Tl(e)?.failure,n)}function fi(e,n){if(!Number.isFinite(e)||!Number.isFinite(n)||e<0||n<0)return null;let t=e*3600+n*60;return t>0?t:null}function Al(e,n,t){return{title:t,prompt:Sn,timing:{kind:"after",after_seconds:n},target:{kind:"session",sessionId:e}}}function Il(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}function ci(e){return e instanceof Error&&e.message.trim()?e.message:typeof e=="string"&&e.trim()?e:"\u5BBF\u4E3B\u672A\u7ED9\u51FA\u539F\u56E0"}async function pi(e,n,t,r){let o=Al(n,t,r),i;try{i=await e.create(o)}catch(a){throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${ci(a)}`)}if(Il(i))throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${ci(i.error)}`)}var gi="dsh-better-continue",Ce="dshBetter_continue",gt="dshBetter_continueStandalone",mt="dshBetter_continueRow",Ee="dshBetter_continueMenu",ht="dshBetter_continueError",xn="dshBetter_continueSchedule",yt="dshBetter_continueScheduleFields",En="dshBetter_continueScheduleField",Qe="dshBetter_continueScheduleInput",bt="dshBetter_continueScheduleActions",Re="dshBetter_continueScheduleAction",wt="dshBetter_continueScheduleError",vt="dshBetter_continueScheduleStatus",Pl=`
.${mt} {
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
.${gt} {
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
.${ht} {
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

.${yt} {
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

.${bt} {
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

.${wt} {
  color: var(--dsw-alias-state-business-primary);
}

.${vt} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function mi(e){if(e===void 0)return()=>{};if(e.getElementById(gi)!==null)return()=>{};let n=e.createElement("style");return n.id=gi,n.textContent=Pl,e.head.append(n),()=>{n.remove()}}var H=require("react/jsx-runtime"),Ol="model-retry",hi=[];function Nl(e){return e instanceof Error?e.message:String(e)}function _l(e,n){return e.length>0&&e[e.length-1]===n}function St(){}function yi(e){return e.trim()===""?Number.NaN:Number(e)}function Dl({t:e,hours:n=1,minutes:t=0,retryAfterSeconds:r=null,busy:o=!1,error:i=null,onHoursChange:a=()=>{},onMinutesChange:s=()=>{},onSubmit:l=()=>{},onRetryAfter:c=()=>{}}){let u=typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;return(0,H.jsxs)("div",{className:xn,"data-testid":"better-continue-schedule",role:"group","aria-label":e("continue.schedule"),children:[(0,H.jsxs)("div",{className:yt,children:[(0,H.jsxs)("label",{className:En,children:[(0,H.jsx)("span",{children:e("continue.hours")}),(0,H.jsx)("input",{className:Qe,"data-testid":"better-continue-hours",type:"number",min:"0",step:"1",value:n,"aria-label":e("continue.hours"),onChange:g=>a(yi(g.currentTarget.value))})]}),(0,H.jsxs)("label",{className:En,children:[(0,H.jsx)("span",{children:e("continue.minutes")}),(0,H.jsx)("input",{className:Qe,"data-testid":"better-continue-minutes",type:"number",min:"0",step:"1",value:t,"aria-label":e("continue.minutes"),onChange:g=>s(yi(g.currentTarget.value))})]})]}),(0,H.jsxs)("div",{className:bt,children:[(0,H.jsx)("button",{type:"button",className:Re,"data-testid":"better-continue-schedule-submit",disabled:o,onClick:l,children:e(o?"continue.scheduling":"continue.set")}),u===null?null:(0,H.jsx)("button",{type:"button",className:Re,"data-testid":"better-continue-retry-after",disabled:o,onClick:c,children:e("continue.retryAfter")})]}),i===null?null:(0,H.jsx)("span",{className:wt,role:"alert",children:i})]})}function Ml(e,n,t){let r=()=>t??kn(e)??pt(e?.reason?.error,Date.now())??ui(n,Date.now()),o;try{o=r()}catch{return null}return typeof o=="number"&&Number.isFinite(o)&&o>0?o:null}function bi({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a,scheduleContinue:s,retryAfterSeconds:l}){let c=t??St,u=r??St,g=o??St,m=c(B=>B),h=u(B=>B),d=g(B=>B),[p,f]=(0,Q.useState)(!1),[y,v]=(0,Q.useState)(null),[k,R]=(0,Q.useState)(!1),[A,M]=(0,Q.useState)(1),[E,w]=(0,Q.useState)(0),[b,L]=(0,Q.useState)(!1),[I,D]=(0,Q.useState)(null),[G,z]=(0,Q.useState)(!1),F=(0,Q.useRef)(null),W=e===void 0?hi:m?.nodes?.turnDataSource?.(e.turn,Ol)?.getSnapshot()??hi;(0,Q.useEffect)(()=>{if(!k||typeof document>"u")return;let B=Z=>{Z.key==="Escape"&&R(!1)},ce=Z=>{let we=F.current;we!==null&&Z.target instanceof Node&&!we.contains(Z.target)&&R(!1)};return document.addEventListener("keydown",B),document.addEventListener("pointerdown",ce),()=>{document.removeEventListener("keydown",B),document.removeEventListener("pointerdown",ce)}},[k]);let re=e!==void 0&&_l(m?.timeline.turnOrder??[],e.turn),ue=(h?.pendingSubmissions?.length??0)>0||wr(d?.phase);if(e===void 0||n===void 0||a===void 0||i===void 0||!di({end:e.end?.data,latest:re}))return null;let x=Ml(e.end?.data,W,l),P=s,O=P===void 0?`${Ce} ${gt}`:Ce,q=()=>{f(!0),v(null),a(n).catch(B=>{f(!1),v(Nl(B))})},V=()=>{R(B=>!B),D(null),z(!1)},ae=()=>{x!==null&&(M(Math.floor(x/3600)),w(Math.floor(x%3600/60)))},oe=()=>{let B=fi(A,E);if(B===null){D(i("continue.invalidDelay"));return}P===void 0||b||(L(!0),D(null),P(n,B).then(()=>{L(!1),R(!1),z(!0)}).catch(()=>{L(!1),D(i("continue.scheduleFailed"))}))};return(0,H.jsxs)("div",{className:mt,ref:F,children:[(0,H.jsx)("button",{type:"button",className:O,"data-testid":"better-continue",disabled:p||ue,onClick:q,children:i(p?"continue.sending":"continue.label")}),P===void 0?null:(0,H.jsx)("button",{type:"button",className:Ee,"data-testid":"better-continue-menu","aria-expanded":k,disabled:ue,"aria-haspopup":"dialog","aria-label":i("continue.menuAria"),onClick:V,children:"\u25BE"}),k&&P!==void 0?(0,H.jsx)(Dl,{t:i,hours:A,minutes:E,retryAfterSeconds:x,busy:b,error:I,onHoursChange:M,onMinutesChange:w,onSubmit:oe,onRetryAfter:ae}):null,y===null?null:(0,H.jsx)("span",{className:ht,role:"alert",children:y}),G&&!k?(0,H.jsx)("span",{className:vt,role:"status",children:i("continue.scheduled")}):null]})}var wi="dsh-better-settings-surface",Fl='[data-shortcut-modal="settings"]',Hl=`
${Fl} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function vi(e){if(e===void 0)return()=>{};if(e.getElementById(wi)!==null)return()=>{};let n=e.createElement("style");return n.id=wi,n.textContent=Hl,e.head.append(n),()=>{n.remove()}}var Wl="/better/api/image-path";async function Si(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var Bl=/^(?:blob:|data:|https?:)/iu;async function kt(e,n=xt()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!Bl.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function xt(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:Si,lookup:async e=>{try{let n=await fetch(`${Wl}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function Et(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var ki="dsh-better-image-attachment",Ze="dshBetter_imageRef",Ul=`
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
`;function xi(e){if(e===void 0)return()=>{};if(e.getElementById(ki)!==null)return()=>{};let n=e.createElement("style");return n.id=ki,n.textContent=Ul,e.head.append(n),()=>n.remove()}var en=require("react/jsx-runtime");function Ei(e){return(0,en.jsxs)("span",{className:Ze,title:e.raw,children:[(0,en.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,en.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var Ue=require("react/jsx-runtime"),Ct="better.image.reference";function Ci(){return(0,Ue.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,Ue.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,Ue.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,Ue.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Li="lionad.image",Gl="@",Rt="better.image-attachment",$l="reference";function zl(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function Ti(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var ql=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function Ai(e){return ql.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function jl(e,n){let t=Ai(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function Vl(e,n,t=e,r=o=>o){let o=n?.trim()||Ti(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:jl(e,r),...Ai(e)===void 0?{appearance:"file"}:{},text:Ye(e),ref:JSON.stringify(i)}}function Ii(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:Ti(t.path)}}function Pi(e){let n=Ii(e);return n===void 0?`@${e}`:Ye(n.path)}function Kl(e){return Promise.resolve(Pi(e))}function Yl(e,n){let t={source:Li,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function Jl(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=Vl(zl(t,n.cwdOf(r)),e.name,t,n.translate);return Yl({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,l)=>o.insertReference?.(s,l)??!1,insertText:(s,l)=>o.actions?.insertText?.(s,l)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var Xl=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function Ql(e=()=>!1){return{trigger:Gl,name:Li,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Pi,serialize:Kl},openReference(n,t){let r=Ii(t.ref);if(r===void 0||!Xl.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var Ri=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function Zl(e){return{id:Rt,order:20,match(n,t){Ri.lastIndex=t;let r=Ri.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:Rt,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function ed(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function nd(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function td(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:ed(r,"conversation")?.input?.for?.(r)}catch{return}}function Oi(e,n){let t=n.pathDeps??xt(),r=!1,o=e.inject?.(["inputTriggers"],u=>{u.inputTriggers!==void 0&&u.effect(()=>{let g=u.inputTriggers.registerSource(Ql(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,g()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],u=>{let g=u.uiConversation?.userText;g!==void 0&&u.effect(()=>g.register(Zl(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:Rt,priority:100},Ei)),l=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:Ct},Ci)),c=e.inject?.(["contextMenus"],u=>{u.contextMenus!==void 0&&u.effect(()=>u.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:g=>g.path===void 0&&/^https?:/iu.test(g.url)?[]:[{id:$l,label:n.translate("image.reference"),icon:{key:Ct},run:async()=>{await Jl(g,{translate:n.translate,resolvePath:m=>kt(m,t),currentSessionId:n.currentSessionId,cwdOf:m=>nd(e,m),inputFor:m=>td(e,m),canInsertReference:()=>r,notify:m=>u.contextMenus.notify(m)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),l?.(),c?.()}}var Lt="dsh-better-link-hover",ie="dshBetter_linkHover",Cn="dshBetter_linkHoverAddress",Ge="dshBetter_linkHoverCopy",Ni=`
.${ie} {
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
.${ie}::before,
.${ie}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${ie}::before {
  top: -20px;
}
.${ie}::after {
  bottom: -20px;
}
.${ie}[hidden] {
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
  .${ie} {
    animation: none;
  }
}
`;function _i(e){if(e===void 0)return()=>{};if(e.getElementById(Lt)!==null)return()=>{};let n=e.createElement("style");return n.id=Lt,n.textContent=Ni,e.head.append(n),()=>{n.remove()}}var rd=1200,od=300,Di=8,Le=8,id='[data-slot="conversation.chat.flow"], [data-message-bubble]';function ad(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function sd(e,n,t){let r=Math.max(Le,Math.min(e.left,t.width-Le-n.width)),o=e.bottom+Di,i=e.top-Di-n.height,a=t.height-Le*2,s;return n.height<=a&&o+n.height<=t.height-Le?s=o:n.height<=a&&i>=Le?s=i:s=Math.max(Le,Math.min(o,t.height-Le-n.height)),{left:r,top:s}}async function ld(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return dd(e,n)}function dd(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function Mi(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=_i(e),o=null,i=null,a=null,s=null,l=null,c=null,u=()=>{c!==null&&(clearTimeout(c),c=null)},g=()=>{if(o!==null)return o;let E=e.createElement("div");E.className=ie,E.setAttribute("role","tooltip"),E.hidden=!0;let w=e.createElement("span");w.className=Cn;let b=e.createElement("button");return b.className=Ge,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",L=>{L.preventDefault(),L.stopPropagation();let I=s?.href;I!==void 0&&ld(I,e).then(D=>{b.textContent=n.translate(D?"link.copied":"link.copyFailed"),l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,b.textContent=n.translate("link.copy")},rd)})}),E.append(w,b),e.body.append(E),o=E,i=w,a=b,E},m=E=>{let w=g(),b=E.getBoundingClientRect(),L=w.getBoundingClientRect(),I=sd({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:L.width,height:L.height},{width:t.innerWidth,height:t.innerHeight});w.style.left=`${I.left}px`,w.style.top=`${I.top}px`},h=()=>{s=null,u(),l!==null&&(clearTimeout(l),l=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},d=(E,w)=>{let b=g();s={anchor:E,href:w},i!==null&&(i.textContent=w),b.hidden=!1,m(E)},p=E=>{if(!(E instanceof t.Element))return;let w=E.closest("a");if(w===null||w.closest(id)===null)return;let b=w.getAttribute("href");if(b!==null&&ad(b))return{anchor:w,href:b.trim()}},f=E=>o!==null&&E instanceof t.Node&&o.contains(E),y=E=>{if(f(E.target)){u();return}let w=p(E.target);w!==void 0&&(u(),d(w.anchor,w.href))},v=E=>{if(s===null)return;let w=E.relatedTarget;if(f(w)||w instanceof t.Node&&s.anchor.contains(w))return;let b=E.target;if(b instanceof t.Node){if(s.anchor.contains(b)){u(),c=setTimeout(()=>{c=null,h()},od);return}f(b)&&h()}},k=E=>{let w=p(E.target);w!==void 0&&d(w.anchor,w.href)},R=E=>{if(s===null)return;let w=E.relatedTarget;f(w)||w instanceof t.Node&&s.anchor.contains(w)||h()},A=E=>{E.key==="Escape"&&s!==null&&h()},M=E=>{f(E.target)||h()};return e.addEventListener("mouseover",y,!0),e.addEventListener("mouseout",v,!0),e.addEventListener("focusin",k,!0),e.addEventListener("focusout",R,!0),e.addEventListener("keydown",A,!0),e.addEventListener("scroll",M,!0),()=>{e.removeEventListener("mouseover",y,!0),e.removeEventListener("mouseout",v,!0),e.removeEventListener("focusin",k,!0),e.removeEventListener("focusout",R,!0),e.removeEventListener("keydown",A,!0),e.removeEventListener("scroll",M,!0),u(),l!==null&&(clearTimeout(l),l=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function Tt(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Fi(e){if(e===void 0)return;let n=Tt(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function ud(e,n){let t=Tt(e.trim()),r=Tt(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Hi(e){let n=e.cwd,t=Fi(n)===void 0?e.workspacePath:n,r=Fi(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&ud(t,e.home)?"~":r}var At="dsh-better-session-repo",he="data-better-repo",ye="data-better-rename",Wi=`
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
`;function It(e){if(e===void 0)return()=>{};if(e.getElementById(At)!==null)return()=>{};let n=e.createElement("style");return n.id=At,n.textContent=Wi,e.head.append(n),()=>{n.remove()}}var cd="[data-conversation-header-corner]",fd='[class*="crumbCurrent"]';function Bi(e,n){let t=e.defaultView,r=e.documentElement,o=It(e),i,a,s,l,c=!1,u=()=>{a!==void 0&&(a.nav.removeAttribute(he),a.crumb?.removeAttribute(ye),a=void 0)},g=()=>{if(i!==void 0&&i.isConnected)return i;let k=(e.querySelector(cd)?.parentElement??null)?.querySelector("nav")??void 0;return i=k,k},m=()=>{if(c)return;let y=n.sessionId(),v=y===void 0?void 0:n.repoOf(y);if(v===void 0){u();return}let k=g();if(k===void 0){u();return}k.getAttribute(he)!==v&&k.setAttribute(he,v);let R=k.querySelector(fd);(a?.nav!==k||a.crumb!==R)&&(a?.crumb?.removeAttribute(ye),R?.setAttribute(ye,""),a={nav:k,crumb:R})},h=()=>{if(!(c||s!==void 0||l!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,m()});return}l=setTimeout(()=>{l=void 0,m()},16)}},d=y=>{if(c||y.defaultPrevented||y.button!==0||y.metaKey||y.ctrlKey||y.shiftKey||y.altKey)return;let v=y.target;if(v===null||typeof v.closest!="function")return;let k=v.closest(`[${he}]`);if(k===null)return;let R=k.querySelector(`[${ye}]`);if(R===null||!(v===R||R.contains(v)))return;let A=n.sessionId();if(A===void 0)return;y.preventDefault();let M=n.titleOf(A)??R.textContent??"";Promise.resolve(n.requestRename(A,M)).catch(()=>!1)},p;r!=null&&typeof MutationObserver=="function"&&(p=new MutationObserver(h),p.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",d);let f=n.observe?.(h);return m(),()=>{c||(c=!0,p?.disconnect(),e.removeEventListener("click",d),f?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),l!==void 0&&clearTimeout(l),s=void 0,l=void 0,u(),i=void 0,o())}}var pd="session.rename",gd="/rename";function Tn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function Ln(e,n){if(!(e===null||typeof e!="object"))return e[n]}function $i(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var Rn=e=>typeof e=="string"&&e!==""?e:void 0;function zi(e){let n=$i(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function qi(e){return Ln(Tn(e,"sessions"),"list")}function Ui(e){return Ln(Tn(e,"workspaces"),"list")}function md(e){return Rn(Ln(Ln(Tn(e,"remote"),"$host"),"home"))}function Gi(e,n){let r=zi(qi(e))?.byId?.[n];return r??void 0}async function hd(e,n,t){let r=Tn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=c=>c.disabled!==!0&&c.children===void 0,s=i.find(c=>c.commandId===pd&&a(c))??i.find(c=>typeof c.id=="string"&&c.id.endsWith(gd)&&a(c)),l=typeof s?.id=="string"?s.id:void 0;return l===void 0||typeof o.select!="function"?!1:(o.select(l),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function yd(e){return{sessionId:()=>Xe(e),repoOf:n=>{let t=Gi(e,n),o=zi(Ui(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Hi({cwd:Rn(t?.cwd),workspacePath:Rn(o?.path),home:md(e)})},titleOf:n=>Rn(Gi(e,n)?.displayTitle),requestRename:(n,t)=>hd(e,n,t),observe:n=>{let t=[];for(let r of[qi(e),Ui(e)]){let o=$i(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function ji(e,n){return Bi(n,yd(e))}function bd(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function Vi(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:Sn}],"queue");if(bd(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var nn=require("react");function wd(e){let n=e.name.trim();return n===""?e.id:n}function Pt(e,n){if(e===void 0)return{model:n};let t=wd(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function Ki(e,n){let t=Pt(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function vd(e){return typeof e=="string"?e:e.en??""}function An(e,n){if(e!==void 0)try{return e(n)}catch{}return vd(n)}var J=require("react/jsx-runtime"),Sd="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function kd(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${Sd}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function Yi(e){let n=pn(e.load),t=kd(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,J.jsx)(i,{...o}):(0,J.jsx)(xd,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function xd({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:l,resolveText:c}=e,u=Ed(i),g=a??r(),m=u?.current??null,h=m===null&&u?.status==="loading",d=Cd(u,m),p=g?.("trigger.fallback")??"",f=Ki(d,p),y=Pt(d,p),v=Rd(d,c),k=h?g?.("trigger.loading")??"":f,R=Ld(u,m,d,g),A=R===void 0?k:`${k} \xB7 ${R}`,M=h?g?.("trigger.loading")??"":m===null?g?.("trigger.selectAria")??"":R===void 0?g?.("trigger.aria",{model:k})??"":g?.("trigger.ariaEffort",{model:k,effort:R})??"",E=()=>{t(s)},w=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,L=n.Tag,I=o.badge;return(0,J.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,J.jsxs)("button",{type:"button",className:o.trigger,"aria-label":M,"aria-haspopup":"dialog","aria-expanded":"false",title:A,disabled:l,onClick:E,children:[w===void 0?null:(0,J.jsx)(w,{className:o.triggerIcon,size:16}),(0,J.jsx)("span",{className:o.triggerLabel,"data-provider-id":m?.provider,"data-model-id":m?.model,children:h?k:(0,J.jsxs)(J.Fragment,{children:[y.provider===void 0?null:`${y.provider} `,v===void 0||I===void 0||L===void 0?null:(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(L,{className:I,tone:v.tone,children:v.text})," "]}),y.model]})}),R!==void 0&&(0,J.jsx)("span",{className:o.triggerEffort,children:R}),b===void 0?null:(0,J.jsx)(b,{className:o.chevron})]})})}function Ed(e){let n=(0,nn.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,nn.useCallback)(()=>e?.getSnapshot(),[e]);return(0,nn.useSyncExternalStore)(n,t)}function Cd(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function Rd(e,n){let t=e?.model.badge;if(t===void 0)return;let r=An(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function Ld(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function Ji(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function Xi(e){return{sessionId:e}}function Qi(){return{via:"enter",token:""}}var Ot="conversation.view",Nt="settings.section",na="tabs";var le="chat",ta="dsh-better.tabs",tn="[data-conversation-tabs]";function ra(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function In(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===le||t.has(r)||(t.add(r),n.push(r));return n}function Td(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(ta)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(In(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(In(Array.isArray(r.hidden)?r.hidden:[])),order:In(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function Zi(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(ta,JSON.stringify(t))}catch{}}function Ad(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===le||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function oa(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===le||r.has(i)||r.set(i,ra(o.options.label,i))}for(let o of Ad(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function _t(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function Id(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===le||t.has(o)||(t.add(o),n.push({id:o,label:ra(r.options.label,o)}))}return n}function Pd(e,n,t){let r=new Set;for(let o of Id(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function Od(e,n,t){let r=oa(e,n),o=_t(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let l=r.find(c=>c.label===s.label);return l===void 0?null:o.get(l.id)??null})}function Nd(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function _d(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||ea(t.addedNodes,n)||ea(t.removedNodes,n))return!0;return!1}function ea(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(tn)===!0||r.querySelector?.(tn)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function Dd(e){let n=e.querySelector(tn);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:Md(a),hidden:a.hasAttribute(Pn),order:a.style?.order??"",mark:s=>{s?a.setAttribute(Pn,""):a.removeAttribute(Pn)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function Md(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function Fd(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function ia(e){let{ledger:n,storage:t}=e,r=e.readButtons??Dd,o=e.watch??Bd,i=Td(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,l,c=()=>{for(let g of[...s])g()},u=30;return{rows:()=>oa(n.entriesOfSlot(Ot),a),setEnabled(g,m){if(g===le)return!1;let h=a.hidden.has(g);return m===!h?!1:(m?a.hidden.delete(g):a.hidden.add(g),Zi(t,a),l?.(),c(),!0)},setOrder(g){let m=In(g);return m.length===a.order.length&&m.every((d,p)=>a.order[p]===d)?!1:(a.order=m,Zi(t,a),l?.(),c(),!0)},subscribe(g){return s.add(g),()=>{s.delete(g)}},attach(g){let m=g.createElement("style");m.dataset.plugin="dsh-better",m.dataset.pluginCss=Hd,m.textContent=Wd,g.head.append(m);let h=g.defaultView?.requestAnimationFrame?.bind(g.defaultView),d=g.defaultView?.cancelAnimationFrame?.bind(g.defaultView),p=h===void 0?0:u,f,y=()=>{let R=n.entriesOfSlot(Ot),A=r(g);if(A===void 0||A.length===0){p>0&&h!==void 0&&(p-=1,f=h(()=>y()));return}p=u,f=void 0,Fd(A,Pd(R,a.hidden,A)),Nd(A,Od(R,a,A))},v=n.subscribe(Ot,y),k=o(g,y);return l=y,y(),()=>{v(),k(),l=void 0,f!==void 0&&d?.(f),m.remove()}}}}var Hd="dsh-better/strip.css",Pn="data-dsh-better-tab-hidden",Wd=`${tn} > button[${Pn}] { display: none; }`;function Bd(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(tn);_d(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var $e="data-dsh-better-tabs-row",Ud="data-dsh-better-tabs-fixed",Gd="data-dsh-better-tabs-dragging",$d=`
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
`,aa="dsh-better/tabs.css";function sa(e){let n=`style[data-plugin-css=${JSON.stringify(aa)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=aa,t.textContent=$d,e.head.append(t),()=>t.remove()}function la(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{da(t,e)};r(),n=e.controller.subscribe(r)}})}function da(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(zd(t,o));let a=r.rows(),s=_t(a),l=null,c=!1;for(let u of a)e.append(qd(t,n,u,s.get(u.id),{dragStart:()=>{l=u.id,c=!1},dragOver:g=>{l!==null&&(g.preventDefault(),l!==u.id&&jd(e,l,u.id,Vd(g,Dt(e,u.id)))&&(c=!0))},drop:g=>{g.preventDefault()},dragEnd:()=>{l=null,c&&r.setOrder(Kd(e)),da(e,n)}}));if(a.length===0){let u=t.createElement("p");u.setAttribute("data-dsh-better-tabs-empty",""),u.textContent=o.empty,e.append(u)}}function zd(e,n){let t=e.createElement("div");t.setAttribute($e,le),t.setAttribute(Ud,""),t.append(ua(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function qd(e,n,t,r,o){let i=e.createElement("label");i.setAttribute($e,t.id),i.setAttribute("draggable","true"),i.append(ua(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(Gd,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function ua(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function Dt(e,n){for(let t of e.querySelectorAll(`[${$e}]`))if(t.getAttribute($e)===n)return t;return null}function jd(e,n,t,r){let o=Dt(e,n),i=Dt(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function Vd(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function Kd(e){let n=[];for(let t of e.querySelectorAll(`[${$e}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute($e);r!==null&&r!==le&&n.push(r)}return n}var de="conversation.input.overlay",ca="settings.section",Qd="aliases",Zd=56,eu="layout",nu=57,tu="input",ru=58,ou="alias-watcher",fa=50,iu="skill-enhancer",pa=fa+1,au="dsh-better:ime-switch-watcher",su=pa+1,Mt="conversation.input.model",Ft="conversation.input.attachments",lu=-50,du=-60,ga="command-popup",uu=-100,U="better",cu="/better/api/skill-profile",fu=5e3,_n=null;function ma(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==ga)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var ha={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(U,ao),"dsh-better: locale"),e.effect(()=>lo(n),"dsh-better: effort badge stylesheet"),e.effect(()=>ri(n),"dsh-better: compaction count stylesheet"),e.effect(()=>mi(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:Mi(n,{translate:Ht(e)}),"dsh-better: link address panel"),e.effect(()=>xi(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Oi(e,{translate:Ht(e),currentSessionId:()=>Xe(e),openPath:d=>Eu(e,d)}),"dsh-better: image reference"),e.effect(()=>vi(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:ji(e,n),"dsh-better: session title repository");let t=Gt(be()),r=Ht(e),o={open:!1};e.effect(()=>{let d=be(),p=gn(d);e.inject?.(["layout"],v=>{vo(v,p)});let y=(n===void 0?void 0:So({document:n,storage:d}))?.attach();return()=>{y?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let d,p=!1,f=e.inject?.(["layout"],y=>{let v=y.layout;if(v==null||typeof v.openRightbar!="function"||typeof v.closeRightbar!="function")return;let k=Fo({layout:v,window:globalThis.window,document:n,storage:be(),desktop:globalThis.dshDesktop?.protocolVersion===1}),R=Xo({layout:v,document:n,storage:be()}),A=()=>{R(),k()};p?A():d=A});return()=>{p=!0,d?.(),d=void 0,typeof f=="function"&&f()}},"dsh-better: right panel presentation"),e.effect(()=>n===void 0?()=>{}:ei(n),"dsh-better: floating composer clearance"),e.effect(()=>e.slots.inject(ut,()=>e.slots.register({name:ut,id:ai,order:-1,locale:U},oi)),"dsh-better: compaction count");let i;e.inject?.(["remote"],d=>{i=d,d.effect(()=>()=>{i=void 0},"dsh-better: schedule remote reader")});let a=()=>{let d=i?.remote?.schedule;return typeof d?.create=="function"?d:void 0},s=()=>{let d=e.locale.bind?.(U)?.("continue.taskTitle")?.trim();return d!==void 0&&d!==""?d:"\u7EE7\u7EED\u4EFB\u52A1 / Resume this conversation"};e.effect(()=>e.slots.inject(ft,()=>Nn(e.slots,{name:ft,id:si,order:20,locale:U,inject:(d,...p)=>({submitContinue:f=>Vi(e,f),get scheduleContinue(){if(a()!==void 0)return(f,y)=>{let v=a();return v===void 0?Promise.reject(new Error("schedule remote unavailable")):pi(v,f,y,s())}},retryAfterSeconds:vu(p[0])})},bi)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(de,()=>{let d={},f=Kr({load:_n,native:()=>ma(e.slots.entries(de),d.component),document:n});return d.component=f,e.slots.register({name:de,id:ga,priority:uu,locale:U,inject:y=>{let v=bu(e,y);return{popup:yu(e,y),catalog:v?.groups,current:v?.current??null,selectModel:k=>e.modelDirectories?.directoryFor?.(y)?.select?.(k)}}},f)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(Mt,()=>{let d={},f=Yi({load:_n,native:()=>Wt(e.slots.entries(Mt),d.component),openPicker:y=>mu(e,y),translate:()=>hu(e),document:n});return d.component=f,e.slots.register({name:Mt,priority:lu,locale:U,inject:y=>{let v=e.modelDirectories?.directoryFor?.(y),k=e.locale.resolveText;return{sessionId:y,available:!0,directory:v?.store,load:()=>{v?.load?.()},select:R=>v?.select?.(R),resolveText:R=>An(k?.bind(e.locale),R),renderSlot:(R,A,M)=>M?.fallback??null}}},f)}),"dsh-better: composer model trigger");let l;e.inject?.(["remote.workspaceFiles"],d=>{l=d["remote.workspaceFiles"],d.effect(()=>()=>{l=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(Ft,()=>{let d={},f=no({native:()=>Wt(e.slots.entries(Ft),d.component),pathOf:wu,reader:()=>l,translate:()=>e.locale.bind?.(U)});return d.component=f,e.slots.register({name:Ft,priority:du,locale:U,inject:y=>({sessionId:y,readFileDrag:pu(e),phase:()=>gu(e,y)?.getSnapshot().phase})},f)}),"dsh-better: composer attachment selection");let c;e.inject?.(["inputTriggers"],d=>{c=d.inputTriggers,d.effect(()=>()=>{c=void 0},"dsh-better: alias trigger service"),d.effect(()=>d.inputTriggers.registerSource(Qt({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(p,f)=>Cu(e,f)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(de,()=>{let d=rr({store:t,bareMenuOpen:o,inputStoreFor:p=>{let f=e.sessions.scope?.(p);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)?.state}catch{return}},controllerFor:p=>{let f=e.sessions.scope?.(p);if(f===void 0)return;let y=Te(e,"inputTriggers")??c;if(y!==void 0)try{return y.sessionOf(f)}catch{return}}});return Nn(e.slots,{name:de,id:ou,order:fa,inject:p=>({sessionId:p})},d)}),"dsh-better: alias selector watcher");let u=ur({notify:lr,doc:n,win:globalThis.window});e.effect(()=>u.attach(),"dsh-better: ime round restore points");let g=dr({notify:d=>u.begin(d),enabled:()=>Bn(be()).enabled,isOpen:()=>u.isOpen()});e.effect(()=>e.slots.inject(de,()=>{let d=cr({gate:g,closeRound:p=>u.close(p),settleRound:p=>u.settle(p),touchRound:p=>u.touch(p),inputStoreFor:p=>{let f=e.sessions.scope?.(p);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)?.state}catch{return}},controllerFor:p=>{let f=e.sessions.scope?.(p);if(f===void 0)return;let y=Te(e,"inputTriggers")??c;if(y!==void 0)try{return y.sessionOf(f)}catch{return}}});return Nn(e.slots,{name:de,id:au,order:su,inject:p=>({sessionId:p})},d)}),"dsh-better: ime switch watcher"),e.effect(()=>_r(n),"dsh-better: skill enhancer stylesheet");let m=Su(e);e.effect(()=>e.slots.inject(de,()=>{let d=Or({scopeFor:p=>e.sessions.scope?.(p),inputStoreFor:p=>{let f=e.sessions.scope?.(p);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)?.state}catch{return}},actionsFor:p=>{let f=e.sessions.scope?.(p);if(!(f===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(f)}catch{return}},skillNamesFor:m.names,loadProfile:async(p,f)=>ku(e,p,f,await m.pathOf(p,f)),loadUsage:(p,f)=>ya(e,p,f),translate:r,document:n});return Nn(e.slots,{name:de,id:iu,order:pa,inject:p=>({sessionId:p})},d)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(ca,()=>{let d=n===void 0?void 0:er(n),p=Xt({store:t,translate:r}),f=On(e.slots,{name:ca,id:Qd,order:Zd,label:()=>e.locale.bind?.(U)?.("alias.nav")??"Skill aliases",locale:U},p);return()=>{f(),d?.()}}),"dsh-better: alias settings page");let h=ia({ledger:xu(e.slots),storage:be()});e.effect(()=>e.slots.inject(Nt,()=>{let d=globalThis.document,p=d===void 0?void 0:sa(d),f=On(e.slots,{name:Nt,id:na,order:55,label:()=>e.locale.bind?.(U)?.("tabs.nav")??"Tabs"},()=>{let y=Ru(_n);return y===null?null:la({React:y,controller:h,copy:Lu(e)})});return()=>{f(),p?.()}}),"dsh-better: tab management"),e.effect(()=>h.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=be(),p=n===void 0?void 0:To(n),f=On(e.slots,{name:"settings.section",id:eu,order:nu,label:()=>e.locale.bind?.(U)?.("layout.nav")??"Layout",locale:U},()=>Lo({float:()=>xe(d),saveFloat:y=>zo(d,y),dismiss:()=>bn(d),saveDismiss:y=>Bo(d,y),grow:()=>mn(d),saveGrow:y=>xo(d,y),translate:r}));return()=>{f(),p?.()}}),"dsh-better: layout settings page"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=be(),p=n===void 0?void 0:Oo(n),f=On(e.slots,{name:"settings.section",id:tu,order:ru,label:()=>e.locale.bind?.(U)?.("input.nav")??"Input",locale:U},()=>Po({enabled:Bn(d).enabled,saveEnabled:y=>ir(d,{enabled:y}),translate:r}));return()=>{f(),p?.()}}),"dsh-better: input settings page"),e.inject?.(["shortcuts"],d=>{d.effect(()=>io(d.shortcuts,{currentSessionId:()=>Xe(e),composerMounted:()=>ro(n),focusComposer:p=>oo(e,p)},()=>e.locale.bind?.(U)?.(Je)??"Focus message input",p=>console.warn(`dsh-better: focus command not registered (${p})`)),"dsh-better: focus composer shortcut")})}};function pu(e){return n=>Te(e,"fileDrag")?.read?.(n)}function gu(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function Wt(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function mu(e,n){if(n===void 0)return!1;let t=Ji(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,Xi(n),Qi()),!0)}function hu(e){return e.locale?.bind?.(U)}function yu(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function bu(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function wu(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function On(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function ze(e){return typeof e=="object"&&e!==null?e:void 0}function vu(e){let n=ze(e);if(n===void 0)return null;let t=ze(n.turn)??n,r=ze(t.end),o=ze(r?.data),i=ze(o?.reason),s=ze(i?.error)?.providerRetryAfterMs;return typeof s!="number"||!Number.isFinite(s)||s<=0?null:kn({reason:{error:{providerRetryAfterMs:s}}})}function Nn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function Su(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<fu)return;let s=Te(e,"remote.skills");if(s!==void 0)try{let l=await s.list({sessionId:o});if(!l.ok){t.set(o,Date.now());return}let c=new Map(l.value.skills.map(u=>[u.name,u]));return n.set(o,c),t.delete(o),c}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function ku(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${cu}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function ya(e,n,t){let r=e.sessions.list??Te(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=g=>{let h=o?.projectionsBySession?.[g]?.values?.skillUsage;if(typeof h!="object"||h===null)return;let d=h.counts;return typeof d=="object"&&d!==null?d:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,l=o?.byId?.[n]?.cwd;if(typeof l!="string"||l==="")return{session:s};let c=Object.keys(o?.byId??{}).map(g=>{let m=i(g),h=o?.byId?.[g]?.cwd;return{...typeof h=="string"?{cwd:h}:{},...m===void 0?{}:{usage:m}}}),u=Dr(c,l,t);return u===void 0?{session:s}:{session:s,workspace:u}}catch{return{session:0}}}function xu(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function Eu(e,n){let t=Te(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(Et(n)),!0}catch{return!1}}function be(){try{return globalThis.localStorage}catch{return}}function Te(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function Cu(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Te(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,l=()=>{let c=a?.getSnapshot();if(!(c===void 0||c.draft.trim()===""||!c.draft.startsWith("/"))){try{let u=c.draft.trimStart().split(/\s/u)[0]??"";if(!u.startsWith("/")||(i.track?.(u,u.length,{tier:"plain"},c.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(l,25)}};setTimeout(l,0)}catch{}}function Ht(e){return(n,t)=>{try{return e.locale.bind?.(U)?.(n,t)??n}catch{return n}}}function Ru(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function Lu(e){let n=e.locale.bind?.(U),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function Tu(e){_n=e}var Au=ha;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
