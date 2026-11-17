window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var gn=Object.defineProperty;var ki=Object.getOwnPropertyDescriptor;var xi=Object.getOwnPropertyNames;var vi=Object.prototype.hasOwnProperty;var Si=(e,n)=>{for(var t in n)gn(e,t,{get:n[t],enumerable:!0})},Ei=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of xi(n))!vi.call(e,o)&&o!==t&&gn(e,o,{get:()=>n[o],enumerable:!(r=ki(n,o))||r.enumerable});return e};var Ri=e=>Ei(gn({},"__esModule",{value:!0}),e);var sd={};Si(sd,{boot:()=>id,clientPlugin:()=>bi,default:()=>ad,findShadowed:()=>yi,findShadowedSingle:()=>lt,readSkillUsage:()=>wi});module.exports=Ri(sd);var $e=require("react");var pt="dsh-better.skill-aliases";var pe=Object.freeze({prefix:!0,rows:Object.freeze([])});function Ci(e,n){if(e!==void 0)try{e.setItem(pt,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function Ge(e,n){return typeof e=="string"?e:n}function Li(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:Ge(t.id,`alias-${n}`)||`alias-${n}`,keyword:Ge(t.keyword,""),target:Ge(t.target,""),params:Ge(t.params,"")}}function Ti(e){if(typeof e!="object"||e===null||Array.isArray(e))return pe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:pe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let u=Li(s,a);if(u===void 0)continue;let d=u.id,l=0;for(;i.has(d);)l+=1,d=`alias-${a}-${l}`;i.add(d),o.push({...u,id:d})}return{prefix:t,rows:o}}function Ai(e){if(e===void 0)return pe;let n;try{n=e.getItem(pt)}catch{return pe}if(n===null||n==="")return pe;try{return Ti(JSON.parse(n))}catch{return pe}}function Pi(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function gt(e,n=Pi){let t=Ai(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}Ci(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,u=t.rows.map(d=>{if(d.id!==i)return d;let l={...d,...a,id:d.id};return s=l.keyword!==d.keyword||l.target!==d.target||l.params!==d.params,l});s&&o({...t,rows:u})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function mt(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function ht(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function yt(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>mt(r)&&ht(r)===t)}function bt(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(mt);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let u of o){let d=ht(u);d===r?i.push(u):d.startsWith(r)?a.push(u):d.includes(r)&&s.push(u)}return[...i,...a,...s]}function wt(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function kt(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=yt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function xt(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=yt(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function vt(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var P=require("react/jsx-runtime");function Ii(e){let{row:n,store:t,t:r}=e,o=vt(n);return(0,P.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,P.jsx)("td",{className:"dsh-better-alias-actions",children:(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function St(e){function n(){let t=(0,$e.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,$e.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,P.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,P.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,P.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,P.jsxs)("span",{children:[(0,P.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,P.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,P.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,P.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,P.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,P.jsx)("thead",{children:(0,P.jsxs)("tr",{children:[(0,P.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,P.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,P.jsx)("tbody",{children:t.rows.map(a=>(0,P.jsx)(Ii,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,P.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,P.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var mn="alias",Oi="/",Ni=-1;function Di(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function Et(e){return{trigger:Oi,name:mn,order:Ni,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:bt(r,t.query,!0).map(o=>Di(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=wt(t);return o===""?void 0:{text:o}}}}var Rt="dsh-better/aliases.css",_i=`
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
`;function Ct(e){let n=`style[data-plugin-css=${JSON.stringify(Rt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Rt,t.textContent=_i,e.head.append(t),()=>t.remove()}var ae=require("react");var Lt={draft:"",draftRev:-1,phase:"plain"};function At(e){return function(t){let r=(0,ae.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,ae.useSyncExternalStore)(u=>o===void 0?()=>{}:o.subscribe(u),()=>o===void 0?Lt:o.getSnapshot(),()=>o===void 0?Lt:o.getSnapshot()),s=(0,ae.useRef)(null);return(0,ae.useEffect)(()=>{let u=t.sessionId;if(u===void 0||a.phase!=="plain"||i===void 0)return;let d=i.menu.getSnapshot().open;if(d&&s.current===null)return;let l=hn(r,a.draft);if(d){let f=s.current;if(f!==null&&(f.draftRev!==a.draftRev||f.spanEnd!==(l?.end??-1))){let p=setTimeout(()=>{let g=o?.getSnapshot()??a,y=e.controllerFor(u);if(y===void 0||g.phase!=="plain")return;s.current=null,y.dismiss();let m=hn(e.store.getSnapshot(),g.draft);m!==void 0&&(e.bareMenuOpen.open=!0,Tt(y,m,g.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:g.draftRev,spanEnd:m.end})},80);return()=>clearTimeout(p)}return}if(s.current=null,l===void 0)return;let c=setTimeout(()=>{let f=o?.getSnapshot()??a,p=e.controllerFor(u);if(p===void 0||f.phase!=="plain"||p.menu.getSnapshot().open)return;let g=hn(e.store.getSnapshot(),f.draft);g!==void 0&&(e.bareMenuOpen.open=!0,Tt(p,g,f.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:f.draftRev,spanEnd:g.end})},80);return()=>clearTimeout(c)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function hn(e,n){return e.prefix?kt(e,n):xt(e,n)}function Tt(e,n,t){e.toggleSource(mn,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}function te(e){return e!==void 0&&e!=="plain"}var L=require("react");var Mi="[a-z0-9]+(?:-[a-z0-9]+)*",Fi=new RegExp(`^/(${Mi})(?=\\s|$)`,"u");function ge(e,n){let t=Fi.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function Pt(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var yn=/\s/u;function Wi(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&yn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!yn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function It(e,n,t){if(e==="")return;let r=ge(e,n);if(r===void 0||t.length===0)return;let i=Wi(e).slice(1);if(i.length===0)return;let a=yn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],u=a?void 0:i[i.length-1];if(s===void 0)return;let d=t.find(c=>c.slot===s.text);if(d===void 0)return;if(u===void 0)return{name:r.name,slot:d.slot,query:"",start:e.length};let l=u.text;if(!l.startsWith("--"))return{name:r.name,slot:d.slot,query:l,start:u.start}}function Bi(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function Ae(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=Bi(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function Ot(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function Nt(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||Ae(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function bn(e){return`${e.trimEnd()} `}var Hi=/\s/u;function _t(e,n){let t=ge(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!Hi.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function Mt(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function Dt(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function ze(e,n,t,r){let o=Dt(t.start,n);if(o===void 0)return;let i=Dt(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function Ft(e){return`${e} `}function Gi(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var $i=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,zi=400,Wt=200,Bt=6,qi=240,Ht={draft:"",draftRev:-1,phase:"plain"};function ji(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function jt(e){return e===void 0?void 0:$i.exec(e)?.[1]}function Ui(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var xn=240,vn=640;function Ut(e){return!Number.isFinite(e)||e<=0?vn:Math.max(xn,Math.min(vn,e-24))}function Vi(e,n){let t=Ut(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?xn:r<=80?320:r<200?480:vn;return Math.min(Math.max(o,xn),t)}function Vt(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function Ki(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=u=>{for(let d of Array.from(u.childNodes)){if(d.nodeType===3){let l=d.textContent??"",c=Math.min(o,l.length);if(c<=0)continue;if(i||(r.setStart(d,0),i=!0),r.setEnd(d,c),o-=c,o<=0)return!0;continue}if(a(d))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function Gt(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(jt(r.textContent??"")!==n)continue;let o=Ki(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function je(e){return e.defaultView?.innerWidth??0}function Kt(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function qe(e){return e.defaultView?.innerHeight??0}function $t(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let u=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(u!==void 0&&u.height>0)return{left:u.left,right:u.left,top:u.top,bottom:u.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function Yi(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function wn(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function zt(e,n,t,r){let o=Ot(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function Ji(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(Xi(e,n,o,i===n.selected))}),t.style.width=`${Sn(e)}px`,t}function Xi(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",zt(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",zt(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),u=s?.captureInsertion?.();if(s?.insertText===void 0||u===void 0)return;let d=ze(n.getDraft(),n.getOccurrences(),n.match,u.draftRev);d!==void 0&&s.insertText(bn(t.slug),d)}),o}function Zi(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");if(r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0)for(let o of n.params)t.append(Qi(e,n,o.flag,o.detail));return t.style.width=`${Sn(e)}px`,t}function Sn(e){return Math.min(320,Ut(je(e)))}function qt(e,n,t){if(t===void 0)return;let r=4,o=je(e),i=Sn(e);n.style.width=`${i}px`;let a=Kt(t,qe(e),n.offsetHeight,r);n.style.left=`${Vt(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${qe(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function Qi(e,n,t,r){let o=e.createElement("button");o.type="button",o.className="dsh-better-skill-panel-param",o.addEventListener("pointerdown",a=>a.preventDefault());let i=e.createElement("span");if(i.className="dsh-better-skill-panel-param-flag",i.textContent=t,o.append(i),r!==""){let a=e.createElement("span");a.className="dsh-better-skill-panel-param-detail",a.textContent=r,o.append(a)}return o.addEventListener("click",()=>{let a=n.getActions(),s=a?.captureInsertion?.();if(a?.insertText===void 0||s===void 0)return;let u=ze(n.getDraft(),n.getOccurrences(),n.match,s.draftRev);u!==void 0&&a.insertText(Ft(t),u)}),o}function Yt(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(w=>w.draft),u=a===void 0?void 0:a(w=>w.phase),d=a===void 0?void 0:a(w=>w.occurrences),l=(0,L.useSyncExternalStore)(w=>i===void 0?()=>{}:i.subscribe(w),()=>i===void 0?Ht:i.getSnapshot(),()=>i===void 0?Ht:i.getSnapshot()),c=s??l.draft,f=u??l.phase,[p,g]=(0,L.useState)(()=>new Set),[y,m]=(0,L.useState)(void 0),[h,R]=(0,L.useState)(void 0),[S,C]=(0,L.useState)(void 0),[N,G]=(0,L.useState)(void 0),[v,E]=(0,L.useState)(void 0),[b,O]=(0,L.useState)(void 0),[D,F]=(0,L.useState)(void 0),[$,V]=(0,L.useState)(void 0),[_,q]=(0,L.useState)(void 0);(0,L.useEffect)(()=>{if(o===void 0)return;let w=!0;return e.skillNamesFor(o).then(x=>{w&&g(x)},()=>{w&&g(new Set)}),()=>{w=!1}},[o]);let fe=ge(c,w=>p.has(w)),ee=Pt(fe,c,c.length)&&!te(f)?fe?.name:void 0,k=_t(c,w=>p.has(w)),T=k!==void 0&&!te(f)&&v!==c,A=It(c,w=>p.has(w),y?.assists??[]),J=y?.catalogs?.workflows??[],ne=A!==void 0&&J.length>0&&!te(f)&&D!==c&&!T,un=fe?.name??h;(0,L.useEffect)(()=>{if(o===void 0||un===void 0){m(void 0);return}let w=!0;return e.loadProfile(o,un).then(x=>{w&&m(x)},()=>{w&&m(void 0)}),()=>{w=!1}},[o,un]),(0,L.useEffect)(()=>{if(r===void 0||ee===void 0){C(void 0);return}let w=()=>C(Gt(r,ee));w();let x=r.defaultView;return x?.addEventListener("resize",w),()=>x?.removeEventListener("resize",w)},[r,ee,c]);let Ce=(0,L.useRef)(null),ie=(0,L.useRef)(null),We=()=>{Ce.current!==null&&clearTimeout(Ce.current),Ce.current=null},Le=()=>{ie.current!==null&&clearTimeout(ie.current),ie.current=null};(0,L.useEffect)(()=>{if(r===void 0||o===void 0)return;let w=j=>{let z=j.target;if(!(z instanceof r.defaultView.Element))return;let He=z.closest("[data-composer-text-ref]");if(He===null)return;let Z=jt(He.textContent??"");Z!==void 0&&(Le(),We(),Ce.current=setTimeout(()=>{Ce.current=null,R(Z),C(Gt(r,Z)),G(e.loadUsage(o,Z))},zi))},x=j=>{let z=j.target;z instanceof r.defaultView.Element&&z.closest("[data-composer-text-ref]")!==null&&(We(),Le(),ie.current=setTimeout(()=>{ie.current=null,R(void 0)},Wt))};return r.addEventListener("pointerover",w,!0),r.addEventListener("pointerout",x,!0),()=>{We(),Le(),r.removeEventListener("pointerover",w,!0),r.removeEventListener("pointerout",x,!0)}},[r,o]),(0,L.useEffect)(()=>{if(r===void 0||h===void 0)return;let w=x=>{x.key==="Escape"&&R(void 0)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,h]);let X=(0,L.useRef)(c);X.current=c;let Te=(0,L.useRef)(void 0);Te.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let Be=(0,L.useRef)([]);Be.current=Gi({draft:c,draftRev:l.draftRev,phase:f,occurrences:d??l.occurrences});let cn=(0,L.useRef)(void 0),fn=(0,L.useRef)(void 0);return(0,L.useEffect)(()=>{if(r===void 0||ee===void 0||S===void 0)return;let w=Ui(y?.argumentHint);if(w.length===0)return;let x=ea(r,S,w);return r.body.append(x),()=>x.remove()},[r,ee,S,y]),(0,L.useEffect)(()=>{if(r===void 0||h===void 0||T)return;let w=na(r,e,{name:h,profile:y,usage:N,box:S,sessionId:o,getActions:()=>Te.current,getDraft:()=>X.current,onEnter:Le,onLeave:()=>{We(),Le(),ie.current=setTimeout(()=>{ie.current=null,R(void 0)},Wt)}});return r.body.append(w),()=>w.remove()},[r,h,y,N,S,o,T]),(0,L.useEffect)(()=>{if(r===void 0||!T){O(void 0);return}let w=()=>O($t(r));w();let x=r.defaultView;return x?.addEventListener("resize",w),()=>x?.removeEventListener("resize",w)},[r,T,c]),(0,L.useEffect)(()=>{if(r===void 0||!T||k===void 0)return;let w=Mt(y?.params??[],k.query);if(w.length===0)return;let x=Zi(r,{name:k.name,match:k,params:w,getActions:()=>Te.current,getDraft:()=>X.current,getOccurrences:()=>Be.current});return cn.current=x,r.body.append(x),qt(r,x,b),()=>{cn.current=void 0,x.remove()}},[r,T,k,y,b]),(0,L.useEffect)(()=>{if(r===void 0||!T)return;let w=x=>{x.key==="Escape"&&E(X.current)};return r.addEventListener("keydown",w),()=>r.removeEventListener("keydown",w)},[r,T]),(0,L.useEffect)(()=>{if(r===void 0||!T)return;let w=x=>{let j=cn.current,z=x.target;j!==void 0&&z instanceof Node&&j.contains(z)||E(X.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,T]),(0,L.useEffect)(()=>{if(r===void 0||!ne){V(void 0);return}let w=()=>V($t(r));w();let x=r.defaultView;return x?.addEventListener("resize",w),()=>x?.removeEventListener("resize",w)},[r,ne,c]),(0,L.useEffect)(()=>{q(void 0)},[A?.query]),(0,L.useEffect)(()=>{if(r===void 0||!ne||A===void 0)return;let w=Ae(J,A.query);if(w.length===0)return;let x=Ji(r,{name:A.name,slot:A.slot,match:A,entries:w,selected:wn(_,w.length)??0,getActions:()=>Te.current,getDraft:()=>X.current,getOccurrences:()=>Be.current});return fn.current=x,r.body.append(x),qt(r,x,$),()=>{fn.current=void 0,x.remove()}},[r,ne,A,J,_,$]),(0,L.useEffect)(()=>{if(r===void 0||!ne)return;let w=x=>{if(x.key==="Escape"){F(X.current);return}if(x.key!=="ArrowUp"&&x.key!=="ArrowDown"&&x.key!=="Enter"&&x.key!=="Tab"||x.key==="Tab"&&x.shiftKey)return;let j=Nt(x.key,J,A?.query??"",x.isComposing);if(j==="pass")return;if(x.preventDefault(),x.stopPropagation(),j==="insert"){let Z=Ae(J,A?.query??""),dt=wn(_,Z.length),ut=dt===void 0?void 0:Z[dt];if(ut===void 0||A===void 0)return;let pn=Te.current,ct=pn?.captureInsertion?.();if(pn?.insertText===void 0||ct===void 0)return;let ft=ze(X.current,Be.current,A,ct.draftRev);if(ft===void 0)return;pn.insertText(bn(ut.slug),ft);return}let z=Ae(J,A?.query??"").length,He=x.key==="ArrowUp"?"up":"down";q(Z=>Yi(wn(Z,z),z,He))};return r.addEventListener("keydown",w,!0),()=>r.removeEventListener("keydown",w,!0)},[r,ne,A,J,_]),(0,L.useEffect)(()=>{if(r===void 0||!ne)return;let w=x=>{let j=fn.current,z=x.target;j!==void 0&&z instanceof Node&&j.contains(z)||F(X.current)};return r.addEventListener("pointerdown",w,!0),()=>r.removeEventListener("pointerdown",w,!0)},[r,ne]),null}}function ea(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+Bt>je(e)-qi;return r.style.left=`${o?n.left:n.right+Bt}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function na(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let l=e.createElement("div");l.className="dsh-better-skill-panel-desc",l.textContent=i,l.title=i,r.append(l)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let l=e.createElement("div");l.className="dsh-better-skill-panel-section",l.append(kn(e,n.translate("skill.metadata")));for(let c of s){let f=e.createElement("div");f.textContent=`${c}: ${a[c]??""}`,l.append(f)}r.append(l)}let u=t.profile?.path;if(u!==void 0&&u!==""){r.append(kn(e,n.translate("skill.path")));let l=e.createElement("div");l.className="dsh-better-skill-panel-path",l.textContent=u,r.append(l)}if(t.usage!==void 0){let l=e.createElement("div");l.className="dsh-better-skill-panel-counts",l.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(l.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(l)}let d=t.profile?.params??[];if(d.length>0&&t.getActions()?.insertText!==void 0){r.append(kn(e,n.translate("skill.params")));for(let l of d)r.append(ta(e,n,t,l.flag,l.detail))}{let c=je(e),f=Vi(i?.length??0,c);if(r.style.width=`${f}px`,t.box!==void 0){let p=Kt(t.box,qe(e),r.offsetHeight,4);r.style.left=`${Vt(p.left,f,c,12)}px`,p.anchor==="above"?(r.style.bottom=`${qe(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${p.top}px`,r.style.bottom="")}}return r}function kn(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function ta(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let u=s.captureInsertion();s.insertText(ji(t.getDraft(),r),u)}),i}var Jt="dsh-better/skill-enhancer.css",ra=`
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
`;function Xt(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(Jt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Jt,t.textContent=ra,e.head.append(t),()=>t.remove()}function Zt(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var I=require("react");var oa="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function Qt(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${oa}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function En(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function er(e,n){let t=En(e,n)?.efforts;return t===void 0?[]:[...t]}function nr(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function ia(e){return e.length>1}function tr(e){return ia(e)?e:[]}var K=require("react/jsx-runtime");function Ue(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function aa(e,n){let t=Ue(e);return tr(t===void 0?[]:er(n??[],t))}function rr({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:u,t:d}){let l=aa(e,t),c=i.IconCheckOutlineRegular;return(0,K.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:u,children:[(0,K.jsxs)("span",{className:o.label,children:[(0,K.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,K.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,K.jsx)("span",{className:o.detail,children:e.detail}),l.length>0&&(0,K.jsx)("span",{className:o.badges,role:"group","aria-label":d?.("listbox.aria")??"",children:l.map(f=>(0,K.jsx)("button",{type:"button",className:f.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:f.description??f.name,onClick:p=>{p.stopPropagation(),s(f.id)},children:f.name},f.id))}),e.active===!0&&l.length===0&&(0,K.jsx)("span",{className:o.check,children:c===void 0?null:(0,K.jsx)(c,{})})]})}function Ve(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function Ke(e){let n=Ve(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function or(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):Ve(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var Rn=new WeakSet;async function ir(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||Rn.has(e))return;Rn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:sa(i)})}finally{Rn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function sa(e){return e instanceof Error?e.message:String(e)}var la="@deepseek-ai/dsh-client-ui-primitives";function Ye(e){if(e===null)return{};let n;try{n=e(la)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=m=>typeof m=="function"||typeof m=="object"&&m!==null,o=m=>{let h=t[m];return r(h)?h:void 0},i=m=>{let h=t[m];return typeof h=="function"?h:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let u=o("MenuGroup");u!==void 0&&(a.MenuGroup=u);let d=o("IconCheckOutlineRegular");d!==void 0&&(a.IconCheckOutlineRegular=d);let l=o("IconDataOutlineRegular");l!==void 0&&(a.IconDataOutlineRegular=l);let c=o("IconChevronDownOutlineRegular");c!==void 0&&(a.IconChevronDownOutlineRegular=c);let f=o("Tag");f!==void 0&&(a.Tag=f);let p=i("useAnchoredMaxHeight");p!==void 0&&(a.useAnchoredMaxHeight=p);let g=i("observeStickyMenuGroups");g!==void 0&&(a.observeStickyMenuGroups=g);let y=i("rankByName");return y!==void 0&&(a.rankByName=y),a}function da(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function ua(e,n){return da(e.group).some(t=>t.includes(n))}function ca(e,n,t,r){return t==="fuzzy-label"?or(e,n,r):Ke(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function ar(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return Ke(e);let i=ca(e,o,t,r),a=new Set(i),s=Ke(e).filter(u=>!a.has(u)&&ua(u,o));return[...i,...s]}var M=require("react/jsx-runtime"),ur="model",sr=320;function fa(e){return e.command!==ur||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function pa(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var ga={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function cr(e){let n=Ye(e.load);function t(r){let o=r.popup,i=o?.state??ga,a=(0,I.useCallback)(l=>i.subscribe(l),[i]),s=(0,I.useCallback)(()=>i.getSnapshot(),[i]),u=(0,I.useSyncExternalStore)(a,s),d=e.native();return o===void 0||d===void 0?null:!fa(u)||o.settle===void 0?(0,M.jsx)(d,{...r}):(0,M.jsx)(ma,{popup:o,state:u,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function ma({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let u=(0,I.useRef)(null),d=(0,I.useRef)(null),l=(0,I.useRef)(null),c=(0,I.useMemo)(()=>Qt(o),[o]),f=n.searchMode,p=(0,I.useMemo)(()=>ar(n.options,n.search,f,r.rankByName),[n.options,n.search,f,r.rankByName]),g=(0,I.useMemo)(()=>Ve(p),[p]),[y,m]=(0,I.useState)({}),[h,R]=(0,I.useState)(()=>lr(p));(0,I.useEffect)(()=>{R(lr(p))},[n.search,n.options]);let S=dr(p,h),C=ha(r,u,n);(0,I.useEffect)(()=>{let k=l.current;if(!(k===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(k)},[r.observeStickyMenuGroups,n.open,n.status,g]),(0,I.useEffect)(()=>{u.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[S,p]),(0,I.useEffect)(()=>{if(!n.open)return;let k=T=>{let A=u.current;A!==null&&T.target instanceof Node&&A.contains(T.target)||e.dismiss()};return o?.addEventListener("pointerdown",k,!0),()=>{o?.removeEventListener("pointerdown",k,!0)}},[o,e,n.open]),(0,I.useEffect)(()=>{n.open&&(pa(o?.defaultView?.navigator)||d.current?.focus())},[o,n.open]);let N=(0,I.useCallback)((k,T)=>{if(T===void 0||s===void 0){e.settle?.(e.binding,k);return}let A=Ue(k);if(A===void 0){e.settle?.(e.binding,k);return}ir(e,()=>s({...A,reasoningEffort:T}))},[e,s]),G=(0,I.useCallback)(k=>{let T=Ue(k);if(T===void 0)return;let A=En(i??[],T);return nr(A?.efforts??[],{remembered:y[k.id],isCurrent:a?.provider===T.provider&&a?.model===T.model,currentEffort:a?.reasoningEffort,defaultEffort:A?.defaultEffort})},[i,a,y]),v=(0,I.useCallback)(k=>{N(k,G(k))},[G,N]),E=(0,I.useCallback)((k,T)=>{m(A=>({...A,[k.id]:T})),N(k,T)},[N]),b=(0,I.useCallback)(()=>{let k=p[S];k!==void 0&&v(k)},[S,v,p]),O=(0,I.useCallback)(k=>{p.length!==0&&R(T=>(dr(p,T)+k+p.length)%p.length)},[p]),D=k=>{switch(k.key){case"ArrowDown":k.preventDefault(),O(1);return;case"ArrowUp":k.preventDefault(),O(-1);return;case"Enter":k.preventDefault(),b();return;case"Tab":if(!k.shiftKey&&p.length===0)return;k.preventDefault(),k.shiftKey?e.dismiss({focusComposer:!0}):b();return;case"Escape":k.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(c===void 0)return null;let F=n.searchLabels?.placeholder??t?.("search.placeholder")??"",$=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,V=(k,T)=>(0,M.jsx)(rr,{option:k,active:T===S,catalog:i,pointed:T===S?G(k):void 0,classes:c,primitives:r,onChoose:()=>{v(k)},onPickEffort:A=>{E(k,A)},onHover:()=>{R(T)},t},k.id),_=0,q=g.map(({group:k,rows:T})=>{let A=T.map(J=>V(J,_++));return k===void 0?(0,M.jsx)(I.Fragment,{children:A},"ungrouped"):r.MenuGroup===void 0?(0,M.jsx)(I.Fragment,{children:A},`group:${k.name}`):(0,M.jsx)(r.MenuGroup,{label:k.label,children:A},`group:${k.name}`)}),fe=(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("input",{ref:d,className:c.search,type:"text",placeholder:F,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:k=>{e.setSearch(k.currentTarget.value)}}),n.submitting&&(0,M.jsx)("div",{className:c.status,children:t?.("status.applying")??""}),!n.submitting&&p.length===0&&(0,M.jsx)("div",{className:c.status,children:$}),p.length>0&&(0,M.jsx)("div",{ref:l,role:"listbox","aria-label":t?.("listbox.aria")??"",className:c.viewport,children:q})]}),ee={className:c.card,style:{maxHeight:C},"aria-label":t?.("overlay.aria")??ur,onKeyDown:D};return r.MenuSurface===void 0?(0,M.jsx)("div",{ref:u,...ee,children:fe}):(0,M.jsx)(r.MenuSurface,{ref:u,...ee,children:fe})}function lr(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function dr(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function ha(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?sr:r(n,sr,t)}var U=require("react");var ya=/\s/u;function Pe(e){return ya.test(e)?`@"${e}"`:`@${e}`}var Cn="application/x-dsh-composer+json";var ba=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function fr(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function pr(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,u=s.path;typeof u!="string"||u===""||i.push({path:u,name:typeof s.name=="string"&&s.name!==""?s.name:Tn(u),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function Ln(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function gr(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=wa(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function wa(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&ka(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function ka(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function mr(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return ba[n[1]?.toLowerCase()??""]}function Tn(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function hr(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var me=require("react/jsx-runtime"),xa="data-dsh-better-attach-item",va="data-dsh-better-attach-selected",Sa=4500,Ea=new Set(["a","c","x","insert"]),Ra=new Set(["meta","control","shift","alt","altgraph","capslock","os"]);function br(e){function n(t){let r=e.native();return r===void 0?null:(0,me.jsx)(Ca,{native:r,props:t,deps:e})}return n}function Ca({native:e,props:n,deps:t}){let r=(0,U.useRef)(null),[o,i]=(0,U.useState)(!1),[a,s]=(0,U.useState)(null),u=(n.attachments??[]).length>0,d=(0,U.useRef)(n);d.current=n;let l=(0,U.useRef)(o);l.current=o;let c=(p,g)=>n.t?.(p,g)??t.translate()?.(p,g)??"",f=(0,U.useRef)(c);return f.current=c,(0,U.useEffect)(()=>{let p=r.current;if(p===null)return;let g=p.querySelector('[role="group"]');if(g!==null)for(let y of Array.from(g.children)){if(!(y instanceof HTMLElement))continue;y.toggleAttribute(xa,!0);let m=Pa(y);m!==null&&m.toggleAttribute(va,o)}},[o,n.attachments]),(0,U.useEffect)(()=>{if(a===null)return;let p=globalThis.setTimeout(()=>{s(null)},Sa);return()=>{globalThis.clearTimeout(p)}},[a]),(0,U.useEffect)(()=>{let p=r.current;if(p===null)return;let g=p.closest("[data-composer-card]");if(!(g instanceof HTMLElement))return;let y=g.ownerDocument,m=b=>(b instanceof Element?b:b instanceof Node?b.parentElement:null)?.closest("[contenteditable]")??null,h=()=>{l.current&&i(!1)},R=()=>{let b=g.ownerDocument.getSelection();return b!==null&&!b.isCollapsed&&b.toString()!==""},S=b=>b instanceof Node&&g.contains(b),C=b=>{let O=b.key.toLowerCase();if(Ra.has(O))return;let D=b.metaKey||b.ctrlKey;if(D&&!b.altKey&&O==="a"){S(b.target)&&m(b.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(D&&!b.altKey&&O==="c"&&l.current&&S(b.target)&&!R()){b.preventDefault(),Ta(d.current,t,s,f.current);return}D&&!b.altKey&&Ea.has(O)||h()},N=()=>{h()},G=b=>{let D=d.current.attachments??[],F=b.clipboardData;if(!l.current||D.length===0||F===null)return;let $=[],V=[];for(let _ of D){let q=t.pathOf(_.file);if(q===""){V.push(_.file.name);continue}$.push({path:q,name:_.file.name,type:_.file.type,kind:_.kind})}if($.length>0){let _=F.getData("text/plain");F.setData(Cn,fr({text:_,attachments:$})),F.setData("text/plain",Ln(_,$.map(q=>q.path)))}V.length>0&&s(f.current("attach.copySkipped",{count:String(V.length)}))},v=b=>{let O=b.clipboardData;if(O===null||m(b.target)===null||Array.from(O.types).includes("Files"))return;let D=()=>d.current,F=pr(O.getData(Cn)),$=F===void 0?gr(O.getData("text/plain")):void 0;if(F===void 0&&$===void 0)return;let V=La(d.current.phase?.(),f.current);if(V!==void 0){b.preventDefault(),b.stopPropagation(),s(V);return}if(b.preventDefault(),b.stopPropagation(),h(),F!==void 0){yr(F,D,t,s,f.current);return}$!==void 0&&yr({text:$.text,attachments:$.paths.map(_=>{let q=mr(_)??"";return{path:_,name:Tn(_),type:q,kind:q===""?"file":"image"}})},D,t,s,f.current)};y.addEventListener("keydown",C,!0),g.addEventListener("paste",v,!0);let E=b=>{let O=b.relatedTarget;O instanceof Node&&g.contains(O)||h()};return g.addEventListener("focusout",E),y.addEventListener("copy",G),y.addEventListener("pointerdown",N,!0),()=>{y.removeEventListener("keydown",C,!0),y.removeEventListener("copy",G),g.removeEventListener("paste",v,!0),g.removeEventListener("focusout",E),y.removeEventListener("pointerdown",N,!0)}},[t]),(0,me.jsxs)("div",{ref:r,className:u?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,me.jsx)(e,{...n}),a!==null&&(0,me.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function La(e,n){return te(e)?n("attach.pasteBusy"):void 0}function Ta(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let u=n.pathOf(s.file);u===""?a+=1:i.push(u)}i.length>0&&globalThis.navigator?.clipboard?.writeText(Ln("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function yr(e,n,t,r,o){let i=n();if(An(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){An(i,e.attachments.map(l=>l.path).join(`
`));return}let u=(i.attachments??[]).map(l=>t.pathOf(l.file)).filter(l=>l!==""),{accepted:d}=hr(e.attachments,u);d.length!==0&&(async()=>{let l=[],c=[],f=0;for(let g of d){let y=await Aa(a,s,g);y.kind==="file"?l.push(y.file):y.kind==="mention"?c.push(y.mention):f+=1}let p=n();c.length>0&&An(p,c.join(" ")),l.length>0&&p.onAddFiles?.(l),f>0&&r(o("attach.pasteMissing",{count:String(f)})),c.length>0&&r(o("attach.pasteReferenced",{count:String(c.length)}))})()}function An(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function Aa(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Pe(t.path)}:{kind:"missing"}}function Pa(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}var Ia="better.focusComposer",Oa=Object.freeze(["focus input","focus composer","message input"]),Ie="command.focusComposer",Na=Object.freeze(["page","editable","terminal"]),Da=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),_a="[data-composer-input], [role='textbox'][aria-multiline='true']";function kr(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(_a)!=null}function Pn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var wr=e=>typeof e=="string"&&e!==""?e:void 0;function Oe(e){let t=Pn(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return wr(t.key);let r=Pn(e,"sessions");return wr(r?.list?.getSnapshot?.()?.current)}function xr(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=Pn(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function Ma(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Fa(e,n){return{id:Ia,label:n,aliases:Oa,defaults:Da,regions:Na,modals:[],resolve:Ma(e)}}function vr(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Fa(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var Sr=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Ie]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","image.reference":"\u5F15\u7528\u8DEF\u5F84","image.label":"\u56FE\u7247","image.noPath":"\u8FD9\u5F20\u56FE\u7247\u6CA1\u6709\u53EF\u5F15\u7528\u7684\u672C\u5730\u8DEF\u5F84","image.noSession":"\u5F53\u524D\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","image.failed":"\u5F15\u7528\u56FE\u7247\u8DEF\u5F84\u5931\u8D25","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.float":"\u53F3\u4FA7\u680F\u4EE5\u6D6E\u7A97\u6253\u5F00","layout.floatHint":"\u6D6E\u5728\u5BF9\u8BDD\u4E4B\u4E0A\uFF0C\u4E0D\u6324\u538B\u6B63\u6587\uFF0C\u4E5F\u4E0D\u6539\u53D8\u7A97\u53E3\u5927\u5C0F\u3002\u5173\u6389\u540E\u56DE\u5230\u539F\u751F\u5206\u680F\u3002","layout.dismiss":"\u70B9\u51FB\u6D6E\u7A97\u5916\u90E8\u6536\u8D77","layout.dismissHint":"\u53F3\u4FA7\u680F\u4E0E\u7EC8\u7AEF\u5171\u7528\u8FD9\u6761\u89C4\u5219\uFF1B\u70B9\u8FDB\u53E6\u4E00\u4E2A\u6D6E\u7A97\u4E0D\u7B97\u5916\u90E8\u3002","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u53EA\u5728\u6D6E\u7A97\u5173\u95ED\u65F6\u751F\u6548\uFF1B\u9700\u8981\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\uFF0C\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Ie]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","image.reference":"Reference image path","image.label":"Image","image.noPath":"This image has no local path to reference","image.noSession":"No composer is available to receive the path","image.failed":"Could not reference the image path","layout.nav":"Layout","layout.heading":"Layout","layout.float":"Open the right panel as a floating card","layout.floatHint":"Floats over the conversation: the transcript keeps its width and the window keeps its size. Turn it off to return to the native column.","layout.dismiss":"Collapse a floating window on an outside click","layout.dismissHint":"Shared by the right panel and the terminal; clicking another floating window does not count as outside.","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Applies only while the floating card is off: desktop, normal panel presentation, and room on the right of the screen."}});var Er="dsh-better-effort",Wa=`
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
`;function Rr(e){if(e===void 0)return()=>{};if(e.getElementById(Er)!==null)return()=>{};let n=e.createElement("style");return n.id=Er,n.textContent=Wa,e.head.append(n),()=>{n.remove()}}var Tr="dsh-better.layout-widths",he=Object.freeze({sidebar:null,rightbar:null});function Ar(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function Je(e){if(e===void 0)return he;let n;try{n=e.getItem(Tr)}catch{return he}if(n===null||n==="")return he;let t;try{t=JSON.parse(n)}catch{return he}if(typeof t!="object"||t===null||Array.isArray(t))return he;let r=t;return{sidebar:Cr(r.sidebar),rightbar:Cr(r.rightbar)}}function Pr(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(Tr,JSON.stringify(t))}catch{}}function Cr(e){return Ar(e)?Math.round(e):null}function Ir(e){if(typeof e!="string")return he;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:Lr(n[0]),rightbar:Lr(n[2])}}function Lr(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return Ar(t)?Math.round(t):null}function Or(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function Nr(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function Dr(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var Ba="[data-shell-bottom]",Ha="[data-side]",Ga="data-better-floatbar",$a="[data-sidebar-right-panel]",za='[class*="_sidebarCol"]',qa='[class*="_rightbarCol"]',ja=600;function Ua(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function Mr(e,n){let t=Ua(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of Dr(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function _r(e){return e.querySelector(Ba)?.parentElement??null}function Va(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=Ir(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??In(e.querySelector(za)),rightbar:Ka(e)??(r?null:o.rightbar??In(e.querySelector(qa)))}}function Ka(e){return e.hasAttribute(Ga)?In(e.querySelector($a)):null}function In(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function Fr(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,u=()=>n.defaultView,d=()=>(r!==null&&r.isConnected||(r=_r(n)),r),l=()=>{let m=d();return m===null?null:Va(m,u())},c=m=>{let h=m?.getAttribute("data-side");return h==="sidebar"||h==="rightbar"?h:null},f=m=>{let h=l();if(h===null)return;let R=Or(m.before,h,m.side);R.sidebar===void 0&&R.rightbar===void 0||Pr(t,Nr(Je(t),R))},p=m=>{if(s!==null)return;let h=m.target,R=typeof h?.closest=="function"?h.closest(Ha):null;if(R===null)return;let S=l();S!==null&&(s={side:c(R),before:S})},g=()=>{let m=s;if(s=null,m===null)return;let h=u()?.requestAnimationFrame;if(h===void 0){f(m);return}h.call(u(),()=>f(m))},y=()=>{if(o=null,a)return;let m=_r(n);if(m!==null){r=m;return}if(i>=ja)return;i+=1;let h=u()?.requestAnimationFrame;h!==void 0&&(o=h.call(u(),y))};return{attach(){a=!1,i=0;let m=u();return m?.addEventListener("pointerdown",p,!0),m?.addEventListener("pointerup",g,!0),m?.addEventListener("pointercancel",g,!0),y(),()=>{a=!0,s=null,r=null,m?.removeEventListener("pointerdown",p,!0),m?.removeEventListener("pointerup",g,!0),m?.removeEventListener("pointercancel",g,!0),o!==null&&m?.cancelAnimationFrame(o),o=null}}}}var Wr="dsh-better.panel-grow",ye=Object.freeze({expandWindow:!0}),Ya=2;function Xe(e){if(e===void 0)return ye;let n;try{n=e.getItem(Wr)}catch{return ye}if(n===null||n==="")return ye;let t;try{t=JSON.parse(n)}catch{return ye}if(typeof t!="object"||t===null||Array.isArray(t))return ye;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:ye}function Br(e,n){if(e!==void 0)try{e.setItem(Wr,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function Hr(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=Ja(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function Gr(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>Ya?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function Ja(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var Ze=require("react"),W=require("react/jsx-runtime");function Xa(e){return{heading:e("layout.heading"),floatRow:e("layout.float"),floatHint:e("layout.floatHint"),dismissRow:e("layout.dismiss"),dismissHint:e("layout.dismissHint"),growRow:e("layout.expandWindow"),growHint:e("layout.expandWindowHint")}}function zr(e){let n=Xa(e.translate),[t,r]=(0,Ze.useState)(()=>e.float().float),[o,i]=(0,Ze.useState)(()=>e.dismiss().dismissOnOutsideClick),[a,s]=(0,Ze.useState)(()=>e.grow().expandWindow);return(0,W.jsxs)("section",{className:"dsh-better-layout-page","data-testid":"layout-section",children:[(0,W.jsx)("h2",{className:"dsh-better-layout-heading",children:n.heading}),(0,W.jsxs)("label",{className:"dsh-better-layout-row",children:[(0,W.jsx)("span",{className:"dsh-better-layout-title",children:n.floatRow}),(0,W.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"sidebar-float-switch",checked:t,onChange:u=>{let d=u.target.checked;r(d),e.saveFloat({float:d})}})]}),(0,W.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"sidebar-float-hint",children:n.floatHint}),(0,W.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,W.jsx)("span",{className:"dsh-better-layout-title",children:n.dismissRow}),(0,W.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"float-dismiss-switch",disabled:!t,checked:o,onChange:u=>{let d=u.target.checked;i(d),e.saveDismiss({dismissOnOutsideClick:d})}})]}),(0,W.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"float-dismiss-hint",children:n.dismissHint}),(0,W.jsxs)("label",{className:"dsh-better-layout-row","data-disabled":t?void 0:!0,children:[(0,W.jsx)("span",{className:"dsh-better-layout-title",children:n.growRow}),(0,W.jsx)("input",{type:"checkbox",className:"dsh-better-layout-switch","data-testid":"panel-grow-switch",disabled:t,checked:a,onChange:u=>{let d=u.target.checked;s(d),e.saveGrow({expandWindow:d})}})]}),(0,W.jsx)("p",{className:"dsh-better-layout-hint","data-testid":"panel-grow-hint",children:n.growHint})]})}var Za=`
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
`,$r="dsh-better/layout.css";function qr(e){let n=`style[data-plugin-css=${JSON.stringify($r)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=$r,t.textContent=Za,e.head.append(t),()=>{t.remove()}}var Qa="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",es="[data-sidebar-right-panel]",ns="[data-rightbar-col]",se="data-better-panel-grow",jr="dsh-better-panel-grow",ts=`
[${se}] { transition: none !important; }
[${se}] [data-side] { transition: none !important; }
[${se}] [data-dockkit-host="dock"],
[${se}] [data-dockkit-empty],
[${se}] [data-dockkit-divider] { transition: none !important; }
`.trim(),On=Symbol.for("dsh-better.panel-grow");function Yr(e){let{layout:n,window:t,document:r}=e;if(Ur(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,u,d=!1,l=(p,g)=>{o.call(n,p,g),a=g;try{let y=r.documentElement.dataset.fullscreen==="true",m=rs(r),h=Hr({enabled:Xe(e.storage).expandWindow,desktop:e.desktop,track:p,fullscreen:y||g,panelWidth:m,geometry:Vr(t),growth:s});Kr(t,h.action),s=h.growth,h.reason==="grown"&&u===void 0?u=os(r):h.reason==="disabled"&&(u?.(),u=void 0)}catch{}},c=()=>{i.call(n);try{let p=r.documentElement.dataset.fullscreen==="true",g=Gr({desktop:e.desktop,fullscreen:p||a,geometry:Vr(t),growth:s});Kr(t,g.action),s=g.growth}catch{}};return n.openRightbar=l,n.closeRightbar=c,Object.defineProperty(n,On,{value:{open:l,close:c},enumerable:!1,configurable:!0}),()=>{d||(d=!0,s=null,u?.(),u=void 0,n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===c&&(n.closeRightbar=i),Ur(n)?.open===l&&Reflect.deleteProperty(n,On))}}function Ur(e){let n=e[On];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function rs(e){let t=(e.querySelector(Qa)??e.querySelector(es))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function Vr(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function Kr(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function os(e){let n=e.querySelector(ns)?.parentElement;if(!(!n||n.setAttribute===void 0))return is(e),n.setAttribute(se,""),()=>n.removeAttribute?.(se)}function is(e){if(e.getElementById?.(jr)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=jr,n.textContent=ts,e.head.appendChild(n))}var Zr="dsh.float-dismiss",be=Object.freeze({dismissOnOutsideClick:!0});function Qe(e){if(e===void 0)return be;let n;try{n=e.getItem(Zr)}catch{return be}if(n===null||n==="")return be;let t;try{t=JSON.parse(n)}catch{return be}if(typeof t!="object"||t===null||Array.isArray(t))return be;let r=t.dismissOnOutsideClick;return typeof r=="boolean"?{dismissOnOutsideClick:r}:be}function Qr(e,n){if(e!==void 0)try{e.setItem(Zr,JSON.stringify({dismissOnOutsideClick:n.dismissOnOutsideClick}))}catch{}}function eo(e){let n=e;return n===null||typeof n!="object"||typeof n.closest!="function"?!1:!Nn(e,as)}function Nn(e,n){let t=e;return t===null||typeof t!="object"||typeof t.closest!="function"?!1:t.closest(n)!==null}var Jr=['[role="menu"]','[role="listbox"]','[role="dialog"]','[aria-modal="true"]',"[data-shortcut-modal]",'[data-popup-open="true"]'].join(",");function Xr(e){let n=e;return n===null||typeof n!="object"||n.hidden===!0||typeof n.getAttribute=="function"&&n.getAttribute("aria-hidden")==="true"?!1:typeof n.checkVisibility=="function"?n.checkVisibility():typeof n.getClientRects=="function"?n.getClientRects().length>0:!0}function no(e){if(typeof e.querySelectorAll=="function")return Array.from(e.querySelectorAll(Jr)).some(Xr);let n=e.querySelector(Jr);return n!==null&&Xr(n)}var as=["[data-dsh-float-surface]","[data-side]",'[role="menu"]','[role="listbox"]','[role="dialog"]','[role="tooltip"]','[aria-modal="true"]','[data-popup-open="true"]',"[data-shortcut-modal]"].join(",");var to="dsh-better.sidebar-float",we=Object.freeze({float:!0});function le(e){if(e===void 0)return we;let n;try{n=e.getItem(to)}catch{return we}if(n===null||n==="")return we;let t;try{t=JSON.parse(n)}catch{return we}if(typeof t!="object"||t===null||Array.isArray(t))return we;let r=t.float;return typeof r=="boolean"?{float:r}:we}function ro(e,n){if(e!==void 0)try{e.setItem(to,JSON.stringify({float:n.float}))}catch{}}var so="[data-rightbar-col]",en="[data-sidebar-right-panel][data-sidebar-right-open]",Ne="data-better-floatbar",oo="dsh-better-sidebar-float",io="[data-sidebar-right-toggle]",Mn="data-dsh-float-surface",ss="[data-sidebar-right-panel]["+Mn+"]",ls=`
[${Ne}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) { overflow: visible; }
[${Ne}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) > div:first-child {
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
[${Ne}] [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-pane][data-dockkit-column='0'] {
  border-left: none;
}
`.trim(),_n=Symbol.for("dsh-better.sidebar-float");function lo(e){let{layout:n,document:t,storage:r}=e;if(ao(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=g=>{le(r).float&&Qe(r).dismissOnOutsideClick&&t.querySelector(en)!==null&&(Nn(g.target,"[data-sidebar-right-expand]")||eo(g.target)&&t.querySelector(io)?.click?.())},u=t.defaultView??t;u.addEventListener?.("pointerdown",s,!0);let d=g=>{g.key==="Escape"&&(g.defaultPrevented===!0||g.isComposing===!0||le(r).float&&t.querySelector(en)!==null&&(no(t)||(g.preventDefault?.(),g.stopPropagation?.(),t.querySelector(io)?.click?.())))};u.addEventListener?.("keydown",d,!0);let l=(g,y)=>{let m=le(r).float;o.call(n,m?!1:g,y),m?ds(t):Dn(t)},c=()=>{i.call(n),Dn(t)};n.openRightbar=l,n.closeRightbar=c,Object.defineProperty(n,_n,{value:{open:l,close:c},enumerable:!1,configurable:!0});let p=t.querySelector(en);return p!==null&&le(r).float&&l(!1,p.getAttribute?.("data-sidebar-right-panel")==="fullscreen"),()=>{a||(a=!0,Dn(t),u.removeEventListener?.("pointerdown",s,!0),u.removeEventListener?.("keydown",d,!0),n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===c&&(n.closeRightbar=i),ao(n)?.open===l&&Reflect.deleteProperty(n,_n))}}function ao(e){let n=e[_n];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function ds(e){let n=e.querySelector(so)?.parentElement;n!=null&&(us(e),n.setAttribute?.(Ne,""),e.querySelector(en)?.setAttribute?.(Mn,""))}function Dn(e){e.querySelector(so)?.parentElement?.removeAttribute?.(Ne),e.querySelector(ss)?.removeAttribute?.(Mn)}function us(e){if(e.getElementById?.(oo)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=oo,n.textContent=ls,e.head.appendChild(n))}var uo="sessionCompaction";var co="dsh-better-compaction",Fn="dshBetter_compactionStat",cs=`
.${Fn} {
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

`;function fo(e){if(e===void 0)return()=>{};if(e.getElementById(co)!==null)return()=>{};let n=e.createElement("style");return n.id=co,n.textContent=cs,e.head.append(n),()=>{n.remove()}}var go=require("react/jsx-runtime");function fs(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function ps(){}function po({useProjection:e,t:n}){let r=fs((e??ps)(uo),n);return r===null?null:(0,go.jsx)("span",{className:Fn,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var Wn="conversation.composer.dock",mo="better-compaction";var $n=require("react");var ho="continue",Bn="conversation.chat.turnTail",yo="better-continue";var gs=new Set(["aborted","interrupted"]);function bo(e){let n=e.end?.reason?.kind;return n===void 0||!gs.has(n)?!1:e.latest&&!e.pending}var wo="dsh-better-continue",ke="dshBetter_continue",Hn="dshBetter_continueError",ms=`
.${ke} {
  align-self: flex-end;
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
  border-radius: var(--dsw-radius-sm, 6px);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

.${ke}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${ke}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${ke}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${Hn} {
  align-self: flex-end;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function ko(e){if(e===void 0)return()=>{};if(e.getElementById(wo)!==null)return()=>{};let n=e.createElement("style");return n.id=wo,n.textContent=ms,e.head.append(n),()=>{n.remove()}}var de=require("react/jsx-runtime");function hs(e){return e instanceof Error?e.message:String(e)}function ys(e,n){return e.length>0&&e[e.length-1]===n}function Gn(){}function xo({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a}){let s=t??Gn,u=r??Gn,d=o??Gn,l=s(C=>C),c=u(C=>C),f=d(C=>C),[p,g]=(0,$n.useState)(!1),[y,m]=(0,$n.useState)(null),h=e!==void 0&&ys(l?.timeline.turnOrder??[],e.turn),R=(c?.pendingSubmissions?.length??0)>0||te(f?.phase);return e===void 0||n===void 0||a===void 0||i===void 0||!bo({end:e.end?.data,latest:h,pending:R})?null:(0,de.jsxs)(de.Fragment,{children:[(0,de.jsx)("button",{type:"button",className:ke,"data-testid":"better-continue",disabled:p,onClick:()=>{g(!0),m(null),a(n).catch(C=>{g(!1),m(hs(C))})},children:i(p?"continue.sending":"continue.label")}),y===null?null:(0,de.jsx)("span",{className:Hn,role:"alert",children:y})]})}var vo="dsh-better-settings-surface",bs='[data-shortcut-modal="settings"]',ws=`
${bs} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function So(e){if(e===void 0)return()=>{};if(e.getElementById(vo)!==null)return()=>{};let n=e.createElement("style");return n.id=vo,n.textContent=ws,e.head.append(n),()=>{n.remove()}}var ks="/better/api/image-path";async function Eo(e){let n=globalThis.crypto?.subtle;if(n!==void 0)try{let t=await n.digest("SHA-256",e);return[...new Uint8Array(t)].map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return}}var xs=/^(?:blob:|data:|https?:)/iu;async function zn(e,n=qn()){let t=e.path?.trim();if(t!==void 0&&t!=="")return t;if(!xs.test(e.url))return;let r=await n.readBytes(e.url);if(r===void 0||r.byteLength===0)return;let o=await n.digest(r);if(!(o===void 0||o===""))return n.lookup(o)}function qn(){return{readBytes:async e=>{try{let n=await fetch(e);return n.ok?await n.arrayBuffer():void 0}catch{return}},digest:Eo,lookup:async e=>{try{let n=await fetch(`${ks}?sha256=${encodeURIComponent(e)}`,{credentials:"same-origin"});if(!n.ok)return;let t=await n.json();return typeof t.path=="string"&&t.path!==""?t.path:void 0}catch{return}}}}function jn(e){let n=e.replace(/\\/gu,"/"),t=n.startsWith("//"),r=n.replace(/^\/+/u,"").split("/").map(o=>encodeURIComponent(o).replace(/%3A/giu,":")).join("/");return`dsh-resource://file/absolute/${t?"/":""}${r}`}var Ro="dsh-better-image-attachment",De="dshBetter_imageRef",vs=`
.${De} {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  max-width: 240px;
  color: var(--dsw-alias-state-business-primary);
  white-space: nowrap;
  vertical-align: baseline;
}
.${De} > .dshBetter_imageRefMarker {
  flex: none;
  font-weight: 500;
}
.${De} > .dshBetter_imageRefLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`;function Co(e){if(e===void 0)return()=>{};if(e.getElementById(Ro)!==null)return()=>{};let n=e.createElement("style");return n.id=Ro,n.textContent=vs,e.head.append(n),()=>n.remove()}var _e=require("react/jsx-runtime");function Lo(e){return(0,_e.jsxs)("span",{className:De,title:e.raw,children:[(0,_e.jsx)("span",{className:"dshBetter_imageRefMarker","aria-hidden":!0,children:"@"}),(0,_e.jsx)("span",{className:"dshBetter_imageRefLabel",children:e.node.data.label})]})}var xe=require("react/jsx-runtime"),Un="better.image.reference";function To(){return(0,xe.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[(0,xe.jsx)("rect",{x:"2",y:"2.5",width:"12",height:"11",rx:"2",stroke:"currentColor",strokeWidth:"1.1"}),(0,xe.jsx)("circle",{cx:"5.7",cy:"6",r:"1",fill:"currentColor"}),(0,xe.jsx)("path",{d:"M3 11.2 6.1 8.1l2.2 2.1L10.4 8l2.6 2.6",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round"})]})}var Po="lionad.image",Ss="@",Vn="better.image-attachment",Es="reference";function Rs(e,n){if(n===void 0||n==="")return e;let t=i=>i.replace(/\\/gu,"/").replace(/\/+$/u,""),r=t(e),o=t(n);return o===""||r.length<=o.length||r.slice(0,o.length).toLowerCase()!==o.toLowerCase()||r.charAt(o.length)!=="/"?e:r.slice(o.length+1)}function Io(e){let n=e.replace(/\\/gu,"/").replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}var Cs=/\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64})$/iu;function Oo(e){return Cs.exec(e.replace(/\\/gu,"/"))?.[1]?.toLowerCase()}function Ls(e,n){let t=Oo(e);return t===void 0?e:`${n("image.label")} \xB7 ${t.slice(0,8)}`}function Ts(e,n,t=e,r=o=>o){let o=n?.trim()||Io(e)||"image",i={path:e,absolute:t,name:o};return{path:e,absolute:t,label:Ls(e,r),...Oo(e)===void 0?{appearance:"file"}:{},text:Pe(e),ref:JSON.stringify(i)}}function No(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,absolute:typeof t.absolute=="string"&&t.absolute!==""?t.absolute:t.path,name:typeof t.name=="string"&&t.name!==""?t.name:Io(t.path)}}function Do(e){let n=No(e);return n===void 0?`@${e}`:Pe(n.path)}function As(e){return Promise.resolve(Do(e))}function Ps(e,n){let t={source:Po,ref:n.ref,label:n.label,clipboardText:n.text,...n.appearance===void 0?{}:{appearance:n.appearance}};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0&&e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.text,r)?"text":"failed"}async function Is(e,n){let t;try{t=await n.resolvePath(e)}catch{t=void 0}if(t===void 0)return n.notify(n.translate("image.noPath")),!1;let r=e.sessionId??n.currentSessionId();if(r===void 0)return n.notify(n.translate("image.noSession")),!1;let o=n.inputFor(r);if(o===void 0)return n.notify(n.translate("image.noSession")),!1;let i=Ts(Rs(t,n.cwdOf(r)),e.name,t,n.translate);return Ps({captureSpan:()=>o.actions?.captureInsertion?.(),insertReference:(s,u)=>o.insertReference?.(s,u)??!1,insertText:(s,u)=>o.actions?.insertText?.(s,u)??!1,canInsertReference:n.canInsertReference()},i)==="failed"?(o.notify===void 0?n.notify(n.translate("image.failed")):o.notify("error",n.translate("image.failed")),!1):(o.focus?.(),!0)}var Os=/\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/iu;function Ns(e=()=>!1){return{trigger:Ss,name:Po,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Do,serialize:As},openReference(n,t){let r=No(t.ref);if(r===void 0||!Os.test(r.absolute))return!1;try{return e(r.absolute)}catch{return!1}}}}var Ao=/@(\S*\/attachments\/v1\/objects\/[a-f0-9]{2}\/([a-f0-9]{64}))/gu;function Ds(e){return{id:Vn,order:20,match(n,t){Ao.lastIndex=t;let r=Ao.exec(n);if(r===null||r.index===void 0)return;let o=r[1]??"",i=r[2]??"";if(!(o===""||i===""))return{id:Vn,start:r.index,end:r.index+r[0].length,data:{path:o,label:`${e("image.label")} \xB7 ${i.slice(0,8)}`}}}}}function _s(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function")try{return t.call(e,n)}catch{return}return e[n]}function Ms(e,n){let r=e.sessions?.list?.getSnapshot?.()?.byId?.[n];return typeof r?.cwd=="string"&&r.cwd!==""?r.cwd:void 0}function Fs(e,n){try{let r=e.sessions?.scope?.(n);return r===void 0?void 0:_s(r,"conversation")?.input?.for?.(r)}catch{return}}function _o(e,n){let t=n.pathDeps??qn(),r=!1,o=e.inject?.(["inputTriggers"],l=>{l.inputTriggers!==void 0&&l.effect(()=>{let c=l.inputTriggers.registerSource(Ns(n.openPath??(()=>!1)));return r=!0,()=>{r=!1,c()}},"dsh-better: image reference source")}),i=e.inject?.(["uiConversation"],l=>{let c=l.uiConversation?.userText;c!==void 0&&l.effect(()=>c.register(Ds(n.translate)),"dsh-better: image attachment label")}),a=e.slots,s=a?.inject?.("conversation.user.text.node",()=>a.register({name:"conversation.user.text.node",key:Vn,priority:100},Lo)),u=a?.inject?.("contextMenu.icon",()=>a.register({name:"contextMenu.icon",key:Un},To)),d=e.inject?.(["contextMenus"],l=>{l.contextMenus!==void 0&&l.effect(()=>l.contextMenus.register({id:"better.image.reference",target:"image",order:40,resolve:c=>c.path===void 0&&/^https?:/iu.test(c.url)?[]:[{id:Es,label:n.translate("image.reference"),icon:{key:Un},run:async()=>{await Is(c,{translate:n.translate,resolvePath:f=>zn(f,t),currentSessionId:n.currentSessionId,cwdOf:f=>Ms(e,f),inputFor:f=>Fs(e,f),canInsertReference:()=>r,notify:f=>l.contextMenus.notify(f)})}}]}),"dsh-better: image reference menu")});return()=>{o?.(),i?.(),s?.(),u?.(),d?.()}}var Kn="dsh-better-link-hover",Y="dshBetter_linkHover",nn="dshBetter_linkHoverAddress",ve="dshBetter_linkHoverCopy",Mo=`
.${Y} {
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
.${Y}::before,
.${Y}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${Y}::before {
  top: -20px;
}
.${Y}::after {
  bottom: -20px;
}
.${Y}[hidden] {
  display: none;
}
.${nn} {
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
.${ve} {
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
.${ve}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${ve}:focus-visible {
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
  .${Y} {
    animation: none;
  }
}
`;function Fo(e){if(e===void 0)return()=>{};if(e.getElementById(Kn)!==null)return()=>{};let n=e.createElement("style");return n.id=Kn,n.textContent=Mo,e.head.append(n),()=>{n.remove()}}var Ws=1200,Bs=300,Wo=8,ue=8,Hs='[data-slot="conversation.chat.flow"], [data-message-bubble]';function Gs(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function $s(e,n,t){let r=Math.max(ue,Math.min(e.left,t.width-ue-n.width)),o=e.bottom+Wo,i=e.top-Wo-n.height,a=t.height-ue*2,s;return n.height<=a&&o+n.height<=t.height-ue?s=o:n.height<=a&&i>=ue?s=i:s=Math.max(ue,Math.min(o,t.height-ue-n.height)),{left:r,top:s}}async function zs(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return qs(e,n)}function qs(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function Bo(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=Fo(e),o=null,i=null,a=null,s=null,u=null,d=null,l=()=>{d!==null&&(clearTimeout(d),d=null)},c=()=>{if(o!==null)return o;let v=e.createElement("div");v.className=Y,v.setAttribute("role","tooltip"),v.hidden=!0;let E=e.createElement("span");E.className=nn;let b=e.createElement("button");return b.className=ve,b.type="button",b.setAttribute("aria-label",n.translate("link.copyAria")),b.textContent=n.translate("link.copy"),b.addEventListener("click",O=>{O.preventDefault(),O.stopPropagation();let D=s?.href;D!==void 0&&zs(D,e).then(F=>{b.textContent=n.translate(F?"link.copied":"link.copyFailed"),u!==null&&clearTimeout(u),u=setTimeout(()=>{u=null,b.textContent=n.translate("link.copy")},Ws)})}),v.append(E,b),e.body.append(v),o=v,i=E,a=b,v},f=v=>{let E=c(),b=v.getBoundingClientRect(),O=E.getBoundingClientRect(),D=$s({left:b.left,top:b.top,right:b.right,bottom:b.bottom},{width:O.width,height:O.height},{width:t.innerWidth,height:t.innerHeight});E.style.left=`${D.left}px`,E.style.top=`${D.top}px`},p=()=>{s=null,l(),u!==null&&(clearTimeout(u),u=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},g=(v,E)=>{let b=c();s={anchor:v,href:E},i!==null&&(i.textContent=E),b.hidden=!1,f(v)},y=v=>{if(!(v instanceof t.Element))return;let E=v.closest("a");if(E===null||E.closest(Hs)===null)return;let b=E.getAttribute("href");if(b!==null&&Gs(b))return{anchor:E,href:b.trim()}},m=v=>o!==null&&v instanceof t.Node&&o.contains(v),h=v=>{if(m(v.target)){l();return}let E=y(v.target);E!==void 0&&(l(),g(E.anchor,E.href))},R=v=>{if(s===null)return;let E=v.relatedTarget;if(m(E)||E instanceof t.Node&&s.anchor.contains(E))return;let b=v.target;if(b instanceof t.Node){if(s.anchor.contains(b)){l(),d=setTimeout(()=>{d=null,p()},Bs);return}m(b)&&p()}},S=v=>{let E=y(v.target);E!==void 0&&g(E.anchor,E.href)},C=v=>{if(s===null)return;let E=v.relatedTarget;m(E)||E instanceof t.Node&&s.anchor.contains(E)||p()},N=v=>{v.key==="Escape"&&s!==null&&p()},G=v=>{m(v.target)||p()};return e.addEventListener("mouseover",h,!0),e.addEventListener("mouseout",R,!0),e.addEventListener("focusin",S,!0),e.addEventListener("focusout",C,!0),e.addEventListener("keydown",N,!0),e.addEventListener("scroll",G,!0),()=>{e.removeEventListener("mouseover",h,!0),e.removeEventListener("mouseout",R,!0),e.removeEventListener("focusin",S,!0),e.removeEventListener("focusout",C,!0),e.removeEventListener("keydown",N,!0),e.removeEventListener("scroll",G,!0),l(),u!==null&&(clearTimeout(u),u=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function Yn(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Ho(e){if(e===void 0)return;let n=Yn(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function js(e,n){let t=Yn(e.trim()),r=Yn(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Go(e){let n=e.cwd,t=Ho(n)===void 0?e.workspacePath:n,r=Ho(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&js(t,e.home)?"~":r}var Jn="dsh-better-session-repo",re="data-better-repo",oe="data-better-rename",$o=`
[${re}]::before {
  content: attr(${re}) " /";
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
[${oe}] {
  cursor: pointer;
  /* The header is the window's drag region on desktop. A crumb left inside it
     never receives a click at all: the window manager takes the press. Told
     apart by that attribute, the crumb becomes a normal web target again, and
     the empty space around it still drags the window. */
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  [${oe}]:hover {
    /* The same fill the shell gives its own clickable crumbs, so the affordance
       reads as native rather than as a second design. */
    background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  }
}
`;function Xn(e){if(e===void 0)return()=>{};if(e.getElementById(Jn)!==null)return()=>{};let n=e.createElement("style");return n.id=Jn,n.textContent=$o,e.head.append(n),()=>{n.remove()}}var Us="[data-conversation-header-corner]",Vs='[class*="crumbCurrent"]';function zo(e,n){let t=e.defaultView,r=e.documentElement,o=Xn(e),i,a,s,u,d=!1,l=()=>{a!==void 0&&(a.nav.removeAttribute(re),a.crumb?.removeAttribute(oe),a=void 0)},c=()=>{if(i!==void 0&&i.isConnected)return i;let S=(e.querySelector(Us)?.parentElement??null)?.querySelector("nav")??void 0;return i=S,S},f=()=>{if(d)return;let h=n.sessionId(),R=h===void 0?void 0:n.repoOf(h);if(R===void 0){l();return}let S=c();if(S===void 0){l();return}S.getAttribute(re)!==R&&S.setAttribute(re,R);let C=S.querySelector(Vs);(a?.nav!==S||a.crumb!==C)&&(a?.crumb?.removeAttribute(oe),C?.setAttribute(oe,""),a={nav:S,crumb:C})},p=()=>{if(!(d||s!==void 0||u!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,f()});return}u=setTimeout(()=>{u=void 0,f()},16)}},g=h=>{if(d||h.defaultPrevented||h.button!==0||h.metaKey||h.ctrlKey||h.shiftKey||h.altKey)return;let R=h.target;if(R===null||typeof R.closest!="function")return;let S=R.closest(`[${re}]`);if(S===null)return;let C=S.querySelector(`[${oe}]`);if(C===null||!(R===C||C.contains(R)))return;let N=n.sessionId();if(N===void 0)return;h.preventDefault();let G=n.titleOf(N)??C.textContent??"";Promise.resolve(n.requestRename(N,G)).catch(()=>!1)},y;r!=null&&typeof MutationObserver=="function"&&(y=new MutationObserver(p),y.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",g);let m=n.observe?.(p);return f(),()=>{d||(d=!0,y?.disconnect(),e.removeEventListener("click",g),m?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),u!==void 0&&clearTimeout(u),s=void 0,u=void 0,l(),i=void 0,o())}}var Ks="session.rename",Ys="/rename";function on(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function rn(e,n){if(!(e===null||typeof e!="object"))return e[n]}function Uo(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var tn=e=>typeof e=="string"&&e!==""?e:void 0;function Vo(e){let n=Uo(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function Ko(e){return rn(on(e,"sessions"),"list")}function qo(e){return rn(on(e,"workspaces"),"list")}function Js(e){return tn(rn(rn(on(e,"remote"),"$host"),"home"))}function jo(e,n){let r=Vo(Ko(e))?.byId?.[n];return r??void 0}async function Xs(e,n,t){let r=on(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=d=>d.disabled!==!0&&d.children===void 0,s=i.find(d=>d.commandId===Ks&&a(d))??i.find(d=>typeof d.id=="string"&&d.id.endsWith(Ys)&&a(d)),u=typeof s?.id=="string"?s.id:void 0;return u===void 0||typeof o.select!="function"?!1:(o.select(u),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function Zs(e){return{sessionId:()=>Oe(e),repoOf:n=>{let t=jo(e,n),o=Vo(qo(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Go({cwd:tn(t?.cwd),workspacePath:tn(o?.path),home:Js(e)})},titleOf:n=>tn(jo(e,n)?.displayTitle),requestRename:(n,t)=>Xs(e,n,t),observe:n=>{let t=[];for(let r of[Ko(e),qo(e)]){let o=Uo(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function Yo(e,n){return zo(n,Zs(e))}function Qs(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function Jo(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:ho}],"queue");if(Qs(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var Me=require("react");function el(e){let n=e.name.trim();return n===""?e.id:n}function Zn(e,n){if(e===void 0)return{model:n};let t=el(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function Xo(e,n){let t=Zn(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function nl(e){return typeof e=="string"?e:e.en??""}function an(e,n){if(e!==void 0)try{return e(n)}catch{}return nl(n)}var B=require("react/jsx-runtime"),tl="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function rl(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${tl}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function Zo(e){let n=Ye(e.load),t=rl(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,B.jsx)(i,{...o}):(0,B.jsx)(ol,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function ol({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:u,resolveText:d}=e,l=il(i),c=a??r(),f=l?.current??null,p=f===null&&l?.status==="loading",g=al(l,f),y=c?.("trigger.fallback")??"",m=Xo(g,y),h=Zn(g,y),R=sl(g,d),S=p?c?.("trigger.loading")??"":m,C=ll(l,f,g,c),N=C===void 0?S:`${S} \xB7 ${C}`,G=p?c?.("trigger.loading")??"":f===null?c?.("trigger.selectAria")??"":C===void 0?c?.("trigger.aria",{model:S})??"":c?.("trigger.ariaEffort",{model:S,effort:C})??"",v=()=>{t(s)},E=n.IconDataOutlineRegular,b=n.IconChevronDownOutlineRegular,O=n.Tag,D=o.badge;return(0,B.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,B.jsxs)("button",{type:"button",className:o.trigger,"aria-label":G,"aria-haspopup":"dialog","aria-expanded":"false",title:N,disabled:u,onClick:v,children:[E===void 0?null:(0,B.jsx)(E,{className:o.triggerIcon,size:16}),(0,B.jsx)("span",{className:o.triggerLabel,"data-provider-id":f?.provider,"data-model-id":f?.model,children:p?S:(0,B.jsxs)(B.Fragment,{children:[h.provider===void 0?null:`${h.provider} `,R===void 0||D===void 0||O===void 0?null:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(O,{className:D,tone:R.tone,children:R.text})," "]}),h.model]})}),C!==void 0&&(0,B.jsx)("span",{className:o.triggerEffort,children:C}),b===void 0?null:(0,B.jsx)(b,{className:o.chevron})]})})}function il(e){let n=(0,Me.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,Me.useCallback)(()=>e?.getSnapshot(),[e]);return(0,Me.useSyncExternalStore)(n,t)}function al(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function sl(e,n){let t=e?.model.badge;if(t===void 0)return;let r=an(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function ll(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function Qo(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function ei(e){return{sessionId:e}}function ni(){return{via:"enter",token:""}}var Qn="conversation.view",et="settings.section",oi="tabs";var Q="chat",ii="dsh-better.tabs",Fe="[data-conversation-tabs]";function ai(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function sn(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===Q||t.has(r)||(t.add(r),n.push(r));return n}function dl(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(ii)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(sn(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(sn(Array.isArray(r.hidden)?r.hidden:[])),order:sn(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function ti(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(ii,JSON.stringify(t))}catch{}}function ul(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===Q||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function si(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===Q||r.has(i)||r.set(i,ai(o.options.label,i))}for(let o of ul(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function nt(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function cl(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===Q||t.has(o)||(t.add(o),n.push({id:o,label:ai(r.options.label,o)}))}return n}function fl(e,n,t){let r=new Set;for(let o of cl(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function pl(e,n,t){let r=si(e,n),o=nt(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let u=r.find(d=>d.label===s.label);return u===void 0?null:o.get(u.id)??null})}function gl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function ml(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||ri(t.addedNodes,n)||ri(t.removedNodes,n))return!0;return!1}function ri(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(Fe)===!0||r.querySelector?.(Fe)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function hl(e){let n=e.querySelector(Fe);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:yl(a),hidden:a.hasAttribute(ln),order:a.style?.order??"",mark:s=>{s?a.setAttribute(ln,""):a.removeAttribute(ln)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function yl(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function bl(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function li(e){let{ledger:n,storage:t}=e,r=e.readButtons??hl,o=e.watch??xl,i=dl(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,u,d=()=>{for(let c of[...s])c()},l=30;return{rows:()=>si(n.entriesOfSlot(Qn),a),setEnabled(c,f){if(c===Q)return!1;let p=a.hidden.has(c);return f===!p?!1:(f?a.hidden.delete(c):a.hidden.add(c),ti(t,a),u?.(),d(),!0)},setOrder(c){let f=sn(c);return f.length===a.order.length&&f.every((g,y)=>a.order[y]===g)?!1:(a.order=f,ti(t,a),u?.(),d(),!0)},subscribe(c){return s.add(c),()=>{s.delete(c)}},attach(c){let f=c.createElement("style");f.dataset.plugin="dsh-better",f.dataset.pluginCss=wl,f.textContent=kl,c.head.append(f);let p=c.defaultView?.requestAnimationFrame?.bind(c.defaultView),g=c.defaultView?.cancelAnimationFrame?.bind(c.defaultView),y=p===void 0?0:l,m,h=()=>{let C=n.entriesOfSlot(Qn),N=r(c);if(N===void 0||N.length===0){y>0&&p!==void 0&&(y-=1,m=p(()=>h()));return}y=l,m=void 0,bl(N,fl(C,a.hidden,N)),gl(N,pl(C,a,N))},R=n.subscribe(Qn,h),S=o(c,h);return u=h,h(),()=>{R(),S(),u=void 0,m!==void 0&&g?.(m),f.remove()}}}}var wl="dsh-better/strip.css",ln="data-dsh-better-tab-hidden",kl=`${Fe} > button[${ln}] { display: none; }`;function xl(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(Fe);ml(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var Se="data-dsh-better-tabs-row",vl="data-dsh-better-tabs-fixed",Sl="data-dsh-better-tabs-dragging",El=`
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
[data-dsh-better-tabs] [data-dsh-better-tabs-row="${Q}"] {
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
`,di="dsh-better/tabs.css";function ui(e){let n=`style[data-plugin-css=${JSON.stringify(di)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=di,t.textContent=El,e.head.append(t),()=>t.remove()}function ci(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{fi(t,e)};r(),n=e.controller.subscribe(r)}})}function fi(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(Rl(t,o));let a=r.rows(),s=nt(a),u=null,d=!1;for(let l of a)e.append(Cl(t,n,l,s.get(l.id),{dragStart:()=>{u=l.id,d=!1},dragOver:c=>{u!==null&&(c.preventDefault(),u!==l.id&&Ll(e,u,l.id,Tl(c,tt(e,l.id)))&&(d=!0))},drop:c=>{c.preventDefault()},dragEnd:()=>{u=null,d&&r.setOrder(Al(e)),fi(e,n)}}));if(a.length===0){let l=t.createElement("p");l.setAttribute("data-dsh-better-tabs-empty",""),l.textContent=o.empty,e.append(l)}}function Rl(e,n){let t=e.createElement("div");t.setAttribute(Se,Q),t.setAttribute(vl,""),t.append(pi(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function Cl(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(Se,t.id),i.setAttribute("draggable","true"),i.append(pi(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(Sl,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function pi(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function tt(e,n){for(let t of e.querySelectorAll(`[${Se}]`))if(t.getAttribute(Se)===n)return t;return null}function Ll(e,n,t,r){let o=tt(e,n),i=tt(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function Tl(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function Al(e){let n=[];for(let t of e.querySelectorAll(`[${Se}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(Se);r!==null&&r!==Q&&n.push(r)}return n}var ce="conversation.input.overlay",gi="settings.section",Nl="aliases",Dl=56,_l="layout",Ml=57,Fl="alias-watcher",mi=50,Wl="skill-enhancer",Bl=mi+1,rt="conversation.input.model",ot="conversation.input.attachments",Hl=-50,Gl=-60,hi="command-popup",$l=-100,H="better",zl="/better/api/skill-profile",ql=5e3,dn=null;function yi(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==hi)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var bi={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(H,Sr),"dsh-better: locale"),e.effect(()=>Rr(n),"dsh-better: effort badge stylesheet"),e.effect(()=>fo(n),"dsh-better: compaction count stylesheet"),e.effect(()=>ko(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:Bo(n,{translate:st(e)}),"dsh-better: link address panel"),e.effect(()=>Co(n),"dsh-better: image attachment stylesheet"),e.effect(()=>_o(e,{translate:st(e),currentSessionId:()=>Oe(e),openPath:d=>nd(e,d)}),"dsh-better: image reference"),e.effect(()=>So(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:Yo(e,n),"dsh-better: session title repository");let t=gt(Ee()),r=st(e),o={open:!1};e.effect(()=>{let d=Ee(),l=Je(d);e.inject?.(["layout"],p=>{Mr(p,l)});let f=(n===void 0?void 0:Fr({document:n,storage:d}))?.attach();return()=>{f?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let d,l=!1,c=e.inject?.(["layout"],f=>{let p=f.layout;if(p==null||typeof p.openRightbar!="function"||typeof p.closeRightbar!="function")return;let g=Yr({layout:p,window:globalThis.window,document:n,storage:Ee(),desktop:globalThis.dshDesktop?.protocolVersion===1}),y=lo({layout:p,document:n,storage:Ee()}),m=()=>{y(),g()};l?m():d=m});return()=>{l=!0,d?.(),d=void 0,typeof c=="function"&&c()}},"dsh-better: right panel presentation"),e.effect(()=>e.slots.inject(Wn,()=>e.slots.register({name:Wn,id:mo,order:-1,locale:H},po)),"dsh-better: compaction count"),e.effect(()=>e.slots.inject(Bn,()=>at(e.slots,{name:Bn,id:yo,order:20,locale:H,inject:d=>({submitContinue:l=>Jo(e,l)})},xo)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ce,()=>{let d={},c=cr({load:dn,native:()=>yi(e.slots.entries(ce),d.component),document:n});return d.component=c,e.slots.register({name:ce,id:hi,priority:$l,locale:H,inject:f=>{let p=Jl(e,f);return{popup:Yl(e,f),catalog:p?.groups,current:p?.current??null,selectModel:g=>e.modelDirectories?.directoryFor?.(f)?.select?.(g)}}},c)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(rt,()=>{let d={},c=Zo({load:dn,native:()=>lt(e.slots.entries(rt),d.component),openPicker:f=>Vl(e,f),translate:()=>Kl(e),document:n});return d.component=c,e.slots.register({name:rt,priority:Hl,locale:H,inject:f=>{let p=e.modelDirectories?.directoryFor?.(f),g=e.locale.resolveText;return{sessionId:f,available:!0,directory:p?.store,load:()=>{p?.load?.()},select:y=>p?.select?.(y),resolveText:y=>an(g?.bind(e.locale),y),renderSlot:(y,m,h)=>h?.fallback??null}}},c)}),"dsh-better: composer model trigger");let i;e.inject?.(["remote.workspaceFiles"],d=>{i=d["remote.workspaceFiles"],d.effect(()=>()=>{i=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(ot,()=>{let d={},c=br({native:()=>lt(e.slots.entries(ot),d.component),pathOf:Xl,reader:()=>i,translate:()=>e.locale.bind?.(H)});return d.component=c,e.slots.register({name:ot,priority:Gl,locale:H,inject:f=>({sessionId:f,readFileDrag:jl(e),phase:()=>Ul(e,f)?.getSnapshot().phase})},c)}),"dsh-better: composer attachment selection");let a;e.inject?.(["inputTriggers"],d=>{a=d.inputTriggers,d.effect(()=>()=>{a=void 0},"dsh-better: alias trigger service"),d.effect(()=>d.inputTriggers.registerSource(Et({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(l,c)=>td(e,c)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ce,()=>{let d=At({store:t,bareMenuOpen:o,inputStoreFor:l=>{let c=e.sessions.scope?.(l);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},controllerFor:l=>{let c=e.sessions.scope?.(l);if(c===void 0)return;let f=Re(e,"inputTriggers")??a;if(f!==void 0)try{return f.sessionOf(c)}catch{return}}});return at(e.slots,{name:ce,id:Fl,order:mi,inject:l=>({sessionId:l})},d)}),"dsh-better: alias selector watcher"),e.effect(()=>Xt(n),"dsh-better: skill enhancer stylesheet");let s=Zl(e);e.effect(()=>e.slots.inject(ce,()=>{let d=Yt({scopeFor:l=>e.sessions.scope?.(l),inputStoreFor:l=>{let c=e.sessions.scope?.(l);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)?.state}catch{return}},actionsFor:l=>{let c=e.sessions.scope?.(l);if(!(c===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(c)}catch{return}},skillNamesFor:s.names,loadProfile:async(l,c)=>Ql(e,l,c,await s.pathOf(l,c)),loadUsage:(l,c)=>wi(e,l,c),translate:r,document:n});return at(e.slots,{name:ce,id:Wl,order:Bl,inject:l=>({sessionId:l})},d)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(gi,()=>{let d=n===void 0?void 0:Ct(n),l=St({store:t,translate:r}),c=it(e.slots,{name:gi,id:Nl,order:Dl,label:()=>e.locale.bind?.(H)?.("alias.nav")??"Skill aliases",locale:H},l);return()=>{c(),d?.()}}),"dsh-better: alias settings page");let u=li({ledger:ed(e.slots),storage:Ee()});e.effect(()=>e.slots.inject(et,()=>{let d=globalThis.document,l=d===void 0?void 0:ui(d),c=it(e.slots,{name:et,id:oi,order:55,label:()=>e.locale.bind?.(H)?.("tabs.nav")??"Tabs"},()=>{let f=rd(dn);return f===null?null:ci({React:f,controller:u,copy:od(e)})});return()=>{c(),l?.()}}),"dsh-better: tab management"),e.effect(()=>u.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=Ee(),l=n===void 0?void 0:qr(n),c=it(e.slots,{name:"settings.section",id:_l,order:Ml,label:()=>e.locale.bind?.(H)?.("layout.nav")??"Layout",locale:H},()=>zr({float:()=>le(d),saveFloat:f=>ro(d,f),dismiss:()=>Qe(d),saveDismiss:f=>Qr(d,f),grow:()=>Xe(d),saveGrow:f=>Br(d,f),translate:r}));return()=>{c(),l?.()}}),"dsh-better: layout settings page"),e.inject?.(["shortcuts"],d=>{d.effect(()=>vr(d.shortcuts,{currentSessionId:()=>Oe(e),composerMounted:()=>kr(n),focusComposer:l=>xr(e,l)},()=>e.locale.bind?.(H)?.(Ie)??"Focus message input",l=>console.warn(`dsh-better: focus command not registered (${l})`)),"dsh-better: focus composer shortcut")})}};function jl(e){return n=>Re(e,"fileDrag")?.read?.(n)}function Ul(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function lt(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function Vl(e,n){if(n===void 0)return!1;let t=Qo(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,ei(n),ni()),!0)}function Kl(e){return e.locale?.bind?.(H)}function Yl(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function Jl(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function Xl(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function it(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function at(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function Zl(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<ql)return;let s=Re(e,"remote.skills");if(s!==void 0)try{let u=await s.list({sessionId:o});if(!u.ok){t.set(o,Date.now());return}let d=new Map(u.value.skills.map(l=>[l.name,l]));return n.set(o,d),t.delete(o),d}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function Ql(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${zl}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function wi(e,n,t){let r=e.sessions.list??Re(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=c=>{let p=o?.projectionsBySession?.[c]?.values?.skillUsage;if(typeof p!="object"||p===null)return;let g=p.counts;return typeof g=="object"&&g!==null?g:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,u=o?.byId?.[n]?.cwd;if(typeof u!="string"||u==="")return{session:s};let d=Object.keys(o?.byId??{}).map(c=>{let f=i(c),p=o?.byId?.[c]?.cwd;return{...typeof p=="string"?{cwd:p}:{},...f===void 0?{}:{usage:f}}}),l=Zt(d,u,t);return l===void 0?{session:s}:{session:s,workspace:l}}catch{return{session:0}}}function ed(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function nd(e,n){let t=Re(e,"sidebarRight");if(t===void 0||typeof t.openResource!="function")return!1;try{return t.openResource(jn(n)),!0}catch{return!1}}function Ee(){try{return globalThis.localStorage}catch{return}}function Re(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function td(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Re(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,u=()=>{let d=a?.getSnapshot();if(!(d===void 0||d.draft.trim()===""||!d.draft.startsWith("/"))){try{let l=d.draft.trimStart().split(/\s/u)[0]??"";if(!l.startsWith("/")||(i.track?.(l,l.length,{tier:"plain"},d.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(u,25)}};setTimeout(u,0)}catch{}}function st(e){return(n,t)=>{try{return e.locale.bind?.(H)?.(n,t)??n}catch{return n}}}function rd(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function od(e){let n=e.locale.bind?.(H),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function id(e){dn=e}var ad=bi;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
