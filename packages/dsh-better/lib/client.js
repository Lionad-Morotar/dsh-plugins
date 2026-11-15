window.__ModuleLoader__.load({
  id: "dsh-better",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var rn=Object.defineProperty;var Po=Object.getOwnPropertyDescriptor;var Oo=Object.getOwnPropertyNames;var Io=Object.prototype.hasOwnProperty;var No=(e,n)=>{for(var t in n)rn(e,t,{get:n[t],enumerable:!0})},Do=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Oo(n))!Io.call(e,o)&&o!==t&&rn(e,o,{get:()=>n[o],enumerable:!(r=Po(n,o))||r.enumerable});return e};var _o=e=>Do(rn({},"__esModule",{value:!0}),e);var Us={};No(Us,{boot:()=>$s,clientPlugin:()=>To,default:()=>qs,findShadowed:()=>Ro,findShadowedSingle:()=>Hn,readSkillUsage:()=>Ao});module.exports=_o(Us);var Ne=require("react");var Un="dsh-better.skill-aliases";var fe=Object.freeze({prefix:!0,rows:Object.freeze([])});function Mo(e,n){if(e!==void 0)try{e.setItem(Un,JSON.stringify({v:1,prefix:n.prefix,rows:n.rows}))}catch{}}function Ie(e,n){return typeof e=="string"?e:n}function Wo(e,n){if(typeof e!="object"||e===null||Array.isArray(e))return;let t=e;if(!(typeof t.keyword!="string"&&typeof t.target!="string"&&typeof t.params!="string"))return{id:Ie(t.id,`alias-${n}`)||`alias-${n}`,keyword:Ie(t.keyword,""),target:Ie(t.target,""),params:Ie(t.params,"")}}function Fo(e){if(typeof e!="object"||e===null||Array.isArray(e))return fe;let n=e,t=typeof n.prefix=="boolean"?n.prefix:fe.prefix,r=Array.isArray(n.rows)?n.rows:[],o=[],i=new Set;for(let[a,s]of r.slice(0,200).entries()){let c=Wo(s,a);if(c===void 0)continue;let d=c.id,l=0;for(;i.has(d);)l+=1,d=`alias-${a}-${l}`;i.add(d),o.push({...c,id:d})}return{prefix:t,rows:o}}function Bo(e){if(e===void 0)return fe;let n;try{n=e.getItem(Un)}catch{return fe}if(n===null||n==="")return fe;try{return Fo(JSON.parse(n))}catch{return fe}}function Ho(){let e=globalThis.crypto;return e?.randomUUID!==void 0?e.randomUUID():`alias-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}function Vn(e,n=Ho){let t=Bo(e),r=new Set,o=i=>{t=i;for(let a of[...r])try{a()}catch(s){console.error("[dsh-better] alias store listener failed:",s)}Mo(e,i)};return{getSnapshot:()=>t,subscribe(i){return r.add(i),()=>{r.delete(i)}},setPrefix(i){t.prefix!==i&&o({...t,prefix:i})},addRow(){let i=n();return o({...t,rows:[...t.rows,{id:i,keyword:"",target:"",params:""}]}),i},updateRow(i,a){let s=!1,c=t.rows.map(d=>{if(d.id!==i)return d;let l={...d,...a,id:d.id};return s=l.keyword!==d.keyword||l.target!==d.target||l.params!==d.params,l});s&&o({...t,rows:c})},removeRow(i){let a=t.rows.filter(s=>s.id!==i);a.length!==t.rows.length&&o({...t,rows:a})}}}function jn(e){return e.keyword.trim()!==""&&e.target.trim()!==""}function Kn(e){return e.keyword.trim().replace(/^\/+/,"").toLowerCase()}function Yn(e,n){let t=n.trim().replace(/^\/+/,"").toLowerCase();return t===""?[]:e.rows.filter(r=>jn(r)&&Kn(r)===t)}function Xn(e,n,t=!1){let r=n.trim().replace(/^\/+/,"").toLowerCase(),o=e.rows.filter(jn);if(r==="")return t?o:[];let i=[],a=[],s=[];for(let c of o){let d=Kn(c);d===r?i.push(c):d.startsWith(r)?a.push(c):d.includes(r)&&s.push(c)}return[...i,...a,...s]}function Jn(e){let n=e.target.trim().replace(/^\/+/,"");if(n==="")return"";let t=e.params.trim();return t===""?`/${n} `:`/${n} ${t} `}function Zn(e,n){let t=/^\/([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Yn(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function Qn(e,n){let t=/^([^\s/]+)([ \t]*)$/u.exec(n);if(t===null)return;let r=t[1]??"",o=Yn(e,r);if(o.length!==0)return{query:r,start:0,end:n.length,rows:o}}function et(e){if(e.keyword.trim()==="")return"keyword";if(e.target.trim()==="")return"target";if(/\s/.test(e.keyword.trim()))return"keyword"}var P=require("react/jsx-runtime");function Go(e){let{row:n,store:t,t:r}=e,o=et(n);return(0,P.jsxs)("tr",{"data-testid":"alias-row","data-row-id":n.id,"data-incomplete":o===void 0?void 0:"",children:[(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-keyword",value:n.keyword,placeholder:"wf",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.keyword"),ref:i=>{i!==null&&e.focus&&(i.focus(),e.clearFocus())},onChange:i=>t.updateRow(n.id,{keyword:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-target",value:n.target,placeholder:"flow-workflow",spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.target"),onChange:i=>t.updateRow(n.id,{target:i.target.value})})}),(0,P.jsx)("td",{children:(0,P.jsx)("input",{className:"dsh-better-alias-input","data-testid":"alias-params",value:n.params,placeholder:r("alias.table.paramsPlaceholder"),spellCheck:!1,autoComplete:"off","aria-label":r("alias.table.params"),onChange:i=>t.updateRow(n.id,{params:i.target.value})})}),(0,P.jsx)("td",{className:"dsh-better-alias-actions",children:(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-delete","data-testid":"alias-remove","aria-label":r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),title:r("alias.remove",{keyword:n.keyword.trim()||r("alias.unnamed")}),onClick:()=>t.removeRow(n.id),children:"\xD7"})})]})}function nt(e){function n(){let t=(0,Ne.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),{translate:r}=e,o=(0,Ne.useRef)(null),i=()=>{o.current=e.store.addRow()};return(0,P.jsxs)("section",{className:"dsh-better-alias-page","data-testid":"alias-page",children:[(0,P.jsx)("h2",{className:"dsh-better-alias-heading",children:r("alias.heading")}),(0,P.jsxs)("label",{className:"dsh-better-alias-prefix",children:[(0,P.jsxs)("span",{children:[(0,P.jsx)("span",{className:"dsh-better-alias-prefix-title",children:r("alias.prefix.title")}),(0,P.jsx)("span",{className:"dsh-better-alias-prefix-hint",children:r(t.prefix?"alias.prefix.on":"alias.prefix.off")})]}),(0,P.jsx)("input",{type:"checkbox","data-testid":"alias-prefix",checked:t.prefix,"aria-label":r("alias.prefix.title"),onChange:a=>e.store.setPrefix(a.target.checked)})]}),(0,P.jsxs)("div",{className:"dsh-better-alias-table-wrap",children:[(0,P.jsxs)("table",{className:"dsh-better-alias-table",children:[(0,P.jsx)("thead",{children:(0,P.jsxs)("tr",{children:[(0,P.jsx)("th",{scope:"col",children:r("alias.table.keyword")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.target")}),(0,P.jsx)("th",{scope:"col",children:r("alias.table.params")}),(0,P.jsx)("th",{scope:"col","aria-label":r("alias.table.actions")})]})}),(0,P.jsx)("tbody",{children:t.rows.map(a=>(0,P.jsx)(Go,{row:a,store:e.store,t:r,focus:o.current===a.id,clearFocus:()=>{o.current=null}},a.id))})]}),t.rows.length===0?(0,P.jsx)("p",{className:"dsh-better-alias-empty","data-testid":"alias-empty",children:r("alias.empty")}):null]}),(0,P.jsx)("button",{type:"button",className:"dsh-better-alias-add","data-testid":"alias-add",onClick:i,children:r("alias.add")}),(0,P.jsx)("p",{className:"dsh-better-alias-footnote",children:r("alias.footnote")})]})}return n}var on="alias",zo="/",$o=-1;function qo(e,n){let t=e.target.trim().replace(/^\/+/,""),r=e.keyword.trim(),o=e.params.trim();return{name:t,label:r,...o===""?{}:{description:n("alias.menu.params",{value:o})},section:n("alias.menu.section"),value:e.id}}function tt(e){return{trigger:zo,name:on,order:$o,async candidates(n,t){if(t.position!=="leading")return[];let r=e.config();return!r.prefix&&e.bareMenuOpen?.()!==!0?[]:Xn(r,t.query,!0).map(o=>qo(o,e.translate))},onPick(n){let t=e.config().rows.find(i=>i.id===n.candidate.value);if(t===void 0)return;let r=t.target.trim().replace(/^\/+/,"");r!==""&&e.routeCommand?.(r,n);let o=Jn(t);return o===""?void 0:{text:o}}}}var rt="dsh-better/aliases.css",Uo=`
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
`;function ot(e){let n=`style[data-plugin-css=${JSON.stringify(rt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=rt,t.textContent=Uo,e.head.append(t),()=>t.remove()}var ae=require("react");var it={draft:"",draftRev:-1,phase:"plain"};function st(e){return function(t){let r=(0,ae.useSyncExternalStore)(e.store.subscribe,e.store.getSnapshot,e.store.getSnapshot),o=t.sessionId===void 0?void 0:e.inputStoreFor(t.sessionId),i=t.sessionId===void 0?void 0:e.controllerFor(t.sessionId),a=(0,ae.useSyncExternalStore)(c=>o===void 0?()=>{}:o.subscribe(c),()=>o===void 0?it:o.getSnapshot(),()=>o===void 0?it:o.getSnapshot()),s=(0,ae.useRef)(null);return(0,ae.useEffect)(()=>{let c=t.sessionId;if(c===void 0||a.phase!=="plain"||i===void 0)return;let d=i.menu.getSnapshot().open;if(d&&s.current===null)return;let l=an(r,a.draft);if(d){let f=s.current;if(f!==null&&(f.draftRev!==a.draftRev||f.spanEnd!==(l?.end??-1))){let p=setTimeout(()=>{let g=o?.getSnapshot()??a,w=e.controllerFor(c);if(w===void 0||g.phase!=="plain")return;s.current=null,w.dismiss();let h=an(e.store.getSnapshot(),g.draft);h!==void 0&&(e.bareMenuOpen.open=!0,at(w,h,g.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:g.draftRev,spanEnd:h.end})},80);return()=>clearTimeout(p)}return}if(s.current=null,l===void 0)return;let u=setTimeout(()=>{let f=o?.getSnapshot()??a,p=e.controllerFor(c);if(p===void 0||f.phase!=="plain"||p.menu.getSnapshot().open)return;let g=an(e.store.getSnapshot(),f.draft);g!==void 0&&(e.bareMenuOpen.open=!0,at(p,g,f.draftRev),e.bareMenuOpen.open=!1,s.current={draftRev:f.draftRev,spanEnd:g.end})},80);return()=>clearTimeout(u)},[r,a.draft,a.draftRev,a.phase,i,o,t.sessionId]),null}}function an(e,n){return e.prefix?Zn(e,n):Qn(e,n)}function at(e,n,t){e.toggleSource(on,{trigger:"/",query:n.query,quoted:!1,position:"leading",span:{start:n.start,end:n.end,draftRev:t}})}function ne(e){return e!==void 0&&e!=="plain"}var R=require("react");var Vo="[a-z0-9]+(?:-[a-z0-9]+)*",jo=new RegExp(`^/(${Vo})(?=\\s|$)`,"u");function pe(e,n){let t=jo.exec(e);if(t===null)return;let r=t[1]??"";if(n(r))return{name:r,start:0,end:1+r.length}}function lt(e,n,t){return e===void 0||!Number.isInteger(t)||t<e.end||t>n.length||t!==n.length?!1:/^[ \t]*$/u.test(n.slice(e.end,t))}var sn=/\s/u;function Ko(e){let n=[],t=0;for(;t<e.length;){for(;t<e.length&&sn.test(e.charAt(t));)t+=1;let r=t;for(;t<e.length&&!sn.test(e.charAt(t));)t+=1;t>r&&n.push({text:e.slice(r,t),start:r})}return n}function dt(e,n,t){if(e==="")return;let r=pe(e,n);if(r===void 0||t.length===0)return;let i=Ko(e).slice(1);if(i.length===0)return;let a=sn.test(e.charAt(e.length-1)),s=a?i[i.length-1]:i[i.length-2],c=a?void 0:i[i.length-1];if(s===void 0)return;let d=t.find(u=>u.slot===s.text);if(d===void 0)return;if(c===void 0)return{name:r.name,slot:d.slot,query:"",start:e.length};let l=c.text;if(!l.startsWith("--"))return{name:r.name,slot:d.slot,query:l,start:c.start}}function Yo(e,n){let t=e.slug.toLowerCase();if(t.startsWith(n))return 0;if(t.includes(n))return 1;if(e.summary.toLowerCase().includes(n))return 2}function Se(e,n){let t=n.trim().toLowerCase();if(t==="")return e;let r=[];for(let o of e){let i=Yo(o,t);i!==void 0&&r.push({entry:o,tier:i})}return r.sort((o,i)=>o.tier-i.tier),r.map(o=>o.entry)}function ut(e,n){let t=n.trim().toLowerCase();if(t==="")return[];let r=e.toLowerCase(),o=[],i=0;for(;i<=r.length-t.length;){let a=r.indexOf(t,i);if(a===-1)break;o.push({start:a,end:a+t.length}),i=a+t.length}return o}function ct(e,n,t,r){return e!=="Enter"&&e!=="Tab"&&e!=="ArrowUp"&&e!=="ArrowDown"||r||Se(n,t).length===0?"pass":e==="Enter"||e==="Tab"?"insert":"move"}function ln(e){return`${e.trimEnd()} `}var Xo=/\s/u;function pt(e,n){let t=pe(e,n);if(t===void 0)return;let r=e.length-1;for(;r>=0&&!Xo.test(e.charAt(r));)r-=1;let o=r+1,i=e.slice(o);if(!(i.length<2||!i.startsWith("--")))return{name:t.name,query:i,start:o}}function gt(e,n){let t=n.slice(2).toLowerCase();return e.filter(r=>r.flag.startsWith("--")?r.flag.slice(2).toLowerCase().startsWith(t):!1)}function ft(e,n){let t=0;for(let r of n){let o=r.offset+r.length;if(e>=r.offset&&e<o)return;o<=e&&(t+=r.length-1)}return e-t}function De(e,n,t,r){let o=ft(t.start,n);if(o===void 0)return;let i=ft(e.length,n);if(i!==void 0)return{start:o,end:i,draftRev:r}}function mt(e){return`${e} `}function Jo(e){let n=e.occurrences;if(!Array.isArray(n))return[];let t=[];for(let r of n){if(typeof r!="object"||r===null)continue;let o=r;typeof o.offset!="number"||typeof o.length!="number"||t.push({offset:o.offset,length:o.length})}return t}var Zo=/^\/([a-z0-9]+(?:-[a-z0-9]+)*)[ \t]*$/u,Qo=400,ht=200,yt=6,ei=240,bt={draft:"",draftRev:-1,phase:"plain"};function ni(e,n){return`${e!==""&&!/\s$/u.test(e)?" ":""}${n} `}function St(e){return e===void 0?void 0:Zo.exec(e)?.[1]}function ti(e){return e===void 0?[]:e.split(`
`).map(n=>n.trim()).filter(n=>n!=="")}var cn=240,fn=640;function Et(e){return!Number.isFinite(e)||e<=0?fn:Math.max(cn,Math.min(fn,e-24))}function ri(e,n){let t=Et(n),r=Number.isFinite(e)&&e>0?e:0,o=r===0?cn:r<=80?320:r<200?480:fn;return Math.min(Math.max(o,cn),t)}function Ct(e,n,t,r){if(!Number.isFinite(t)||t<=0)return e;let o=t-n-r;return Math.max(r,Math.min(e,Math.max(r,o)))}function oi(e,n,t){if(t<=0||typeof e.createRange!="function")return;let r=e.createRange(),o=t,i=!1,a=c=>{for(let d of Array.from(c.childNodes)){if(d.nodeType===3){let l=d.textContent??"",u=Math.min(o,l.length);if(u<=0)continue;if(i||(r.setStart(d,0),i=!0),r.setEnd(d,u),o-=u,o<=0)return!0;continue}if(a(d))return!0}return!1};if(!a(n)||o>0)return;let s=r.getBoundingClientRect();if(!(s.width===0&&s.height===0))return{left:s.left,right:s.right,top:s.top,bottom:s.bottom}}function wt(e,n){let t=e.querySelectorAll("[data-composer-text-ref]");for(let r of t){if(St(r.textContent??"")!==n)continue;let o=oi(e,r,n.length+1);if(o!==void 0)return o;let i=r.getBoundingClientRect();return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}}function Me(e){return e.defaultView?.innerWidth??0}function Lt(e,n,t,r){let o=e.top-r,i=Number.isFinite(t)&&t>0?t:0;return i===0||i<=o?{left:e.left,top:0,anchor:"above"}:{left:e.left,top:e.bottom+r,anchor:"below"}}function _e(e){return e.defaultView?.innerHeight??0}function kt(e){let n=typeof e.getSelection=="function"?e.getSelection():null,t=n?.anchorNode;if(t!=null){let s=(t.nodeType===1?t:t.parentElement)?.closest("[data-composer-text-ref]");if(s!=null){let c=n?.getRangeAt===void 0||n.rangeCount===0?void 0:n.getRangeAt(0).getBoundingClientRect();if(c!==void 0&&c.height>0)return{left:c.left,right:c.left,top:c.top,bottom:c.bottom}}}let r=e.querySelectorAll("[data-composer-text-ref]"),o=r[r.length-1];if(o===void 0)return;let i=o.getBoundingClientRect();if(!(i.width===0&&i.height===0))return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function ii(e,n,t){if(n<=0)return;if(e===void 0)return 0;let r=Math.min(e,n-1);return t==="up"?Math.max(0,r-1):Math.min(n-1,r+1)}function dn(e,n){if(!(n<=0))return e===void 0||e<0?0:Math.min(e,n-1)}function xt(e,n,t,r){let o=ut(t,r);if(o.length===0){n.append(e.createTextNode(t));return}let i=0;for(let a of o){a.start>i&&n.append(e.createTextNode(t.slice(i,a.start)));let s=e.createElement("mark");s.className="dsh-better-skill-catalog-mark",s.textContent=t.slice(a.start,a.end),n.append(s),i=a.end}i<t.length&&n.append(e.createTextNode(t.slice(i)))}function ai(e,n){let t=e.createElement("div");t.className="dsh-better-skill-catalog";let r=e.createElement("div");return r.className="dsh-better-skill-catalog-title",r.textContent=`/${n.name} ${n.slot}`,t.append(r),n.getActions()?.insertText!==void 0&&n.entries.forEach((o,i)=>{t.append(si(e,n,o,i===n.selected))}),t.style.width=`${pn(e)}px`,t}function si(e,n,t,r){let o=e.createElement("button");o.type="button",o.className=r?"dsh-better-skill-catalog-row dsh-better-skill-catalog-selected":"dsh-better-skill-catalog-row",o.addEventListener("pointerdown",s=>s.preventDefault());let i=e.createElement("span");i.className="dsh-better-skill-catalog-slug",xt(e,i,t.slug,n.match.query),o.append(i);let a=e.createElement("span");return a.className="dsh-better-skill-catalog-summary",xt(e,a,t.summary,n.match.query),o.append(a),o.addEventListener("click",()=>{let s=n.getActions(),c=s?.captureInsertion?.();if(s?.insertText===void 0||c===void 0)return;let d=De(n.getDraft(),n.getOccurrences(),n.match,c.draftRev);d!==void 0&&s.insertText(ln(t.slug),d)}),o}function li(e,n){let t=e.createElement("div");t.className="dsh-better-skill-params";let r=e.createElement("div");if(r.className="dsh-better-skill-params-title",r.textContent=`/${n.name}`,t.append(r),n.getActions()?.insertText!==void 0)for(let o of n.params)t.append(di(e,n,o.flag,o.detail));return t.style.width=`${pn(e)}px`,t}function pn(e){return Math.min(320,Et(Me(e)))}function vt(e,n,t){if(t===void 0)return;let r=4,o=Me(e),i=pn(e);n.style.width=`${i}px`;let a=Lt(t,_e(e),n.offsetHeight,r);n.style.left=`${Ct(a.left,i,o,12)}px`,a.anchor==="above"?(n.style.bottom=`${_e(e)-t.top+r}px`,n.style.top=""):(n.style.top=`${a.top}px`,n.style.bottom="")}function di(e,n,t,r){let o=e.createElement("button");o.type="button",o.className="dsh-better-skill-panel-param",o.addEventListener("pointerdown",a=>a.preventDefault());let i=e.createElement("span");if(i.className="dsh-better-skill-panel-param-flag",i.textContent=t,o.append(i),r!==""){let a=e.createElement("span");a.className="dsh-better-skill-panel-param-detail",a.textContent=r,o.append(a)}return o.addEventListener("click",()=>{let a=n.getActions(),s=a?.captureInsertion?.();if(a?.insertText===void 0||s===void 0)return;let c=De(n.getDraft(),n.getOccurrences(),n.match,s.draftRev);c!==void 0&&a.insertText(mt(t),c)}),o}function Rt(e){return function(t){let r=e.document??globalThis.document,o=t.sessionId,i=o===void 0?void 0:e.inputStoreFor(o),a=t.useInput,s=a===void 0?void 0:a(b=>b.draft),c=a===void 0?void 0:a(b=>b.phase),d=a===void 0?void 0:a(b=>b.occurrences),l=(0,R.useSyncExternalStore)(b=>i===void 0?()=>{}:i.subscribe(b),()=>i===void 0?bt:i.getSnapshot(),()=>i===void 0?bt:i.getSnapshot()),u=s??l.draft,f=c??l.phase,[p,g]=(0,R.useState)(()=>new Set),[w,h]=(0,R.useState)(void 0),[m,C]=(0,R.useState)(void 0),[S,L]=(0,R.useState)(void 0),[N,H]=(0,R.useState)(void 0),[v,E]=(0,R.useState)(void 0),[y,I]=(0,R.useState)(void 0),[D,W]=(0,R.useState)(void 0),[G,V]=(0,R.useState)(void 0),[_,$]=(0,R.useState)(void 0);(0,R.useEffect)(()=>{if(o===void 0)return;let b=!0;return e.skillNamesFor(o).then(x=>{b&&g(x)},()=>{b&&g(new Set)}),()=>{b=!1}},[o]);let ce=pe(u,b=>p.has(b)),Q=lt(ce,u,u.length)&&!ne(f)?ce?.name:void 0,k=pt(u,b=>p.has(b)),T=k!==void 0&&!ne(f)&&v!==u,A=dt(u,b=>p.has(b),w?.assists??[]),Y=w?.catalogs?.workflows??[],ee=A!==void 0&&Y.length>0&&!ne(f)&&D!==u&&!T,Qe=ce?.name??m;(0,R.useEffect)(()=>{if(o===void 0||Qe===void 0){h(void 0);return}let b=!0;return e.loadProfile(o,Qe).then(x=>{b&&h(x)},()=>{b&&h(void 0)}),()=>{b=!1}},[o,Qe]),(0,R.useEffect)(()=>{if(r===void 0||Q===void 0){L(void 0);return}let b=()=>L(wt(r,Q));b();let x=r.defaultView;return x?.addEventListener("resize",b),()=>x?.removeEventListener("resize",b)},[r,Q,u]);let ke=(0,R.useRef)(null),ie=(0,R.useRef)(null),Ae=()=>{ke.current!==null&&clearTimeout(ke.current),ke.current=null},xe=()=>{ie.current!==null&&clearTimeout(ie.current),ie.current=null};(0,R.useEffect)(()=>{if(r===void 0||o===void 0)return;let b=q=>{let z=q.target;if(!(z instanceof r.defaultView.Element))return;let Oe=z.closest("[data-composer-text-ref]");if(Oe===null)return;let J=St(Oe.textContent??"");J!==void 0&&(xe(),Ae(),ke.current=setTimeout(()=>{ke.current=null,C(J),L(wt(r,J)),H(e.loadUsage(o,J))},Qo))},x=q=>{let z=q.target;z instanceof r.defaultView.Element&&z.closest("[data-composer-text-ref]")!==null&&(Ae(),xe(),ie.current=setTimeout(()=>{ie.current=null,C(void 0)},ht))};return r.addEventListener("pointerover",b,!0),r.addEventListener("pointerout",x,!0),()=>{Ae(),xe(),r.removeEventListener("pointerover",b,!0),r.removeEventListener("pointerout",x,!0)}},[r,o]),(0,R.useEffect)(()=>{if(r===void 0||m===void 0)return;let b=x=>{x.key==="Escape"&&C(void 0)};return r.addEventListener("keydown",b),()=>r.removeEventListener("keydown",b)},[r,m]);let X=(0,R.useRef)(u);X.current=u;let ve=(0,R.useRef)(void 0);ve.current=t.inputActions??(o===void 0?void 0:e.actionsFor(o));let Pe=(0,R.useRef)([]);Pe.current=Jo({draft:u,draftRev:l.draftRev,phase:f,occurrences:d??l.occurrences});let en=(0,R.useRef)(void 0),nn=(0,R.useRef)(void 0);return(0,R.useEffect)(()=>{if(r===void 0||Q===void 0||S===void 0)return;let b=ti(w?.argumentHint);if(b.length===0)return;let x=ui(r,S,b);return r.body.append(x),()=>x.remove()},[r,Q,S,w]),(0,R.useEffect)(()=>{if(r===void 0||m===void 0||T)return;let b=ci(r,e,{name:m,profile:w,usage:N,box:S,sessionId:o,getActions:()=>ve.current,getDraft:()=>X.current,onEnter:xe,onLeave:()=>{Ae(),xe(),ie.current=setTimeout(()=>{ie.current=null,C(void 0)},ht)}});return r.body.append(b),()=>b.remove()},[r,m,w,N,S,o,T]),(0,R.useEffect)(()=>{if(r===void 0||!T){I(void 0);return}let b=()=>I(kt(r));b();let x=r.defaultView;return x?.addEventListener("resize",b),()=>x?.removeEventListener("resize",b)},[r,T,u]),(0,R.useEffect)(()=>{if(r===void 0||!T||k===void 0)return;let b=gt(w?.params??[],k.query);if(b.length===0)return;let x=li(r,{name:k.name,match:k,params:b,getActions:()=>ve.current,getDraft:()=>X.current,getOccurrences:()=>Pe.current});return en.current=x,r.body.append(x),vt(r,x,y),()=>{en.current=void 0,x.remove()}},[r,T,k,w,y]),(0,R.useEffect)(()=>{if(r===void 0||!T)return;let b=x=>{x.key==="Escape"&&E(X.current)};return r.addEventListener("keydown",b),()=>r.removeEventListener("keydown",b)},[r,T]),(0,R.useEffect)(()=>{if(r===void 0||!T)return;let b=x=>{let q=en.current,z=x.target;q!==void 0&&z instanceof Node&&q.contains(z)||E(X.current)};return r.addEventListener("pointerdown",b,!0),()=>r.removeEventListener("pointerdown",b,!0)},[r,T]),(0,R.useEffect)(()=>{if(r===void 0||!ee){V(void 0);return}let b=()=>V(kt(r));b();let x=r.defaultView;return x?.addEventListener("resize",b),()=>x?.removeEventListener("resize",b)},[r,ee,u]),(0,R.useEffect)(()=>{$(void 0)},[A?.query]),(0,R.useEffect)(()=>{if(r===void 0||!ee||A===void 0)return;let b=Se(Y,A.query);if(b.length===0)return;let x=ai(r,{name:A.name,slot:A.slot,match:A,entries:b,selected:dn(_,b.length)??0,getActions:()=>ve.current,getDraft:()=>X.current,getOccurrences:()=>Pe.current});return nn.current=x,r.body.append(x),vt(r,x,G),()=>{nn.current=void 0,x.remove()}},[r,ee,A,Y,_,G]),(0,R.useEffect)(()=>{if(r===void 0||!ee)return;let b=x=>{if(x.key==="Escape"){W(X.current);return}if(x.key!=="ArrowUp"&&x.key!=="ArrowDown"&&x.key!=="Enter"&&x.key!=="Tab"||x.key==="Tab"&&x.shiftKey)return;let q=ct(x.key,Y,A?.query??"",x.isComposing);if(q==="pass")return;if(x.preventDefault(),x.stopPropagation(),q==="insert"){let J=Se(Y,A?.query??""),Gn=dn(_,J.length),zn=Gn===void 0?void 0:J[Gn];if(zn===void 0||A===void 0)return;let tn=ve.current,$n=tn?.captureInsertion?.();if(tn?.insertText===void 0||$n===void 0)return;let qn=De(X.current,Pe.current,A,$n.draftRev);if(qn===void 0)return;tn.insertText(ln(zn.slug),qn);return}let z=Se(Y,A?.query??"").length,Oe=x.key==="ArrowUp"?"up":"down";$(J=>ii(dn(J,z),z,Oe))};return r.addEventListener("keydown",b,!0),()=>r.removeEventListener("keydown",b,!0)},[r,ee,A,Y,_]),(0,R.useEffect)(()=>{if(r===void 0||!ee)return;let b=x=>{let q=nn.current,z=x.target;q!==void 0&&z instanceof Node&&q.contains(z)||W(X.current)};return r.addEventListener("pointerdown",b,!0),()=>r.removeEventListener("pointerdown",b,!0)},[r,ee]),null}}function ui(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-hint",r.textContent=t.join(`
`);let o=n.right+yt>Me(e)-ei;return r.style.left=`${o?n.left:n.right+yt}px`,r.style.top=`${o?n.bottom+2:n.top}px`,r}function ci(e,n,t){let r=e.createElement("div");r.className="dsh-better-skill-panel",r.addEventListener("pointerenter",t.onEnter),r.addEventListener("pointerleave",t.onLeave);let o=e.createElement("div");o.className="dsh-better-skill-panel-title",o.textContent=`/${t.name}`,r.append(o);let i=t.profile?.description;if(i!==void 0&&i!==""){let l=e.createElement("div");l.className="dsh-better-skill-panel-desc",l.textContent=i,l.title=i,r.append(l)}let a=t.profile?.metadata??{},s=Object.keys(a);if(s.length>0){let l=e.createElement("div");l.className="dsh-better-skill-panel-section",l.append(un(e,n.translate("skill.metadata")));for(let u of s){let f=e.createElement("div");f.textContent=`${u}: ${a[u]??""}`,l.append(f)}r.append(l)}let c=t.profile?.path;if(c!==void 0&&c!==""){r.append(un(e,n.translate("skill.path")));let l=e.createElement("div");l.className="dsh-better-skill-panel-path",l.textContent=c,r.append(l)}if(t.usage!==void 0){let l=e.createElement("div");l.className="dsh-better-skill-panel-counts",l.textContent=`${n.translate("skill.usage.session")} ${t.usage.session}`,t.usage.workspace!==void 0&&(l.textContent+=` \xB7 ${n.translate("skill.usage.workspace")} ${t.usage.workspace}`),r.append(l)}let d=t.profile?.params??[];if(d.length>0&&t.getActions()?.insertText!==void 0){r.append(un(e,n.translate("skill.params")));for(let l of d)r.append(fi(e,n,t,l.flag,l.detail))}{let u=Me(e),f=ri(i?.length??0,u);if(r.style.width=`${f}px`,t.box!==void 0){let p=Lt(t.box,_e(e),r.offsetHeight,4);r.style.left=`${Ct(p.left,f,u,12)}px`,p.anchor==="above"?(r.style.bottom=`${_e(e)-t.box.top+4}px`,r.style.top=""):(r.style.top=`${p.top}px`,r.style.bottom="")}}return r}function un(e,n){let t=e.createElement("div");return t.className="dsh-better-skill-panel-label",t.textContent=n,t}function fi(e,n,t,r,o){let i=e.createElement("button");i.type="button",i.className="dsh-better-skill-panel-param",i.title=n.translate("skill.hint.insert"),i.addEventListener("pointerdown",s=>s.preventDefault());let a=e.createElement("span");if(a.className="dsh-better-skill-panel-param-flag",a.textContent=r,i.append(a),o!==""){let s=e.createElement("span");s.className="dsh-better-skill-panel-param-detail",s.textContent=o,i.append(s)}return i.addEventListener("click",()=>{let s=t.getActions();if(s?.insertText===void 0||s.captureInsertion===void 0)return;let c=s.captureInsertion();s.insertText(ni(t.getDraft(),r),c)}),i}var Tt="dsh-better/skill-enhancer.css",pi=`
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
`;function At(e){if(e===void 0)return()=>{};let n=`style[data-plugin-css=${JSON.stringify(Tt)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=Tt,t.textContent=pi,e.head.append(t),()=>t.remove()}function Pt(e,n,t){if(n===void 0||n===""||e.length===0)return;let r=0;for(let o of e){if(o.cwd!==n)continue;let i=o.usage?.[t];typeof i=="number"&&Number.isFinite(i)&&(r+=i)}return r}var O=require("react");var gi="@deepseek-ai/dsh-client-ui-commands/PopupSelectView.module.css";function Ot(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${gi}"]`)?.textContent??"",r=i=>new RegExp(`\\.(\\w+_${i})\\{`,"u").exec(t)?.[1],o={badges:"dshBetter_badges",badgeChip:"dshBetter_badgeChip",badgeChipOn:"dshBetter_badgeChipOn",card:r("card"),viewport:r("viewport"),row:r("row"),rowActive:r("rowActive"),label:r("label"),labelText:r("labelText"),badge:r("badge"),detail:r("detail"),check:r("check"),status:r("status"),search:r("search"),error:r("error"),errorText:r("errorText"),retry:r("retry")};for(let[i,a]of Object.entries(o))if(!(i==="badges"||i==="badgeChip"||i==="badgeChipOn")&&a===void 0)return;return o}function gn(e,n){for(let t of e)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return r.reasoning}}function It(e,n){let t=gn(e,n)?.efforts;return t===void 0?[]:[...t]}function Nt(e,n){if(e.length===0)return;let t=r=>r!==void 0&&e.some(o=>o.id===r);return t(n.remembered)?n.remembered:n.isCurrent&&t(n.currentEffort)?n.currentEffort:t(n.defaultEffort)?n.defaultEffort:e[0]?.id}function mi(e){return e.length>1}function Dt(e){return mi(e)?e:[]}var j=require("react/jsx-runtime");function We(e){let n=e.group?.name;if(n===void 0)return;let t=`${n}/`,r=e.id.startsWith(t)?e.id.slice(t.length):e.id;return{provider:n,model:r}}function hi(e,n){let t=We(e);return Dt(t===void 0?[]:It(n??[],t))}function _t({option:e,active:n,catalog:t,pointed:r,classes:o,primitives:i,onChoose:a,onPickEffort:s,onHover:c,t:d}){let l=hi(e,t),u=i.IconCheckOutlineRegular;return(0,j.jsxs)("div",{role:"option","aria-selected":n,"aria-label":e.badge===void 0?void 0:`${e.label} ${e.badge}`,className:n?`${o.row} ${o.rowActive}`:o.row,onClick:a,onMouseEnter:c,children:[(0,j.jsxs)("span",{className:o.label,children:[(0,j.jsx)("span",{className:o.labelText,children:e.label}),e.badge!==void 0&&(0,j.jsx)("sup",{className:o.badge,children:e.badge})]}),e.detail!==void 0&&(0,j.jsx)("span",{className:o.detail,children:e.detail}),l.length>0&&(0,j.jsx)("span",{className:o.badges,role:"group","aria-label":d?.("listbox.aria")??"",children:l.map(f=>(0,j.jsx)("button",{type:"button",className:f.id===r?`${o.badgeChip} ${o.badgeChipOn}`:o.badgeChip,title:f.description??f.name,onClick:p=>{p.stopPropagation(),s(f.id)},children:f.name},f.id))}),e.active===!0&&l.length===0&&(0,j.jsx)("span",{className:o.check,children:u===void 0?null:(0,j.jsx)(u,{})})]})}function Fe(e){let n=new Map;for(let t of e){let r=t.group?.name,o=n.get(r);o!==void 0?o.rows.push(t):n.set(r,{group:t.group,rows:[t]})}return[...n.values()]}function Be(e){let n=Fe(e);return n.some(t=>t.group!==void 0)?n.flatMap(t=>t.rows):[...e]}function Mt(e,n,t){return t===void 0?e.filter(r=>r.label.toLowerCase().includes(n)):Fe(e).flatMap(r=>t(r.rows.map(o=>({name:o.label,option:o})),n).map(o=>o.option))}var mn=new WeakSet;async function Wt(e,n){let t=e.binding,r=e.state.getSnapshot();if(t===null||r.submitting||mn.has(e))return;mn.add(e);let o=!1;e.state.set?.({...r,submitting:!0,confirming:null,acknowledged:!1,error:null});try{let i=n();if(i===void 0)return;await i,t!==null&&e.binding===t&&e.deps?.consume?.(t.segment)}catch(i){console.error("[dsh-better] /model direct selection failed:",i),o=!0,e.binding===t&&e.state.set?.({...e.state.getSnapshot(),submitting:!1,error:yi(i)})}finally{mn.delete(e),!o&&e.binding===t&&e.dismiss({focusComposer:!0})}}function yi(e){return e instanceof Error?e.message:String(e)}var bi="@deepseek-ai/dsh-client-ui-primitives";function He(e){if(e===null)return{};let n;try{n=e(bi)}catch{return{}}if(n===null||typeof n!="object")return{};let t=n,r=h=>typeof h=="function"||typeof h=="object"&&h!==null,o=h=>{let m=t[h];return r(m)?m:void 0},i=h=>{let m=t[h];return typeof m=="function"?m:void 0},a={},s=o("MenuSurface");s!==void 0&&(a.MenuSurface=s);let c=o("MenuGroup");c!==void 0&&(a.MenuGroup=c);let d=o("IconCheckOutlineRegular");d!==void 0&&(a.IconCheckOutlineRegular=d);let l=o("IconDataOutlineRegular");l!==void 0&&(a.IconDataOutlineRegular=l);let u=o("IconChevronDownOutlineRegular");u!==void 0&&(a.IconChevronDownOutlineRegular=u);let f=o("Tag");f!==void 0&&(a.Tag=f);let p=i("useAnchoredMaxHeight");p!==void 0&&(a.useAnchoredMaxHeight=p);let g=i("observeStickyMenuGroups");g!==void 0&&(a.observeStickyMenuGroups=g);let w=i("rankByName");return w!==void 0&&(a.rankByName=w),a}function wi(e){if(e===void 0)return[];let n=[e.name,e.label].map(t=>t.trim().toLowerCase()).filter(t=>t!=="");return[...new Set(n)]}function ki(e,n){return wi(e.group).some(t=>t.includes(n))}function xi(e,n,t,r){return t==="fuzzy-label"?Mt(e,n,r):Be(e).filter(o=>o.label.toLowerCase().includes(n)||o.detail?.toLowerCase().includes(n)===!0)}function Ft(e,n,t,r){let o=n.trim().toLowerCase();if(o==="")return Be(e);let i=xi(e,o,t,r),a=new Set(i),s=Be(e).filter(c=>!a.has(c)&&ki(c,o));return[...i,...s]}var M=require("react/jsx-runtime"),zt="model",Bt=320;function vi(e){return e.command!==zt||!e.open||e.status!=="ready"||e.confirming!==null||e.options.length===0?!1:e.submitting||e.error===null}function Si(e){return e===void 0?!1:/Android|iPhone|iPad|iPod/i.test(e.userAgent)||e.platform==="MacIntel"&&e.maxTouchPoints>1}var Ei={subscribe:()=>()=>{},getSnapshot:()=>({open:!1,command:null,status:"pending",options:[],search:"",searchLabels:null,searchMode:"substring",active:0,submitting:!1,confirming:null,acknowledged:!1,error:null})};function $t(e){let n=He(e.load);function t(r){let o=r.popup,i=o?.state??Ei,a=(0,O.useCallback)(l=>i.subscribe(l),[i]),s=(0,O.useCallback)(()=>i.getSnapshot(),[i]),c=(0,O.useSyncExternalStore)(a,s),d=e.native();return o===void 0||d===void 0?null:!vi(c)||o.settle===void 0?(0,M.jsx)(d,{...r}):(0,M.jsx)(Ci,{popup:o,state:c,t:r.t,primitives:n,doc:e.document,catalog:r.catalog,current:r.current,selectModel:r.selectModel})}return t}function Ci({popup:e,state:n,t,primitives:r,doc:o,catalog:i,current:a,selectModel:s}){let c=(0,O.useRef)(null),d=(0,O.useRef)(null),l=(0,O.useRef)(null),u=(0,O.useMemo)(()=>Ot(o),[o]),f=n.searchMode,p=(0,O.useMemo)(()=>Ft(n.options,n.search,f,r.rankByName),[n.options,n.search,f,r.rankByName]),g=(0,O.useMemo)(()=>Fe(p),[p]),[w,h]=(0,O.useState)({}),[m,C]=(0,O.useState)(()=>Ht(p));(0,O.useEffect)(()=>{C(Ht(p))},[n.search,n.options]);let S=Gt(p,m),L=Li(r,c,n);(0,O.useEffect)(()=>{let k=l.current;if(!(k===null||r.observeStickyMenuGroups===void 0))return r.observeStickyMenuGroups(k)},[r.observeStickyMenuGroups,n.open,n.status,g]),(0,O.useEffect)(()=>{c.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"})},[S,p]),(0,O.useEffect)(()=>{if(!n.open)return;let k=T=>{let A=c.current;A!==null&&T.target instanceof Node&&A.contains(T.target)||e.dismiss()};return o?.addEventListener("pointerdown",k,!0),()=>{o?.removeEventListener("pointerdown",k,!0)}},[o,e,n.open]),(0,O.useEffect)(()=>{n.open&&(Si(o?.defaultView?.navigator)||d.current?.focus())},[o,n.open]);let N=(0,O.useCallback)((k,T)=>{if(T===void 0||s===void 0){e.settle?.(e.binding,k);return}let A=We(k);if(A===void 0){e.settle?.(e.binding,k);return}Wt(e,()=>s({...A,reasoningEffort:T}))},[e,s]),H=(0,O.useCallback)(k=>{let T=We(k);if(T===void 0)return;let A=gn(i??[],T);return Nt(A?.efforts??[],{remembered:w[k.id],isCurrent:a?.provider===T.provider&&a?.model===T.model,currentEffort:a?.reasoningEffort,defaultEffort:A?.defaultEffort})},[i,a,w]),v=(0,O.useCallback)(k=>{N(k,H(k))},[H,N]),E=(0,O.useCallback)((k,T)=>{h(A=>({...A,[k.id]:T})),N(k,T)},[N]),y=(0,O.useCallback)(()=>{let k=p[S];k!==void 0&&v(k)},[S,v,p]),I=(0,O.useCallback)(k=>{p.length!==0&&C(T=>(Gt(p,T)+k+p.length)%p.length)},[p]),D=k=>{switch(k.key){case"ArrowDown":k.preventDefault(),I(1);return;case"ArrowUp":k.preventDefault(),I(-1);return;case"Enter":k.preventDefault(),y();return;case"Tab":if(!k.shiftKey&&p.length===0)return;k.preventDefault(),k.shiftKey?e.dismiss({focusComposer:!0}):y();return;case"Escape":k.preventDefault(),e.dismiss({focusComposer:!0});return;default:}};if(u===void 0)return null;let W=n.searchLabels?.placeholder??t?.("search.placeholder")??"",G=n.searchLabels===null?t?.("status.empty")??"":n.options.length===0?n.searchLabels.empty:n.searchLabels.noResults,V=(k,T)=>(0,M.jsx)(_t,{option:k,active:T===S,catalog:i,pointed:T===S?H(k):void 0,classes:u,primitives:r,onChoose:()=>{v(k)},onPickEffort:A=>{E(k,A)},onHover:()=>{C(T)},t},k.id),_=0,$=g.map(({group:k,rows:T})=>{let A=T.map(Y=>V(Y,_++));return k===void 0?(0,M.jsx)(O.Fragment,{children:A},"ungrouped"):r.MenuGroup===void 0?(0,M.jsx)(O.Fragment,{children:A},`group:${k.name}`):(0,M.jsx)(r.MenuGroup,{label:k.label,children:A},`group:${k.name}`)}),ce=(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("input",{ref:d,className:u.search,type:"text",placeholder:W,"aria-label":t?.("search.aria")??"",value:n.search,readOnly:n.submitting,onChange:k=>{e.setSearch(k.currentTarget.value)}}),n.submitting&&(0,M.jsx)("div",{className:u.status,children:t?.("status.applying")??""}),!n.submitting&&p.length===0&&(0,M.jsx)("div",{className:u.status,children:G}),p.length>0&&(0,M.jsx)("div",{ref:l,role:"listbox","aria-label":t?.("listbox.aria")??"",className:u.viewport,children:$})]}),Q={className:u.card,style:{maxHeight:L},"aria-label":t?.("overlay.aria")??zt,onKeyDown:D};return r.MenuSurface===void 0?(0,M.jsx)("div",{ref:c,...Q,children:ce}):(0,M.jsx)(r.MenuSurface,{ref:c,...Q,children:ce})}function Ht(e){let n=e.findIndex(t=>t.active===!0);return n===-1?0:n}function Gt(e,n){return e.length===0?0:Math.min(Math.max(n,0),e.length-1)}function Li(e,n,t){let r=e.useAnchoredMaxHeight;return r===void 0?Bt:r(n,Bt,t)}var U=require("react");var hn="application/x-dsh-composer+json";var Ri=Object.freeze({png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff"});function qt(e){return JSON.stringify({v:1,text:e.text,attachments:e.attachments.map(n=>({path:n.path,name:n.name,type:n.type,kind:n.kind}))})}function Ut(e){if(typeof e!="string"||e==="")return;let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(t.v!==1)return;let r=typeof t.text=="string"?t.text:"",o=Array.isArray(t.attachments)?t.attachments:[],i=[];for(let a of o){if(a===null||typeof a!="object")continue;let s=a,c=s.path;typeof c!="string"||c===""||i.push({path:c,name:typeof s.name=="string"&&s.name!==""?s.name:bn(c),type:typeof s.type=="string"?s.type:"",kind:s.kind==="image"?"image":"file"})}return{text:r,attachments:i}}function yn(e,n){if(n.length===0)return e;let t=n.join(`
`);return e===""?t:`${e.replace(/\n+$/u,"")}

${t}`}function Vt(e){if(e==="")return;let n=e.split(`
`),t=[],r=n.length;for(let i=n.length-1;i>=0;i-=1){let a=n[i]??"";if(a.trim()===""){if(t.length>0){r=i;continue}continue}let s=Ti(a);if(s===void 0)break;t.unshift(s),r=i}return t.length===0?void 0:{text:n.slice(0,r).join(`
`).replace(/\n+$/u,""),paths:t}}function Ti(e){let n=e.trim();if(n.startsWith("@")&&(n=n.slice(1)),n.startsWith('"')&&n.endsWith('"')&&n.length>1&&(n=n.slice(1,-1)),n!==""&&Ai(n)&&!/[\u0000-\u001f\u007f]/u.test(n)&&!/["\u2018\u2019\u201c\u201d\u300c\u300d\u300e\u300f\u3002\uff01\uff1f\uff1b\uff1a\uff0c\u3001\u2026*?;<>|&$`!#=]/u.test(n)&&!/(?:^|\s)-{1,2}\S/u.test(n)&&!/ line:\d+(?:-\d+)?$/u.test(n))return n}function Ai(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function jt(e){let n=/\.([A-Za-z0-9]+)$/u.exec(e);if(n!==null)return Ri[n[1]?.toLowerCase()??""]}function bn(e){return e.split(/[\\/]/u).filter(t=>t!=="").at(-1)??e}function Kt(e,n){let t=new Set(n),r=[],o=[];for(let i of e){if(t.has(i.path)){o.push(i.path);continue}t.add(i.path),r.push(i)}return{accepted:r,duplicates:o}}var ge=require("react/jsx-runtime"),Pi="data-dsh-better-attach-item",Oi="data-dsh-better-attach-selected",Ii=4500,Ni=new Set(["a","c","x","insert"]),Di=new Set(["meta","control","shift","alt","altgraph","capslock","os"]),_i=/\s/u;function Xt(e){function n(t){let r=e.native();return r===void 0?null:(0,ge.jsx)(Mi,{native:r,props:t,deps:e})}return n}function Mi({native:e,props:n,deps:t}){let r=(0,U.useRef)(null),[o,i]=(0,U.useState)(!1),[a,s]=(0,U.useState)(null),c=(n.attachments??[]).length>0,d=(0,U.useRef)(n);d.current=n;let l=(0,U.useRef)(o);l.current=o;let u=(p,g)=>n.t?.(p,g)??t.translate()?.(p,g)??"",f=(0,U.useRef)(u);return f.current=u,(0,U.useEffect)(()=>{let p=r.current;if(p===null)return;let g=p.querySelector('[role="group"]');if(g!==null)for(let w of Array.from(g.children)){if(!(w instanceof HTMLElement))continue;w.toggleAttribute(Pi,!0);let h=Hi(w);h!==null&&h.toggleAttribute(Oi,o)}},[o,n.attachments]),(0,U.useEffect)(()=>{if(a===null)return;let p=globalThis.setTimeout(()=>{s(null)},Ii);return()=>{globalThis.clearTimeout(p)}},[a]),(0,U.useEffect)(()=>{let p=r.current;if(p===null)return;let g=p.closest("[data-composer-card]");if(!(g instanceof HTMLElement))return;let w=g.ownerDocument,h=y=>(y instanceof Element?y:y instanceof Node?y.parentElement:null)?.closest("[contenteditable]")??null,m=()=>{l.current&&i(!1)},C=()=>{let y=g.ownerDocument.getSelection();return y!==null&&!y.isCollapsed&&y.toString()!==""},S=y=>y instanceof Node&&g.contains(y),L=y=>{let I=y.key.toLowerCase();if(Di.has(I))return;let D=y.metaKey||y.ctrlKey;if(D&&!y.altKey&&I==="a"){S(y.target)&&h(y.target)?.getAttribute("contenteditable")==="true"&&i(!0);return}if(D&&!y.altKey&&I==="c"&&l.current&&S(y.target)&&!C()){y.preventDefault(),Fi(d.current,t,s,f.current);return}D&&!y.altKey&&Ni.has(I)||m()},N=()=>{m()},H=y=>{let D=d.current.attachments??[],W=y.clipboardData;if(!l.current||D.length===0||W===null)return;let G=[],V=[];for(let _ of D){let $=t.pathOf(_.file);if($===""){V.push(_.file.name);continue}G.push({path:$,name:_.file.name,type:_.file.type,kind:_.kind})}if(G.length>0){let _=W.getData("text/plain");W.setData(hn,qt({text:_,attachments:G})),W.setData("text/plain",yn(_,G.map($=>$.path)))}V.length>0&&s(f.current("attach.copySkipped",{count:String(V.length)}))},v=y=>{let I=y.clipboardData;if(I===null||h(y.target)===null||Array.from(I.types).includes("Files"))return;let D=()=>d.current,W=Ut(I.getData(hn)),G=W===void 0?Vt(I.getData("text/plain")):void 0;if(W===void 0&&G===void 0)return;let V=Wi(d.current.phase?.(),f.current);if(V!==void 0){y.preventDefault(),y.stopPropagation(),s(V);return}if(y.preventDefault(),y.stopPropagation(),m(),W!==void 0){Yt(W,D,t,s,f.current);return}G!==void 0&&Yt({text:G.text,attachments:G.paths.map(_=>{let $=jt(_)??"";return{path:_,name:bn(_),type:$,kind:$===""?"file":"image"}})},D,t,s,f.current)};w.addEventListener("keydown",L,!0),g.addEventListener("paste",v,!0);let E=y=>{let I=y.relatedTarget;I instanceof Node&&g.contains(I)||m()};return g.addEventListener("focusout",E),w.addEventListener("copy",H),w.addEventListener("pointerdown",N,!0),()=>{w.removeEventListener("keydown",L,!0),w.removeEventListener("copy",H),g.removeEventListener("paste",v,!0),g.removeEventListener("focusout",E),w.removeEventListener("pointerdown",N,!0)}},[t]),(0,ge.jsxs)("div",{ref:r,className:c?"dshBetter_railHost":"dshBetter_railHostEmpty",children:[(0,ge.jsx)(e,{...n}),a!==null&&(0,ge.jsx)("div",{className:"dshBetter_attachNotice",role:"status",children:a})]})}function Wi(e,n){return ne(e)?n("attach.pasteBusy"):void 0}function Fi(e,n,t,r){let o=e.attachments??[],i=[],a=0;for(let s of o){let c=n.pathOf(s.file);c===""?a+=1:i.push(c)}i.length>0&&globalThis.navigator?.clipboard?.writeText(yn("",i)).catch(()=>{t(r("attach.copyFailed"))}),a>0&&t(r("attach.copySkipped",{count:String(a)}))}function Yt(e,n,t,r,o){let i=n();if(wn(i,e.text),e.attachments.length===0)return;let a=t.reader(),s=i.sessionId;if(a===void 0||s===void 0){wn(i,e.attachments.map(l=>l.path).join(`
`));return}let c=(i.attachments??[]).map(l=>t.pathOf(l.file)).filter(l=>l!==""),{accepted:d}=Kt(e.attachments,c);d.length!==0&&(async()=>{let l=[],u=[],f=0;for(let g of d){let w=await Bi(a,s,g);w.kind==="file"?l.push(w.file):w.kind==="mention"?u.push(w.mention):f+=1}let p=n();u.length>0&&wn(p,u.join(" ")),l.length>0&&p.onAddFiles?.(l),f>0&&r(o("attach.pasteMissing",{count:String(f)})),u.length>0&&r(o("attach.pasteReferenced",{count:String(u.length)}))})()}function wn(e,n){if(n==="")return;let t=e.inputActions,r=t?.captureInsertion?.();t?.insertText===void 0||r===void 0||t.insertText(n,r)}async function Bi(e,n,t){let r=await e.readBytes?.(n,t.path,{});if(r!==void 0&&r.ok)return{kind:"file",file:new File([r.value.data],t.name,{type:t.type})};let o=await e.stat?.(n,t.path);return o!==void 0&&o.ok?{kind:"mention",mention:Gi(t.path)}:{kind:"missing"}}function Hi(e){let n=e.querySelector("img")?.parentElement;if(n!=null)return n;let t=e.firstElementChild;return t instanceof HTMLElement?t:null}function Gi(e){return _i.test(e)?`@"${e}"`:`@${e}`}var zi="better.focusComposer",$i=Object.freeze(["focus input","focus composer","message input"]),Ee="command.focusComposer",qi=Object.freeze(["page","editable","terminal"]),Ui=Object.freeze({"desktop:macos":{code:"Space",modifiers:["primary"]},"desktop:windows":{code:"Space",modifiers:["primary","shift"]},"web:macos":{code:"Space",modifiers:["primary","shift"]},"web:windows":{code:"Space",modifiers:["primary","shift"]}}),Vi="[data-composer-input], [role='textbox'][aria-multiline='true']";function Zt(e){return e===void 0||typeof e.querySelector!="function"?!1:e.querySelector(Vi)!=null}function kn(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}var Jt=e=>typeof e=="string"&&e!==""?e:void 0;function Ge(e){let t=kn(e,"uiSession")?.adapter?.current?.getSnapshot?.();if(t!==void 0)return Jt(t.key);let r=kn(e,"sessions");return Jt(r?.list?.getSnapshot?.()?.current)}function Qt(e,n){try{let t=e.sessions?.scope?.(n);if(t===void 0)return!1;let o=kn(t,"conversation")?.input?.for?.(t);return o===void 0||typeof o.focus!="function"?!1:(o.focus(),!0)}catch{return!1}}function ji(e){return(n={})=>{if(n.modal!=null)return{status:"pass"};if(!e.composerMounted())return{status:"pass"};let t=e.currentSessionId();return t===void 0?{status:"pass"}:{status:"handled",run:()=>{e.focusComposer(t)}}}}function Ki(e,n){return{id:zi,label:n,aliases:$i,defaults:Ui,regions:qi,modals:[],resolve:ji(e)}}function er(e,n,t,r){if(e===void 0||typeof e.register!="function")return()=>{};try{return e.register(Ki(n,t))}catch(o){return r?.(o instanceof Error?o.message:String(o)),()=>{}}}var nr=Object.freeze({zh:{"overlay.aria":"\u9009\u62E9\u6A21\u578B","listbox.aria":"\u6A21\u578B\u5339\u914D\u9879","search.aria":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B","search.placeholder":"\u641C\u7D22\u4F9B\u5E94\u5546\u6216\u6A21\u578B\u2026","status.empty":"\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u3002","status.applying":"\u6B63\u5728\u5207\u6362\u2026",retry:"\u91CD\u8BD5","trigger.selectAria":"\u9009\u62E9\u6A21\u578B","trigger.aria":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.ariaEffort":"\u5F53\u524D\u6A21\u578B {model}\uFF0C\u63A8\u7406\u7B49\u7EA7 {effort}\uFF0C\u70B9\u51FB\u5207\u6362","trigger.fallback":"\u9009\u62E9\u6A21\u578B","trigger.loading":"\u52A0\u8F7D\u6A21\u578B\u2026",[Ee]:"\u805A\u7126\u8F93\u5165\u6846","attach.copySkipped":"{count} \u4E2A\u9644\u4EF6\u6765\u81EA\u526A\u8D34\u677F\u3001\u6CA1\u6709\u672C\u5730\u8DEF\u5F84\uFF0C\u672A\u590D\u5236","attach.pasteMissing":"{count} \u4E2A\u9644\u4EF6\u5BF9\u5E94\u7684\u6587\u4EF6\u5DF2\u4E0D\u5B58\u5728\uFF0C\u672A\u7C98\u8D34","attach.pasteReferenced":"{count} \u4E2A\u9644\u4EF6\u8D85\u51FA\u5355\u6B21\u8BFB\u53D6\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A\u8DEF\u5F84\u5F15\u7528","attach.copyFailed":"\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u8FD9\u6B21\u526A\u8D34\u677F\u5199\u5165","attach.pasteBusy":"\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u7C98\u8D34","compaction.reading":"\u538B\u7F29 {count} \u6B21","compaction.readingOne":"\u538B\u7F29 1 \u6B21","compaction.tooltip":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21","compaction.tooltipWithFailures":"\u672C\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29 {count} \u6B21\uFF0C\u53E6\u6709 {failures} \u6B21\u538B\u7F29\u5931\u8D25","tabs.nav":"Tab \u7BA1\u7406","tabs.heading":"Tab \u7BA1\u7406","tabs.chat":"\u5BF9\u8BDD","tabs.chatNote":"\u56FA\u5B9A\u5728\u6807\u7B7E\u680F\u6700\u524D\uFF0C\u4E0D\u53EF\u9690\u85CF\u6216\u62D6\u52A8","tabs.empty":"\u8FD8\u6CA1\u6709\u63D2\u4EF6\u6CE8\u518C\u4F1A\u8BDD\u6807\u7B7E\u3002","tabs.show":"\u5728\u6807\u7B7E\u680F\u663E\u793A{label}","tabs.hide":"\u4ECE\u6807\u7B7E\u680F\u9690\u85CF{label}","alias.nav":"\u6280\u80FD\u522B\u540D","alias.heading":"\u6280\u80FD\u522B\u540D","alias.prefix.title":"\u9700\u8981\u659C\u6760\u524D\u7F00","alias.prefix.on":"\u6253\u5F00\u5219\u9700\u8981\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.prefix.off":"\u6253\u5F00\u5219\u65E0\u9700\u8F93\u5165 \u201C/\u201D \u8FDB\u884C\u5339\u914D","alias.table.keyword":"\u5173\u952E\u8BCD","alias.table.target":"\u6280\u80FD\u6216\u547D\u4EE4","alias.table.params":"\u53C2\u6570","alias.table.paramsPlaceholder":"\u53EF\u9009\uFF0C\u5982 run","alias.table.actions":"\u64CD\u4F5C","alias.add":"\u6DFB\u52A0\u522B\u540D","alias.remove":"\u5220\u9664\u522B\u540D {keyword}","alias.unnamed":"\uFF08\u672A\u547D\u540D\uFF09","alias.empty":"\u8FD8\u6CA1\u6709\u522B\u540D\u3002\u4F8B\u5982\uFF1Awf \u2192 /flow-workflow run","alias.footnote":"\u8F93\u5165\u5173\u952E\u8BCD\u540E\u4ECE\u9762\u677F\u9009\u62E9\u5373\u53EF\u63D2\u5165\u5B8C\u6574\u8C03\u7528\uFF1B\u6539\u5B8C\u7ACB\u5373\u751F\u6548\u3002","alias.menu.section":"\u6280\u80FD\u522B\u540D","alias.menu.params":"\u53C2\u6570\uFF1A{value}","skill.metadata":"\u5143\u6570\u636E","skill.path":"\u5730\u5740","skill.usage.session":"\u672C\u4F1A\u8BDD\u8C03\u7528","skill.usage.workspace":"\u672C\u5DE5\u4F5C\u533A\u8C03\u7528","skill.params":"\u53C2\u6570","skill.hint.insert":"\u70B9\u51FB\u63D2\u5165","continue.label":"\u7EE7\u7EED","continue.sending":"\u7EE7\u7EED\u4E2D\u2026","link.copy":"\u590D\u5236","link.copied":"\u5DF2\u590D\u5236","link.copyFailed":"\u590D\u5236\u5931\u8D25","link.copyAria":"\u590D\u5236\u94FE\u63A5\u5730\u5740","layout.nav":"\u5E03\u5C40","layout.heading":"\u5E03\u5C40","layout.expandWindow":"\u6253\u5F00\u53F3\u4FA7\u680F\u65F6\u7A97\u53E3\u5411\u53F3\u6269\u5C55","layout.expandWindowHint":"\u4EC5\u5728\u684C\u9762\u7AEF\u3001\u53F3\u4FA7\u680F\u4EE5\u666E\u901A\u65B9\u5F0F\u6253\u5F00\u4E14\u5C4F\u5E55\u53F3\u4FA7\u6709\u7A7A\u95F4\u65F6\u751F\u6548\uFF1B\u5168\u5C4F\u4E0E\u6D4F\u89C8\u5668\u7AEF\u4FDD\u6301\u539F\u751F\u5E03\u5C40\u3002"},en:{"overlay.aria":"Select a model","listbox.aria":"Matching models","search.aria":"Search providers or models","search.placeholder":"Search providers or models\u2026","status.empty":"No models available.","status.applying":"Switching\u2026",retry:"Retry","trigger.selectAria":"Select model","trigger.aria":"Current model {model}, click to change","trigger.ariaEffort":"Current model {model}, reasoning effort {effort}, click to change","trigger.fallback":"Select model","trigger.loading":"Loading models\u2026",[Ee]:"Focus message input","attach.copySkipped":"{count} attachment(s) came from the clipboard with no local path and were not copied","attach.pasteMissing":"{count} attachment(s) no longer exist and were not pasted","attach.pasteReferenced":"{count} attachment(s) exceed the read limit and became path references","attach.copyFailed":"The browser refused this clipboard write","attach.pasteBusy":"A message is being sent; paste again in a moment","compaction.reading":"{count} compactions","compaction.readingOne":"1 compaction","compaction.tooltip":"This session's context was compressed {count} time(s)","compaction.tooltipWithFailures":"This session's context was compressed {count} time(s), with {failures} failed attempt(s)","tabs.nav":"Tabs","tabs.heading":"Tabs","tabs.chat":"Chat","tabs.chatNote":"Pinned to the front of the tab bar; it cannot be hidden or reordered","tabs.empty":"No plugin has registered a conversation tab yet.","tabs.show":"Show {label} in the tab bar","tabs.hide":"Hide {label} from the tab bar","alias.nav":"Skill aliases","alias.heading":"Skill aliases","alias.prefix.title":"Require a slash prefix","alias.prefix.on":"To open, type \u201C/\u201D to match","alias.prefix.off":"To open, type the keyword without \u201C/\u201D to match","alias.table.keyword":"Keyword","alias.table.target":"Skill or command","alias.table.params":"Arguments","alias.table.paramsPlaceholder":"Optional, e.g. run","alias.table.actions":"Actions","alias.add":"Add alias","alias.remove":"Delete alias {keyword}","alias.unnamed":"(unnamed)","alias.empty":"No aliases yet. For example: wf \u2192 /flow-workflow run","alias.footnote":"Type a keyword and pick from the panel to insert the full invocation; changes apply immediately.","alias.menu.section":"Skill aliases","alias.menu.params":"args: {value}","skill.metadata":"Metadata","skill.path":"Path","skill.usage.session":"This session","skill.usage.workspace":"This workspace","skill.params":"Arguments","skill.hint.insert":"Click to insert","continue.label":"Continue","continue.sending":"Continuing\u2026","link.copy":"Copy","link.copied":"Copied","link.copyFailed":"Copy failed","link.copyAria":"Copy link address","layout.nav":"Layout","layout.heading":"Layout","layout.expandWindow":"Expand the window when the right panel opens","layout.expandWindowHint":"Desktop only, for the normal right-panel presentation, and only when the screen has room on the right. Fullscreen and the browser keep the native layout."}});var tr="dsh-better-effort",Yi=`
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
`;function rr(e){if(e===void 0)return()=>{};if(e.getElementById(tr)!==null)return()=>{};let n=e.createElement("style");return n.id=tr,n.textContent=Yi,e.head.append(n),()=>{n.remove()}}var ar="dsh-better.layout-widths",me=Object.freeze({sidebar:null,rightbar:null});function sr(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}function ze(e){if(e===void 0)return me;let n;try{n=e.getItem(ar)}catch{return me}if(n===null||n==="")return me;let t;try{t=JSON.parse(n)}catch{return me}if(typeof t!="object"||t===null||Array.isArray(t))return me;let r=t;return{sidebar:or(r.sidebar),rightbar:or(r.rightbar)}}function lr(e,n){if(e===void 0)return;let t={};n.sidebar!==null&&(t.sidebar=Math.round(n.sidebar)),n.rightbar!==null&&(t.rightbar=Math.round(n.rightbar));try{e.setItem(ar,JSON.stringify(t))}catch{}}function or(e){return sr(e)?Math.round(e):null}function dr(e){if(typeof e!="string")return me;let n=e.trim().split(/\s+/).filter(t=>t!=="");return{sidebar:ir(n[0]),rightbar:ir(n[2])}}function ir(e){if(e===void 0)return null;let n=/^([0-9]+(?:\.[0-9]+)?)px$/.exec(e);if(n===null)return null;let t=Number(n[1]);return sr(t)?Math.round(t):null}function ur(e,n,t=null){return t==="sidebar"?n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:{}:t==="rightbar"?n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}:n.sidebar!==null&&n.sidebar!==e.sidebar?{sidebar:n.sidebar}:n.rightbar!==null&&n.rightbar!==e.rightbar?{rightbar:n.rightbar}:{}}function cr(e,n){return{sidebar:n.sidebar??e.sidebar,rightbar:n.rightbar??e.rightbar}}function fr(e){let n=[];return e.sidebar!==null&&n.push({column:"sidebar",width:e.sidebar}),e.rightbar!==null&&n.push({column:"rightbar",width:e.rightbar}),n}var Xi="[data-shell-bottom]",Ji="[data-side]",Zi='[class*="_sidebarCol"]',Qi='[class*="_rightbarCol"]',ea=600;function na(e){let t=e?.layout?.panels;if(typeof t!="object"||t===null)return;let r=t;if(!(typeof r.setSidebar!="function"&&typeof r.setRightbar!="function"))return r}function mr(e,n){let t=na(e);if(t===void 0)return!1;let r=!1;for(let{column:o,width:i}of fr(n)){let a=o==="sidebar"?t.setSidebar:t.setRightbar;if(a!==void 0)try{a.call(t,i),r=!0}catch{}}return r}function pr(e){return e.querySelector(Xi)?.parentElement??null}function ta(e,n){let t=e.hasAttribute("data-sidebar-collapsed"),r=e.hasAttribute("data-rightbar-collapsed"),o=dr(n?.getComputedStyle(e).gridTemplateColumns);return{sidebar:t?null:o.sidebar??gr(e.querySelector(Zi)),rightbar:r?null:o.rightbar??gr(e.querySelector(Qi))}}function gr(e){if(e===null)return null;let n=e.getBoundingClientRect().width;return Number.isFinite(n)&&n>0?Math.round(n):null}function hr(e){let{document:n,storage:t}=e,r=null,o=null,i=0,a=!1,s=null,c=()=>n.defaultView,d=()=>(r!==null&&r.isConnected||(r=pr(n)),r),l=()=>{let h=d();return h===null?null:ta(h,c())},u=h=>{let m=h?.getAttribute("data-side");return m==="sidebar"||m==="rightbar"?m:null},f=h=>{let m=l();if(m===null)return;let C=ur(h.before,m,h.side);C.sidebar===void 0&&C.rightbar===void 0||lr(t,cr(ze(t),C))},p=h=>{if(s!==null)return;let m=h.target,C=typeof m?.closest=="function"?m.closest(Ji):null;if(C===null)return;let S=l();S!==null&&(s={side:u(C),before:S})},g=()=>{let h=s;if(s=null,h===null)return;let m=c()?.requestAnimationFrame;if(m===void 0){f(h);return}m.call(c(),()=>f(h))},w=()=>{if(o=null,a)return;let h=pr(n);if(h!==null){r=h;return}if(i>=ea)return;i+=1;let m=c()?.requestAnimationFrame;m!==void 0&&(o=m.call(c(),w))};return{attach(){a=!1,i=0;let h=c();return h?.addEventListener("pointerdown",p,!0),h?.addEventListener("pointerup",g,!0),h?.addEventListener("pointercancel",g,!0),w(),()=>{a=!0,s=null,r=null,h?.removeEventListener("pointerdown",p,!0),h?.removeEventListener("pointerup",g,!0),h?.removeEventListener("pointercancel",g,!0),o!==null&&h?.cancelAnimationFrame(o),o=null}}}}var yr="dsh-better.panel-grow",he=Object.freeze({expandWindow:!0}),ra=2;function $e(e){if(e===void 0)return he;let n;try{n=e.getItem(yr)}catch{return he}if(n===null||n==="")return he;let t;try{t=JSON.parse(n)}catch{return he}if(typeof t!="object"||t===null||Array.isArray(t))return he;let r=t.expandWindow;return typeof r=="boolean"?{expandWindow:r}:he}function br(e,n){if(e!==void 0)try{e.setItem(yr,JSON.stringify({expandWindow:n.expandWindow}))}catch{}}function wr(e){let{growth:n,geometry:t,panelWidth:r}=e;if(!e.enabled)return{action:null,growth:n,reason:"disabled"};if(!e.desktop)return{action:null,growth:n,reason:"web"};if(!e.track||e.fullscreen)return{action:null,growth:n,reason:"presentation"};if(n!==null)return{action:null,growth:n,reason:"already-grown"};if(r<=0)return{action:null,growth:n,reason:"no-panel"};let o=oa(t);if(o>=r)return{action:{kind:"resize",width:Math.round(t.outerWidth+r),height:t.outerHeight},growth:{base:t.outerWidth,added:r,movedLeft:0,baseX:t.screenX},reason:"grown"};let i=t.screenX>0?t.screenX:0,a=Math.min(r,Math.max(0,o)+i);if(a<r/2)return{action:null,growth:null,reason:"no-room"};let s=Math.max(0,a-Math.max(0,o));return{action:{kind:"resize",width:Math.round(t.outerWidth+a),height:t.outerHeight,...s>0?{x:Math.round(t.screenX-s)}:{}},growth:{base:t.outerWidth,added:a,movedLeft:s,baseX:t.screenX},reason:"grown"}}function kr(e){let{growth:n,geometry:t}=e;return n===null||e.fullscreen||!e.desktop?{action:null,growth:null}:Math.abs(t.outerWidth-(n.base+n.added))>ra?{action:null,growth:null}:{action:{kind:"resize",width:Math.round(n.base),height:t.outerHeight,...n.movedLeft>0?{x:n.baseX}:{}},growth:null}}function oa(e){return e.screenX<0?0:e.availWidth-e.screenX-e.outerWidth}var vr=require("react"),te=require("react/jsx-runtime");function ia(e){return{heading:e("layout.heading"),row:e("layout.expandWindow"),hint:e("layout.expandWindowHint")}}function Sr(e){let n=ia(e.translate),[t,r]=(0,vr.useState)(()=>e.preference().expandWindow);return(0,te.jsxs)("section",{className:"dsh-better-grow-page","data-testid":"panel-grow-section",children:[(0,te.jsx)("h2",{className:"dsh-better-grow-heading",children:n.heading}),(0,te.jsxs)("label",{className:"dsh-better-grow-row",children:[(0,te.jsx)("span",{className:"dsh-better-grow-title",children:n.row}),(0,te.jsx)("input",{type:"checkbox",className:"dsh-better-grow-switch","data-testid":"panel-grow-switch",checked:t,onChange:o=>{let i=o.target.checked;r(i),e.save({expandWindow:i})}})]}),(0,te.jsx)("p",{className:"dsh-better-grow-hint","data-testid":"panel-grow-hint",children:n.hint})]})}var aa=`
[data-testid="panel-grow-section"] {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-better-grow-heading {
  margin: 0;
  padding-bottom: 8px;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
}
.dsh-better-grow-row {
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
.dsh-better-grow-switch {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}
.dsh-better-grow-hint {
  margin: 0;
  padding-top: 8px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
`,xr="dsh-better/panel-grow.css";function Er(e){let n=`style[data-plugin-css=${JSON.stringify(xr)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=xr,t.textContent=aa,e.head.append(t),()=>t.remove()}var sa="[data-sidebar-right-session]:not([hidden]) [data-sidebar-right-panel]",la="[data-sidebar-right-panel]",da="[data-rightbar-col]",se="data-better-panel-grow",Cr="dsh-better-panel-grow",ua=`
[${se}] { transition: none !important; }
[${se}] [data-side] { transition: none !important; }
[${se}] [data-dockkit-host="dock"],
[${se}] [data-dockkit-empty],
[${se}] [data-dockkit-divider] { transition: none !important; }
`.trim(),xn=Symbol.for("dsh-better.panel-grow");function Ar(e){let{layout:n,window:t,document:r}=e;if(Lr(n)!==void 0)return()=>{};let o=n.openRightbar,i=n.closeRightbar,a=!1,s=null,c,d=!1,l=(p,g)=>{o.call(n,p,g),a=g;try{let w=r.documentElement.dataset.fullscreen==="true",h=ca(r),m=wr({enabled:$e(e.storage).expandWindow,desktop:e.desktop,track:p,fullscreen:w||g,panelWidth:h,geometry:Rr(t),growth:s});Tr(t,m.action),s=m.growth,m.reason==="grown"&&c===void 0?c=fa(r):m.reason==="disabled"&&(c?.(),c=void 0)}catch{}},u=()=>{i.call(n);try{let p=r.documentElement.dataset.fullscreen==="true",g=kr({desktop:e.desktop,fullscreen:p||a,geometry:Rr(t),growth:s});Tr(t,g.action),s=g.growth}catch{}};return n.openRightbar=l,n.closeRightbar=u,Object.defineProperty(n,xn,{value:{open:l,close:u},enumerable:!1,configurable:!0}),()=>{d||(d=!0,s=null,c?.(),c=void 0,n.openRightbar===l&&(n.openRightbar=o),n.closeRightbar===u&&(n.closeRightbar=i),Lr(n)?.open===l&&Reflect.deleteProperty(n,xn))}}function Lr(e){let n=e[xn];if(typeof n!="object"||n===null)return;let t=n;if(!(typeof t.open!="function"||typeof t.close!="function"))return t}function ca(e){let t=(e.querySelector(sa)??e.querySelector(la))?.getBoundingClientRect().width??0;return Number.isFinite(t)?t:0}function Rr(e){return{outerWidth:e.outerWidth,outerHeight:e.outerHeight,screenX:e.screenX,screenY:e.screenY,availWidth:e.screen.availWidth}}function Tr(e,n){if(n!==null)try{e.resizeTo(n.width,n.height),n.x!==void 0&&e.moveTo(n.x,e.screenY)}catch{}}function fa(e){let n=e.querySelector(da)?.parentElement;if(!(!n||n.setAttribute===void 0))return pa(e),n.setAttribute(se,""),()=>n.removeAttribute?.(se)}function pa(e){if(e.getElementById?.(Cr)!=null)return;let n=e.createElement?.("style");n===void 0||e.head===void 0||(n.id=Cr,n.textContent=ua,e.head.appendChild(n))}var Pr="sessionCompaction";var Or="dsh-better-compaction",qe="dshBetter_compactionStat",ga=`
.${qe} {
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

[data-composer-dock]:has([data-workbench-dock="term-dock"]) .${qe} {
  margin-left: 12px;
}
`;function Ir(e){if(e===void 0)return()=>{};if(e.getElementById(Or)!==null)return()=>{};let n=e.createElement("style");return n.id=Or,n.textContent=ga,e.head.append(n),()=>{n.remove()}}var Dr=require("react/jsx-runtime");function ma(e,n){if(e===void 0||n===void 0)return null;let{compactions:t,failures:r}=e;if(!Number.isSafeInteger(t)||t<=0)return null;let o=t===1?n("compaction.readingOne"):n("compaction.reading",{count:t}),i=Number.isSafeInteger(r)&&r>0?n("compaction.tooltipWithFailures",{count:t,failures:r}):n("compaction.tooltip",{count:t});return{text:o,tooltip:i}}function ha(){}function Nr({useProjection:e,t:n}){let r=ma((e??ha)(Pr),n);return r===null?null:(0,Dr.jsx)("span",{className:qe,"data-dsh-better":"compaction-stat",title:r.tooltip,children:r.text})}var vn="conversation.composer.dock",_r="better-compaction";var Ln=require("react");var Mr="continue",Sn="conversation.chat.turnTail",Wr="better-continue";var ya=new Set(["aborted","interrupted"]);function Fr(e){let n=e.end?.reason?.kind;return n===void 0||!ya.has(n)?!1:e.latest&&!e.pending}var Br="dsh-better-continue",ye="dshBetter_continue",En="dshBetter_continueError",ba=`
.${ye} {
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

.${ye}:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l1);
}

.${ye}:focus-visible {
  outline: 1px solid var(--dsw-alias-border-l1);
  outline-offset: 1px;
}

/* Disabled covers both halves of the pressed state: the request is in flight, so
   the button must not invite a second one, and the dimming is what says so. */
.${ye}:disabled {
  cursor: default;
  opacity: 0.6;
}

/* The failure line sits under the button in the same column. It is a sibling
   rather than a wrapper so the button keeps its own alignment. */
.${En} {
  align-self: flex-end;
  color: var(--dsw-alias-state-business-primary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
`;function Hr(e){if(e===void 0)return()=>{};if(e.getElementById(Br)!==null)return()=>{};let n=e.createElement("style");return n.id=Br,n.textContent=ba,e.head.append(n),()=>{n.remove()}}var le=require("react/jsx-runtime");function wa(e){return e instanceof Error?e.message:String(e)}function ka(e,n){return e.length>0&&e[e.length-1]===n}function Cn(){}function Gr({turn:e,sessionId:n,useChat:t,useSession:r,useInput:o,t:i,submitContinue:a}){let s=t??Cn,c=r??Cn,d=o??Cn,l=s(L=>L),u=c(L=>L),f=d(L=>L),[p,g]=(0,Ln.useState)(!1),[w,h]=(0,Ln.useState)(null),m=e!==void 0&&ka(l?.timeline.turnOrder??[],e.turn),C=(u?.pendingSubmissions?.length??0)>0||ne(f?.phase);return e===void 0||n===void 0||a===void 0||i===void 0||!Fr({end:e.end?.data,latest:m,pending:C})?null:(0,le.jsxs)(le.Fragment,{children:[(0,le.jsx)("button",{type:"button",className:ye,"data-testid":"better-continue",disabled:p,onClick:()=>{g(!0),h(null),a(n).catch(L=>{g(!1),h(wa(L))})},children:i(p?"continue.sending":"continue.label")}),w===null?null:(0,le.jsx)("span",{className:En,role:"alert",children:w})]})}var zr="dsh-better-settings-surface",xa='[data-shortcut-modal="settings"]',va=`
${xa} {
  background: var(--dsw-alias-bg-layer-2);
  background: rgb(from var(--dsw-alias-bg-layer-2) r g b / 1);
}
`;function $r(e){if(e===void 0)return()=>{};if(e.getElementById(zr)!==null)return()=>{};let n=e.createElement("style");return n.id=zr,n.textContent=va,e.head.append(n),()=>{n.remove()}}var Rn="dsh-better-link-hover",K="dshBetter_linkHover",Ue="dshBetter_linkHoverAddress",be="dshBetter_linkHoverCopy",qr=`
.${K} {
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
.${K}::before,
.${K}::after {
  content: "";
  position: absolute;
  left: -12px;
  right: -12px;
  height: 20px;
}
.${K}::before {
  top: -20px;
}
.${K}::after {
  bottom: -20px;
}
.${K}[hidden] {
  display: none;
}
.${Ue} {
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
.${be} {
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
.${be}:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.${be}:focus-visible {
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
  .${K} {
    animation: none;
  }
}
`;function Ur(e){if(e===void 0)return()=>{};if(e.getElementById(Rn)!==null)return()=>{};let n=e.createElement("style");return n.id=Rn,n.textContent=qr,e.head.append(n),()=>{n.remove()}}var Sa=1200,Ea=300,Vr=8,de=8,Ca='[data-slot="conversation.chat.flow"], [data-message-bubble]';function La(e){let n=e.trim();if(n===""||n.startsWith("#"))return!1;let t=n.replace(/[\t\n\r]/gu,"").slice(0,11).toLowerCase();return!(t.startsWith("javascript:")||t.startsWith("data:"))}function Ra(e,n,t){let r=Math.max(de,Math.min(e.left,t.width-de-n.width)),o=e.bottom+Vr,i=e.top-Vr-n.height,a=t.height-de*2,s;return n.height<=a&&o+n.height<=t.height-de?s=o:n.height<=a&&i>=de?s=i:s=Math.max(de,Math.min(o,t.height-de-n.height)),{left:r,top:s}}async function Ta(e,n){let t=n.defaultView?.navigator.clipboard;if(t!==void 0)try{return await t.writeText(e),!0}catch{}return Aa(e,n)}function Aa(e,n){if(typeof n.execCommand!="function")return!1;let t=n.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-1000px",t.style.opacity="0",n.body.append(t);try{return t.select(),n.execCommand("copy")}catch{return!1}finally{t.remove()}}function jr(e,n){let t=e.defaultView;if(t===null)return()=>{};if(t.matchMedia?.("(hover: none)")?.matches===!0)return()=>{};let r=Ur(e),o=null,i=null,a=null,s=null,c=null,d=null,l=()=>{d!==null&&(clearTimeout(d),d=null)},u=()=>{if(o!==null)return o;let v=e.createElement("div");v.className=K,v.setAttribute("role","tooltip"),v.hidden=!0;let E=e.createElement("span");E.className=Ue;let y=e.createElement("button");return y.className=be,y.type="button",y.setAttribute("aria-label",n.translate("link.copyAria")),y.textContent=n.translate("link.copy"),y.addEventListener("click",I=>{I.preventDefault(),I.stopPropagation();let D=s?.href;D!==void 0&&Ta(D,e).then(W=>{y.textContent=n.translate(W?"link.copied":"link.copyFailed"),c!==null&&clearTimeout(c),c=setTimeout(()=>{c=null,y.textContent=n.translate("link.copy")},Sa)})}),v.append(E,y),e.body.append(v),o=v,i=E,a=y,v},f=v=>{let E=u(),y=v.getBoundingClientRect(),I=E.getBoundingClientRect(),D=Ra({left:y.left,top:y.top,right:y.right,bottom:y.bottom},{width:I.width,height:I.height},{width:t.innerWidth,height:t.innerHeight});E.style.left=`${D.left}px`,E.style.top=`${D.top}px`},p=()=>{s=null,l(),c!==null&&(clearTimeout(c),c=null),a!==null&&(a.textContent=n.translate("link.copy")),o!==null&&(o.hidden=!0)},g=(v,E)=>{let y=u();s={anchor:v,href:E},i!==null&&(i.textContent=E),y.hidden=!1,f(v)},w=v=>{if(!(v instanceof t.Element))return;let E=v.closest("a");if(E===null||E.closest(Ca)===null)return;let y=E.getAttribute("href");if(y!==null&&La(y))return{anchor:E,href:y.trim()}},h=v=>o!==null&&v instanceof t.Node&&o.contains(v),m=v=>{if(h(v.target)){l();return}let E=w(v.target);E!==void 0&&(l(),g(E.anchor,E.href))},C=v=>{if(s===null)return;let E=v.relatedTarget;if(h(E)||E instanceof t.Node&&s.anchor.contains(E))return;let y=v.target;if(y instanceof t.Node){if(s.anchor.contains(y)){l(),d=setTimeout(()=>{d=null,p()},Ea);return}h(y)&&p()}},S=v=>{let E=w(v.target);E!==void 0&&g(E.anchor,E.href)},L=v=>{if(s===null)return;let E=v.relatedTarget;h(E)||E instanceof t.Node&&s.anchor.contains(E)||p()},N=v=>{v.key==="Escape"&&s!==null&&p()},H=v=>{h(v.target)||p()};return e.addEventListener("mouseover",m,!0),e.addEventListener("mouseout",C,!0),e.addEventListener("focusin",S,!0),e.addEventListener("focusout",L,!0),e.addEventListener("keydown",N,!0),e.addEventListener("scroll",H,!0),()=>{e.removeEventListener("mouseover",m,!0),e.removeEventListener("mouseout",C,!0),e.removeEventListener("focusin",S,!0),e.removeEventListener("focusout",L,!0),e.removeEventListener("keydown",N,!0),e.removeEventListener("scroll",H,!0),l(),c!==null&&(clearTimeout(c),c=null),o?.remove(),o=null,i=null,a=null,s=null,r()}}function Tn(e){let n=e.length;for(;n>1&&(e[n-1]==="/"||e[n-1]==="\\")&&!(n===3&&e[1]===":");)n-=1;return e.slice(0,n)}function Kr(e){if(e===void 0)return;let n=Tn(e.trim());if(n===""||n==="/"||/^[A-Za-z]:$/u.test(n))return;let t=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),r=n.slice(t+1);return r===""?void 0:r}function Pa(e,n){let t=Tn(e.trim()),r=Tn(n.trim());return t===r?!0:(/^[A-Za-z]:|\\/u.test(t)||/^[A-Za-z]:|\\/u.test(r))&&t.toLowerCase()===r.toLowerCase()}function Yr(e){let n=e.cwd,t=Kr(n)===void 0?e.workspacePath:n,r=Kr(t);if(!(r===void 0||t===void 0))return e.home!==void 0&&e.home.trim()!==""&&Pa(t,e.home)?"~":r}var An="dsh-better-session-repo",re="data-better-repo",oe="data-better-rename",Xr=`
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
`;function Pn(e){if(e===void 0)return()=>{};if(e.getElementById(An)!==null)return()=>{};let n=e.createElement("style");return n.id=An,n.textContent=Xr,e.head.append(n),()=>{n.remove()}}var Oa="[data-conversation-header-corner]",Ia='[class*="crumbCurrent"]';function Jr(e,n){let t=e.defaultView,r=e.documentElement,o=Pn(e),i,a,s,c,d=!1,l=()=>{a!==void 0&&(a.nav.removeAttribute(re),a.crumb?.removeAttribute(oe),a=void 0)},u=()=>{if(i!==void 0&&i.isConnected)return i;let S=(e.querySelector(Oa)?.parentElement??null)?.querySelector("nav")??void 0;return i=S,S},f=()=>{if(d)return;let m=n.sessionId(),C=m===void 0?void 0:n.repoOf(m);if(C===void 0){l();return}let S=u();if(S===void 0){l();return}S.getAttribute(re)!==C&&S.setAttribute(re,C);let L=S.querySelector(Ia);(a?.nav!==S||a.crumb!==L)&&(a?.crumb?.removeAttribute(oe),L?.setAttribute(oe,""),a={nav:S,crumb:L})},p=()=>{if(!(d||s!==void 0||c!==void 0)){if(t!==null&&typeof t.requestAnimationFrame=="function"){s=t.requestAnimationFrame(()=>{s=void 0,f()});return}c=setTimeout(()=>{c=void 0,f()},16)}},g=m=>{if(d||m.defaultPrevented||m.button!==0||m.metaKey||m.ctrlKey||m.shiftKey||m.altKey)return;let C=m.target;if(C===null||typeof C.closest!="function")return;let S=C.closest(`[${re}]`);if(S===null)return;let L=S.querySelector(`[${oe}]`);if(L===null||!(C===L||L.contains(C)))return;let N=n.sessionId();if(N===void 0)return;m.preventDefault();let H=n.titleOf(N)??L.textContent??"";Promise.resolve(n.requestRename(N,H)).catch(()=>!1)},w;r!=null&&typeof MutationObserver=="function"&&(w=new MutationObserver(p),w.observe(r,{childList:!0,characterData:!0,subtree:!0})),e.addEventListener("click",g);let h=n.observe?.(p);return f(),()=>{d||(d=!0,w?.disconnect(),e.removeEventListener("click",g),h?.(),s!==void 0&&t!==null&&typeof t.cancelAnimationFrame=="function"&&t.cancelAnimationFrame(s),c!==void 0&&clearTimeout(c),s=void 0,c=void 0,l(),i=void 0,o())}}var Na="session.rename",Da="/rename";function Ke(e,n){if(e===null||typeof e!="object")return;let t=e.get;if(typeof t=="function"){let r=t.call(e,n);return r===null?void 0:r}return e[n]}function je(e,n){if(!(e===null||typeof e!="object"))return e[n]}function eo(e){if(e===null||typeof e!="object")return;let n=e;if(!(typeof n.getSnapshot!="function"&&typeof n.subscribe!="function"))return n}var Ve=e=>typeof e=="string"&&e!==""?e:void 0;function no(e){let n=eo(e);if(!(n===void 0||typeof n.getSnapshot!="function"))try{return n.getSnapshot()}catch{return}}function to(e){return je(Ke(e,"sessions"),"list")}function Zr(e){return je(Ke(e,"workspaces"),"list")}function _a(e){return Ve(je(je(Ke(e,"remote"),"$host"),"home"))}function Qr(e,n){let r=no(to(e))?.byId?.[n];return r??void 0}async function Ma(e,n,t){let r=Ke(e,"contextMenus");if(r===void 0||typeof r.resolve!="function")return!1;let o;try{o=r.resolve({kind:"session",value:{sessionId:n,displayTitle:t}})}catch{return!1}if(o===void 0)return!1;try{o.ready!==void 0&&o.ready!==null&&await o.ready;let i=o.source?.getSnapshot?.()??[],a=d=>d.disabled!==!0&&d.children===void 0,s=i.find(d=>d.commandId===Na&&a(d))??i.find(d=>typeof d.id=="string"&&d.id.endsWith(Da)&&a(d)),c=typeof s?.id=="string"?s.id:void 0;return c===void 0||typeof o.select!="function"?!1:(o.select(c),!0)}catch{return!1}finally{try{o.dispose?.()}catch{}}}function Wa(e){return{sessionId:()=>Ge(e),repoOf:n=>{let t=Qr(e,n),o=no(Zr(e))?.items?.find(i=>Array.isArray(i.sessionIds)&&i.sessionIds.includes(n));return Yr({cwd:Ve(t?.cwd),workspacePath:Ve(o?.path),home:_a(e)})},titleOf:n=>Ve(Qr(e,n)?.displayTitle),requestRename:(n,t)=>Ma(e,n,t),observe:n=>{let t=[];for(let r of[to(e),Zr(e)]){let o=eo(r);if(!(o===void 0||typeof o.subscribe!="function"))try{let i=o.subscribe(n);typeof i=="function"&&t.push(i)}catch{}}return()=>{for(let r of t.splice(0))r()}}}}function ro(e,n){return Jr(n,Wa(e))}function Fa(e){return typeof e=="object"&&e!==null&&"ok"in e&&e.ok===!1}async function oo(e,n){let t=e.sessions?.binding?.(n)?.session,r=t?.prompt;if(typeof r!="function")throw new Error("\u8FD9\u4E2A\u5BBF\u4E3B\u7684\u4F1A\u8BDD\u4E0D\u652F\u6301\u53D1\u9001\u6D88\u606F");let o=await r.call(t,[{type:"text",text:Mr}],"queue");if(Fa(o))throw new Error("\u7EE7\u7EED\u6D88\u606F\u6CA1\u6709\u88AB\u5BBF\u4E3B\u63A5\u53D7")}var Ce=require("react");function Ba(e){let n=e.name.trim();return n===""?e.id:n}function On(e,n){if(e===void 0)return{model:n};let t=Ba(e.group),r=e.model.name.trim();return r===""?{model:t}:{provider:t,model:r}}function io(e,n){let t=On(e,n);return t.provider===void 0?t.model:`${t.provider} ${t.model}`}function Ha(e){return typeof e=="string"?e:e.en??""}function Ye(e,n){if(e!==void 0)try{return e(n)}catch{}return Ha(n)}var F=require("react/jsx-runtime"),Ga="@deepseek-ai/dsh-client-ui-model-selection/ModelSelect.module.css";function za(e){if(e===void 0)return;let t=e.querySelector(`style[data-plugin-css="${Ga}"]`)?.textContent??"",r=a=>new RegExp(`\\.(\\w+_${a})\\{`,"u").exec(t)?.[1],o={root:r("root"),trigger:r("trigger"),triggerIcon:r("triggerIcon"),triggerLabel:r("triggerLabel"),triggerEffort:r("triggerEffort"),chevron:r("chevron")};for(let a of Object.values(o))if(a===void 0)return;let i=r("badge");return{...o,...i===void 0?{}:{badge:i}}}function ao(e){let n=He(e.load),t=za(e.document);function r(o){let i=e.native();return o.available===!1||i===void 0||t===void 0?i===void 0?null:(0,F.jsx)(i,{...o}):(0,F.jsx)($a,{props:o,primitives:n,openPicker:e.openPicker,translate:e.translate,classes:t})}return r}function $a({props:e,primitives:n,openPicker:t,translate:r,classes:o}){let{directory:i,t:a,sessionId:s,locked:c,resolveText:d}=e,l=qa(i),u=a??r(),f=l?.current??null,p=f===null&&l?.status==="loading",g=Ua(l,f),w=u?.("trigger.fallback")??"",h=io(g,w),m=On(g,w),C=Va(g,d),S=p?u?.("trigger.loading")??"":h,L=ja(l,f,g,u),N=L===void 0?S:`${S} \xB7 ${L}`,H=p?u?.("trigger.loading")??"":f===null?u?.("trigger.selectAria")??"":L===void 0?u?.("trigger.aria",{model:S})??"":u?.("trigger.ariaEffort",{model:S,effort:L})??"",v=()=>{t(s)},E=n.IconDataOutlineRegular,y=n.IconChevronDownOutlineRegular,I=n.Tag,D=o.badge;return(0,F.jsx)("div",{className:o.root,"data-dsh-better-seat":"",children:(0,F.jsxs)("button",{type:"button",className:o.trigger,"aria-label":H,"aria-haspopup":"dialog","aria-expanded":"false",title:N,disabled:c,onClick:v,children:[E===void 0?null:(0,F.jsx)(E,{className:o.triggerIcon,size:16}),(0,F.jsx)("span",{className:o.triggerLabel,"data-provider-id":f?.provider,"data-model-id":f?.model,children:p?S:(0,F.jsxs)(F.Fragment,{children:[m.provider===void 0?null:`${m.provider} `,C===void 0||D===void 0||I===void 0?null:(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(I,{className:D,tone:C.tone,children:C.text})," "]}),m.model]})}),L!==void 0&&(0,F.jsx)("span",{className:o.triggerEffort,children:L}),y===void 0?null:(0,F.jsx)(y,{className:o.chevron})]})})}function qa(e){let n=(0,Ce.useCallback)(r=>e===void 0?()=>{}:e.subscribe(r),[e]),t=(0,Ce.useCallback)(()=>e?.getSnapshot(),[e]);return(0,Ce.useSyncExternalStore)(n,t)}function Ua(e,n){if(!(e===void 0||n===null||n===void 0)){for(let t of e.groups)if(t.id===n.provider){for(let r of t.models)if(r.id===n.model)return{group:t,model:r}}}}function Va(e,n){let t=e?.model.badge;if(t===void 0)return;let r=Ye(n,t.text);if(r!=="")return{text:r,tone:t.tone}}function ja(e,n,t,r){if(e===void 0||n===null||n===void 0)return;let o=t?.model.reasoning,i=n.reasoningEffort??o?.defaultEffort;return t===void 0?e.retainedEffort:o===void 0||i===void 0?void 0:o.efforts?.find(s=>s.id===i)?.name??i}function so(e){let r=e?.live?.contributions?.get("model")?.ui;return r==null?void 0:r.kind==="popupSelect"?r:void 0}function lo(e){return{sessionId:e}}function uo(){return{via:"enter",token:""}}var In="conversation.view",Nn="settings.section",po="tabs";var Z="chat",go="dsh-better.tabs",Le="[data-conversation-tabs]";function mo(e,n){if(typeof e=="string"&&e!=="")return e;if(typeof e=="function")try{let t=e();if(typeof t=="string"&&t!=="")return t}catch{}return n}function Xe(e){let n=[],t=new Set;for(let r of e)typeof r!="string"||r===""||r===Z||t.has(r)||(t.add(r),n.push(r));return n}function Ka(e){if(e===void 0)return{hidden:new Set,order:[]};let n;try{n=e.getItem(go)}catch{return{hidden:new Set,order:[]}}if(n===null||n==="")return{hidden:new Set,order:[]};try{let t=JSON.parse(n);if(Array.isArray(t))return{hidden:new Set(Xe(t)),order:[]};if(t===null||typeof t!="object")return{hidden:new Set,order:[]};let r=t;return{hidden:new Set(Xe(Array.isArray(r.hidden)?r.hidden:[])),order:Xe(Array.isArray(r.order)?r.order:[])}}catch{return{hidden:new Set,order:[]}}}function co(e,n){if(e===void 0)return;let t={version:2,hidden:[...n.hidden].sort(),order:[...n.order]};try{e.setItem(go,JSON.stringify(t))}catch{}}function Ya(e,n){let t=[],r=new Set;for(let a of e){let s=a.options.id;s===void 0||s===Z||r.has(s)||(r.add(s),t.push(s))}let o=n.filter(a=>r.has(a)),i=t.filter(a=>!n.includes(a));return[...o,...i]}function ho(e,n){let t=[],r=new Map;for(let o of e){let i=o.options.id;i===void 0||i===Z||r.has(i)||r.set(i,mo(o.options.label,i))}for(let o of Ya(e,n.order)){let i=r.get(o);i!==void 0&&t.push({id:o,label:i,enabled:!n.hidden.has(o)})}return t}function Dn(e){let n=new Map,t=2;for(let r of e)r.enabled&&(n.set(r.id,t),t+=1);return n}function Xa(e){let n=[],t=new Set;for(let r of e){let o=r.options.id;o===void 0||o===Z||t.has(o)||(t.add(o),n.push({id:o,label:mo(r.options.label,o)}))}return n}function Ja(e,n,t){let r=new Set;for(let o of Xa(e)){if(!n.has(o.id)||o.label==="")continue;t.filter(a=>a.label===o.label).length===1&&r.add(o.label)}return t.map(o=>r.has(o.label))}function Za(e,n,t){let r=ho(e,n),o=Dn(r),i=t[0]?.label,a=new Map;for(let s of t)a.set(s.label,(a.get(s.label)??0)+1);for(let s of r){if((a.get(s.label)??0)>1)return t.map(()=>null);if(i!==void 0&&s.label===i)return t.map(()=>null)}return t.map(s=>{let c=r.find(d=>d.label===s.label);return c===void 0?null:o.get(c.id)??null})}function Qa(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]===void 0||n[r]===null?"":String(n[r]);i!==o.order&&(o.setOrder(i),t=!0)}return t}function es(e,n){for(let t of e)if(n!==null&&(t.target===n||n.contains?.(t.target)===!0)||fo(t.addedNodes,n)||fo(t.removedNodes,n))return!0;return!1}function fo(e,n){if(e===void 0)return!1;for(let t=0;t<e.length;t+=1){let r=e[t];if(r!==void 0&&(r.matches?.(Le)===!0||r.querySelector?.(Le)!=null||n!==null&&r.contains?.(n)===!0))return!0}return!1}function ns(e){let n=e.querySelector(Le);if(n===null||typeof n!="object")return;let r=n.querySelectorAll?.(":scope > button[role='tab']");if(r===void 0)return;let o=[];for(let i=0;i<r.length;i+=1){let a=r[i];a!==void 0&&o.push({label:ts(a),hidden:a.hasAttribute(Je),order:a.style?.order??"",mark:s=>{s?a.setAttribute(Je,""):a.removeAttribute(Je)},setOrder:s=>{a.style!==void 0&&(a.style.order=s)}})}return o}function ts(e){return(e.querySelector?.("[class*='tabLabel']")?.textContent??e.textContent??"").trim()}function rs(e,n){let t=!1;for(let[r,o]of e.entries()){let i=n[r]??!1;i!==o.hidden&&(o.mark(i),t=!0)}return t}function yo(e){let{ledger:n,storage:t}=e,r=e.readButtons??ns,o=e.watch??as,i=Ka(t),a={hidden:new Set(i.hidden),order:[...i.order]},s=new Set,c,d=()=>{for(let u of[...s])u()},l=30;return{rows:()=>ho(n.entriesOfSlot(In),a),setEnabled(u,f){if(u===Z)return!1;let p=a.hidden.has(u);return f===!p?!1:(f?a.hidden.delete(u):a.hidden.add(u),co(t,a),c?.(),d(),!0)},setOrder(u){let f=Xe(u);return f.length===a.order.length&&f.every((g,w)=>a.order[w]===g)?!1:(a.order=f,co(t,a),c?.(),d(),!0)},subscribe(u){return s.add(u),()=>{s.delete(u)}},attach(u){let f=u.createElement("style");f.dataset.plugin="dsh-better",f.dataset.pluginCss=os,f.textContent=is,u.head.append(f);let p=u.defaultView?.requestAnimationFrame?.bind(u.defaultView),g=u.defaultView?.cancelAnimationFrame?.bind(u.defaultView),w=p===void 0?0:l,h,m=()=>{let L=n.entriesOfSlot(In),N=r(u);if(N===void 0||N.length===0){w>0&&p!==void 0&&(w-=1,h=p(()=>m()));return}w=l,h=void 0,rs(N,Ja(L,a.hidden,N)),Qa(N,Za(L,a,N))},C=n.subscribe(In,m),S=o(u,m);return c=m,m(),()=>{C(),S(),c=void 0,h!==void 0&&g?.(h),f.remove()}}}}var os="dsh-better/strip.css",Je="data-dsh-better-tab-hidden",is=`${Le} > button[${Je}] { display: none; }`;function as(e,n){let t=e.defaultView?.MutationObserver,r=e.documentElement;if(t===void 0||r===void 0)return()=>{};let o=new t(i=>{let a=e.querySelector(Le);es(i,a!==null&&typeof a=="object"?a:null)&&n()});return o.observe(r,{childList:!0,subtree:!0}),()=>o.disconnect()}var we="data-dsh-better-tabs-row",ss="data-dsh-better-tabs-fixed",ls="data-dsh-better-tabs-dragging",ds=`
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
[data-dsh-better-tabs] [data-dsh-better-tabs-row="${Z}"] {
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
`,bo="dsh-better/tabs.css";function wo(e){let n=`style[data-plugin-css=${JSON.stringify(bo)}]`;if(e.querySelector(n)!==null)return()=>{};let t=e.createElement("style");return t.dataset.plugin="dsh-better",t.dataset.pluginCss=bo,t.textContent=ds,e.head.append(t),()=>t.remove()}function ko(e){let n;return e.React.createElement("section",{"data-dsh-better-tabs":"",ref:t=>{if(n?.(),n=void 0,t===null)return;let r=()=>{xo(t,e)};r(),n=e.controller.subscribe(r)}})}function xo(e,n){let t=e.ownerDocument,{controller:r,copy:o}=n;e.replaceChildren();let i=t.createElement("h2");i.setAttribute("data-dsh-better-tabs-heading",""),i.textContent=o.heading,e.append(i),e.append(us(t,o));let a=r.rows(),s=Dn(a),c=null,d=!1;for(let l of a)e.append(cs(t,n,l,s.get(l.id),{dragStart:()=>{c=l.id,d=!1},dragOver:u=>{c!==null&&(u.preventDefault(),c!==l.id&&fs(e,c,l.id,ps(u,_n(e,l.id)))&&(d=!0))},drop:u=>{u.preventDefault()},dragEnd:()=>{c=null,d&&r.setOrder(gs(e)),xo(e,n)}}));if(a.length===0){let l=t.createElement("p");l.setAttribute("data-dsh-better-tabs-empty",""),l.textContent=o.empty,e.append(l)}}function us(e,n){let t=e.createElement("div");t.setAttribute(we,Z),t.setAttribute(ss,""),t.append(vo(e,1,n.chatLabel));let r=e.createElement("span");return r.setAttribute("data-dsh-better-tabs-note",""),r.textContent=n.chatNote,t.append(r),t}function cs(e,n,t,r,o){let i=e.createElement("label");i.setAttribute(we,t.id),i.setAttribute("draggable","true"),i.append(vo(e,r,t.label));let a=e.createElement("input");return a.setAttribute("data-dsh-better-tabs-check",t.id),a.type="checkbox",a.checked=t.enabled,a.setAttribute("aria-label",n.copy.checkboxLabel(t.label,t.enabled)),a.addEventListener("change",()=>{n.controller.setEnabled(t.id,a.checked)}),i.append(a),i.addEventListener("dragstart",s=>{s.dataTransfer?.setData("text/plain",t.id),i.setAttribute(ls,""),o.dragStart()}),i.addEventListener("dragover",s=>o.dragOver(s)),i.addEventListener("drop",s=>o.drop(s)),i.addEventListener("dragend",()=>o.dragEnd()),i}function vo(e,n,t){let r=e.createElement("span");if(r.setAttribute("data-dsh-better-tabs-lead",""),n!==void 0){let i=e.createElement("span");i.setAttribute("data-dsh-better-tabs-pos",""),i.textContent=String(n),r.append(i)}let o=e.createElement("span");return o.setAttribute("data-dsh-better-tabs-name",""),o.textContent=t,r.append(o),r}function _n(e,n){for(let t of e.querySelectorAll(`[${we}]`))if(t.getAttribute(we)===n)return t;return null}function fs(e,n,t,r){let o=_n(e,n),i=_n(e,t);if(o===null||i===null)return!1;let a=o.parentElement;if(a===null)return!1;let s=r?i:i.nextSibling;return s===o?!1:(a.insertBefore(o,s),!0)}function ps(e,n){if(n===null||typeof e.clientY!="number")return!0;let t=n.getBoundingClientRect();return t==null?!0:e.clientY<t.top+t.height/2}function gs(e){let n=[];for(let t of e.querySelectorAll(`[${we}]`)){if(t.getAttribute("draggable")!=="true")continue;let r=t.getAttribute(we);r!==null&&r!==Z&&n.push(r)}return n}var ue="conversation.input.overlay",So="settings.section",bs="aliases",ws=56,ks="layout",xs=57,vs="alias-watcher",Co=50,Ss="skill-enhancer",Es=Co+1,Mn="conversation.input.model",Wn="conversation.input.attachments",Cs=-50,Ls=-60,Lo="command-popup",Rs=-100,B="better",Ts="/better/api/skill-profile",As=5e3,Ze=null;function Ro(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){if(o.options.id!==Lo)continue;let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}var To={name:"dsh-better",inject:["slots","sessions","commandUi","conversation","locale","modelDirectories","remote","remote.session"],apply(e){let n=globalThis.document;e.effect(()=>e.locale.register(B,nr),"dsh-better: locale"),e.effect(()=>rr(n),"dsh-better: effort badge stylesheet"),e.effect(()=>Ir(n),"dsh-better: compaction count stylesheet"),e.effect(()=>Hr(n),"dsh-better: continue button stylesheet"),e.effect(()=>n===void 0?()=>{}:jr(n,{translate:Eo(e)}),"dsh-better: link address panel"),e.effect(()=>$r(n),"dsh-better: settings panel surface"),e.effect(()=>n===void 0?()=>{}:ro(e,n),"dsh-better: session title repository");let t=Vn(Re()),r=Eo(e),o={open:!1};e.effect(()=>{let d=Re(),l=ze(d);e.inject?.(["layout"],p=>{mr(p,l)});let f=(n===void 0?void 0:hr({document:n,storage:d}))?.attach();return()=>{f?.()}},"dsh-better: panel width memory"),e.effect(()=>{if(n===void 0||globalThis.window===void 0)return()=>{};let d,l=!1,u=e.inject?.(["layout"],f=>{let p=f.layout;if(p==null||typeof p.openRightbar!="function"||typeof p.closeRightbar!="function")return;let g=Ar({layout:p,window:globalThis.window,document:n,storage:Re(),desktop:globalThis.dshDesktop?.protocolVersion===1});l?g():d=g});return()=>{l=!0,d?.(),d=void 0,typeof u=="function"&&u()}},"dsh-better: right panel window growth"),e.effect(()=>e.slots.inject(vn,()=>e.slots.register({name:vn,id:_r,order:-1,locale:B},Nr)),"dsh-better: compaction count"),e.effect(()=>e.slots.inject(Sn,()=>Bn(e.slots,{name:Sn,id:Wr,order:20,locale:B,inject:d=>({submitContinue:l=>oo(e,l)})},Gr)),"dsh-better: continue button"),e.effect(()=>e.slots.inject(ue,()=>{let d={},u=$t({load:Ze,native:()=>Ro(e.slots.entries(ue),d.component),document:n});return d.component=u,e.slots.register({name:ue,id:Lo,priority:Rs,locale:B,inject:f=>{let p=_s(e,f);return{popup:Ds(e,f),catalog:p?.groups,current:p?.current??null,selectModel:g=>e.modelDirectories?.directoryFor?.(f)?.select?.(g)}}},u)}),"dsh-better: /model provider search"),e.effect(()=>e.slots.inject(Mn,()=>{let d={},u=ao({load:Ze,native:()=>Hn(e.slots.entries(Mn),d.component),openPicker:f=>Is(e,f),translate:()=>Ns(e),document:n});return d.component=u,e.slots.register({name:Mn,priority:Cs,locale:B,inject:f=>{let p=e.modelDirectories?.directoryFor?.(f),g=e.locale.resolveText;return{sessionId:f,available:!0,directory:p?.store,load:()=>{p?.load?.()},select:w=>p?.select?.(w),resolveText:w=>Ye(g?.bind(e.locale),w),renderSlot:(w,h,m)=>m?.fallback??null}}},u)}),"dsh-better: composer model trigger");let i;e.inject?.(["remote.workspaceFiles"],d=>{i=d["remote.workspaceFiles"],d.effect(()=>()=>{i=void 0},"dsh-better: workspace file reader")}),e.effect(()=>e.slots.inject(Wn,()=>{let d={},u=Xt({native:()=>Hn(e.slots.entries(Wn),d.component),pathOf:Ms,reader:()=>i,translate:()=>e.locale.bind?.(B)});return d.component=u,e.slots.register({name:Wn,priority:Ls,locale:B,inject:f=>({sessionId:f,readFileDrag:Ps(e),phase:()=>Os(e,f)?.getSnapshot().phase})},u)}),"dsh-better: composer attachment selection");let a;e.inject?.(["inputTriggers"],d=>{a=d.inputTriggers,d.effect(()=>()=>{a=void 0},"dsh-better: alias trigger service"),d.effect(()=>d.inputTriggers.registerSource(tt({config:()=>t.getSnapshot(),translate:r,bareMenuOpen:()=>o.open,routeCommand:(l,u)=>Hs(e,u)})),"dsh-better: alias slash source")}),e.effect(()=>e.slots.inject(ue,()=>{let d=st({store:t,bareMenuOpen:o,inputStoreFor:l=>{let u=e.sessions.scope?.(l);if(!(u===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(u)?.state}catch{return}},controllerFor:l=>{let u=e.sessions.scope?.(l);if(u===void 0)return;let f=Te(e,"inputTriggers")??a;if(f!==void 0)try{return f.sessionOf(u)}catch{return}}});return Bn(e.slots,{name:ue,id:vs,order:Co,inject:l=>({sessionId:l})},d)}),"dsh-better: alias selector watcher"),e.effect(()=>At(n),"dsh-better: skill enhancer stylesheet");let s=Ws(e);e.effect(()=>e.slots.inject(ue,()=>{let d=Rt({scopeFor:l=>e.sessions.scope?.(l),inputStoreFor:l=>{let u=e.sessions.scope?.(l);if(!(u===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(u)?.state}catch{return}},actionsFor:l=>{let u=e.sessions.scope?.(l);if(!(u===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(u)}catch{return}},skillNamesFor:s.names,loadProfile:async(l,u)=>Fs(e,l,u,await s.pathOf(l,u)),loadUsage:(l,u)=>Ao(e,l,u),translate:r,document:n});return Bn(e.slots,{name:ue,id:Ss,order:Es,inject:l=>({sessionId:l})},d)}),"dsh-better: skill enhancer"),e.effect(()=>e.slots.inject(So,()=>{let d=n===void 0?void 0:ot(n),l=nt({store:t,translate:r}),u=Fn(e.slots,{name:So,id:bs,order:ws,label:()=>e.locale.bind?.(B)?.("alias.nav")??"Skill aliases",locale:B},l);return()=>{u(),d?.()}}),"dsh-better: alias settings page");let c=yo({ledger:Bs(e.slots),storage:Re()});e.effect(()=>e.slots.inject(Nn,()=>{let d=globalThis.document,l=d===void 0?void 0:wo(d),u=Fn(e.slots,{name:Nn,id:po,order:55,label:()=>e.locale.bind?.(B)?.("tabs.nav")??"Tabs"},()=>{let f=Gs(Ze);return f===null?null:ko({React:f,controller:c,copy:zs(e)})});return()=>{u(),l?.()}}),"dsh-better: tab management"),e.effect(()=>c.attach(n),"dsh-better: tab visibility"),e.effect(()=>e.slots.inject("settings.section",()=>{let d=Re(),l=n===void 0?void 0:Er(n),u=Fn(e.slots,{name:"settings.section",id:ks,order:xs,label:()=>e.locale.bind?.(B)?.("layout.nav")??"Layout",locale:B},()=>Sr({preference:()=>$e(d),save:f=>br(d,f),translate:r}));return()=>{u(),l?.()}}),"dsh-better: layout settings page"),e.inject?.(["shortcuts"],d=>{d.effect(()=>er(d.shortcuts,{currentSessionId:()=>Ge(e),composerMounted:()=>Zt(n),focusComposer:l=>Qt(e,l)},()=>e.locale.bind?.(B)?.(Ee)??"Focus message input",l=>console.warn(`dsh-better: focus command not registered (${l})`)),"dsh-better: focus composer shortcut")})}};function Ps(e){return n=>Te(e,"fileDrag")?.read?.(n)}function Os(e,n){if(n===void 0)return;let t=e.sessions.scope?.(n);if(!(t===void 0||e.conversation===void 0))try{return e.conversation.input?.for?.(t)?.state}catch{return}}function Hn(e,n){let t,r=Number.POSITIVE_INFINITY;for(let o of e){let i=o.component;if(typeof i!="function"||n!==void 0&&i===n)continue;let a=o.options.priority??0;a<r&&(t=i,r=a)}return t}function Is(e,n){if(n===void 0)return!1;let t=so(e.commandUi);if(t===void 0)return!1;let r=e.sessions.scope?.(n);if(r===void 0)return!1;let o=e.commandUi.popupFor?.(r);return o===void 0||typeof o.open!="function"?!1:(o.open("model",t,lo(n),uo()),!0)}function Ns(e){return e.locale?.bind?.(B)}function Ds(e,n){let t=e.sessions.scope?.(n);if(t!==void 0)return e.commandUi.popupFor?.(t)}function _s(e,n){return e.modelDirectories?.directoryFor?.(n)?.store.getSnapshot()}function Ms(e){let n=globalThis.__DSH_HOST_PATHS__;if(n?.pathFor===void 0)return"";try{let t=n.pathFor(e);return typeof t=="string"?t:""}catch{return""}}function Fn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function Bn(e,n,t){return(e.registerUntyped??e.register).call(e,n,t)}function Ws(e){let n=new Map,t=new Map,r=async o=>{let i=n.get(o);if(i!==void 0)return i;let a=t.get(o);if(a!==void 0&&Date.now()-a<As)return;let s=Te(e,"remote.skills");if(s!==void 0)try{let c=await s.list({sessionId:o});if(!c.ok){t.set(o,Date.now());return}let d=new Map(c.value.skills.map(l=>[l.name,l]));return n.set(o,d),t.delete(o),d}catch{t.set(o,Date.now());return}};return{names:async o=>new Set((await r(o))?.keys()??[]),pathOf:async(o,i)=>(await r(o))?.get(i)?.path}}async function Fs(e,n,t,r){let o=`?sessionId=${encodeURIComponent(n)}&name=${encodeURIComponent(t)}`+(r===void 0?"":`&path=${encodeURIComponent(r)}`);try{let i=await fetch(`${Ts}${o}`,{headers:{accept:"application/json"}});return i.ok?await i.json():void 0}catch{return}}function Ao(e,n,t){let r=e.sessions.list??Te(e,"sessions.list");try{let o=r?.getSnapshot?.(),i=u=>{let p=o?.projectionsBySession?.[u]?.values?.skillUsage;if(typeof p!="object"||p===null)return;let g=p.counts;return typeof g=="object"&&g!==null?g:void 0},a=i(n)?.[t],s=typeof a=="number"&&Number.isFinite(a)?a:0,c=o?.byId?.[n]?.cwd;if(typeof c!="string"||c==="")return{session:s};let d=Object.keys(o?.byId??{}).map(u=>{let f=i(u),p=o?.byId?.[u]?.cwd;return{...typeof p=="string"?{cwd:p}:{},...f===void 0?{}:{usage:f}}}),l=Pt(d,c,t);return l===void 0?{session:s}:{session:s,workspace:l}}catch{return{session:0}}}function Bs(e){return{entriesOfSlot:n=>(e.entriesOfSlot??e.entries).call(e,n),subscribe:(n,t)=>e.subscribe?.(n,t)??(()=>{})}}function Re(){try{return globalThis.localStorage}catch{return}}function Te(e,n){try{return typeof e.get=="function"?e.get(n):e[n]}catch{return}}function Hs(e,n){let t=n.session?.sessionId;if(t===void 0)return;let r=e.sessions.scope?.(t);if(r===void 0)return;let o=Te(e,"inputTriggers");if(o!==void 0)try{let i=o.sessionOf(r),a=e.conversation?.input?.for?.(r)?.state,s=0,c=()=>{let d=a?.getSnapshot();if(!(d===void 0||d.draft.trim()===""||!d.draft.startsWith("/"))){try{let l=d.draft.trimStart().split(/\s/u)[0]??"";if(!l.startsWith("/")||(i.track?.(l,l.length,{tier:"plain"},d.draftRev),i.onSpace?.()===!0))return;i.dismiss?.()}catch{}s+=1,s<4&&setTimeout(c,25)}};setTimeout(c,0)}catch{}}function Eo(e){return(n,t)=>{try{return e.locale.bind?.(B)?.(n,t)??n}catch{return n}}}function Gs(e){if(e===null)return null;try{let n=e("react");if(typeof n!="object"||n===null)return null;let t=n;return typeof t.createElement=="function"?t:null}catch{return null}}function zs(e){let n=e.locale.bind?.(B),t=(r,o)=>n?.(r)??o;return{heading:t("tabs.heading","Tabs"),chatLabel:t("tabs.chat","Chat"),chatNote:t("tabs.chatNote","Pinned to the front of the tab bar"),empty:t("tabs.empty","No plugin has registered a conversation tab yet."),checkboxLabel:(r,o)=>t(o?"tabs.hide":"tabs.show","{label}").replace("{label}",r)}}function $s(e){Ze=e}var qs=To;

    // Hand the loader's `require` to the module's `boot` export before the
    // plugin mounts. Read from `module.exports` rather than the default export:
    // esbuild emits named exports there and the plugin object separately, so the
    // default export alone never carries `boot`.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
