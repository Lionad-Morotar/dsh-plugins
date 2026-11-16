window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var vn=Object.defineProperty;var Oi=Object.getOwnPropertyDescriptor;var Ni=Object.getOwnPropertyNames;var _i=Object.prototype.hasOwnProperty;var Di=(e,n)=>{for(var t in n)vn(e,t,{get:n[t],enumerable:!0})},Mi=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Ni(n))!_i.call(e,o)&&o!==t&&vn(e,o,{get:()=>n[o],enumerable:!(r=Oi(n,o))||r.enumerable});return e};var Fi=e=>Mi(vn({},"__esModule",{value:!0}),e);var vd={};Di(vd,{boot:()=>kd,clientPlugin:()=>Ii,default:()=>xd,findShadowed:()=>Ai,findShadowedSingle:()=>kt,readSkillUsage:()=>Pi});module.exports=Fi(vd);var Ke=require("react");var Ct="dsh-better.skill-aliases";var be=Object.freeze({prefix:!0,rows:Object.freeze([])});function Wi(e,n){if(e!==void 0)try{e.setItem(Ct,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function Ve(e,n){return typeof e=="string"?e:n}function Hi(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:Ve(t.id,`alias-${n}`)||`alias-${n}`,keyword:Ve(t.keyword,""),target:Ve(t.target,""),params:Ve(t.params,"")}}function Bi(e){if(typeof e!="object"||e===null||Array.isArray(e))return be;let n=e,t=typeof n.prefix=="boolean"?n.prefix:be.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let l=Hi(s,a);if(l===void 0)continue;let c=l.id,u=0;for(;i.has(c);)u+=1,c=`alias-${a}-${u}`;i.add(c),o.push({...l,id:c})}return{prefix:t,rows:o}}function Gi(e){if(e===void 0)return be;let n;try{n=e.getItem(Ct)}catch{return be}if(n===null||n==="")return be;try{return Bi(JSON.parse(n))}catch{return be}}function $i(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Rt(e,n=$i){let t=Gi(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}Wi(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,l=t.rows.map(c=>{if(c.id!==i)return c;let u={...c,...a,id:c.id};return s=u.keyword!==c.keyword||u.target!==c.target||u.params!==c.params,u});s&&o({...t,rows:l})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function Lt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function Tt(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function At(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>Lt(r)&&Tt(r)===t)}function It(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(Lt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let l of o){let c=Tt(l);c===r?i.push(l):c.startsWith(r)?a.push(l):c.includes(r)&&s.push(l)}return[...i,...a,...s]}function Pt(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function Ot(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=At(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Nt(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=At(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function _t(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var P=require("react/jsx-runtime");function Ui(e){let{row:n,store:t,t:r}=e,o=_t(n);return(0,P.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,P.jsx)("td",{className:"dsh-better-alias-actions",children:(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function Dt(e){function n(){let t=(0,Ke.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,Ke.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,P.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,P.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,P.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,P.jsxs)("span",{children:[(0,P.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,P.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,P.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,P.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,P.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,P.jsx)("thead",{children:(0,P.jsxs)("tr",{children:[(0,P.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,P.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,P.jsx)("tbody",{children:t.rows.map(a=>(0,P.jsx)(Ui,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,P.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,P.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var Sn="alias",zi="/",qi=-1;function ji(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function Mt(e){return{trigger:zi,name:Sn,order:qi,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:It(r,t.query,!0).map(o=>ji(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Pt(t);return o===""?void 0:{text:o}}}}var Ft="dsh-better/aliases.css",Vi=`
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
`;function Wt(e){let n=`style[data-plugin-css=${JSON.stringify(Ft)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Ft,t.textContent=Vi,e.head.append(t),()=>t.remove()}var fe=require("react");var Ht={draft:"",draftRev:-1,phase:"plain"};function Gt(e){return function(t){let r=(0,fe.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,fe.useSyncExternalStore)(l=>o===void 0?()=>{}:o.subscribe(l),()=>o===void 0?Ht:o.getSnapshot(),()=>o===void 0?Ht:o.getSnapshot()),s=(0,fe.useRef)(null);return(0,fe.useEffect)(()=>{let l=t.sessionId;if(l===void 0||a.phase!=="plain"||i===void 0)return;let c=i.menu.getSnapshot().open;if(c&&s.current===null)return;let u=En(r,a.draft);if(c){let d=s.current;if(d!==null&&(d.draftRev!==a.draftRev||d.spanEnd!==(u?.end??-1))){let f=setTimeout(()=>{let g=o?.getSnapshot()??a,m=e.controllerFor(l);if(m===void 0||g.phase!=="plain")return;s.current=null,m.dismiss();let h=En(e.store.getSnapshot(),g.draft);h!==void 0&&(e.bareMenuOpen.open=!0,Bt(m,h,g.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:g.draftRev,spanEnd:h.end})},80);return()=>clearTimeout(f)}return}if(s.current=null,u===void 0)return;let p=setTimeout(()=>{let d=o?.getSnapshot()??a,f=e.controllerFor(l);if(f===void 0||d.phase!=="plain"||f.menu.getSnapshot().open)return;let g=En(e.store.getSnapshot(),d.draft);g!==void 0&&(e.bareMenuOpen.open=!0,Bt(f,g,d.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:d.draftRev,spanEnd:g.end})},80);return()=>clearTimeout(p)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function En(e,n){return e.prefix?Ot(e,n):Nt(e,n)}function Bt(e,n,t){e.toggleSource(Sn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}function de(e){return e!==void 0&&e!=="plain"}var L=require("react");var Ki="[a-z0-9]+(?:-[a-z0-9]+)*",Yi=new RegExp(`^/(${Ki})(?=\\s|$)`,"u");function we(e,n){let t=Yi.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function $t(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var Cn=/\s/u;function Ji(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&Cn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!Cn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function Ut(e,n,t){if(e==="")return;let r=we(e,n);if(r===void 0||t.length===0)return;let i=Ji(e).slice(1);if(i.length===0)return;let a=Cn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],l=a?void 0:i[i.length-1];if(s===void 0)return;let c=t.find(p=>p.slot===s.text);if(c===void 0)return;if(l===void 0)return{name:r.name,slot:c.slot,query:"",start:e.length};let u=l.text;if(!u.startsWith("--"))return{name:r.name,slot:c.slot,query:u,start:l.start}}function Xi(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function De(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=Xi(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function zt(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function qt(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||De(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function Rn(e){return`${e.trimEnd()} `}var Zi=/\s/u;function Vt(e,n){let t=we(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!Zi.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function Kt(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function jt(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function Ye(e,n,t,r){let o=jt(t.start,n);if(o===void 0)return;let i=jt(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Yt(e){return`${e} `}function Qi(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var ea=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,na=400,Jt=200,Xt=6,ta=240,Zt={draft:"",draftRev:-1,phase:"plain"};function ra(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function rr(e){return e===void 0?void 0:ea.exec(e)?.[1]}function oa(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var An=240,In=640;function or(e){return!Number.isFinite(e)||e<=0?In:Math.max(An,Math.min(In,e-24))}function ia(e,n){let t=or(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?An:r<=80?320:r<200?480:In;return Math.min(Math.max(o,An),t)}function ir(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function aa(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=l=>{for(let c of Array.from(l.childNodes)){if(c.nodeType===3){let u=c.textContent??"",p=Math.min(o,u.length);if(p<=0)continue;if(i||(r.setStart(c,0),i=!0),r.setEnd(c,p),o-=p,o<=0)return!0;continue}if(a(c))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function Qt(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(rr(r.textContent??"")!==n)continue;let o=aa(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function Xe(e){return e.defaultView?.innerWidth??0}function ar(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function Je(e){return e.defaultView?.innerHeight??0}function er(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let l=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(l!==void 0&&l.height>0)return{left:l.left,right:l.left,top:l.top,bottom:l.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function sa(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function Ln(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function nr(e,n,t,r){let o=zt(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function la(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(da(e,n,o,i===n.selected))}),t.style.width=`${Pn(e)}px`,t}function da(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",nr(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",nr(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),l=s?.captureInsertion?.();if(s?.insertText===void 0||l===void 0)return;let c=Ye(n.getDraft(),n.getOccurrences(),n.match,l.draftRev);c!==void 0&&s.insertText(Rn(t.slug),c)}),o}function ua(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");if(r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0)for(let o of n.params)t.append(ca(e,n,o.flag,o.detail));return t.style.width=`${Pn(e)}px`,t}function Pn(e){return Math.min(320,or(Xe(e)))}function tr(e,n,t){if(t===void 0)return;let r=4,o=Xe(e),i=Pn(e);n.style.width=`${i}px`;let a=ar(t,Je(e),n.offsetHeight,r);n.style.left=`${ir(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${Je(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function ca(e,n,t,r){let o=e.createElement("button");o.type="button",o.className="dsh-better-skill-panel-param",o.addEventListener("pointerdown",a=>a.preventDefault());let i=e.createElement("span");if(i.className="dsh-better-skill-panel-param-flag",i.textContent=t,o.append(i),r!==""){let a=e.createElement("span");a.className="dsh-better-skill-panel-param-detail",a.textContent=r,o.append(a)}return o.addEventListener("click",()=>{let a=n.getActions(),s=a?.captureInsertion?.();if(a?.insertText===void 0||s===void 0)return;let l=Ye(n.getDraft(),n.getOccurrences(),n.match,s.draftRev);l!==void 0&&a.insertText(Yt(t),l)}),o}function sr(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(w=>w.draft),l=a===void 0?void 0:a(w=>w.phase),c=a===void 0?void 0:a(w=>w.occurrences),u=(0,L.useSyncExternalStore)(w=>i===void 0?()=>{}:i.subscribe(w),()=>i===void 0?Zt:i.getSnapshot(),()=>i===void 0?Zt:i.getSnapshot()),p=s??u.draft,d=l??u.phase,[f,g]=(0,L.useState)(()=>new Set),[m,h]=(0,L.useState)(void 0),[y,S]=(0,L.useState)(void 0),[x,T]=(0,L.useState)(void 0),[N,H]=(0,L.useState)(void 0),[E,C]=(0,L.useState)(void 0),[b,A]=(0,L.useState)(void 0),[_,M]=(0,L.useState)(void 0),[$,q]=(0,L.useState)(void 0),[D,j]=(0,L.useState)(void 0);(0,L.useEffect)(()=>{if(o===void 0)return;let w=!0;return e.skillNamesFor(o).then(v=>{w&&g(v)},()=>{w&&g(new Set)}),()=>{w=!1}},[o]);let se=we(p,w=>f.has(w)),K=$t(se,p,p.length)&&!de(d)?se?.name:void 0,k=Vt(p,w=>f.has(w)),R=k!==void 0&&!de(d)&&E!==p,I=Ut(p,w=>f.has(w),m?.assists??[]),Z=m?.catalogs?.workflows??[],ee=I!==void 0&&Z.length>0&&!de(d)&&_!==p&&!R,Ne=se?.name??y;(0,L.useEffect)(()=>{if(o===void 0||Ne===void 0){h(void 0);return}let w=!0;return e.loadProfile(o,Ne).then(v=>{w&&h(v)},()=>{w&&h(void 0)}),()=>{w=!1}},[o,Ne]),(0,L.useEffect)(()=>{if(r===void 0||K===void 0){T(void 0);return}let w=()=>T(Qt(r,K));w();let v=r.defaultView;return v?.addEventListener("resize",w),()=>v?.removeEventListener("resize",w)},[r,K,p]);let F=(0,L.useRef)(null),ne=(0,L.useRef)(null),re=()=>{F.current!==null&&clearTimeout(F.current),F.current=null},le=()=>{ne.current!==null&&clearTimeout(ne.current),ne.current=null};(0,L.useEffect)(()=>{if(r===void 0||o===void 0)return;let w=J=>{let V=J.target;if(!(V instanceof r.defaultView.Element))return;let je=V.closest("[data-composer-text-ref]");if(je===null)return;let ie=rr(je.textContent??"");ie!==void 0&&(le(),re(),F.current=setTimeout(()=>{F.current=null,S(ie),T(Qt(r,ie)),H(e.loadUsage(o,ie))},na))},v=J=>{let V=J.target;V instanceof r.defaultView.Element&&V.closest("[data-composer-text-ref]")!==null&&(re(),le(),ne.current=setTimeout(()=>{ne.current=null,S(void 0)},Jt))};return r.addEventListener("pointerover",w,!0),r.addEventListener("pointerout",v,!0),()=>{re(),le(),r.removeEventListener("pointerover",w,!0),r.removeEventListener("pointerout",v,!0)}},[r,o]),(0,L.useEffect)(()=>{if(r===void 0||y===void 0)return;let w=v=>{v.key==="Escape"&&S(void 0)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,y]);let oe=(0,L.useRef)(p);oe.current=p;let _e=(0,L.useRef)(void 0);_e.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let qe=(0,L.useRef)([]);qe.current=Qi({draft:p,draftRev:u.draftRev,phase:d,occurrences:c??u.occurrences});let wn=(0,L.useRef)(void 0),kn=(0,L.useRef)(void 0);return(0,L.useEffect)(()=>{if(r===void 0||K===void 0||x===void 0)return;let w=oa(m?.argumentHint);if(w.length===0)return;let v=fa(r,x,w);return r.body.append(v),()=>v.remove()},[r,K,x,m]),(0,L.useEffect)(()=>{if(r===void 0||y===void 0||R)return;let w=pa(r,e,{name:y,profile:m,usage:N,box:x,sessionId:o,getActions:()=>_e.current,getDraft:()=>oe.current,onEnter:le,onLeave:()=>{re(),le(),ne.current=setTimeout(()=>{ne.current=null,S(void 0)},Jt)}});return r.body.append(w),()=>w.remove()},[r,y,m,N,x,o,R]),(0,L.useEffect)(()=>{if(r===void 0||!R){A(void 0);return}let w=()=>A(er(r));w();let v=r.defaultView;return v?.addEventListener("resize",w),()=>v?.removeEventListener("resize",w)},[r,R,p]),(0,L.useEffect)(()=>{if(r===void 0||!R||k===void 0)return;let w=Kt(m?.params??[],k.query);if(w.length===0)return;let v=ua(r,{name:k.name,match:k,params:w,getActions:()=>_e.current,getDraft:()=>oe.current,getOccurrences:()=>qe.current});return wn.current=v,r.body.append(v),tr(r,v,b),()=>{wn.current=void 0,v.remove()}},[r,R,k,m,b]),(0,L.useEffect)(()=>{if(r===void 0||!R)return;let w=v=>{v.key==="Escape"&&C(oe.current)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,R]),(0,L.useEffect)(()=>{if(r===void 0||!R)return;let w=v=>{let J=wn.current,V=v.target;J!==void 0&&V instanceof Node&&J.contains(V)||C(oe.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,R]),(0,L.useEffect)(()=>{if(r===void 0||!ee){q(void 0);return}let w=()=>q(er(r));w();let v=r.defaultView;return v?.addEventListener("resize",w),()=>v?.removeEventListener("resize",w)},[r,ee,p]),(0,L.useEffect)(()=>{j(void 0)},[I?.query]),(0,L.useEffect)(()=>{if(r===void 0||!ee||I===void 0)return;let w=De(Z,I.query);if(w.length===0)return;let v=la(r,{name:I.name,slot:I.slot,match:I,entries:w,selected:Ln(D,w.length)??0,getActions:()=>_e.current,getDraft:()=>oe.current,getOccurrences:()=>qe.current});return kn.current=v,r.body.append(v),tr(r,v,$),()=>{kn.current=void 0,v.remove()}},[r,ee,I,Z,D,$]),(0,L.useEffect)(()=>{if(r===void 0||!ee)return;let w=v=>{if(v.key==="Escape"){M(oe.current);return}if(v.key!=="ArrowUp"&&v.key!=="ArrowDown"&&v.key!=="Enter"&&v.key!=="Tab"||v.key==="Tab"&&v.shiftKey)return;let J=qt(v.key,Z,I?.query??"",v.isComposing);if(J==="pass")return;if(v.preventDefault(),v.stopPropagation(),J==="insert"){let ie=De(Z,I?.query??""),xt=Ln(D,ie.length),vt=xt===void 0?void 0:ie[xt];if(vt===void 0||I===void 0)return;let xn=_e.current,St=xn?.captureInsertion?.();if(xn?.insertText===void 0||St===void 0)return;let Et=Ye(oe.current,qe.current,I,St.draftRev);if(Et===void 0)return;xn.insertText(Rn(vt.slug),Et);return}let V=De(Z,I?.query??"").length,je=v.key==="ArrowUp"?"up":"down";j(ie=>sa(Ln(ie,V),V,je))};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,ee,I,Z,D]),(0,L.useEffect)(()=>{if(r===void 0||!ee)return;let w=v=>{let J=kn.current,V=v.target;J!==void 0&&V instanceof Node&&J.contains(V)||M(oe.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,ee]),null}}function fa(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+Xt>Xe(e)-ta;return r.style.left=`${o?n.left:n.right+Xt}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function pa(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let u=e.createElement("div");u.className="dsh-better-skill-panel-desc",u.textContent=i,u.title=i,r.append(u)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let u=e.createElement("div");u.className="dsh-better-skill-panel-section",u.append(Tn(e,n.translate("skill.metadata")));for(let p of s){let d=e.createElement("div");d.textContent=`${p}: ${a[p]??""}`,u.append(d)}r.append(u)}let l=t.profile?.path;if(l!==void 0&&l!==""){r.append(Tn(e,n.translate("skill.path")));let u=e.createElement("div");u.className="dsh-better-skill-panel-path",u.textContent=l,r.append(u)}if(t.usage!==void 0){let u=e.createElement("div");u.className="dsh-better-skill-panel-counts",u.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(u.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(u)}let c=t.profile?.params??[];if(c.length>0&&t.getActions()?.insertText!==void 0){r.append(Tn(e,n.translate("skill.params")));for(let u of c)r.append(ga(e,n,t,u.flag,u.detail))}{let p=Xe(e),d=ia(i?.length??0,p);if(r.style.width=`${d}px`,t.box!==void 0){let f=ar(t.box,Je(e),r.offsetHeight,4);r.style.left=`${ir(f.left,d,p,12)}px`,f.anchor==="above"?(r.style.bottom=`${Je(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${f.top}px`,r.style.bottom="")}}return r}function Tn(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function ga(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let l=s.captureInsertion();s.insertText(ra(t.getDraft(),r),l)}),i}var lr="dsh-better/skill-enhancer.css",ma=`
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
`;function dr(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(lr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=lr,t.textContent=ma,e.head.append(t),()=>t.remove()}function ur(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var O=require("react");var ha="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function cr(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${ha}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function On(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function fr(e,n){let t=On(e,n)?.efforts;return t===void 0?[]:[...t]}function pr(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function ya(e){return e.length>1}function gr(e){return ya(e)?e:[]}var Q=require("react/jsx-runtime");function Ze(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function ba(e,n){let t=Ze(e);return gr(t===void 0?[]:fr(n??[],t))}function mr({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:l,t:c}){let u=ba(e,t),p=i.IconCheckOutlineRegular;return(0,Q.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:l,children:[(0,Q.jsxs)("span",{className:o.label,children:[(0,Q.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,Q.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,Q.jsx)("span",{className:o.detail,children:e.detail}),u.length>0&&(0,Q.jsx)("span",{className:o.badges,role:"group","aria-label":c?.("listbox.aria")??"",children:u.map(d=>(0,Q.jsx)("button",{type:"button",className:d.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:d.description??d.name,onClick:f=>{f.stopPropagation(),s(d.id)},children:d.name},d.id))}),e.active===!0&&u.length===0&&(0,Q.jsx)("span",{className:o.check,children:p===void 0?null:(0,Q.jsx)(p,{})})]})}function Qe(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function en(e){let n=Qe(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function hr(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):Qe(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var Nn=new WeakSet;async function yr(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||Nn.has(e))return;Nn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:wa(i)})}finally{Nn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function wa(e){return e instanceof Error?e.message:String(e)}var ka="@deepseek-ai/dsh-client-ui-primitives";function nn(e){if(e===null)return{};let n;try{n=e(ka)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=h=>typeof h=="function"||typeof h=="object"&&h!==null,o=h=>{let y=t[h];return r(y)?y:void 0},i=h=>{let y=t[h];return typeof y=="function"?y:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let l=o("MenuGroup");l!==void 0&&(a.MenuGroup=l);let c=o("IconCheckOutlineRegular");c!==void 0&&(a.IconCheckOutlineRegular=c);let u=o("IconDataOutlineRegular");u!==void 0&&(a.IconDataOutlineRegular=u);let p=o("IconChevronDownOutlineRegular");p!==void 0&&(a.IconChevronDownOutlineRegular=p);let d=o("Tag");d!==void 0&&(a.Tag=d);let f=i("useAnchoredMaxHeight");f!==void 0&&(a.useAnchoredMaxHeight=f);let g=i("observeStickyMenuGroups");g!==void 0&&(a.observeStickyMenuGroups=g);let m=i("rankByName");return m!==void 0&&(a.rankByName=m),a}function xa(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function va(e,n){return xa(e.group).some(t=>t.includes(n))}function Sa(e,n,t,r){return t==="fuzzy-label"?hr(e,n,r):en(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function br(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return en(e);let i=Sa(e,o,t,r),a=new Set(i),s=en(e).filter(l=>!a.has(l)&&va(l,o));return[...i,...s]}var B=require("react/jsx-runtime"),vr="model",wr=320;function Ea(e){return e.command!==vr||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function Ca(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var Ra={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function Sr(e){let n=nn(e.load);function t(r){let o=r.popup,i=o?.state??Ra,a=(0,O.useCallback)(u=>i.subscribe(u),[i]),s=(0,O.useCallback)(()=>i.getSnapshot(),[i]),l=(0,O.useSyncExternalStore)(a,s),c=e.native();return o===void 0||c===void 0?null:!Ea(l)||o.settle===void 0?(0,B.jsx)(c,{...r}):(0,B.jsx)(La,{popup:o,state:l,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function La({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let l=(0,O.useRef)(null),c=(0,O.useRef)(null),u=(0,O.useRef)(null),p=(0,O.useMemo)(()=>cr(o),[o]),d=n.searchMode,f=(0,O.useMemo)(()=>br(n.options,n.search,d,r.rankByName),[n.options,n.search,d,r.rankByName]),g=(0,O.useMemo)(()=>Qe(f),[f]),[m,h]=(0,O.useState)({}),[y,S]=(0,O.useState)(()=>kr(f));(0,O.useEffect)(()=>{S(kr(f))},[n.search,n.options]);let x=xr(f,y),T=Ta(r,l,n);(0,O.useEffect)(()=>{let k=u.current;if(!(k===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(k)},[r.observeStickyMenuGroups,n.open,n.status,g]),(0,O.useEffect)(()=>{l.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[x,f]),(0,O.useEffect)(()=>{if(!n.open)return;let k=R=>{let I=l.current;I!==null&&R.target instanceof Node&&I.contains(R.target)||e.dismiss()};return o?.addEventListener("pointerdown",k,!0),()=>{o?.removeEventListener("pointerdown",k,!0)}},[o,e,n.open]),(0,O.useEffect)(()=>{n.open&&(Ca(o?.defaultView?.navigator)||c.current?.focus())},[o,n.open]);let N=(0,O.useCallback)((k,R)=>{if(R===void 0||s===void 0){e.settle?.(e.binding,k);return}let I=Ze(k);if(I===void 0){e.settle?.(e.binding,k);return}yr(e,()=>s({...I,reasoningEffort:R}))},[e,s]),H=(0,O.useCallback)(k=>{let R=Ze(k);if(R===void 0)return;let I=On(i??[],R);return pr(I?.efforts??[],{remembered:m[k.id],isCurrent:a?.provider===R.provider&&a?.model===R.model,currentEffort:a?.reasoningEffort,defaultEffort:I?.defaultEffort})},[i,a,m]),E=(0,O.useCallback)(k=>{N(k,H(k))},[H,N]),C=(0,O.useCallback)((k,R)=>{h(I=>({...I,[k.id]:R})),N(k,R)},[N]),b=(0,O.useCallback)(()=>{let k=f[x];k!==void 0&&E(k)},[x,E,f]),A=(0,O.useCallback)(k=>{f.length!==0&&S(R=>(xr(f,R)+k+f.length)%f.length)},[f]),_=k=>{switch(k.key){case"ArrowDown":k.preventDefault(),A(1);return;case"ArrowUp":k.preventDefault(),A(-1);return;case"Enter":k.preventDefault(),b();return;case"Tab":if(!k.shiftKey&&f.length===0)return;k.preventDefault(),k.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":k.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(p===void 0)return null;let M=n.searchLabels?.placeholder??t?.("search.placeholder")??"",$=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,q=(k,R)=>(0,B.jsx)(mr,{option:k,active:R===x,catalog:i,pointed:R===x?H(k):void 0,classes:p,primitives:r,onChoose:()=>{E(k)},onPickEffort:I=>{C(k,I)},onHover:()=>{S(R)},t},k.id),D=0,j=g.map(({group:k,rows:R})=>{let I=R.map(Z=>q(Z,D++));return k===void 0?(0,B.jsx)(O.Fragment,{children:I},"ungrouped"):r.MenuGroup===void 0?(0,B.jsx)(O.Fragment,{children:I},`group:${k.name}`):(0,B.jsx)(r.MenuGroup,{label:k.label,children:I},`group:${k.name}`)}),se=(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("input",{ref:c,className:p.search,type:"text",placeholder:M,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:k=>{e.setSearch(k.currentTarget.value)}}),n.submitting&&(0,B.jsx)("div",{className:p.status,children:t?.("status.applying")??""}),!n.submitting&&f.length===0&&(0,B.jsx)("div",{className:p.status,children:$}),f.length>0&&(0,B.jsx)("div",{ref:u,role:"listbox","aria-label":t?.("listbox.aria")??"",className:p.viewport,children:j})]}),K={className:p.card,style:{maxHeight:T},"aria-label":t?.("overlay.aria")??vr,onKeyDown:_};return r.MenuSurface===void 0?(0,B.jsx)("div",{ref:l,...K,children:se}):(0,B.jsx)(r.MenuSurface,{ref:l,...K,children:se})}function kr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function xr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function Ta(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?wr:r(n,wr,t)}var X=require("react");var Aa=/\s/u;function Me(e){return Aa.test(e)?`@"${e}"`:`@${e}`}var _n="application/x-dsh-composer+json";var Ia=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function Er(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function Cr(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,l=s.path;typeof l!="string"||l===""||i.push({path:l,name:typeof s.name=="string"&&s.name!==""?s.name:Mn(l),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function Dn(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function Rr(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=Pa(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function Pa(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&Oa(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function Oa(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function Lr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return Ia[n[1]?.toLowerCase()??""]}function Mn(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function Tr(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var ke=require("react/jsx-runtime"),Na="data-dsh-better-attach-item",_a="data-dsh-better-attach-selected",Da=4500,Ma=new Set(["a","c","x","insert"]),Fa=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function Ir(e){function n(t){let r=e.native();return r===void 0?null:(0,ke.jsx)(Wa,{native:r,props:t,deps:e})}return n}function Wa({native:e,props:n,deps:t}){let r=(0,X.useRef)(null),[o,i]=(0,X.useState)(!1),[a,s]=(0,X.useState)(null),l=(n.attachments??[]).length>0,c=(0,X.useRef)(n);c.current=n;let u=(0,X.useRef)(o);u.current=o;let p=(f,g)=>n.t?.(f,g)??t.translate()?.(f,g)??"",d=(0,X.useRef)(p);return d.current=p,(0,X.useEffect)(()=>{let f=r.current;if(f===null)return;let g=f.querySelector('[role="group"]');if(g!==null)for(let m of Array.from(g.children)){if(!(m instanceof HTMLElement))continue;m.toggleAttribute(Na,!0);let h=$a(m);h!==null&&h.toggleAttribute(_a,o)}},[o,n.attachments]),(0,X.useEffect)(()=>{if(a===null)return;let f=globalThis.setTimeout(()=>{s(null)},Da);return()=>{globalThis.clearTimeout(f)}},[a]),(0,X.useEffect)(()=>{let f=r.current;if(f===null)return;let g=f.closest("[data-composer-card]");if(!(g instanceof HTMLElement))return;let m=g.ownerDocument,h=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,y=()=>{u.current&&i(!1)},S=()=>{let b=g.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},x=b=>b instanceof Node&&g.contains(b),T=b=>{let A=b.key.toLowerCase();if(Fa.has(A))return;let _=b.metaKey||b.ctrlKey;if(_&&!b.altKey&&A==="a"){x(b.target)&&h(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(_&&!b.altKey&&A==="c"&&u.current&&x(b.target)&&!S()){b.preventDefault(),Ba(c.current,t,s,d.current);return}_&&!b.altKey&&Ma.has(A)||y()},N=()=>{y()},H=b=>{let _=c.current.attachments??[],M=b.clipboardData;if(!u.current||_.length===0||M===null)return;let $=[],q=[];for(let D of _){let j=t.pathOf(D.file);if(j===""){q.push(D.file.name);continue}$.push({path:j,name:D.file.name,type:D.file.type,kind:D.kind})}if($.length>0){let D=M.getData("text/plain");M.setData(_n,Er({text:D,attachments:$})),M.setData("text/plain",Dn(D,$.map(j=>j.path)))}q.length>0&&s(d.current("attach.copySkipped",{count:String(q.length)}))},E=b=>{let A=b.clipboardData;if(A===null||h(b.target)===null||Array.from(A.types).includes("Files"))return;let _=()=>c.current,M=Cr(A.getData(_n)),$=M===void 0?Rr(A.getData("text/plain")):void 0;if(M===void 0&&$===void 0)return;let q=Ha(c.current.phase?.(),d.current);if(q!==void 0){b.preventDefault(),b.stopPropagation(),s(q);return}if(b.preventDefault(),b.stopPropagation(),y(),M!==void 0){Ar(M,_,t,s,d.current);return}$!==void 0&&Ar({text:$.text,attachments:$.paths.map(D=>{let j=Lr(D)??"";return{path:D,name:Mn(D),type:j,kind:j===""?"file":"image"}})},_,t,s,d.current)};m.addEventListener("keydown",T,!0),g.addEventListener("paste",E,!0);let C=b=>{let A=b.relatedTarget;A instanceof Node&&g.contains(A)||y()};return g.addEventListener("focusout",C),m.addEventListener("copy",H),m.addEventListener("pointerdown",N,!0),()=>{m.removeEventListener("keydown",T,!0),m.removeEventListener("copy",H),g.removeEventListener("paste",E,!0),g.removeEventListener("focusout",C),m.removeEventListener("pointerdown",N,!0)}},[t]),(0,ke.jsxs)("div",{ref:r,className:l?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,ke.jsx)(e,{...n}),a!==null&&(0,ke.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function Ha(e,n){return de(e)?n("attach.pasteBusy"):void 0}function Ba(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let l=n.pathOf(s.file);l===""?a+=1:i.push(l)}i.length>0&&globalThis.navigator?.clipboard?.writeText(Dn("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function Ar(e,n,t,r,o){let i=n();if(Fn(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){Fn(i,e.attachments.map(u=>u.path).join(`
`));return}let l=(i.attachments??[]).map(u=>t.pathOf(u.file)).filter(u=>u!==""),{accepted:c}=Tr(e.attachments,l);c.length!==0&&(async()=>{let u=[],p=[],d=0;for(let g of c){let m=await Ga(a,s,g);m.kind==="file"?u.push(m.file):m.kind==="mention"?p.push(m.mention):d+=1}let f=n();p.length>0&&Fn(f,p.join(" ")),u.length>0&&f.onAddFiles?.(u),d>0&&r(o("attach.pasteMissing",{count:String(d)})),p.length>0&&r(o("attach.pasteReferenced",{count:String(p.length)}))})()}function Fn(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function Ga(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Me(t.path)}:{kind:"missing"}}function $a(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var Ua="better.focusComposer",za=Object.freeze(["focus input","focus composer","message input"]),Fe="command.focusComposer",qa=Object.freeze(["page","editable","terminal"]),ja=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Va="[data-composer-input], [role='textbox'][aria-multiline='true']";function Or(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Va)!=null}function Wn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var Pr=e=>typeof e=="string"&&e!==""?e:void 0;function We(e){let t=Wn(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return Pr(t.key);let r=Wn(e,"sessions");return Pr(r?.list?.getSnapshot?.()?.current)}function Nr(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=Wn(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Ka(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Ya(e,n){return{id:Ua,label:n,aliases:za,defaults:ja,regions:qa,modals:[],resolve:Ka(e)}}function _r(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ya(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var Dr=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Fe]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","continue.menuAria":"\u8BBE\u5B9A\u5B9A\u65F6\u7EE7\u7EED","continue.schedule":"\u5B9A\u65F6\u7EE7\u7EED","continue.hours":"\u5C0F\u65F6","continue.minutes":"\u5206\u949F","continue.set":"\u8BBE\u5B9A","continue.scheduling":"\u8BBE\u5B9A\u4E2D\u2026","continue.retryAfter":"\u6309\u5EFA\u8BAE\u65F6\u95F4","continue.scheduled":"\u5DF2\u8BBE\u5B9A","continue.scheduleFailed":"\u5B9A\u65F6\u7EE7\u7EED\u8BBE\u5B9A\u5931\u8D25","continue.invalidDelay":"\u8BF7\u586B\u5199\u6709\u6548\u7684\u5C0F\u65F6\u6216\u5206\u949F","continue.taskTitle":"\u7EE7\u7EED\u672C\u4F1A\u8BDD","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Fe]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","continue.menuAria":"Schedule a later resume","continue.schedule":"Schedule a resume","continue.hours":"Hours","continue.minutes":"Minutes","continue.set":"Set","continue.scheduling":"Scheduling\u2026","continue.retryAfter":"Use suggested time","continue.scheduled":"Scheduled","continue.scheduleFailed":"Could not schedule the resume","continue.invalidDelay":"Enter a valid hour or minute","continue.taskTitle":"Resume this conversation","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen."}});var Mr="dsh-better-effort",Ja=`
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
`;function Fr(e){if(e===void 0)return()=>{};if(e.getElementById(Mr)!==null)return()=>{};let n=e.createElement("style");return n.id=Mr,n.textContent=Ja,e.head.append(n),()=>{n.remove()}}var Br="dsh-better.layout-widths",xe=Object.freeze({sidebar:null,rightbar:null});function Gr(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function tn(e){if(e===void 0)return xe;let n;try{n=e.getItem(Br)}catch{return xe}if(n===null||n==="")return xe;let t;try{t=JSON.parse(n)}catch{return xe}if(typeof t!="object"||t===null||Array.isArray(t))return xe;let r=t;return{sidebar:Wr(r.sidebar),rightbar:Wr(r.rightbar)}}function $r(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(Br,JSON.stringify(t))}catch{}}function Wr(e){return Gr(e)?Math.round(e):null}function Ur(e){if(typeof e!="string")return xe;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:Hr(n[0]),rightbar:Hr(n[2])}}function Hr(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return Gr(t)?Math.round(t):null}function zr(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function qr(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function jr(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var Xa="[data-shell-bottom]",Za="[data-side]",Qa='[class*="_sidebarCol"]',es='[class*="_rightbarCol"]',ns=600;function ts(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function Yr(e,n){let t=ts(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of jr(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function Vr(e){return e.querySelector(Xa)?.parentElement??null}function rs(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=Ur(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??Kr(e.querySelector(Qa)),rightbar:r?null:o.rightbar??Kr(e.querySelector(es))}}function Kr(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function Jr(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,l=()=>n.defaultView,c=()=>(r!==null&&r.isConnected||(r=Vr(n)),r),u=()=>{let h=c();return h===null?null:rs(h,l())},p=h=>{let y=h?.getAttribute("data-side");return y==="sidebar"||y==="rightbar"?y:null},d=h=>{let y=u();if(y===null)return;let S=zr(h.before,y,h.side);S.sidebar===void 0&&S.rightbar===void 0||$r(t,qr(tn(t),S))},f=h=>{if(s!==null)return;let y=h.target,S=typeof y?.closest=="function"?y.closest(Za):null;if(S===null)return;let x=u();x!==null&&(s={side:p(S),before:x})},g=()=>{let h=s;if(s=null,h===null)return;let y=l()?.requestAnimationFrame;if(y===void 0){d(h);return}y.call(l(),()=>d(h))},m=()=>{if(o=null,a)return;let h=Vr(n);if(h!==null){r=h;return}if(i>=ns)return;i+=1;let y=l()?.requestAnimationFrame;y!==void 0&&(o=y.call(l(),m))};return{attach(){a=!1,i=0;let h=l();return h?.addEventListener("pointerdown",f,!0),h?.addEventListener("pointerup",g,!0),h?.addEventListener("pointercancel",g,!0),m(),()=>{a=!0,s=null,r=null,h?.removeEventListener("pointerdown",f,!0),h?.removeEventListener("pointerup",g,!0),h?.removeEventListener("pointercancel",g,!0),o!==null&&h?.cancelAnimationFrame(o),o=null}}}}var Xr="dsh-better.panel-grow",ve=Object.freeze({expandWindow:!0}),os=2;function rn(e){if(e===void 0)return ve;let n;try{n=e.getItem(Xr)}catch{return ve}if(n===null||n==="")return ve;let t;try{t=JSON.parse(n)}catch{return ve}if(typeof t!="object"||t===null||Array.isArray(t))return ve;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:ve}function Zr(e,n){if(e!==void 0)try{e.setItem(Xr,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function Qr(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=is(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function eo(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>os?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function is(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var on=require("react"),U=require("react/jsx-runtime");function as(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function to(e){let n=as(e.translate),[t,r]=(0,on.useState)(()=>e.float().float),[o,i]=(0,on.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,on.useState)(()=>e.grow().expandWindow);return(0,U.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,U.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,U.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,U.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,U.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:l=>{let c=l.target.checked;r(c),e.saveFloat({float:c})}})]}),(0,U.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,U.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,U.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,U.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:l=>{let c=l.target.checked;i(c),e.saveDismiss({dismissOnOutsideClick:c})}})]}),(0,U.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,U.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,U.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,U.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:l=>{let c=l.target.checked;s(c),e.saveGrow({expandWindow:c})}})]}),(0,U.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var ss=`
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
`,no="dsh-better/layout.css";function ro(e){let n=`style[data-plugin-css=${JSON.stringify(no)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=no,t.textContent=ss,e.head.append(t),()=>{t.remove()}}var ls="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",ds="[data-sidebar-right-panel]",us="[data-rightbar-col]",pe="data-better-panel-grow",oo="dsh-better-panel-grow",cs=`
[${pe}] { transition: none !important; }
[${pe}] [data-side] { transition: none !important; }
[${pe}] [data-dockkit-host="dock"],
[${pe}] [data-dockkit-empty],
[${pe}] [data-dockkit-divider] { transition: none !important; }
`.trim(),Hn=Symbol.for("dsh-better.panel-grow");function lo(e){let{layout:n,window:t,document:r}=e;if(io(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,l,c=!1,u=(f,g)=>{o.call(n,f,g),a=g;try{let m=r.documentElement.dataset.fullscreen==="true",h=fs(r),y=Qr({enabled:rn(e.storage).expandWindow,desktop:e.desktop,track:f,fullscreen:m||g,panelWidth:h,geometry:ao(t),growth:s});so(t,y.action),s=y.growth,y.reason==="grown"&&l===void 0?l=ps(r):y.reason==="disabled"&&(l?.(),l=void 0)}catch{}},p=()=>{i.call(n);try{let f=r.documentElement.dataset.fullscreen==="true",g=eo({desktop:e.desktop,fullscreen:f||a,geometry:ao(t),growth:s});so(t,g.action),s=g.growth}catch{}};return n.openRightbar=u,n.closeRightbar=p,Object.defineProperty(n,Hn,{value:{open:u,close:p},enumerable:!1,configurable:!0}),()=>{c||(c=!0,s=null,l?.(),l=void 0,n.openRightbar===u&&(n.openRightbar=o),n.closeRightbar===p&&(n.closeRightbar=i),io(n)?.open===u&&Reflect.deleteProperty(n,Hn))}}function io(e){let n=e[Hn];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function fs(e){let t=(e.querySelector(ls)??e.querySelector(ds))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function ao(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function so(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function ps(e){let n=e.querySelector(us)?.parentElement;if(!(!n||n.setAttribute===void 0))return gs(e),n.setAttribute(pe,""),()=>n.removeAttribute?.(pe)}function gs(e){if(e.getElementById?.(oo)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=oo,n.textContent=cs,e.head.appendChild(n))}var uo="dsh.float-dismiss",Se=Object.freeze({dismissOnOutsideClick:!0});function an(e){if(e===void 0)return Se;let n;try{n=e.getItem(uo)}catch{return Se}if(n===null||n==="")return Se;let t;try{t=JSON.parse(n)}catch{return Se}if(typeof t!="object"||t===null||Array.isArray(t))return Se;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:Se}function co(e,n){if(e!==void 0)try{e.setItem(uo,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function fo(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!Bn(e,ms)}function Bn(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var ms=["[data-dsh-float-surface]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var po="dsh-better.sidebar-float",Ee=Object.freeze({float:!0});function Ce(e){if(e===void 0)return Ee;let n;try{n=e.getItem(po)}catch{return Ee}if(n===null||n==="")return Ee;let t;try{t=JSON.parse(n)}catch{return Ee}if(typeof t!="object"||t===null||Array.isArray(t))return Ee;let r=t.float;return typeof r=="boolean"?{float:r}:Ee}function go(e,n){if(e!==void 0)try{e.setItem(po,JSON.stringify({float:n.float}))}catch{}}var yo="[data-rightbar-col]",$n="[data-sidebar-right-panel][data-sidebar-right-open]",He="data-better-floatbar",mo="dsh-better-sidebar-float",hs="[data-sidebar-right-toggle]",zn="data-dsh-float-surface",ys="[data-sidebar-right-panel]["+zn+"]",bs=`
[${He}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${He}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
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
[${He}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
`.trim(),Un=Symbol.for("dsh-better.sidebar-float");function bo(e){let{layout:n,document:t,storage:r}=e;if(ho(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=d=>{Ce(r).float&&an(r).dismissOnOutsideClick&&t.querySelector($n)!==null&&(Bn(d.target,"[data-sidebar-right-expand]")||fo(d.target)&&t.querySelector(hs)?.click?.())};t.addEventListener?.("pointerdown",s,!0);let l=(d,f)=>{let g=Ce(r).float;o.call(n,g?!1:d,f),g?ws(t):Gn(t)},c=()=>{i.call(n),Gn(t)};n.openRightbar=l,n.closeRightbar=c,Object.defineProperty(n,Un,{value:{open:l,close:c},enumerable:!1,configurable:!0});let p=t.querySelector($n);return p!==null&&Ce(r).float&&l(!1,p.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,Gn(t),t.removeEventListener?.("pointerdown",s,!0),n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===c&&(n.closeRightbar=i),ho(n)?.open===l&&Reflect.deleteProperty(n,Un))}}function ho(e){let n=e[Un];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function ws(e){let n=e.querySelector(yo)?.parentElement;n!=null&&(ks(e),n.setAttribute?.(He,""),e.querySelector($n)?.setAttribute?.(zn,""))}function Gn(e){e.querySelector(yo)?.parentElement?.removeAttribute?.(He),e.querySelector(ys)?.removeAttribute?.(zn)}function ks(e){if(e.getElementById?.(mo)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=mo,n.textContent=bs,e.head.appendChild(n))}var wo="sessionCompaction";var ko="dsh-better-compaction",qn="dshBetter_compactionStat",xs=`
.${qn} {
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

`;function xo(e){if(e===void 0)return()=>{};if(e.getElementById(ko)!==null)return()=>{};let n=e.createElement("style");return n.id=ko,n.textContent=xs,e.head.append(n),()=>{n.remove()}}var So=require("react/jsx-runtime");function vs(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function Ss(){}function vo({useProjection:e,t:n}){let r=vs((e??Ss)(wo),n);return r===null?null:(0,So.jsx)("span",{className:qn,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var jn="conversation.composer.dock",Eo="better-compaction";var Y=require("react");var sn="continue",Vn="conversation.chat.turnTail",Co="better-continue";var Es=new Set(["aborted","interrupted"]),Cs=new Set(["RATE_LIMIT","QUOTA","ACCOUNT_QUOTA"]);function Ro(e){let n=e.end?.reason,t=n?.kind,r=t!==void 0&&Es.has(t),o=n?.error?.code,i=t==="error"&&typeof o=="string"&&Cs.has(o);return!r&&!i?!1:e.latest&&!e.pending}function ln(e){let n=e?.reason?.error?.providerRetryAfterMs;return typeof n!="number"||!Number.isFinite(n)?null:Math.max(1,Math.ceil(n/6e4))*60}function To(e,n){if(!Number.isFinite(e)||!Number.isFinite(n)||e<0||n<0)return null;let t=e*3600+n*60;return t>0?t:null}function Rs(e,n,t){return{title:t,prompt:sn,timing:{kind:"after",after_seconds:n},target:{kind:"session",sessionId:e}}}function Ls(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}function Lo(e){return e instanceof Error&&e.message.trim()?e.message:typeof e=="string"&&e.trim()?e:"\u5BBF\u4E3B\u672A\u7ED9\u51FA\u539F\u56E0"}async function Ao(e,n,t,r){let o=Rs(n,t,r),i;try{i=await e.create(o)}catch(a){throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${Lo(a)}`)}if(Ls(i))throw new Error(`\u5B9A\u65F6\u7EE7\u7EED\u521B\u5EFA\u5931\u8D25\uFF1A${Lo(i.error)}`)}var Io="dsh-better-continue",Re="dshBetter_continue",Kn="dshBetter_continueRow",ge="dshBetter_continueMenu",Yn="dshBetter_continueError",dn="dshBetter_continueSchedule",Jn="dshBetter_continueScheduleFields",un="dshBetter_continueScheduleField",Be="dshBetter_continueScheduleInput",Xn="dshBetter_continueScheduleActions",me="dshBetter_continueScheduleAction",Zn="dshBetter_continueScheduleError",Qn="dshBetter_continueScheduleStatus",Ts=`
.${Kn} {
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

.${ge} {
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

.${ge}:hover:not(:disabled),
.${ge}[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${ge}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${ge}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${Yn} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}

/* Opaque on purpose: the panel floats over arbitrary transcript content. The
   skin may publish layer-2 as a translucent ground colour, so the solid twin
   pins alpha 1 while keeping the hue the skin chose. */
.${dn} {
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
  .${dn} {
    animation: none;
  }
}

.${Jn} {
  display: flex;
  gap: 8px;
}

.${un} {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  color: var(--dsw-alias-label-secondary);
}

.${Be} {
  box-sizing: border-box;
  width: 100%;
  padding: 2px 6px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
}

.${Be}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${Xn} {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.${me} {
  padding: 2px 8px;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
}

.${me}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.${me}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

.${me}:disabled {
  cursor: default;
  opacity: 0.6;
}

.${Zn} {
  color: var(--dsw-alias-state-business-primary);
}

.${Qn} {
  flex-basis: 100%;
  text-align: right;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function Po(e){if(e===void 0)return()=>{};if(e.getElementById(Io)!==null)return()=>{};let n=e.createElement("style");return n.id=Io,n.textContent=Ts,e.head.append(n),()=>{n.remove()}}var W=require("react/jsx-runtime");function As(e){return e instanceof Error?e.message:String(e)}function Is(e,n){return e.length>0&&e[e.length-1]===n}function et(){}function Oo(e){return e.trim()===""?Number.NaN:Number(e)}function Ps({t:e,hours:n=1,minutes:t=0,retryAfterSeconds:r=null,busy:o=!1,error:i=null,onHoursChange:a=()=>{},onMinutesChange:s=()=>{},onSubmit:l=()=>{},onRetryAfter:c=()=>{}}){let u=typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;return(0,W.jsxs)("div",{className:dn,"data-testid":"better-continue-schedule",role:"group","aria-label":e("continue.schedule"),children:[(0,W.jsxs)("div",{className:Jn,children:[(0,W.jsxs)("label",{className:un,children:[(0,W.jsx)("span",{children:e("continue.hours")}),(0,W.jsx)("input",{className:Be,"data-testid":"better-continue-hours",type:"number",min:"0",step:"1",value:n,"aria-label":e("continue.hours"),onChange:p=>a(Oo(p.currentTarget.value))})]}),(0,W.jsxs)("label",{className:un,children:[(0,W.jsx)("span",{children:e("continue.minutes")}),(0,W.jsx)("input",{className:Be,"data-testid":"better-continue-minutes",type:"number",min:"0",step:"1",value:t,"aria-label":e("continue.minutes"),onChange:p=>s(Oo(p.currentTarget.value))})]})]}),(0,W.jsxs)("div",{className:Xn,children:[(0,W.jsx)("button",{type:"button",className:me,"data-testid":"better-continue-schedule-submit",disabled:o,onClick:l,children:e(o?"continue.scheduling":"continue.set")}),u===null?null:(0,W.jsx)("button",{type:"button",className:me,"data-testid":"better-continue-retry-after",disabled:o,onClick:c,children:e("continue.retryAfter")})]}),i===null?null:(0,W.jsx)("span",{className:Zn,role:"alert",children:i})]})}function No({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a,scheduleContinue:s,retryAfterSeconds:l}){let c=t??et,u=r??et,p=o??et,d=c(F=>F),f=u(F=>F),g=p(F=>F),[m,h]=(0,Y.useState)(!1),[y,S]=(0,Y.useState)(null),[x,T]=(0,Y.useState)(!1),[N,H]=(0,Y.useState)(1),[E,C]=(0,Y.useState)(0),[b,A]=(0,Y.useState)(!1),[_,M]=(0,Y.useState)(null),[$,q]=(0,Y.useState)(!1),D=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{if(!x||typeof document>"u")return;let F=re=>{re.key==="Escape"&&T(!1)},ne=re=>{let le=D.current;le!==null&&re.target instanceof Node&&!le.contains(re.target)&&T(!1)};return document.addEventListener("keydown",F),document.addEventListener("pointerdown",ne),()=>{document.removeEventListener("keydown",F),document.removeEventListener("pointerdown",ne)}},[x]);let j=e!==void 0&&Is(d?.timeline.turnOrder??[],e.turn),se=(f?.pendingSubmissions?.length??0)>0||de(g?.phase);if(e===void 0||n===void 0||a===void 0||i===void 0||!Ro({end:e.end?.data,latest:j,pending:se}))return null;let K=l??ln(e.end?.data),k=typeof K=="number"&&Number.isFinite(K)&&K>0?K:null,R=s,I=()=>{h(!0),S(null),a(n).catch(F=>{h(!1),S(As(F))})},Z=()=>{T(F=>!F),M(null),q(!1)},ee=()=>{k!==null&&(H(Math.floor(k/3600)),C(Math.floor(k%3600/60)))},Ne=()=>{let F=To(N,E);if(F===null){M(i("continue.invalidDelay"));return}R===void 0||b||(A(!0),M(null),R(n,F).then(()=>{A(!1),T(!1),q(!0)}).catch(()=>{A(!1),M(i("continue.scheduleFailed"))}))};return(0,W.jsxs)("div",{className:Kn,ref:D,children:[(0,W.jsx)("button",{type:"button",className:Re,"data-testid":"better-continue",disabled:m,onClick:I,children:i(m?"continue.sending":"continue.label")}),R===void 0?null:(0,W.jsx)("button",{type:"button",className:ge,"data-testid":"better-continue-menu","aria-expanded":x,"aria-haspopup":"dialog","aria-label":i("continue.menuAria"),onClick:Z,children:"\u25BE"}),x&&R!==void 0?(0,W.jsx)(Ps,{t:i,hours:N,minutes:E,retryAfterSeconds:k,busy:b,error:_,onHoursChange:H,onMinutesChange:C,onSubmit:Ne,onRetryAfter:ee}):null,y===null?null:(0,W.jsx)("span",{className:Yn,role:"alert",children:y}),$&&!x?(0,W.jsx)("span",{className:Qn,role:"status",children:i("continue.scheduled")}):null]})}var _o="dsh-better-settings-surface",Os='[data-shortcut-modal="settings"]',Ns=`
${Os} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function Do(e){if(e===void 0)return()=>{};if(e.getElementById(_o)!==null)return()=>{};let n=e.createElement("style");return n.id=_o,n.textContent=Ns,e.head.append(n),()=>{n.remove()}}var _s="/better/api/image-path";async function Mo(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var Ds=/^(?:blob:|data:|https?:)/iu;async function nt(e,n=tt()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!Ds.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function tt(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:Mo,lookup:async e=>{try{let n=await fetch(`${_s}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function rt(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var Fo="dsh-better-image-attachment",Ge="dshBetter_imageRef",Ms=`
.${Ge} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${Ge} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${Ge} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;function Wo(e){if(e===void 0)return()=>{};if(e.getElementById(Fo)!==null)return()=>{};let n=e.createElement("style");return n.id=Fo,n.textContent=Ms,e.head.append(n),()=>n.remove()}var $e=require("react/jsx-runtime");function Ho(e){return(0,$e.jsxs)("span",{className:Ge,title:e.raw,children:[(0,$e.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,$e.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var Le=require("react/jsx-runtime"),ot="better.image.reference";function Bo(){return(0,Le.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,Le.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,Le.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,Le.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var $o="lionad.image",Fs="@",it="better.image-attachment",Ws="reference";function Hs(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function Uo(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var Bs=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function zo(e){return Bs.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function Gs(e,n){let t=zo(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function $s(e,n,t=e,r=o=>o){let o=n?.trim()||Uo(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:Gs(e,r),...zo(e)===void 0?{appearance:"file"}:{},text:Me(e),ref:JSON.stringify(i)}}function qo(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:Uo(t.path)}}function jo(e){let n=qo(e);return n===void 0?`@${e}`:Me(n.path)}function Us(e){return Promise.resolve(jo(e))}function zs(e,n){let t={source:$o,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function qs(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=$s(Hs(t,n.cwdOf(r)),e.name,t,n.translate);return zs({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,l)=>o.insertReference?.(s,l)??!1,insertText:(s,l)=>o.actions?.insertText?.(s,l)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var js=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function Vs(e=()=>!1){return{trigger:Fs,name:$o,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:jo,serialize:Us},openReference(n,t){let r=qo(t.ref);if(r===void 0||!js.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var Go=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function Ks(e){return{id:it,order:20,match(n,t){Go.lastIndex=t;let r=Go.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:it,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function Ys(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function Js(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function Xs(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:Ys(r,"conversation")?.input?.for?.(r)}catch{return}}function Vo(e,n){let t=n.pathDeps??tt(),r=!1,o=e.inject?.(["inputTriggers"],u=>{u.inputTriggers!==void 0&&u.effect(()=>{let p=u.inputTriggers.registerSource(Vs(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,p()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],u=>{let p=u.uiConversation?.userText;p!==void 0&&u.effect(()=>p.register(Ks(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:it,priority:100},Ho)),l=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:ot},Bo)),c=e.inject?.(["contextMenus"],u=>{u.contextMenus!==void 0&&u.effect(()=>u.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:p=>p.path===void 0&&/^https?:/iu.test(p.url)?[]:[{id:Ws,label:n.translate("image.reference"),icon:{key:ot},run:async()=>{await qs(p,{translate:n.translate,resolvePath:d=>nt(d,t),currentSessionId:n.currentSessionId,cwdOf:d=>Js(e,d),inputFor:d=>Xs(e,d),canInsertReference:()=>r,notify:d=>u.contextMenus.notify(d)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),l?.(),c?.()}}var at="dsh-better-link-hover",te="dshBetter_linkHover",cn="dshBetter_linkHoverAddress",Te="dshBetter_linkHoverCopy",Ko=`
.${te} {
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
.${te}::before,
.${te}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${te}::before {
  top: -20px;
}
.${te}::after {
  bottom: -20px;
}
.${te}[hidden] {
  display: none;
}
.${cn} {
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
.${Te} {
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
.${Te}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${Te}:focus-visible {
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
  .${te} {
    animation: none;
  }
}
`;function Yo(e){if(e===void 0)return()=>{};if(e.getElementById(at)!==null)return()=>{};let n=e.createElement("style");return n.id=at,n.textContent=Ko,e.head.append(n),()=>{n.remove()}}var Zs=1200,Qs=300,Jo=8,he=8,el='[data-slot="conversation.chat.flow"], [data-message-bubble]';function nl(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function tl(e,n,t){let r=Math.max(he,Math.min(e.left,t.width-he-n.width)),o=e.bottom+Jo,i=e.top-Jo-n.height,a=t.height-he*2,s;return n.height<=a&&o+n.height<=t.height-he?s=o:n.height<=a&&i>=he?s=i:s=Math.max(he,Math.min(o,t.height-he-n.height)),{left:r,top:s}}async function rl(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return ol(e,n)}function ol(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function Xo(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=Yo(e),o=null,i=null,a=null,s=null,l=null,c=null,u=()=>{c!==null&&(clearTimeout(c),c=null)},p=()=>{if(o!==null)return o;let E=e.createElement("div");E.className=te,E.setAttribute("role","tooltip"),E.hidden=!0;let C=e.createElement("span");C.className=cn;let b=e.createElement("button");return b.className=Te,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",A=>{A.preventDefault(),A.stopPropagation();let _=s?.href;_!==void 0&&rl(_,e).then(M=>{b.textContent=n.translate(M?"link.copied":"link.copyFailed"),l!==null&&clearTimeout(l),l=setTimeout(()=>{l=null,b.textContent=n.translate("link.copy")},Zs)})}),E.append(C,b),e.body.append(E),o=E,i=C,a=b,E},d=E=>{let C=p(),b=E.getBoundingClientRect(),A=C.getBoundingClientRect(),_=tl({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:A.width,height:A.height},{width:t.innerWidth,height:t.innerHeight});C.style.left=`${_.left}px`,C.style.top=`${_.top}px`},f=()=>{s=null,u(),l!==null&&(clearTimeout(l),l=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},g=(E,C)=>{let b=p();s={anchor:E,href:C},i!==null&&(i.textContent=C),b.hidden=!1,d(E)},m=E=>{if(!(E instanceof t.Element))return;let C=E.closest("a");if(C===null||C.closest(el)===null)return;let b=C.getAttribute("href");if(b!==null&&nl(b))return{anchor:C,href:b.trim()}},h=E=>o!==null&&E instanceof t.Node&&o.contains(E),y=E=>{if(h(E.target)){u();return}let C=m(E.target);C!==void 0&&(u(),g(C.anchor,C.href))},S=E=>{if(s===null)return;let C=E.relatedTarget;if(h(C)||C instanceof t.Node&&s.anchor.contains(C))return;let b=E.target;if(b instanceof t.Node){if(s.anchor.contains(b)){u(),c=setTimeout(()=>{c=null,f()},Qs);return}h(b)&&f()}},x=E=>{let C=m(E.target);C!==void 0&&g(C.anchor,C.href)},T=E=>{if(s===null)return;let C=E.relatedTarget;h(C)||C instanceof t.Node&&s.anchor.contains(C)||f()},N=E=>{E.key==="Escape"&&s!==null&&f()},H=E=>{h(E.target)||f()};return e.addEventListener("mouseover",y,!0),e.addEventListener("mouseout",S,!0),e.addEventListener("focusin",x,!0),e.addEventListener("focusout",T,!0),e.addEventListener("keydown",N,!0),e.addEventListener("scroll",H,!0),()=>{e.removeEventListener("mouseover",y,!0),e.removeEventListener("mouseout",S,!0),e.removeEventListener("focusin",x,!0),e.removeEventListener("focusout",T,!0),e.removeEventListener("keydown",N,!0),e.removeEventListener("scroll",H,!0),u(),l!==null&&(clearTimeout(l),l=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function st(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Zo(e){if(e===void 0)return;let n=st(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function il(e,n){let t=st(e.trim()),r=st(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Qo(e){let n=e.cwd,t=Zo(n)===void 0?e.workspacePath:n,r=Zo(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&il(t,e.home)?"~":r}var lt="dsh-better-session-repo",ue="data-better-repo",ce="data-better-rename",ei=`
[${ue}]::before {
  content: attr(${ue}) " /";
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
[${ce}] {
  cursor: pointer;
  /* The header is the window's drag region on desktop. A crumb left inside it
     never receives a click at all: the window manager takes the press. Told
     apart by that attribute, the crumb becomes a normal web target again, and
     the empty space around it still drags the window. */
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  [${ce}]:hover {
    /* The same fill the shell gives its own clickable crumbs, so the affordance
       reads as native rather than as a second design. */
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  }
}
`;function dt(e){if(e===void 0)return()=>{};if(e.getElementById(lt)!==null)return()=>{};let n=e.createElement("style");return n.id=lt,n.textContent=ei,e.head.append(n),()=>{n.remove()}}var al="[data-conversation-header-corner]",sl='[class*="crumbCurrent"]';function ni(e,n){let t=e.defaultView,r=e.documentElement,o=dt(e),i,a,s,l,c=!1,u=()=>{a!==void 0&&(a.nav.removeAttribute(ue),a.crumb?.removeAttribute(ce),a=void 0)},p=()=>{if(i!==void 0&&i.isConnected)return i;let x=(e.querySelector(al)?.parentElement??null)?.querySelector("nav")??void 0;return i=x,x},d=()=>{if(c)return;let y=n.sessionId(),S=y===void 0?void 0:n.repoOf(y);if(S===void 0){u();return}let x=p();if(x===void 0){u();return}x.getAttribute(ue)!==S&&x.setAttribute(ue,S);let T=x.querySelector(sl);(a?.nav!==x||a.crumb!==T)&&(a?.crumb?.removeAttribute(ce),T?.setAttribute(ce,""),a={nav:x,crumb:T})},f=()=>{if(!(c||s!==void 0||l!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,d()});return}l=setTimeout(()=>{l=void 0,d()},16)}},g=y=>{if(c||y.defaultPrevented||y.button!==0||y.metaKey||y.ctrlKey||y.shiftKey||y.altKey)return;let S=y.target;if(S===null||typeof S.closest!="function")return;let x=S.closest(`[${ue}]`);if(x===null)return;let T=x.querySelector(`[${ce}]`);if(T===null||!(S===T||T.contains(S)))return;let N=n.sessionId();if(N===void 0)return;y.preventDefault();let H=n.titleOf(N)??T.textContent??"";Promise.resolve(n.requestRename(N,H)).catch(()=>!1)},m;r!=null&&typeof MutationObserver=="function"&&(m=new MutationObserver(f),m.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",g);let h=n.observe?.(f);return d(),()=>{c||(c=!0,m?.disconnect(),e.removeEventListener("click",g),h?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),l!==void 0&&clearTimeout(l),s=void 0,l=void 0,u(),i=void 0,o())}}var ll="session.rename",dl="/rename";function gn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function pn(e,n){if(!(e===null||typeof e!="object"))return e[n]}function oi(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var fn=e=>typeof e=="string"&&e!==""?e:void 0;function ii(e){let n=oi(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function ai(e){return pn(gn(e,"sessions"),"list")}function ti(e){return pn(gn(e,"workspaces"),"list")}function ul(e){return fn(pn(pn(gn(e,"remote"),"$host"),"home"))}function ri(e,n){let r=ii(ai(e))?.byId?.[n];return r??void 0}async function cl(e,n,t){let r=gn(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=c=>c.disabled!==!0&&c.children===void 0,s=i.find(c=>c.commandId===ll&&a(c))??i.find(c=>typeof c.id=="string"&&c.id.endsWith(dl)&&a(c)),l=typeof s?.id=="string"?s.id:void 0;return l===void 0||typeof o.select!="function"?!1:(o.select(l),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function fl(e){return{sessionId:()=>We(e),repoOf:n=>{let t=ri(e,n),o=ii(ti(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Qo({cwd:fn(t?.cwd),workspacePath:fn(o?.path),home:ul(e)})},titleOf:n=>fn(ri(e,n)?.displayTitle),requestRename:(n,t)=>cl(e,n,t),observe:n=>{let t=[];for(let r of[ai(e),ti(e)]){let o=oi(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function si(e,n){return ni(n,fl(e))}function pl(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function li(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:sn}],"queue");if(pl(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var Ue=require("react");function gl(e){let n=e.name.trim();return n===""?e.id:n}function ut(e,n){if(e===void 0)return{model:n};let t=gl(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function di(e,n){let t=ut(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function ml(e){return typeof e=="string"?e:e.en??""}function mn(e,n){if(e!==void 0)try{return e(n)}catch{}return ml(n)}var z=require("react/jsx-runtime"),hl="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function yl(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${hl}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function ui(e){let n=nn(e.load),t=yl(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,z.jsx)(i,{...o}):(0,z.jsx)(bl,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function bl({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:l,resolveText:c}=e,u=wl(i),p=a??r(),d=u?.current??null,f=d===null&&u?.status==="loading",g=kl(u,d),m=p?.("trigger.fallback")??"",h=di(g,m),y=ut(g,m),S=xl(g,c),x=f?p?.("trigger.loading")??"":h,T=vl(u,d,g,p),N=T===void 0?x:`${x} \xB7 ${T}`,H=f?p?.("trigger.loading")??"":d===null?p?.("trigger.selectAria")??"":T===void 0?p?.("trigger.aria",{model:x})??"":p?.("trigger.ariaEffort",{model:x,effort:T})??"",E=()=>{t(s)},C=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,A=n.Tag,_=o.badge;return(0,z.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,z.jsxs)("button",{type:"button",className:o.trigger,"aria-label":H,"aria-haspopup":"dialog","aria-expanded":"false",title:N,disabled:l,onClick:E,children:[C===void 0?null:(0,z.jsx)(C,{className:o.triggerIcon,size:16}),(0,z.jsx)("span",{className:o.triggerLabel,"data-provider-id":d?.provider,"data-model-id":d?.model,children:f?x:(0,z.jsxs)(z.Fragment,{children:[y.provider===void 0?null:`${y.provider} `,S===void 0||_===void 0||A===void 0?null:(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(A,{className:_,tone:S.tone,children:S.text})," "]}),y.model]})}),T!==void 0&&(0,z.jsx)("span",{className:o.triggerEffort,children:T}),b===void 0?null:(0,z.jsx)(b,{className:o.chevron})]})})}function wl(e){let n=(0,Ue.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,Ue.useCallback)(()=>e?.getSnapshot(),[e]);return(0,Ue.useSyncExternalStore)(n,t)}function kl(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function xl(e,n){let t=e?.model.badge;if(t===void 0)return;let r=mn(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function vl(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function ci(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function fi(e){return{sessionId:e}}function pi(){return{via:"enter",token:""}}var ct="conversation.view",ft="settings.section",hi="tabs";var ae="chat",yi="dsh-better.tabs",ze="[data-conversation-tabs]";function bi(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function hn(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===ae||t.has(r)||(t.add(r),n.push(r));return n}function Sl(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(yi)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(hn(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(hn(Array.isArray(r.hidden)?r.hidden:[])),order:hn(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function gi(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(yi,JSON.stringify(t))}catch{}}function El(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===ae||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function wi(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===ae||r.has(i)||r.set(i,bi(o.options.label,i))}for(let o of El(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function pt(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function Cl(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===ae||t.has(o)||(t.add(o),n.push({id:o,label:bi(r.options.label,o)}))}return n}function Rl(e,n,t){let r=new Set;for(let o of Cl(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function Ll(e,n,t){let r=wi(e,n),o=pt(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let l=r.find(c=>c.label===s.label);return l===void 0?null:o.get(l.id)??null})}function Tl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function Al(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||mi(t.addedNodes,n)||mi(t.removedNodes,n))return!0;return!1}function mi(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(ze)===!0||r.querySelector?.(ze)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function Il(e){let n=e.querySelector(ze);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:Pl(a),hidden:a.hasAttribute(yn),order:a.style?.order??"",mark:s=>{s?a.setAttribute(yn,""):a.removeAttribute(yn)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function Pl(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function Ol(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function ki(e){let{ledger:n,storage:t}=e,r=e.readButtons??Il,o=e.watch??Dl,i=Sl(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,l,c=()=>{for(let p of[...s])p()},u=30;return{rows:()=>wi(n.entriesOfSlot(ct),a),setEnabled(p,d){if(p===ae)return!1;let f=a.hidden.has(p);return d===!f?!1:(d?a.hidden.delete(p):a.hidden.add(p),gi(t,a),l?.(),c(),!0)},setOrder(p){let d=hn(p);return d.length===a.order.length&&d.every((g,m)=>a.order[m]===g)?!1:(a.order=d,gi(t,a),l?.(),c(),!0)},subscribe(p){return s.add(p),()=>{s.delete(p)}},attach(p){let d=p.createElement("style");d.dataset.plugin="dsh-better",d.dataset.pluginCss=Nl,d.textContent=_l,p.head.append(d);let f=p.defaultView?.requestAnimationFrame?.bind(p.defaultView),g=p.defaultView?.cancelAnimationFrame?.bind(p.defaultView),m=f===void 0?0:u,h,y=()=>{let T=n.entriesOfSlot(ct),N=r(p);if(N===void 0||N.length===0){m>0&&f!==void 0&&(m-=1,h=f(()=>y()));return}m=u,h=void 0,Ol(N,Rl(T,a.hidden,N)),Tl(N,Ll(T,a,N))},S=n.subscribe(ct,y),x=o(p,y);return l=y,y(),()=>{S(),x(),l=void 0,h!==void 0&&g?.(h),d.remove()}}}}var Nl="dsh-better/strip.css",yn="data-dsh-better-tab-hidden",_l=`${ze} > button[${yn}] { display: none; }`;function Dl(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(ze);Al(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var Ae="data-dsh-better-tabs-row",Ml="data-dsh-better-tabs-fixed",Fl="data-dsh-better-tabs-dragging",Wl=`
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
[data-dsh-better-tabs] [data-dsh-better-tabs-row="${ae}"] {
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
`,xi="dsh-better/tabs.css";function vi(e){let n=`style[data-plugin-css=${JSON.stringify(xi)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=xi,t.textContent=Wl,e.head.append(t),()=>t.remove()}function Si(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{Ei(t,e)};r(),n=e.controller.subscribe(r)}})}function Ei(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(Hl(t,o));let a=r.rows(),s=pt(a),l=null,c=!1;for(let u of a)e.append(Bl(t,n,u,s.get(u.id),{dragStart:()=>{l=u.id,c=!1},dragOver:p=>{l!==null&&(p.preventDefault(),l!==u.id&&Gl(e,l,u.id,$l(p,gt(e,u.id)))&&(c=!0))},drop:p=>{p.preventDefault()},dragEnd:()=>{l=null,c&&r.setOrder(Ul(e)),Ei(e,n)}}));if(a.length===0){let u=t.createElement("p");u.setAttribute("data-dsh-better-tabs-empty",""),u.textContent=o.empty,e.append(u)}}function Hl(e,n){let t=e.createElement("div");t.setAttribute(Ae,ae),t.setAttribute(Ml,""),t.append(Ci(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function Bl(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(Ae,t.id),i.setAttribute("draggable","true"),i.append(Ci(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(Fl,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function Ci(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function gt(e,n){for(let t of e.querySelectorAll(`[${Ae}]`))if(t.getAttribute(Ae)===n)return t;return null}function Gl(e,n,t,r){let o=gt(e,n),i=gt(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function $l(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function Ul(e){let n=[];for(let t of e.querySelectorAll(`[${Ae}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(Ae);r!==null&&r!==ae&&n.push(r)}return n}var ye="conversation.input.overlay",Ri="settings.section",Vl="aliases",Kl=56,Yl="layout",Jl=57,Xl="alias-watcher",Li=50,Zl="skill-enhancer",Ql=Li+1,mt="conversation.input.model",ht="conversation.input.attachments",ed=-50,nd=-60,Ti="command-popup",td=-100,G="better",rd="/better/api/skill-profile",od=5e3,bn=null;function Ai(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==Ti)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var Ii={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(G,Dr),"dsh-better: locale"),e.effect(()=>Fr(n),"dsh-better: effort badge stylesheet"),e.effect(()=>xo(n),"dsh-better: compaction count stylesheet"),e.effect(()=>Po(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:Xo(n,{translate:wt(e)}),"dsh-better: link address panel"),e.effect(()=>Wo(n),"dsh-better: image attachment stylesheet"),e.effect(()=>Vo(e,{translate:wt(e),currentSessionId:()=>We(e),openPath:d=>hd(e,d)}),"dsh-better: image reference"),e.effect(()=>Do(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:si(e,n),"dsh-better: session title repository");let t=Rt(Pe()),r=wt(e),o={open:!1};e.effect(()=>{let d=Pe(),f=tn(d);e.inject?.(["layout"],h=>{Yr(h,f)});let m=(n===void 0?void 0:Jr({document:n,storage:d}))?.attach();return()=>{m?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let d,f=!1,g=e.inject?.(["layout"],m=>{let h=m.layout;if(h==null||typeof h.openRightbar!="function"||typeof h.closeRightbar!="function")return;let y=lo({layout:h,window:globalThis.window,document:n,storage:Pe(),desktop:globalThis.dshDesktop?.protocolVersion===1}),S=bo({layout:h,document:n,storage:Pe()}),x=()=>{S(),y()};f?x():d=x});return()=>{f=!0,d?.(),d=void 0,typeof g=="function"&&g()}},"dsh-better: right panel presentation"),e.effect(()=>e.slots.inject(jn,()=>e.slots.register({name:jn,id:Eo,order:-1,locale:G},vo)),"dsh-better: compaction count");let i;e.inject?.(["remote"],d=>{i=d,d.effect(()=>()=>{i=void 0},"dsh-better: schedule remote reader")});let a=()=>{let d=i?.remote?.schedule;return typeof d?.create=="function"?d:void 0},s=()=>{let d=e.locale.bind?.(G)?.("continue.taskTitle")?.trim();return d!==void 0&&d!==""?d:"\u7EE7\u7EED\u4EFB\u52A1 / Resume this conversation"};e.effect(()=>e.slots.inject(Vn,()=>bt(e.slots,{name:Vn,id:Co,order:20,locale:G,inject:(d,...f)=>({submitContinue:g=>li(e,g),get scheduleContinue(){if(a()!==void 0)return(g,m)=>{let h=a();return h===void 0?Promise.reject(new Error("schedule remote unavailable")):Ao(h,g,m,s())}},retryAfterSeconds:fd(f[0])})},No)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ye,()=>{let d={},g=Sr({load:bn,native:()=>Ai(e.slots.entries(ye),d.component),document:n});return d.component=g,e.slots.register({name:ye,id:Ti,priority:td,locale:G,inject:m=>{let h=ud(e,m);return{popup:dd(e,m),catalog:h?.groups,current:h?.current??null,selectModel:y=>e.modelDirectories?.directoryFor?.(m)?.select?.(y)}}},g)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(mt,()=>{let d={},g=ui({load:bn,native:()=>kt(e.slots.entries(mt),d.component),openPicker:m=>sd(e,m),translate:()=>ld(e),document:n});return d.component=g,e.slots.register({name:mt,priority:ed,locale:G,inject:m=>{let h=e.modelDirectories?.directoryFor?.(m),y=e.locale.resolveText;return{sessionId:m,available:!0,directory:h?.store,load:()=>{h?.load?.()},select:S=>h?.select?.(S),resolveText:S=>mn(y?.bind(e.locale),S),renderSlot:(S,x,T)=>T?.fallback??null}}},g)}),"dsh-better: composer model trigger");let l;e.inject?.(["remote.workspaceFiles"],d=>{l=d["remote.workspaceFiles"],d.effect(()=>()=>{l=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(ht,()=>{let d={},g=Ir({native:()=>kt(e.slots.entries(ht),d.component),pathOf:cd,reader:()=>l,translate:()=>e.locale.bind?.(G)});return d.component=g,e.slots.register({name:ht,priority:nd,locale:G,inject:m=>({sessionId:m,readFileDrag:id(e),phase:()=>ad(e,m)?.getSnapshot().phase})},g)}),"dsh-better: composer attachment selection");let c;e.inject?.(["inputTriggers"],d=>{c=d.inputTriggers,d.effect(()=>()=>{c=void 0},"dsh-better: alias trigger service"),d.effect(()=>d.inputTriggers.registerSource(Mt({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(f,g)=>yd(e,g)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ye,()=>{let d=Gt({store:t,bareMenuOpen:o,inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},controllerFor:f=>{let g=e.sessions.scope?.(f);if(g===void 0)return;let m=Oe(e,"inputTriggers")??c;if(m!==void 0)try{return m.sessionOf(g)}catch{return}}});return bt(e.slots,{name:ye,id:Xl,order:Li,inject:f=>({sessionId:f})},d)}),"dsh-better: alias selector watcher"),e.effect(()=>dr(n),"dsh-better: skill enhancer stylesheet");let u=pd(e);e.effect(()=>e.slots.inject(ye,()=>{let d=sr({scopeFor:f=>e.sessions.scope?.(f),inputStoreFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)?.state}catch{return}},actionsFor:f=>{let g=e.sessions.scope?.(f);if(!(g===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(g)}catch{return}},skillNamesFor:u.names,loadProfile:async(f,g)=>gd(e,f,g,await u.pathOf(f,g)),loadUsage:(f,g)=>Pi(e,f,g),translate:r,document:n});return bt(e.slots,{name:ye,id:Zl,order:Ql,inject:f=>({sessionId:f})},d)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(Ri,()=>{let d=n===void 0?void 0:Wt(n),f=Dt({store:t,translate:r}),g=yt(e.slots,{name:Ri,id:Vl,order:Kl,label:()=>e.locale.bind?.(G)?.("alias.nav")??"Skill aliases",locale:G},f);return()=>{g(),d?.()}}),"dsh-better: alias settings page");let p=ki({ledger:md(e.slots),storage:Pe()});e.effect(()=>e.slots.inject(ft,()=>{let d=globalThis.document,f=d===void 0?void 0:vi(d),g=yt(e.slots,{name:ft,id:hi,order:55,label:()=>e.locale.bind?.(G)?.("tabs.nav")??"Tabs"},()=>{let m=bd(bn);return m===null?null:Si({React:m,controller:p,copy:wd(e)})});return()=>{g(),f?.()}}),"dsh-better: tab management"),e.effect(()=>p.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=Pe(),f=n===void 0?void 0:ro(n),g=yt(e.slots,{name:"settings.section",id:Yl,order:Jl,label:()=>e.locale.bind?.(G)?.("layout.nav")??"Layout",locale:G},()=>to({float:()=>Ce(d),saveFloat:m=>go(d,m),dismiss:()=>an(d),saveDismiss:m=>co(d,m),grow:()=>rn(d),saveGrow:m=>Zr(d,m),translate:r}));return()=>{g(),f?.()}}),"dsh-better: layout settings page"),e.inject?.(["shortcuts"],d=>{d.effect(()=>_r(d.shortcuts,{currentSessionId:()=>We(e),composerMounted:()=>Or(n),focusComposer:f=>Nr(e,f)},()=>e.locale.bind?.(G)?.(Fe)??"Focus message input",f=>console.warn(`dsh-better: focus command not registered (${f})`)),"dsh-better: focus composer shortcut")})}};function id(e){return n=>Oe(e,"fileDrag")?.read?.(n)}function ad(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function kt(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function sd(e,n){if(n===void 0)return!1;let t=ci(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,fi(n),pi()),!0)}function ld(e){return e.locale?.bind?.(G)}function dd(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function ud(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function cd(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function yt(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function Ie(e){return typeof e=="object"&&e!==null?e:void 0}function fd(e){let n=Ie(e);if(n===void 0)return null;let t=Ie(n.turn)??n,r=Ie(t.end),o=Ie(r?.data),i=Ie(o?.reason),s=Ie(i?.error)?.providerRetryAfterMs;return typeof s!="number"||!Number.isFinite(s)||s<=0?null:ln({reason:{error:{providerRetryAfterMs:s}}})}function bt(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function pd(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<od)return;let s=Oe(e,"remote.skills");if(s!==void 0)try{let l=await s.list({sessionId:o});if(!l.ok){t.set(o,Date.now());return}let c=new Map(l.value.skills.map(u=>[u.name,u]));return n.set(o,c),t.delete(o),c}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function gd(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${rd}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function Pi(e,n,t){let r=e.sessions.list??Oe(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=p=>{let f=o?.projectionsBySession?.[p]?.values?.skillUsage;if(typeof f!="object"||f===null)return;let g=f.counts;return typeof g=="object"&&g!==null?g:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,l=o?.byId?.[n]?.cwd;if(typeof l!="string"||l==="")return{session:s};let c=Object.keys(o?.byId??{}).map(p=>{let d=i(p),f=o?.byId?.[p]?.cwd;return{...typeof f=="string"?{cwd:f}:{},...d===void 0?{}:{usage:d}}}),u=ur(c,l,t);return u===void 0?{session:s}:{session:s,workspace:u}}catch{return{session:0}}}function md(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function hd(e,n){let t=Oe(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(rt(n)),!0}catch{return!1}}function Pe(){try{return globalThis.localStorage}catch{return}}function Oe(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function yd(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Oe(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,l=()=>{let c=a?.getSnapshot();if(!(c===void 0||c.draft.trim()===""||!c.draft.startsWith("/"))){try{let u=c.draft.trimStart().split(/\s/u)[0]??"";if(!u.startsWith("/")||(i.track?.(u,u.length,{tier:"plain"},c.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(l,25)}};setTimeout(l,0)}catch{}}function wt(e){return(n,t)=>{try{return e.locale.bind?.(G)?.(n,t)??n}catch{return n}}}function bd(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function wd(e){let n=e.locale.bind?.(G),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function kd(e){bn=e}var xd=Ii;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
