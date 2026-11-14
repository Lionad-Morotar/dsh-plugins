window.__ModuleLoader__.load({
  id: "dsh-fs-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Jr=Object.defineProperty;var xl=Object.getOwnPropertyDescriptor;var bl=Object.getOwnPropertyNames;var kl=Object.prototype.hasOwnProperty;var vl=(e,n)=>{for(var t in n)Jr(e,t,{get:n[t],enumerable:!0})},wl=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of bl(n))!kl.call(e,o)&&o!==t&&Jr(e,o,{get:()=>n[o],enumerable:!(r=xl(n,o))||r.enumerable});return e};var Sl=e=>wl(Jr({},"__esModule",{value:!0}),e);var rp={};vl(rp,{__test:()=>Ad,apply:()=>Id,boot:()=>np,clientPlugin:()=>Dd,createReferenceResolver:()=>Nd,default:()=>tp,inject:()=>Fd});module.exports=Sl(rp);var Vn=require("react");var Mi="dsh-resource://file/";function Fi(e){try{return decodeURIComponent(e)}catch{return e}}function ft(e){if(!e.startsWith(Mi))return null;let n=e.slice(Mi.length);if(!n.startsWith("session/"))return null;let t=n.slice(8),r=t.indexOf("/");if(r<=0)return null;let o=Fi(t.slice(0,r)),i=t.slice(r+1),a=i.search(/[?#]/u),l=a<0?i:i.slice(0,a);return l.length===0?null:{sessionId:o,path:l.split("/").map(Fi).join("/")}}function an(e){return e.slice(e.lastIndexOf("/")+1)}var Li=[{family:"scene3d",extensions:["glb","gltf","obj","stl","3mf"],titleKey:"scene3d.title",claims:["workbench","sidebar"]},{family:"raster",extensions:["tif","tiff","avif"],titleKey:"raster.title",claims:["workbench","sidebar"]},{family:"cad",extensions:["dxf"],titleKey:"cad.title",claims:["workbench","sidebar"]},{family:"image",extensions:["png","jpg","jpeg","gif","webp","bmp","ico","svg"],titleKey:"image.title",claims:["workbench"]},{family:"pdf",extensions:["pdf"],titleKey:"pdf.title",claims:["workbench"]}];function Ni(){return Li.flatMap(e=>[...e.extensions])}function pt(e){let n=e.slice(e.lastIndexOf("/")+1),t=n.lastIndexOf(".");if(t<=0)return null;let r=n.slice(t+1).toLowerCase();return Li.find(o=>o.extensions.includes(r))?.family??null}var me="dsh-fs-explorer",Zr="conversation.view",le="fs-explorer";var mt="fs-explorer",Ii="fsExplorerDocuments",Ai="fsExplorerWorkspace",Di="\u76EE\u5F55\u8FC7\u5927\uFF0C\u4EC5\u663E\u793A\u524D";function Bi(e){return`\u5DF2\u9690\u85CF ${String(e)} \u4E2A\u5FFD\u7565\u9879`}var Qr={chunk:"client.preview.js"};var Kt={scene3d:"client.scene3d.js",raster:"client.raster.js",cad:"client.cad.js",image:"client.image.js",pdf:"client.pdf.js"};function Oi(e){let n=e.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/\/+$/u,"");return n.trim()===""?"":n}function Gt(e){let n=new Set;if(!Array.isArray(e))return n;for(let t of e){if(typeof t!="string")continue;let r=Oi(t);r===""||r==="."||n.add(r)}return n}function Vt(e,n){if(n===void 0||n.size===0)return!1;let t=Oi(e);if(t===""||t===".")return!1;if(n.has(t))return!0;let r=t.lastIndexOf("/");for(;r>0;){let o=t.slice(0,r);if(n.has(o))return!0;r=o.lastIndexOf("/")}return!1}var Rl={modified:"warning",added:"success",deleted:"danger",renamed:"accent",untracked:"info",conflicted:"conflict"},Pl={modified:"M",added:"A",deleted:"D",renamed:"R",untracked:"U",conflicted:"!"},Tl=new Set(["modified","added","deleted","renamed","untracked","conflicted"]);function _i(e){return typeof e=="string"&&Tl.has(e)}function ji(e,n){let t=[],r=0;for(let o=0;o<n;o+=1){let i=e.indexOf(" ",r);if(i<0)return null;t.push(e.slice(r,i)),r=i+1}return{fields:t,rest:e.slice(r)}}function Cl(e,n){return e==="D"||n==="D"?"deleted":e==="A"||n==="A"?"added":e==="R"||n==="R"||e==="C"||n==="C"?"renamed":e==="U"||n==="U"?"conflicted":"modified"}function qt(e){let n={};if(typeof e!="string"||e==="")return n;let t=e.split("\0");for(let r=0;r<t.length;r+=1){let o=t[r];if(o===void 0||o===""||o.startsWith("# "))continue;let i=o[0];if(i==="?"){if(o[1]!==" ")continue;let a=o.slice(2);a!==""&&(n[a]={status:"untracked"});continue}if(i!=="!"){if(i==="1"||i==="2"){let a=ji(o.slice(2),i==="1"?7:8);if(a===null)continue;let l=a.fields[0]??"",u=a.rest;if(u===""||l.length<2)continue;if(i==="2"){let s=t[r+1];if(s===void 0||s==="")continue;r+=1,n[u]={status:"renamed"};continue}n[u]={status:Cl(l[0]??".",l[1]??".")};continue}if(i==="u"){let a=ji(o.slice(2),9);if(a===null)continue;let l=a.rest;if(l==="")continue;n[l]={status:"conflicted"}}}}return n}function gt(e){return _i(e)?Rl[e]:"neutral"}function Ut(e){return _i(e)?Pl[e]:"?"}function eo(e){return`status.${e}`}function Xt(e,n){if(n===void 0||e==="")return;let t=n[e];return t!==void 0?t.status:n[`${e.replace(/\/+$/u,"")}/`]?.status}function Wi(e){let{additions:n,deletions:t}=e;if(!(n===void 0||t===void 0))return n===null||t===null?{binary:!0}:{additions:n,deletions:t}}function zi(e){return e===void 0?null:e.detached&&e.hash!==null?e.hash.slice(0,7):e.branch}function $i(e,n){let t={...e};if(n===void 0)return t;for(let r of n){let o=t[r.path];o!==void 0&&(t[r.path]={...o,additions:r.additions,deletions:r.deletions})}return t}var El=["conflicted","deleted","renamed","added","modified","untracked"];function Ml(e){return gt(El.find(n=>e.has(n))??"modified")}function Hi(e){let n=new Map;if(e!==void 0)for(let[r,o]of Object.entries(e)){let i=r.replace(/\/+$/u,"");if(i==="")continue;let a=i.split("/"),l=r.endsWith("/")?a.length:a.length-1,u="";for(let s=0;s<l;s+=1){let c=a[s];if(c===void 0||c==="")continue;u=u===""?c:`${u}/${c}`;let p=n.get(u);p===void 0?n.set(u,{count:1,present:new Set([o.status])}):(p.count+=1,p.present.add(o.status))}}let t=new Map;for(let[r,o]of n)t.set(r,{count:o.count,tone:Ml(o.present)});return t}var Vi=[".gitmodules","pnpm-workspace.yaml","package.json","turbo.json","lerna.json"],qi=/^(?!\.{1,2}$)[^/*?{}[\]]+\/(\*\*|\*)$/u;function Fl(e){return qi.test(e)?e.slice(0,e.indexOf("/")):null}function Ll(e){let n=e.indexOf(" #"),t=(n>=0?e.slice(0,n):e).trim();if(t.length>=2){let r=t[0],o=t.at(-1);if(r==="'"&&o==="'"||r==='"'&&o==='"')return t.slice(1,-1)}return t}function Nl(e){let n=e.split(/\r?\n/u),t=[],r=0;for(;r<n.length&&!/^packages\s*:/u.test(n[r]??"");)r+=1;if(r===n.length)return t;for(r+=1;r<n.length;r+=1){let o=n[r]??"";if(o.trim()==="")continue;if(!/^\s/u.test(o))break;let i=/^(\s*)-\s+(.*)$/u.exec(o);if(i===null)continue;let a=Ll(i[2]??"");a!==""&&qi.test(a)&&t.push(a)}return t}function Il(e){let n=[],t,r=!1,o=()=>{r&&t!==void 0&&t!==""&&n.push(t),t=void 0};for(let i of e.split(/\r?\n/u)){let a=i.trim();if(a===""||a.startsWith("#")||a.startsWith(";"))continue;let l=/^\[(.+)\]$/u.exec(a);if(l!==null){o(),r=/^submodule(\s|$)/u.test(l[1]??"");continue}if(!r)continue;let u=/^path\s*=\s*(.*)$/u.exec(a);u!==null&&(t=(u[1]??"").trim().replace(/^\.\/+/u,"").replace(/\/+$/u,""))}return o(),[...new Set(n)]}function Ki(e){try{let n=JSON.parse(e);return n===null||typeof n!="object"||Array.isArray(n)?void 0:n}catch{return}}function Gi(e){return Array.isArray(e)?e.filter(n=>typeof n=="string"):[]}function Yt(e,n){let t=new Map,r=e.get(".gitmodules");if(typeof r=="string")for(let l of Il(r))t.set(l,"submodule");let o=new Set,i=e.get("pnpm-workspace.yaml");if(typeof i=="string")for(let l of Nl(i))o.add(l);let a=e.get("package.json");if(typeof a=="string"){let l=Ki(a);if(l!==void 0){let u=l.workspaces,s=u!==null&&typeof u=="object"&&!Array.isArray(u)?u.packages:void 0;for(let c of Gi(Array.isArray(u)?u:s))o.add(c)}}for(let l of["turbo.json","lerna.json"]){let u=e.get(l);if(typeof u!="string")continue;let s=Ki(u);if(s!==void 0)for(let c of Gi(s.packages))o.add(c)}for(let l of o){let u=Fl(l);u!==null&&n.has(u)&&t.set(l,"package")}return t}function Jt(e,n){if(e===void 0||n==="")return;let t=e.get(n);if(t!==void 0)return t;let r=n.lastIndexOf("/");if(r>0&&e.get(`${n.slice(0,r)}/*`)==="package")return"package";for(let o=n.indexOf("/");o>0;o=n.indexOf("/",o+1))if(e.get(`${n.slice(0,o)}/**`)==="package")return"package"}var Al=new Set([".git"]);function Dl(e){return Al.has(e)}function Bl(e){return e.kind==="directory"||e.type==="directory"?"directory":"file"}function Kn(e){let n=[];for(let t of e){let r=typeof t?.name=="string"?t.name:"";if(r===""||Dl(r))continue;let o=Bl(t),i=typeof t.size=="number"&&Number.isFinite(t.size)?t.size:void 0;n.push(i===void 0?{name:r,kind:o}:{name:r,kind:o,size:i})}return n.sort((t,r)=>t.kind!==r.kind?t.kind==="directory"?-1:1:t.name.localeCompare(r.name,void 0,{numeric:!0,sensitivity:"base"})),n}var Ol=new Set(["ts","tsx","mts","cts","js","jsx","mjs","cjs","vue","svelte","astro","py","pyi","rb","go","rs","java","kt","kts","scala","clj","cljs","c","cc","cpp","cxx","h","hh","hpp","cs","fs","fsx","php","swift","m","mm","sh","bash","zsh","fish","ps1","bat","cmd","lua","r","sql","graphql","gql","proto","asm","s","wat","wasm","dart","ex","exs"]),jl=new Set(["md","mdx","markdown","mdown","rst","adoc"]),_l=new Set(["json","jsonc","json5","yaml","yml","toml","xml","csv","tsv","ndjson","sqlite","db","parquet","avro","lock","map"]),Wl=new Set(["png","jpg","jpeg","gif","webp","avif","svg","bmp","ico","tif","tiff","psd","heic","heif","raw","exr","hdr"]),zl=new Set(["css","scss","sass","less","styl","stylus","pcss","postcss","tailwind"]),$l=new Set(["zip","tar","gz","tgz","bz2","xz","7z","rar","jar","war","dmg","iso","zst"]),Hl=new Set(["dockerfile","docker-compose.yml","docker-compose.yaml","makefile","cmakelists.txt","package.json","pnpm-workspace.yaml","tsconfig.json","jsconfig.json",".gitignore",".gitattributes",".gitmodules",".npmrc",".nvmrc",".editorconfig",".prettierrc",".eslintrc",".eslintignore",".prettierignore",".browserslistrc","vercel.json","netlify.toml","turbo.json","nx.json","lerna.json","biome.json","cargo.toml","go.mod","go.sum","requirements.txt","pyproject.toml","gemfile","rakefile"]);function Ui(e){let n=an(e.toLowerCase()),t=n.lastIndexOf(".");return t<=0?"":n.slice(t+1)}function hn(e,n="file"){if(n==="directory")return"folder";let t=an(e.toLowerCase());if(Hl.has(t)||t.startsWith(".env"))return"config";if(t==="readme"||t==="changelog"||t==="license")return"markdown";let r=Ui(t);return r===""?"file":Ol.has(r)?"code":jl.has(r)?"markdown":_l.has(r)?"data":Wl.has(r)?"image":zl.has(r)?"style":$l.has(r)?"archive":"file"}var Kl={dockerfile:"DK",makefile:"MK","package.json":"PKG","pnpm-workspace.yaml":"PNPM","tsconfig.json":"TS","jsconfig.json":"JS",".gitignore":"GIT",".gitattributes":"GIT",".npmrc":"NPM",".env":"ENV","readme.md":"MD",license:"LIC"},Gl={json:"{}",jsonc:"{}",json5:"{}",yaml:"{}",yml:"{}",toml:"{}",xml:"<>",csv:"CSV",ts:"TS",tsx:"TSX",js:"JS",jsx:"JSX",mjs:"JS",cjs:"JS",md:"MD",mdx:"MD",png:"IMG",jpg:"IMG",jpeg:"IMG",gif:"IMG",webp:"IMG",svg:"SVG",css:"#",scss:"#",sass:"#",less:"#",zip:"ZIP",tar:"TAR",gz:"GZ",py:"PY",rs:"RS",go:"GO",sh:"SH"};function xn(e){let n=an(e.toLowerCase()),t=Kl[n];if(t!==void 0)return t;let r=Ui(n),o=Gl[r];return o!==void 0?o:r!==""?r.slice(0,3).toUpperCase():(n.replace(/[^A-Za-z0-9]/gu,"").slice(0,2)||"?").toUpperCase()}function yt(e){let n=Array.isArray(e.entries)?e.entries.length:0,t=e.truncated===!0,r=typeof e.total=="number"&&Number.isFinite(e.total)&&e.total>n?Math.trunc(e.total):n;return t?{truncated:!0,label:`${Di} ${String(n)} \u9879`,total:r}:{truncated:!1,label:`${String(n)} \u9879`,total:r}}function Zt(e,n){let t=Math.max(1,n.rowHeight||1),r=Math.max(0,n.height||0),o=Math.max(0,Math.trunc(n.overscan??6)),i=Math.max(1,Math.ceil(r/t)),a=Math.max(0,e.length-i-o*2),l=Math.floor(Math.max(0,n.scrollTop)/t)-o,u=Math.min(Math.max(l,0),a),s=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,s),startIndex:u,endIndex:s}}function to(e){let n=Math.max(1,e.rowHeight||1),t=Math.max(0,e.viewport||0),r=Math.max(0,e.scrollTop),o=Math.max(0,e.index)*n;return o<r?o:o+n>r+t?o+n-t:r}function Xi(e,n){let t=n>0?n:1;return Math.max(1,Math.floor(Math.max(0,e)/2/t))}function Yi(e,n,t,r){if(e.length===0)return;let o=Math.max(1,r);if(n===void 0)return t<0?e[e.length-1]:e[0];let i=t<0?e.filter(a=>a<n):e.filter(a=>a>n);if(i.length!==0)return t<0?i[i.length-o]??i[0]:i[o-1]??i[i.length-1]}function Gn(e){return e===""?".":e}function sn(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function _e(e,n){let t=e.replace(/\/+$/u,"");return t===""?n:`${t}/${n}`}function ht(e){let n=e.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").split("/").filter(Boolean),t=[],r="";for(let o of n.slice(0,-1))r=_e(r,o),t.push(r);return t}function no(e){return e===void 0?1:Math.max(1,Number.parseInt(e,10))}function Qt(e){if(typeof e!="string")return;let n=e.trim(),t=/^git:([0-9a-f]{4,64}):(\d+):(.+)$/iu.exec(n);if(t!==null){let s=no(t[2]),c=(t[3]??"").replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/^\/+/u,"");return c===""||s<1?void 0:{path:c,line:s,absolute:!1,revision:(t[1]??"").toLowerCase()}}let r=/^reveal:(.+)$/u.exec(n);if(r!==null){let s=(r[1]??"").replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/^\/+/u,"");return s===""?void 0:{path:s,line:1,absolute:!1,reveal:!0}}let o=/^enter:(.+)$/u.exec(n);if(o!==null){let s=(o[1]??"").replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/\/+$/u,"");return s===""?void 0:sn(s)?{path:s,line:1,absolute:!0,enter:!0}:{path:s.replace(/^\/+/u,""),line:1,absolute:!1,enter:!0}}let i=/^abs:(.+?)(?::(\d+))?$/u.exec(n);if(i!==null){let s=(i[1]??"").replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");return s===""?void 0:{path:s,line:no(i[2]),absolute:!0}}let a=/^path:(.+?)(?::(\d+))?$/u.exec(n);if(a===null)return;let u=(a[1]??"").replace(/\\/gu,"/").replace(/^\.\//u,"").replace(/^\/+/u,"");if(u!=="")return{path:u,line:no(a[2]),absolute:!1}}function Ji(e){return e.selectionMoved?!0:e.cursorPath===void 0}function Zi(e,n){let t=e.findIndex(o=>o.type==="entry"&&o.path===n),r=e[t];if(!(r?.type!=="entry"||!r.expanded))for(let o=t+1;o<e.length;o+=1){let i=e[o];if(i?.type==="entry"){if(i.depth<=r.depth)return;if(i.depth===r.depth+1)return o}}}function er(e,n,t,r,o){let i=[],a=Hi(t),l=o?.showIgnored===!1,u=o?.hiddenLabel??Bi,s=(c,p)=>{let g=e.get(c);if(g===void 0||g.status!=="ready")return;let h=0;for(let w of g.nodes){let P=_e(c,w.name),N=w.kind==="directory",f=Vt(P,o?.ignored);if(f&&l){h+=1;continue}let z=N&&n.has(P),F=N||t===void 0?void 0:t[P],B=F?.status??(N?void 0:Xt(P,t)),x=F===void 0?void 0:Wi(F),T=N?a.get(P):void 0,C=N?Jt(r,P):void 0;if(i.push({type:"entry",path:P,name:w.name,kind:w.kind,depth:p,expanded:z,...w.size===void 0?{}:{size:w.size},...B===void 0?{}:{status:B},...T===void 0?{}:{statusCount:T.count,statusTone:T.tone},...x===void 0?{}:{diff:x},...C===void 0?{}:{tag:C},...f?{ignored:!0}:{}}),!z)continue;let O=e.get(P);if(O===void 0||O.status==="loading"){i.push({type:"status",key:`${P}:loading`,path:P,depth:p+1,state:"loading"});continue}if(O.status==="failed"){i.push({type:"status",key:`${P}:failed`,path:P,depth:p+1,state:"failed",message:O.message??"\u52A0\u8F7D\u5931\u8D25"});continue}if(O.nodes.length===0){i.push({type:"status",key:`${P}:empty`,path:P,depth:p+1,state:"empty"});continue}s(P,p+1),O.truncated&&i.push({type:"status",key:`${P}:truncated`,path:P,depth:p+1,state:"truncated",label:yt({entries:O.nodes,truncated:!0,total:O.total}).label})}h>0&&g.nodes.length===h&&i.push({type:"status",key:`${c}:hidden`,path:c,depth:p,state:"empty",label:u(h)})};return s("",0),i}var Qi=new Set(["readme","readme.md","readme.markdown","readme.mdx","readme.txt"]);function Vl(e){let n=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return(n<0?e:e.slice(n+1)).toLowerCase()}function ql(e){return e.find(n=>n.type==="entry"&&n.depth===0&&n.kind==="file"&&Qi.has(Vl(n.path)))}var Ul=[...Qi,"index.md","index.markdown"];function ea(e,n){for(let t of Ul){let r=e.find(o=>o.kind==="file"&&o.name.toLowerCase()===t);if(r!==void 0)return _e(n,r.name)}}function na(e){if(e.hasModal)return{kind:"skip",reason:"modal"};if(e.rows.length===0)return{kind:"skip",reason:"no-rows"};if(e.panelCount>0)return{kind:"tree",open:void 0,focus:void 0};let n=ql(e.rows);return n===void 0?{kind:"tree",open:void 0,focus:void 0}:{kind:"tree",open:n.path,focus:n.path}}function nr(e){if(!Number.isFinite(e)||e<0)return"";let n=["B","KB","MB","GB","TB"],t=e,r=0;for(;t>=1024&&r<n.length-1;)t/=1024,r+=1;let o=r===0||t>=10?0:1;return`${t.toFixed(o)} ${n[r]??"B"}`}var ro="dsh-fs-explorer:bridge",Xl="fs-explorer-bridge",ia="dsh-resource://file/**",oo="sidebar.right.pane.tab",Yl=new Set(["md","markdown","mdx","mdown","rst","adoc","txt","text","log","json","jsonc","json5","jsonl","ndjson","yml","yaml","toml","xml","csv","tsv","ts","tsx","mts","cts","js","jsx","mjs","cjs","vue","svelte","astro","py","pyi","rb","go","rs","java","kt","kts","scala","clj","cljs","c","cc","cpp","cxx","h","hh","hpp","cs","fs","fsx","php","swift","m","mm","lua","r","pl","sql","graphql","gql","proto","sh","bash","zsh","fish","ps1","bat","cmd","css","scss","sass","less","styl","html","htm","svg","ini","cfg","conf","env","properties","gitignore","gitattributes","gitmodules","npmrc","nvmrc","editorconfig","prettierrc","eslintrc","browserslistrc","lock","diff","patch"]),Jl=new Set(["docx","pptx","xlsx","xls","fods","csv","tsv","doc","ppt"]),Zl=new Set(["makefile","dockerfile","license","readme","changelog",".gitignore",".gitattributes",".gitmodules",".npmrc",".nvmrc",".editorconfig",".prettierrc",".eslintrc",".browserslistrc",".env"]),Ql=new Set([...Ni(),...Yl]);function ec(e){let n=e.lastIndexOf(".");return n<=0?"":e.slice(n+1).toLowerCase()}function tr(e){if(typeof e!="string"||e==="")return!1;let n=an(e).toLowerCase();if(n==="")return!1;let t=ec(n);return Jl.has(t)?!1:Zl.has(n)?!0:Ql.has(t)}function nc(e){let n=e.search(/[?#]/u);if(n<0)return;let t=/[?&#]line=(\d+)/u.exec(e.slice(n));if(t!==null)return Math.max(1,Number.parseInt(t[1]??"",10))}function tc(e,n){for(let t of[e,n])if(typeof t=="number"&&Number.isFinite(t)&&t>=1)return Math.trunc(t);return 1}function so(e,n){if(typeof e!="string")return;let t=ft(e);if(t===null)return;let r=t.path.replace(/\\/gu,"/");if(r==="")return;let o=tc(n,nc(e));return`${sn(r)?"abs:":"path:"}${r}:${String(o)}`}function lo(e,n,t){if(e===void 0||e==="")return{action:"keep",reason:"no-address"};let r=ft(e);if(r===null)return{action:"keep",reason:"not-a-file-address"};if(n===void 0)return{action:"keep",reason:"no-session"};if(r.sessionId!==n)return{action:"keep",reason:"other-session"};if(!tr(r.path))return{action:"keep",reason:"refused"};let o=so(e,t);return o===void 0?{action:"keep",reason:"not-a-file-address"}:{action:"open",focus:o}}function dn(e,n){n===void 0?console.warn(`[${me}] ${e}`):console.warn(`[${me}] ${e}`,n)}function rc(e){console.debug(`[${me}] ${e}`)}function io(e){return e!==null&&typeof e=="object"&&typeof e.register=="function"}function ao(e){return e!==null&&typeof e=="object"&&typeof e.close=="function"}function Mn(e,n){try{let t=e();return n(t)?t:void 0}catch{return}}function ta(e){return Mn(()=>e.sidebarRightTabs,io)??Mn(()=>typeof e.get=="function"?e.get("sidebarRightTabs"):void 0,io)}function ra(e){return Mn(()=>e.sidebarRight,ao)??Mn(()=>typeof e.get=="function"?e.get("sidebarRight"):void 0,ao)}function oa(e){return typeof e=="function"?e:()=>{}}var oc="dsh-resource://file/session/probe/src/main.ts";function ic(e){let n=Mn(()=>(typeof e.candidates=="function"?e.candidates(oc):[]).filter(r=>r.priority==="extension"&&r.id!==ro),t=>Array.isArray(t)&&t.length>0);n!==void 0&&dn(`another extension-band tab type already claims ${ia}: ${n.map(t=>String(t.id)).join(", ")}; ranking falls back to registration order, so a file link may still land there`)}function ac(e){for(let n of[e?.contentId,e?.record?.contentId,e?.address])if(typeof n=="string"&&n!=="")return n}function sc(e){let n=e?.navigation?.params?.line;if(typeof n=="number"&&Number.isFinite(n)&&n>=1)return Math.trunc(n);if(typeof n=="string"&&/^\d+$/u.test(n))return Math.max(1,Number.parseInt(n,10))}function dc(e,n){let t=e.viewFocus;if(t?.request?.(le,n),typeof e.openViewOrSwitch=="function"){let r=e.openViewOrSwitch(le,n);return(!r.opened||r.focused)&&t?.take(le),r}return typeof e.openView=="function"&&e.openView(le,n)?(t?.take(le),{opened:!0,focused:!0}):(t?.take(le),{opened:!1,focused:!1})}function co(e,n,t,r){let o;try{o=dc(e,r)}catch(i){return dn("the file workbench threw while switching views",i),e.viewFocus?.take(le),!1}if(!o.opened)return dn(`the file workbench did not switch to ${le}; the tab stays as the reader's only route to the file`),!1;try{return n.close(t),!0}catch(i){return dn("the forwarded tab could not be closed",i),!1}}function lc(e,n){function t({useTabInfo:r}){let i=r()?.tab,a=typeof i?.id=="string"&&i.id!==""?i.id:void 0,l=ac(i),u=sc(i),s=(0,Vn.useRef)(void 0);return(0,Vn.useEffect)(()=>{if(a===void 0){dn("a forwarded tab arrived without an id; it cannot be closed after the switch");return}if(s.current===a)return;s.current=a;let c=lo(l,e.currentSessionId(),u);if(c.action!=="open"){dn(`left the forwarded tab standing (${c.reason})`,l);return}co(e,n,a,c.focus)},[a,l,u]),null}return function(o){return typeof o.useTabInfo!="function"?(dn(`the host did not inject useTabInfo into ${oo}; the bridge cannot forward`),null):(0,Vn.createElement)(t,{useTabInfo:o.useTabInfo})}}function uo(e,n){let t=(l,u)=>{if(l===void 0||u===void 0)return;ic(l);let s;try{s=l.register({id:ro,kind:Xl,patterns:[ia],priority:"extension",canOpen:g=>{let h=ft(g);return h!==null&&tr(h.path)},title:g=>an(ft(g)?.path??g)||g})}catch(g){dn("the sidebar right refused the address bridge tab type",g);return}let c=lc(n,u),p;try{p=oa(e.slots.inject(oo,()=>e.slots.register({name:oo,key:ro},c)))}catch(g){s(),dn("the sidebar right refused the address bridge body",g);return}return()=>{p(),s()}},r=ta(e),o=ra(e);if(r!==void 0&&o!==void 0)return t(r,o)??(()=>{});let i=e.inject;if(typeof i!="function")return rc("the right sidebar is not mounted, so the address bridge stays unregistered"),()=>{};let a=i.call(e,["sidebarRightTabs","sidebarRight"],l=>{let u=Mn(()=>l.get?.("sidebarRightTabs"),io)??ta(l),s=Mn(()=>l.get?.("sidebarRight"),ao)??ra(l);return t(u,s)});return oa(a)}var fo={"tab.label":"\u6587\u4EF6","view.title":"\u6587\u4EF6","view.scope":"\u5DE5\u4F5C\u533A","bookmarks.label":"\u4E66\u7B7E","bookmarks.empty":"\u8FD8\u6CA1\u6709\u4E66\u7B7E","bookmarks.newGroup":"\u65B0\u5EFA\u7EC4\u2026","bookmarks.newGroup.reason":"\u5F53\u524D\u7248\u672C\u8FD8\u4E0D\u80FD\u65B0\u5EFA\u4E66\u7B7E\u7EC4","bookmarks.group":"\u4E66\u7B7E\u7EC4","bookmarks.file":"\u4E66\u7B7E\u6587\u4EF6","bookmarks.folder":"\u4E66\u7B7E\u76EE\u5F55","bookmarks.picker.add":"\u6DFB\u52A0\u4E66\u7B7E","bookmarks.picker.move":"\u79FB\u52A8\u5230\u7EC4","bookmarks.picker.addHere":"\u6DFB\u52A0\u5230\u8FD9\u91CC","bookmarks.picker.moveHere":"\u79FB\u5230\u8FD9\u91CC","bookmarks.picker.root":"\u6839\u76EE\u5F55","bookmarks.picker.empty":"\u8FD9\u4E00\u5C42\u8FD8\u6CA1\u6709\u7EC4","bookmarks.rename":"\u91CD\u547D\u540D","bookmarks.remove":"\u79FB\u9664","bookmarks.moveUp":"\u4E0A\u79FB","bookmarks.moveDown":"\u4E0B\u79FB","bookmarks.moveToGroup":"\u79FB\u5230\u7EC4\u2026","bookmarks.manage":"\u4E66\u7B7E\u64CD\u4F5C","bookmarks.added":"\u5DF2\u6DFB\u52A0\u4E66\u7B7E","bookmarks.moved":"\u5DF2\u79FB\u52A8\u4E66\u7B7E","bookmarks.removed":"\u5DF2\u79FB\u9664\u4E66\u7B7E","bookmarks.renamed":"\u5DF2\u91CD\u547D\u540D\u4E66\u7B7E","bookmarks.groupCreated":"\u5DF2\u65B0\u5EFA\u4E66\u7B7E\u7EC4","bookmarks.saveFailed":"\u4E66\u7B7E\u4FDD\u5B58\u5931\u8D25","view.tree":"\u5DE5\u4F5C\u533A\u6587\u4EF6\u6811","head.refresh":"\u5237\u65B0","head.refresh.disabled":"\u8BFB\u53D6\u4E2D\uFF0C\u6682\u65F6\u65E0\u6CD5\u5237\u65B0","head.collapseAll":"\u5168\u90E8\u6298\u53E0","head.entries":"\u9879","head.showIgnored":"\u663E\u793A Git \u5FFD\u7565\u9879","head.hideIgnored":"\u9690\u85CF Git \u5FFD\u7565\u9879","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0C\u6587\u4EF6\u6811\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"\u6587\u4EF6\u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5F53\u524D\u90E8\u7F72\u672A\u6302\u8F7D workspaceFiles \u670D\u52A1\uFF0C\u6587\u4EF6\u6811\u65E0\u6CD5\u8BFB\u53D6\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u533A\u2026","state.failed.title":"\u65E0\u6CD5\u8BFB\u53D6\u5DE5\u4F5C\u533A","state.failed.description":"\u8BF7\u68C0\u67E5\u5DE5\u4F5C\u533A\u6743\u9650\u540E\u91CD\u8BD5\u3002","state.emptyWorkspace.title":"\u5DE5\u4F5C\u533A\u4E3A\u7A7A","state.emptyWorkspace.description":"\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u8FD8\u6CA1\u6709\u53EF\u663E\u793A\u7684\u6587\u4EF6\u3002","state.emptyDirectory":"\u7A7A\u76EE\u5F55","state.hiddenDirectory":"\u5DF2\u9690\u85CF {count} \u4E2A\u5FFD\u7565\u9879","state.loadingDirectory":"\u6B63\u5728\u8BFB\u53D6\u2026","state.failedDirectory":"\u52A0\u8F7D\u5931\u8D25","state.truncated":"\u5DF2\u622A\u65AD","action.retry":"\u91CD\u8BD5","foot.order":"\u76EE\u5F55\u4F18\u5148","foot.truncated":"\u5217\u8868\u5DF2\u622A\u65AD","foot.branch":"\u5F53\u524D\u5206\u652F","panel.tabs":"\u6253\u5F00\u7684\u6587\u4EF6","panel.close":"\u5173\u95ED {name}","panel.empty.title":"\u6253\u5F00\u6587\u4EF6\u5F00\u59CB","panel.empty.description":"\u4ECE\u5DE6\u4FA7\u6587\u4EF6\u6811\u9009\u62E9\u6587\u4EF6\uFF0C\u6BCF\u4E2A\u6587\u4EF6\u4F1A\u5728\u8FD9\u91CC\u6253\u5F00\u4E00\u4E2A\u6807\u7B7E\u9875\u3002","panel.empty.keys":"\u5207\u6362\u9762\u677F\uFF0C\u5173\u95ED\u5F53\u524D\u9762\u677F","key.nextPanel":"\u4E0B\u4E00\u4E2A\u9762\u677F","key.previousPanel":"\u4E0A\u4E00\u4E2A\u9762\u677F","key.closePanel":"\u5173\u95ED\u5F53\u524D\u9762\u677F","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u6587\u4EF6\u6811\u5217\u5BBD","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","row.open":"\u5C55\u5F00\u76EE\u5F55","row.close":"\u6298\u53E0\u76EE\u5F55","row.file":"\u6587\u4EF6","row.directory":"\u76EE\u5F55","row.binary":"bin","tag.submodule":"git submodule\uFF08\u8BC6\u522B\u81EA .gitmodules\uFF09","tag.package":"workspace \u5B50\u5305\uFF08\u8BC6\u522B\u81EA\u5DE5\u4F5C\u533A\u6E05\u5355\uFF09","status.modified":"\u5DF2\u4FEE\u6539","status.added":"\u5DF2\u65B0\u589E","status.deleted":"\u5DF2\u5220\u9664","status.renamed":"\u5DF2\u91CD\u547D\u540D","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u6709\u51B2\u7A81","status.directoryChanges":"{count} \u4E2A\u53D8\u66F4","status.summary":"{count} \u4E2A\u53D8\u66F4","status.clean":"\u65E0\u53D8\u66F4","status.unavailable":"\u65E0\u72B6\u6001","status.ignored":"Git \u5FFD\u7565","search.placeholder":"\u641C\u7D22\u5DE5\u4F5C\u533A\u6587\u4EF6","search.title":"\u641C\u7D22","search.scope":"\u641C\u7D22\u7ED3\u679C\u6765\u6E90","search.scope.index":"\u7D22\u5F15","search.scope.loaded":"\u5DF2\u52A0\u8F7D","search.count":"{count} \u4E2A\u7ED3\u679C","search.none":"\u65E0\u5339\u914D","search.close":"\u9000\u51FA\u641C\u7D22","search.open":"\u641C\u7D22\u6587\u4EF6","search.results":"\u641C\u7D22\u7ED3\u679C","preview.empty.title":"\u9009\u62E9\u4E00\u4E2A\u6587\u4EF6","preview.empty.description":"\u4ECE\u5DE6\u4FA7\u6587\u4EF6\u6811\u9009\u62E9\u6587\u4EF6\uFF0C\u8FD9\u91CC\u4F1A\u5206\u9875\u9884\u89C8\u5185\u5BB9\u3002","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026","preview.range":"\u5F53\u524D\u9875\u8303\u56F4","preview.lines":"\u884C","preview.prev":"\u4E0A\u4E00\u9875","preview.next":"\u4E0B\u4E00\u9875","preview.find":"\u67E5\u627E","preview.find.placeholder":"\u5728\u5F53\u524D\u6B63\u6587\u4E2D\u67E5\u627E","preview.find.hint.page":"\u672C\u9875","preview.find.hint.document":"\u5168\u6587","preview.find.none.page":"\u672C\u9875\u65E0\u5339\u914D","preview.find.none.document":"\u5168\u6587\u65E0\u5339\u914D","preview.find.count.page":"\u672C\u9875 {index}/{count}","preview.find.count.document":"\u5168\u6587 {index}/{count}","preview.find.scope.page":"\u6309\u9884\u89C8\u5F53\u524D\u6E32\u67D3\u7684\u6587\u672C\u67E5\u627E","preview.find.scope.document":"\u6309\u7F16\u8F91\u5668\u7684\u6574\u4EFD\u6587\u6863\u67E5\u627E","preview.find.prev":"\u4E0A\u4E00\u4E2A","preview.find.next":"\u4E0B\u4E00\u4E2A","preview.find.close":"\u5173\u95ED\u67E5\u627E","preview.copyPath":"\u590D\u5236\u8DEF\u5F84","preview.copied":"\u5DF2\u590D\u5236","preview.reading":"\u9605\u8BFB","preview.source":"\u6E90\u7801","preview.retry":"\u91CD\u8BD5","preview.mermaid.error":"\u56FE\u8868\u6E32\u67D3\u5931\u8D25\uFF0C\u5DF2\u663E\u793A\u6E90\u7801","preview.mermaid.source":"\u67E5\u770B\u6E90\u7801","preview.deleted.title":"\u6587\u4EF6\u5DF2\u88AB\u5220\u9664","preview.deleted.description":"\u5B83\u53EF\u80FD\u5DF2\u88AB\u79FB\u8D70\u6216\u5220\u9664\uFF0C\u53EF\u4EE5\u91CD\u8BD5\u6216\u9009\u62E9\u5176\u5B83\u6587\u4EF6\u3002","preview.denied.title":"\u6CA1\u6709\u8BFB\u53D6\u6743\u9650","preview.denied.description":"\u5F53\u524D\u4F1A\u8BDD\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4E2A\u6587\u4EF6\uFF0C\u8BF7\u68C0\u67E5\u5DE5\u4F5C\u533A\u6743\u9650\u3002","preview.symlink.title":"\u7B26\u53F7\u94FE\u63A5\u4E0D\u53EF\u8BFB","preview.symlink.description":"\u8FD9\u4E2A\u6587\u4EF6\u662F\u7B26\u53F7\u94FE\u63A5\uFF0C\u9884\u89C8\u53EA\u8BFB\u53D6\u5E38\u89C4\u6587\u4EF6\u3002","preview.binary.title":"\u4E0D\u662F\u6587\u672C\u6587\u4EF6","preview.binary.description":"\u8FD9\u4E2A\u6587\u4EF6\u4E0D\u662F UTF-8 \u6587\u672C\uFF0C\u65E0\u6CD5\u5728\u9884\u89C8\u4E2D\u663E\u793A\u3002","preview.tooLarge.title":"\u8FD9\u4E00\u9875\u8D85\u51FA\u5927\u5C0F\u4E0A\u9650","preview.tooLarge.description":"\u6587\u4EF6\u7684\u4E00\u9875\u8D85\u8FC7\u4E86\u670D\u52A1\u7AEF\u7684\u5B57\u8282\u4E0A\u9650\uFF0C\u6682\u65F6\u65E0\u6CD5\u9884\u89C8\u3002","preview.commitBinary.title":"\u63D0\u4EA4\u7248\u672C\u7684\u4E8C\u8FDB\u5236\u9884\u89C8\u6682\u4E0D\u652F\u6301","preview.commitBinary.description":"\u5F53\u524D\u9762\u677F\u53EA\u80FD\u663E\u793A\u8BE5\u63D0\u4EA4\u7248\u672C\u7684\u6587\u672C\u6587\u4EF6\u3002","preview.submodule.title":"\u5B50\u6A21\u5757\u4E0D\u53EF\u9884\u89C8","preview.submodule.description":"\u8FD9\u4E2A\u8DEF\u5F84\u6307\u5411\u4E00\u4E2A\u5B50\u6A21\u5757\uFF0C\u4E0D\u5305\u542B\u53EF\u9884\u89C8\u7684\u6587\u4EF6\u5185\u5BB9\u3002","preview.deletedCommit":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.unavailable.title":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.unavailable.description":"\u5F53\u524D\u90E8\u7F72\u7684 workspaceFiles \u670D\u52A1\u6CA1\u6709\u63D0\u4F9B\u8BFB\u53D6\u80FD\u529B\u3002","preview.commitUnavailable.description":"\u5F53\u524D\u90E8\u7F72\u7684 Git \u670D\u52A1\u6CA1\u6709\u63D0\u4F9B\u63D0\u4EA4\u7248\u672C\u7684\u8BFB\u53D6\u80FD\u529B\u3002","preview.unknown.title":"\u65E0\u6CD5\u9884\u89C8\u8FD9\u4E2A\u6587\u4EF6","preview.unknown.description":"\u8BFB\u53D6\u6587\u4EF6\u65F6\u51FA\u9519\uFF0C\u53EF\u4EE5\u91CD\u8BD5\u6216\u9009\u62E9\u5176\u5B83\u6587\u4EF6\u3002","preview.surface.state.loading":"\u6B63\u5728\u8BFB\u53D6\u2026","preview.surface.state.decoding":"\u6B63\u5728\u89E3\u7801\u2026","preview.surface.state.failed":"\u65E0\u6CD5\u9884\u89C8\u8BE5\u6587\u4EF6","preview.surface.state.retry":"\u91CD\u8BD5","preview.surface.state.unsupported":"\u8BE5\u683C\u5F0F\u6682\u4E0D\u652F\u6301","preview.surface.raster.title":"\u56FE\u7247","preview.surface.raster.noPages":"\u8FD9\u4E2A\u6587\u4EF6\u91CC\u6CA1\u6709\u9875\u9762","preview.surface.raster.pageMissing":"\u8FD9\u4E00\u9875\u5728\u6587\u4EF6\u91CC\u627E\u4E0D\u5230","preview.surface.raster.emptyPage":"\u8FD9\u4E00\u9875\u6CA1\u6709\u50CF\u7D20","preview.surface.raster.page":"\u7B2C {current} / {total} \u9875","preview.surface.raster.previous":"\u4E0A\u4E00\u9875","preview.surface.raster.next":"\u4E0B\u4E00\u9875","preview.surface.scene3d.reset":"\u91CD\u7F6E\u89C6\u89D2","preview.surface.scene3d.wireframe":"\u7EBF\u6846","preview.surface.scene3d.facts":"\u7F51\u683C\u6570 {meshes} \xB7 \u4E09\u89D2\u9762 {triangles}","preview.surface.scene3d.label":"3D \u6A21\u578B\uFF0C{facts}\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C+ / - \u7F29\u653E","preview.surface.cad.fit":"\u9002\u5E94\u7A97\u53E3","preview.surface.cad.layers":"\u56FE\u5C42 {count}","preview.surface.image.title":"\u56FE\u7247","preview.surface.pdf.title":"PDF \u6587\u6863","preview.surface.pdf.page":"\u7B2C {current} / {total} \u9875","preview.surface.pdf.previous":"\u4E0A\u4E00\u9875","preview.surface.pdf.next":"\u4E0B\u4E00\u9875","preview.surface.pdf.error.password":"\u8FD9\u4E2A PDF \u9700\u8981\u5BC6\u7801\u624D\u80FD\u6253\u5F00","preview.surface.pdf.error.invalid":"\u8FD9\u4E2A PDF \u5DF2\u635F\u574F\u6216\u4E0D\u662F\u6709\u6548\u7684 PDF","preview.surface.pdf.error.missing":"\u627E\u4E0D\u5230\u8FD9\u4E2A PDF \u7684\u5185\u5BB9","preview.surface.pdf.error.unknown":"\u65E0\u6CD5\u6253\u5F00\u8FD9\u4E2A PDF","preview.surface.pdf.error.render":"\u8FD9\u4E00\u9875\u65E0\u6CD5\u7ED8\u5236","menu.reveal.finder":"\u5728 Finder \u4E2D\u663E\u793A","menu.reveal.explorer":"\u5728\u8D44\u6E90\u7BA1\u7406\u5668\u4E2D\u663E\u793A","menu.reveal.directory":"\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u663E\u793A","menu.reveal.reason":"\u5F53\u524D\u90E8\u7F72\u6CA1\u6709\u53EF\u7528\u7684\u6587\u4EF6\u7BA1\u7406\u5668","menu.manager.finder":"Finder","menu.manager.explorer":"\u8D44\u6E90\u7BA1\u7406\u5668","menu.manager.directory":"\u6587\u4EF6\u7BA1\u7406\u5668","menu.copy":"\u590D\u5236\u8DEF\u5F84","menu.copy.absolute":"\u7EDD\u5BF9\u8DEF\u5F84","menu.copy.absolute.reason":"\u8FD8\u6CA1\u6709\u62FF\u5230\u8FD9\u4E2A\u8DEF\u5F84\u7684\u7EDD\u5BF9\u5730\u5740","menu.copy.relative":"\u76F8\u5BF9\u8DEF\u5F84\uFF08\u5DE5\u4F5C\u533A\uFF09","menu.copy.remote":"\u590D\u5236\u8FDC\u7AEF\u5730\u5740","menu.copy.remote.reason":"\u5F53\u524D\u4ED3\u5E93\u6CA1\u6709\u53EF\u7528\u7684\u8FDC\u7AEF","menu.addBookmark":"\u6DFB\u52A0\u4E66\u7B7E","menu.addBookmark.reason":"\u8FD9\u4E00\u884C\u6CA1\u6709\u53EF\u6536\u85CF\u7684\u8DEF\u5F84","menu.reference":"\u5F15\u7528\u5230\u8F93\u5165\u6846","menu.reference.reason.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","menu.reference.reason.noReference":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","menu.reference.reason.noReferenceSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","menu.reference.reason.absolute":"\u5DE5\u4F5C\u533A\u5916\u7684\u7EDD\u5BF9\u8DEF\u5F84\u4E0D\u80FD\u5F15\u7528","menu.reference.reason.revision":"\u63D0\u4EA4\u7248\u672C\u7684\u6587\u4EF6\u4E0D\u5728\u5DE5\u4F5C\u533A\u91CC\uFF0C\u4E0D\u80FD\u5F15\u7528","notice.referenced":"\u5DF2\u5F15\u7528 {name}","notice.referenceFailed":"\u65E0\u6CD5\u63D2\u5165\u5F15\u7528\uFF0C\u8F93\u5165\u6846\u4E0D\u63A5\u53D7\u5199\u5165","menu.blank":"\u8FD9\u91CC\u6CA1\u6709\u53EF\u64CD\u4F5C\u7684\u6587\u4EF6","menu.blank.reason":"\u5728\u6587\u4EF6\u6216\u76EE\u5F55\u4E0A\u53F3\u952E","menu.tab.close":"\u5173\u95ED","menu.tab.closeOthers":"\u5173\u95ED\u5176\u4ED6\u6807\u7B7E\u9875","menu.tab.closeOthers.reason":"\u53EA\u6709\u8FD9\u4E00\u4E2A\u6807\u7B7E\u9875","menu.tab.closeRight":"\u5173\u95ED\u53F3\u4FA7\u6807\u7B7E\u9875","notice.copiedAbsolute":"\u5DF2\u590D\u5236\u7EDD\u5BF9\u8DEF\u5F84","notice.copiedRelative":"\u5DF2\u590D\u5236\u76F8\u5BF9\u8DEF\u5F84","notice.copiedRemote":"\u5DF2\u590D\u5236 {remote} \u7684\u8FDC\u7AEF\u5730\u5740","notice.copyFailed":"\u590D\u5236\u5931\u8D25\uFF0C\u526A\u8D34\u677F\u4E0D\u53EF\u7528","notice.revealed":"\u5DF2\u5728 {manager} \u4E2D\u663E\u793A","notice.revealFailed":"\u65E0\u6CD5\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u663E\u793A\uFF1A{reason}","notice.reveal.no-workspace":"\u5F53\u524D\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A\u76EE\u5F55","notice.reveal.outside-workspace":"\u8FD9\u4E2A\u8DEF\u5F84\u4E0D\u5728\u5DE5\u4F5C\u533A\u5185","notice.reveal.not-found":"\u8FD9\u4E2A\u8DEF\u5F84\u5DF2\u7ECF\u4E0D\u5B58\u5728","notice.reveal.unsupported":"\u5F53\u524D\u90E8\u7F72\u6CA1\u6709\u53EF\u7528\u7684\u6587\u4EF6\u7BA1\u7406\u5668","notice.reveal.permission":"\u6CA1\u6709\u6743\u9650\u8BBF\u95EE\u8FD9\u4E2A\u8DEF\u5F84","notice.reveal.io-error":"\u8C03\u7528\u6587\u4EF6\u7BA1\u7406\u5668\u5931\u8D25","menu.create.file":"\u65B0\u5EFA\u6587\u4EF6","menu.create.folder":"\u65B0\u5EFA\u6587\u4EF6\u5939","menu.create.reason":"\u5F53\u524D\u90E8\u7F72\u65E0\u6CD5\u5199\u5165\u5DE5\u4F5C\u533A","prompt.title.file":"\u65B0\u5EFA\u6587\u4EF6","prompt.title.folder":"\u65B0\u5EFA\u6587\u4EF6\u5939","prompt.input":"\u540D\u79F0","prompt.root":"\u5DE5\u4F5C\u533A\u6839\u76EE\u5F55","prompt.submit":"\u521B\u5EFA","prompt.cancel":"\u53D6\u6D88","prompt.error.empty":"\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A","prompt.error.dot":"\u540D\u79F0\u4E0D\u80FD\u662F . \u6216 ..","prompt.error.separator":"\u540D\u79F0\u4E0D\u80FD\u5305\u542B / \u6216 \\","prompt.error.too-long":"\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 200 \u4E2A\u5B57\u7B26","prompt.error.exists":"\u540C\u540D\u6587\u4EF6\u6216\u6587\u4EF6\u5939\u5DF2\u5B58\u5728","prompt.error.invalid-name":"\u8FD9\u4E2A\u540D\u79F0\u4E0D\u53EF\u7528","prompt.error.not-directory":"\u76EE\u6807\u4F4D\u7F6E\u4E0D\u662F\u6587\u4EF6\u5939","prompt.error.not-found":"\u76EE\u6807\u6587\u4EF6\u5939\u5DF2\u4E0D\u5B58\u5728","prompt.error.permission":"\u6CA1\u6709\u5199\u5165\u6743\u9650","prompt.error.outside-workspace":"\u76EE\u6807\u4F4D\u7F6E\u4E0D\u5728\u5DE5\u4F5C\u533A\u5185","prompt.error.no-workspace":"\u5F53\u524D\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A\u76EE\u5F55","prompt.error.unsupported":"\u5F53\u524D\u90E8\u7F72\u65E0\u6CD5\u521B\u5EFA\u6761\u76EE","prompt.error.io-error":"\u521B\u5EFA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","notice.createdFile":"\u5DF2\u65B0\u5EFA\u6587\u4EF6","notice.createdFolder":"\u5DF2\u65B0\u5EFA\u6587\u4EF6\u5939"},po={"tab.label":"Files","view.title":"Files","view.scope":"Workspace","bookmarks.label":"Bookmarks","bookmarks.empty":"No bookmarks yet","bookmarks.newGroup":"New group\u2026","bookmarks.newGroup.reason":"This build cannot create bookmark groups yet","bookmarks.group":"Bookmark group","bookmarks.file":"File bookmark","bookmarks.folder":"Folder bookmark","bookmarks.picker.add":"Add bookmark","bookmarks.picker.move":"Move to group","bookmarks.picker.addHere":"Add here","bookmarks.picker.moveHere":"Move here","bookmarks.picker.root":"Root","bookmarks.picker.empty":"No groups at this level","bookmarks.rename":"Rename","bookmarks.remove":"Remove","bookmarks.moveUp":"Move up","bookmarks.moveDown":"Move down","bookmarks.moveToGroup":"Move to group\u2026","bookmarks.manage":"Bookmark actions","bookmarks.added":"Bookmark added","bookmarks.moved":"Bookmark moved","bookmarks.removed":"Bookmark removed","bookmarks.renamed":"Bookmark renamed","bookmarks.groupCreated":"Bookmark group created","bookmarks.saveFailed":"Could not save bookmarks","view.tree":"Workspace file tree","head.refresh":"Refresh","head.refresh.disabled":"Reading, refresh unavailable","head.collapseAll":"Collapse all","head.entries":"items","head.showIgnored":"Show Git-ignored entries","head.hideIgnored":"Hide Git-ignored entries","state.noSession.title":"Select a conversation first","state.noSession.description":"The file tree opens here once a conversation is selected.","state.noService.title":"File service unavailable","state.noService.description":"This deployment has not mounted the workspaceFiles service, so the tree cannot read the workspace.","state.loading":"Reading the workspace\u2026","state.failed.title":"Cannot read the workspace","state.failed.description":"Check the workspace permissions and retry.","state.emptyWorkspace.title":"This workspace is empty","state.emptyWorkspace.description":"There are no files to show yet.","state.emptyDirectory":"Empty directory","state.hiddenDirectory":"Hidden {count} ignored items","state.loadingDirectory":"Reading\u2026","state.failedDirectory":"Failed to load","state.truncated":"Truncated","action.retry":"Retry","foot.order":"Folders first","foot.truncated":"Listing truncated","foot.branch":"Current branch","panel.tabs":"Open files","panel.close":"Close {name}","panel.empty.title":"Open a file to start","panel.empty.description":"Pick a file in the tree; each one opens as a tab here.","panel.empty.keys":"switch panels, close the current panel","key.nextPanel":"Next panel","key.previousPanel":"Previous panel","key.closePanel":"Close panel","pane.resize":"Drag or use arrow keys to resize the file tree column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","row.open":"Expand directory","row.close":"Collapse directory","row.file":"File","row.directory":"Directory","row.binary":"bin","tag.submodule":"git submodule (from .gitmodules)","tag.package":"workspace package (from workspace manifests)","status.modified":"Modified","status.added":"Added","status.deleted":"Deleted","status.renamed":"Renamed","status.untracked":"Untracked","status.conflicted":"Conflicted","status.directoryChanges":"{count} changes","status.summary":"{count} changes","status.clean":"No changes","status.unavailable":"No status","status.ignored":"Git-ignored","search.placeholder":"Search workspace files","search.title":"Search","search.scope":"Where the results come from","search.scope.index":"Index","search.scope.loaded":"Listed","search.count":"{count} results","search.none":"No match","search.close":"Exit search","search.open":"Search files","search.results":"Search results","preview.empty.title":"Select a file","preview.empty.description":"Pick a file in the tree and its pages will preview here.","preview.loading":"Reading the file\u2026","preview.range":"Current page range","preview.lines":"lines","preview.prev":"Previous","preview.next":"Next","preview.find":"Find","preview.find.placeholder":"Find in the preview text","preview.find.hint.page":"This page","preview.find.hint.document":"Whole file","preview.find.none.page":"No match on this page","preview.find.none.document":"No match in the whole file","preview.find.count.page":"{index}/{count} on this page","preview.find.count.document":"{index}/{count} in the whole file","preview.find.scope.page":"The search covers the text this preview renders","preview.find.scope.document":"The search covers the editor's whole document","preview.find.prev":"Previous match","preview.find.next":"Next match","preview.find.close":"Close find","preview.copyPath":"Copy path","preview.copied":"Copied","preview.reading":"Reading","preview.source":"Source","preview.retry":"Retry","preview.mermaid.error":"Diagram could not be rendered; showing the source","preview.mermaid.source":"View source","preview.deleted.title":"File was deleted","preview.deleted.description":"It may have been moved or removed. Retry or pick another file.","preview.denied.title":"No read permission","preview.denied.description":"This session cannot read that file. Check the workspace permissions.","preview.symlink.title":"Symlink cannot be read","preview.symlink.description":"This path is a symlink; the preview only reads regular files.","preview.binary.title":"Not a text file","preview.binary.description":"This file is not UTF-8 text and cannot be shown in the preview.","preview.tooLarge.title":"This page exceeds the size cap","preview.tooLarge.description":"One page of this file is over the server's byte cap, so it cannot be previewed yet.","preview.commitBinary.title":"Binary commit versions are not previewable yet","preview.commitBinary.description":"This panel can show the text files of a commit version for now.","preview.submodule.title":"Submodule cannot be previewed","preview.submodule.description":"This path names a submodule and holds no previewable file content.","preview.deletedCommit":"This commit deleted the file; showing the first parent","preview.unavailable.title":"Preview unavailable","preview.unavailable.description":"This deployment's workspaceFiles service exposes no read method.","preview.commitUnavailable.description":"This deployment's Git service exposes no way to read a commit version.","preview.unknown.title":"Cannot preview this file","preview.unknown.description":"Reading the file failed. Retry or pick another file.","preview.surface.state.loading":"Reading\u2026","preview.surface.state.decoding":"Decoding\u2026","preview.surface.state.failed":"This file cannot be previewed","preview.surface.state.retry":"Retry","preview.surface.state.unsupported":"This format is not supported yet","preview.surface.raster.title":"Image","preview.surface.raster.noPages":"This file has no pages","preview.surface.raster.pageMissing":"That page is not in this file","preview.surface.raster.emptyPage":"That page has no pixels","preview.surface.raster.page":"Page {current} of {total}","preview.surface.raster.previous":"Previous page","preview.surface.raster.next":"Next page","preview.surface.scene3d.reset":"Reset view","preview.surface.scene3d.wireframe":"Wireframe","preview.surface.scene3d.facts":"{meshes} meshes \xB7 {triangles} triangles","preview.surface.scene3d.label":"3D model, {facts}. Arrow keys rotate, + / - zoom","preview.surface.cad.fit":"Fit view","preview.surface.cad.layers":"{count} layers","preview.surface.image.title":"Image","preview.surface.pdf.title":"PDF document","preview.surface.pdf.page":"Page {current} of {total}","preview.surface.pdf.previous":"Previous page","preview.surface.pdf.next":"Next page","preview.surface.pdf.error.password":"This PDF is password protected","preview.surface.pdf.error.invalid":"This file is damaged or is not a valid PDF","preview.surface.pdf.error.missing":"The content of this PDF could not be found","preview.surface.pdf.error.unknown":"This PDF could not be opened","preview.surface.pdf.error.render":"This page could not be drawn","menu.reveal.finder":"Reveal in Finder","menu.reveal.explorer":"Reveal in Explorer","menu.reveal.directory":"Reveal in file manager","menu.reveal.reason":"This deployment has no file manager available","menu.manager.finder":"Finder","menu.manager.explorer":"Explorer","menu.manager.directory":"the file manager","menu.copy":"Copy path","menu.copy.absolute":"Absolute path","menu.copy.absolute.reason":"The absolute path for this entry is not known yet","menu.copy.relative":"Relative path (workspace)","menu.copy.remote":"Copy remote address","menu.copy.remote.reason":"This repository has no usable remote","menu.addBookmark":"Add bookmark","menu.addBookmark.reason":"This row has no path to bookmark","menu.reference":"Reference in composer","menu.reference.reason.noSession":"No session to insert into","menu.reference.reason.noReference":"This host has no composer to insert into","menu.reference.reason.noReferenceSource":"The reference source is not registered, so the chip could not be sent","menu.reference.reason.absolute":"An absolute path outside the workspace cannot be referenced","menu.reference.reason.revision":"A commit-version file is not in the working tree, so it cannot be referenced","notice.referenced":"Referenced {name}","notice.referenceFailed":"Could not insert the reference: the composer refused the write","menu.blank":"Nothing to act on here","menu.blank.reason":"Right-click a file or a directory","menu.tab.close":"Close","menu.tab.closeOthers":"Close other tabs","menu.tab.closeOthers.reason":"This is the only tab","menu.tab.closeRight":"Close tabs to the right","notice.copiedAbsolute":"Copied the absolute path","notice.copiedRelative":"Copied the relative path","notice.copiedRemote":"Copied the {remote} remote address","notice.copyFailed":"Copy failed: the clipboard is unavailable","notice.revealed":"Revealed in {manager}","notice.revealFailed":"Could not reveal in the file manager: {reason}","notice.reveal.no-workspace":"This session has no workspace directory","notice.reveal.outside-workspace":"That path is outside the workspace","notice.reveal.not-found":"That path no longer exists","notice.reveal.unsupported":"This deployment has no file manager available","notice.reveal.permission":"No permission to reach that path","notice.reveal.io-error":"The file manager call failed","menu.create.file":"New file","menu.create.folder":"New folder","menu.create.reason":"This deployment cannot write to the workspace","prompt.title.file":"New file","prompt.title.folder":"New folder","prompt.input":"Name","prompt.root":"Workspace root","prompt.submit":"Create","prompt.cancel":"Cancel","prompt.error.empty":"The name cannot be empty","prompt.error.dot":"The name cannot be . or ..","prompt.error.separator":"The name cannot contain / or \\","prompt.error.too-long":"The name cannot be longer than 200 characters","prompt.error.exists":"A file or folder with that name already exists","prompt.error.invalid-name":"That name cannot be used","prompt.error.not-directory":"The target is not a folder","prompt.error.not-found":"The target folder no longer exists","prompt.error.permission":"No permission to write there","prompt.error.outside-workspace":"The target is outside the workspace","prompt.error.no-workspace":"This session has no workspace directory","prompt.error.unsupported":"This deployment cannot create entries","prompt.error.io-error":"Creating it failed; try again","notice.createdFile":"Created the file","notice.createdFolder":"Created the folder"};function mo(e){return(typeof e=="string"&&e.toLowerCase().startsWith("zh")?fo:po)["tab.label"]??"Files"}var la=require("react"),ca=14,cc="--dsh-content-font-size",aa=ca;function uc(e,n){return Math.max(e,Math.round(e*n/ca))}function fc(e,n){if(e===void 0)return n;let t=Number.parseFloat(e);return Number.isFinite(t)&&t>0?t:n}function ua(){return typeof document>"u"||document.body===null?aa:fc(document.body.style.getPropertyValue(cc),aa)}var go=ua(),yo=new Set;function sa(){return go}function pc(e){return yo.add(e),()=>{yo.delete(e)}}function mc(e){if(e!==go){go=e;for(let n of[...yo])n()}}function da(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function gc(e){if(e===null||typeof e!="object")return;let n=e.fontSizes;if(n===null||typeof n!="object")return;let t=n.text;return typeof t=="number"&&Number.isFinite(t)&&t>0?t:void 0}function yc(e){try{let n=e.get?.("theme");if(da(n))return n}catch{}try{let n=e.theme;if(da(n))return n}catch{}}function fa(e){let n=e.inject;if(typeof n!="function")return()=>{};let t,r;try{let o=n.call(e,["theme"],i=>{let a=yc(i);if(a===void 0)return;let l=()=>{try{let c=gc(a.getTheme());mc(c??ua())}catch{}};l();let u=i.on?.("theme/change",l);if(typeof u!="function")return;let s=u;return t=s,s});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{t?.(),r?.()}}function pa(e){let n=(0,la.useSyncExternalStore)(pc,sa,sa);return uc(e,n)}var hc=Object.freeze({status:"idle",text:"",savedText:"",version:null,dirty:!1,saving:!1,conflict:!1,discarded:null,error:null});function Ie(e){return e!==null&&typeof e=="object"}function or(e,n){return{ok:!1,code:e,message:n}}function ir(e){let n=Ie(e)?e:{},t=typeof n.code=="string"&&n.code!==""?n.code:"io-error",r=typeof n.message=="string"?n.message:"";return or(t,r)}function ho(){return or("invalid-response","the document service answered an invalid response")}function rr(e){try{return e()}catch{return}}function xc(e){let n=Ie(e)?e:void 0;if(n===void 0)return ho();if(n.ok===!1)return ir(n.error);let t=n.ok===!0&&"value"in n?n.value:e,r=Ie(t)?t:void 0;if(r===void 0)return ho();if(r.ok===!1)return ir(r.error);let o=Ie(r.document)?r.document:typeof r.text=="string"?r:void 0;return o===void 0||typeof o.text!="string"?ho():{ok:!0,text:o.text,...typeof o.version=="string"?{version:o.version}:{},...typeof o.bytes=="number"?{bytes:o.bytes}:{}}}function bc(e){let n=Ie(e)?e:void 0;if(n===void 0)return ma();if(n.ok===!1)return ir(n.error);let t=n.ok===!0&&"value"in n?n.value:e,r=Ie(t)?t:void 0;if(r===void 0)return ma();if(r.ok===!1)return ir(r.error);let o=Ie(r.document)?r.document:r;return{ok:!0,...typeof o.version=="string"?{version:o.version}:{},...typeof o.bytes=="number"?{bytes:o.bytes}:{}}}function ma(){return{ok:!1,code:"invalid-response",message:"the document service answered an invalid save response"}}function xo(e){return Ie(e)&&typeof e.open=="function"}function kc(e){let n=rr(()=>typeof e.get=="function"?e.get("connection"):void 0),t=Ie(n)?n.rpc:void 0;if(!(!Ie(t)||typeof t.call!="function"))return(r,o,i)=>t.call.call(t,"/api",`${Ii}/${r}`,o,i)}function vc(e){let n=t=>(r,o)=>e(t,{args:{request:r}},o);return{open:n("open"),save:n("save"),locate:n("locate")}}function wc(e){let n=Ie(e)?e:void 0;if(n===void 0||n.ok===!1)return;let t=n.ok===!0&&"value"in n?n.value:e,r=Ie(t)?t:void 0;if(r===void 0||r.ok===!1)return;let o=Ie(r.located)?r.located:void 0;if(!(o===void 0||o.symlink===!1))return typeof o.absolutePath=="string"&&o.absolutePath!==""?{absolutePath:o.absolutePath}:void 0}function ga(e,n){let t=ko(e);return async(r,o)=>{let i=t(),a=i?.locate;if(typeof a=="function")try{return wc(await a.call(i,{sessionId:n,path:r},o))}catch{return}}}function ko(e){return()=>{let n=rr(()=>e.fsExplorerDocuments);if(xo(n))return n;let t=rr(()=>Ie(e.remote)?e.remote.fsExplorerDocuments:void 0);if(xo(t))return t;let r=rr(()=>typeof e.get=="function"?e.get("remote.fsExplorerDocuments"):void 0);if(xo(r))return r;let o=kc(e);if(o!==void 0)return vc(o)}}function ya(e){let n=ko(e);return async(t,r,o)=>{let i=n();if(i===void 0)return or("unavailable","the document service is unavailable");try{return xc(await i.open({sessionId:t,path:r},o))}catch(a){return or("io-error",a instanceof Error?a.message:String(a))}}}function ha(e){let n=ko(e);return async(t,r)=>{let o=n(),i=o?.save;if(o===void 0||typeof i!="function")return{ok:!1,code:"unavailable",message:"the document service cannot save"};try{return bc(await i.call(o,t,r))}catch(a){return{ok:!1,code:"io-error",message:a instanceof Error?a.message:String(a)}}}}function xa(e){let n=new Map,t=new Set,r=0,o=(l,u)=>`${l}\0${u}`,i=()=>{r+=1;for(let l of[...t])l()},a=(l,u)=>n.get(o(l,u))?.session;return{acquire(l,u){let s=o(l,u),c=n.get(s);return c===void 0&&(c={session:new bo(l,u,e.open,e.save,()=>{n.delete(s),i()},i)},n.set(s,c),i()),c.session.retain(),c.session},peek(l,u){return a(l,u)?.getSnapshot()},find:a,forget(l,u){n.get(o(l,u))?.session.abandon()},subscribe(l){return t.add(l),()=>{t.delete(l)}},revision:()=>r}}var bo=class{constructor(n,t,r,o,i,a){this.sessionId=n;this.path=t;this.open=r;this.saveTransport=o;this.onRelease=i;this.onChange=a}sessionId;path;open;saveTransport;onRelease;onChange;snapshot=hc;listeners=new Set;references=0;closed=!1;generation=0;retain(){this.closed||(this.references+=1)}getSnapshot(){return this.snapshot}subscribe(n){return this.listeners.add(n),()=>{this.listeners.delete(n)}}setDraft(n){this.closed||n===this.snapshot.text||this.publish({...this.snapshot,text:n,dirty:n!==this.snapshot.savedText})}copyDraft(){return this.snapshot.text}async save(){if(this.closed)return{ok:!1,code:"closed"};let n=this.snapshot;if(n.status!=="ready")return{ok:!1,code:"not-ready"};if(!n.dirty)return{ok:!0,version:n.version};if(n.saving)return{ok:!1,code:"busy"};let t=this.saveTransport;if(t===void 0)return this.publish({...n,error:{code:"unavailable",message:""}}),{ok:!1,code:"unavailable"};let r=n.text,o=n.version;this.publish({...n,saving:!0,error:null});try{let i=await t({sessionId:this.sessionId,path:this.path,text:r,expectedVersion:o});if(this.closed)return{ok:!1,code:"closed"};if(!i.ok)return this.publish({...this.snapshot,saving:!1,conflict:i.code==="stale-version"?!0:this.snapshot.conflict,error:{code:i.code,message:i.message}}),{ok:!1,code:i.code};let a=i.version??o;return this.publish({...this.snapshot,saving:!1,savedText:r,version:a,dirty:this.snapshot.text!==r,conflict:!1,error:null}),{ok:!0,version:a}}catch(i){if(this.closed)return{ok:!1,code:"closed"};let a=i instanceof Error?i.message:String(i);return this.publish({...this.snapshot,saving:!1,error:{code:"io-error",message:a}}),{ok:!1,code:"io-error"}}}async reload(n){if(this.closed||this.snapshot.dirty&&n?.force!==!0)return;let t=++this.generation,r=this.snapshot.status==="ready";this.publish({...this.snapshot,status:r?"ready":"loading",error:null});try{let o=await this.open(this.sessionId,this.path);if(this.closed||t!==this.generation)return;if(!o.ok){this.publish({...this.snapshot,status:r?"ready":"failed",error:{code:o.code,message:o.message}});return}let i=n?.force===!0&&this.snapshot.text!==o.text?this.snapshot.text:null;this.publish({...this.snapshot,status:"ready",text:o.text,savedText:o.text,version:o.version??null,dirty:!1,saving:!1,conflict:!1,discarded:i,error:null})}catch(o){if(this.closed||t!==this.generation)return;this.publish({...this.snapshot,status:r?"ready":"failed",error:{code:"io-error",message:o instanceof Error?o.message:String(o)}})}}dispose(){this.closed||this.references<=0||(this.references-=1,!(this.references>0||this.snapshot.dirty)&&this.close())}abandon(){this.closed||this.close()}close(){this.closed=!0,this.listeners.clear(),this.onRelease()}publish(n){this.snapshot=Object.freeze(n);for(let t of[...this.listeners])t();this.onChange()}};var ar=Object.freeze([{id:"fs.nextPanel",action:"nextPanel",code:"ArrowDown",modifiers:["primary","alt"],labelKey:"key.nextPanel",desktop:!0,web:!0},{id:"fs.previousPanel",action:"previousPanel",code:"ArrowUp",modifiers:["primary","alt"],labelKey:"key.previousPanel",desktop:!0,web:!0},{id:"fs.closePanel",action:"closePanel",code:"KeyW",modifiers:["control"],labelKey:"key.closePanel",desktop:!0,web:!1}]);function vo(){if(typeof navigator>"u")return"other";let e=typeof navigator.platform=="string"?navigator.platform:"",n=typeof navigator.userAgent=="string"?navigator.userAgent:"";return/mac|iphone|ipad|ipod/iu.test(e)||/mac os x|iphone|ipad/iu.test(n)?"mac":"other"}function ba(e,n,t=vo()){if(e.isComposing===!0||e.code!==n.code)return!1;let r=n.modifiers,o=r.includes("meta")||r.includes("primary")&&t==="mac",i=r.includes("control")||r.includes("primary")&&t!=="mac",a=r.includes("alt"),l=r.includes("shift");return e.metaKey===!0===o&&e.ctrlKey===!0===i&&e.altKey===!0===a&&e.shiftKey===!0===l}function ka(e){if(e===null||typeof e!="object")return!1;let n=e;if(n.isContentEditable===!0)return!0;if(typeof n.tagName!="string")return!1;let t=n.tagName.toLowerCase();return t==="input"||t==="textarea"||t==="select"}function Sc(e){let n=e?.querySelector("[data-composer-input]");if(n==null||typeof n!="object")return!1;let t=n.focus;return typeof t!="function"?!1:(t.call(n),!0)}function sr(e){let n=e?.querySelector('[aria-modal="true"], [role="dialog"], dialog[open], [data-dsh-modal]');return n!=null}function dr(e){let n=e.doc??(typeof document>"u"?void 0:document);return t=>{if(t.key!=="Escape"||t.defaultPrevented===!0||t.isComposing===!0||e.hasModal())return;t.preventDefault(),e.focusComposer()!==!0&&Sc(n),e.onClose?.()}}function va(e){return e.viewSessionId===void 0||e.viewSessionId!==e.currentSessionId||e.activePanel===null?"pass":e.confirming?"hold":"close"}function wa(e){let n=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return n<0?e:e.slice(n+1)}function lr(e){return e===null||typeof e!="object"?!1:typeof e.list=="function"}function cr(e){try{return e()}catch{return}}function Sa(e){return()=>{let n=cr(()=>e.fileReferences);if(lr(n))return n;let t=cr(()=>typeof e.get=="function"?e.get("fileReferences"):void 0);if(lr(t))return t;let r=cr(()=>e.remote?.fileReferences);if(lr(r))return r;let o=cr(()=>typeof e.get=="function"?e.get("remote.fileReferences"):void 0);return lr(o)?o:void 0}}function Ra(e){if(e===null||typeof e!="object")return[];let n=e;if(n.ok===!1)return[];let t=n.ok===!0?n.value:e;if(!Array.isArray(t))return[];let r=[];for(let o of t){if(o===null||typeof o!="object")continue;let i=o;typeof i.path!="string"||i.path===""||i.kind!=="file"&&i.kind!=="directory"||r.push({path:i.path,kind:i.kind})}return r}function Pa(e){let n=e.trim();return n===""?void 0:n}function wo(e,n){let t=[],r=new Set;for(let o of e){let i=o.path.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(i===""||r.has(i))continue;r.add(i);let a=o.kind,l=a==="file"?Xt(i,n):void 0,u=Rc(i);t.push({type:"entry",path:i,name:wa(i),kind:a,depth:0,expanded:!1,...l===void 0?{}:{status:l},...u===""?{}:{directory:u}})}return t}function Rc(e){let n=e.replace(/\\/gu,"/"),t=n.lastIndexOf("/");return t<=0?"":n.slice(0,t)}function qn(e){let n=[];for(let[t,r]of e)for(let o of r.nodes)n.push({path:_e(t,o.name),kind:o.kind});return n}function Ta(e,n){let t=n.toLowerCase();return e.filter(r=>wa(r.path).toLowerCase().includes(t))}function Ca(e){return ht(e)}var Un=require("react");function fr(e){let n=an(e);return n===""?e:n}function ur(e,n){if(typeof e!="string")return;let t=e.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,""),r=n?t:t.replace(/^\/+/u,"");return r===""?void 0:r}var Pc=Object.freeze({panels:Object.freeze([]),active:null});function Ea(e,n){return n===void 0?e:`git\0${n}\0${e}`}var Tc=/^git:([0-9a-f]{4,64}):(.+)$/iu;function Ma(e,n,t){let r=e.findIndex(i=>i.key===n);return r<0?[]:(t==="others"?e.filter((i,a)=>a!==r):e.slice(r+1)).map(i=>i.key)}function So(){let e=[],n=null,t=Pc,r=new Set,o=()=>{t=Object.freeze({panels:Object.freeze(e.slice()),active:n});for(let s of[...r])s()},i=s=>e.findIndex(c=>c.key===s),a=s=>e.findIndex(c=>c.revision===void 0&&c.key===s),l=s=>{if(typeof s!="string")return;if(i(s)>=0)return s;let c=Tc.exec(s);if(c!==null){let h=(c[1]??"").toLowerCase(),w=ur(c[2]??"",!1);if(w===void 0)return;let P=Ea(w,h);return i(P)>=0?P:void 0}let p=ur(s,!0);if(p===void 0)return;if(a(p)>=0)return p;let g=ur(s,!1);if(!(g===void 0||g===p))return a(g)>=0?g:void 0},u=s=>{if(e.length===0)return;let c=n===null?-1:i(n),p=e[(c+s+e.length)%e.length];p===void 0||p.key===n||(n=p.key,o())};return{open(s,c=1,p=!1,g){let h=ur(s,p);if(h===void 0)return;let w=typeof g=="string"&&g.trim()!==""?g.trim().toLowerCase():void 0,P=Ea(h,w),N=Number.isFinite(c)&&c>0?Math.trunc(c):1,f=i(P);if(f>=0){let B=e[f],x=B!==void 0&&(B.line!==N||B.absolute!==p);if(x&&(e=e.map((T,C)=>C===f?{...T,line:N,absolute:p}:T)),n===P){x&&o();return}n=P,o();return}let z=n===null?e.length:i(n)+1,F={key:P,path:h,line:N,absolute:p,...w===void 0?{}:{revision:w}};e=[...e.slice(0,z),F,...e.slice(z)],n=P,o()},close(s){let c=s===void 0?n:l(s)??null;if(c===null)return;let p=i(c);p<0||(e=e.filter(g=>g.key!==c),n===c&&(n=(e[p]??e[p-1])?.key??null),o())},activate(s){let c=l(s);c===void 0||i(c)<0||n===c||(n=c,o())},next(){u(1)},previous(){u(-1)},reset(){e.length===0&&n===null||(e=[],n=null,o())},isOpen(s){let c=l(s);return c!==void 0&&i(c)>=0},activeEntry(){return e.find(s=>s.key===n)},snapshot:()=>t,subscribe(s){return r.add(s),()=>{r.delete(s)}}}}function Fa(){let e=new Map;return{forSession(n){let t=n??"",r=e.get(t);if(r!==void 0)return r;let o=So();return e.set(t,o),o}}}function pr(e,n){let t=Qt(e);return t===void 0?!1:t.reveal===!0?n.reveal===void 0?!1:(n.reveal(t.path),!0):t.enter===!0?n.enter===void 0?!1:(n.enter(t.path,t.absolute),!0):(n.open(t.path,t.line,t.absolute,t.revision),!0)}var J=require("react/jsx-runtime"),Ro={zh:{"panel.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","panel.confirm.title":"\u300C{name}\u300D\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","panel.confirm.save":"\u4FDD\u5B58\u5E76\u5173\u95ED","panel.confirm.saving":"\u6B63\u5728\u4FDD\u5B58\u2026","panel.confirm.discard":"\u653E\u5F03","panel.confirm.cancel":"\u53D6\u6D88","panel.confirm.failed":"\u4FDD\u5B58\u5931\u8D25\uFF0C\u9762\u677F\u4FDD\u6301\u6253\u5F00"},en:{"panel.dirty":"Unsaved changes","panel.confirm.title":'"{name}" has unsaved changes',"panel.confirm.save":"Save and close","panel.confirm.saving":"Saving\u2026","panel.confirm.discard":"Discard","panel.confirm.cancel":"Cancel","panel.confirm.failed":"Save failed; the panel stays open"}},Cc=()=>()=>{},Ec=()=>"";function Mc(e,n,t){return e===void 0||n===void 0?[]:t.filter(r=>e.peek(n,r.path)?.dirty===!0).map(r=>r.path)}function La({panels:e,active:n,t,onActivate:r,onClose:o,onStep:i,onTabMenu:a,documents:l,sessionId:u}){let s=(0,Un.useRef)(null);(0,Un.useEffect)(()=>{s.current?.scrollIntoView?.({block:"nearest",inline:"nearest"})},[n]);let c=(0,Un.useSyncExternalStore)(l?.subscribe??Cc,()=>Mc(l,u,e).join("\0"),Ec),p=new Set(c===""?[]:c.split("\0"));if(e.length===0)return null;let g=h=>{if(h.key==="ArrowRight"||h.key==="ArrowLeft"){h.preventDefault(),h.stopPropagation(),i(h.key==="ArrowRight"?1:-1);return}(h.key==="Delete"||h.key==="Backspace")&&n!==null&&(h.preventDefault(),h.stopPropagation(),o(n))};return(0,J.jsx)("div",{className:"fx-tabs",role:"tablist","aria-label":t("panel.tabs"),onKeyDown:g,"data-testid":"fs-tabs",children:e.map((h,w)=>{let P=h.key===n,N=fr(h.path),f=t("panel.close").replace("{name}",N);return(0,J.jsxs)("div",{className:"fx-tab","data-active":P?"true":"false","data-dirty":p.has(h.path)?"true":"false",role:"presentation",onContextMenu:a===void 0?void 0:z=>{z.preventDefault(),z.stopPropagation(),a(h.key,{x:z.clientX,y:z.clientY},z.currentTarget)},children:[(0,J.jsxs)("button",{type:"button",className:"fx-tab-main",role:"tab",id:`fx-tab-${w}`,"aria-controls":`fx-panel-${w}`,"aria-selected":P,tabIndex:P?0:-1,title:h.path,"data-testid":"fs-tab","data-path":h.path,"data-key":h.key,ref:P?s:void 0,onClick:()=>r(h.key),children:[(0,J.jsx)("span",{className:"fx-badge fx-tab-badge","data-icon":hn(h.path),"aria-hidden":"true",children:xn(h.path)}),(0,J.jsx)("span",{className:"fx-tab-name",children:N}),h.revision===void 0?null:(0,J.jsx)("span",{className:"fx-tab-rev","data-testid":"fs-tab-revision",title:h.revision,children:h.revision.slice(0,7)}),p.has(h.path)?(0,J.jsx)("span",{className:"fx-tab-dirty","data-testid":"fs-tab-dirty","data-dirty":"true",role:"img","aria-label":t("panel.dirty"),title:t("panel.dirty")}):null]}),(0,J.jsx)("button",{type:"button",className:"fx-tab-close",tabIndex:P?0:-1,"aria-label":f,title:f,"data-testid":"fs-tab-close",onClick:()=>o(h.key),children:"\xD7"})]},h.key)})})}function Na({name:e,t:n,saving:t,error:r,onSave:o,onDiscard:i,onCancel:a}){return(0,J.jsxs)("div",{className:"fx-close-confirm","data-testid":"fs-close-confirm",role:"group","aria-label":n("panel.confirm.title").replace("{name}",e),children:[(0,J.jsx)("span",{className:"fx-close-confirm-text",children:n("panel.confirm.title").replace("{name}",e)}),r===null?null:(0,J.jsx)("span",{className:"fx-close-confirm-error","data-testid":"fs-close-error",children:r}),(0,J.jsx)("span",{className:"fx-spacer"}),(0,J.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-close-save",disabled:t,onClick:o,children:n(t?"panel.confirm.saving":"panel.confirm.save")}),(0,J.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-close-discard",disabled:t,onClick:i,children:n("panel.confirm.discard")}),(0,J.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-close-cancel",disabled:t,onClick:a,children:n("panel.confirm.cancel")})]})}function Fc(){return(0,J.jsxs)("svg",{width:"34",height:"34",viewBox:"0 0 32 32",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,J.jsx)("path",{d:"M7.5 4.5h11l6 6v17h-17z"}),(0,J.jsx)("path",{d:"M18.5 4.5v6h6"}),(0,J.jsx)("path",{d:"M11 16h10M11 20h10M11 24h6"})]})}function Lc(){return typeof document<"u"&&document.documentElement.dataset.platform!==void 0&&vo()==="mac"?"\u2318W":"Ctrl+W"}function Ia({t:e}){return(0,J.jsxs)("div",{className:"fx-editor-empty","data-testid":"fs-panel-empty",children:[(0,J.jsx)("span",{className:"fx-editor-glyph","aria-hidden":"true",children:(0,J.jsx)(Fc,{})}),(0,J.jsx)("strong",{children:e("panel.empty.title")}),(0,J.jsx)("span",{children:e("panel.empty.description")}),(0,J.jsxs)("span",{className:"fx-empty-keys",children:[(0,J.jsx)("kbd",{className:"fx-kbd",children:"\u2318\u2325\u2193"}),(0,J.jsx)("kbd",{className:"fx-kbd",children:"\u2318\u2325\u2191"}),(0,J.jsx)("kbd",{className:"fx-kbd",children:Lc()}),(0,J.jsx)("span",{children:e("panel.empty.keys")})]})]})}var Aa=require("react");function Re(e,n,...t){let r=t.filter(a=>a!=null&&a!==!1),o=(0,Aa.createElement)(e,n??void 0,...r);if(o!==null&&typeof o=="object")return o;let i={...n??{}};return r.length===1?i.children=r[0]:r.length>1&&(i.children=r),{type:e,props:i,key:null}}function Nc(e){let n=e.trim();if(!(n===""||n.startsWith("//"))&&(/^(https?:|mailto:)/iu.test(n)||n.startsWith("/")||n.startsWith("#")||n.startsWith("./")||n.startsWith("../")))return n}var Ic=/(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|\*[^*\n]+\*|_[^_\n]+_|\[[^\]\n]+\]\([^)\n]+\))/gu;function Fn(e){let n=[],t=0;for(let r of e.matchAll(Ic)){let o=r.index??0;o>t&&n.push(e.slice(t,o));let i=r[0];if(i.startsWith("`"))n.push(Re("code",null,i.slice(1,-1)));else if(i.startsWith("**")||i.startsWith("__"))n.push(Re("strong",null,...Fn(i.slice(2,-2))));else if(i.startsWith("~~"))n.push(Re("del",null,...Fn(i.slice(2,-2))));else if(i.startsWith("*")||i.startsWith("_"))n.push(Re("em",null,...Fn(i.slice(1,-1))));else{let a=/^\[([^\]]+)\]\(([^)]+)\)$/u.exec(i),l=a?.[1]??i,u=a===null?void 0:Nc(a[2]??"");n.push(u===void 0?l:Re("a",{href:u,rel:"noreferrer noopener"},l))}t=o+i.length}return t<e.length&&n.push(e.slice(t)),n}var Da=/^\s{0,3}(`{3,}|~{3,})\s*([\w#+.-]*)\s*$/u,Ba=/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/u,Oa=/^\s{0,3}(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$/u,Po=/^\s{0,3}>\s?(.*)$/u,To=/^\s{0,3}[-*+]\s+(.*)$/u,Co=/^\s{0,3}\d+[.)]\s+(.*)$/u;function Ac(e){return Da.test(e)||Ba.test(e)||Oa.test(e)||Po.test(e)||To.test(e)||Co.test(e)}function ja(e){let n=[],t=0;for(;t<e.length;){let r=e[t]??"";if(r.trim()===""){t+=1;continue}let o=Da.exec(r);if(o!==null){let s=(o[1]??"```").slice(0,1),c=o[2]??"",p=[];for(t+=1;t<e.length&&!new RegExp(`^\\s{0,3}${s}{3,}\\s*$`,"u").test(e[t]??"");)p.push(e[t]??""),t+=1;t+=1,n.push(Re("pre",null,Re("code",c===""?null:{className:`language-${c}`},p.join(`
`))));continue}let i=Ba.exec(r);if(i!==null){let s=(i[1]??"#").length;n.push(Re(`h${String(s)}`,null,...Fn(i[2]??""))),t+=1;continue}if(Oa.test(r)){n.push(Re("hr",null)),t+=1;continue}if(Po.test(r)){let s=[];for(;t<e.length;){let c=Po.exec(e[t]??"");if(c===null)break;s.push(c[1]??""),t+=1}n.push(Re("blockquote",null,...ja(s)));continue}if(To.exec(r)!==null){let s=[];for(;t<e.length;){let c=To.exec(e[t]??"");if(c===null)break;s.push(Re("li",null,...Fn(c[1]??""))),t+=1}n.push(Re("ul",null,...s));continue}if(Co.exec(r)!==null){let s=[];for(;t<e.length;){let c=Co.exec(e[t]??"");if(c===null)break;s.push(Re("li",null,...Fn(c[1]??""))),t+=1}n.push(Re("ol",null,...s));continue}let u=[r.trim()];for(t+=1;t<e.length;){let s=e[t]??"";if(s.trim()===""||Ac(s))break;u.push(s.trim()),t+=1}n.push(Re("p",null,...Fn(u.join(" "))))}return n}function mr(e){let n=e.replace(/\r\n?/gu,`
`).split(`
`);return Re("div",{className:"fx-md"},...ja(n))}var _a=[{id:"bat",extensions:[".bat",".cmd"],filenames:[],filenamePatterns:[],aliases:["Batch","bat"],firstLine:null,disposition:"backlog"},{id:"clojure",extensions:[".clj",".cljs",".cljc",".cljx",".clojure",".edn"],filenames:[],filenamePatterns:[],aliases:["Clojure","clojure"],firstLine:null,disposition:"approx"},{id:"coffeescript",extensions:[".coffee",".cson",".iced"],filenames:[],filenamePatterns:[],aliases:["CoffeeScript","coffeescript","coffee"],firstLine:null,disposition:"approx"},{id:"jsonc",extensions:[".code-workspace","language-configuration.json","icon-theme.json","color-theme.json",".jsonc",".eslintrc",".eslintrc.json",".jsfmtrc",".jshintrc",".swcrc",".hintrc",".babelrc",".toolset.jsonc"],filenames:["settings.json","launch.json","tasks.json","mcp.json","keybindings.json","extensions.json","argv.json","profiles.json","devcontainer.json",".devcontainer.json","babel.config.json","bun.lock",".babelrc.json",".ember-cli","typedoc.json","tsconfig.json","jsconfig.json"],filenamePatterns:["**/.github/hooks/*.json","tsconfig.*.json","jsconfig.*.json","tsconfig-*.json","jsconfig-*.json"],aliases:["JSON with Comments"],firstLine:null,disposition:"approx"},{id:"json",extensions:[".code-profile",".json",".bowerrc",".jscsrc",".webmanifest",".js.map",".css.map",".ts.map",".har",".jslintrc",".jsonld",".geojson",".ipynb",".vuerc",".tsbuildinfo"],filenames:["composer.lock",".watchmanconfig"],filenamePatterns:[],aliases:["JSON","json"],firstLine:null,disposition:"exact",chunk:!0},{id:"ignore",extensions:[".gitignore_global",".gitignore",".git-blame-ignore-revs",".npmignore"],filenames:[".vscodeignore"],filenamePatterns:[".copilotignore"],aliases:["Ignore","ignore"],firstLine:null,disposition:"approx"},{id:"markdown",extensions:[".copilotmd",".md",".mkd",".mkdn",".mdwn",".mdown",".markdown",".markdn",".mdtxt",".mdtext",".litcoffee",".ron",".ronn",".workbook"],filenames:[],filenamePatterns:["**/.cursor/**/*.mdc"],aliases:["Markdown","markdown"],firstLine:null,disposition:"exact",chunk:!0},{id:"c",extensions:[".c",".i"],filenames:[],filenamePatterns:[],aliases:["C","c"],firstLine:null,disposition:"exact"},{id:"cpp",extensions:[".cpp",".cppm",".cc",".ccm",".cxx",".cxxm",".c++",".c++m",".hpp",".hh",".hxx",".h++",".h",".ii",".ino",".inl",".ipp",".ixx",".mpp",".mxx",".tpp",".txx",".hpp.in",".h.in"],filenames:[],filenamePatterns:[],aliases:["C++","Cpp","cpp"],firstLine:null,disposition:"exact"},{id:"cuda-cpp",extensions:[".cu",".cuh"],filenames:[],filenamePatterns:[],aliases:["CUDA C++"],firstLine:null,disposition:"approx"},{id:"csharp",extensions:[".cs",".csx",".cake"],filenames:[],filenamePatterns:[],aliases:["C#","csharp"],firstLine:null,disposition:"approx"},{id:"css",extensions:[".css"],filenames:[],filenamePatterns:[],aliases:["CSS","css"],firstLine:null,disposition:"exact",chunk:!0},{id:"dart",extensions:[".dart"],filenames:[],filenamePatterns:[],aliases:["Dart"],firstLine:null,disposition:"approx"},{id:"diff",extensions:[".diff",".patch",".rej"],filenames:[],filenamePatterns:[],aliases:["Diff","diff"],firstLine:null,disposition:"approx"},{id:"dockerfile",extensions:[".dockerfile",".containerfile"],filenames:["Dockerfile","Containerfile"],filenamePatterns:["Dockerfile.*","Containerfile.*"],aliases:["Docker","Dockerfile","Containerfile"],firstLine:null,disposition:"approx"},{id:"dotenv",extensions:[".env"],filenames:[".env",".flaskenv","user-dirs.dirs"],filenamePatterns:[".env.*"],aliases:["Dotenv"],firstLine:null,disposition:"approx"},{id:"fsharp",extensions:[".fs",".fsi",".fsx",".fsscript"],filenames:[],filenamePatterns:[],aliases:["F#","FSharp","fsharp"],firstLine:null,disposition:"approx"},{id:"git-commit",extensions:[],filenames:["COMMIT_EDITMSG","MERGE_MSG"],filenamePatterns:[],aliases:["Git Commit Message","git-commit"],firstLine:null,disposition:"backlog"},{id:"git-rebase",extensions:[],filenames:["git-rebase-todo"],filenamePatterns:["**/rebase-merge/done"],aliases:["Git Rebase Message","git-rebase"],firstLine:null,disposition:"backlog"},{id:"go",extensions:[".go"],filenames:[],filenamePatterns:[],aliases:["Go"],firstLine:null,disposition:"exact"},{id:"groovy",extensions:[".groovy",".gvy",".gradle",".jenkinsfile",".nf"],filenames:["Jenkinsfile"],filenamePatterns:["Jenkinsfile*"],aliases:["Groovy","groovy"],firstLine:"^#!.*\\bgroovy\\b",disposition:"approx"},{id:"handlebars",extensions:[".handlebars",".hbs",".hjs"],filenames:[],filenamePatterns:[],aliases:["Handlebars","handlebars"],firstLine:null,disposition:"exact"},{id:"hlsl",extensions:[".hlsl",".hlsli",".fx",".fxh",".vsh",".psh",".cginc",".compute"],filenames:[],filenamePatterns:[],aliases:["HLSL","hlsl"],firstLine:null,disposition:"approx"},{id:"html",extensions:[".html",".htm",".shtml",".xhtml",".xht",".mdoc",".jsp",".asp",".aspx",".jshtm",".volt",".ejs",".rhtml"],filenames:[],filenamePatterns:[],aliases:["HTML","htm","html","xhtml"],firstLine:null,disposition:"exact",chunk:!0},{id:"ini",extensions:[".ini"],filenames:[],filenamePatterns:[],aliases:["Ini","ini"],firstLine:null,disposition:"approx"},{id:"properties",extensions:[".conf",".properties",".cfg",".directory",".gitattributes",".gitconfig",".gitmodules",".editorconfig",".repo",".npmrc"],filenames:["gitconfig"],filenamePatterns:["**/.config/git/config","**/.git/config"],aliases:["Properties","properties"],firstLine:null,disposition:"approx"},{id:"java",extensions:[".java",".jav"],filenames:[],filenamePatterns:[],aliases:["Java","java"],firstLine:null,disposition:"exact"},{id:"javascriptreact",extensions:[".jsx"],filenames:[],filenamePatterns:[],aliases:["JavaScript JSX","JavaScript React","jsx"],firstLine:null,disposition:"exact",chunk:!0},{id:"javascript",extensions:[".js",".es6",".mjs",".cjs",".pac"],filenames:["jakefile"],filenamePatterns:[],aliases:["JavaScript","javascript","js"],firstLine:"^#!.*\\bnode",disposition:"exact",chunk:!0},{id:"jsx-tags",extensions:[],filenames:[],filenamePatterns:[],aliases:[],firstLine:null,disposition:"excluded"},{id:"jsonl",extensions:[".jsonl",".ndjson"],filenames:[],filenamePatterns:[],aliases:["JSON Lines"],firstLine:null,disposition:"approx"},{id:"snippets",extensions:[".code-snippets"],filenames:[],filenamePatterns:["**/User/snippets/*.json","**/User/profiles/*/snippets/*.json","**/snippets*.json"],aliases:["Code Snippets"],firstLine:null,disposition:"approx"},{id:"julia",extensions:[".jl"],filenames:[],filenamePatterns:[],aliases:["Julia","julia"],firstLine:"^#!\\s*/.*\\bjulia[0-9.-]*\\b",disposition:"approx"},{id:"juliamarkdown",extensions:[".jmd"],filenames:[],filenamePatterns:[],aliases:["Julia Markdown","juliamarkdown"],firstLine:null,disposition:"approx"},{id:"tex",extensions:[".sty",".cls",".bbx",".cbx"],filenames:[],filenamePatterns:[],aliases:["TeX","tex"],firstLine:null,disposition:"approx"},{id:"latex",extensions:[".tex",".ltx",".ctx"],filenames:[],filenamePatterns:[],aliases:["LaTeX","latex"],firstLine:null,disposition:"approx"},{id:"bibtex",extensions:[".bib"],filenames:[],filenamePatterns:[],aliases:["BibTeX","bibtex"],firstLine:null,disposition:"backlog"},{id:"cpp_embedded_latex",extensions:[],filenames:[],filenamePatterns:[],aliases:[],firstLine:null,disposition:"excluded"},{id:"markdown_latex_combined",extensions:[],filenames:[],filenamePatterns:[],aliases:[],firstLine:null,disposition:"excluded"},{id:"less",extensions:[".less"],filenames:[],filenamePatterns:[],aliases:["Less","less"],firstLine:null,disposition:"exact"},{id:"log",extensions:[".log","*.log.?"],filenames:[],filenamePatterns:[],aliases:["Log"],firstLine:null,disposition:"backlog"},{id:"lua",extensions:[".lua"],filenames:[],filenamePatterns:[],aliases:["Lua","lua"],firstLine:null,disposition:"approx"},{id:"makefile",extensions:[".mak",".mk"],filenames:["Makefile","makefile","GNUmakefile","OCamlMakefile"],filenamePatterns:[],aliases:["Makefile","makefile"],firstLine:"^#!\\s*/usr/bin/make",disposition:"backlog"},{id:"markdown-math",extensions:[],filenames:[],filenamePatterns:[],aliases:[],firstLine:null,disposition:"excluded"},{id:"objective-c",extensions:[".m"],filenames:[],filenamePatterns:[],aliases:["Objective-C"],firstLine:null,disposition:"approx"},{id:"objective-cpp",extensions:[".mm"],filenames:[],filenamePatterns:[],aliases:["Objective-C++"],firstLine:null,disposition:"approx"},{id:"perl",extensions:[".pl",".pm",".pod",".t",".PL",".psgi"],filenames:[],filenamePatterns:[],aliases:["Perl","perl"],firstLine:"^#!.*\\bperl\\b",disposition:"approx"},{id:"raku",extensions:[".raku",".rakumod",".rakutest",".rakudoc",".nqp",".p6",".pl6",".pm6"],filenames:[],filenamePatterns:[],aliases:["Raku","Perl6","perl6"],firstLine:"(^#!.*\\bperl6\\b)|use\\s+v6|raku|=begin\\spod|my\\sclass",disposition:"approx"},{id:"php",extensions:[".php",".php4",".php5",".phtml",".ctp"],filenames:[],filenamePatterns:[],aliases:["PHP","php"],firstLine:"^#!\\s*/.*\\bphp\\b",disposition:"exact"},{id:"powershell",extensions:[".ps1",".psm1",".psd1",".pssc",".psrc"],filenames:[],filenamePatterns:[],aliases:["PowerShell","powershell","ps","ps1","pwsh"],firstLine:"^#!\\s*/.*\\bpwsh\\b",disposition:"approx"},{id:"prompt",extensions:[".prompt.md"],filenames:[],filenamePatterns:[],aliases:["Prompt","prompt"],firstLine:null,disposition:"approx"},{id:"instructions",extensions:[".instructions.md","copilot-instructions.md"],filenames:[],filenamePatterns:["**/.claude/rules/**/*.md"],aliases:["Instructions","instructions"],firstLine:null,disposition:"approx"},{id:"chatagent",extensions:[".agent.md",".chatmode.md"],filenames:[],filenamePatterns:["**/.github/agents/*.md","**/.claude/agents/*.md"],aliases:["Agent","chat agent"],firstLine:null,disposition:"approx"},{id:"skill",extensions:[],filenames:["SKILL.md"],filenamePatterns:[],aliases:["Skill","skill"],firstLine:null,disposition:"approx"},{id:"jade",extensions:[".pug",".jade"],filenames:[],filenamePatterns:[],aliases:["Pug","Jade","jade"],firstLine:null,disposition:"approx"},{id:"python",extensions:[".py",".rpy",".pyw",".cpy",".gyp",".gypi",".pyi",".ipy",".pyt"],filenames:["SConstruct","SConscript"],filenamePatterns:[],aliases:["Python","py"],firstLine:"^#!\\s*/?.*\\bpython[0-9.-]*\\b",disposition:"exact",chunk:!0},{id:"r",extensions:[".R",".Rhistory",".Rprofile",".rt"],filenames:[],filenamePatterns:[],aliases:["R","r"],firstLine:null,disposition:"approx"},{id:"razor",extensions:[".cshtml",".razor"],filenames:[],filenamePatterns:[],aliases:["Razor","razor"],firstLine:null,disposition:"approx"},{id:"restructuredtext",extensions:[".rst"],filenames:[],filenamePatterns:[],aliases:["reStructuredText"],firstLine:null,disposition:"backlog"},{id:"ruby",extensions:[".rb",".rbx",".rjs",".gemspec",".rake",".ru",".erb",".podspec",".rbi"],filenames:["rakefile","gemfile","guardfile","podfile","capfile","cheffile","hobofile","vagrantfile","appraisals","rantfile","berksfile","berksfile.lock","thorfile","puppetfile","dangerfile","brewfile","fastfile","appfile","deliverfile","matchfile","scanfile","snapfile","gymfile"],filenamePatterns:[],aliases:["Ruby","rb"],firstLine:"^#!\\s*/.*\\bruby\\b",disposition:"approx"},{id:"rust",extensions:[".rs"],filenames:[],filenamePatterns:[],aliases:["Rust","rust"],firstLine:null,disposition:"exact"},{id:"scss",extensions:[".scss"],filenames:[],filenamePatterns:[],aliases:["SCSS","scss"],firstLine:null,disposition:"exact"},{id:"search-result",extensions:[".code-search"],filenames:[],filenamePatterns:[],aliases:["Search Result"],firstLine:null,disposition:"backlog"},{id:"shaderlab",extensions:[".shader"],filenames:[],filenamePatterns:[],aliases:["ShaderLab","shaderlab"],firstLine:null,disposition:"approx"},{id:"shellscript",extensions:[".sh",".bash",".bashrc",".bash_aliases",".bash_profile",".bash_login",".ebuild",".eclass",".profile",".bash_logout",".xprofile",".xsession",".xsessionrc",".Xsession",".zsh",".zshrc",".zprofile",".zlogin",".zlogout",".zshenv",".zsh-theme",".fish",".ksh",".csh",".cshrc",".tcshrc",".yashrc",".yash_profile"],filenames:["APKBUILD","PKGBUILD",".envrc",".hushlogin","zshrc","zshenv","zlogin","zprofile","zlogout","bashrc_Apple_Terminal","zshrc_Apple_Terminal"],filenamePatterns:[],aliases:["Shell Script","shellscript","bash","fish","sh","zsh","ksh","csh"],firstLine:"^#!.*\\b(bash|fish|zsh|sh|ksh|dtksh|pdksh|mksh|ash|dash|yash|sh|csh|jcsh|tcsh|itcsh).*|^#\\s*-\\*-[^*]*mode:\\s*shell-script[^*]*-\\*-",disposition:"approx"},{id:"sql",extensions:[".sql",".dsql"],filenames:[],filenamePatterns:[],aliases:["MS SQL","T-SQL"],firstLine:null,disposition:"exact"},{id:"swift",extensions:[".swift"],filenames:[],filenamePatterns:[],aliases:["Swift","swift"],firstLine:null,disposition:"approx"},{id:"typescript",extensions:[".ts",".cts",".mts"],filenames:[],filenamePatterns:[],aliases:["TypeScript","ts","typescript"],firstLine:"^#!.*\\b(deno|bun|ts-node)\\b",disposition:"exact",chunk:!0},{id:"typescriptreact",extensions:[".tsx"],filenames:[],filenamePatterns:[],aliases:["TypeScript JSX","TypeScript React","tsx"],firstLine:null,disposition:"exact",chunk:!0},{id:"vb",extensions:[".vb",".brs",".vbs",".bas",".vba"],filenames:[],filenamePatterns:[],aliases:["Visual Basic","vb"],firstLine:null,disposition:"approx"},{id:"xml",extensions:[".xml",".xsd",".ascx",".atom",".axml",".axaml",".bpmn",".cpt",".csl",".csproj",".csproj.user",".dita",".ditamap",".dtd",".ent",".mod",".dtml",".fsproj",".fxml",".iml",".isml",".jmx",".launch",".menu",".mxml",".nuspec",".opml",".owl",".proj",".props",".pt",".publishsettings",".pubxml",".pubxml.user",".rbxlx",".rbxmx",".rdf",".rng",".rss",".shproj",".slnx",".storyboard",".svg",".targets",".tld",".tmx",".vbproj",".vbproj.user",".vcxproj",".vcxproj.filters",".wixproj",".wsdl",".wxi",".wxl",".wxs",".xaml",".xbl",".xib",".xlf",".xliff",".xpdl",".xul",".xoml"],filenames:[],filenamePatterns:[],aliases:["XML","xml"],firstLine:"(\\<\\?xml.*)|(\\<svg)|(\\<\\!doctype\\s+svg)",disposition:"exact"},{id:"xsl",extensions:[".xsl",".xslt"],filenames:[],filenamePatterns:[],aliases:["XSL","xsl"],firstLine:null,disposition:"exact"},{id:"dockercompose",extensions:[],filenames:[],filenamePatterns:["compose.yml","compose.yaml","compose.*.yml","compose.*.yaml","*docker*compose*.yml","*docker*compose*.yaml"],aliases:["Compose","compose"],firstLine:null,disposition:"approx"},{id:"yaml",extensions:[".yaml",".yml",".eyaml",".eyml",".cff",".yaml-tmlanguage",".yaml-tmpreferences",".yaml-tmtheme",".winget"],filenames:[],filenamePatterns:[],aliases:["YAML","yaml"],firstLine:"^#cloud-config",disposition:"exact",chunk:!0}];var Eo=[{suffix:".h",from:"cpp",to:"c",reason:"VS Code associates a bare .h with C; the C++ grammar mis-colours plain C headers"},{suffix:".cfg",from:"properties",to:"plaintext",reason:"the properties grammar is an ini scheme, so generic .cfg files would be painted in the wrong colours"}],Wa=[{suffix:".mdx",to:"markdown",reason:"upstream has no row for .mdx; the read-only surface already reads it as markdown, and unknown would drop markdown reading mode"},{suffix:".json5",to:"json",reason:"the old hardcoded table coloured .json5 as json; upstream has no row, so this keeps it coloured"},{suffix:".sass",to:"css",reason:"the old hardcoded table coloured .sass as css; upstream has no row, so this keeps it coloured"},{suffix:".pcss",to:"css",reason:"the old hardcoded table coloured .pcss as css; upstream has no row, so this keeps it coloured"},{suffix:".postcss",to:"css",reason:"the old hardcoded table coloured .postcss as css; upstream has no row, so this keeps it coloured"}],Dc=[{id:"vue",extensions:[".vue"],filenames:[],filenamePatterns:[],aliases:["Vue","vue"],firstLine:null,disposition:"approx",chunk:"html",nonBuiltin:!0,reason:"not a VS Code builtin; the official Vue grammar is html-based and both surfaces already mapped it to html"},{id:"svelte",extensions:[".svelte"],filenames:[],filenamePatterns:[],aliases:["Svelte","svelte"],firstLine:null,disposition:"approx",chunk:"html",nonBuiltin:!0,reason:"not a VS Code builtin; the official Svelte grammar is html-based and both surfaces already mapped it to html"}],za={id:"plaintext",extensions:[".txt",".text"],filenames:["LICENSE","README","CHANGELOG"],filenamePatterns:[],aliases:["Plain Text","plaintext"],firstLine:null,disposition:"exact",nonBuiltin:!0,reason:"repo-owned row: upstream has no plaintext language, and this row carries the suffixes and filenames this repo decided are monochrome"},xt={css:"css",html:"html",javascript:"javascript",javascriptreact:"javascriptreact",json:"json",markdown:"markdown",python:"python",typescript:"typescript",typescriptreact:"typescriptreact",yaml:"yaml",vue:"html",svelte:"html",razor:"html",juliamarkdown:"markdown",prompt:"markdown",instructions:"markdown",chatagent:"markdown",skill:"markdown",dockercompose:"yaml",c:"batch-systems",cpp:"batch-systems","objective-c":"batch-systems","objective-cpp":"batch-systems","cuda-cpp":"batch-systems",hlsl:"batch-systems",shaderlab:"batch-systems",csharp:"batch-systems",dart:"batch-systems",fsharp:"batch-systems",vb:"batch-systems",go:"batch-script",rust:"batch-script",swift:"batch-script",java:"batch-script",groovy:"batch-script",clojure:"batch-script",ruby:"batch-script",perl:"batch-script",raku:"batch-script",lua:"batch-script",r:"batch-script",julia:"batch-script",powershell:"batch-script",shellscript:"batch-script",coffeescript:"batch-script",php:"batch-webstyle",handlebars:"batch-webstyle",less:"batch-webstyle",scss:"batch-webstyle",properties:"batch-webstyle",ini:"batch-webstyle",ignore:"batch-webstyle",dotenv:"batch-webstyle",jade:"batch-webstyle",sql:"batch-datadoc",xml:"batch-datadoc",xsl:"batch-datadoc",jsonc:"batch-datadoc",jsonl:"batch-datadoc",snippets:"batch-datadoc",diff:"batch-datadoc",dockerfile:"batch-datadoc",tex:"batch-datadoc",latex:"batch-datadoc"};function Bc(e){let n={id:e.id,extensions:e.extensions,filenames:e.filenames,filenamePatterns:e.filenamePatterns,aliases:e.aliases,firstLine:e.firstLine,disposition:e.disposition,nonBuiltin:!1},t=xt[e.id],r=t===void 0?n:{...n,chunk:t};if(e.disposition==="exact")return r;let o=Oc[e.id],i=jc[e.id];if(o===void 0&&i===void 0)throw new Error(`non-exact row without a grammar or a reason: ${e.id}`);return{...r,...o===void 0?{}:{grammar:o},reason:i??`approximated by ${o}`}}var Oc={clojure:"mode/clojure",coffeescript:"mode/coffeescript",csharp:"mode/clike#csharp",dart:"mode/clike#dart",diff:"mode/diff",dockerfile:"mode/dockerfile",fsharp:"mode/mllike#fsharp",groovy:"mode/groovy",ini:"mode/properties",properties:"mode/properties",julia:"mode/julia",tex:"mode/stex",latex:"mode/stex",lua:"mode/lua","objective-c":"mode/clike#objective-c","objective-cpp":"mode/clike#objective-cpp",perl:"mode/perl",powershell:"mode/powershell",jade:"mode/pug",r:"mode/r",ruby:"mode/ruby",shellscript:"mode/shell",swift:"mode/swift",vb:"mode/vb",jsonc:"mode/javascript",jsonl:"mode/javascript",snippets:"mode/javascript",ignore:"mode/properties",dotenv:"mode/properties",raku:"mode/perl","cuda-cpp":"mode/clike#cpp",hlsl:"mode/clike#cpp",shaderlab:"mode/clike#cpp",razor:"lang-html",juliamarkdown:"lang-markdown",prompt:"lang-markdown",instructions:"lang-markdown",chatagent:"lang-markdown",skill:"lang-markdown",dockercompose:"lang-yaml"},jc={bat:"no grammar or mode covers batch files; a forced approximation would mis-colour","git-commit":"no grammar covers commit messages; the file is a filename-only entry","git-rebase":"no grammar covers rebase todos; the file is a filename-only entry",log:"no grammar covers log files; the wildcard entry is not a suffix claim",bibtex:"no grammar or mode covers bibtex",makefile:"no grammar covers makefiles; kept as a filename row so the mechanism is visible",restructuredtext:"no grammar or mode covers reStructuredText","search-result":"no grammar covers VS Code search output","jsx-tags":"injected inside the javascript grammar; there is no file that opens as this language",cpp_embedded_latex:"a combined grammar inside the latex extension; no file opens as this language",markdown_latex_combined:"a combined grammar inside the latex extension; no file opens as this language","markdown-math":"injected inside the markdown grammar; there is no file that opens as this language"};function _c(e){let n=new Map;for(let o of Eo)n.set(o.suffix,o);let t=e.map(o=>{let i=o.extensions.filter(a=>{let l=n.get(a.toLowerCase());return l===void 0||l.from!==o.id});return i.length===o.extensions.length?o:{...o,extensions:i}});for(let o of Eo){let i=t.find(a=>a.id===o.to);if(i===void 0)throw new Error(`suffix move target missing: ${o.to}`);if(i.extensions.some(a=>a.toLowerCase()===o.suffix))throw new Error(`suffix move target already owns ${o.suffix}: ${o.to}`)}let r=t.map(o=>{let i=Eo.filter(a=>a.to===o.id).map(a=>a.suffix);return i.length===0?o:{...o,extensions:[...o.extensions,...i]}});for(let o of Wa){let i=r.find(a=>a.extensions.some(l=>l.toLowerCase()===o.suffix));if(i!==void 0)throw new Error(`suffix addition ${o.suffix} is already owned by ${i.id}`)}return r.map(o=>{let i=Wa.filter(a=>a.to===o.id).map(a=>a.suffix);return i.length===0?o:{...o,extensions:[...o.extensions,...i]}})}var Mo=_c([..._a.map(Bc),za]),bn=[...Mo,...Dc],$a=za.id;function Ha(e){return/[*?[\]]/.test(e)}function Wc(e){return!e.startsWith(".")&&!Ha(e)}function zc(e=bn){let n=new Map,t=[],r=[];for(let o of e)for(let i of o.extensions){if(Ha(i)){t.push({id:o.id,entry:i});continue}if(Wc(i)){r.push({id:o.id,entry:i});continue}let a=i.toLowerCase(),l=n.get(a);if(l!==void 0&&l!==o.id)throw new Error(`suffix ${a} claimed by both ${l} and ${o.id}`);n.set(a,o.id)}return{bySuffix:n,wildcards:t,bareNames:r}}var gr=zc(),Ka=[...gr.bySuffix.keys()].sort((e,n)=>n.length-e.length),bt=new Map(bn.map(e=>[e.id,e]));var $c="(?:[^/]+/)*";function Hc(e){return/[.*+?^${}()|[\]\\]/.test(e)?"\\"+e:e}function Kc(e,n){let t=n+1,r="[";for((e[t]==="!"||e[t]==="^")&&(r+="^",t++),e[t]==="]"&&(r+="\\]",t++);t<e.length;t++){let o=e[t];if(o==="]")return{source:r+"]",next:t+1};r+=o==="\\"?"\\\\":o}return{source:"\\[",next:n+1}}function Ga(e){let n="^",t=0;for(;t<e.length;){let o=e[t];if(o==="*"){if(e[t+1]==="*"){e[t+2]==="/"?(n+=$c,t+=3):(n+=".*",t+=2);continue}n+="[^/]*",t++;continue}if(o==="?"){n+="[^/]",t++;continue}if(o==="["){let i=Kc(e,t);n+=i.source,t=i.next;continue}n+=Hc(o),t++}n+="$";let r=new RegExp(n);return o=>r.test(o)}function qa(e){let n=e.replace(/\\/g,"/"),t=n.lastIndexOf("/");return t===-1?n:n.slice(t+1)}var Gc=bn.flatMap(e=>e.filenamePatterns.map(n=>{let t=Ga(n),r=n.includes("/");return{id:e.id,match:o=>t(r?o.replace(/\\/g,"/"):qa(o))}})),Vc=new Map(bn.flatMap(e=>[...e.filenames.map(n=>[n,e.id]),...gr.bareNames.filter(n=>n.id===e.id).map(n=>[n.entry,e.id])])),Va=new Map;function qc(e){let n=Va.get(e);if(n!==void 0)return n;let t=null;try{t=new RegExp(e)}catch{t=null}return Va.set(e,t),t}var Uc=Mo.filter(e=>e.firstLine!==null);function Xc(e){let n=qa(e),t=Vc.get(n);if(t!==void 0)return t;for(let o of Gc)if(o.match(e))return o.id;let r=n.toLowerCase();for(let o of Ka)if(r.endsWith(o))return gr.bySuffix.get(o)??null;return null}function Yc(e){let n=e.split(/\r?\n/,1)[0]??"";for(let t of Uc){let r=qc(t.firstLine);if(r!==null&&r.test(n))return t.id}return null}function Xn(e,n){let t=Xc(e);if(t!==null)return bt.get(t)??null;if(n!==void 0&&n!==""){let r=Yc(n);if(r!==null)return bt.get(r)??null}return null}function yr(e){return Xn(e)?.id??$a}var hr=Object.freeze(Object.fromEntries(bn.filter(e=>e.chunk!==void 0).map(e=>[e.id,`client.lang-${e.chunk}.js`]))),Kp=Object.freeze(Object.fromEntries([...new Set(Object.values(xt))].map(e=>[e,Object.freeze(Object.keys(xt).filter(n=>xt[n]===e))])));function Jc(e){return e!==null&&typeof e=="object"}function ln(e){let n=Jc(e)?e:{},t=typeof n.code=="string"?n.code:"",r=typeof n.detail=="string"?n.detail:"",o=typeof n.message=="string"&&n.message!==""?n.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",i=`${t} ${r} ${o}`.toLowerCase();return i.includes("symlink")?{kind:"symlink",code:t,message:o}:i.includes("git/submodule")||i.includes("\u5B50\u6A21\u5757")?{kind:"submodule",code:t,message:o}:i.includes("git/binary")||i.includes("\u63D0\u4EA4\u7248\u672C\u4E2D\u7684\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236")?{kind:"commit-binary",code:t,message:o}:i.includes("eacces")||i.includes("eperm")||i.includes("permission")||i.includes("denied")||i.includes("forbidden")||i.includes("\u6743\u9650")?{kind:"denied",code:t,message:o}:i.includes("not-found")||i.includes("not_found")||i.includes("enoent")||i.includes("no such file")||i.includes("deleted")||i.includes("\u4E0D\u5B58\u5728")?{kind:"deleted",code:t,message:o}:i.includes("not-regular-file")||i.includes("not a regular file")?{kind:"binary",code:t,message:o}:i.includes("not-text")||i.includes("utf-8")||i.includes("binary")?{kind:"binary",code:t,message:o}:i.includes("too-large")||i.includes("too large")||i.includes("maxbytes")?{kind:"too-large",code:t,message:o}:i.includes("unavailable")?{kind:"unavailable",code:t,message:o}:{kind:"unknown",code:t,message:o}}var Fo=200;function Yn(e){return yr(e)==="markdown"}var Me=class extends Error{code;detail;constructor(n,t,r=""){super(t),this.name="PreviewReadError",this.code=n,this.detail=r}};function xr(e){return e!==null&&typeof e=="object"}function Zc(e){return e===""?0:e.split(`
`).length}function Jn(e,n){if(!xr(e))throw new Me("preview/unknown","\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94");if(e.ok===!1){let c=xr(e.error)?e.error:{},p=typeof c.code=="string"?c.code:"preview/unknown",g=typeof c.message=="string"?c.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",h=xr(c.details)?c.details:{},w=typeof h.kind=="string"?h.kind:"";throw new Me(p,g,w)}let t=e.ok===!0?e.value:e;if(!xr(t)||typeof t.text!="string")throw new Me("preview/unknown","\u6587\u4EF6\u9875\u9762\u7F3A\u5C11 text");let r=typeof t.lines=="number"&&Number.isFinite(t.lines)?Math.max(0,Math.trunc(t.lines)):Zc(t.text),o=typeof t.totalLines=="number"&&Number.isFinite(t.totalLines)&&t.totalLines>0?Math.trunc(t.totalLines):void 0,i=typeof t.offset=="number"&&Number.isFinite(t.offset)&&t.offset>0?Math.trunc(t.offset):n,a=t.eof===!0||o!==void 0&&r>0&&i+r-1>=o,l=t.source==="first-parent"?"first-parent":t.source==="commit"?"commit":void 0,u=typeof t.linkTarget=="string"&&t.linkTarget!==""?t.linkTarget:void 0,s={text:t.text,lines:r,offset:i,eof:a,...l===void 0?{}:{source:l},...u===void 0?{}:{linkTarget:u}};return o===void 0?s:{...s,totalLines:o}}var kt=Object.freeze({status:"idle",text:"",offset:1,lines:0,eof:!1});function br({files:e,maxLines:n=Fo}){let t=Math.max(1,Math.trunc(n)),r=kt,o=0,i=null,a=[1],l=new Set,u=c=>{r=c;for(let p of l)p()},s=async(c,p)=>{o+=1;let g=o;i?.abort();let h=new AbortController;i=h,u({status:"loading",path:c,text:r.path===c?r.text:"",offset:p,lines:r.path===c?r.lines:0,...r.path===c&&r.totalLines!==void 0?{totalLines:r.totalLines}:{},...r.path===c&&r.source!==void 0?{source:r.source}:{},eof:r.path===c?r.eof:!1});try{let w=await e.read(c,p>1?{offset:p,limit:t}:{limit:t},h.signal);if(g!==o)return;let P=Jn(w,p);if(P.lines===0&&p>1){u({...r,status:"ready",eof:!0,text:"",lines:0});return}let N={status:"ready",path:c,text:P.text,offset:P.offset,lines:P.lines,eof:P.eof,...P.source===void 0?{}:{source:P.source},...P.linkTarget===void 0?{}:{linkTarget:P.linkTarget,linkPath:c}};u(P.totalLines===void 0?N:{...N,totalLines:P.totalLines})}catch(w){if(g!==o||h.signal.aborted)return;u({status:"failed",path:c,text:"",offset:p,lines:0,eof:!1,failure:ln(w)})}};return{maxLines:t,getSnapshot:()=>r,subscribe(c){return l.add(c),()=>{l.delete(c)}},async open(c,p=1){let g=Number.isFinite(p)&&p>1?Math.trunc(p):1;a=g>1?[Math.max(1,g-t),g]:[1],await s(c,g),g>1&&r.status==="ready"&&r.lines===0&&(a=[1],await s(c,1))},async next(){if(r.status!=="ready"||r.path===void 0||r.eof)return;let c=r.offset+Math.max(r.lines,1);r.totalLines!==void 0&&c>r.totalLines||(a.push(c),await s(r.path,c))},async prev(){if(r.path===void 0||a.length<=1)return;a=a.slice(0,-1);let c=a[a.length-1]??1;await s(r.path,c)},async retry(){r.path!==void 0&&await s(r.path,r.offset)},close(){o+=1,i?.abort(),i=null,a=[1],u(kt)}}}function kr(e){if(e.status!=="ready"||e.lines===0)return{range:"\u2014"};let n=e.offset+e.lines-1,t=`${String(e.offset)}\u2013${String(n)}`;return e.totalLines===void 0?{range:t}:{range:t,total:String(e.totalLines)}}var Lo=Object.freeze({chunk:Qr.chunk,id:`${me}/${Qr.chunk}`}),Sr=null,vt=null,vr=new Map,wr=new Map,am=Object.freeze([...new Set(Object.values(hr))].map(e=>e.replace(/^client\.lang-/u,"").replace(/\.js$/u,"")));function Ua(e){Sr=e}function Xa(){return Lo}function Qc(e){let n=Kt[e];return{chunk:n,id:`${me}/${n}`}}function eu(e){let n=hr[e];return n===void 0?null:{chunk:n,id:`${me}/${n}`}}function No(e){return hr[e]!==void 0}function Ya(e){let n=eu(e);if(n===null)return Promise.reject(new Error(`${me}: no language chunk for ${e}`));let t=wr.get(n.chunk);if(t!==void 0)return t;let r=Sr;if(r===null||typeof r.async!="function")return Promise.reject(new Error(`${me}: the loader require was not handed over`));let o=n.chunk.replace(/^client\.lang-/u,"").replace(/\.js$/u,""),i=r.async(`./${n.chunk}`).then(a=>{let l=a;if(l===null||typeof l.mount!="function"||l.renderer!==o)throw new Error(`${me}: chunk ${n.id} is not the ${o} renderer`);return l});return wr.set(n.chunk,i),i.catch(()=>{wr.get(n.chunk)===i&&wr.delete(n.chunk)}),i}function Io(){if(vt!==null)return vt;let e=Sr;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${me}: the loader require was not handed over`));let n=e.async(`./${Lo.chunk}`).then(t=>{let r=t;if(r===null||typeof r.mountCodePreview!="function"||typeof r.MarkdownView!="function")throw new Error(`${me}: chunk ${Lo.id} is missing its preview renderers`);return r.boot?.(e),r});return vt=n,n.catch(()=>{vt===n&&(vt=null)}),n}function Ja(e){let n=vr.get(e);if(n!==void 0)return n;let t=Sr;if(t===null||typeof t.async!="function")return Promise.reject(new Error(`${me}: the loader require was not handed over`));let r=Qc(e),o=t.async(`./${r.chunk}`).then(i=>{let a=i;if(a===null||typeof a.FamilyView!="function"||a.renderer!==e)throw new Error(`${me}: chunk ${r.id} is not the ${e} view`);return a});return vr.set(e,o),o.catch(()=>{vr.get(e)===o&&vr.delete(e)}),o}var Za=Object.freeze({}),nu="@deepseek-ai/dsh-client-ui-primitives",Do=null,Ao;function Qa(e){Do=e}function tu(e,n){try{let t=e(n);return t===null||typeof t!="object"&&typeof t!="function"?void 0:t}catch{return}}function Zn(){if(Ao!=null)return Ao;if(Do===null)return Za;let e=tu(Do,nu);if(e===void 0)return Za;let n=g=>{let h=e[g];if(typeof h=="function"||typeof h=="object"&&h!==null)return h},t=g=>{let h=e[g];return typeof h=="function"?h:void 0},r={},o=n("Menu");o!==void 0&&(r.Menu=o);let i=n("MenuSurface");i!==void 0&&(r.MenuSurface=i);let a=n("MenuItemButton");a!==void 0&&(r.MenuItemButton=a);let l=n("Input");l!==void 0&&(r.Input=l);let u=n("IconChevronDownOutlineRegular");u!==void 0&&(r.IconChevronDownOutlineRegular=u);let s=n("IconWarningOutlineRegular");s!==void 0&&(r.IconWarningOutlineRegular=s);let c=n("Toast");c!==void 0&&(r.Toast=c);let p=t("useAnchoredPosition");return p!==void 0&&(r.useAnchoredPosition=p),r}var _=require("react");async function Ln(e){let n=typeof navigator>"u"?void 0:navigator.clipboard;if(n!==void 0&&typeof n.writeText=="function")try{return await n.writeText(e),!0}catch{}if(typeof document>"u")return!1;let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();try{return document.execCommand("copy")}catch{return!1}finally{t.remove()}}function ru(e){return e.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&")}function Rr(e,n){if(e===""||n==="")return[];let t=[];for(let r of e.matchAll(new RegExp(ru(n),"giu"))){let o=r.index;if(o===void 0)continue;let i=o+r[0].length;i>o&&t.push({from:o,to:i})}return t}function es(e,n,t){return n<=0?0:((e+t)%n+n)%n}function ns(e){let n=[],t=[],r=0,o=0;return e.forEach((i,a)=>{a>0&&(n.push(`
`),r+=1);for(let l of i)l!==""&&t.push({node:o,start:r,length:l.length}),n.push(l),r+=l.length,o+=1}),{text:n.join(""),runs:t}}function Bo(e,n){let t=Math.max(0,Math.min(n,e.text.length)),r;for(let o of e.runs){if(o.start>t)break;r=o}if(r!==void 0)return{node:r.node,offset:Math.min(t-r.start,r.length)}}function ts(e){let n=null,t=null,r=[],o=i=>{let a=e.text();return(a!==n||i!==t)&&(n=a,t=i,r=Rr(a,i)),r};return{scope:e.scope??"page",count:i=>o(i).length,reveal:(i,a)=>{let l=o(i)[a];l!==void 0&&e.select(l.from,l.to)},clear:e.clear}}var ou=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","BR","DD","DIV","DL","DT","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),iu=new Set(["SCRIPT","STYLE","TEMPLATE"]);function au(e){let n=[],t=[],r=o=>{for(let i of Array.from(o.childNodes)){if(i.nodeType===3){let s=i.data;if(s==="")continue;let c=n.at(-1);c===void 0?n.push([s]):c.push(s),t.push(i);continue}if(i.nodeType!==1)continue;let a=i,l=a.tagName.toUpperCase();if(iu.has(l))continue;if(l==="BR"){n.push([]);continue}let u=ou.has(l);u&&n.push([]),r(a),u&&n.push([])}};return r(e),{layout:ns(n),nodes:t}}function rs(e){let n=()=>{let r=e();return r===null?void 0:au(r)},t=()=>e()?.ownerDocument.defaultView?.getSelection()??void 0;return{scope:"page",count:r=>{let o=n();return o===void 0?0:Rr(o.layout.text,r).length},reveal:(r,o)=>{let i=n(),a=e();if(i===void 0||a===null)return;let l=Rr(i.layout.text,r)[o];if(l===void 0)return;let u=Bo(i.layout,l.from),s=Bo(i.layout,l.to);if(u===void 0||s===void 0)return;let c=i.nodes[u.node],p=i.nodes[s.node];if(c===void 0||p===void 0)return;let g=a.ownerDocument.createRange();try{g.setStart(c,Math.min(u.offset,c.data.length)),g.setEnd(p,Math.min(s.offset,p.data.length))}catch{return}let h=t();h!==void 0&&(h.removeAllRanges(),h.addRange(g));let w=g.startContainer.parentElement;w!==null&&typeof w.scrollIntoView=="function"&&w.scrollIntoView({block:"center"})},clear:()=>t()?.removeAllRanges()}}var cn=require("react/jsx-runtime");function su(e,n){switch(e.kind){case"deleted":return n("preview.deleted.title");case"denied":return n("preview.denied.title");case"symlink":return n("preview.symlink.title");case"binary":return n("preview.binary.title");case"commit-binary":return n("preview.commitBinary.title");case"submodule":return n("preview.submodule.title");case"too-large":return n("preview.tooLarge.title");case"unavailable":return n("preview.unavailable.title");default:return n("preview.unknown.title")}}function du(e,n){switch(e.kind){case"deleted":return n("preview.deleted.description");case"denied":return n("preview.denied.description");case"symlink":return n("preview.symlink.description");case"binary":return n("preview.binary.description");case"commit-binary":return n("preview.commitBinary.description");case"submodule":return n("preview.submodule.description");case"too-large":return n("preview.tooLarge.description");case"unavailable":return n("preview.unavailable.description");default:return n("preview.unknown.description")}}function Oo({failure:e,t:n,onRetry:t}){return(0,cn.jsxs)("div",{className:"fx-empty","data-state":"failed","data-testid":"fs-preview-failed","data-kind":e.kind,children:[(0,cn.jsx)("strong",{children:su(e,n)}),(0,cn.jsx)("span",{children:du(e,n)}),e.message===""?null:(0,cn.jsx)("code",{className:"fx-preview-hint",children:e.message}),(0,cn.jsx)("button",{type:"button",className:"fx-btn",onClick:t,"data-testid":"fs-preview-retry",children:n("preview.retry")})]})}function jo({t:e}){return(0,cn.jsxs)("div",{className:"fx-loading",role:"status","aria-live":"polite","data-testid":"fs-preview-loading",children:[(0,cn.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}),e("preview.loading")]})}var Ae=require("react");var kn=require("react/jsx-runtime");function os({t:e,surface:n,stamp:t,onClose:r}){let[o,i]=(0,Ae.useState)(""),[a,l]=(0,Ae.useState)(0),[u,s]=(0,Ae.useState)(0),c=(0,Ae.useRef)(null),p=(0,Ae.useRef)(null);(0,Ae.useEffect)(()=>{c.current?.focus()},[]),(0,Ae.useEffect)(()=>{if(o===""){s(0),l(0);return}let f=n().count(o);s(f),l(z=>f===0?0:Math.min(z,f-1))},[o,t,n]),(0,Ae.useEffect)(()=>{if(o===""||u===0)return;let f=document.activeElement;p.current!==null&&f!==null&&!p.current.contains(f)||n().reveal(o,a)},[o,a,u,t,n]);let g=(0,Ae.useCallback)(()=>{n().clear(),r()},[n,r]),h=(0,Ae.useCallback)(f=>{u!==0&&l(z=>es(z,u,f))},[u]),w=f=>{if(!f.nativeEvent.isComposing){if(f.key==="Escape"){f.preventDefault(),f.stopPropagation(),g();return}if(f.key==="Enter"){f.preventDefault(),h(f.shiftKey?-1:1);return}(f.key==="ArrowDown"||f.key==="ArrowUp")&&f.stopPropagation()}},P=n().scope,N=o===""?e(`preview.find.hint.${P}`):u===0?e(`preview.find.none.${P}`):e(`preview.find.count.${P}`).replace("{index}",String(a+1)).replace("{count}",String(u));return(0,kn.jsxs)("div",{ref:p,className:"fx-find","data-testid":"fs-preview-find-bar",onKeyDown:w,children:[(0,kn.jsx)("input",{ref:c,type:"search",className:"fx-find-input","data-testid":"fs-preview-find-input",value:o,spellCheck:!1,autoComplete:"off",placeholder:e("preview.find.placeholder"),"aria-label":e("preview.find.placeholder"),onChange:f=>{i(f.currentTarget.value),l(0)}}),(0,kn.jsx)("span",{className:"fx-find-count","data-testid":"fs-preview-find-count","data-state":u===0?"empty":"ready",title:e(`preview.find.scope.${P}`),children:N}),(0,kn.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-find-prev",disabled:u===0,title:e("preview.find.prev"),"aria-label":e("preview.find.prev"),onClick:()=>h(-1),children:"\u2191"}),(0,kn.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-find-next",disabled:u===0,title:e("preview.find.next"),"aria-label":e("preview.find.next"),onClick:()=>h(1),children:"\u2193"}),(0,kn.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-find-close",title:e("preview.find.close"),"aria-label":e("preview.find.close"),onClick:g,children:"\xD7"})]})}var ge=require("react");function lu(e){if(e.startsWith("//")){let t=e.slice(2).split("/"),r=t[0]??"",o=t[1]??"";return o===""?`//${r}`:`//${r}/${o}`}let n=/^[A-Za-z]:/u.exec(e);return n===null?"/":n[0]}function is(e){let t=e.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/(?<!^)\/{2,}/gu,"/").replace(/\/+$/u,"");if(t==="")return{absolute:!1,segments:[]};let r=sn(t),o=r?lu(t):"",a=(r?t.slice(o.length):t).split("/").filter(s=>s!==""&&s!==".");if(a.length===0)return{absolute:!1,segments:[]};let l=[],u=o;for(let[s,c]of a.entries()){let p=u==="/"?`/${c}`:_e(u,c);l.push({name:c,path:p,kind:s===a.length-1?"file":"directory",parent:u}),u=p}return{absolute:r,segments:l}}var X=require("react");var Nn=require("react/jsx-runtime");function as(e,n){let t=Array.isArray(n)?n:[n];return(0,Nn.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.map((r,o)=>(0,Nn.jsx)("path",{...r},o))})}function Qn({open:e=!0,size:n=14}){return e?as(n,[{d:"M1.9 12.4V4.1c0-.6.5-1.1 1.1-1.1h3.1l1.4 1.6H12c.6 0 1.1.5 1.1 1.1v.9"},{d:"M1.9 12.4 3.5 7.3c.1-.4.5-.7.9-.7h8.2c.6 0 1 .5.9 1.1l-1.1 4c-.1.4-.5.7-.9.7H3c-.6 0-1.1-.5-1.1-1.1Z"}]):as(n,{d:"M1.9 12.4V4.1c0-.6.5-1.1 1.1-1.1h3.1l1.4 1.6H12c.6 0 1.1.5 1.1 1.1v6.7c0 .6-.5 1.1-1.1 1.1H3c-.6 0-1.1-.5-1.1-1.1Z"})}function cu({name:e}){return(0,Nn.jsx)("span",{className:"fx-badge","data-icon":hn(e),"aria-hidden":"true",children:xn(e)})}function ss({name:e,kind:n,open:t=!1}){return n==="directory"?(0,Nn.jsx)("span",{className:"fx-folder","data-open":t?"true":"false","aria-hidden":"true",children:(0,Nn.jsx)(Qn,{open:t})}):(0,Nn.jsx)(cu,{name:e})}var ds=`
.fx-folder { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; flex: none; color: var(--fx-folder); }
.fx-folder[data-open="false"] { color: color-mix(in oklab, var(--fx-folder) 78%, var(--fx-caption)); }
.fx-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--fx-fs-code) * 1.6364);
  height: calc(var(--fx-fs-code) * 1.3636);
  flex: none;
  border-radius: 4px;
  background: color-mix(in oklab, currentColor 13%, transparent);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.7727);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
}
.fx-badge[data-icon="code"] { color: var(--fx-code); }
.fx-badge[data-icon="markdown"] { color: var(--fx-markdown); }
.fx-badge[data-icon="data"] { color: var(--fx-data); }
.fx-badge[data-icon="image"] { color: var(--fx-image); }
.fx-badge[data-icon="style"] { color: var(--fx-style); }
.fx-badge[data-icon="config"] { color: var(--fx-config); }
.fx-badge[data-icon="archive"] { color: var(--fx-archive); }
.fx-badge[data-icon="file"] { color: var(--fx-file); }
.fx-name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: calc(var(--fx-fs) * 0.8571); }
.fx-row-dir {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--fx-caption);
  font-size: calc(var(--fx-fs) * 0.75);
  white-space: nowrap;
}
`;function cs(e,n,t,r=800){return t-n<=r?e:""}function us(e,n){let t=n===void 0?void 0:e[n];if(t?.type==="entry"&&t.kind==="directory")return t.path;if(t?.type!=="entry"||n===void 0)return"";for(let r=n-1;r>=0;r-=1){let o=e[r];if(o?.type==="entry"&&o.depth<t.depth)return o.path}return""}function fs(e,n){if(n===""){let o=[];for(let i=0;i<e.length;i+=1){let a=e[i];a?.type==="entry"&&a.depth===0&&o.push(i)}return o}let t=e.findIndex(o=>o.type==="entry"&&o.path===n),r=e[t];return r?.type!=="entry"?[]:uu(e,t+1,r.depth,r.depth+1)}function uu(e,n,t,r){let o=[];for(let i=n;i<e.length;i+=1){let a=e[i];if(a?.type==="entry"){if(a.depth<=t)break;a.depth===r&&o.push(i)}}return o}var fu=/^.$/u;function ps(e){if(e.composing||e.alt||e.meta||e.ctrl||e.repeat)return{kind:"ignore"};if(e.key==="Escape")return{kind:"clear"};if(!fu.test(e.key))return{kind:"ignore"};let n=e.key.toLowerCase();if(e.query.length===1&&e.query.toLowerCase()===n){let a=ls(e.names,n),l=a.find(u=>u>e.active)??a[0];return l===void 0?{kind:"miss"}:{kind:"jump",index:l,query:n}}let t=`${e.query}${n}`,r=ls(e.names,t);if(r.length===0)return{kind:"miss"};let i=(r.includes(e.active)?e.active:void 0)??r.find(a=>a>e.active)??r[0];return i===void 0?{kind:"miss"}:{kind:"jump",index:i,query:t}}function ls(e,n){let t=n.toLowerCase(),r=[];for(let o=0;o<e.length;o+=1){let i=e[o];i!==void 0&&i.toLowerCase().startsWith(t)&&r.push(o)}return r}var q=require("react/jsx-runtime"),pu=22;function mu(){return(0,q.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,q.jsx)("path",{d:"M6 3.5 10.5 8 6 12.5"})})}function ms(){return(0,q.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,q.jsx)("path",{d:"M13 6.2A5.3 5.3 0 1 0 13.1 10"}),(0,q.jsx)("path",{d:"M13 2.8v3.4H9.6"})]})}function gs(){return(0,q.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,q.jsx)("circle",{cx:"7",cy:"7",r:"4.2"}),(0,q.jsx)("path",{d:"m10.2 10.2 3.3 3.3"})]})}function ys(){return(0,q.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,q.jsx)("path",{d:"M4 6.2 8 2.5l4 3.7M4 9.8l4 3.7 4-3.7"})})}function gu({row:e,selected:n,cursor:t,top:r,t:o,onToggle:i,onSelect:a,onRowActivate:l,onContextMenu:u}){let s=e.kind==="directory",c={top:r,paddingLeft:8+e.depth*12};return(0,q.jsxs)("button",{type:"button",className:"fx-row",role:"treeitem","aria-level":e.depth+1,"aria-selected":n,...s?{"aria-expanded":e.expanded}:{},"data-kind":e.kind,"data-selected":n?"true":"false","data-cursor":t?"true":"false","data-expanded":s?e.expanded?"true":"false":void 0,"data-status":e.status,"data-path":e.path,"data-testid":"fx-row",...e.ignored===!0?{"data-ignored":"true"}:{},title:e.ignored===!0?`${e.path} \xB7 ${o("status.ignored")}`:e.path,style:c,onClick:()=>{l(e.path),s?i(e.path):a(e.path)},onContextMenu:p=>{p.preventDefault(),p.stopPropagation(),u(e,p)},children:[(0,q.jsx)("span",{className:"fx-chevron","data-open":s&&e.expanded?"true":"false","data-visible":s?"true":"false","aria-hidden":"true",children:(0,q.jsx)(mu,{})}),(0,q.jsx)(ss,{name:e.name,kind:e.kind,open:s&&e.expanded}),(0,q.jsx)("span",{className:"fx-name",children:e.name}),e.directory===void 0||e.directory===""?null:(0,q.jsx)("span",{className:"fx-row-dir","data-testid":"fx-row-dir",children:e.directory}),e.tag===void 0?null:(0,q.jsx)("span",{className:"fx-tag","data-tag":e.tag,"data-testid":"fx-tag",title:o(`tag.${e.tag}`),"aria-label":o(`tag.${e.tag}`),children:e.tag==="submodule"?"SUB":"PKG"}),e.status===void 0?null:(0,q.jsx)("span",{className:"fx-status-badge fx-tone","data-tone":gt(e.status),"data-testid":"fx-file-status",title:o(eo(e.status)),"aria-label":o(eo(e.status)),children:Ut(e.status)}),e.statusCount===void 0?null:(0,q.jsx)("span",{className:"fx-dir-status fx-tone","data-tone":e.statusTone??"neutral","data-testid":"fx-dir-status",children:o("status.directoryChanges").replace("{count}",String(e.statusCount))}),(0,q.jsx)("span",{className:"fx-row-fill"}),e.diff===void 0?null:(0,q.jsx)("span",{className:"fx-diff","data-testid":"fx-diff","aria-hidden":"true",children:"binary"in e.diff?(0,q.jsx)("span",{className:"fx-diff-bin",children:o("row.binary")}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{className:"fx-diff-add",children:`+${String(e.diff.additions)}`}),(0,q.jsx)("span",{className:"fx-diff-del",children:`-${String(e.diff.deletions)}`})]})}),e.size===void 0?null:(0,q.jsx)("span",{className:"fx-size",children:nr(e.size)})]})}function yu({row:e,top:n,t,onRetry:r}){let o=e.state==="loading"?t("state.loadingDirectory"):e.state==="empty"?e.label??t("state.emptyDirectory"):e.state==="failed"?e.message??t("state.failedDirectory"):e.label??t("state.truncated");return(0,q.jsxs)("div",{className:"fx-status","data-state":e.state,"data-testid":"fx-status",role:"note",style:{top:n,paddingLeft:8+e.depth*12+22},children:[e.state==="loading"?(0,q.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}):null,(0,q.jsx)("span",{className:"fx-status-text",title:o,children:o}),e.state==="truncated"?(0,q.jsx)("span",{className:"fx-status-note","aria-hidden":"true",children:"\u21A7"}):null,e.state==="failed"?(0,q.jsx)("button",{type:"button",className:"fx-linkbtn",onClick:()=>r(e.path),children:t("action.retry")}):null]})}function hu(e){if(e===null)return;let n=e.ownerDocument;n.activeElement!==null&&e.contains(n.activeElement)||e.focus({preventScroll:!0})}function hs({rows:e,selectedPath:n,entryFocus:t,t:r,onToggle:o,onSelect:i,onRetry:a,onEntryFocusSettled:l,onContextMenu:u,cursorRequest:s,onCursorMove:c,initialCursorPath:p,initialScrollTop:g,onScrollTopChange:h}){let w=(0,X.useRef)(null),[P,N]=(0,X.useState)(0),[f,z]=(0,X.useState)(0),F=pa(pu),[B,x]=(0,X.useState)(void 0),T=(0,X.useRef)(void 0),C=(0,X.useRef)({query:"",at:0}),O=(0,X.useRef)(void 0),V=(0,X.useRef)(void 0),re=(0,X.useRef)(B);re.current=B;let S=(0,X.useMemo)(()=>e.flatMap((v,W)=>v.type==="entry"?[W]:[]),[e]),M=(0,X.useRef)(p),k=(0,X.useRef)(g===void 0),E=(0,X.useRef)(h);E.current=h,(0,X.useEffect)(()=>{if(k.current)return;let v=w.current;v===null||e.length===0||(k.current=!0,g!==void 0&&(v.scrollTop=g,N(v.scrollTop),E.current?.(v.scrollTop)))},[e,g]),(0,X.useEffect)(()=>{if(t!==void 0){M.current=void 0;return}let v=M.current;if(v===void 0)return;let W=e.findIndex(D=>D.type==="entry"&&D.path===v);W<0||(M.current=void 0,x(W))},[e,t]),(0,X.useEffect)(()=>{let v=V.current!==n;if(V.current=n,O.current!==void 0||n===void 0)return;let W=re.current===void 0?void 0:e[re.current];if(!Ji({cursorPath:W?.type==="entry"?W.path:void 0,selectionMoved:v}))return;let D=e.findIndex(ie=>ie.type==="entry"&&ie.path===n);D>=0&&x(D)},[n,e]),(0,X.useEffect)(()=>{let v=O.current;if(v===void 0)return;let W=e.findIndex(Ce=>Ce.type==="entry"&&Ce.path===v),D=e[W];if(D?.type!=="entry"||D.kind!=="directory"||!D.expanded){O.current=void 0;return}let ie=Zi(e,v);ie!==void 0&&(O.current=void 0,x(ie))},[e]),(0,X.useEffect)(()=>{B!==void 0&&e[B]?.type!=="entry"&&x(void 0)},[e,B]),(0,X.useEffect)(()=>{let v=w.current;if(B===void 0||v===null)return;let W=to({scrollTop:v.scrollTop,viewport:v.clientHeight,rowHeight:F,index:B});W!==v.scrollTop&&(v.scrollTop=W)},[B,F]);let I=(0,X.useCallback)((v,W=!0)=>{x(v),W&&w.current?.focus({preventScroll:!0})},[]),$=(0,X.useRef)(void 0);(0,X.useEffect)(()=>{if(s===void 0||$.current===s.nonce)return;let v=S.at(-1);if(s.path!==void 0){let D=e.findIndex(ie=>ie.type==="entry"&&ie.path===s.path);$.current=s.nonce,D>=0&&I(D,s.focus);return}if(s.delta===void 0){$.current=s.nonce;return}if($.current=s.nonce,B===void 0){let D=s.delta>0?S[0]:v;D!==void 0&&I(D,s.focus);return}let W=s.delta>0?S.find(D=>D>B):[...S].reverse().find(D=>D<B);W!==void 0&&I(W,s.focus)},[s,B,S,I,e]),(0,X.useEffect)(()=>{if(c===void 0)return;let v=B===void 0?void 0:e[B];c(v?.type==="entry"?v.path:void 0)},[B,e,c]);let U=(0,X.useCallback)(v=>{let W=e.findIndex(D=>D.type==="entry"&&D.path===v);W>=0&&x(W)},[e]),oe=(0,X.useCallback)((v,W,D)=>{U(v.path),u(v,W,D)},[U,u]),De=(0,X.useCallback)(v=>{v.preventDefault(),u(void 0,{x:v.clientX,y:v.clientY},v.currentTarget)},[u]),Z=(0,X.useCallback)(v=>{if(v.nativeEvent.isComposing||v.altKey||v.metaKey||v.ctrlKey)return;let W=S.at(-1);if(v.key==="ArrowDown"){if(v.preventDefault(),B===void 0){S[0]!==void 0&&I(S[0]);return}let ne=S.find(ee=>ee>B);ne!==void 0&&I(ne);return}if(v.key==="ArrowUp"){if(v.preventDefault(),B===void 0){W!==void 0&&I(W);return}let ne=[...S].reverse().find(ee=>ee<B);ne!==void 0&&I(ne);return}if(v.key==="PageDown"||v.key==="PageUp"){v.preventDefault();let ne=w.current?.clientHeight||f||480,ee=Yi(S,B,v.key==="PageUp"?-1:1,Xi(ne,F));ee!==void 0&&I(ee);return}if(B===void 0)return;let D=e[B];if(D===void 0||D.type!=="entry")return;if(v.key==="ArrowRight"){if(v.preventDefault(),D.kind==="directory"&&!D.expanded)O.current=D.path,o(D.path);else{let ne=S.find(ee=>ee>B);ne!==void 0&&e[ne]?.depth===D.depth+1&&I(ne)}return}if(v.key==="ArrowLeft"){if(v.preventDefault(),D.kind==="directory"&&D.expanded)o(D.path);else{let ne=[...S].reverse().find(ee=>ee<B&&e[ee]?.type==="entry"&&e[ee].depth<D.depth);ne!==void 0&&I(ne)}return}if(v.key==="Enter"&&D.kind!=="directory"){v.preventDefault(),i(D.path);return}if(v.key==="ContextMenu"||v.key==="F10"&&v.shiftKey){v.preventDefault();let ne=w.current?.getBoundingClientRect(),ee=ne===void 0?0:ne.top+B*F-(w.current?.scrollTop??0);oe(D,{x:ne?.left??0,y:ee+F},w.current??void 0);return}if(v.key==="Home"){v.preventDefault(),S[0]!==void 0&&I(S[0]);return}if(v.key==="End"){v.preventDefault(),W!==void 0&&I(W);return}let ie=Date.now(),Ce=us(e,B),he=fs(e,Ce),xe=he.map(ne=>{let ee=e[ne];return ee?.type==="entry"?ee.name:""}),Q=ps({query:cs(C.current.query,C.current.at,ie),key:v.key,composing:!1,alt:!1,meta:!1,ctrl:!1,repeat:v.nativeEvent.repeat,names:xe,active:B===void 0?-1:he.indexOf(B)});if(Q.kind==="clear"){C.current={query:"",at:0};return}if(Q.kind!=="jump")return;let Fe=he[Q.index];if(Fe===void 0)return;let ve=e[Fe];ve?.type==="entry"&&(C.current={query:Q.query,at:ie},v.preventDefault(),I(Fe),ve.kind!=="directory"&&i(ve.path))},[B,S,f,I,o,i,oe,F,e]);(0,X.useEffect)(()=>{let v=w.current;if(v===null)return;let W=()=>z(v.clientHeight);if(W(),typeof ResizeObserver>"u")return;let D=new ResizeObserver(W);return D.observe(v),()=>D.disconnect()},[]),(0,X.useEffect)(()=>{if(n===void 0)return;let v=w.current;if(v===null)return;let W=e.findIndex(ie=>ie.type==="entry"&&ie.path===n);if(W<0)return;let D=W*F;(D<v.scrollTop||D+F>v.scrollTop+v.clientHeight)&&(v.scrollTop=Math.max(0,D-v.clientHeight/2))},[n,e,F]),(0,X.useEffect)(()=>{if(t===void 0||T.current===t)return;let v=w.current;if(v===null)return;let W=t.path===void 0?-1:e.findIndex(D=>D.type==="entry"&&D.path===t.path);if(!(t.path!==void 0&&W<0)){if(T.current=t,W>=0){let D=to({scrollTop:v.scrollTop,viewport:v.clientHeight===0?480:v.clientHeight,rowHeight:F,index:W});D!==v.scrollTop&&(v.scrollTop=D,N(D)),x(W)}hu(v),l?.()}},[t,e,l,F]);let pn=v=>{let W=v.currentTarget.scrollTop;N(W),E.current?.(W)},ke=Zt(e,{scrollTop:P,height:f===0?480:f,rowHeight:F}),Qe={"--fx-row-h":`${String(F)}px`};return(0,q.jsx)("div",{className:"fx-scroll",ref:w,style:Qe,onScroll:pn,onKeyDown:Z,onContextMenu:De,tabIndex:0,"data-testid":"fs-tree-scroll","data-page-keys":"own",role:"tree","aria-label":r("view.tree"),children:(0,q.jsx)("div",{className:"fx-vlist",style:{height:e.length*F},children:ke.rows.map((v,W)=>{let D=(ke.startIndex+W)*F;return v.type==="entry"?(0,q.jsx)(gu,{row:v,top:D,selected:v.path===n,cursor:B===ke.startIndex+W,t:r,onToggle:o,onSelect:i,onRowActivate:U,onContextMenu:(ie,Ce)=>oe(ie,{x:Ce.clientX,y:Ce.clientY},Ce.currentTarget instanceof HTMLElement?Ce.currentTarget:void 0)},v.path):(0,q.jsx)(yu,{row:v,top:D,t:r,onRetry:a},v.key)})})})}function Pr(e){return e===null||typeof e!="object"?!1:typeof e.list=="function"}function Ye(e){try{return e()}catch{return}}function We(e){return e!==null&&typeof e=="object"}function ws(e){return()=>{let n=Ye(()=>e.workspaceFiles);if(Pr(n))return n;let t=Ye(()=>typeof e.get=="function"?e.get("workspaceFiles"):void 0);if(Pr(t))return t;let r=Ye(()=>e.remote?.workspaceFiles);if(Pr(r))return r;let o=Ye(()=>typeof e.get=="function"?e.get("remote.workspaceFiles"):void 0);if(Pr(o))return o}}function Ss(e,n){if(e===void 0||n===void 0)return;let t=e.read;if(typeof t=="function")return{read(r,o,i){return t.call(e,n,r,o,i)}}}function Rs(e,n){return{async read(t,r,o){let i=await e.read(t,r,o),a;try{return Jn(i,r.offset??1),i}catch(s){if(!(s instanceof Me)||ln(s).kind!=="symlink")throw s;a=s}let l=await n(t,o);if(l===void 0)throw a;return{...Jn(await e.read(l.absolutePath,r,o),r.offset??1),linkTarget:l.absolutePath}}}}function xs(e){return e===null||typeof e!="object"?!1:typeof e.show=="function"}function xu(e){let n=Ye(()=>typeof e.get=="function"?e.get("connection"):void 0),t=We(n)?n.rpc:void 0;if(!We(t)||typeof t.call!="function")return;let r=t.call;return{show:(o,i)=>r.call(t,"/api","gitExplorer/show",{args:{request:o}},i)}}function Ps(e){return()=>{let n=Ye(()=>e.remote?.gitExplorer);if(xs(n))return n;let t=Ye(()=>typeof e.get=="function"?e.get("remote.gitExplorer"):void 0);return xs(t)?t:xu(e)}}function bu(e){return e===""?0:e.split(`
`).length}function bs(e){let n=We(e)?e:{},t=typeof n.code=="string"?n.code:"preview/unknown",r=typeof n.message=="string"&&n.message!==""?n.message:"\u8BFB\u53D6\u63D0\u4EA4\u7248\u672C\u5931\u8D25";return new Me(t,r)}function Ts(e,n,t){return{async read(r,o,i){let a={sessionId:n,hash:t,path:r,...o.offset===void 0?{}:{offset:o.offset},...o.limit===void 0?{}:{limit:o.limit}},l=await e.show(a,i);if(!We(l))throw new Me("preview/unknown","Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94");if(l.ok===!1)throw bs(l.error);let u=l;if(l.ok===!0&&(u=l.value),!We(u))throw new Me("preview/unknown","Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94");if(u.ok===!1)throw bs(u.error);let s=u;if(u.ok===!0&&(s=u.page),!We(s))throw new Me("preview/unknown","\u63D0\u4EA4\u7248\u672C\u7F3A\u5C11\u9875\u9762\u6570\u636E");if(s.kind==="submodule")throw new Me("git/submodule","\u8FD9\u662F\u4E00\u4E2A\u5B50\u6A21\u5757\uFF0C\u6CA1\u6709\u53EF\u9884\u89C8\u7684\u6587\u672C\u5185\u5BB9");if(s.binary===!0||s.kind==="binary")throw new Me("git/binary","\u8BE5\u63D0\u4EA4\u7248\u672C\u4E2D\u7684\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236\uFF0C\u65E0\u6CD5\u9884\u89C8");if(typeof s.text!="string")throw new Me("preview/unknown","\u6587\u4EF6\u9875\u9762\u7F3A\u5C11 text");let c=typeof s.lines=="number"&&Number.isFinite(s.lines)?Math.max(0,Math.trunc(s.lines)):bu(s.text),p=typeof s.offset=="number"&&Number.isFinite(s.offset)&&s.offset>0?Math.trunc(s.offset):o.offset??1,g=s.source==="first-parent"?"first-parent":s.source==="commit"?"commit":void 0;return{text:s.text,lines:c,offset:p,eof:s.eof===!0,...g===void 0?{}:{source:g}}}}}function ku(e){if(!We(e))return{ok:!1,error:{code:"preview/unknown",message:"\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"}};if(e.ok===!1)return{ok:!1,error:e.error};let n=e.ok===!0?e.value:e,t=We(n)?n.data:void 0;return t instanceof Uint8Array?{ok:!0,value:{data:t}}:{ok:!1,error:{code:"preview/unknown",message:"\u5B57\u8282\u8BFB\u53D6\u7F3A\u5C11 data"}}}function vu(e){let n=We(e)?e:{},t=typeof n.code=="string"?n.code:"preview/unknown",r=typeof n.message=="string"&&n.message!==""?n.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",o=We(n.details)?n.details:{},i=typeof o.kind=="string"?o.kind:"";return new Me(t,r,i)}function zo(e){if(e===void 0)return;let n=e.readBytes;if(typeof n=="function")return async(t,r,o)=>{let i=ku(await n.call(e,t,r,{},o));if(!i.ok)throw vu(i.error);return i.value.data}}function wt(e){if(e!==null&&typeof e=="object"){let n=e;if(typeof n.message=="string"&&n.message!=="")return n.message;if(typeof n.code=="string"&&n.code!=="")return n.code}return typeof e=="string"&&e!==""?e:"\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u9519\u8BEF"}function _o(e){if(e===null||typeof e!="object")return{ok:!1,message:"\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let n=e;return Array.isArray(n.entries)?{ok:!0,listing:{entries:n.entries.filter(r=>r===null||typeof r!="object"?!1:typeof r.name=="string"),truncated:n.truncated===!0,...typeof n.path=="string"?{path:n.path}:{}}}:{ok:!1,message:"\u76EE\u5F55\u5217\u8868\u7F3A\u5C11 entries"}}function In(e){if(e===null||typeof e!="object")return{ok:!1,message:"\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let n=e;if(n.ok===!1)return{ok:!1,message:wt(n.error)};if(n.ok===!0){let t=n.value;if(t!==null&&typeof t=="object"&&typeof t.ok=="boolean"){let r=t;return r.ok?_o(r.value):{ok:!1,message:wt(r.error)}}return _o(t)}return _o(n)}function Tr(e){return e instanceof Error?e.message:wt(e)}function ks(e){return e===null||typeof e!="object"?!1:typeof e.snapshot=="function"}function wu(e){let n=Ye(()=>typeof e.get=="function"?e.get("connection"):void 0),t=We(n)?n.rpc:void 0;if(!We(t)||typeof t.call!="function")return;let r=t.call;return{snapshot:(o,i)=>r.call(t,"/api","gitExplorer/snapshot",{args:{request:o}},i)}}function Cs(e){return()=>{let n=wu(e);if(n!==void 0)return n;let t=Ye(()=>e.remote?.gitExplorer);if(ks(t))return t;let r=Ye(()=>typeof e.get=="function"?e.get("remote.gitExplorer"):void 0);if(ks(r))return r}}function vs(e){if(e===null)return null;if(typeof e=="number"&&Number.isFinite(e)&&e>=0)return e}function Su(e){if(!Array.isArray(e))return;let n=[];for(let t of e){if(t===null||typeof t!="object")continue;let r=t;if(typeof r.path!="string"||r.path==="")continue;let o=vs(r.additions),i=vs(r.deletions);o===void 0||i===void 0||n.push({path:r.path,additions:o,deletions:i})}return n}function Ru(e){if(e===null||typeof e!="object")return;let n=e,t=a=>typeof a=="number"&&Number.isFinite(a)&&a>=0?a:void 0,r=typeof n.upstream=="string"&&n.upstream!==""?n.upstream:void 0,o=t(n.ahead),i=t(n.behind);return{hash:typeof n.hash=="string"&&n.hash!==""?n.hash:null,branch:typeof n.branch=="string"&&n.branch!==""?n.branch:null,detached:n.detached===!0,...r===void 0?{}:{upstream:r},...o===void 0?{}:{ahead:o},...i===void 0?{}:{behind:i}}}function Pu(e){if(!Array.isArray(e))return;let n=[];for(let t of e){if(t===null||typeof t!="object")continue;let r=t;typeof r.name!="string"||r.name===""||typeof r.url!="string"||r.url===""||n.push({name:r.name,url:r.url})}return n}function Wo(e){if(e===null||typeof e!="object")return{ok:!1,message:"Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let n=e;if(typeof n.status!="string")return{ok:!1,message:"Git \u5FEB\u7167\u7F3A\u5C11 status"};let t=Su(n.stats),r=Ru(n.head),o=typeof n.root=="string"&&n.root!==""?n.root:void 0,i=Pu(n.remotes);return{ok:!0,status:n.isRepository===!1?"":n.status,...t===void 0?{}:{stats:t},...r===void 0?{}:{head:r},...o===void 0?{}:{root:o},...i===void 0?{}:{remotes:i}}}function Cr(e){if(e===null||typeof e!="object")return{ok:!1,message:"Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let n=e;if(n.ok===!1)return{ok:!1,message:wt(n.error)};if(n.ok!==!0)return{ok:!1,message:"Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let t=n.value;if(t!==null&&typeof t=="object"&&typeof t.ok=="boolean"){let o=t;return o.ok?Wo(o.snapshot):{ok:!1,message:wt(o.error)}}let r=e;return r.snapshot!==void 0?Wo(r.snapshot):Wo(t)}var Pe=require("react/jsx-runtime"),Ko={zh:{"preview.crumbs.open":"\u6253\u5F00\u540C\u7EA7\u9762\u677F","preview.crumbs.loading":"\u8F7D\u5165\u4E2D\u2026","preview.crumbs.empty":"\u7A7A\u76EE\u5F55","preview.crumbs.failed":"\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25","preview.crumbs.truncated":"\u4EC5\u663E\u793A\u524D {count} \u9879"},en:{"preview.crumbs.open":"Open the sibling panel","preview.crumbs.loading":"Loading\u2026","preview.crumbs.empty":"Empty directory","preview.crumbs.failed":"Could not read the directory","preview.crumbs.truncated":"Showing the first {count} items"}},Tu=4,$o=8,Cu=220;function Ho(e,n){return{dir:e,status:"failed",nodes:[],prefix:e,truncated:!1,message:n}}function Es(e){let{path:n,sessionId:t,files:r,t:o,interactive:i,unavailableReason:a,onOpenPeer:l}=e,u=is(n),[s,c]=(0,ge.useState)(null),[p,g]=(0,ge.useState)(null),[h,w]=(0,ge.useState)(null),P=(0,ge.useRef)(null),N=(0,ge.useRef)(null),f=(0,ge.useRef)([]),z=(0,ge.useRef)(!0),F=(0,ge.useRef)(0);(0,ge.useEffect)(()=>(z.current=!0,()=>{z.current=!1}),[]);let B=(0,ge.useCallback)(async k=>{let E=++F.current,I=De=>{!z.current||E!==F.current||g(De)};if(g({dir:k,status:"loading",nodes:[],prefix:k,truncated:!1,message:""}),r===void 0||t===void 0){I(Ho(k,""));return}let $;try{$=await r.list(t,k)}catch(De){I(Ho(k,Tr(De)));return}let U=In($);if(!U.ok){I(Ho(k,U.message));return}let{listing:oe}=U;I({dir:k,status:"ready",nodes:Kn(oe.entries),prefix:typeof oe.path=="string"?oe.path:k,truncated:oe.truncated===!0,message:""})},[r,t]),x=(0,ge.useCallback)(k=>{let E=P.current;F.current+=1,c(null),g(null),w(null),k&&E?.focus()},[]),T=(0,ge.useCallback)((k,E)=>{if(s===k){x(!1);return}P.current=E;let I=E.getBoundingClientRect(),$=typeof window>"u"?0:window.innerWidth,U=$>0?Math.max($o,Math.min(I.left,$-Cu-$o)):Math.max($o,I.left);w({left:U,top:I.bottom+Tu}),c(k),B(Gn(u.segments[k]?.parent??""))},[x,B,u.segments,s]);(0,ge.useEffect)(()=>{if(s===null||p===null||p.status!=="ready")return;let k=p.nodes.findIndex(E=>E.name===u.segments[s]?.name);f.current[k>=0?k:0]?.focus()},[u.segments,s,p]),(0,ge.useEffect)(()=>{if(s===null)return;let k=I=>{I.key==="Escape"&&(I.preventDefault(),x(!0))},E=I=>{let $=I.target;!($ instanceof Node)||($ instanceof Element?$.closest(".fx-preview-crumbs")!==null:N.current?.contains($)===!0)||x(!1)};return document.addEventListener("keydown",k,!0),document.addEventListener("pointerdown",E,!0),()=>{document.removeEventListener("keydown",k,!0),document.removeEventListener("pointerdown",E,!0)}},[x,s]);let C=k=>{let E=f.current.filter(oe=>oe!==null);if(E.length===0)return;let I=E.indexOf(document.activeElement),$=I>=0?I:0,U;switch(k.key){case"ArrowDown":U=Math.min(E.length-1,$+1);break;case"ArrowUp":U=Math.max(0,$-1);break;case"Home":U=0;break;case"End":U=E.length-1;break;default:return}k.preventDefault(),E[U]?.focus()},O=(k,E)=>{k.key==="ArrowDown"&&(k.preventDefault(),T(E,k.currentTarget))},V=s===null?"":u.segments[s]?.name??"",re=u.segments.length-1,S=p===null?"":p.dir===""||p.dir==="."?"./":p.dir,M=p===null?"":p.status==="loading"?o("preview.crumbs.loading"):p.status==="failed"?o("preview.crumbs.failed"):p.nodes.length===0?o("preview.crumbs.empty"):"";return(0,Pe.jsxs)("div",{className:"fx-preview-crumbs","data-dcp-ref-skip":"",title:i?void 0:a,"data-interactive":i?"true":"false",children:[u.segments.map((k,E)=>{let I=s===E,$=`${o("preview.crumbs.open")}: ${k.name}`;return(0,Pe.jsxs)("span",{className:"fx-crumb-slot",children:[E>0?(0,Pe.jsx)("span",{className:"fx-crumb-sep","aria-hidden":"true",children:">"}):null,i?(0,Pe.jsx)("button",{type:"button",className:"fx-crumb","data-testid":"fs-preview-crumb","data-crumb-name":k.name,"data-file":E===re?"true":void 0,"aria-haspopup":"dialog","aria-expanded":I,"aria-label":$,title:k.path,onClick:U=>T(E,U.currentTarget),onKeyDown:U=>O(U,E),children:k.name}):(0,Pe.jsx)("span",{className:"fx-crumb","data-testid":"fs-preview-crumb","data-crumb-name":k.name,"data-file":E===re?"true":void 0,title:k.path,children:k.name})]},`${k.path}:${E}`)}),i&&p!==null&&h!==null?(0,Pe.jsxs)("div",{className:"fx-peers","data-testid":"fs-preview-crumbs",role:"dialog","aria-label":o("preview.crumbs.open"),ref:N,style:{left:`${h.left}px`,top:`${h.top}px`},onKeyDown:C,children:[(0,Pe.jsx)("div",{className:"fx-peers-head","data-testid":"fs-preview-crumb-head",title:S,children:S}),p.nodes.map((k,E)=>{let I=k.name===V;return(0,Pe.jsxs)("button",{type:"button",className:"fx-peers-row","data-testid":"fs-preview-crumb-peer","data-kind":k.kind,"data-current":I?"true":void 0,ref:$=>{f.current[E]=$},onClick:()=>{if(k.kind==="directory"){B(_e(p.prefix,k.name));return}l(_e(p.prefix,k.name),"file"),x(!1)},children:[k.kind==="directory"?(0,Pe.jsx)(Qn,{open:!1,size:13}):(0,Pe.jsx)("span",{className:"fx-badge","data-icon":hn(k.name),"aria-hidden":"true",children:xn(k.name)}),(0,Pe.jsx)("span",{className:"fx-peers-name",children:k.name}),k.kind==="directory"?(0,Pe.jsx)("span",{className:"fx-crumb-chevron","aria-hidden":"true",children:"\u203A"}):null]},`${k.kind}:${k.name}`)}),M===""?null:(0,Pe.jsx)("div",{className:"fx-peers-status","data-testid":"fs-preview-crumb-status",title:p.message===""?void 0:p.message,children:M}),p.status==="ready"&&p.truncated?(0,Pe.jsx)("div",{className:"fx-peers-status",children:o("preview.crumbs.truncated").replace("{count}",String(p.nodes.length))}):null]}):null]})}var te=require("react"),Eu=["[data-preview-scroll]",".cm-scroller",".fmd-source",".fmd-langs-placeholder",".fx-plaintext",".fx-pre"],Fs=Eu.join(","),Mu=3e3;function Ms(e){return e===null?null:e.querySelector(Fs)??e}function Fu(e,n){if(n===null||e===null)return!1;let t=n.ownerDocument.defaultView;return t===null||!(e instanceof t.HTMLElement)?!1:e===n?!0:n.contains(e)?e.matches(Fs):!1}function Ls({hostRef:e,reading:n,ready:t,visible:r,initial:o,onChange:i,stamp:a}){let l=(0,te.useRef)({...o}),u=(0,te.useRef)(n);u.current=n;let s=(0,te.useRef)(t);s.current=t;let c=(0,te.useRef)(r);c.current=r;let p=(0,te.useRef)(i);p.current=i;let g=(0,te.useRef)(!1),h=(0,te.useRef)(null),w=(0,te.useRef)(0),P=(0,te.useRef)({reading:null,source:null}),N=(0,te.useCallback)(()=>{p.current?.(l.current)},[]),f=(0,te.useCallback)((T,C,O)=>{P.current[T]=C;let V=!1;l.current[T]!==O&&(l.current[T]=O,V=!0);let re=T==="reading"?"source":"reading";P.current[re]===C&&l.current[re]!==O&&(l.current[re]=O,V=!0),V&&N()},[N]),z=(0,te.useCallback)(()=>{w.current+=1,h.current=null,g.current=!1},[]),F=(0,te.useCallback)(()=>{if(!g.current||c.current===!1)return;let T=u.current?"reading":"source",C=l.current[T]??0;if(C<=0){h.current=null,g.current=!1;return}let O=w.current+=1,V=Date.now()+Mu,re=0,S=()=>{if(O!==w.current)return;let M=e.current;if(M===null||c.current===!1){h.current=null,g.current=!1;return}let k=Ms(M);if(h.current={element:k,target:C},k!==null){if(P.current[u.current?"reading":"source"]=k,Math.abs(k.scrollTop-C)>1?(k.scrollTop=C,re=0):k!==M||u.current&&s.current?re+=1:re=0,re>=2){f(T,k,k.scrollTop),h.current=null,g.current=!1;return}}else re=0;if(Date.now()>=V){h.current=null,g.current=!1;return}window.requestAnimationFrame(S)};S()},[e,f]);(0,te.useLayoutEffect)(()=>{if(r===!1){z();return}return g.current=!0,F(),z},[r,z,F]),(0,te.useLayoutEffect)(()=>{g.current&&F()},[a,F]),(0,te.useEffect)(()=>{let T=e.current;if(T===null)return;let C=O=>{if(c.current===!1||!Fu(O.target,T)||h.current!==null)return;let V=u.current?"reading":"source";f(V,O.target,O.target.scrollTop)};return T.addEventListener("scroll",C,!0),()=>T.removeEventListener("scroll",C,!0)},[e,f]),(0,te.useEffect)(()=>{let T=e.current;if(T===null||typeof MutationObserver>"u")return;let C=new MutationObserver(()=>{g.current&&F()});return C.observe(T,{childList:!0,subtree:!0}),()=>C.disconnect()},[e,F]),(0,te.useEffect)(()=>{let T=e.current;if(T===null)return;let C=()=>{h.current!==null&&z()},O={capture:!0,passive:!0};return T.addEventListener("wheel",C,O),T.addEventListener("pointerdown",C,O),T.addEventListener("keydown",C,!0),()=>{T.removeEventListener("wheel",C,O),T.removeEventListener("pointerdown",C,O),T.removeEventListener("keydown",C,!0)}},[e,z]);let B=(0,te.useCallback)(T=>{if(!Number.isFinite(T)||T<1)return;let C=Math.trunc(T);l.current.offset!==C&&(l.current.offset=C,N())},[N]),x=(0,te.useCallback)(()=>{let T=u.current?"reading":"source";l.current[T]!==0&&(l.current[T]=0,N());let C=Ms(e.current);C!==null&&C.scrollTop!==0&&(C.scrollTop=0)},[e,N]);return(0,te.useMemo)(()=>({rememberOffset:B,resetSurface:x}),[B,x])}var Go="fsExplorer",Ns=1;function Lu(e){let n=e.slice(e.lastIndexOf("/")+1).toLowerCase(),t=n.lastIndexOf(".");return t<=0?"":n.slice(t)}function Nu(e){let n=e.toLowerCase();return n.startsWith(".")?n:`.${n}`}function Iu(e){return e.slice(e.lastIndexOf("/")+1).toLowerCase()}function Au(e,n,t,r){return e.extensions.length===0&&e.families.length===0&&e.names.length===0||n!==""&&e.extensions.includes(n)||t!==null&&e.families.includes(t)?!0:e.names.includes(r)}function Du(e,n){let t=(e.priority??0)-(n.priority??0);return t!==0?t>0:e.id<n.id}function Er(e={}){let n=e.warn??(()=>{}),t=new Map,r=new Set,o=()=>{for(let i of[...r])i()};return{register(i){let a=i?.id;if(typeof a!="string"||a==="")return n("renderer registry: a contribution without an id was refused"),()=>{};if(typeof i.load!="function")return n(`renderer registry: "${a}" has no load(); it was refused`),()=>{};if(t.has(a))return n(`renderer registry: "${a}" is already registered; the first registration stays`),()=>{};t.set(a,{contribution:i,extensions:(i.match?.extensions??[]).map(Nu),families:[...i.match?.families??[]],names:(i.match?.names??[]).map(u=>u.toLowerCase())}),o();let l=!0;return()=>{l&&(l=!1,t.delete(a),o())}},resolve(i){let a=Lu(i.path),l=pt(i.path),u=Iu(i.path),s;for(let c of t.values())i.pageOnly===!0&&c.contribution.pageOnly!==!0||Au(c,a,l,u)&&(s===void 0||Du(c.contribution,s.contribution))&&(s=c);return s?.contribution},snapshot(){return Object.freeze([...t.values()].map(i=>i.contribution))},subscribe(i){return r.add(i),()=>{r.delete(i)}}}}function Is(e,n){let t=e.resolve(n);if(t===void 0)return;let r=new Promise(o=>o(t.load()));return{contribution:t,module:r}}var A=require("react/jsx-runtime"),Xo={zh:{...Ko.zh,"preview.crumbs.unavailable":"\u63D0\u4EA4\u7248\u672C\u4E0E\u5DE5\u4F5C\u533A\u5916\u7684\u8DEF\u5F84\u6CA1\u6709\u540C\u7EA7\u9762\u677F","preview.save":"\u4FDD\u5B58","preview.saving":"\u4FDD\u5B58\u4E2D\u2026","preview.saveFailed":"\u4FDD\u5B58\u5931\u8D25\uFF1A{message}","preview.saveUnavailable":"\u5F53\u524D\u90E8\u7F72\u6CA1\u6709\u63D0\u4F9B\u4FDD\u5B58\u901A\u9053","preview.saveNotReady":"\u6587\u6863\u8FD8\u6CA1\u6709\u8BFB\u53D6\u5B8C\u6210","preview.saveBusy":"\u6B63\u5728\u4FDD\u5B58\uFF0C\u8BF7\u7A0D\u5019","preview.conflict.title":"\u78C1\u76D8\u6587\u4EF6\u5DF2\u53D8\u5316","preview.conflict.hint":"\u4F60\u7684\u8349\u7A3F\u8FD8\u5728\u5185\u5B58\u91CC\uFF0C\u6CA1\u6709\u88AB\u8986\u76D6\u3002","preview.conflict.reload":"\u91CD\u65B0\u8F7D\u5165","preview.conflict.discard":"\u786E\u8BA4\u4E22\u5F03\u8349\u7A3F","preview.conflict.discardedTitle":"\u5DF2\u8F7D\u5165\u78C1\u76D8\u7248\u672C","preview.conflict.discardedHint":"\u88AB\u4E22\u5F03\u7684\u8349\u7A3F\u8FD8\u7559\u5728\u5185\u5B58\u91CC\uFF0C\u53EF\u4EE5\u6062\u590D\u3002","preview.conflict.restore":"\u6062\u590D\u8349\u7A3F","preview.conflict.copy":"\u590D\u5236\u8349\u7A3F","preview.conflict.copied":"\u5DF2\u590D\u5236"},en:{...Ko.en,"preview.crumbs.unavailable":"Commit versions and paths outside the workspace expose no sibling panels","preview.save":"Save","preview.saving":"Saving\u2026","preview.saveFailed":"Save failed: {message}","preview.saveUnavailable":"This deployment exposes no save channel","preview.saveNotReady":"The document has not been read yet","preview.saveBusy":"A save is already running","preview.conflict.title":"The file changed on disk","preview.conflict.hint":"Your draft is still in memory; it was not overwritten.","preview.conflict.reload":"Reload","preview.conflict.discard":"Discard draft","preview.conflict.discardedTitle":"The on-disk version is loaded","preview.conflict.discardedHint":"The discarded draft is still in memory; you can restore it.","preview.conflict.restore":"Restore draft","preview.conflict.copy":"Copy draft","preview.conflict.copied":"Copied"}},Bu=()=>()=>{},As=()=>{},Ou=()=>{};function Yo(e,n,t){switch(e){case"unavailable":return t("preview.saveUnavailable");case"not-ready":case"closed":return t("preview.saveNotReady");case"busy":return t("preview.saveBusy");default:return n===""?e:n}}var Vo={status:"idle"},ju=(bt.get("markdown")?.extensions??[]).filter(e=>e.startsWith(".")&&!/[*?[\]]/u.test(e)),Ds=bn.filter(e=>e.id==="plaintext"||e.disposition==="backlog"),_u=[...new Set(Ds.flatMap(e=>e.extensions).filter(e=>!/[*?[\]]/u.test(e)))],Wu=[...new Set(Ds.flatMap(e=>e.filenames))],zu=-100,$u=-1e3,Bs="builtin.source";function Uo({t:e,revision:n}){return(0,A.jsxs)("div",{className:"fx-empty","data-testid":"fs-preview-unavailable",children:[(0,A.jsx)("strong",{children:e("preview.unavailable.title")}),(0,A.jsx)("span",{children:e(n===void 0?"preview.unavailable.description":"preview.commitUnavailable.description")})]})}function Hu(e){if(e.offset===1)return e.text.split(/\r?\n/u,1)[0]}function Jo({chunk:e,text:n,path:t,offset:r,find:o}){let i=(0,_.useRef)(null),a=(0,_.useRef)(null),l=(0,_.useRef)(n);l.current=n;let u=(0,_.useRef)(r);u.current=r;let[s,c]=(0,_.useState)(!1),p=r===1?n.split(/\r?\n/u,1)[0]:void 0,h=Xn(t,p)?.id??null,w=h!==null&&No(h);return(0,_.useEffect)(()=>{c(!1)},[e,t]),(0,_.useEffect)(()=>{let N=i.current;if(!(e===null||N===null||w))try{let f=e.mountCodePreview(N,{text:n,path:t,offset:r});return a.current=f,()=>{f.destroy(),a.current===f&&(a.current=null)}}catch{c(!0);return}},[e,t,w]),(0,_.useEffect)(()=>{let N=i.current;if(N===null||!w)return;let f=!0,z=null;return Ya(h).then(F=>{if(!(!f||Xn(t,u.current===1?l.current.split(/\r?\n/u,1)[0]:void 0)?.id!==h))try{let x=F.mount(N,{text:l.current,path:t,offset:u.current},h);z=x,a.current?.destroy(),a.current=x}catch{c(!0)}},()=>{f&&c(!0)}),()=>{f=!1,z?.destroy(),a.current===z&&(a.current=null)}},[w,h,t]),(0,_.useEffect)(()=>{a.current?.update(n,r)},[n,r,e]),(0,_.useEffect)(()=>{if(!(o===void 0||s))return o.register({scope:"page",text:()=>l.current,select:(N,f)=>a.current?.revealRange(N,f),clear:()=>a.current?.clearSelection()}),()=>o.register(null)},[o,s]),!s&&(w||e!==null)?(0,A.jsx)("div",{className:"fx-code-host",ref:i,"data-testid":"fs-preview-code","data-renderer":w?h:e?.renderer??"plain"}):(0,A.jsx)("pre",{className:"fx-pre","data-testid":"fs-preview-plain",children:n})}function Ku({page:e,path:n,mode:t}){let r=e?.text??"";return t==="reading"&&Yn(n)?(0,A.jsx)("div",{className:"fx-preview-read","data-testid":"fs-preview-markdown","data-renderer":"fallback",children:mr(r)}):(0,A.jsx)("pre",{className:"fx-pre","data-testid":"fs-preview-plain",children:r})}function Gu(e){function n({page:t,path:r,mode:o,find:i,t:a}){return o==="reading"?(0,A.jsx)("div",{className:"fx-preview-read","data-testid":"fs-preview-markdown","data-renderer":"gfm",children:(0,A.jsx)(e.MarkdownView,{text:t?.text??"",t:a})}):(0,A.jsx)(Jo,{chunk:e,text:t?.text??"",path:r,offset:t?.offset??1,find:i})}return{Body:n,renderer:e.renderer}}function Vu({page:e,find:n}){let t=e?.text??"",r=e?.offset??1,o=t===""?[]:t.replace(/\n$/u,"").split(`
`),i=(0,_.useRef)(t);return i.current=t,(0,_.useEffect)(()=>{if(n!==void 0)return n.register({scope:"page",text:()=>i.current,select:()=>{},clear:()=>{}}),()=>n.register(null)},[n]),(0,A.jsxs)("div",{className:"fx-plaintext","data-testid":"fs-preview-plaintext",children:[(0,A.jsx)("div",{className:"fx-plaintext-gutter","data-testid":"fs-preview-plaintext-gutter","aria-hidden":"true",children:o.map((a,l)=>(0,A.jsx)("span",{children:r+l},l))}),(0,A.jsx)("pre",{className:"fx-plaintext-body",children:t})]})}function qu(){return{renderer:"plaintext",Body:Vu}}function Uu(e){function n({page:t,path:r,find:o}){return(0,A.jsx)(Jo,{chunk:e,text:t?.text??"",path:r,offset:t?.offset??1,find:o})}return{Body:n,renderer:e.renderer}}var Xu={Body:({page:e,path:n,find:t})=>(0,A.jsx)(Jo,{chunk:null,text:e?.text??"",path:n,offset:e?.offset??1,find:t}),renderer:"plain"};function Yu({chunk:e,path:n,sessionId:t,files:r,t:o,visible:i,locate:a}){let l=(0,_.useMemo)(()=>{let u=zo(r);return u===void 0||t===void 0||a===void 0?u:async(s,c,p)=>{if(s!==t||c!==n)return u(s,c,p);let g=await a(c,p);return u(s,g?.absolutePath??c,p)}},[r,t,n,a]);return t===void 0||l===void 0?(0,A.jsx)(Uo,{t:o}):(0,A.jsx)(e.FamilyView,{path:n,sessionId:t,readFile:l,t:o,visible:i})}function Ju(e){return{Body:n=>(0,A.jsx)(Yu,{chunk:e,...n}),renderer:e.renderer}}function Mr(){return[{id:"builtin.markdown",label:"Markdown",match:{extensions:[...ju]},priority:0,pageOnly:!0,load:()=>Io().then(Gu)},{id:"builtin.plaintext",label:"\u7EAF\u6587\u672C",match:{extensions:[..._u],names:[...Wu]},priority:zu,pageOnly:!0,load:()=>Promise.resolve(qu())},{id:Bs,label:"\u6E90\u7801",match:{},priority:$u,pageOnly:!0,load:()=>Io().then(Uu)},...Object.keys(Kt).map(e=>({id:`builtin.family.${e}`,label:e,match:{families:[e]},priority:0,load:()=>Ja(e).then(Ju)}))]}var qo;function Zu(){if(qo!==void 0)return qo;let e=Er();for(let n of Mr())e.register(n);return qo=e,e}function Os({sessionId:e,files:n,path:t,revision:r,git:o,t:i,visible:a=!0,renderers:l,documents:u,locate:s,onOpenPeer:c,initialScroll:p,onScrollChange:g}){let h=(0,_.useMemo)(()=>{let G=r===void 0?Ss(n,e):o===void 0||e===void 0?void 0:Ts(o,e,r);return G===void 0||r!==void 0||s===void 0?G:Rs(G,s)},[n,e,r,o,s]),w=(0,_.useMemo)(()=>r===void 0?zo(n):void 0,[n,r]),P=l??Zu(),N=t===void 0?null:pt(t),f=N!==null,z=r===void 0&&e!==void 0&&w!==void 0?{sessionId:e,readFile:w}:null,[F,B]=(0,_.useState)(null),[x,T]=(0,_.useState)(kt),[C,O]=(0,_.useState)(Vo),[V,re]=(0,_.useState)(0),[S,M]=(0,_.useState)(0),[k,E]=(0,_.useState)(0),[I,$]=(0,_.useState)("reading"),[U,oe]=(0,_.useState)(!1),[De,Z]=(0,_.useState)(!1),[pn,ke]=(0,_.useState)(void 0),[Qe,v]=(0,_.useState)(!1),[W,D]=(0,_.useState)(!1),ie=(0,_.useRef)(null),Ce=(0,_.useRef)(null),he=(0,_.useRef)(void 0),xe=(0,_.useRef)(void 0),Q=(0,_.useSyncExternalStore)(u?.subscribe??Bu,()=>u===void 0||e===void 0||t===void 0?As():u.peek(e,t),As),Fe=u===void 0||e===void 0||t===void 0?void 0:u.find(e,t),ve=t!==void 0&&!f&&Yn(t)&&I==="reading",ne=f?C.status==="ready":x.status==="ready"&&(C.status==="ready"||C.status==="failed"),ee=[t??"",String(ve),C.status,x.status].join("|"),en=Ls({hostRef:ie,reading:ve,ready:ne,visible:a,stamp:ee,...p===void 0?{}:{initial:p},...g===void 0?{}:{onChange:g}}),wn=(0,_.useRef)(p?.offset),mn=(0,_.useRef)(p?.offset??1);(0,_.useEffect)(()=>{if(h===void 0){B(null);return}let G=br({files:h,maxLines:Fo});return B(G),()=>G.close()},[h]),(0,_.useEffect)(()=>{if(F===null){T(kt);return}return T(F.getSnapshot()),F.subscribe(()=>T(F.getSnapshot()))},[F]),(0,_.useEffect)(()=>{F===null||t===void 0||N!==null||F.open(t,wn.current)},[F,t,N]),(0,_.useEffect)(()=>{f||x.path!==t||x.status!=="ready"||mn.current!==x.offset&&(mn.current=x.offset,en.rememberOffset(x.offset),en.resetSurface())},[f,t,x.status,x.offset,x.path,en]),(0,_.useEffect)(()=>{if(!f||t===void 0||s===void 0){ke(void 0);return}let G=new AbortController,Se=!0;return(async()=>{let rn=await s(t,G.signal);Se&&!G.signal.aborted&&ke(rn?.absolutePath)})(),()=>{Se=!1,G.abort()}},[f,t,s]),(0,_.useEffect)(()=>{$("reading"),oe(!1),v(!1)},[t]),(0,_.useEffect)(()=>()=>{he.current!==void 0&&clearTimeout(he.current),xe.current!==void 0&&clearTimeout(xe.current)},[]),(0,_.useEffect)(()=>{Q?.conflict!==!0&&(Z(!1),v(!1),xe.current!==void 0&&clearTimeout(xe.current))},[Q?.conflict]),(0,_.useEffect)(()=>P.subscribe(()=>re(G=>G+1)),[P]);let jn=x.path===t?Hu(x):void 0,gn=jn===void 0||jn===""?void 0:jn,tt=x.path===t&&(x.status==="ready"||x.status==="failed");if((0,_.useEffect)(()=>{if(t===void 0){O(Vo);return}let G=r!==void 0;if(!/[^/]\.[^/]+$/u.test(t)&&!tt)return;let rn=P.resolve({path:t,pageOnly:G}),on=Xn(t,gn);if(rn!==void 0&&rn.id===Bs&&on!==null&&No(on.id)){O({status:"ready",contribution:rn,module:Xu});return}let ae=Is(P,{path:t,pageOnly:G});if(ae===void 0){O(Vo);return}let{contribution:Ve}=ae,$n=!0;return O(Le=>Le.status==="ready"&&Le.contribution.id===Ve.id?Le:{status:"loading",contribution:Ve}),ae.module.then(Le=>{$n&&O({status:"ready",contribution:Ve,module:Le})},Le=>{$n&&O({status:"failed",contribution:Ve,failure:ln(Le)})}),()=>{$n=!1}},[P,t,r,V,S,gn,tt]),t===void 0)return(0,A.jsx)("section",{className:"fx-preview","data-testid":"fs-preview","data-state":"empty",children:(0,A.jsxs)("div",{className:"fx-empty fx-preview-empty","data-testid":"fs-preview-empty",children:[(0,A.jsx)("strong",{children:i("preview.empty.title")}),(0,A.jsx)("span",{children:i("preview.empty.description")})]})});let _n=f&&r!==void 0,be=kr(x),we=x.linkPath??t,de=f?pn:x.linkTarget,H=r===void 0&&e!==void 0&&n!==void 0&&c!==void 0&&!sn(we),je=!f&&Yn(t),Wn=f?!_n&&z!==null&&C.status!=="ready"&&C.status!=="failed":x.status==="loading",Xe=x.status==="ready",Sn=je&&I==="reading",nn=f?_n||z===null?"unavailable":C.status==="failed"?"failed":C.status==="ready"?"ready":"loading":x.status,Ft=C.status==="ready"?C.module.renderer??C.contribution.id:f?"pending":Sn?"fallback":"plain",He=(0,_.useMemo)(()=>rs(()=>ie.current),[]),rt=(0,_.useMemo)(()=>()=>Ce.current??He,[He]),ot=(0,_.useMemo)(()=>({register:G=>{Ce.current=G===null?null:ts(G),E(Se=>Se+1)},invalidate:()=>E(G=>G+1)}),[]),it=[we,String(I),x.offset,x.text.length,Ft,String(k)].join("|"),Ke=!f&&Xe,Lt={path:de??t,sessionId:e,files:n,t:i,visible:a,mode:I,...f?{}:{page:{text:x.text,offset:x.offset}},...s===void 0?{}:{locate:s},...Ke?{find:ot}:{}},Be=()=>{Ln(de??we).then(G=>{G&&(oe(!0),he.current!==void 0&&clearTimeout(he.current),he.current=setTimeout(()=>oe(!1),1400))})},at=()=>{let G=Fe?.copyDraft();G!==void 0&&Ln(G).then(Se=>{Se&&(Z(!0),xe.current!==void 0&&clearTimeout(xe.current),xe.current=setTimeout(()=>Z(!1),1400))})},zn=Q?.error,Nt=zn!=null&&Q?.conflict!==!0,tn=Q?.conflict===!0,Ge=Q?.discarded??null,Rn=!tn&&Ge!==null&&Q?.dirty!==!0&&Ge!==Q?.text,Ee;if(f){let G=C.status==="ready"?C.module.Body:void 0;Ee=_n?(0,A.jsxs)("div",{className:"fx-empty","data-testid":"fs-preview-commit-binary",children:[(0,A.jsx)("strong",{children:i("preview.commitBinary.title")}),(0,A.jsx)("span",{children:i("preview.commitBinary.description")})]}):z===null?(0,A.jsx)(Uo,{t:i,revision:r}):C.status==="failed"?(0,A.jsx)(Oo,{failure:C.failure,t:i,onRetry:()=>M(Se=>Se+1)}):G===void 0?(0,A.jsx)(jo,{t:i}):(0,A.jsx)(G,{...Lt})}else if(h===void 0)Ee=(0,A.jsx)(Uo,{t:i,revision:r});else if(x.status==="failed")Ee=(0,A.jsx)(Oo,{failure:x.failure??{kind:"unknown",code:"",message:""},t:i,onRetry:()=>{F?.retry()}});else if(!Xe)Ee=(0,A.jsx)(jo,{t:i});else{let G=C.status==="ready"?C.module.Body:Ku;Ee=(0,A.jsx)(G,{...Lt})}return(0,A.jsxs)("section",{className:"fx-preview","data-testid":"fs-preview","data-state":nn,"data-mode":f?"binary":Sn?"reading":"code","data-renderer":Ft,children:[(0,A.jsxs)("header",{className:"fx-preview-bar",children:[(0,A.jsxs)("div",{className:"fx-preview-path",title:de===void 0?we:`${we} \u2192 ${de}`,"data-testid":"fs-preview-path",...de===void 0?{}:{"data-link":"followed"},children:[(0,A.jsx)(Es,{path:we,sessionId:e,files:n,t:i,interactive:H,unavailableReason:i("preview.crumbs.unavailable"),onOpenPeer:c??Ou}),de===void 0?null:(0,A.jsxs)("span",{className:"fx-preview-link","data-testid":"fs-preview-link-target",children:[" \u2192 ",de]})]}),f?null:(0,A.jsxs)("span",{className:"fx-preview-range","data-testid":"fs-preview-range",title:i("preview.range"),children:[be.range,be.range==="\u2014"?null:(0,A.jsxs)(A.Fragment,{children:[" ",i("preview.lines")]}),be.total===void 0?null:(0,A.jsxs)("span",{className:"fx-preview-total",children:[" / ",be.total," ",i("preview.lines")]})]}),(0,A.jsxs)("div",{className:"fx-preview-actions",children:[Q===void 0?null:(0,A.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-save",disabled:!Q.dirty||Q.saving||Q.status!=="ready",onClick:()=>{Fe?.save()},children:Q.saving?i("preview.saving"):i("preview.save")}),je?(0,A.jsx)("button",{type:"button",className:"fx-pbtn",onClick:()=>$(G=>G==="reading"?"source":"reading"),"data-testid":"fs-preview-mode",children:i(I==="reading"?"preview.source":"preview.reading")}):null,f?null:(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("button",{type:"button",className:"fx-pbtn",disabled:!Xe||Wn||x.offset<=1,onClick:()=>{F?.prev()},"data-testid":"fs-preview-prev",children:i("preview.prev")}),(0,A.jsx)("button",{type:"button",className:"fx-pbtn",disabled:!Xe||Wn||x.eof,onClick:()=>{F?.next()},"data-testid":"fs-preview-next",children:i("preview.next")})]}),Ke?(0,A.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-find","data-open":W?"true":"false",title:i("preview.find"),"aria-label":i("preview.find"),"aria-pressed":W,onClick:()=>D(G=>!G),children:i("preview.find")}):null,(0,A.jsx)("button",{type:"button",className:"fx-pbtn",onClick:Be,"data-testid":"fs-preview-copy",children:i(U?"preview.copied":"preview.copyPath")}),Wn?(0,A.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}):null]})]}),W&&Ke?(0,A.jsx)(os,{t:i,surface:rt,stamp:it,onClose:()=>D(!1)}):null,x.source==="first-parent"?(0,A.jsx)("div",{className:"fx-preview-notice","data-testid":"fs-preview-deleted",children:i("preview.deletedCommit")}):null,tn||Rn?(0,A.jsxs)("div",{className:"fx-conflict",role:"alert","data-testid":"fs-preview-conflict","data-state":tn?"conflict":"discarded",children:[(0,A.jsx)("strong",{children:i(tn?"preview.conflict.title":"preview.conflict.discardedTitle")}),(0,A.jsx)("span",{className:"fx-conflict-hint",children:i(tn?"preview.conflict.hint":"preview.conflict.discardedHint")}),(0,A.jsx)("span",{className:"fx-spacer"}),tn?(0,A.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-conflict-reload","data-confirm":Qe?"discard":void 0,onClick:()=>{if(!Qe&&Q?.dirty===!0){v(!0);return}v(!1),Fe?.reload({force:!0})},children:i(Qe?"preview.conflict.discard":"preview.conflict.reload")}):null,Rn?(0,A.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-conflict-restore",onClick:()=>{Ge!==null&&Fe?.setDraft(Ge)},children:i("preview.conflict.restore")}):null,tn?(0,A.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-conflict-copy",onClick:at,children:i(De?"preview.conflict.copied":"preview.conflict.copy")}):null]}):null,Nt?(0,A.jsx)("div",{className:"fx-save-error",role:"alert","data-testid":"fs-preview-save-error",children:i("preview.saveFailed").replace("{message}",Yo(zn?.code??"io-error",zn?.message??"",i))}):null,(0,A.jsx)("div",{className:"fx-preview-body","data-scroll":Sn?"y":"none",ref:ie,children:Ee})]})}var js="dsh-fs-explorer-styles",Qu=`
.fx-root {
  /* The name card, the bookmark picker and the management menu are positioned
     against this panel. Without a containing block here they resolve against
     whatever positioned ancestor the host happens to provide, which is not
     something this package can rely on. */
  position: relative;
  --fx-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  --fx-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  /* The host's own axes: body text for the interface, code size for monospace
     text. Both keep the design baseline as their fallback so a host that
     writes neither still gets the sizes this panel shipped with. */
  --fx-fs: var(--dsh-content-font-size, 14px);
  --fx-fs-code: var(--dsh-code-font-size, 11px);
  /* The one row height the virtual window and this sheet share; the floor
     keeps a row clickable below the design baseline, matching the TS helper. */
  --fx-row-h: max(22px, calc(var(--fx-fs) * 1.5714));
  --fx-indent: 12px;
  --fx-text: var(--dsw-alias-label-primary, inherit);
  --fx-text-2: var(--dsw-alias-label-secondary, inherit);
  --fx-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
  --fx-border: var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent));
  --fx-border-soft: var(--dsw-alias-border-l1, color-mix(in srgb, currentColor 10%, transparent));
  --fx-panel: var(--dsw-alias-bg-layer-1, transparent);
  --fx-panel-2: var(--dsw-alias-bg-layer-2, transparent);
  --fx-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent));
  --fx-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, currentColor 12%, transparent));
  --fx-accent: var(--dsw-alias-brand-primary, currentColor);
  --fx-code: var(--dsw-alias-state-business-primary, currentColor);
  --fx-markdown: color-mix(in oklab, var(--dsw-alias-state-business-primary, currentColor) 52%, var(--dsw-alias-state-success-primary, currentColor));
  --fx-data: var(--dsw-alias-state-warn-primary, currentColor);
  --fx-image: color-mix(in oklab, var(--dsw-alias-state-business-primary, currentColor) 42%, var(--dsw-alias-state-error-primary, currentColor));
  --fx-style: var(--dsw-alias-state-error-primary, currentColor);
  --fx-config: var(--dsw-alias-label-secondary, currentColor);
  --fx-archive: color-mix(in oklab, var(--dsw-alias-state-warn-primary, currentColor) 55%, var(--dsw-alias-state-error-primary, currentColor));
  --fx-folder: var(--dsw-alias-state-business-primary, currentColor);
  --fx-file: var(--dsw-alias-label-tertiary, currentColor);
  --fx-tag-submodule: var(--dsw-alias-state-business-primary, currentColor);
  --fx-tag-package: var(--dsw-alias-state-warn-primary, currentColor);
  --fx-modified: var(--dsw-alias-state-warn-primary, currentColor);
  --fx-added: var(--dsw-alias-state-success-primary, currentColor);
  --fx-deleted: var(--dsw-alias-state-error-primary, currentColor);
  --fx-untracked: var(--dsw-alias-state-business-primary, currentColor);
  --fx-renamed: color-mix(in oklab, var(--dsw-alias-state-business-primary, currentColor) 55%, var(--dsw-alias-state-success-primary, currentColor));
  --fx-conflicted: color-mix(in oklab, var(--dsw-alias-state-error-primary, currentColor) 58%, var(--dsw-alias-state-business-primary, currentColor));
  --fx-syn-keyword: var(--dsw-alias-state-business-primary, currentColor);
  --fx-syn-string: var(--dsw-alias-state-success-primary, currentColor);
  --fx-syn-number: var(--dsw-alias-state-warn-primary, currentColor);
  --fx-syn-comment: var(--fx-caption);
  --fx-syn-function: color-mix(in oklab, var(--fx-accent) 65%, var(--dsw-alias-state-success-primary, currentColor));
  --fx-syn-type: var(--dsw-alias-state-error-primary, currentColor);
  --fx-syn-property: var(--dsw-alias-label-secondary, currentColor);
  --fx-syn-heading: var(--fx-text);
  --fx-syn-link: var(--fx-accent);
  --fx-syn-invalid: var(--dsw-alias-state-error-primary, currentColor);
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  align-self: stretch;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  overflow: hidden;
  color: var(--fx-text);
  background: var(--dsw-alias-bg-base, transparent);
  font-family: var(--fx-font);
  font-size: calc(var(--fx-fs) * 0.8571);
  line-height: 1.45;
  padding-bottom: calc(var(--dsh-composer-height, 140px) + 12px);
}

.fx-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  min-height: calc(var(--fx-fs) * 2.7143);
  padding: 6px 12px;
  border-bottom: 1px solid var(--fx-border-soft);
}
.fx-head-icon { display: inline-flex; color: var(--fx-folder); flex: none; }
.fx-title { margin: 0; font-size: calc(var(--fx-fs) * 0.9286); font-weight: 600; white-space: nowrap; }
.fx-scope {
  display: inline-flex;
  align-items: center;
  height: calc(var(--fx-fs-code) * 1.6364);
  padding: 0 7px;
  border: 1px solid var(--fx-border);
  border-radius: 999px;
  color: var(--fx-caption);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.9545);
  white-space: nowrap;
  flex: none;
}

/* The bookmark bar takes the header's elastic middle. It scrolls horizontally
   rather than wrapping, because a second row would change the header's height
   and push the whole panel down when a reader adds one bookmark too many. The
   scrollbar is hidden for the same reason: a 38px header has no room for one. */
.fx-bookmarks {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 2px;
  overflow-x: auto;
  scrollbar-width: none;
}
.fx-bookmarks::-webkit-scrollbar { display: none; }
.fx-bookmark {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  height: calc(var(--fx-fs) * 1.7143);
  max-width: 160px;
  padding: 0 8px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--fx-text-2);
  font: inherit;
  font-size: calc(var(--fx-fs) * 0.8214);
  white-space: nowrap;
  cursor: pointer;
}
.fx-bookmark:hover { background: var(--fx-hover); color: var(--fx-text); }
.fx-bookmark:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -1px; }
.fx-bookmark[aria-expanded="true"] { background: var(--fx-active); color: var(--fx-text); }
.fx-bookmark-name { overflow: hidden; text-overflow: ellipsis; }
.fx-bookmark-chevron { display: inline-flex; color: var(--fx-caption); flex: none; }
.fx-bookmark-empty { color: var(--fx-caption); font-size: calc(var(--fx-fs) * 0.7857); white-space: nowrap; }

/* Flyouts are fixed and placed from the chip's own rect: .fx-root sets
   overflow: hidden, so an absolutely positioned card would be clipped at the
   panel edge. The nested card hangs off its parent row instead. */
.fx-bookmark-flyout {
  position: fixed;
  z-index: 70;
  min-width: 180px;
  max-width: 280px;
  max-height: 60vh;
  overflow-y: auto;
  padding: 4px;
  border: 1px solid var(--fx-border);
  border-radius: 8px;
  /* A floating card sits on the host's top layer, not the panel's own layer:
     skins that make the workspace translucent (layer-1 / layer-2 with alpha)
     keep layer-3 opaque so raised surfaces still read as solid. */
  background: var(--dsw-alias-bg-layer-3, var(--fx-panel-2));
  box-shadow: 0 10px 28px color-mix(in srgb, currentColor 18%, transparent);
  display: flex;
  flex-direction: column;
  gap: 1px;
  font-family: var(--fx-font);
  font-size: calc(var(--fx-fs) * 0.8571);
}
/* A nested card is fixed and placed from its own row's rect, exactly like the
   first level: the inline px coordinates are the whole position, so there is no
   percentage offset to keep in sync. */
.fx-bookmark-flyout-sub { position: fixed; }
.fx-bookmark-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 5px 8px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--fx-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.fx-bookmark-item:hover:not(:disabled) { background: var(--fx-hover); }
.fx-bookmark-item:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -1px; }
.fx-bookmark-item:disabled { color: var(--fx-caption); cursor: default; }
.fx-bookmark-item[aria-disabled="true"] { color: var(--fx-caption); }
.fx-bookmark-new { border-top: 1px solid var(--fx-border-soft); border-radius: 0 0 5px 5px; color: var(--fx-text-2); }

/* A chip and its management button share one slot, so the button can sit beside
   the chip without becoming a second navigation target. */
.fx-bookmark-slot { position: relative; display: inline-flex; align-items: center; flex: none; }
.fx-bookmark-slot[data-dragging="true"] { opacity: 0.45; }
.fx-bookmark-item-wrap { position: relative; display: flex; align-items: center; }
.fx-bookmark-manage {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--fx-fs) * 1.2857);
  height: calc(var(--fx-fs) * 1.2857);
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--fx-caption);
  font: inherit;
  font-size: calc(var(--fx-fs) * 0.8571);
  line-height: 1;
  cursor: pointer;
  opacity: 0;
}
.fx-bookmark-slot:hover .fx-bookmark-manage,
.fx-bookmark-slot:focus-within .fx-bookmark-manage,
.fx-bookmark-item-wrap:hover .fx-bookmark-manage,
.fx-bookmark-item-wrap:focus-within .fx-bookmark-manage { opacity: 1; }
.fx-bookmark-manage:hover { background: var(--fx-hover); color: var(--fx-text); }
.fx-bookmark-manage:focus-visible { opacity: 1; outline: 2px solid var(--fx-accent); outline-offset: -1px; }

/* The management menu is fixed and placed from its button's rect, for the same
   reason the flyouts are: the header clips its overflow. */
.fx-bookmark-manage-menu {
  position: fixed; z-index: 75; min-width: 150px; padding: 4px; border: 1px solid var(--fx-border); border-radius: 8px; background: var(--dsw-alias-bg-layer-3, var(--fx-panel-2)); box-shadow: 0 10px 28px color-mix(in srgb, currentColor 18%, transparent); display: flex; flex-direction: column; gap: 1px; font-family: var(--fx-font); font-size: calc(var(--fx-fs) * 0.8571); }

/* The destination picker: one card, one level at a time. */
.fx-bookmark-picker {
  position: absolute; z-index: 65; top: calc(var(--fx-fs) * 3.1429); left: 12px; width: 280px; max-height: 60vh; overflow-y: auto; padding: 10px; border: 1px solid var(--fx-border); border-radius: 8px; background: var(--dsw-alias-bg-layer-3, var(--fx-panel-2)); box-shadow: 0 10px 28px color-mix(in srgb, currentColor 18%, transparent); display: flex; flex-direction: column; gap: 8px; font-family: var(--fx-font); font-size: calc(var(--fx-fs) * 0.8571); }
.fx-bookmark-picker-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.fx-bookmark-picker-head strong { font-size: calc(var(--fx-fs) * 0.8571); font-weight: 600; }
.fx-bookmark-picker-target { color: var(--fx-caption); font-size: calc(var(--fx-fs) * 0.7857); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fx-bookmark-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; }
.fx-bookmark-crumb {
  padding: 2px 6px; border: 0; border-radius: 4px; background: transparent; color: var(--fx-text-2); font: inherit; font-size: calc(var(--fx-fs) * 0.7857); cursor: pointer; }
.fx-bookmark-crumb:hover { background: var(--fx-hover); color: var(--fx-text); }
.fx-bookmark-crumb + .fx-bookmark-crumb::before { content: "/"; color: var(--fx-caption); margin-right: 4px; }
.fx-bookmark-picker-list {
  display: flex; flex-direction: column; gap: 1px; max-height: 30vh; overflow-y: auto; padding: 2px 0; border-top: 1px solid var(--fx-border-soft); border-bottom: 1px solid var(--fx-border-soft); }
.fx-bookmark-picker-actions { display: flex; justify-content: flex-end; gap: 6px; }
.fx-head-meta {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  color: var(--fx-caption);
  font-size: calc(var(--fx-fs) * 0.7857);
  font-variant-numeric: tabular-nums;
}
.fx-head-meta b { color: var(--fx-text-2); font-weight: 600; }

/* The no-primitives fallback for one transient sentence about what the last
   action did; hosts with the primitive kit see the host toast instead. It sits
   between the header and the panes rather than floating over them: a floating
   toast would cover the tree row the reader just acted on, which is exactly
   what they are looking at. */
.fx-notice {
  flex: none;
  padding: 4px 12px;
  border-bottom: 1px solid var(--fx-border-soft);
  background: var(--fx-panel-2);
  color: var(--fx-text-2);
  font-size: calc(var(--fx-fs) * 0.7857);
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.fx-notice[data-tone="ok"] { color: var(--dsw-alias-state-success-primary, var(--fx-text-2)); }
.fx-notice[data-tone="error"] { color: var(--dsw-alias-state-error-primary, var(--fx-text-2)); }

/* The host toast's own fill reads the --dsw-alias-toast-bg token, which the
   running skin keeps translucent: the ASCII scene bleeds through and the
   sentence competes with the background it floats over. Pin the alpha to 1 so
   the card reads as a solid surface; the token stays the single source of the
   hue, so light and dark themes and future skin retunes still flow through.
   The inline --dsh-toast-hold variable is the component's own marker (it sets
   the hold per occurrence), which targets its portal without a hashed class
   name or a global token override. */
div[role="alert"][style*="--dsh-toast-hold"] {
  background: rgb(from var(--dsw-alias-toast-bg, Canvas) r g b / 1);
}

/* The context menu's own card, used only when the host seeds no primitive kit.
   The host's Menu brings its own material; this exists so right-click still
   works on a host that has none, not as a second menu design. */
.fx-menu {
  position: fixed;
  z-index: 60;
  min-width: 168px;
  padding: 4px;
  border: 1px solid var(--fx-border);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-3, var(--fx-panel-2));
  box-shadow: 0 8px 24px color-mix(in srgb, currentColor 16%, transparent);
  color: var(--fx-text);
  font-family: var(--fx-font);
  font-size: calc(var(--fx-fs) * 0.8571);
}
.fx-menu-sub {
  position: absolute;
  left: 100%;
  top: -5px;
  margin-left: 2px;
}
.fx-menu-item-wrap { position: relative; }
.fx-menu-item {
  display: block;
  width: 100%;
  padding: 5px 10px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.fx-menu-item:hover:not(:disabled) { background: var(--fx-hover); }
.fx-menu-item:disabled { color: var(--fx-caption); cursor: default; }
.fx-menu-item[aria-disabled="true"] { color: var(--fx-caption); }
.fx-menu-item[aria-haspopup="menu"]::after { content: " \u203A"; float: right; color: var(--fx-caption); }
/* The reason a row cannot run, shown on the row itself: the host Menu's data rows
   have no disabledReason, and a greyed row with no explanation reads as broken. */
.fx-menu-reason { display: block; color: var(--fx-caption); font-size: calc(var(--fx-fs) * 0.7857); line-height: 1.4; }

/* The name card. Anchored to the tree rather than centered on the page: the
   reader right-clicked a row, and a modal would take the tree away at exactly
   the moment they need to see which directory they are creating in. */
.fx-name-prompt {
  position: absolute;
  z-index: 55;
  top: calc(var(--fx-fs) * 3.1429);
  left: 12px;
  width: 268px;
  padding: 10px;
  border: 1px solid var(--fx-border);
  border-radius: 8px;
  /* A floating card sits on the host's top layer, not the panel's own layer:
     skins that make the workspace translucent (layer-1 / layer-2 with alpha)
     keep layer-3 opaque so raised surfaces still read as solid. */
  background: var(--dsw-alias-bg-layer-3, var(--fx-panel-2));
  box-shadow: 0 10px 28px color-mix(in srgb, currentColor 18%, transparent);
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: var(--fx-font);
  font-size: calc(var(--fx-fs) * 0.8571);
}
.fx-name-prompt-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.fx-name-prompt-head strong { font-size: calc(var(--fx-fs) * 0.8571); font-weight: 600; }
.fx-name-prompt-parent {
  color: var(--fx-caption);
  font-size: calc(var(--fx-fs) * 0.7857);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fx-name-input {
  width: 100%;
  box-sizing: border-box;
  padding: 5px 8px;
  border: 1px solid var(--fx-border);
  border-radius: 6px;
  background: var(--dsw-alias-bg-base, transparent);
  color: var(--fx-text);
  font: inherit;
}
.fx-name-input:focus { outline: 2px solid var(--fx-accent); outline-offset: -1px; }
.fx-name-input[aria-invalid="true"] { border-color: var(--dsw-alias-state-error-primary, var(--fx-border)); }
.fx-name-prompt-error { color: var(--dsw-alias-state-error-primary, var(--fx-text-2)); font-size: calc(var(--fx-fs) * 0.7857); line-height: 1.4; }
.fx-name-prompt-actions { display: flex; justify-content: flex-end; gap: 6px; }
.fx-btn-text, .fx-btn-primary { width: auto; padding: 0 10px; height: calc(var(--fx-fs) * 1.7143); }
.fx-btn-primary {
  border-color: var(--fx-accent);
  background: var(--fx-accent);
  color: var(--dsw-alias-bg-base, #fff);
}
.fx-btn-primary:disabled, .fx-btn-text:disabled { opacity: 0.55; cursor: default; }
.fx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: calc(var(--fx-fs) * 1.7143);
  padding: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--fx-text-2);
  font: inherit;
  cursor: pointer;
}
.fx-btn:hover:not(:disabled) { background: var(--fx-hover); color: var(--fx-text); border-color: var(--fx-border-soft); }
.fx-btn:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -2px; }
.fx-btn:disabled { opacity: .4; cursor: default; }
/* The ignored-entries toggle in its "rows are hidden" state: the glyph already
   carries the strike-through, so the button only steps back to read as off. */
.fx-btn[data-on="false"] { opacity: .6; }
.fx-btn[data-on="false"]:hover:not(:disabled) { opacity: 1; }

.fx-main { display: flex; flex-direction: row; flex: 1; min-height: 0; }
.fx-tree-pane {
  display: flex;
  flex-direction: column;
  /* A user-dragged width arrives as the --fx-tree-width inline variable; the
     fallback keeps the shipped fluid clamp for everyone who never dragged. */
  flex: 0 0 var(--fx-tree-width, clamp(220px, 34%, 380px));
  min-width: 0;
  min-height: 0;
  border-right: 1px solid var(--fx-border-soft);
}
/* The tree's search bar lives in the pane, above the scroller and outside it:
   the scroller owns the tree's key handler and its prefix jump, so an input
   nested there would lose every typed letter to the typeahead. */
.fx-search {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  min-height: calc(var(--fx-fs) * 2.1429);
  padding: 0 8px;
  border-bottom: 1px solid var(--fx-border-soft);
}
.fx-search-input {
  flex: 1 1 auto;
  min-width: 0;
  height: calc(var(--fx-fs) * 1.5714);
  padding: 0 6px;
  border: 1px solid var(--fx-border-soft);
  border-radius: 5px;
  background: transparent;
  color: var(--fx-text);
  font: inherit;
  font-size: calc(var(--fx-fs) * 0.8571);
  outline: none;
}
.fx-search-input:focus-visible { border-color: var(--fx-accent); }
.fx-search-input::-webkit-search-cancel-button { display: none; }
.fx-search-scope {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  height: calc(var(--fx-fs-code) * 1.4545);
  padding: 0 5px;
  border-radius: 4px;
  background: color-mix(in oklab, currentColor 10%, transparent);
  color: var(--fx-caption);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.8636);
  white-space: nowrap;
}
/* The fallback answers a strictly smaller question than the reader asked, so it
   is the one state that gets a warning tone rather than the neutral one. */
.fx-search-scope[data-origin="loaded"] { color: var(--fx-modified); }
.fx-search-count {
  flex: none;
  color: var(--fx-caption);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.9545);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.fx-search-count[data-state="empty"] { color: var(--fx-modified); }
.fx-pane-handle {
  position: relative;
  z-index: 1;
  flex: 0 0 6px;
  /* Centre the hit zone on the tree pane's border so the grabbable band sits
     on the line the eye follows, half of it overlapping the pane. */
  margin-left: -3px;
  cursor: col-resize;
  touch-action: none;
}
.fx-pane-handle::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  transform: translateX(-.5px);
  background: var(--fx-accent);
  opacity: 0;
}
.fx-pane-handle:hover::before { opacity: .55; }
/* The handle is 6px wide, so the default focus ring collapses into noise;
   the keyboard focus reuses the hover line instead. */
.fx-pane-handle:focus-visible { outline: none; }
.fx-pane-handle:focus-visible::before { opacity: .55; }
/* Applied to the document body while a drag is live: no text selection under a
   moving pointer and a stable cursor wherever it travels. */
body.fx-pane-resizing { user-select: none; cursor: col-resize; }
.fx-editor {
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
}
.fx-tabs {
  display: flex;
  align-items: stretch;
  flex: none;
  height: calc(var(--fx-fs) * 2.2857);
  overflow-x: auto;
  overflow-y: hidden;
  border-bottom: 1px solid var(--fx-border-soft);
  scrollbar-width: none;
}
.fx-tabs::-webkit-scrollbar { display: none; }
.fx-tab {
  position: relative;
  display: flex;
  align-items: center;
  flex: none;
  max-width: 220px;
  border-right: 1px solid var(--fx-border-soft);
  color: var(--fx-caption);
}
.fx-tab:hover { background: var(--fx-hover); }
.fx-tab[data-active="true"] { background: var(--fx-panel-2); color: var(--fx-text); }
.fx-tab[data-active="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  background: var(--fx-accent);
}
.fx-tab-main {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 100%;
  padding: 0 2px 0 10px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: calc(var(--fx-fs) * 0.7857);
  cursor: pointer;
}
.fx-tab-main:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -2px; }
.fx-tab-badge { width: 16px; height: 14px; }
.fx-tab-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fx-tab-rev {
  flex: none;
  padding: 0 3px;
  border: 1px solid var(--fx-border-soft);
  border-radius: 4px;
  color: var(--fx-caption);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.8182);
  line-height: calc(var(--fx-fs-code) * 1.1818);
}
/* The unsaved dot sits where an editor puts it: after the caption, before the
   close button, so sweeping for the close target does not land on it. */
.fx-tab-dirty {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--fx-modified);
}
.fx-tab-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: calc(var(--fx-fs) * 1.2857);
  height: calc(var(--fx-fs) * 1.2857);
  margin-right: 4px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--fx-caption);
  font: inherit;
  font-size: var(--fx-fs);
  line-height: 1;
  cursor: pointer;
  opacity: 0;
}
.fx-tab:hover .fx-tab-close,
.fx-tab[data-active="true"] .fx-tab-close,
.fx-tab-close:focus-visible { opacity: 1; }
.fx-tab-close:hover { background: var(--fx-active); color: var(--fx-text); }
.fx-tab-close:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -1px; }
.fx-editor-body {
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
}
.fx-panel {
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
}
.fx-panel[hidden] { display: none; }
.fx-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  /* The keyboard cursor lives here, so the container itself must not grow a
     second ring on top of the row it already outlines. */
  outline: none;
  overscroll-behavior: contain;
  padding: 4px 0;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l2, color-mix(in srgb, currentColor 22%, transparent)) transparent;
}
.fx-scroll::-webkit-scrollbar { width: 10px; height: 10px; }
.fx-scroll::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l2, color-mix(in srgb, currentColor 22%, transparent));
  border-radius: 999px;
  border: 3px solid transparent;
  background-clip: padding-box;
}
.fx-scroll::-webkit-scrollbar-thumb:hover {
  background: var(--dsw-alias-scrollbar-hover-l2, color-mix(in srgb, currentColor 34%, transparent));
  background-clip: padding-box;
}
.fx-vlist { position: relative; width: 100%; }

.fx-row {
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  height: var(--fx-row-h);
  padding: 0 8px 0 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--fx-text);
  font: inherit;
  text-align: left;
  white-space: nowrap;
  box-sizing: border-box;
  cursor: pointer;
}
.fx-row:hover { background: var(--fx-hover); }
.fx-row[data-cursor="true"] { outline: 1.5px solid var(--fx-accent); outline-offset: -1.5px; z-index: 1; }
.fx-row:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -2px; z-index: 1; }
.fx-row[data-selected="true"] {
  background: var(--fx-active);
  box-shadow: inset 2px 0 0 var(--fx-accent);
}
/* An ignored entry stays listed but reads as background: dimmed enough to sort
   itself behind tracked files, lifted on hover and on the keyboard cursor so the
   row the reader is on is always legible. Opacity rather than a colour so the
   dimming works on every theme and keeps the row's own status colours. */
.fx-row[data-ignored="true"] { opacity: .55; }
.fx-row[data-ignored="true"]:hover,
.fx-row[data-ignored="true"][data-cursor="true"],
.fx-row[data-ignored="true"][data-selected="true"] { opacity: .8; }
.fx-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex: none;
  color: var(--fx-caption);
  opacity: .75;
  transition: transform .12s ease, opacity .12s ease;
}
.fx-chevron[data-open="true"] { transform: rotate(90deg); }
.fx-chevron[data-visible="false"] { visibility: hidden; }
.fx-row:hover .fx-chevron { opacity: 1; }
${ds}
.fx-row[data-kind="directory"] .fx-name { font-weight: 500; }
.fx-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: calc(var(--fx-fs-code) * 1.2727);
  padding: 0 4px;
  flex: none;
  margin-left: 2px;
  border-radius: 4px;
  background: color-mix(in oklab, currentColor 13%, transparent);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.7727);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
}
.fx-tag[data-tag="submodule"] { color: var(--fx-tag-submodule); }
.fx-tag[data-tag="package"] { color: var(--fx-tag-package); }
.fx-row-fill { flex: 1 1 0; min-width: 4px; }
.fx-tone { color: var(--fx-tone, currentColor); }
.fx-tone[data-tone="warning"] { --fx-tone: var(--fx-modified); }
.fx-tone[data-tone="success"] { --fx-tone: var(--fx-added); }
.fx-tone[data-tone="danger"] { --fx-tone: var(--fx-deleted); }
.fx-tone[data-tone="info"] { --fx-tone: var(--fx-untracked); }
.fx-tone[data-tone="accent"] { --fx-tone: var(--fx-renamed); }
.fx-tone[data-tone="conflict"] { --fx-tone: var(--fx-conflicted); }
.fx-tone[data-tone="neutral"] { --fx-tone: var(--fx-caption); }
.fx-status-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--fx-fs-code) * 1.3636);
  height: calc(var(--fx-fs-code) * 1.3636);
  flex: none;
  margin-left: 2px;
  border-radius: 4px;
  background: color-mix(in oklab, currentColor 15%, transparent);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.8182);
  font-weight: 700;
  line-height: 1;
}
.fx-dir-status {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  margin-left: 2px;
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.9091);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.fx-dir-status::before {
  content: "";
  width: 5px;
  height: 5px;
  flex: none;
  border-radius: 50%;
  background: currentColor;
}
.fx-row[data-status="deleted"] .fx-name { text-decoration: line-through; text-decoration-thickness: 1px; opacity: .75; }
.fx-row[data-status="conflicted"] .fx-name { font-weight: 600; }
.fx-diff {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.9091);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.fx-diff-add { color: var(--fx-added); }
.fx-diff-del { color: var(--fx-deleted); }
.fx-diff-bin { color: var(--fx-caption); }
.fx-size {
  flex: none;
  min-width: 5ch;
  color: var(--fx-caption);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.9091);
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.fx-status {
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  height: var(--fx-row-h);
  padding-right: 8px;
  color: var(--fx-caption);
  font-size: calc(var(--fx-fs) * 0.75);
  white-space: nowrap;
  box-sizing: border-box;
}
.fx-status[data-state="failed"] { color: var(--dsw-alias-state-error-primary, currentColor); }
.fx-status-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.fx-status-note { color: var(--fx-caption); font-family: var(--fx-mono); font-variant-numeric: tabular-nums; }
.fx-spinner {
  width: 10px;
  height: 10px;
  flex: none;
  border: 1.5px solid color-mix(in srgb, currentColor 25%, transparent);
  border-top-color: currentColor;
  border-radius: 50%;
  animation: fx-spin .7s linear infinite;
}
@keyframes fx-spin { to { transform: rotate(360deg); } }
.fx-linkbtn {
  margin-left: 4px;
  padding: 1px 6px;
  border: 1px solid var(--fx-border);
  border-radius: 5px;
  background: transparent;
  color: var(--fx-text-2);
  font: inherit;
  font-size: calc(var(--fx-fs) * 0.75);
  cursor: pointer;
}
.fx-linkbtn:hover { background: var(--fx-hover); color: var(--fx-text); }
.fx-linkbtn:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -2px; }

.fx-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  height: calc(var(--fx-fs) * 1.7143);
  padding: 0 12px;
  border-top: 1px solid var(--fx-border-soft);
  color: var(--fx-caption);
  font-size: calc(var(--fx-fs) * 0.75);
  font-variant-numeric: tabular-nums;
}
.fx-foot b { color: var(--fx-text-2); font-weight: 600; }
.fx-foot .fx-spacer { flex: 1; }
.fx-foot-warn { color: var(--dsw-alias-state-warn-primary, currentColor); }
.fx-foot-git { display: inline-flex; align-items: center; gap: 5px; }
.fx-foot-git[data-state="none"] { color: var(--fx-caption); }
.fx-foot-dot { width: 6px; height: 6px; flex: none; border-radius: 50%; background: currentColor; }
.fx-foot-branch {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--fx-mono);
  white-space: nowrap;
}
.fx-foot-ahead { color: var(--fx-added); }
.fx-foot-behind { color: var(--fx-deleted); }

.fx-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  flex: 1;
  min-height: 140px;
  margin: 12px;
  padding: 18px;
  border: 1px dashed var(--fx-border);
  border-radius: 10px;
  color: var(--fx-text-2);
  text-align: center;
}
.fx-empty strong { color: var(--fx-text); font-size: calc(var(--fx-fs) * 0.9286); font-weight: 600; }
.fx-empty span { color: var(--fx-caption); font-size: calc(var(--fx-fs) * 0.7857); max-width: 46ch; }
.fx-empty .fx-btn { margin-top: 4px; width: auto; padding: 0 10px; border-color: var(--fx-border); }
.fx-editor-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  flex: 1;
  margin: 12px;
  padding: 24px;
  border: 1px dashed var(--fx-border);
  border-radius: 10px;
  color: var(--fx-text-2);
  text-align: center;
}
.fx-editor-glyph { color: var(--fx-folder); opacity: .7; }
.fx-editor-empty strong { color: var(--fx-text); font-size: calc(var(--fx-fs) * 0.9286); font-weight: 600; }
.fx-editor-empty > span { color: var(--fx-caption); font-size: calc(var(--fx-fs) * 0.7857); max-width: 48ch; }
.fx-empty-keys {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin-top: 4px;
}
.fx-kbd {
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.8636);
  line-height: 1.4;
  padding: 1px 5px;
  border: 1px solid var(--fx-border);
  border-radius: 4px;
  background: var(--fx-panel-2);
  color: var(--fx-text-2);
}
.fx-loading {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  padding: 16px;
  color: var(--fx-caption);
  font-size: calc(var(--fx-fs) * 0.7857);
}

.fx-preview {
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
}
.fx-preview-empty { margin: 12px; }
.fx-preview-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  height: calc(var(--fx-fs) * 2.4286);
  padding: 0 10px;
  border-bottom: 1px solid var(--fx-border-soft);
  min-width: 0;
}
/* The crumb row is a block element and the link arrow sits beside it, so this
   container has to be flex: overflow: hidden does nothing on an inline box,
   and the arrow would otherwise wrap onto its own line. */
.fx-preview-path {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--fx-mono);
  font-size: var(--fx-fs-code);
  color: var(--fx-text-2);
}
.fx-preview-link {
  flex: none;
  color: var(--fx-caption);
}
.fx-preview-range {
  flex: none;
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.9545);
  color: var(--fx-caption);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.fx-preview-total { opacity: .7; }
.fx-preview-actions { display: flex; align-items: center; gap: 4px; flex: none; }
.fx-pbtn {
  height: calc(var(--fx-fs) * 1.5714);
  padding: 0 8px;
  border: 1px solid var(--fx-border-soft);
  border-radius: 5px;
  background: transparent;
  color: var(--fx-text-2);
  font: inherit;
  font-size: calc(var(--fx-fs) * 0.75);
  white-space: nowrap;
  cursor: pointer;
}
.fx-pbtn:hover:not(:disabled) { background: var(--fx-hover); color: var(--fx-text); border-color: var(--fx-border); }
.fx-pbtn:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -2px; }
.fx-pbtn:disabled { opacity: .35; cursor: default; }
.fx-pbtn[data-open="true"] { background: var(--fx-active); color: var(--fx-text); border-color: var(--fx-border); }
.fx-preview-notice {
  flex: none;
  padding: 6px 10px;
  border-bottom: 1px solid var(--fx-border-soft);
  color: var(--fx-caption);
  font-size: calc(var(--fx-fs) * 0.75);
}
.fx-conflict {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  min-height: calc(var(--fx-fs) * 2.1429);
  padding: 4px 10px;
  border-bottom: 1px solid var(--fx-border-soft);
  background: color-mix(in oklab, var(--fx-modified) 14%, transparent);
  color: var(--fx-text);
  font-size: calc(var(--fx-fs) * 0.7857);
}
.fx-conflict strong { font-weight: 600; }
.fx-conflict-hint { color: var(--fx-text-2); }
.fx-save-error {
  flex: none;
  padding: 4px 10px;
  border-bottom: 1px solid var(--fx-border-soft);
  color: var(--fx-deleted);
  font-size: calc(var(--fx-fs) * 0.75);
}
.fx-close-confirm {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  min-height: calc(var(--fx-fs) * 2.4286);
  padding: 4px 10px;
  border-bottom: 1px solid var(--fx-border-soft);
  background: var(--fx-panel-2);
  color: var(--fx-text);
  font-size: calc(var(--fx-fs) * 0.7857);
}
.fx-close-confirm-text,
.fx-close-confirm-error {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fx-close-confirm-error { color: var(--fx-deleted); }
.fx-conflict .fx-spacer,
.fx-close-confirm .fx-spacer { flex: 1; }
.fx-preview-body { flex: 1; min-height: 0; position: relative; }
.fx-preview-body[data-scroll="y"] {
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.fx-preview-body[data-scroll="none"] { overflow: hidden; }
/* The find bar sits between the toolbar and the body, so it never covers the
   words it points at; it is not inside the scroller for the same reason. */
.fx-find {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: calc(var(--fx-fs) * 2.1429);
  padding: 0 10px;
  border-bottom: 1px solid var(--fx-border-soft);
}
.fx-find-input {
  flex: 1 1 auto;
  min-width: 0;
  height: calc(var(--fx-fs) * 1.5714);
  padding: 0 6px;
  border: 1px solid var(--fx-border-soft);
  border-radius: 5px;
  background: transparent;
  color: var(--fx-text);
  font: inherit;
  font-size: calc(var(--fx-fs) * 0.8571);
  outline: none;
}
.fx-find-input:focus-visible { border-color: var(--fx-accent); }
.fx-find-input::-webkit-search-cancel-button { display: none; }
.fx-find-count {
  flex: none;
  min-width: 7ch;
  color: var(--fx-caption);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.9545);
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.fx-find-count[data-state="empty"] { color: var(--fx-modified); }
.fx-preview-read { height: 100%; }
.fx-preview-hint {
  max-width: 60ch;
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.9091);
  color: var(--fx-caption);
  overflow-wrap: anywhere;
}
.fx-code-host { height: 100%; min-height: 0; }
.fx-code-host .cm-editor { height: 100%; }
.fx-code-host .cm-editor .cm-line { padding-left: 4px; }
/* The family renderers size themselves against a parent with a definite height,
   and their own stylesheet (claimed by the chunk) only gives the surface
   height: 100% \u2014 so this box is what turns the preview body into that height. */
.fx-family { height: 100%; min-height: 0; display: flex; flex-direction: column; }
.fx-pre {
  margin: 0;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
  padding: 12px 16px 40px;
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 1.0909);
  line-height: 1.55;
  white-space: pre;
  tab-size: 4;
}

/* The plaintext renderer: a gutter and the page, side by side.
   The gutter is a column of numbers that scrolls with the text, so both live in
   one scroll box; the numbers are not selectable, because copying a page should
   give the reader the text and not the line numbers. */
.fx-plaintext {
  display: flex;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  overflow: auto;
  padding: 12px 16px 40px;
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 1.0909);
  line-height: 1.55;
}
.fx-plaintext-gutter {
  flex: none;
  display: flex;
  flex-direction: column;
  padding-right: 10px;
  border-right: 1px solid var(--fx-border-soft);
  color: var(--fx-caption);
  text-align: right;
  user-select: none;
  min-width: 3ch;
}
.fx-plaintext-body {
  margin: 0;
  padding-left: 12px;
  font: inherit;
  white-space: pre;
  tab-size: 4;
  color: var(--fx-text);
}

.fx-md {
  padding: 18px 24px 64px;
  font-size: calc(var(--fx-fs) * 0.9286);
  line-height: 1.72;
  color: var(--fx-text);
  overflow-wrap: anywhere;
}
.fx-md > :first-child { margin-top: 0; }
.fx-md h1, .fx-md h2, .fx-md h3, .fx-md h4, .fx-md h5, .fx-md h6 {
  margin: 1.5em 0 .6em;
  line-height: 1.3;
  font-weight: 600;
}
.fx-md h1 { font-size: 1.55em; padding-bottom: .3em; border-bottom: 1px solid var(--fx-border-soft); }
.fx-md h2 { font-size: 1.3em; }
.fx-md h3 { font-size: 1.12em; }
.fx-md p { margin: .8em 0; }
.fx-md ul, .fx-md ol { margin: .8em 0; padding-left: 1.5em; }
.fx-md li { margin: .25em 0; }
.fx-md li > ul, .fx-md li > ol { margin: .25em 0; }
.fx-md a { color: var(--fx-accent); text-decoration: none; }
.fx-md a:hover { text-decoration: underline; }
.fx-md code {
  font-family: var(--fx-mono);
  font-size: .92em;
}
.fx-md :not(pre) > code {
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, currentColor 9%, transparent);
}
.fx-md pre {
  overflow-x: auto;
  margin: 1em 0;
  padding: 10px 14px;
  border: 1px solid var(--fx-border-soft);
  border-radius: 8px;
  background: var(--fx-panel-2);
  line-height: 1.55;
}
.fx-md pre code { display: block; white-space: pre; }
.fx-md blockquote {
  margin: 1em 0;
  padding: .2em 1em;
  border-left: 3px solid var(--fx-border);
  color: var(--fx-text-2);
}
.fx-md hr { margin: 1.6em 0; border: 0; border-top: 1px solid var(--fx-border-soft); }
.fx-md table { display: block; overflow-x: auto; margin: 1em 0; border-collapse: collapse; }
/* Cells opt out of the body's overflow-wrap: anywhere, which would shrink each
   column's min-content to one character; the table scrolls instead. */
.fx-md th, .fx-md td {
  min-width: 6em;
  padding: 4px 10px;
  border: 1px solid var(--fx-border-soft);
  word-break: normal;
  overflow-wrap: normal;
}
.fx-md th { background: var(--fx-panel-2); font-weight: 600; }
.fx-md img { max-width: 100%; }
.fx-md-img {
  display: inline-flex;
  align-items: center;
  height: calc(var(--fx-fs-code) * 1.8182);
  padding: 0 8px;
  border: 1px solid var(--fx-border-soft);
  border-radius: 5px;
  color: var(--fx-caption);
  font-family: var(--fx-mono);
  font-size: calc(var(--fx-fs-code) * 0.9545);
}
.fx-md input[type="checkbox"] { margin-right: .45em; vertical-align: middle; }

/* A rendered diagram: the picture, then its source behind a toggle. The figure
   is a block of its own so a wide graph scrolls inside the document rather than
   forcing the whole panel sideways. */
.fx-md-diagram {
  margin: 1em 0;
  max-width: 100%;
  overflow-x: auto;
}
.fx-md-diagram svg {
  display: block;
  max-width: 100%;
  height: auto;
}
/* The source while the diagram is pending, and inside the toggle once it is
   drawn: same box as every other fence, so a reader who was looking at code
   keeps looking at the same shape. */
.fx-md-diagram-source {
  overflow-x: auto;
  margin: 1em 0;
  padding: 10px 14px;
  border: 1px solid var(--fx-border-soft);
  border-radius: 8px;
  background: var(--fx-panel-2);
  line-height: 1.55;
}
.fx-md-diagram-source-toggle {
  margin-top: .5em;
  color: var(--fx-caption);
  font-size: .88em;
}
.fx-md-diagram-source-toggle > summary { cursor: pointer; }
.fx-md-diagram-source-toggle .fx-md-diagram-source { margin: .5em 0 0; }
.fx-md-diagram-error {
  margin: .25em 0 1em;
  color: var(--fx-caption);
  font-size: .88em;
}

@media (max-width: 760px) {
  .fx-main { flex-direction: column; }
  .fx-tree-pane {
    flex: 0 0 45%;
    border-right: 0;
    border-bottom: 1px solid var(--fx-border-soft);
  }
  /* Stacked panes have no horizontal split to resize, so the handle and any
     persisted width (the media rule above wins the cascade over the variable)
     both go inert. */
  .fx-pane-handle { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .fx-chevron { transition: none; }
  .fx-spinner { animation-duration: 1.6s; }
}

/* The crumb row replaces one opaque path string, so it must never widen the
   toolbar: every segment ellipsizes and only the file name keeps its width. */
.fx-preview-crumbs {
  display: flex;
  align-items: center;
  gap: 0;
  min-width: 0;
  overflow: hidden;
  font-family: var(--fx-mono);
  font-size: var(--fx-fs-code);
}
.fx-crumb-slot { display: inline-flex; align-items: center; min-width: 0; }
.fx-crumb {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  padding: 1px 3px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--fx-text-2);
  font: inherit;
  font-weight: 400;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}
.fx-crumb[data-file="true"] { flex-shrink: 0; color: var(--fx-text); }
.fx-crumb:hover { background: var(--fx-hover); color: var(--fx-text); }
.fx-crumb:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -1px; }
.fx-preview-crumbs[data-interactive="false"] .fx-crumb { cursor: default; }
.fx-preview-crumbs[data-interactive="false"] .fx-crumb:hover { background: transparent; }
.fx-crumb-sep {
  flex: none;
  padding: 0 2px;
  color: var(--fx-caption);
  user-select: none;
}
.fx-crumb-chevron { flex: none; margin-left: auto; color: var(--fx-caption); }

/* Fixed, not absolute: .fx-root clips its overflow, so an anchored card would
   be cut off at the toolbar's edge. Coordinates come from the crumb's own rect. */
.fx-peers {
  position: fixed;
  z-index: 76;
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 220px;
  max-width: 320px;
  max-height: 300px;
  overflow-y: auto;
  padding: 4px;
  border: 1px solid var(--fx-border);
  border-radius: 8px;
  /* A floating card sits on the host's top layer, not the panel's own layer:
     skins that make the workspace translucent (layer-1 / layer-2 with alpha)
     keep layer-3 opaque so raised surfaces still read as solid. */
  background: var(--dsw-alias-bg-layer-3, var(--fx-panel-2));
  box-shadow: 0 10px 28px color-mix(in srgb, currentColor 18%, transparent);
  font-family: var(--fx-font);
  font-size: calc(var(--fx-fs) * 0.8571);
}
/* Every child of the flyout is flex: none. The card is a column flex box with
   a max-height, so the default shrink factor would flatten the head and the
   status line once the rows overflowed, clipping their own text. */
.fx-peers-head {
  /* Sticky with an opaque fill: the head names the directory being listed, so
     it has to stay readable while the rows scroll under it. The -4px top
     cancels the card's own padding, which the head would otherwise scroll
     away from. */
  position: sticky;
  top: -4px;
  z-index: 1;
  flex: none;
  padding: 4px 8px;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-3, var(--fx-panel-2));
  color: var(--fx-caption);
  font-family: var(--fx-mono);
  font-size: var(--fx-fs-code);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fx-peers-row {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 8px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--fx-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.fx-peers-row:hover { background: var(--fx-hover); }
.fx-peers-row:focus-visible { outline: 2px solid var(--fx-accent); outline-offset: -1px; }
.fx-peers-row[data-current="true"] { background: var(--fx-hover); color: var(--fx-text); }
.fx-peers-row[data-current="true"]::before { content: "\u2713"; flex: none; color: var(--fx-accent); }
.fx-peers-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fx-peers-status { flex: none; padding: 5px 8px; color: var(--fx-caption); }
`;function _s(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${js}"]`)!==null)return()=>{};let t=e.createElement("style");return t.dataset.dshStyle=js,t.textContent=Qu,e.head.appendChild(t),()=>{t.remove()}}var Ws="lionad.fs",ef="@";function Zo(e){let n=e.replace(/\\/gu,"/").trim();for(;n.startsWith("./");)n=n.slice(2);return n.replace(/^\/+/u,"").replace(/\/+$/u,"")}function Fr(e){let n=Zo(e);if(n==="")return"";let t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}function Qo(e){let n=e.kind==="directory"?"/":"";return`@${e.path}${n}`}function zs(e,n,t){let r=Zo(e),o=n.trim()===""?Fr(r):n.trim(),i={path:r,label:o,kind:t},a=Qo(i);return{kind:t==="directory"?"fs.directory":"fs.file",path:r,label:o,clipboardText:a,modelText:a,ref:JSON.stringify(i)}}function ei(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,label:typeof t.label=="string"?t.label:Fr(t.path),kind:t.kind==="directory"?"directory":"file"}}function nf(e){let n=ei(e);return n===void 0?`@${e}`:Qo(n)}function tf(e){let n=ei(e);return n===void 0?`@${e}`:Qo(n)}function $s(e,n){let t={source:Ws,ref:n.ref,label:n.label,clipboardText:n.clipboardText,appearance:n.kind==="fs.directory"?"folder":"file"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.clipboardText,r)?"text":"failed"}function ni(e){if(e===void 0||!e.session)return"noSession";if(!e.insertReference)return"noReference";if(!e.source)return"noReferenceSource"}function Hs(e){if(e===null||typeof e!="object")return{};let n=e,t=n.views,r=t?.open,o=n.openView,i=n.viewFocus,a=i?.request,l=i?.take,u=n.openViewOrSwitch,s=n.currentSessionId;return{openView:typeof r=="function"?(c,p,g)=>r.call(t,c,p,g):typeof o=="function"?(c,p,g)=>o.call(n,p,g):void 0,requestFocus:typeof a=="function"?(c,p)=>{a.call(i,c,p)}:void 0,takeFocus:typeof l=="function"?c=>{l.call(i,c)}:void 0,openViewOrSwitch:typeof u=="function"?(c,p)=>u.call(n,c,p):void 0,currentSessionId:typeof s=="function"?()=>s.call(n):void 0}}function rf(e){if(e===null||typeof e!="object")return;let n=e;if(typeof n.id=="string"&&n.id!=="")return n.id;if(typeof n.sessionId=="string"&&n.sessionId!=="")return n.sessionId}function of(e,n,t){let r=ei(t);if(r===void 0)return!1;let o=Zo(r.path);if(o===""||n===void 0||n==="")return!1;let i=e.currentSessionId?.();if(i!==void 0&&i!==n)return!1;let a=`reveal:${o}`;return e.openView?.(n,le,a)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(le,a),e.openViewOrSwitch?.(le)?.opened===!0?!0:(e.takeFocus?.(le),!1)):e.openViewOrSwitch?.(le,a)?.focused===!0}function af(e=()=>({})){return{trigger:ef,name:Ws,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:nf,async serialize(n){return tf(n)}},openReference(n,t){let r=t!==null&&typeof t=="object"?t.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=rf(n)??o.currentSessionId?.();return of(o,i,r)}catch{return!1}}}}function sf(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function Ks(e,n){let t=af(n),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],a=>{a.effect(()=>(r=a.inputTriggers.registerSource(t),o),"dsh-fs-explorer: reference source")}),i}catch{}try{let a=e.get?.("inputTriggers");if(sf(a))return r=a.registerSource(t),i}catch{}return i}var y=require("react");var ce={createFile:"create.file",createFolder:"create.folder",reveal:"reveal",copyAbsolute:"copy.absolute",copyRelative:"copy.relative",copyRemote:"copy.remote",addBookmark:"add.bookmark",reference:"reference.input"},un={close:"tab.close",closeOthers:"tab.close.others",closeRight:"tab.close.right",reference:ce.reference};function Gs(e){let n=e.replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?"":n.slice(0,t)}function df(e){return e==="finder"?"menu.reveal.finder":e==="explorer"?"menu.reveal.explorer":"menu.reveal.directory"}function Vs(e,n){let{row:t,notices:r,capabilities:o,absolutePath:i,createParent:a}=e,l=r.workspace&&a!==void 0,u=[{id:ce.createFile,label:n("menu.create.file"),...l?{}:{disabled:!0,reason:n("menu.create.reason")}},{id:ce.createFolder,label:n("menu.create.folder"),...l?{}:{disabled:!0,reason:n("menu.create.reason")}}];if(t===void 0)return u;let s=r.workspace&&o?.canReveal===!0&&o.fileManager!==null,c={id:ce.reveal,label:n(df(o?.fileManager??null)),...s?{}:{disabled:!0,reason:n("menu.reveal.reason")}},p={id:ce.copyAbsolute,label:n("menu.copy.absolute"),...i===void 0?{disabled:!0,reason:n("menu.copy.absolute.reason")}:{}},g={id:ce.copyRelative,label:n("menu.copy.relative")},h=ni(e.inputTarget),w={id:ce.reference,label:n("menu.reference"),...h===void 0?{}:{disabled:!0,reason:n(`menu.reference.reason.${h}`)}},P=e.remoteLinks,N=P!==void 0&&P.length>0?{id:ce.copyRemote,label:n("menu.copy.remote"),submenu:P.map(f=>({id:f.id,label:f.label}))}:{id:ce.copyRemote,label:n("menu.copy.remote"),disabled:!0,reason:n("menu.copy.remote.reason")};return[...u,c,{id:"menu.copy",label:n("menu.copy"),submenu:[p,g]},N,w,{id:ce.addBookmark,label:n("menu.addBookmark"),...r.workspace&&e.bookmarkTarget!==void 0?{}:{disabled:!0,reason:n("menu.addBookmark.reason")}}]}function lf(e){if(e.revision!==void 0)return"revision";if(e.absolute)return"absolute"}function qs(e,n){let t=e.panels.findIndex(u=>u.key===e.key);if(t<0)return[];let r=e.panels[t],o=lf(r),i=ni(e.inputTarget),a=o??i;return[{id:un.reference,label:n("menu.reference"),...a===void 0?{}:{disabled:!0,reason:n(`menu.reference.reason.${a}`)}},{id:un.close,label:n("menu.tab.close")},{id:un.closeOthers,label:n("menu.tab.closeOthers"),...e.panels.length>1?{}:{disabled:!0,reason:n("menu.tab.closeOthers.reason")}},...t===e.panels.length-1?[]:[{id:un.closeRight,label:n("menu.tab.closeRight")}]]}var Je=require("react");var Oe=require("react/jsx-runtime");function cf(e){return new DOMRect(e.x,e.y,0,0)}function Us(e){return e.disabled!==!0||e.reason===void 0?e.label:(0,Oe.jsxs)(Oe.Fragment,{children:[e.label,(0,Oe.jsx)("span",{className:"fx-menu-reason",children:e.reason})]})}function ti({entries:e,anchor:n,onSelect:t,onClose:r,returnFocus:o}){let i=Zn();if(i.Menu!==void 0){let a=i.Menu;return(0,Oe.jsx)(a,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(l=>({id:l.id,label:Us(l),...l.disabled===!0?{disabled:!0}:{},...l.submenu===void 0?{}:{submenu:l.submenu.map(u=>({id:u.id,label:Us(u),...u.disabled===!0?{disabled:!0}:{}}))}})),onSelect:t,onClose:r,anchorPoint:{x:n.x,y:n.y},getAnchorRect:()=>cf(n),...o===void 0?{}:{returnFocus:o},listClassName:"fx-menu-list"})}return(0,Oe.jsx)(uf,{entries:e,anchor:n,onSelect:t,onClose:r})}function uf({entries:e,anchor:n,onSelect:t,onClose:r}){let o=(0,Je.useRef)(null),[i,a]=(0,Je.useState)(null),[l,u]=(0,Je.useState)({left:n.x,top:n.y});(0,Je.useEffect)(()=>{let c=o.current;if(c===null)return;let p=8,g=c.offsetWidth,h=c.offsetHeight,w=Math.min(Math.max(n.x,p),Math.max(p,window.innerWidth-g-p)),P=Math.min(Math.max(n.y,p),Math.max(p,window.innerHeight-h-p));u({left:w,top:P})},[n.x,n.y]),(0,Je.useEffect)(()=>{let c=g=>{g.target instanceof Node&&o.current?.contains(g.target)!==!0&&r()},p=g=>{g.key!=="Escape"||g.isComposing||(g.preventDefault(),g.stopPropagation(),r())};return document.addEventListener("pointerdown",c),document.addEventListener("keydown",p,!0),()=>{document.removeEventListener("pointerdown",c),document.removeEventListener("keydown",p,!0)}},[r]);let s=(0,Je.useCallback)(c=>{if(c.disabled!==!0){if(c.submenu!==void 0){a(p=>p===c.id?null:c.id);return}t(c.id)}},[t]);return(0,Oe.jsx)("div",{ref:o,className:"fx-menu",role:"menu","data-testid":"fx-menu",style:l,onContextMenu:c=>c.preventDefault(),children:e.map(c=>(0,Oe.jsxs)("div",{className:"fx-menu-item-wrap",children:[(0,Oe.jsx)("button",{type:"button",role:"menuitem",className:"fx-menu-item","data-testid":"fx-menu-item","data-action":c.id,disabled:c.disabled===!0&&c.reason===void 0,"aria-disabled":c.disabled===!0?!0:void 0,"aria-haspopup":c.submenu===void 0?void 0:"menu","aria-expanded":c.submenu===void 0?void 0:i===c.id,title:c.disabled===!0?c.reason:void 0,onClick:()=>s(c),children:c.label}),c.submenu===void 0||i!==c.id?null:(0,Oe.jsx)("div",{className:"fx-menu fx-menu-sub",role:"menu",children:c.submenu.map(p=>(0,Oe.jsx)("button",{type:"button",role:"menuitem",className:"fx-menu-item","data-testid":"fx-menu-item","data-action":p.id,disabled:p.disabled===!0&&p.reason===void 0,"aria-disabled":p.disabled===!0?!0:void 0,title:p.disabled===!0?p.reason:void 0,onClick:()=>s(p),children:p.label},p.id))})]},c.id))})}var Te=require("react"),Y=require("react/jsx-runtime"),ff=120,ri=280,Lr=8;function Nr(e){let n=typeof window>"u"?e:window.innerWidth-ri;return Math.max(Lr,Math.min(e,Math.max(Lr,n)))}function pf(e,n){if(e===void 0)return{left:Lr,top:Lr};if(n<=1)return{left:Nr(e.left),top:e.bottom+4};let t=e.right+4,r=typeof window>"u"||t+ri<=window.innerWidth;return{left:Nr(r?t:e.left-ri-4),top:e.top}}function Xs(){return(0,Y.jsx)("svg",{width:"10",height:"10",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Y.jsx)("path",{d:"M6 3.5 10.5 8 6 12.5"})})}function Ys({node:e,t:n,onOpen:t}){return(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-manage","data-testid":"fx-bookmark-manage","aria-haspopup":"menu","aria-label":n("bookmarks.manage"),title:n("bookmarks.manage"),onClick:r=>{r.stopPropagation(),t(e,r.currentTarget)},children:(0,Y.jsx)("span",{"aria-hidden":"true",children:"\u22EF"})})}function Js({tree:e,t:n,onOpenFile:t,onOpenFolder:r,onCreateGroup:o,onRename:i,onRemove:a,onMove:l,onReorder:u}){let[s,c]=(0,Te.useState)([]),p=(0,Te.useRef)(null),[g,h]=(0,Te.useState)(null),[w,P]=(0,Te.useState)(null),N=(0,Te.useCallback)(()=>{p.current!==null&&(clearTimeout(p.current),p.current=null)},[]),f=(0,Te.useCallback)(()=>{N(),c([])},[N]),z=(0,Te.useCallback)(()=>{N(),p.current=setTimeout(()=>{p.current=null,c([])},ff)},[N]);(0,Te.useEffect)(()=>()=>{p.current!==null&&clearTimeout(p.current)},[]),(0,Te.useEffect)(()=>{if(s.length===0||typeof document>"u")return;let S=M=>{M.key!=="Escape"||M.isComposing||(M.preventDefault(),M.stopPropagation(),f())};return document.addEventListener("keydown",S,!0),()=>document.removeEventListener("keydown",S,!0)},[f,s.length]);let F=(0,Te.useCallback)((S,M,k)=>{N();let{left:E,top:I}=pf(k?.getBoundingClientRect(),M);c($=>{let U=$.slice(0,M);return U.length===M&&U[M-1]?.groupId===S?$:[...U,{groupId:S,left:E,top:I,depth:M}]})},[N]),B=(0,Te.useCallback)(S=>{f(),S.kind==="file"?t(S.path):S.kind==="folder"&&r(S.path)},[f,t,r]),x=S=>{let M,k=E=>{for(let I of E)I.kind==="group"&&(I.id===S&&(M=I),k(I.children))};return k(e.roots),M},T=S=>{let M=(k,E)=>{if(k.some(I=>I.id===S))return{parentId:E,siblings:k};for(let I of k){if(I.kind!=="group")continue;let $=M(I.children,I.id);if($!==void 0)return $}};return M(e.roots,null)??{parentId:null,siblings:[]}},C=(S,M)=>{let k=M?.getBoundingClientRect(),{parentId:E,siblings:I}=T(S.id);h({node:S,parentId:E,siblings:I,left:Nr(k?.left??0),top:(k?.bottom??0)+4})},O=(S,M)=>{let{parentId:k,siblings:E}=T(S.id);h({node:S,parentId:k,siblings:E,left:Nr(M.clientX),top:M.clientY})},V=(S,M)=>{let{parentId:k,siblings:E}=T(S.id),I=E.map(Z=>Z.id),$=I.indexOf(S.id),U=$+M;if($<0||U<0||U>=I.length)return;let oe=[...I],[De]=oe.splice($,1);De!==void 0&&(oe.splice(U,0,De),h(null),u?.(k,oe))},re=S=>{let M=w;if(P(null),M===null||M===S)return;let k=e.roots.map(oe=>oe.id),E=k.indexOf(M),I=k.indexOf(S);if(E<0||I<0)return;let $=[...k],[U]=$.splice(E,1);U!==void 0&&($.splice(I,0,U),u?.(null,$))};return(0,Te.useEffect)(()=>{if(g===null||typeof document>"u")return;let S=k=>{k.target instanceof Node&&(k.target instanceof Element&&k.target.closest("[data-testid='fx-bookmark-manage-menu'], [data-testid='fx-bookmark-manage']")!==null||h(null))},M=k=>{k.key!=="Escape"||k.isComposing||(k.preventDefault(),k.stopPropagation(),h(null))};return document.addEventListener("pointerdown",S),document.addEventListener("keydown",M,!0),()=>{document.removeEventListener("pointerdown",S),document.removeEventListener("keydown",M,!0)}},[g]),(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("nav",{className:"fx-bookmarks","data-testid":"fx-bookmarks","aria-label":n("bookmarks.label"),children:e.roots.length===0?(0,Y.jsx)("span",{className:"fx-bookmark-empty","data-testid":"fx-bookmark-empty",children:n("bookmarks.empty")}):e.roots.map(S=>(0,Y.jsxs)("span",{className:"fx-bookmark-slot","data-dragging":w===S.id?"true":void 0,draggable:!0,onDragStart:()=>P(S.id),onDragEnd:()=>P(null),onDragOver:M=>M.preventDefault(),onDrop:M=>{M.preventDefault(),re(S.id)},children:[S.kind==="group"?(0,Y.jsxs)("button",{type:"button",className:"fx-bookmark fx-bookmark-group","data-testid":"fx-bookmark","data-kind":"group","aria-haspopup":"menu","aria-expanded":s.some(M=>M.groupId===S.id),title:n("bookmarks.group"),onPointerEnter:M=>F(S.id,1,M.currentTarget),onFocus:M=>F(S.id,1,M.currentTarget),onPointerLeave:z,onContextMenu:M=>{M.preventDefault(),M.stopPropagation(),O(S,M)},children:[(0,Y.jsx)("span",{className:"fx-bookmark-name",children:S.name}),(0,Y.jsx)("span",{className:"fx-bookmark-chevron","aria-hidden":"true",children:(0,Y.jsx)(Xs,{})})]}):(0,Y.jsx)("button",{type:"button",className:"fx-bookmark","data-testid":"fx-bookmark","data-kind":S.kind,title:S.path,onClick:()=>B(S),onContextMenu:M=>{M.preventDefault(),M.stopPropagation(),O(S,M)},children:(0,Y.jsx)("span",{className:"fx-bookmark-name",children:S.name})}),(0,Y.jsx)(Ys,{node:S,t:n,onOpen:C})]},S.id))}),g===null?null:(0,Y.jsxs)("div",{className:"fx-bookmark-manage-menu","data-testid":"fx-bookmark-manage-menu",role:"menu","aria-label":n("bookmarks.manage"),style:{left:g.left,top:g.top},children:[(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-rename",onClick:()=>{h(null),i?.(g.node)},children:n("bookmarks.rename")}),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-remove",onClick:()=>{h(null),a?.(g.node)},children:n("bookmarks.remove")}),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-up",disabled:g.siblings[0]?.id===g.node.id,onClick:()=>V(g.node,-1),children:n("bookmarks.moveUp")}),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-down",disabled:g.siblings[g.siblings.length-1]?.id===g.node.id,onClick:()=>V(g.node,1),children:n("bookmarks.moveDown")}),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-move",onClick:()=>{h(null),l?.(g.node)},children:n("bookmarks.moveToGroup")})]}),s.map(S=>{let M=x(S.groupId);return M===void 0?null:(0,Y.jsxs)("div",{className:S.depth===1?"fx-bookmark-flyout":"fx-bookmark-flyout fx-bookmark-flyout-sub","data-testid":"fx-bookmark-flyout","data-depth":S.depth,role:"menu","aria-label":M.name,style:{left:S.left,top:S.top},onPointerEnter:N,onPointerLeave:z,children:[M.children.length===0?null:M.children.map(k=>(0,Y.jsxs)("span",{className:"fx-bookmark-item-wrap",children:[k.kind==="group"?(0,Y.jsxs)("button",{type:"button",className:"fx-bookmark-item","data-testid":"fx-bookmark-item","data-kind":"group",role:"menuitem","aria-haspopup":"menu","aria-expanded":s.some(E=>E.groupId===k.id),onPointerEnter:E=>F(k.id,S.depth+1,E.currentTarget),onFocus:E=>F(k.id,S.depth+1,E.currentTarget),onContextMenu:E=>{E.preventDefault(),E.stopPropagation(),O(k,E)},children:[(0,Y.jsx)("span",{className:"fx-bookmark-name",children:k.name}),(0,Y.jsx)("span",{className:"fx-bookmark-chevron","aria-hidden":"true",children:(0,Y.jsx)(Xs,{})})]}):(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item","data-testid":"fx-bookmark-item","data-kind":k.kind,role:"menuitem",title:k.path,onClick:()=>B(k),onContextMenu:E=>{E.preventDefault(),E.stopPropagation(),O(k,E)},children:(0,Y.jsx)("span",{className:"fx-bookmark-name",children:k.name})}),(0,Y.jsx)(Ys,{node:k,t:n,onOpen:C})]},k.id)),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item fx-bookmark-new","data-testid":"fx-bookmark-item","data-kind":"new-group",role:"menuitem",disabled:o===void 0,"aria-disabled":o===void 0?!0:void 0,title:o===void 0?n("bookmarks.newGroup.reason"):void 0,onClick:()=>{o!==void 0&&(f(),o(M.id))},children:n("bookmarks.newGroup")})]},M.id)})]})}var qe=require("react");var mf="dsh_fs_explorer",gf="bookmarks";function ze(e){throw new Error(`bookmarks: ${e}`)}function Zs(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Ir(e,n,t){typeof e!="string"&&ze(`${n} must be a string`);let r=e.trim();return r===""&&ze(`${n} must not be empty`),r.length>t&&ze(`${n} must be at most ${String(t)} characters`),r}function Qs(e,n,t,r){t>32&&ze(`${n} is nested deeper than ${String(32)} levels`),Zs(e)||ze(`${n} must be an object`);let o=Ir(e.id,`${n}.id`,200);r.has(o)&&ze(`duplicate id "${o}" at ${n}`),r.add(o);let i=Ir(e.name,`${n}.name`,200),a=e.createdAt;(typeof a!="number"||!Number.isFinite(a))&&ze(`${n}.createdAt must be a finite number`);let l=e.kind;if(l==="group"){let u=e.children;return Array.isArray(u)||ze(`${n}.children must be an array`),{id:o,kind:"group",name:i,createdAt:a,children:u.map((s,c)=>Qs(s,`${n}.children[${String(c)}]`,t+1,r))}}if(l==="file"||l==="folder"){let u=Ir(e.path,`${n}.path`,4096);return{id:o,kind:l,name:i,createdAt:a,path:u}}return ze(`${n}.kind must be "group", "file" or "folder"`)}function et(e){Zs(e)||ze("a bookmark tree must be an object"),e.version!==1&&ze(`version must be 1, received ${JSON.stringify(e.version)}`);let n=Ir(e.updatedAt,"updatedAt",4096),t=e.roots;Array.isArray(t)||ze("roots must be an array");let r=new Set;return{version:1,roots:t.map((o,i)=>Qs(o,`roots[${String(i)}]`,1,r)),updatedAt:n}}var dg={name:mf,version:1,invalidRecords:"backup-and-skip",tables:{[gf]:{valueSchema:{parse:et}}}};function ye(e){throw new Error(`bookmarks: ${e}`)}function An(e){return{version:1,roots:[],updatedAt:e}}function St(e,n){let t=n.name.trim();if(t===""&&ye("a node needs a non-empty name"),e==="group")return{id:n.id,kind:"group",name:t,createdAt:n.createdAt,children:[]};let r=typeof n.path=="string"?n.path.trim():"";return r===""&&ye(`a ${e} bookmark needs a non-empty path`),{id:n.id,kind:e,name:t,createdAt:n.createdAt,path:r}}function yf(e,n){let t=0,r=(o,i)=>{for(let a of o){if(a.id===n)return t=i,!0;if(a.kind==="group"&&r(a.children,i+1))return!0}return!1};return r(e.roots,1),t}function nd(e,n){return e.kind!=="group"?n:e.children.reduce((t,r)=>Math.max(t,nd(r,n+1)),n)}function td(e,n){let t=yf(e,n.id);t!==0&&nd(n,t)>32&&ye(`a bookmark cannot be nested deeper than ${String(32)} levels`)}function oi(e,n,t=null){for(let r of e)n(r,t),r.kind==="group"&&oi(r.children,n,r.id)}function fn(e,n){let t;return oi(e.roots,r=>{r.id===n&&(t=r)}),t}function rd(e,n){let t;return oi(e.roots,(r,o)=>{r.id===n&&(t=o)}),t}function od(e,n){return e.id===n?!0:e.children.some(t=>t.kind==="group"&&od(t,n))}function ii(e,n){if(n===null)return e.roots;let t=fn(e,n);return t===void 0&&ye(`no group with id "${n}"`),t.kind!=="group"&&ye(`"${n}" is not a group`),t.children}function id(e,n){return e===void 0||!Number.isFinite(e)?n:Math.min(Math.max(0,Math.trunc(e)),n)}function nt(e,n,t){return n===null?t(e):e.map(r=>r.kind!=="group"?r:r.id===n?{...r,children:t(r.children)}:{...r,children:nt(r.children,n,t)})}function Rt(e,n,t){return{version:1,roots:n,updatedAt:t}}var Pt=()=>new Date().toISOString();function Tt(e,n,t,r,o=Pt){let i=ii(e,n);fn(e,t.id)!==void 0&&ye(`a node with id "${t.id}" already exists`);let a=id(r,i.length),l=nt(e.roots,n,s=>[...s.slice(0,a),t,...s.slice(a)]),u=Rt(e,l,o());return td(u,t),u}function ad(e,n,t=Pt){let r=fn(e,n);r===void 0&&ye(`no node with id "${n}"`);let o=rd(e,n);o===void 0&&ye(`no node with id "${n}"`);let i=nt(e.roots,o,a=>a.filter(l=>l.id!==n));return{tree:Rt(e,i,t()),removed:r}}function sd(e,n,t,r=Pt){let o=t.trim();o===""&&ye("a node needs a non-empty name"),fn(e,n)===void 0&&ye(`no node with id "${n}"`);let i=a=>a.map(l=>{let u=l.id===n?{...l,name:o}:l;return u.kind==="group"?{...u,children:i(u.children)}:u});return Rt(e,i(e.roots),r())}function dd(e,n,t,r,o=Pt){let i=fn(e,n);i===void 0&&ye(`no node with id "${n}"`);let a=rd(e,n);if(a===void 0&&ye(`no node with id "${n}"`),t!==null){let g=fn(e,t);g===void 0&&ye(`no group with id "${t}"`),g.kind!=="group"&&ye(`"${t}" is not a group`),i.kind==="group"&&od(i,t)&&ye(`cannot move "${n}" into itself or its own descendant`)}let l=nt(e.roots,a,g=>g.filter(h=>h.id!==n)),u=ii({version:1,roots:l,updatedAt:e.updatedAt},t),s=id(r,u.length),c=nt(l,t,g=>[...g.slice(0,s),i,...g.slice(s)]),p=Rt(e,c,o());return td(p,i),p}function ld(e,n,t,r=Pt){let o=ii(e,n),i=new Set(o.map(s=>s.id)),a=new Set(t);(t.length!==o.length||a.size!==t.length)&&ye(`the new order must name each of the ${String(o.length)} children exactly once`);for(let s of t)i.has(s)||ye(`"${s}" is not a child of ${n??"the root"}`);let l=new Map(o.map(s=>[s.id,s])),u=nt(e.roots,n,()=>t.map(s=>{let c=l.get(s);return c===void 0&&ye(`"${s}" is not a child of ${n??"the root"}`),c}));return Rt(e,u,r())}var Ze=require("react");var $e=require("react/jsx-runtime"),hf=200;function xf(e,n){let t=e.trim();return t===""?{ok:!1,reason:"empty"}:t==="."||t===".."?{ok:!1,reason:"dot"}:t.includes("/")||t.includes("\\")||t.includes("\0")?{ok:!1,reason:"separator"}:t.length>hf?{ok:!1,reason:"too-long"}:{ok:!0,name:t}}function bf(e){return e==="directory"?"\u65B0\u5EFA\u6587\u4EF6\u5939":"untitled.md"}function Ct({kind:e,parent:n,t,onSubmit:r,onCancel:o,error:i,busy:a=!1,initialName:l,titleKey:u,submitKey:s}){let[c,p]=(0,Ze.useState)(()=>l??bf(e)),[g,h]=(0,Ze.useState)(void 0),w=(0,Ze.useRef)(null),P=Zn();(0,Ze.useEffect)(()=>{l!==void 0&&(p(l),h(void 0))},[l]),(0,Ze.useEffect)(()=>{let x=w.current;x!==null&&(x.focus(),x.select())},[]);let N=(0,Ze.useCallback)(()=>{if(a)return;let x=xf(c,e);if(!x.ok){h(t(`prompt.error.${x.reason}`));return}h(void 0),r(x.name)},[a,e,r,t,c]),f=x=>{if(!x.nativeEvent.isComposing){if(x.key==="Escape"){x.preventDefault(),x.stopPropagation(),o();return}x.key==="Enter"&&(x.preventDefault(),N())}},z=g??i,F=P.Input,B=u??(e==="directory"?"prompt.title.folder":"prompt.title.file");return(0,$e.jsxs)("div",{className:"fx-name-prompt",role:"dialog","aria-modal":"false","aria-label":t(B),"data-testid":"fx-name-prompt","data-kind":e,onKeyDown:f,children:[(0,$e.jsxs)("div",{className:"fx-name-prompt-head",children:[(0,$e.jsx)("strong",{children:t(B)}),(0,$e.jsx)("span",{className:"fx-name-prompt-parent",children:n===""?t("prompt.root"):n})]}),F===void 0?(0,$e.jsx)("input",{ref:w,className:"fx-name-input",type:"text",value:c,disabled:a,spellCheck:!1,autoComplete:"off","aria-label":t("prompt.input"),"aria-invalid":z===void 0?void 0:!0,"data-testid":"fx-name-input",onChange:x=>{p(x.target.value),h(void 0)}}):(0,$e.jsx)(F,{ref:w,className:"fx-name-input",value:c,disabled:a,"aria-label":t("prompt.input"),"aria-invalid":z===void 0?void 0:!0,"data-testid":"fx-name-input",onChange:x=>{p(x.target.value),h(void 0)}}),z===void 0?null:(0,$e.jsx)("div",{className:"fx-name-prompt-error",role:"alert","data-testid":"fx-name-error",children:z}),(0,$e.jsxs)("div",{className:"fx-name-prompt-actions",children:[(0,$e.jsx)("button",{type:"button",className:"fx-btn fx-btn-text",disabled:a,onClick:o,children:t("prompt.cancel")}),(0,$e.jsx)("button",{type:"button",className:"fx-btn fx-btn-primary",disabled:a,onClick:N,children:t(s??"prompt.submit")})]})]})}var ue=require("react/jsx-runtime");function cd(){let e=globalThis.crypto?.randomUUID;return typeof e=="function"?e.call(globalThis.crypto):`bm-${String(Date.now())}-${Math.random().toString(36).slice(2)}`}function kf(e,n){if(n===null)return[];let t=[],r=(o,i)=>{for(let a of o){if(a.kind!=="group")continue;let l=[...i,a];if(a.id===n)return t.push(...l),!0;if(r(a.children,l))return!0}return!1};return r(e.roots,[]),t}function ud({tree:e,target:n,t,mode:r,node:o,onCommit:i,onClose:a}){let[l,u]=(0,qe.useState)(null),[s,c]=(0,qe.useState)(e),[p,g]=(0,qe.useState)(!1),[h,w]=(0,qe.useState)(void 0),P=(0,qe.useRef)(null);(0,qe.useEffect)(()=>{let T=O=>{O.target instanceof Node&&P.current?.contains(O.target)!==!0&&a()},C=O=>{O.key!=="Escape"||O.isComposing||p||(O.preventDefault(),O.stopPropagation(),a())};return document.addEventListener("pointerdown",T),document.addEventListener("keydown",C,!0),()=>{document.removeEventListener("pointerdown",T),document.removeEventListener("keydown",C,!0)}},[p,a]);let N=()=>(l===null?s.roots:fn(s,l)?.kind==="group"?fn(s,l).children:[]).filter(C=>C.kind==="group"),f=(0,qe.useCallback)(()=>{try{if(r==="move"){if(o===void 0)return;i(dd(s,o.id,l));return}if(n===void 0)return;let T=St(n.kind==="directory"?"folder":"file",{id:cd(),name:n.name,path:n.path,createdAt:Date.now()});i(Tt(s,l,T))}catch(T){w(T instanceof Error?T.message:String(T))}},[l,s,r,o,i,n]),z=T=>{try{let C=St("group",{id:cd(),name:T,createdAt:Date.now()}),O=Tt(s,l,C);c(O),g(!1),w(void 0),u(C.id)}catch(C){w(C instanceof Error?C.message:String(C))}},F=kf(s,l),B=t(r==="move"?"bookmarks.picker.move":"bookmarks.picker.add"),x=t(r==="move"?"bookmarks.picker.moveHere":"bookmarks.picker.addHere");return(0,ue.jsxs)("div",{ref:P,className:"fx-bookmark-picker",role:"dialog","aria-modal":"false","aria-label":B,"data-testid":"fx-bookmark-picker","data-mode":r,children:[(0,ue.jsxs)("div",{className:"fx-bookmark-picker-head",children:[(0,ue.jsx)("strong",{children:B}),r==="add"&&n!==void 0?(0,ue.jsx)("span",{className:"fx-bookmark-picker-target",children:n.name}):null,r==="move"&&o!==void 0?(0,ue.jsx)("span",{className:"fx-bookmark-picker-target",children:o.name}):null]}),(0,ue.jsxs)("nav",{className:"fx-bookmark-crumbs","aria-label":t("bookmarks.picker.root"),children:[(0,ue.jsx)("button",{type:"button",className:"fx-bookmark-crumb","data-testid":"fx-bookmark-crumb",onClick:()=>u(null),children:t("bookmarks.picker.root")}),F.map(T=>(0,ue.jsx)("button",{type:"button",className:"fx-bookmark-crumb","data-testid":"fx-bookmark-crumb",onClick:()=>u(T.id),children:T.name},T.id))]}),(0,ue.jsx)("div",{className:"fx-bookmark-picker-list",role:"group",children:N().length===0?(0,ue.jsx)("span",{className:"fx-bookmark-empty",children:t("bookmarks.picker.empty")}):N().map(T=>(0,ue.jsx)("button",{type:"button",className:"fx-bookmark-item","data-testid":"fx-bookmark-picker-group",onClick:()=>u(T.id),children:(0,ue.jsx)("span",{className:"fx-bookmark-name",children:T.name})},T.id))}),h===void 0?null:(0,ue.jsx)("div",{className:"fx-name-prompt-error",role:"alert","data-testid":"fx-bookmark-picker-error",children:h}),p?(0,ue.jsx)(Ct,{kind:"directory",parent:l??"",t,initialName:t("bookmarks.newGroup"),titleKey:"bookmarks.newGroup",onSubmit:z,onCancel:()=>g(!1)}):(0,ue.jsxs)("div",{className:"fx-bookmark-picker-actions",children:[(0,ue.jsx)("button",{type:"button",className:"fx-btn fx-btn-text",onClick:()=>g(!0),children:t("bookmarks.newGroup")}),(0,ue.jsx)("button",{type:"button",className:"fx-btn fx-btn-primary","data-testid":"fx-bookmark-picker-commit",onClick:f,children:x})]})]})}function ai(e){return`dsh-fs-explorer.bookmarks.${e}`}function si(e){return`${ai(e)}.pending`}function Ar(){try{return globalThis.localStorage??void 0}catch{return}}function fd(e){let n=Ar();if(n===void 0)return;let t;try{t=n.getItem(ai(e))}catch{return}if(t!==null)try{return et(JSON.parse(t))}catch{return}}function vf(e,n){let t=Ar();if(t!==void 0)try{t.setItem(ai(e),JSON.stringify(n)),t.setItem(si(e),"1")}catch{}}function wf(e){let n=Ar();if(n===void 0)return!1;try{return n.getItem(si(e))==="1"}catch{return!1}}function pd(e){let n=Ar();if(n!==void 0)try{n.removeItem(si(e))}catch{}}function md(e){return{async load(n){let t=e?.loadBookmarks;if(t!==void 0)try{let r=await t.call(e,n);if(r.ok)return r.tree!==null?(pd(n),r.tree):wf(n)?fd(n)??An(new Date().toISOString()):An(new Date().toISOString())}catch{}return fd(n)??An(new Date().toISOString())},async save(n,t){let r=et(t),o=e?.saveBookmarks;if(o!==void 0)try{if((await o.call(e,n,r)).ok){pd(n);return}}catch{}vf(n,r)}}}var di="fs-explorer.treePaneWidth";function li(e){return Math.min(520,Math.max(180,e))}function yd(e){if(e==null)return null;let n;try{n=e.getItem(di)}catch{return null}if(n===null)return null;let t=Number(n);return!Number.isFinite(t)||t<180||t>520?null:t}function Dr(e,n){let t=Math.round(li(n));if(e!=null)try{e.setItem(di,String(t))}catch{}return t}function hd(e){if(e!=null)try{e.removeItem(di)}catch{}}function xd(e,n){return Math.round(e)===Math.round(n)}var gd=16;function bd(e,n){if(n)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-gd};case"ArrowRight":return{kind:"nudge",delta:gd};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function kd(){let e=new Map;return{forSession(n){let t=n??"",r=e.get(t);if(r!==void 0)return r;let o={};return e.set(t,o),o}}}var Et=require("react"),vn=require("react/jsx-runtime");function vd({t:e,value:n,origin:t,count:r,busy:o,onChange:i,onStep:a,onActivate:l,onClose:u,focusSignal:s}){let c=(0,Et.useRef)(null),p=(0,Et.useRef)(s);(0,Et.useEffect)(()=>{p.current!==s&&(p.current=s,c.current?.focus())},[s]);let g=w=>{if(!w.nativeEvent.isComposing){if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),u();return}if(w.key==="ArrowDown"||w.key==="ArrowUp"){w.preventDefault(),a(w.key==="ArrowDown"?1:-1);return}w.key==="Enter"&&(w.preventDefault(),l())}},h=t===null?null:e(t==="index"?"search.scope.index":"search.scope.loaded");return(0,vn.jsxs)("div",{className:"fx-search","data-testid":"fs-tree-search",onKeyDown:g,children:[(0,vn.jsx)("input",{ref:c,type:"search",className:"fx-search-input","data-testid":"fs-tree-search-input",value:n,spellCheck:!1,autoComplete:"off",placeholder:e("search.placeholder"),"aria-label":e("search.placeholder"),onChange:w=>i(w.currentTarget.value)}),h===null?null:(0,vn.jsxs)("span",{className:"fx-search-scope","data-testid":"fs-tree-search-scope","data-origin":t,title:e("search.scope"),children:[h,o?(0,vn.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}):null]}),t===null?null:(0,vn.jsx)("span",{className:"fx-search-count","data-testid":"fs-tree-search-count","data-state":r===0?"empty":"ready",children:r===0?e("search.none"):e("search.count").replace("{count}",String(r))}),n===""?null:(0,vn.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-tree-search-close",title:e("search.close"),"aria-label":e("search.close"),onClick:u,children:"\xD7"})]})}function Ue(e){return e!==null&&typeof e=="object"}function Br(e){try{return e()}catch{return}}function Sf(e){let n=Br(()=>typeof e.get=="function"?e.get("connection"):void 0),t=Ue(n)?n.rpc:void 0;if(!(!Ue(t)||typeof t.call!="function"))return(r,o,i)=>t.call.call(t,"/api",`${Ai}/${r}`,o,i)}function Rf(e){let n=t=>(r,o)=>e(t,{args:{request:r}},o);return{capabilities:n("capabilities"),info:n("info"),reveal:n("reveal"),create:n("create"),loadBookmarks:n("loadBookmarks"),saveBookmarks:n("saveBookmarks"),ignored:n("ignored")}}function ci(e){return Ue(e)&&typeof e.capabilities=="function"&&typeof e.info=="function"&&typeof e.reveal=="function"}function Pf(e){return()=>{let n=Sf(e);if(n!==void 0)return Rf(n);let t=Br(()=>e.fsExplorerWorkspace);if(ci(t))return t;let r=Br(()=>Ue(e.remote)?e.remote.fsExplorerWorkspace:void 0);if(ci(r))return r;let o=Br(()=>typeof e.get=="function"?e.get("remote.fsExplorerWorkspace"):void 0);if(ci(o))return o}}function Dn(e){let n=Ue(e)?e:void 0;if(n===void 0)return;if(n.ok===!1){let r=Ue(n.error)?n.error:void 0;return{ok:!1,...r===void 0?{}:{error:r}}}let t=n.ok===!0&&"value"in n?n.value:e;return Ue(t)?t:void 0}var Tf=["no-workspace","outside-workspace","not-found","not-directory","exists","invalid-name","unsupported","permission","no-storage","io-error"];function Bn(e){let n=Ue(e)?e:{},t=typeof n.code=="string"?n.code:"";return{code:Tf.find(r=>r===t)??"io-error",message:typeof n.message=="string"?n.message:""}}function Cf(e){let n=Dn(e);if(n===void 0)return{ok:!1,error:{code:"io-error",message:""}};if(n.ok===!1)return{ok:!1,error:Bn(n.error)};let t=Ue(n.capabilities)?n.capabilities:void 0;if(t===void 0)return{ok:!1,error:{code:"io-error",message:""}};let r=t.fileManager;return{ok:!0,capabilities:{fileManager:r==="finder"||r==="explorer"||r==="directory"?r:null,canReveal:t.canReveal===!0}}}function Ef(e){let n=Dn(e);if(n===void 0)return{ok:!1,error:{code:"io-error",message:""}};if(n.ok===!1)return{ok:!1,error:Bn(n.error)};let t=Ue(n.info)?n.info:void 0;return t===void 0||typeof t.absolutePath!="string"||t.absolutePath===""?{ok:!1,error:{code:"io-error",message:""}}:{ok:!0,info:{absolutePath:t.absolutePath,type:t.type==="file"||t.type==="directory"?t.type:"other",exists:t.exists===!0}}}function Mf(e){let n=Dn(e);return n===void 0?{ok:!1,error:{code:"io-error",message:""}}:n.ok===!1?{ok:!1,error:Bn(n.error)}:{ok:!0}}function Ff(e){let n=Dn(e);return n===void 0?{ok:!1,error:{code:"io-error",message:""}}:n.ok===!1?{ok:!1,error:Bn(n.error)}:typeof n.path=="string"&&n.path!==""?{ok:!0,path:n.path}:{ok:!1,error:{code:"io-error",message:""}}}function Lf(e){let n=Dn(e);if(n===void 0)return{ok:!1,error:{code:"io-error",message:""}};if(n.ok===!1)return{ok:!1,error:Bn(n.error)};if(n.tree===null||n.tree===void 0)return{ok:!0,tree:null};try{return{ok:!0,tree:et(n.tree)}}catch(t){return{ok:!1,error:{code:"io-error",message:t instanceof Error?t.message:""}}}}function Nf(e){let n=Dn(e);return n===void 0?{ok:!1,error:{code:"io-error",message:""}}:n.ok===!1?{ok:!1,error:Bn(n.error)}:{ok:!0}}function If(e){let n=Dn(e);if(n===void 0)return{ok:!1,error:{code:"io-error",message:""}};if(n.ok===!1)return{ok:!1,error:Bn(n.error)};let t=Ue(n.ignored)?n.ignored:void 0;return t===void 0?{ok:!1,error:{code:"io-error",message:""}}:{ok:!0,entries:(Array.isArray(t.entries)?t.entries:[]).filter(i=>typeof i=="string"&&i!==""),truncated:t.truncated===!0}}var Mt={code:"unsupported",message:"the workspace service is unavailable"};function wd(e){let n=Pf(e),t=async(r,o)=>{let i=n();if(i===void 0)return o({ok:!1,error:Mt});try{return o(await r(i))}catch(a){return o({ok:!1,error:{code:"io-error",message:a instanceof Error?a.message:String(a)}})}};return{capabilities:(r,o)=>t(i=>i.capabilities({sessionId:r},o),Cf),info:(r,o,i)=>t(a=>a.info({sessionId:r,path:o},i),Ef),reveal:(r,o,i)=>t(a=>a.reveal({sessionId:r,path:o},i),Mf),create:(r,o,i,a,l)=>t(u=>{let s=u.create;return typeof s!="function"?{ok:!1,error:Mt}:s.call(u,{sessionId:r,parent:o,name:i,kind:a},l)},Ff),loadBookmarks:(r,o)=>t(i=>{let a=i.loadBookmarks;return typeof a!="function"?{ok:!1,error:Mt}:a.call(i,{sessionId:r},o)},Lf),saveBookmarks:(r,o,i)=>t(a=>{let l=a.saveBookmarks;return typeof l!="function"?{ok:!1,error:Mt}:l.call(a,{sessionId:r,tree:o},i)},Nf),ignored:(r,o)=>t(i=>{let a=i.ignored;return typeof a!="function"?{ok:!1,error:Mt}:a.call(i,{sessionId:r},o)},If)}}var Af={github:"GitHub",gitlab:"GitLab",gitee:"Gitee",bitbucket:"Bitbucket",codeberg:"Codeberg",generic:"Git"};function Df(e){let n=e.toLowerCase();return n==="github.com"?"github":n==="gitee.com"?"gitee":n==="bitbucket.org"?"bitbucket":n==="codeberg.org"?"codeberg":n.includes("gitlab")?"gitlab":"generic"}var Bf={github:{file:"blob",directory:"tree"},gitlab:{file:"-/blob",directory:"-/tree"},gitee:{file:"blob",directory:"tree"},bitbucket:{file:"src",directory:"src"},codeberg:{file:"src/branch",directory:"src/branch"},generic:{file:"blob",directory:"tree"}};function Of(e){let n=e.trim();if(n==="")return;let t=/^(?:[^@/\s]+)@([^:/\s]+):(.+)$/u.exec(n);if(t!==null&&!n.includes("://")){let u=t[1]??"",s=Sd(t[2]??"");return s===""?void 0:{base:`https://${u}/${s}`,host:u}}if(/^([a-z][a-z0-9+.-]*):\/\//iu.exec(n)===null)return;let o;try{o=new URL(n)}catch{return}let i=o.protocol.toLowerCase();if(i!=="http:"&&i!=="https:"&&i!=="ssh:"&&i!=="git:"||o.hostname==="")return;let a=Sd(o.pathname);return a===""?void 0:{base:`${i==="http:"?"http":"https"}://${o.hostname}/${a}`,host:o.hostname}}function Sd(e){return e.replace(/^\/+/u,"").replace(/\/+$/u,"").replace(/\.git$/u,"").replace(/\/+$/u,"")}function jf(e){return e.split("/").filter(n=>n!=="").map(n=>encodeURIComponent(n)).join("/")}function _f(e){let n=e?.branch;if(typeof n=="string"&&n!=="")return Wf(n);let t=e?.hash;return typeof t=="string"&&t!==""?t:"HEAD"}function Wf(e){return e.split("/").map(n=>encodeURIComponent(n)).join("/")}function zf(e,n){let t=e.replace(/\/+$/u,"");if(t!==""){if(n===t)return"";if(n.startsWith(`${t}/`))return n.slice(t.length+1)}}function Rd(e){let{remotes:n,root:t,absolutePath:r,kind:o,head:i}=e;if(n===void 0||n.length===0)return[];if(t===void 0||r===void 0)return[];let a=zf(t,r);if(a===void 0)return[];let l=_f(i),u=jf(a),s=[],c=new Set;for(let p of n){if(c.has(p.name))continue;let g=Of(p.url);if(g===void 0)continue;c.add(p.name);let h=Df(g.host),w=Bf[h][o],P=u===""?"":`/${u}`;s.push({id:`copy.remote.${p.name}`,label:`${p.name} \xB7 ${Af[h]}`,url:`${g.base}/${w}/${l}${P}`})}return s}var L=require("react/jsx-runtime");function $f({open:e}){return(0,L.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,L.jsx)("path",{d:"M1.5 8S4 3.8 8 3.8 14.5 8 14.5 8 12 12.2 8 12.2 1.5 8 1.5 8Z"}),(0,L.jsx)("circle",{cx:"8",cy:"8",r:"1.9"}),e?null:(0,L.jsx)("path",{d:"M2.6 13.4 13.4 2.6"})]})}function Hf(){let e=globalThis.crypto?.randomUUID;return typeof e=="function"?e.call(globalThis.crypto):`bm-${String(Date.now())}-${Math.random().toString(36).slice(2)}`}var Kf=()=>({status:"loading",nodes:[],truncated:!1,total:0});function fi(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Cd="dsh-fs-explorer.show-ignored";function Gf(e){if(e==null)return!0;try{return e.getItem(Cd)!=="0"}catch{return!0}}function Vf(e,n){if(n!=null)try{n.setItem(Cd,e?"1":"0")}catch{}}var qf=()=>typeof window>"u"||window.matchMedia("(max-width: 760px)").matches,Td=new Map;function Uf(e){if(e===null||typeof e!="object")return;let n=e;if(n.ok===!1)return;let t=n.ok===!0?n.value:e;if(t===null||typeof t!="object")return;let r=t.text;return typeof r=="string"?r:void 0}function Or({title:e,description:n,actionLabel:t,onAction:r,testId:o}){return(0,L.jsxs)("div",{className:"fx-empty",role:"note","data-testid":o??"fs-state",children:[(0,L.jsx)("strong",{children:e}),n===void 0?null:(0,L.jsx)("span",{children:n}),t===void 0||r===void 0?null:(0,L.jsx)("button",{type:"button",className:"fx-btn",onClick:r,children:t})]})}function Xf(e){return e.isComposing===!0||e.code!=="KeyS"?!1:(e.metaKey===!0||e.ctrlKey===!0)&&e.altKey!==!0&&e.shiftKey!==!0}function Yf({notice:e,onDone:n}){let t=Zn(),r=t.Toast;return r!==void 0?(0,L.jsx)(r,{text:e.text,...e.tone==="ok"?{tone:"success"}:{},...e.tone==="error"&&t.IconWarningOutlineRegular!==void 0?{icon:(0,L.jsx)(t.IconWarningOutlineRegular,{})}:{},onDone:n},e.seq):(0,L.jsx)(Jf,{notice:e,onDone:n})}function Jf({notice:e,onDone:n}){return(0,y.useEffect)(()=>{let t=setTimeout(n,4e3);return()=>clearTimeout(t)},[e.seq,n]),(0,L.jsx)("div",{className:"fx-notice",role:"status","data-tone":e.tone,"data-testid":"fx-notice",children:e.text})}function Ed({workbench:e,version:n,t,files:r,status:o,git:i=()=>{},renderers:a,documents:l,locate:u,workspace:s,fileReferences:c,reference:p,referenceSourceAvailable:g}){let h=Fa(),w=kd();function P(N){let f=N.sessionId??e.currentSessionId(),z=(0,y.useRef)(f);z.current=f;let F=(0,y.useMemo)(()=>w.forSession(f),[w,f]),B=(0,y.useCallback)(d=>{let m=F.previews??={};return m[d]??={}},[F]),x=(0,y.useMemo)(()=>r(),[r]),T=(0,y.useMemo)(()=>o(),[o]),C=(0,y.useMemo)(()=>i(),[i]),O=(0,y.useMemo)(()=>f===void 0||u===void 0?void 0:u(f),[u,f]),V=(0,y.useMemo)(()=>f===void 0||s===void 0?void 0:s(f),[s,f]),re=(0,y.useMemo)(()=>md(V),[V]),[S,M]=(0,y.useState)(()=>An(new Date().toISOString())),k=(0,y.useRef)(!1),[E,I]=(0,y.useState)(null),[$,U]=(0,y.useState)(null),oe=(0,y.useRef)(!1),De=(0,y.useRef)(!1),[Z,pn]=(0,y.useState)(null),[ke,Qe]=(0,y.useState)(null),[v,W]=(0,y.useState)(void 0),[D,ie]=(0,y.useState)(null),Ce=(0,y.useRef)(0),[he,xe]=(0,y.useState)(null),[Q,Fe]=(0,y.useState)(()=>new Map),[ve,ne]=(0,y.useState)(void 0),[ee,en]=(0,y.useState)(void 0),[wn,mn]=(0,y.useState)(void 0),[jn,gn]=(0,y.useState)(void 0),[tt,_n]=(0,y.useState)(Td),be=(0,y.useRef)(Q);be.current=Q;let[we,de]=(0,y.useState)(()=>new Set(F.expanded)),H=(0,y.useMemo)(()=>h.forSession(f),[h,f]),je=(0,y.useSyncExternalStore)(H.subscribe,H.snapshot,H.snapshot),Wn=je.panels.find(d=>d.key===je.active),Xe=Wn?.path,Sn=Wn?.revision,[nn,Ft]=(0,y.useState)(0),He=(0,y.useRef)(new Map),rt=(0,y.useRef)(void 0),[ot,it]=(0,y.useState)([]),[Ke,Lt]=(0,y.useState)(()=>Gf(fi())),[Be,at]=(0,y.useState)(null),[zn,Nt]=(0,y.useState)(!1),[tn,Ge]=(0,y.useState)(null),Rn=(0,y.useRef)(null);Rn.current=Be?.path??null;let Ee=(0,y.useMemo)(()=>fi(),[]),[G,Se]=(0,y.useState)(()=>yd(Ee)),rn=(0,y.useRef)(null),on=(0,y.useRef)(null),ae=Q.get(""),Ve=ae?.status==="ready",$n=(0,y.useCallback)((d,m,b,R)=>{H.open(d,m,b,R)},[H]),Le=(0,y.useCallback)(d=>{let m=new Set(H.snapshot().panels.map(j=>j.key)),b=[];for(let j of d){if(!m.has(j))continue;if((f===void 0?void 0:l?.peek(f,j))?.dirty===!0){b.push(j);continue}f!==void 0&&l?.forget(f,j),H.close(j)}let R=b[0];Ge(null),at(R===void 0?null:{path:R,rest:b.slice(1)})},[l,f,H]),Pn=(0,y.useCallback)(d=>{at(null),Ge(null),d.length>0&&Le(d)},[Le]),Tn=(0,y.useCallback)(d=>{let m=d??H.snapshot().active??void 0;m!==void 0&&Le([m])},[Le,H]);(0,y.useEffect)(()=>{let d=e.registerPageCloser;if(typeof d=="function")return d(()=>{let m=va({viewSessionId:f,currentSessionId:e.currentSessionId(),activePanel:H.snapshot().active,confirming:Rn.current!==null});return m==="close"&&Tn(),m!=="pass"})},[Tn,f,H,e]);let Bd=(0,y.useCallback)(()=>{let d=Be;if(d===null)return;let m=f===void 0?void 0:l?.find(f,d.path);if(m===void 0){f!==void 0&&l?.forget(f,d.path),H.close(d.path),Pn(d.rest);return}Nt(!0),Ge(null),m.save().then(b=>{if(Nt(!1),!b.ok){let R=m.getSnapshot().error;Ge(t("panel.confirm.failed").replace("{message}",Yo(b.code,R?.message??"",t)));return}f!==void 0&&l?.forget(f,d.path),H.close(d.path),Pn(d.rest)})},[Pn,l,Be,f,H,t]),Od=(0,y.useCallback)(()=>{let d=Be;if(Ge(null),d===null){at(null);return}f!==void 0&&l?.forget(f,d.path),H.close(d.path),Pn(d.rest)},[Pn,l,Be,f,H]),$r=(0,y.useCallback)(()=>{let d=Be;if(d===null){Ge(null);return}Pn(d.rest)},[Pn,Be]),fe=(0,y.useCallback)(async(d,m,b)=>{He.current.get(d)?.abort();let R=new AbortController;He.current.set(d,R),Fe(j=>new Map(j).set(d,Kf()));try{let j=await b.list(m,Gn(d),R.signal);if(R.signal.aborted||z.current!==m)return!1;let K=In(j);if(!K.ok)return Fe(pe=>new Map(pe).set(d,{status:"failed",nodes:[],truncated:!1,total:0,message:K.message})),!1;let Ne=Kn(K.listing.entries);return Fe(pe=>new Map(pe).set(d,{status:"ready",nodes:Ne,truncated:K.listing.truncated===!0,total:K.listing.entries.length})),!0}catch(j){return R.signal.aborted||Fe(K=>new Map(K).set(d,{status:"failed",nodes:[],truncated:!1,total:0,message:Tr(j)})),!1}finally{He.current.get(d)===R&&He.current.delete(d)}},[]),gi=(0,y.useRef)(f),yi=(0,y.useRef)(nn);(0,y.useEffect)(()=>{for(let b of He.current.values())b.abort();He.current.clear(),Fe(new Map);let d=gi.current!==f,m=yi.current!==nn;return gi.current=f,yi.current=nn,d?de(new Set(F.expanded)):m&&de(new Set),rt.current=void 0,f!==void 0&&x!==void 0&&fe("",f,x),()=>{for(let b of He.current.values())b.abort();He.current.clear()}},[f,F,x,nn,fe]),(0,y.useEffect)(()=>{F.expanded=[...we]},[F,we]),(0,y.useEffect)(()=>{if(!Ve||f===void 0||x===void 0)return;let d=[...we].filter(m=>be.current.get(m)===void 0);for(let m of d)fe(m,f,x)},[we,Ve,f,x,fe]),(0,y.useEffect)(()=>{if(f===void 0||T===void 0){ne(void 0),en(void 0),mn(void 0),gn(void 0);return}let d=!0,m=new AbortController;return ne(void 0),en(void 0),mn(void 0),gn(void 0),Promise.resolve().then(()=>T.snapshot({sessionId:f,maxCommits:1},m.signal)).then(b=>{if(!d)return;let R=Cr(b);if(!R.ok){ne(void 0),en(void 0),mn(void 0),gn(void 0);return}ne($i(qt(R.status),R.stats)),en(R.head),mn(R.root),gn(R.remotes)}).catch(()=>{d&&(ne(void 0),en(void 0),mn(void 0),gn(void 0))}),()=>{d=!1,m.abort()}},[f,T,nn]),(0,y.useEffect)(()=>{let d=x?.read;if(f===void 0||x===void 0||typeof d!="function"||!Ve){_n(Td);return}let m=f,b=new AbortController,R=async(K,Ne)=>{try{let pe=Uf(await d.call(x,m,Ne,{},b.signal));return pe===void 0?void 0:[K,pe]}catch{return}},j=Vi.filter(K=>K!==".gitmodules").map(K=>R(K,K));return wn!==void 0&&j.push(R(".gitmodules",`${wn.replace(/\/+$/u,"")}/.gitmodules`)),Promise.all(j).then(K=>{if(b.signal.aborted||z.current!==m)return;let Ne=new Map;for(let En of K)En!==void 0&&Ne.set(En[0],En[1]);let pe=be.current.get(""),ut=new Set(pe?.status==="ready"?pe.nodes.filter(En=>En.kind==="directory").map(En=>En.name):[]);_n(Yt(Ne,ut))}),()=>b.abort()},[f,x,Ve,wn,nn]);let[jd,_d]=(0,y.useState)(void 0),Hr=(0,y.useRef)(void 0),hi=(0,y.useRef)(0),Kr=(0,y.useRef)(void 0),Gr=(0,y.useRef)(!1),[It,xi]=(0,y.useState)(void 0),st=(0,y.useCallback)((d,m,b)=>{hi.current+=1,_d({nonce:hi.current,...d===void 0?{}:{path:d},...m===void 0?{}:{delta:m},focus:b})},[]),Hn=(0,y.useCallback)((d,m)=>{let b=Ca(d);if(de(R=>{let j=new Set(R);for(let K of b)j.add(K);return j}),!(f===void 0||x===void 0)){for(let R of b)be.current.get(R)===void 0&&fe(R,f,x);m==="directory"&&be.current.get(d)===void 0&&fe(d,f,x)}},[x,fe,f]),At=(0,y.useCallback)(d=>{let m=qn(be.current).find(b=>b.path===d);if(Hn(d,m?.kind),m?.kind==="directory"&&de(b=>new Set(b).add(d)),Gr.current=!0,m===void 0){Kr.current=d;return}st(d,void 0,!0)},[st,Hn]),dt=(0,y.useCallback)(d=>{d!==""&&(xi({path:d}),At(d))},[At]),Wd=(0,y.useCallback)((d,m)=>{if(m==="directory"){dt(d);return}H.open(d,1,!1)},[dt,H]),bi=(0,y.useCallback)((d,m)=>{if(!m){dt(d);return}if(f===void 0||x===void 0)return;Gr.current=!0;let b=f;Promise.resolve(x.list(b,d)).then(R=>{if(z.current!==b)return;let j=In(R),K=j.ok?j.listing.path:void 0;K===void 0||K===""||dt(K)},()=>{})},[dt,x,f]),Dt=(0,y.useCallback)(d=>{pr(d,{open:$n,reveal:At,enter:bi})},[$n,At,bi]);(0,y.useEffect)(()=>{let d=N.viewRequest;if(d==null||d.view!==le)return;let m=`${d.view}:${d.focus}`;rt.current!==m&&(rt.current=m,Dt(d.focus),N.completeViewRequest?.())},[N.viewRequest,N.completeViewRequest,Dt]),(0,y.useEffect)(()=>{let d=e.viewFocus;if(d===void 0||f===void 0)return;let m=()=>{let b=d.take(le);b!==void 0&&Dt(b)};return m(),d.subscribe(m)},[e,f,Dt]),(0,y.useEffect)(()=>{if(Xe===void 0||Sn!==void 0||!Ve||sn(Xe))return;let d=ht(Xe);if(d.length===0||(de(b=>d.every(R=>b.has(R))?b:new Set([...b,...d])),f===void 0||x===void 0))return;let m=d.filter(b=>be.current.get(b)?.status!=="ready");m.length!==0&&Promise.all(m.map(b=>fe(b,f,x)))},[Xe,Sn,Ve,f,x,fe]);let ki=(0,y.useCallback)(()=>{if(typeof document>"u")return!1;let d=document.querySelector("[data-composer-input]");return d===null?!1:(d.focus(),!0)},[]),zd=(0,y.useCallback)(d=>{if(d.button!==0||on.current!==null||qf())return;let m=rn.current?.previousElementSibling;if(m instanceof HTMLElement){try{d.currentTarget.setPointerCapture(d.pointerId)}catch{return}on.current={pointerId:d.pointerId,startX:d.clientX,baseWidth:m.getBoundingClientRect().width,restWidth:G},document.body.classList.add("fx-pane-resizing")}},[G]),$d=(0,y.useCallback)(d=>{let m=on.current;m===null||m.pointerId!==d.pointerId||Se(li(m.baseWidth+d.clientX-m.startX))},[]),Vr=(0,y.useCallback)(d=>{let m=on.current;if(m===null||m.pointerId!==d.pointerId)return;on.current=null,document.body.classList.remove("fx-pane-resizing");try{d.currentTarget.releasePointerCapture(d.pointerId)}catch{}let b=m.baseWidth+d.clientX-m.startX;if(xd(b,m.baseWidth)){Se(m.restWidth);return}Se(Dr(Ee,b))},[Ee]),qr=(0,y.useCallback)(()=>{hd(Ee),Se(null)},[Ee]),Hd=(0,y.useCallback)(d=>{if(d.nativeEvent.isComposing)return;let m=bd(d.key,d.altKey||d.ctrlKey||d.metaKey||d.shiftKey);if(m===null)return;if(d.preventDefault(),d.stopPropagation(),m.kind==="reset"){qr();return}if(m.kind==="min"||m.kind==="max"){let j=m.kind==="min"?180:520;Se(Dr(Ee,j));return}let b=rn.current?.previousElementSibling,R=b instanceof HTMLElement?b.getBoundingClientRect().width:G??180;Se(Dr(Ee,R+m.delta))},[Ee,qr,G]);(0,y.useEffect)(()=>()=>{on.current!==null&&document.body.classList.remove("fx-pane-resizing")},[]),(0,y.useEffect)(()=>{if(typeof document>"u")return;let d=m=>{if(!(m.isComposing||ka(m.target))){if(Xf(m)){let b=H.snapshot().active,R=b===null||l===void 0||f===void 0?void 0:l.find(f,b);if(R===void 0)return;m.preventDefault(),m.stopPropagation(),R.save();return}for(let b of ar)if(ba(m,b)){if(b.action==="closePanel"&&H.snapshot().active===null)return;m.preventDefault(),m.stopPropagation(),b.action==="nextPanel"?H.next():b.action==="previousPanel"?H.previous():Tn();return}}};return document.addEventListener("keydown",d,!0),()=>document.removeEventListener("keydown",d,!0)},[l,Tn,f,H]),(0,y.useEffect)(()=>{if(typeof document>"u")return;let d=dr({focusComposer:ki,hasModal:()=>Rn.current!==null||oe.current||De.current||sr(document)}),m=b=>d(b);return document.addEventListener("keydown",m,!0),()=>document.removeEventListener("keydown",m,!0)},[ki]),(0,y.useEffect)(()=>{if(Be===null||typeof document>"u")return;let d=m=>{m.key!=="Escape"||m.isComposing||(m.preventDefault(),m.stopPropagation(),$r())};return document.addEventListener("keydown",d,!0),()=>document.removeEventListener("keydown",d,!0)},[Be,$r]);let vi=(0,y.useMemo)(()=>Gt(ot),[ot]),Bt=(0,y.useMemo)(()=>er(Q,we,ve,tt,{ignored:vi,showIgnored:Ke,hiddenLabel:d=>t("state.hiddenDirectory").replace("{count}",String(d))}),[Q,we,ve,tt,vi,Ke,t]),[yn,wi]=(0,y.useState)(""),[Si,Ot]=(0,y.useState)([]),[Ri,jt]=(0,y.useState)(null),[Kd,lt]=(0,y.useState)(!1),[Gd,Vd]=(0,y.useState)(0),qd=(0,y.useCallback)(()=>Vd(d=>d+1),[]);(0,y.useEffect)(()=>{let d=Pa(yn);if(d===void 0){Ot([]),jt(null),lt(!1);return}let m=()=>{let j=Ta(qn(be.current),d);Ot(wo(j.map(K=>({path:K.path,kind:K.kind==="directory"?"directory":"file"})),ve)),jt("loaded"),lt(!1)},b=c?.();if(b===void 0||f===void 0){m();return}let R=new AbortController;return lt(!0),Promise.resolve(b.list(f,d,R.signal)).then(j=>{if(R.signal.aborted)return;let K=Ra(j);Ot(wo(K,ve)),jt("index"),lt(!1)},j=>{R.signal.aborted||(console.debug(`[${me}] the file index failed, searching listed rows instead`,j),m())}),()=>R.abort()},[yn,f,ve,c]);let Ur=Ri!==null,Ud=Ur?Si:Bt;(0,y.useEffect)(()=>{let d=Kr.current;if(d===void 0)return;let m=qn(be.current).find(b=>b.path===d);m!==void 0&&(Kr.current=void 0,m.kind==="directory"&&(Hn(d,m.kind),de(b=>new Set(b).add(d))),st(d,void 0,!0))},[Bt,st,Hn]),(0,y.useEffect)(()=>{if(It===void 0)return;let d=Q.get(It.path);if(d===void 0||d.status==="loading"||(xi(void 0),d.status!=="ready"))return;let m=ea(d.nodes,It.path);m!==void 0&&H.open(m,1,!1)},[It,Q,H]);let[Xd,_t]=(0,y.useState)(void 0),Pi=(0,y.useRef)(!1);(0,y.useEffect)(()=>{if(Pi.current||typeof document>"u")return;let d=na({rows:Bt,panelCount:H.snapshot().panels.length,hasModal:sr(document)});d.kind!=="skip"&&(Pi.current=!0,!Gr.current&&(d.open!==void 0&&H.open(d.open),_t({path:d.focus})))},[Bt,H]);let Yd=(0,y.useCallback)(()=>_t(void 0),[]),ct=ve===void 0?void 0:Object.keys(ve).length,Jd=ve===void 0?"neutral":Object.values(ve).some(d=>d.status==="conflicted")?"conflict":ct===0?"success":"warning",Ti=zi(ee),Zd=(0,y.useCallback)(d=>{if(f===void 0||x===void 0)return;if(we.has(d)){de(b=>{let R=new Set(b);return R.delete(d),R});return}de(b=>new Set(b).add(d));let m=Q.get(d);(m===void 0||m.status==="failed")&&fe(d,f,x)},[we,Q,f,x,fe]),Ci=(0,y.useCallback)(d=>{f===void 0||x===void 0||fe(d,f,x)},[f,x,fe]);(0,y.useEffect)(()=>{let d=!0;if(k.current=!1,f===void 0){M(An(new Date().toISOString()));return}return re.load(f).then(m=>{d&&!k.current&&M(m)}).catch(()=>{}),()=>{d=!1}},[re,f]);let Qd=(0,y.useCallback)(d=>{let m=[...ht(d),d];if(de(b=>{let R=new Set(b);for(let j of m)R.add(j);return R}),f!==void 0&&x!==void 0){let b=m.filter(R=>be.current.get(R)?.status!=="ready");b.length>0&&Promise.all(b.map(R=>fe(R,f,x)))}_t({path:d})},[f,x,fe]),el=(0,y.useCallback)(d=>{H.open(d)},[H]),se=(0,y.useCallback)((d,m)=>{Ce.current+=1,ie({text:d,tone:m,seq:Ce.current})},[]),nl=(0,y.useCallback)(()=>{ie(null)},[]),Cn=(0,y.useCallback)(d=>{k.current=!0,M(d),f!==void 0&&re.save(f,d).catch(()=>{se(t("bookmarks.saveFailed"),"error")})},[se,re,f,t]),tl=(0,y.useCallback)(d=>{try{Cn(ad(S,d.id).tree),se(t("bookmarks.removed"),"ok")}catch{}},[se,S,Cn,t]),rl=(0,y.useCallback)((d,m)=>{try{Cn(ld(S,d,m))}catch{}},[S,Cn]);(0,y.useEffect)(()=>{if(V===void 0){W(void 0);return}let d=!0;return V.capabilities(f??"").then(m=>{d&&W(m.ok?m.capabilities:void 0)}),()=>{d=!1}},[V,f]),(0,y.useEffect)(()=>{let d=V?.ignored;if(f===void 0||V===void 0||typeof d!="function"){it([]);return}let m=new AbortController,b=!0;return Promise.resolve().then(()=>d.call(V,f,m.signal)).then(R=>{b&&it(R.ok?R.entries:[])}).catch(()=>{b&&it([])}),()=>{b=!1,m.abort()}},[f,V,nn]);let ol=(0,y.useCallback)(()=>{Lt(d=>{let m=!d;return Vf(m,fi()),m})},[]),il=(0,y.useCallback)((d,m,b)=>{let R=d===void 0?"":d.kind==="directory"?d.path:Gs(d.path);if(pn({row:d,anchor:m,absolutePath:void 0,trigger:b,createParent:R}),d===void 0||V===void 0)return;let j=d.path;V.info(f??"",j).then(K=>{pn(Ne=>Ne===null||Ne.row?.path!==j?Ne:{...Ne,absolutePath:K.ok?K.info.absolutePath:void 0})})},[f,V]),al=(0,y.useCallback)(()=>pn(null),[]),sl=(0,y.useCallback)((d,m,b)=>{Qe({key:d,anchor:m,trigger:b})},[]),dl=(0,y.useCallback)(()=>Qe(null),[]),Wt=(0,y.useCallback)(()=>{let d=N.inputActions;return f===void 0||d===void 0?void 0:{session:!0,insertReference:typeof p?.(f)?.insertReference=="function",source:g?.()===!0}},[N.inputActions,g,p,f]),zt=(0,y.useCallback)((d,m,b)=>{let R=N.inputActions;if(f===void 0||R===void 0){se(t("notice.referenceFailed"),"error");return}let j=p?.(f),K=zs(d,m,b),Ne=$s({captureSpan:()=>{let pe=R.captureInsertion?.();return pe===void 0?void 0:{start:pe.start,end:pe.end,draftRev:pe.draftRev}},insertReference:(pe,ut)=>j?.insertReference?.(pe,ut)??!1,insertText:(pe,ut)=>R.insertText?.(pe,ut)??!1,canInsertReference:g?.()===!0},K);if(Ne==="failed"){se(t("notice.referenceFailed"),"error"),j?.notify?.("error",t("notice.referenceFailed"));return}j?.focus?.(),Ne==="text"&&se(t("notice.referenced").replace("{name}",K.label),"ok")},[se,N.inputActions,p,f,t]),ll=(0,y.useCallback)(d=>{let m=ke;if(Qe(null),m===null)return;if(d===un.reference){let R=H.snapshot().panels.find(K=>K.key===m.key);if(R===void 0)return;let j=qn(be.current).find(K=>K.path===R.path);zt(R.path,Fr(R.path),j?.kind==="directory"?"directory":"file");return}if(d===un.close){Tn(m.key);return}let b=d===un.closeOthers?"others":d===un.closeRight?"right":void 0;b!==void 0&&Le(Ma(H.snapshot().panels,m.key,b))},[Le,zt,Tn,H,ke]);oe.current=Z!==null,De.current=ke!==null;let $t=(0,y.useMemo)(()=>Rd({remotes:jn,root:wn,absolutePath:Z?.absolutePath,kind:Z?.row?.kind??"file",head:ee}),[Z?.absolutePath,Z?.row?.kind,wn,ee,jn]),Xr=(0,y.useCallback)(d=>t("notice.revealFailed").replace("{reason}",t(`notice.reveal.${d.code}`)),[t]),cl=(0,y.useCallback)(d=>{let m=Z;if(pn(null),m===null)return;if(d===ce.createFile||d===ce.createFolder){let R=m.createParent;if(R===void 0)return;xe({kind:d===ce.createFolder?"directory":"file",parent:R,error:void 0,busy:!1});return}let b=m.row;if(b!==void 0){if(d.startsWith(`${ce.copyRemote}.`)){let R=$t.find(j=>j.id===d);if(R===void 0)return;Ln(R.url).then(j=>{se(j?t("notice.copiedRemote").replace("{remote}",R.label):t("notice.copyFailed"),j?"ok":"error")});return}if(d===ce.copyRelative){Ln(b.path).then(R=>{se(t(R?"notice.copiedRelative":"notice.copyFailed"),R?"ok":"error")});return}if(d===ce.copyAbsolute){let R=m.absolutePath;if(R===void 0)return;Ln(R).then(j=>{se(t(j?"notice.copiedAbsolute":"notice.copyFailed"),j?"ok":"error")});return}if(d===ce.addBookmark){I({mode:"add",target:{name:b.name,path:b.path,kind:b.kind}});return}if(d===ce.reference){zt(b.path,b.name,b.kind);return}if(d===ce.reveal){if(V===void 0){se(Xr({code:"unsupported",message:""}),"error");return}V.reveal(f??"",b.path).then(R=>{if(!R.ok){se(Xr(R.error),"error");return}let j=t(`menu.manager.${v?.fileManager??"directory"}`);se(t("notice.revealed").replace("{manager}",j),"ok")})}}},[se,v,Z,zt,$t,Xr,f,t,V]),ul=(0,y.useCallback)(d=>{let m=he;if(m===null)return;if(V===void 0||V.create===void 0){xe({...m,error:t("prompt.error.unsupported"),busy:!1});return}let b=f;if(b===void 0){xe({...m,error:t("prompt.error.no-workspace"),busy:!1});return}xe({...m,busy:!0,error:void 0}),V.create(b,m.parent,d,m.kind).then(R=>{if(!R.ok){xe(K=>K===null?K:{...K,busy:!1,error:t(`prompt.error.${R.error.code}`)});return}xe(null);let j=R.path;if(x!==void 0&&fe(m.parent,b,x),m.kind==="file"){H.open(j),se(t("notice.createdFile"),"ok");return}de(K=>new Set(K).add(j)),x!==void 0&&fe(j,b,x),_t({path:j}),se(t("notice.createdFolder"),"ok")})},[se,x,fe,he,f,H,t,V]),fl=(0,y.useCallback)(()=>xe(null),[]),pl=(0,y.useMemo)(()=>Z===null?[]:Vs({row:Z.row,notices:{workspace:V!==void 0},capabilities:v,absolutePath:Z.absolutePath,createParent:Z.createParent,remoteLinks:Z.row===void 0?void 0:$t,bookmarkTarget:Z.row===void 0?void 0:{name:Z.row.name,path:Z.row.path,kind:Z.row.kind},inputTarget:Wt()},t),[v,Z,Wt,$t,t,V]),Ei=(0,y.useMemo)(()=>ke===null?[]:qs({panels:je.panels,key:ke.key,inputTarget:Wt()},t),[je.panels,Wt,t,ke]),Yr=(0,y.useCallback)(d=>{let m=qn(be.current).find(b=>b.path===d);if(Hn(d,m?.kind),m?.kind==="directory"){de(b=>new Set(b).add(d));return}H.open(d)},[Hn,H]),ml=(0,y.useCallback)(()=>{Hr.current!==void 0&&Yr(Hr.current)},[Yr]),Ht=(0,y.useCallback)(()=>{wi(""),Ot([]),jt(null),lt(!1),document.querySelector('[data-testid="fs-tree-scroll"]')?.focus({preventScroll:!0})},[]);(0,y.useEffect)(()=>{if(yn===""||typeof document>"u")return;let d=m=>{m.key!=="Escape"||m.isComposing||m.defaultPrevented||Rn.current!==null||sr(document)||(m.preventDefault(),m.stopPropagation(),Ht())};return document.addEventListener("keydown",d,!0),()=>document.removeEventListener("keydown",d,!0)},[yn,Ht]);let gl=()=>de(new Set),yl=()=>Ft(d=>d+1),hl=f===void 0?"no-session":x===void 0?"no-service":ae===void 0||ae.status==="loading"?"loading":ae.status==="failed"?"failed":ae.nodes.length===0?"empty":"tree";return(0,L.jsxs)("section",{className:"fx-root","data-workbench-view":"fs-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":hl,"data-session":f??"","data-testid":"fs-explorer-view",children:[(0,L.jsxs)("header",{className:"fx-head",children:[(0,L.jsx)("span",{className:"fx-head-icon","aria-hidden":"true",children:(0,L.jsx)(Qn,{open:!0})}),(0,L.jsx)("h2",{className:"fx-title",children:t("view.title")}),(0,L.jsx)("span",{className:"fx-scope",children:t("view.scope")}),(0,L.jsx)(Js,{tree:S,t,onOpenFile:el,onOpenFolder:Qd,onCreateGroup:d=>U({mode:"group",parentId:d}),onRename:d=>U({mode:"rename",node:d}),onRemove:tl,onMove:d=>I({mode:"move",node:d}),onReorder:rl}),(0,L.jsxs)("div",{className:"fx-head-meta",children:[ae?.status==="ready"?(0,L.jsxs)("span",{children:[(0,L.jsx)("b",{children:ae.nodes.length})," ",t("head.entries")]}):null,ot.length===0?null:(0,L.jsx)("button",{type:"button",className:"fx-btn","data-testid":"fs-toggle-ignored","data-on":Ke?"true":"false","aria-pressed":Ke,title:t(Ke?"head.hideIgnored":"head.showIgnored"),"aria-label":t(Ke?"head.hideIgnored":"head.showIgnored"),onClick:ol,children:(0,L.jsx)($f,{open:Ke})}),(0,L.jsx)("button",{type:"button",className:"fx-btn","data-testid":"fs-search-open","data-open":yn===""?"false":"true",title:t("search.open"),"aria-label":t("search.open"),"aria-pressed":yn!=="",onClick:()=>{yn!==""?Ht():qd()},children:(0,L.jsx)(gs,{})}),(0,L.jsx)("button",{type:"button",className:"fx-btn",title:t("head.collapseAll"),"aria-label":t("head.collapseAll"),disabled:we.size===0,onClick:gl,children:(0,L.jsx)(ys,{})}),(0,L.jsx)("button",{type:"button",className:"fx-btn",title:t("head.refresh"),"aria-label":t("head.refresh"),disabled:f===void 0||x===void 0||ae?.status==="loading",onClick:yl,children:(0,L.jsx)(ms,{})})]})]}),D===null?null:(0,L.jsx)(Yf,{notice:D,onDone:nl}),(0,L.jsx)("div",{className:"fx-main",children:f===void 0?(0,L.jsx)(Or,{title:t("state.noSession.title"),description:t("state.noSession.description"),testId:"fs-no-session"}):x===void 0?(0,L.jsx)(Or,{title:t("state.noService.title"),description:t("state.noService.description"),testId:"fs-no-service"}):ae===void 0||ae.status==="loading"?(0,L.jsxs)("div",{className:"fx-loading","data-testid":"fs-loading",children:[(0,L.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}),t("state.loading")]}):ae.status==="failed"?(0,L.jsx)(Or,{title:t("state.failed.title"),description:ae.message??t("state.failed.description"),actionLabel:t("action.retry"),onAction:()=>Ci(""),testId:"fs-failed"}):ae.nodes.length===0?(0,L.jsx)(Or,{title:t("state.emptyWorkspace.title"),description:t("state.emptyWorkspace.description"),testId:"fs-empty"}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("div",{className:"fx-tree-pane",style:G===null?void 0:{"--fx-tree-width":`${G}px`},children:[(0,L.jsx)(vd,{t,value:yn,origin:Ri,count:Si.length,busy:Kd,onChange:wi,onStep:d=>st(void 0,d,!1),onActivate:ml,onClose:Ht,focusSignal:Gd}),(0,L.jsx)(hs,{rows:Ud,selectedPath:Sn===void 0?Xe:void 0,entryFocus:Ur?void 0:Xd,t,onToggle:Zd,onSelect:d=>Ur?Yr(d):H.open(d),onRetry:Ci,onEntryFocusSettled:Yd,onContextMenu:il,cursorRequest:jd,initialCursorPath:F.cursor,initialScrollTop:F.scrollTop,onCursorMove:d=>{Hr.current=d,d===void 0?delete F.cursor:F.cursor=d},onScrollTopChange:d=>{F.scrollTop=d}},f??"")]}),(0,L.jsx)("div",{ref:rn,className:"fx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":t("pane.resize"),"aria-valuemin":180,"aria-valuemax":520,"aria-valuenow":G??void 0,title:t("pane.resizeHint"),tabIndex:0,"data-testid":"fs-pane-handle",onPointerDown:zd,onPointerMove:$d,onPointerUp:Vr,onPointerCancel:Vr,onLostPointerCapture:Vr,onKeyDown:Hd,onDoubleClick:qr}),(0,L.jsxs)("div",{className:"fx-editor",children:[(0,L.jsx)(La,{panels:je.panels,active:je.active,t,onActivate:d=>H.activate(d),onClose:Tn,onStep:d=>d===1?H.next():H.previous(),onTabMenu:sl,documents:l,sessionId:f}),Be===null?null:(0,L.jsx)(Na,{name:fr(Be.path),t,saving:zn,error:tn,onSave:Bd,onDiscard:Od,onCancel:$r}),(0,L.jsx)("div",{className:"fx-editor-body",children:je.panels.length===0?(0,L.jsx)(Ia,{t}):je.panels.map((d,m)=>{let b=d.key===je.active;return(0,L.jsx)("div",{className:"fx-panel",id:`fx-panel-${m}`,role:"tabpanel","aria-labelledby":`fx-tab-${m}`,hidden:!b,"data-line":d.line,"data-testid":"fs-panel",children:(0,L.jsx)(Os,{sessionId:f,files:x,path:d.path,revision:d.revision,git:C,t,visible:b,renderers:a,documents:l,locate:O,onOpenPeer:Wd,initialScroll:B(d.key),onScrollChange:R=>{(F.previews??={})[d.key]=R}})},d.key)})})]})]})}),Z===null?null:(0,L.jsx)(ti,{entries:pl,anchor:Z.anchor,onSelect:cl,onClose:al,...Z.trigger===void 0?{}:{returnFocus:()=>Z.trigger??null}}),ke===null||Ei.length===0?null:(0,L.jsx)(ti,{entries:Ei,anchor:ke.anchor,onSelect:ll,onClose:dl,returnFocus:()=>ke.trigger}),he===null?null:(0,L.jsx)(Ct,{kind:he.kind,parent:he.parent,t,error:he.error,busy:he.busy,onSubmit:ul,onCancel:fl}),E===null?null:(0,L.jsx)(ud,{tree:S,target:E.mode==="add"?E.target:void 0,t,mode:E.mode,...E.mode==="move"?{node:E.node}:{},onCommit:d=>{let m=E.mode;Cn(d),I(null),se(t(m==="move"?"bookmarks.moved":"bookmarks.added"),"ok")},onClose:()=>I(null)}),$===null?null:(0,L.jsx)(Ct,{kind:"directory",parent:"",t,initialName:$.mode==="rename"?$.node.name:t("bookmarks.newGroup"),titleKey:$.mode==="rename"?"bookmarks.rename":"bookmarks.newGroup",onSubmit:d=>{let m=$;U(null);try{if(m.mode==="rename"){Cn(sd(S,m.node.id,d)),se(t("bookmarks.renamed"),"ok");return}let b=St("group",{id:Hf(),name:d,createdAt:Date.now()});Cn(Tt(S,m.parentId,b)),se(t("bookmarks.groupCreated"),"ok")}catch{se(t("bookmarks.saveFailed"),"error")}},onCancel:()=>U(null)}),ae?.status==="ready"?(0,L.jsxs)("footer",{className:"fx-foot","data-testid":"fs-foot",children:[(0,L.jsxs)("span",{children:[t("view.scope")," ",(0,L.jsx)("b",{children:ae.nodes.length})," ",t("head.entries")]}),ae.truncated?(0,L.jsx)("span",{className:"fx-foot-warn",children:yt({entries:ae.nodes,truncated:!0,total:ae.total}).label}):null,(0,L.jsxs)("span",{className:"fx-foot-git","data-state":ct===void 0?"none":"ready","data-testid":"fs-git-status",children:[(0,L.jsx)("span",{className:"fx-foot-dot fx-tone","data-tone":Jd,"aria-hidden":"true"}),ct===void 0?t("status.unavailable"):ct===0?t("status.clean"):t("status.summary").replace("{count}",String(ct))]}),Ti===null?null:(0,L.jsxs)("span",{className:"fx-foot-branch","data-testid":"fs-branch",title:t("foot.branch"),children:[Ti,ee?.upstream!==void 0&&(ee.ahead??0)>0?(0,L.jsx)("span",{className:"fx-foot-ahead",children:`\u2191${String(ee.ahead)}`}):null,ee?.upstream!==void 0&&(ee.behind??0)>0?(0,L.jsx)("span",{className:"fx-foot-behind",children:`\u2193${String(ee.behind)}`}):null]}),(0,L.jsx)("span",{className:"fx-spacer"}),(0,L.jsx)("span",{children:t("foot.order")})]}):null]})}return P}var Fd=["slots","locale","workbench","remote"];function Qf(e){let n=e.locale.getSnapshot?.();return typeof n?.active=="string"?n.active:"en"}var jr,_r,pi,Wr,mi,Ld;function Md(e){return mi=e,Wr!==void 0||(Wr=xa({open:(n,t,r)=>{let o=mi;return o===void 0?Promise.resolve({ok:!1,code:"unavailable",message:"the client context is gone"}):ya(o)(n,t,r)},save:(n,t)=>{let r=mi;return r===void 0?Promise.resolve({ok:!1,code:"unavailable",message:"the client context is gone"}):ha(r)(n,t)}})),Wr}function ep(){if(pi!==void 0)return pi;let e=Er({warn:n=>Ld?.(n)});for(let n of Mr())e.register(n);return pi=e,e}var zr,On;function Nd(e){return n=>{let t=e.get?.("sessions"),r=e.get?.("conversation");if(t?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=t.scope(n);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,a=o.focus,l=o.notify;return{...typeof i=="function"?{insertReference:(u,s)=>i.call(o,u,s)}:{},...typeof a=="function"?{focus:()=>a.call(o)}:{},...typeof l=="function"?{notify:(u,s)=>l.call(o,u,s)}:{}}}}function Id(e){let n=e.workbench;if(n==null)return()=>{};Ld=h=>e.logger?.warn?.(h);let t=ep(),r={version:Ns,renderers:t,registerRenderer:h=>t.register(h),documents:Md(e)};_r?.();let o=e.provide?.(Go,r);o===void 0&&e.logger?.warn?.(`${mt}: ctx.provide unavailable, ${Go} service not registered`),_r=o,jr?.();let i=e.locale.register(mt,{zh:{...fo,...Ro.zh,...Xo.zh},en:{...po,...Ro.en,...Xo.en}});jr=i;let a=e.locale.bind(mt),l=_s(typeof document>"u"?void 0:document),u=fa(e),s=Ks(e,()=>Hs(e.workbench)),c=Ed({workbench:n,version:n.version,t:a,files:ws(e),status:Cs(e),git:Ps(e),renderers:t,documents:Md(e),locate:h=>ga(e,h),workspace:()=>wd(e),fileReferences:Sa(e),reference:Nd(e),referenceSourceAvailable:()=>s.available});zr?.();let p=uo(e,n);zr=p;let g;return e.slots.inject(Zr,()=>{On?.();let h=e.slots.register({name:Zr,id:le,order:100,label:()=>mo(Qf(e)),locale:mt},c);return On=h,g=h,()=>{h(),On===h&&(On=void 0)}}),()=>{g!==void 0&&On===g&&(On(),On=void 0),g=void 0,o?.(),_r===o&&(_r=void 0),p(),zr===p&&(zr=void 0),s.dispose(),l(),u(),i(),jr===i&&(jr=void 0)}}var Ad={createBuiltinRenderers:Mr,buildTree:Kn,describeListing:yt,iconFor:hn,computeTreeWindow:Zt,flattenTree:er,badgeFor:xn,formatSize:nr,joinPath:_e,listingPath:Gn,parseFocus:Qt,consumeViewRequest:pr,createPanelStack:So,createEscapeHandler:dr,KEYMAP:ar,tabLabel:mo,indexIgnoredPaths:Gt,isIgnoredPath:Vt,normalizeListing:In,normalizeStatusSnapshot:Cr,buildWorkspaceMap:Yt,workspaceTagFor:Jt,parseStatusZ:qt,statusTone:gt,statusBadge:Ut,createPreviewLoader:br,renderMarkdown:mr,languageFor:yr,isMarkdownFile:Yn,describePage:kr,classifyPreviewFailure:ln,normalizePreviewPage:Jn,previewChunkRoute:Xa,canBridgeFile:tr,decideBridge:lo,focusForFileAddress:so,forwardFocus:co,registerAddressBridge:uo},Dd={name:"dsh-fs-explorer",inject:Fd,apply:Id,__test:Ad};function np(e){Qa(e),Ua(e)}var tp=Dd;

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
