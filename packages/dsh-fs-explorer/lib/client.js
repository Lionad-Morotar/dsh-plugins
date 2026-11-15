window.__ModuleLoader__.load({
  id: "dsh-fs-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var eo=Object.defineProperty;var Nl=Object.getOwnPropertyDescriptor;var Il=Object.getOwnPropertyNames;var Al=Object.prototype.hasOwnProperty;var Bl=(e,n)=>{for(var t in n)eo(e,t,{get:n[t],enumerable:!0})},Dl=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Il(n))!Al.call(e,o)&&o!==t&&eo(e,o,{get:()=>n[o],enumerable:!(r=Nl(n,o))||r.enumerable});return e};var Ol=e=>Dl(eo({},"__esModule",{value:!0}),e);var Sp={};Bl(Sp,{__test:()=>Yd,apply:()=>Xd,boot:()=>vp,clientPlugin:()=>Jd,createReferenceResolver:()=>Ud,default:()=>wp,inject:()=>Vd});module.exports=Ol(Sp);var Gn=require("react");var ji="dsh-resource://file/";function _i(e){try{return decodeURIComponent(e)}catch{return e}}function pt(e){if(!e.startsWith(ji))return null;let n=e.slice(ji.length);if(!n.startsWith("session/"))return null;let t=n.slice(8),r=t.indexOf("/");if(r<=0)return null;let o=_i(t.slice(0,r)),i=t.slice(r+1),a=i.search(/[?#]/u),d=a<0?i:i.slice(0,a);return d.length===0?null:{sessionId:o,path:d.split("/").map(_i).join("/")}}function ln(e){return e.slice(e.lastIndexOf("/")+1)}var Wi=[{family:"scene3d",extensions:["glb","gltf","obj","stl","3mf"],titleKey:"scene3d.title",claims:["workbench","sidebar"]},{family:"raster",extensions:["tif","tiff","avif"],titleKey:"raster.title",claims:["workbench","sidebar"]},{family:"cad",extensions:["dxf"],titleKey:"cad.title",claims:["workbench","sidebar"]},{family:"image",extensions:["png","jpg","jpeg","gif","webp","bmp","ico","svg"],titleKey:"image.title",claims:["workbench"]},{family:"pdf",extensions:["pdf"],titleKey:"pdf.title",claims:["workbench"]}];function $i(){return Wi.flatMap(e=>[...e.extensions])}function mt(e){let n=e.slice(e.lastIndexOf("/")+1),t=n.lastIndexOf(".");if(t<=0)return null;let r=n.slice(t+1).toLowerCase();return Wi.find(o=>o.extensions.includes(r))?.family??null}var Me="dsh-fs-explorer",no="conversation.view",le="fs-explorer";var gt="fs-explorer",zi="fsExplorerDocuments",Hi="fsExplorerWorkspace",Ki="\u76EE\u5F55\u8FC7\u5927\uFF0C\u4EC5\u663E\u793A\u524D";function Gi(e){return`\u5DF2\u9690\u85CF ${String(e)} \u4E2A\u5FFD\u7565\u9879`}var to={chunk:"client.preview.js"};var Kt={scene3d:"client.scene3d.js",raster:"client.raster.js",cad:"client.cad.js",image:"client.image.js",pdf:"client.pdf.js"};function Vi(e){let n=e.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/\/+$/u,"");return n.trim()===""?"":n}function Gt(e){let n=new Set;if(!Array.isArray(e))return n;for(let t of e){if(typeof t!="string")continue;let r=Vi(t);r===""||r==="."||n.add(r)}return n}function Vt(e,n){if(n===void 0||n.size===0)return!1;let t=Vi(e);if(t===""||t===".")return!1;if(n.has(t))return!0;let r=t.lastIndexOf("/");for(;r>0;){let o=t.slice(0,r);if(n.has(o))return!0;r=o.lastIndexOf("/")}return!1}var jl={modified:"warning",added:"success",deleted:"danger",renamed:"accent",untracked:"info",conflicted:"conflict"},_l={modified:"M",added:"A",deleted:"D",renamed:"R",untracked:"U",conflicted:"!"},Wl=new Set(["modified","added","deleted","renamed","untracked","conflicted"]);function Ui(e){return typeof e=="string"&&Wl.has(e)}function qi(e,n){let t=[],r=0;for(let o=0;o<n;o+=1){let i=e.indexOf(" ",r);if(i<0)return null;t.push(e.slice(r,i)),r=i+1}return{fields:t,rest:e.slice(r)}}function $l(e,n){return e==="D"||n==="D"?"deleted":e==="A"||n==="A"?"added":e==="R"||n==="R"||e==="C"||n==="C"?"renamed":e==="U"||n==="U"?"conflicted":"modified"}function qt(e){let n={};if(typeof e!="string"||e==="")return n;let t=e.split("\0");for(let r=0;r<t.length;r+=1){let o=t[r];if(o===void 0||o===""||o.startsWith("# "))continue;let i=o[0];if(i==="?"){if(o[1]!==" ")continue;let a=o.slice(2);a!==""&&(n[a]={status:"untracked"});continue}if(i!=="!"){if(i==="1"||i==="2"){let a=qi(o.slice(2),i==="1"?7:8);if(a===null)continue;let d=a.fields[0]??"",u=a.rest;if(u===""||d.length<2)continue;if(i==="2"){let s=t[r+1];if(s===void 0||s==="")continue;r+=1,n[u]={status:"renamed"};continue}n[u]={status:$l(d[0]??".",d[1]??".")};continue}if(i==="u"){let a=qi(o.slice(2),9);if(a===null)continue;let d=a.rest;if(d==="")continue;n[d]={status:"conflicted"}}}}return n}function yt(e){return Ui(e)?jl[e]:"neutral"}function Ut(e){return Ui(e)?_l[e]:"?"}function ro(e){return`status.${e}`}function Xt(e,n){if(n===void 0||e==="")return;let t=n[e];return t!==void 0?t.status:n[`${e.replace(/\/+$/u,"")}/`]?.status}function Xi(e){let{additions:n,deletions:t}=e;if(!(n===void 0||t===void 0))return n===null||t===null?{binary:!0}:{additions:n,deletions:t}}function Yi(e){return e===void 0?null:e.detached&&e.hash!==null?e.hash.slice(0,7):e.branch}function Ji(e,n){let t={...e};if(n===void 0)return t;for(let r of n){let o=t[r.path];o!==void 0&&(t[r.path]={...o,additions:r.additions,deletions:r.deletions})}return t}var zl=["conflicted","deleted","renamed","added","modified","untracked"];function Hl(e){return yt(zl.find(n=>e.has(n))??"modified")}function Zi(e){let n=new Map;if(e!==void 0)for(let[r,o]of Object.entries(e)){let i=r.replace(/\/+$/u,"");if(i==="")continue;let a=i.split("/"),d=r.endsWith("/")?a.length:a.length-1,u="";for(let s=0;s<d;s+=1){let c=a[s];if(c===void 0||c==="")continue;u=u===""?c:`${u}/${c}`;let f=n.get(u);f===void 0?n.set(u,{count:1,present:new Set([o.status])}):(f.count+=1,f.present.add(o.status))}}let t=new Map;for(let[r,o]of n)t.set(r,{count:o.count,tone:Hl(o.present)});return t}var na=[".gitmodules","pnpm-workspace.yaml","package.json","turbo.json","lerna.json"],ta=/^(?!\.{1,2}$)[^/*?{}[\]]+\/(\*\*|\*)$/u;function Kl(e){return ta.test(e)?e.slice(0,e.indexOf("/")):null}function Gl(e){let n=e.indexOf(" #"),t=(n>=0?e.slice(0,n):e).trim();if(t.length>=2){let r=t[0],o=t.at(-1);if(r==="'"&&o==="'"||r==='"'&&o==='"')return t.slice(1,-1)}return t}function Vl(e){let n=e.split(/\r?\n/u),t=[],r=0;for(;r<n.length&&!/^packages\s*:/u.test(n[r]??"");)r+=1;if(r===n.length)return t;for(r+=1;r<n.length;r+=1){let o=n[r]??"";if(o.trim()==="")continue;if(!/^\s/u.test(o))break;let i=/^(\s*)-\s+(.*)$/u.exec(o);if(i===null)continue;let a=Gl(i[2]??"");a!==""&&ta.test(a)&&t.push(a)}return t}function ql(e){let n=[],t,r=!1,o=()=>{r&&t!==void 0&&t!==""&&n.push(t),t=void 0};for(let i of e.split(/\r?\n/u)){let a=i.trim();if(a===""||a.startsWith("#")||a.startsWith(";"))continue;let d=/^\[(.+)\]$/u.exec(a);if(d!==null){o(),r=/^submodule(\s|$)/u.test(d[1]??"");continue}if(!r)continue;let u=/^path\s*=\s*(.*)$/u.exec(a);u!==null&&(t=(u[1]??"").trim().replace(/^\.\/+/u,"").replace(/\/+$/u,""))}return o(),[...new Set(n)]}function Qi(e){try{let n=JSON.parse(e);return n===null||typeof n!="object"||Array.isArray(n)?void 0:n}catch{return}}function ea(e){return Array.isArray(e)?e.filter(n=>typeof n=="string"):[]}function Yt(e,n){let t=new Map,r=e.get(".gitmodules");if(typeof r=="string")for(let d of ql(r))t.set(d,"submodule");let o=new Set,i=e.get("pnpm-workspace.yaml");if(typeof i=="string")for(let d of Vl(i))o.add(d);let a=e.get("package.json");if(typeof a=="string"){let d=Qi(a);if(d!==void 0){let u=d.workspaces,s=u!==null&&typeof u=="object"&&!Array.isArray(u)?u.packages:void 0;for(let c of ea(Array.isArray(u)?u:s))o.add(c)}}for(let d of["turbo.json","lerna.json"]){let u=e.get(d);if(typeof u!="string")continue;let s=Qi(u);if(s!==void 0)for(let c of ea(s.packages))o.add(c)}for(let d of o){let u=Kl(d);u!==null&&n.has(u)&&t.set(d,"package")}return t}function Jt(e,n){if(e===void 0||n==="")return;let t=e.get(n);if(t!==void 0)return t;let r=n.lastIndexOf("/");if(r>0&&e.get(`${n.slice(0,r)}/*`)==="package")return"package";for(let o=n.indexOf("/");o>0;o=n.indexOf("/",o+1))if(e.get(`${n.slice(0,o)}/**`)==="package")return"package"}var Ul=new Set([".git"]);function Xl(e){return Ul.has(e)}function io(e){return e.kind==="directory"||e.type==="directory"?"directory":"file"}function Hn(e){let n=[];for(let t of e){let r=typeof t?.name=="string"?t.name:"";if(r===""||Xl(r))continue;let o=io(t),i=typeof t.size=="number"&&Number.isFinite(t.size)?t.size:void 0;n.push(i===void 0?{name:r,kind:o}:{name:r,kind:o,size:i})}return n.sort((t,r)=>t.kind!==r.kind?t.kind==="directory"?-1:1:t.name.localeCompare(r.name,void 0,{numeric:!0,sensitivity:"base"})),n}var Yl=new Set(["ts","tsx","mts","cts","js","jsx","mjs","cjs","vue","svelte","astro","py","pyi","rb","go","rs","java","kt","kts","scala","clj","cljs","c","cc","cpp","cxx","h","hh","hpp","cs","fs","fsx","php","swift","m","mm","sh","bash","zsh","fish","ps1","bat","cmd","lua","r","sql","graphql","gql","proto","asm","s","wat","wasm","dart","ex","exs"]),Jl=new Set(["md","mdx","markdown","mdown","rst","adoc"]),Zl=new Set(["json","jsonc","json5","yaml","yml","toml","xml","csv","tsv","ndjson","sqlite","db","parquet","avro","lock","map"]),Ql=new Set(["png","jpg","jpeg","gif","webp","avif","svg","bmp","ico","tif","tiff","psd","heic","heif","raw","exr","hdr"]),ec=new Set(["css","scss","sass","less","styl","stylus","pcss","postcss","tailwind"]),nc=new Set(["zip","tar","gz","tgz","bz2","xz","7z","rar","jar","war","dmg","iso","zst"]),tc=new Set(["dockerfile","docker-compose.yml","docker-compose.yaml","makefile","cmakelists.txt","package.json","pnpm-workspace.yaml","tsconfig.json","jsconfig.json",".gitignore",".gitattributes",".gitmodules",".npmrc",".nvmrc",".editorconfig",".prettierrc",".eslintrc",".eslintignore",".prettierignore",".browserslistrc","vercel.json","netlify.toml","turbo.json","nx.json","lerna.json","biome.json","cargo.toml","go.mod","go.sum","requirements.txt","pyproject.toml","gemfile","rakefile"]);function ra(e){let n=ln(e.toLowerCase()),t=n.lastIndexOf(".");return t<=0?"":n.slice(t+1)}function kn(e,n="file"){if(n==="directory")return"folder";let t=ln(e.toLowerCase());if(tc.has(t)||t.startsWith(".env"))return"config";if(t==="readme"||t==="changelog"||t==="license")return"markdown";let r=ra(t);return r===""?"file":Yl.has(r)?"code":Jl.has(r)?"markdown":Zl.has(r)?"data":Ql.has(r)?"image":ec.has(r)?"style":nc.has(r)?"archive":"file"}var rc={dockerfile:"DK",makefile:"MK","package.json":"PKG","pnpm-workspace.yaml":"PNPM","tsconfig.json":"TS","jsconfig.json":"JS",".gitignore":"GIT",".gitattributes":"GIT",".npmrc":"NPM",".env":"ENV","readme.md":"MD",license:"LIC"},oc={json:"{}",jsonc:"{}",json5:"{}",yaml:"{}",yml:"{}",toml:"{}",xml:"<>",csv:"CSV",ts:"TS",tsx:"TSX",js:"JS",jsx:"JSX",mjs:"JS",cjs:"JS",md:"MD",mdx:"MD",png:"IMG",jpg:"IMG",jpeg:"IMG",gif:"IMG",webp:"IMG",svg:"SVG",css:"#",scss:"#",sass:"#",less:"#",zip:"ZIP",tar:"TAR",gz:"GZ",py:"PY",rs:"RS",go:"GO",sh:"SH"};function vn(e){let n=ln(e.toLowerCase()),t=rc[n];if(t!==void 0)return t;let r=ra(n),o=oc[r];return o!==void 0?o:r!==""?r.slice(0,3).toUpperCase():(n.replace(/[^A-Za-z0-9]/gu,"").slice(0,2)||"?").toUpperCase()}function ht(e){let n=Array.isArray(e.entries)?e.entries.length:0,t=e.truncated===!0,r=typeof e.total=="number"&&Number.isFinite(e.total)&&e.total>n?Math.trunc(e.total):n;return t?{truncated:!0,label:`${Ki} ${String(n)} \u9879`,total:r}:{truncated:!1,label:`${String(n)} \u9879`,total:r}}function Zt(e,n){let t=Math.max(1,n.rowHeight||1),r=Math.max(0,n.height||0),o=Math.max(0,Math.trunc(n.overscan??6)),i=Math.max(1,Math.ceil(r/t)),a=Math.max(0,e.length-i-o*2),d=Math.floor(Math.max(0,n.scrollTop)/t)-o,u=Math.min(Math.max(d,0),a),s=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,s),startIndex:u,endIndex:s}}function ao(e){let n=Math.max(1,e.rowHeight||1),t=Math.max(0,e.viewport||0),r=Math.max(0,e.scrollTop),o=Math.max(0,e.index)*n;return o<r?o:o+n>r+t?o+n-t:r}function oa(e,n){let t=n>0?n:1;return Math.max(1,Math.floor(Math.max(0,e)/2/t))}function ia(e,n,t,r){if(e.length===0)return;let o=Math.max(1,r);if(n===void 0)return t<0?e[e.length-1]:e[0];let i=t<0?e.filter(a=>a<n):e.filter(a=>a>n);if(i.length!==0)return t<0?i[i.length-o]??i[0]:i[o-1]??i[i.length-1]}function Kn(e){return e===""?".":e}function cn(e){return e.startsWith("/")||/^[A-Za-z]:[/\\]/u.test(e)||e.startsWith("\\\\")}function ze(e,n){let t=e.replace(/\/+$/u,"");return t===""?n:`${t}/${n}`}function xt(e){let n=e.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").split("/").filter(Boolean),t=[],r="";for(let o of n.slice(0,-1))r=ze(r,o),t.push(r);return t}function oo(e){return e===void 0?1:Math.max(1,Number.parseInt(e,10))}function Qt(e){if(typeof e!="string")return;let n=e.trim(),t=/^git:([0-9a-f]{4,64}):(\d+):(.+)$/iu.exec(n);if(t!==null){let s=oo(t[2]),c=(t[3]??"").replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/^\/+/u,"");return c===""||s<1?void 0:{path:c,line:s,absolute:!1,revision:(t[1]??"").toLowerCase()}}let r=/^reveal:(.+)$/u.exec(n);if(r!==null){let s=(r[1]??"").replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/^\/+/u,"");return s===""?void 0:{path:s,line:1,absolute:!1,reveal:!0}}let o=/^enter:(.+)$/u.exec(n);if(o!==null){let s=(o[1]??"").replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/\/+$/u,"");return s===""?void 0:cn(s)?{path:s,line:1,absolute:!0,enter:!0}:{path:s.replace(/^\/+/u,""),line:1,absolute:!1,enter:!0}}let i=/^abs:(.+?)(?::(\d+))?$/u.exec(n);if(i!==null){let s=(i[1]??"").replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");return s===""?void 0:{path:s,line:oo(i[2]),absolute:!0}}let a=/^path:(.+?)(?::(\d+))?$/u.exec(n);if(a===null)return;let u=(a[1]??"").replace(/\\/gu,"/").replace(/^\.\//u,"").replace(/^\/+/u,"");if(u!=="")return{path:u,line:oo(a[2]),absolute:!1}}function aa(e){return e.selectionMoved?!0:e.cursorPath===void 0}function sa(e,n){let t=e.findIndex(o=>o.type==="entry"&&o.path===n),r=e[t];if(!(r?.type!=="entry"||!r.expanded))for(let o=t+1;o<e.length;o+=1){let i=e[o];if(i?.type==="entry"){if(i.depth<=r.depth)return;if(i.depth===r.depth+1)return o}}}function er(e,n,t,r,o){let i=[],a=Zi(t),d=o?.showIgnored===!1,u=o?.hiddenLabel??Gi,s=(c,f)=>{let g=e.get(c);if(g===void 0||g.status!=="ready")return;let y=0;for(let w of g.nodes){let T=ze(c,w.name),F=w.kind==="directory",p=Vt(T,o?.ignored);if(p&&d){y+=1;continue}let B=F&&n.has(T),O=F||t===void 0?void 0:t[T],L=O?.status??(F?void 0:Xt(T,t)),S=O===void 0?void 0:Xi(O),v=F?a.get(T):void 0,j=F?Jt(r,T):void 0;if(i.push({type:"entry",path:T,name:w.name,kind:w.kind,depth:f,expanded:B,...w.size===void 0?{}:{size:w.size},...L===void 0?{}:{status:L},...v===void 0?{}:{statusCount:v.count,statusTone:v.tone},...S===void 0?{}:{diff:S},...j===void 0?{}:{tag:j},...p?{ignored:!0}:{}}),!B)continue;let N=e.get(T);if(N===void 0||N.status==="loading"){i.push({type:"status",key:`${T}:loading`,path:T,depth:f+1,state:"loading"});continue}if(N.status==="failed"){i.push({type:"status",key:`${T}:failed`,path:T,depth:f+1,state:"failed",message:N.message??"\u52A0\u8F7D\u5931\u8D25"});continue}if(N.nodes.length===0){i.push({type:"status",key:`${T}:empty`,path:T,depth:f+1,state:"empty"});continue}s(T,f+1),N.truncated&&i.push({type:"status",key:`${T}:truncated`,path:T,depth:f+1,state:"truncated",label:ht({entries:N.nodes,truncated:!0,total:N.total}).label})}y>0&&g.nodes.length===y&&i.push({type:"status",key:`${c}:hidden`,path:c,depth:f,state:"empty",label:u(y)})};return s("",0),i}var da=new Set(["readme","readme.md","readme.markdown","readme.mdx","readme.txt"]);function ic(e){let n=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return(n<0?e:e.slice(n+1)).toLowerCase()}function ac(e){return e.find(n=>n.type==="entry"&&n.depth===0&&n.kind==="file"&&da.has(ic(n.path)))}var sc=[...da,"index.md","index.markdown"];function la(e,n){for(let t of sc){let r=e.find(o=>o.kind==="file"&&o.name.toLowerCase()===t);if(r!==void 0)return ze(n,r.name)}}function ca(e){if(e.hasModal)return{kind:"skip",reason:"modal"};if(e.rows.length===0)return{kind:"skip",reason:"no-rows"};if(e.panelCount>0)return{kind:"tree",open:void 0,focus:void 0};let n=ac(e.rows);return n===void 0?{kind:"tree",open:void 0,focus:void 0}:{kind:"tree",open:n.path,focus:n.path}}function nr(e){if(!Number.isFinite(e)||e<0)return"";let n=["B","KB","MB","GB","TB"],t=e,r=0;for(;t>=1024&&r<n.length-1;)t/=1024,r+=1;let o=r===0||t>=10?0:1;return`${t.toFixed(o)} ${n[r]??"B"}`}var so="dsh-fs-explorer:bridge",dc="fs-explorer-bridge",ma="dsh-resource://file/**",lo="sidebar.right.pane.tab",lc=new Set(["md","markdown","mdx","mdown","rst","adoc","txt","text","log","json","jsonc","json5","jsonl","ndjson","yml","yaml","toml","xml","csv","tsv","ts","tsx","mts","cts","js","jsx","mjs","cjs","vue","svelte","astro","py","pyi","rb","go","rs","java","kt","kts","scala","clj","cljs","c","cc","cpp","cxx","h","hh","hpp","cs","fs","fsx","php","swift","m","mm","lua","r","pl","sql","graphql","gql","proto","sh","bash","zsh","fish","ps1","bat","cmd","css","scss","sass","less","styl","html","htm","svg","ini","cfg","conf","env","properties","gitignore","gitattributes","gitmodules","npmrc","nvmrc","editorconfig","prettierrc","eslintrc","browserslistrc","lock","diff","patch"]),cc=new Set(["docx","pptx","xlsx","xls","fods","csv","tsv","doc","ppt"]),uc=new Set(["makefile","dockerfile","license","readme","changelog",".gitignore",".gitattributes",".gitmodules",".npmrc",".nvmrc",".editorconfig",".prettierrc",".eslintrc",".browserslistrc",".env"]),fc=new Set([...$i(),...lc]);function pc(e){let n=e.lastIndexOf(".");return n<=0?"":e.slice(n+1).toLowerCase()}function tr(e){if(typeof e!="string"||e==="")return!1;let n=ln(e).toLowerCase();if(n==="")return!1;let t=pc(n);return cc.has(t)?!1:uc.has(n)?!0:fc.has(t)}function mc(e){let n=e.search(/[?#]/u);if(n<0)return;let t=/[?&#]line=(\d+)/u.exec(e.slice(n));if(t!==null)return Math.max(1,Number.parseInt(t[1]??"",10))}function gc(e,n){for(let t of[e,n])if(typeof t=="number"&&Number.isFinite(t)&&t>=1)return Math.trunc(t);return 1}function fo(e,n){if(typeof e!="string")return;let t=pt(e);if(t===null)return;let r=t.path.replace(/\\/gu,"/");if(r==="")return;let o=gc(n,mc(e));return`${cn(r)?"abs:":"path:"}${r}:${String(o)}`}function po(e,n,t){if(e===void 0||e==="")return{action:"keep",reason:"no-address"};let r=pt(e);if(r===null)return{action:"keep",reason:"not-a-file-address"};if(n===void 0)return{action:"keep",reason:"no-session"};if(r.sessionId!==n)return{action:"keep",reason:"other-session"};if(!tr(r.path))return{action:"keep",reason:"refused"};let o=fo(e,t);return o===void 0?{action:"keep",reason:"not-a-file-address"}:{action:"open",focus:o}}function un(e,n){n===void 0?console.warn(`[${Me}] ${e}`):console.warn(`[${Me}] ${e}`,n)}function yc(e){console.debug(`[${Me}] ${e}`)}function co(e){return e!==null&&typeof e=="object"&&typeof e.register=="function"}function uo(e){return e!==null&&typeof e=="object"&&typeof e.close=="function"}function Mn(e,n){try{let t=e();return n(t)?t:void 0}catch{return}}function ua(e){return Mn(()=>e.sidebarRightTabs,co)??Mn(()=>typeof e.get=="function"?e.get("sidebarRightTabs"):void 0,co)}function fa(e){return Mn(()=>e.sidebarRight,uo)??Mn(()=>typeof e.get=="function"?e.get("sidebarRight"):void 0,uo)}function pa(e){return typeof e=="function"?e:()=>{}}var hc="dsh-resource://file/session/probe/src/main.ts";function xc(e){let n=Mn(()=>(typeof e.candidates=="function"?e.candidates(hc):[]).filter(r=>r.priority==="extension"&&r.id!==so),t=>Array.isArray(t)&&t.length>0);n!==void 0&&un(`another extension-band tab type already claims ${ma}: ${n.map(t=>String(t.id)).join(", ")}; ranking falls back to registration order, so a file link may still land there`)}function bc(e){for(let n of[e?.contentId,e?.record?.contentId,e?.address])if(typeof n=="string"&&n!=="")return n}function kc(e){let n=e?.navigation?.params?.line;if(typeof n=="number"&&Number.isFinite(n)&&n>=1)return Math.trunc(n);if(typeof n=="string"&&/^\d+$/u.test(n))return Math.max(1,Number.parseInt(n,10))}function vc(e,n){let t=e.viewFocus;if(t?.request?.(le,n),typeof e.openViewOrSwitch=="function"){let r=e.openViewOrSwitch(le,n);return(!r.opened||r.focused)&&t?.take(le),r}return typeof e.openView=="function"&&e.openView(le,n)?(t?.take(le),{opened:!0,focused:!0}):(t?.take(le),{opened:!1,focused:!1})}function mo(e,n,t,r){let o;try{o=vc(e,r)}catch(i){return un("the file workbench threw while switching views",i),e.viewFocus?.take(le),!1}if(!o.opened)return un(`the file workbench did not switch to ${le}; the tab stays as the reader's only route to the file`),!1;try{return n.close(t),!0}catch(i){return un("the forwarded tab could not be closed",i),!1}}function wc(e,n){function t({useTabInfo:r}){let i=r()?.tab,a=typeof i?.id=="string"&&i.id!==""?i.id:void 0,d=bc(i),u=kc(i),s=(0,Gn.useRef)(void 0);return(0,Gn.useEffect)(()=>{if(a===void 0){un("a forwarded tab arrived without an id; it cannot be closed after the switch");return}if(s.current===a)return;s.current=a;let c=po(d,e.currentSessionId(),u);if(c.action!=="open"){un(`left the forwarded tab standing (${c.reason})`,d);return}mo(e,n,a,c.focus)},[a,d,u]),null}return function(o){return typeof o.useTabInfo!="function"?(un(`the host did not inject useTabInfo into ${lo}; the bridge cannot forward`),null):(0,Gn.createElement)(t,{useTabInfo:o.useTabInfo})}}function go(e,n){let t=(d,u)=>{if(d===void 0||u===void 0)return;xc(d);let s;try{s=d.register({id:so,kind:dc,patterns:[ma],priority:"extension",canOpen:g=>{let y=pt(g);return y!==null&&tr(y.path)},title:g=>ln(pt(g)?.path??g)||g})}catch(g){un("the sidebar right refused the address bridge tab type",g);return}let c=wc(n,u),f;try{f=pa(e.slots.inject(lo,()=>e.slots.register({name:lo,key:so},c)))}catch(g){s(),un("the sidebar right refused the address bridge body",g);return}return()=>{f(),s()}},r=ua(e),o=fa(e);if(r!==void 0&&o!==void 0)return t(r,o)??(()=>{});let i=e.inject;if(typeof i!="function")return yc("the right sidebar is not mounted, so the address bridge stays unregistered"),()=>{};let a=i.call(e,["sidebarRightTabs","sidebarRight"],d=>{let u=Mn(()=>d.get?.("sidebarRightTabs"),co)??ua(d),s=Mn(()=>d.get?.("sidebarRight"),uo)??fa(d);return t(u,s)});return pa(a)}var yo={"tab.label":"\u6587\u4EF6","view.title":"\u6587\u4EF6","view.scope":"\u5DE5\u4F5C\u533A","bookmarks.label":"\u4E66\u7B7E","bookmarks.empty":"\u8FD8\u6CA1\u6709\u4E66\u7B7E","bookmarks.newGroup":"\u65B0\u5EFA\u7EC4\u2026","bookmarks.newGroup.reason":"\u5F53\u524D\u7248\u672C\u8FD8\u4E0D\u80FD\u65B0\u5EFA\u4E66\u7B7E\u7EC4","bookmarks.group":"\u4E66\u7B7E\u7EC4","bookmarks.file":"\u4E66\u7B7E\u6587\u4EF6","bookmarks.folder":"\u4E66\u7B7E\u76EE\u5F55","bookmarks.picker.add":"\u6DFB\u52A0\u4E66\u7B7E","bookmarks.picker.move":"\u79FB\u52A8\u5230\u7EC4","bookmarks.picker.addHere":"\u6DFB\u52A0\u5230\u8FD9\u91CC","bookmarks.picker.moveHere":"\u79FB\u5230\u8FD9\u91CC","bookmarks.picker.root":"\u6839\u76EE\u5F55","bookmarks.picker.empty":"\u8FD9\u4E00\u5C42\u8FD8\u6CA1\u6709\u7EC4","bookmarks.rename":"\u91CD\u547D\u540D","bookmarks.remove":"\u79FB\u9664","bookmarks.moveUp":"\u4E0A\u79FB","bookmarks.moveDown":"\u4E0B\u79FB","bookmarks.moveToGroup":"\u79FB\u5230\u7EC4\u2026","bookmarks.manage":"\u4E66\u7B7E\u64CD\u4F5C","bookmarks.added":"\u5DF2\u6DFB\u52A0\u4E66\u7B7E","bookmarks.moved":"\u5DF2\u79FB\u52A8\u4E66\u7B7E","bookmarks.removed":"\u5DF2\u79FB\u9664\u4E66\u7B7E","bookmarks.renamed":"\u5DF2\u91CD\u547D\u540D\u4E66\u7B7E","bookmarks.groupCreated":"\u5DF2\u65B0\u5EFA\u4E66\u7B7E\u7EC4","bookmarks.saveFailed":"\u4E66\u7B7E\u4FDD\u5B58\u5931\u8D25","view.tree":"\u5DE5\u4F5C\u533A\u6587\u4EF6\u6811","head.refresh":"\u5237\u65B0","head.refresh.disabled":"\u8BFB\u53D6\u4E2D\uFF0C\u6682\u65F6\u65E0\u6CD5\u5237\u65B0","head.collapseAll":"\u5168\u90E8\u6298\u53E0","head.entries":"\u9879","head.showIgnored":"\u663E\u793A Git \u5FFD\u7565\u9879","head.hideIgnored":"\u9690\u85CF Git \u5FFD\u7565\u9879","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0C\u6587\u4EF6\u6811\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"\u6587\u4EF6\u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5F53\u524D\u90E8\u7F72\u672A\u6302\u8F7D workspaceFiles \u670D\u52A1\uFF0C\u6587\u4EF6\u6811\u65E0\u6CD5\u8BFB\u53D6\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u5DE5\u4F5C\u533A\u2026","state.failed.title":"\u65E0\u6CD5\u8BFB\u53D6\u5DE5\u4F5C\u533A","state.failed.description":"\u8BF7\u68C0\u67E5\u5DE5\u4F5C\u533A\u6743\u9650\u540E\u91CD\u8BD5\u3002","state.emptyWorkspace.title":"\u5DE5\u4F5C\u533A\u4E3A\u7A7A","state.emptyWorkspace.description":"\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u8FD8\u6CA1\u6709\u53EF\u663E\u793A\u7684\u6587\u4EF6\u3002","state.emptyDirectory":"\u7A7A\u76EE\u5F55","state.hiddenDirectory":"\u5DF2\u9690\u85CF {count} \u4E2A\u5FFD\u7565\u9879","state.loadingDirectory":"\u6B63\u5728\u8BFB\u53D6\u2026","state.failedDirectory":"\u52A0\u8F7D\u5931\u8D25","state.truncated":"\u5DF2\u622A\u65AD","action.retry":"\u91CD\u8BD5","foot.order":"\u76EE\u5F55\u4F18\u5148","foot.truncated":"\u5217\u8868\u5DF2\u622A\u65AD","foot.branch":"\u5F53\u524D\u5206\u652F","panel.tabs":"\u6253\u5F00\u7684\u6587\u4EF6","panel.close":"\u5173\u95ED {name}","panel.empty.title":"\u6253\u5F00\u6587\u4EF6\u5F00\u59CB","panel.empty.description":"\u4ECE\u5DE6\u4FA7\u6587\u4EF6\u6811\u9009\u62E9\u6587\u4EF6\uFF0C\u6BCF\u4E2A\u6587\u4EF6\u4F1A\u5728\u8FD9\u91CC\u6253\u5F00\u4E00\u4E2A\u6807\u7B7E\u9875\u3002","panel.empty.keys":"\u5207\u6362\u9762\u677F\uFF0C\u5173\u95ED\u5F53\u524D\u9762\u677F","key.nextPanel":"\u4E0B\u4E00\u4E2A\u9762\u677F","key.previousPanel":"\u4E0A\u4E00\u4E2A\u9762\u677F","key.closePanel":"\u5173\u95ED\u5F53\u524D\u9762\u677F","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u6587\u4EF6\u6811\u5217\u5BBD","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","row.open":"\u5C55\u5F00\u76EE\u5F55","row.close":"\u6298\u53E0\u76EE\u5F55","row.file":"\u6587\u4EF6","row.directory":"\u76EE\u5F55","row.binary":"bin","tag.submodule":"git submodule\uFF08\u8BC6\u522B\u81EA .gitmodules\uFF09","tag.package":"workspace \u5B50\u5305\uFF08\u8BC6\u522B\u81EA\u5DE5\u4F5C\u533A\u6E05\u5355\uFF09","status.modified":"\u5DF2\u4FEE\u6539","status.added":"\u5DF2\u65B0\u589E","status.deleted":"\u5DF2\u5220\u9664","status.renamed":"\u5DF2\u91CD\u547D\u540D","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u6709\u51B2\u7A81","status.directoryChanges":"{count} \u4E2A\u53D8\u66F4","status.summary":"{count} \u4E2A\u53D8\u66F4","status.clean":"\u65E0\u53D8\u66F4","status.unavailable":"\u65E0\u72B6\u6001","status.ignored":"Git \u5FFD\u7565","search.placeholder":"\u641C\u7D22\u5DE5\u4F5C\u533A\u6587\u4EF6","search.title":"\u641C\u7D22","search.scope":"\u641C\u7D22\u7ED3\u679C\u6765\u6E90","search.scope.index":"\u7D22\u5F15","search.scope.loaded":"\u5DF2\u52A0\u8F7D","search.count":"{count} \u4E2A\u7ED3\u679C","search.none":"\u65E0\u5339\u914D","search.close":"\u9000\u51FA\u641C\u7D22","search.open":"\u641C\u7D22\u6587\u4EF6","search.results":"\u641C\u7D22\u7ED3\u679C","preview.empty.title":"\u9009\u62E9\u4E00\u4E2A\u6587\u4EF6","preview.empty.description":"\u4ECE\u5DE6\u4FA7\u6587\u4EF6\u6811\u9009\u62E9\u6587\u4EF6\uFF0C\u8FD9\u91CC\u4F1A\u5206\u9875\u9884\u89C8\u5185\u5BB9\u3002","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026","preview.range":"\u5F53\u524D\u9875\u8303\u56F4","preview.lines":"\u884C","preview.prev":"\u4E0A\u4E00\u9875","preview.next":"\u4E0B\u4E00\u9875","preview.find":"\u67E5\u627E","preview.find.placeholder":"\u5728\u5F53\u524D\u6B63\u6587\u4E2D\u67E5\u627E","preview.find.hint.page":"\u672C\u9875","preview.find.hint.document":"\u5168\u6587","preview.find.none.page":"\u672C\u9875\u65E0\u5339\u914D","preview.find.none.document":"\u5168\u6587\u65E0\u5339\u914D","preview.find.count.page":"\u672C\u9875 {index}/{count}","preview.find.count.document":"\u5168\u6587 {index}/{count}","preview.find.scope.page":"\u6309\u9884\u89C8\u5F53\u524D\u6E32\u67D3\u7684\u6587\u672C\u67E5\u627E","preview.find.scope.document":"\u6309\u7F16\u8F91\u5668\u7684\u6574\u4EFD\u6587\u6863\u67E5\u627E","preview.find.prev":"\u4E0A\u4E00\u4E2A","preview.find.next":"\u4E0B\u4E00\u4E2A","preview.find.close":"\u5173\u95ED\u67E5\u627E","preview.copyPath":"\u590D\u5236\u8DEF\u5F84","preview.copied":"\u5DF2\u590D\u5236","preview.reading":"\u9605\u8BFB","preview.source":"\u6E90\u7801","preview.retry":"\u91CD\u8BD5","preview.mermaid.error":"\u56FE\u8868\u6E32\u67D3\u5931\u8D25\uFF0C\u5DF2\u663E\u793A\u6E90\u7801","preview.mermaid.source":"\u67E5\u770B\u6E90\u7801","preview.deleted.title":"\u6587\u4EF6\u5DF2\u88AB\u5220\u9664","preview.deleted.description":"\u5B83\u53EF\u80FD\u5DF2\u88AB\u79FB\u8D70\u6216\u5220\u9664\uFF0C\u53EF\u4EE5\u91CD\u8BD5\u6216\u9009\u62E9\u5176\u5B83\u6587\u4EF6\u3002","preview.denied.title":"\u6CA1\u6709\u8BFB\u53D6\u6743\u9650","preview.denied.description":"\u5F53\u524D\u4F1A\u8BDD\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4E2A\u6587\u4EF6\uFF0C\u8BF7\u68C0\u67E5\u5DE5\u4F5C\u533A\u6743\u9650\u3002","preview.symlink.title":"\u7B26\u53F7\u94FE\u63A5\u4E0D\u53EF\u8BFB","preview.symlink.description":"\u8FD9\u4E2A\u6587\u4EF6\u662F\u7B26\u53F7\u94FE\u63A5\uFF0C\u9884\u89C8\u53EA\u8BFB\u53D6\u5E38\u89C4\u6587\u4EF6\u3002","preview.binary.title":"\u4E0D\u662F\u6587\u672C\u6587\u4EF6","preview.binary.description":"\u8FD9\u4E2A\u6587\u4EF6\u4E0D\u662F UTF-8 \u6587\u672C\uFF0C\u65E0\u6CD5\u5728\u9884\u89C8\u4E2D\u663E\u793A\u3002","preview.tooLarge.title":"\u8FD9\u4E00\u9875\u8D85\u51FA\u5927\u5C0F\u4E0A\u9650","preview.tooLarge.description":"\u6587\u4EF6\u7684\u4E00\u9875\u8D85\u8FC7\u4E86\u670D\u52A1\u7AEF\u7684\u5B57\u8282\u4E0A\u9650\uFF0C\u6682\u65F6\u65E0\u6CD5\u9884\u89C8\u3002","preview.commitBinary.title":"\u63D0\u4EA4\u7248\u672C\u7684\u4E8C\u8FDB\u5236\u9884\u89C8\u6682\u4E0D\u652F\u6301","preview.commitBinary.description":"\u5F53\u524D\u9762\u677F\u53EA\u80FD\u663E\u793A\u8BE5\u63D0\u4EA4\u7248\u672C\u7684\u6587\u672C\u6587\u4EF6\u3002","preview.submodule.title":"\u5B50\u6A21\u5757\u4E0D\u53EF\u9884\u89C8","preview.submodule.description":"\u8FD9\u4E2A\u8DEF\u5F84\u6307\u5411\u4E00\u4E2A\u5B50\u6A21\u5757\uFF0C\u4E0D\u5305\u542B\u53EF\u9884\u89C8\u7684\u6587\u4EF6\u5185\u5BB9\u3002","preview.deletedCommit":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.unavailable.title":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.unavailable.description":"\u5F53\u524D\u90E8\u7F72\u7684 workspaceFiles \u670D\u52A1\u6CA1\u6709\u63D0\u4F9B\u8BFB\u53D6\u80FD\u529B\u3002","preview.commitUnavailable.description":"\u5F53\u524D\u90E8\u7F72\u7684 Git \u670D\u52A1\u6CA1\u6709\u63D0\u4F9B\u63D0\u4EA4\u7248\u672C\u7684\u8BFB\u53D6\u80FD\u529B\u3002","preview.unknown.title":"\u65E0\u6CD5\u9884\u89C8\u8FD9\u4E2A\u6587\u4EF6","preview.unknown.description":"\u8BFB\u53D6\u6587\u4EF6\u65F6\u51FA\u9519\uFF0C\u53EF\u4EE5\u91CD\u8BD5\u6216\u9009\u62E9\u5176\u5B83\u6587\u4EF6\u3002","preview.surface.state.loading":"\u6B63\u5728\u8BFB\u53D6\u2026","preview.surface.state.decoding":"\u6B63\u5728\u89E3\u7801\u2026","preview.surface.state.failed":"\u65E0\u6CD5\u9884\u89C8\u8BE5\u6587\u4EF6","preview.surface.state.retry":"\u91CD\u8BD5","preview.surface.state.unsupported":"\u8BE5\u683C\u5F0F\u6682\u4E0D\u652F\u6301","preview.surface.raster.title":"\u56FE\u7247","preview.surface.raster.noPages":"\u8FD9\u4E2A\u6587\u4EF6\u91CC\u6CA1\u6709\u9875\u9762","preview.surface.raster.pageMissing":"\u8FD9\u4E00\u9875\u5728\u6587\u4EF6\u91CC\u627E\u4E0D\u5230","preview.surface.raster.emptyPage":"\u8FD9\u4E00\u9875\u6CA1\u6709\u50CF\u7D20","preview.surface.raster.page":"\u7B2C {current} / {total} \u9875","preview.surface.raster.previous":"\u4E0A\u4E00\u9875","preview.surface.raster.next":"\u4E0B\u4E00\u9875","preview.surface.scene3d.reset":"\u91CD\u7F6E\u89C6\u89D2","preview.surface.scene3d.wireframe":"\u7EBF\u6846","preview.surface.scene3d.facts":"\u7F51\u683C\u6570 {meshes} \xB7 \u4E09\u89D2\u9762 {triangles}","preview.surface.scene3d.label":"3D \u6A21\u578B\uFF0C{facts}\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C+ / - \u7F29\u653E","preview.surface.cad.fit":"\u9002\u5E94\u7A97\u53E3","preview.surface.cad.layers":"\u56FE\u5C42 {count}","preview.surface.image.title":"\u56FE\u7247","preview.surface.pdf.title":"PDF \u6587\u6863","preview.surface.pdf.page":"\u7B2C {current} / {total} \u9875","preview.surface.pdf.previous":"\u4E0A\u4E00\u9875","preview.surface.pdf.next":"\u4E0B\u4E00\u9875","preview.surface.pdf.error.password":"\u8FD9\u4E2A PDF \u9700\u8981\u5BC6\u7801\u624D\u80FD\u6253\u5F00","preview.surface.pdf.error.invalid":"\u8FD9\u4E2A PDF \u5DF2\u635F\u574F\u6216\u4E0D\u662F\u6709\u6548\u7684 PDF","preview.surface.pdf.error.missing":"\u627E\u4E0D\u5230\u8FD9\u4E2A PDF \u7684\u5185\u5BB9","preview.surface.pdf.error.unknown":"\u65E0\u6CD5\u6253\u5F00\u8FD9\u4E2A PDF","preview.surface.pdf.error.render":"\u8FD9\u4E00\u9875\u65E0\u6CD5\u7ED8\u5236","menu.reveal.finder":"\u5728 Finder \u4E2D\u663E\u793A","menu.reveal.explorer":"\u5728\u8D44\u6E90\u7BA1\u7406\u5668\u4E2D\u663E\u793A","menu.reveal.directory":"\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u663E\u793A","menu.reveal.reason":"\u5F53\u524D\u90E8\u7F72\u6CA1\u6709\u53EF\u7528\u7684\u6587\u4EF6\u7BA1\u7406\u5668","menu.manager.finder":"Finder","menu.manager.explorer":"\u8D44\u6E90\u7BA1\u7406\u5668","menu.manager.directory":"\u6587\u4EF6\u7BA1\u7406\u5668","menu.copy":"\u590D\u5236\u8DEF\u5F84","menu.copy.absolute":"\u7EDD\u5BF9\u8DEF\u5F84","menu.copy.absolute.reason":"\u8FD8\u6CA1\u6709\u62FF\u5230\u8FD9\u4E2A\u8DEF\u5F84\u7684\u7EDD\u5BF9\u5730\u5740","menu.copy.relative":"\u76F8\u5BF9\u8DEF\u5F84\uFF08\u5DE5\u4F5C\u533A\uFF09","menu.copy.remote":"\u590D\u5236\u8FDC\u7AEF\u5730\u5740","menu.copy.remote.reason":"\u5F53\u524D\u4ED3\u5E93\u6CA1\u6709\u53EF\u7528\u7684\u8FDC\u7AEF","menu.addBookmark":"\u6DFB\u52A0\u4E66\u7B7E","menu.addBookmark.reason":"\u8FD9\u4E00\u884C\u6CA1\u6709\u53EF\u6536\u85CF\u7684\u8DEF\u5F84","menu.reference":"\u5F15\u7528\u5230\u8F93\u5165\u6846","menu.reference.reason.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","menu.reference.reason.noReference":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","menu.reference.reason.noReferenceSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","menu.reference.reason.absolute":"\u5DE5\u4F5C\u533A\u5916\u7684\u7EDD\u5BF9\u8DEF\u5F84\u4E0D\u80FD\u5F15\u7528","menu.reference.reason.revision":"\u63D0\u4EA4\u7248\u672C\u7684\u6587\u4EF6\u4E0D\u5728\u5DE5\u4F5C\u533A\u91CC\uFF0C\u4E0D\u80FD\u5F15\u7528","notice.referenced":"\u5DF2\u5F15\u7528 {name}","notice.referenceFailed":"\u65E0\u6CD5\u63D2\u5165\u5F15\u7528\uFF0C\u8F93\u5165\u6846\u4E0D\u63A5\u53D7\u5199\u5165","menu.blank":"\u8FD9\u91CC\u6CA1\u6709\u53EF\u64CD\u4F5C\u7684\u6587\u4EF6","menu.blank.reason":"\u5728\u6587\u4EF6\u6216\u76EE\u5F55\u4E0A\u53F3\u952E","menu.tab.close":"\u5173\u95ED","menu.tab.closeOthers":"\u5173\u95ED\u5176\u4ED6\u6807\u7B7E\u9875","menu.tab.closeOthers.reason":"\u53EA\u6709\u8FD9\u4E00\u4E2A\u6807\u7B7E\u9875","menu.tab.closeRight":"\u5173\u95ED\u53F3\u4FA7\u6807\u7B7E\u9875","notice.copiedAbsolute":"\u5DF2\u590D\u5236\u7EDD\u5BF9\u8DEF\u5F84","notice.copiedRelative":"\u5DF2\u590D\u5236\u76F8\u5BF9\u8DEF\u5F84","notice.copiedRemote":"\u5DF2\u590D\u5236 {remote} \u7684\u8FDC\u7AEF\u5730\u5740","notice.copyFailed":"\u590D\u5236\u5931\u8D25\uFF0C\u526A\u8D34\u677F\u4E0D\u53EF\u7528","notice.revealed":"\u5DF2\u5728 {manager} \u4E2D\u663E\u793A","notice.revealFailed":"\u65E0\u6CD5\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u663E\u793A\uFF1A{reason}","notice.reveal.no-workspace":"\u5F53\u524D\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A\u76EE\u5F55","notice.reveal.outside-workspace":"\u8FD9\u4E2A\u8DEF\u5F84\u4E0D\u5728\u5DE5\u4F5C\u533A\u5185","notice.reveal.not-found":"\u8FD9\u4E2A\u8DEF\u5F84\u5DF2\u7ECF\u4E0D\u5B58\u5728","notice.reveal.unsupported":"\u5F53\u524D\u90E8\u7F72\u6CA1\u6709\u53EF\u7528\u7684\u6587\u4EF6\u7BA1\u7406\u5668","notice.reveal.permission":"\u6CA1\u6709\u6743\u9650\u8BBF\u95EE\u8FD9\u4E2A\u8DEF\u5F84","notice.reveal.io-error":"\u8C03\u7528\u6587\u4EF6\u7BA1\u7406\u5668\u5931\u8D25","menu.create.file":"\u65B0\u5EFA\u6587\u4EF6","menu.create.folder":"\u65B0\u5EFA\u6587\u4EF6\u5939","menu.create.reason":"\u5F53\u524D\u90E8\u7F72\u65E0\u6CD5\u5199\u5165\u5DE5\u4F5C\u533A","prompt.title.file":"\u65B0\u5EFA\u6587\u4EF6","prompt.title.folder":"\u65B0\u5EFA\u6587\u4EF6\u5939","prompt.input":"\u540D\u79F0","prompt.root":"\u5DE5\u4F5C\u533A\u6839\u76EE\u5F55","prompt.submit":"\u521B\u5EFA","prompt.cancel":"\u53D6\u6D88","prompt.error.empty":"\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A","prompt.error.dot":"\u540D\u79F0\u4E0D\u80FD\u662F . \u6216 ..","prompt.error.separator":"\u540D\u79F0\u4E0D\u80FD\u5305\u542B / \u6216 \\","prompt.error.too-long":"\u540D\u79F0\u4E0D\u80FD\u8D85\u8FC7 200 \u4E2A\u5B57\u7B26","prompt.error.exists":"\u540C\u540D\u6587\u4EF6\u6216\u6587\u4EF6\u5939\u5DF2\u5B58\u5728","prompt.error.invalid-name":"\u8FD9\u4E2A\u540D\u79F0\u4E0D\u53EF\u7528","prompt.error.not-directory":"\u76EE\u6807\u4F4D\u7F6E\u4E0D\u662F\u6587\u4EF6\u5939","prompt.error.not-found":"\u76EE\u6807\u6587\u4EF6\u5939\u5DF2\u4E0D\u5B58\u5728","prompt.error.permission":"\u6CA1\u6709\u5199\u5165\u6743\u9650","prompt.error.outside-workspace":"\u76EE\u6807\u4F4D\u7F6E\u4E0D\u5728\u5DE5\u4F5C\u533A\u5185","prompt.error.no-workspace":"\u5F53\u524D\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A\u76EE\u5F55","prompt.error.unsupported":"\u5F53\u524D\u90E8\u7F72\u65E0\u6CD5\u521B\u5EFA\u6761\u76EE","prompt.error.io-error":"\u521B\u5EFA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","notice.createdFile":"\u5DF2\u65B0\u5EFA\u6587\u4EF6","notice.createdFolder":"\u5DF2\u65B0\u5EFA\u6587\u4EF6\u5939"},ho={"tab.label":"Files","view.title":"Files","view.scope":"Workspace","bookmarks.label":"Bookmarks","bookmarks.empty":"No bookmarks yet","bookmarks.newGroup":"New group\u2026","bookmarks.newGroup.reason":"This build cannot create bookmark groups yet","bookmarks.group":"Bookmark group","bookmarks.file":"File bookmark","bookmarks.folder":"Folder bookmark","bookmarks.picker.add":"Add bookmark","bookmarks.picker.move":"Move to group","bookmarks.picker.addHere":"Add here","bookmarks.picker.moveHere":"Move here","bookmarks.picker.root":"Root","bookmarks.picker.empty":"No groups at this level","bookmarks.rename":"Rename","bookmarks.remove":"Remove","bookmarks.moveUp":"Move up","bookmarks.moveDown":"Move down","bookmarks.moveToGroup":"Move to group\u2026","bookmarks.manage":"Bookmark actions","bookmarks.added":"Bookmark added","bookmarks.moved":"Bookmark moved","bookmarks.removed":"Bookmark removed","bookmarks.renamed":"Bookmark renamed","bookmarks.groupCreated":"Bookmark group created","bookmarks.saveFailed":"Could not save bookmarks","view.tree":"Workspace file tree","head.refresh":"Refresh","head.refresh.disabled":"Reading, refresh unavailable","head.collapseAll":"Collapse all","head.entries":"items","head.showIgnored":"Show Git-ignored entries","head.hideIgnored":"Hide Git-ignored entries","state.noSession.title":"Select a conversation first","state.noSession.description":"The file tree opens here once a conversation is selected.","state.noService.title":"File service unavailable","state.noService.description":"This deployment has not mounted the workspaceFiles service, so the tree cannot read the workspace.","state.loading":"Reading the workspace\u2026","state.failed.title":"Cannot read the workspace","state.failed.description":"Check the workspace permissions and retry.","state.emptyWorkspace.title":"This workspace is empty","state.emptyWorkspace.description":"There are no files to show yet.","state.emptyDirectory":"Empty directory","state.hiddenDirectory":"Hidden {count} ignored items","state.loadingDirectory":"Reading\u2026","state.failedDirectory":"Failed to load","state.truncated":"Truncated","action.retry":"Retry","foot.order":"Folders first","foot.truncated":"Listing truncated","foot.branch":"Current branch","panel.tabs":"Open files","panel.close":"Close {name}","panel.empty.title":"Open a file to start","panel.empty.description":"Pick a file in the tree; each one opens as a tab here.","panel.empty.keys":"switch panels, close the current panel","key.nextPanel":"Next panel","key.previousPanel":"Previous panel","key.closePanel":"Close panel","pane.resize":"Drag or use arrow keys to resize the file tree column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","row.open":"Expand directory","row.close":"Collapse directory","row.file":"File","row.directory":"Directory","row.binary":"bin","tag.submodule":"git submodule (from .gitmodules)","tag.package":"workspace package (from workspace manifests)","status.modified":"Modified","status.added":"Added","status.deleted":"Deleted","status.renamed":"Renamed","status.untracked":"Untracked","status.conflicted":"Conflicted","status.directoryChanges":"{count} changes","status.summary":"{count} changes","status.clean":"No changes","status.unavailable":"No status","status.ignored":"Git-ignored","search.placeholder":"Search workspace files","search.title":"Search","search.scope":"Where the results come from","search.scope.index":"Index","search.scope.loaded":"Listed","search.count":"{count} results","search.none":"No match","search.close":"Exit search","search.open":"Search files","search.results":"Search results","preview.empty.title":"Select a file","preview.empty.description":"Pick a file in the tree and its pages will preview here.","preview.loading":"Reading the file\u2026","preview.range":"Current page range","preview.lines":"lines","preview.prev":"Previous","preview.next":"Next","preview.find":"Find","preview.find.placeholder":"Find in the preview text","preview.find.hint.page":"This page","preview.find.hint.document":"Whole file","preview.find.none.page":"No match on this page","preview.find.none.document":"No match in the whole file","preview.find.count.page":"{index}/{count} on this page","preview.find.count.document":"{index}/{count} in the whole file","preview.find.scope.page":"The search covers the text this preview renders","preview.find.scope.document":"The search covers the editor's whole document","preview.find.prev":"Previous match","preview.find.next":"Next match","preview.find.close":"Close find","preview.copyPath":"Copy path","preview.copied":"Copied","preview.reading":"Reading","preview.source":"Source","preview.retry":"Retry","preview.mermaid.error":"Diagram could not be rendered; showing the source","preview.mermaid.source":"View source","preview.deleted.title":"File was deleted","preview.deleted.description":"It may have been moved or removed. Retry or pick another file.","preview.denied.title":"No read permission","preview.denied.description":"This session cannot read that file. Check the workspace permissions.","preview.symlink.title":"Symlink cannot be read","preview.symlink.description":"This path is a symlink; the preview only reads regular files.","preview.binary.title":"Not a text file","preview.binary.description":"This file is not UTF-8 text and cannot be shown in the preview.","preview.tooLarge.title":"This page exceeds the size cap","preview.tooLarge.description":"One page of this file is over the server's byte cap, so it cannot be previewed yet.","preview.commitBinary.title":"Binary commit versions are not previewable yet","preview.commitBinary.description":"This panel can show the text files of a commit version for now.","preview.submodule.title":"Submodule cannot be previewed","preview.submodule.description":"This path names a submodule and holds no previewable file content.","preview.deletedCommit":"This commit deleted the file; showing the first parent","preview.unavailable.title":"Preview unavailable","preview.unavailable.description":"This deployment's workspaceFiles service exposes no read method.","preview.commitUnavailable.description":"This deployment's Git service exposes no way to read a commit version.","preview.unknown.title":"Cannot preview this file","preview.unknown.description":"Reading the file failed. Retry or pick another file.","preview.surface.state.loading":"Reading\u2026","preview.surface.state.decoding":"Decoding\u2026","preview.surface.state.failed":"This file cannot be previewed","preview.surface.state.retry":"Retry","preview.surface.state.unsupported":"This format is not supported yet","preview.surface.raster.title":"Image","preview.surface.raster.noPages":"This file has no pages","preview.surface.raster.pageMissing":"That page is not in this file","preview.surface.raster.emptyPage":"That page has no pixels","preview.surface.raster.page":"Page {current} of {total}","preview.surface.raster.previous":"Previous page","preview.surface.raster.next":"Next page","preview.surface.scene3d.reset":"Reset view","preview.surface.scene3d.wireframe":"Wireframe","preview.surface.scene3d.facts":"{meshes} meshes \xB7 {triangles} triangles","preview.surface.scene3d.label":"3D model, {facts}. Arrow keys rotate, + / - zoom","preview.surface.cad.fit":"Fit view","preview.surface.cad.layers":"{count} layers","preview.surface.image.title":"Image","preview.surface.pdf.title":"PDF document","preview.surface.pdf.page":"Page {current} of {total}","preview.surface.pdf.previous":"Previous page","preview.surface.pdf.next":"Next page","preview.surface.pdf.error.password":"This PDF is password protected","preview.surface.pdf.error.invalid":"This file is damaged or is not a valid PDF","preview.surface.pdf.error.missing":"The content of this PDF could not be found","preview.surface.pdf.error.unknown":"This PDF could not be opened","preview.surface.pdf.error.render":"This page could not be drawn","menu.reveal.finder":"Reveal in Finder","menu.reveal.explorer":"Reveal in Explorer","menu.reveal.directory":"Reveal in file manager","menu.reveal.reason":"This deployment has no file manager available","menu.manager.finder":"Finder","menu.manager.explorer":"Explorer","menu.manager.directory":"the file manager","menu.copy":"Copy path","menu.copy.absolute":"Absolute path","menu.copy.absolute.reason":"The absolute path for this entry is not known yet","menu.copy.relative":"Relative path (workspace)","menu.copy.remote":"Copy remote address","menu.copy.remote.reason":"This repository has no usable remote","menu.addBookmark":"Add bookmark","menu.addBookmark.reason":"This row has no path to bookmark","menu.reference":"Reference in composer","menu.reference.reason.noSession":"No session to insert into","menu.reference.reason.noReference":"This host has no composer to insert into","menu.reference.reason.noReferenceSource":"The reference source is not registered, so the chip could not be sent","menu.reference.reason.absolute":"An absolute path outside the workspace cannot be referenced","menu.reference.reason.revision":"A commit-version file is not in the working tree, so it cannot be referenced","notice.referenced":"Referenced {name}","notice.referenceFailed":"Could not insert the reference: the composer refused the write","menu.blank":"Nothing to act on here","menu.blank.reason":"Right-click a file or a directory","menu.tab.close":"Close","menu.tab.closeOthers":"Close other tabs","menu.tab.closeOthers.reason":"This is the only tab","menu.tab.closeRight":"Close tabs to the right","notice.copiedAbsolute":"Copied the absolute path","notice.copiedRelative":"Copied the relative path","notice.copiedRemote":"Copied the {remote} remote address","notice.copyFailed":"Copy failed: the clipboard is unavailable","notice.revealed":"Revealed in {manager}","notice.revealFailed":"Could not reveal in the file manager: {reason}","notice.reveal.no-workspace":"This session has no workspace directory","notice.reveal.outside-workspace":"That path is outside the workspace","notice.reveal.not-found":"That path no longer exists","notice.reveal.unsupported":"This deployment has no file manager available","notice.reveal.permission":"No permission to reach that path","notice.reveal.io-error":"The file manager call failed","menu.create.file":"New file","menu.create.folder":"New folder","menu.create.reason":"This deployment cannot write to the workspace","prompt.title.file":"New file","prompt.title.folder":"New folder","prompt.input":"Name","prompt.root":"Workspace root","prompt.submit":"Create","prompt.cancel":"Cancel","prompt.error.empty":"The name cannot be empty","prompt.error.dot":"The name cannot be . or ..","prompt.error.separator":"The name cannot contain / or \\","prompt.error.too-long":"The name cannot be longer than 200 characters","prompt.error.exists":"A file or folder with that name already exists","prompt.error.invalid-name":"That name cannot be used","prompt.error.not-directory":"The target is not a folder","prompt.error.not-found":"The target folder no longer exists","prompt.error.permission":"No permission to write there","prompt.error.outside-workspace":"The target is outside the workspace","prompt.error.no-workspace":"This session has no workspace directory","prompt.error.unsupported":"This deployment cannot create entries","prompt.error.io-error":"Creating it failed; try again","notice.createdFile":"Created the file","notice.createdFolder":"Created the folder"};function xo(e){return(typeof e=="string"&&e.toLowerCase().startsWith("zh")?yo:ho)["tab.label"]??"Files"}var xa=require("react"),ba=14,Sc="--dsh-content-font-size",ga=ba;function Rc(e,n){return Math.max(e,Math.round(e*n/ba))}function Pc(e,n){if(e===void 0)return n;let t=Number.parseFloat(e);return Number.isFinite(t)&&t>0?t:n}function ka(){return typeof document>"u"||document.body===null?ga:Pc(document.body.style.getPropertyValue(Sc),ga)}var bo=ka(),ko=new Set;function ya(){return bo}function Tc(e){return ko.add(e),()=>{ko.delete(e)}}function Cc(e){if(e!==bo){bo=e;for(let n of[...ko])n()}}function ha(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function Ec(e){if(e===null||typeof e!="object")return;let n=e.fontSizes;if(n===null||typeof n!="object")return;let t=n.text;return typeof t=="number"&&Number.isFinite(t)&&t>0?t:void 0}function Fc(e){try{let n=e.get?.("theme");if(ha(n))return n}catch{}try{let n=e.theme;if(ha(n))return n}catch{}}function va(e){let n=e.inject;if(typeof n!="function")return()=>{};let t,r;try{let o=n.call(e,["theme"],i=>{let a=Fc(i);if(a===void 0)return;let d=()=>{try{let c=Ec(a.getTheme());Cc(c??ka())}catch{}};d();let u=i.on?.("theme/change",d);if(typeof u!="function")return;let s=u;return t=s,s});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{t?.(),r?.()}}function wa(e){let n=(0,xa.useSyncExternalStore)(Tc,ya,ya);return Rc(e,n)}var Mc=Object.freeze({status:"idle",text:"",savedText:"",version:null,dirty:!1,saving:!1,conflict:!1,discarded:null,error:null});function De(e){return e!==null&&typeof e=="object"}function or(e,n){return{ok:!1,code:e,message:n}}function ir(e){let n=De(e)?e:{},t=typeof n.code=="string"&&n.code!==""?n.code:"io-error",r=typeof n.message=="string"?n.message:"";return or(t,r)}function vo(){return or("invalid-response","the document service answered an invalid response")}function rr(e){try{return e()}catch{return}}function Lc(e){let n=De(e)?e:void 0;if(n===void 0)return vo();if(n.ok===!1)return ir(n.error);let t=n.ok===!0&&"value"in n?n.value:e,r=De(t)?t:void 0;if(r===void 0)return vo();if(r.ok===!1)return ir(r.error);let o=De(r.document)?r.document:typeof r.text=="string"?r:void 0;return o===void 0||typeof o.text!="string"?vo():{ok:!0,text:o.text,...typeof o.version=="string"?{version:o.version}:{},...typeof o.bytes=="number"?{bytes:o.bytes}:{}}}function Nc(e){let n=De(e)?e:void 0;if(n===void 0)return Sa();if(n.ok===!1)return ir(n.error);let t=n.ok===!0&&"value"in n?n.value:e,r=De(t)?t:void 0;if(r===void 0)return Sa();if(r.ok===!1)return ir(r.error);let o=De(r.document)?r.document:r;return{ok:!0,...typeof o.version=="string"?{version:o.version}:{},...typeof o.bytes=="number"?{bytes:o.bytes}:{}}}function Sa(){return{ok:!1,code:"invalid-response",message:"the document service answered an invalid save response"}}function wo(e){return De(e)&&typeof e.open=="function"}function Ic(e){let n=rr(()=>typeof e.get=="function"?e.get("connection"):void 0),t=De(n)?n.rpc:void 0;if(!(!De(t)||typeof t.call!="function"))return(r,o,i)=>t.call.call(t,"/api",`${zi}/${r}`,o,i)}function Ac(e){let n=t=>(r,o)=>e(t,{args:{request:r}},o);return{open:n("open"),save:n("save"),locate:n("locate")}}function Bc(e){let n=De(e)?e:void 0;if(n===void 0||n.ok===!1)return;let t=n.ok===!0&&"value"in n?n.value:e,r=De(t)?t:void 0;if(r===void 0||r.ok===!1)return;let o=De(r.located)?r.located:void 0;if(!(o===void 0||o.symlink===!1))return typeof o.absolutePath=="string"&&o.absolutePath!==""?{absolutePath:o.absolutePath}:void 0}function Ra(e,n){let t=Ro(e);return async(r,o)=>{let i=t(),a=i?.locate;if(typeof a=="function")try{return Bc(await a.call(i,{sessionId:n,path:r},o))}catch{return}}}function Ro(e){return()=>{let n=rr(()=>e.fsExplorerDocuments);if(wo(n))return n;let t=rr(()=>De(e.remote)?e.remote.fsExplorerDocuments:void 0);if(wo(t))return t;let r=rr(()=>typeof e.get=="function"?e.get("remote.fsExplorerDocuments"):void 0);if(wo(r))return r;let o=Ic(e);if(o!==void 0)return Ac(o)}}function Pa(e){let n=Ro(e);return async(t,r,o)=>{let i=n();if(i===void 0)return or("unavailable","the document service is unavailable");try{return Lc(await i.open({sessionId:t,path:r},o))}catch(a){return or("io-error",a instanceof Error?a.message:String(a))}}}function Ta(e){let n=Ro(e);return async(t,r)=>{let o=n(),i=o?.save;if(o===void 0||typeof i!="function")return{ok:!1,code:"unavailable",message:"the document service cannot save"};try{return Nc(await i.call(o,t,r))}catch(a){return{ok:!1,code:"io-error",message:a instanceof Error?a.message:String(a)}}}}function Ca(e){let n=new Map,t=new Set,r=0,o=(d,u)=>`${d}\0${u}`,i=()=>{r+=1;for(let d of[...t])d()},a=(d,u)=>n.get(o(d,u))?.session;return{acquire(d,u){let s=o(d,u),c=n.get(s);return c===void 0&&(c={session:new So(d,u,e.open,e.save,()=>{n.delete(s),i()},i)},n.set(s,c),i()),c.session.retain(),c.session},peek(d,u){return a(d,u)?.getSnapshot()},find:a,forget(d,u){n.get(o(d,u))?.session.abandon()},subscribe(d){return t.add(d),()=>{t.delete(d)}},revision:()=>r}}var So=class{constructor(n,t,r,o,i,a){this.sessionId=n;this.path=t;this.open=r;this.saveTransport=o;this.onRelease=i;this.onChange=a}sessionId;path;open;saveTransport;onRelease;onChange;snapshot=Mc;listeners=new Set;references=0;closed=!1;generation=0;retain(){this.closed||(this.references+=1)}getSnapshot(){return this.snapshot}subscribe(n){return this.listeners.add(n),()=>{this.listeners.delete(n)}}setDraft(n){this.closed||n===this.snapshot.text||this.publish({...this.snapshot,text:n,dirty:n!==this.snapshot.savedText})}copyDraft(){return this.snapshot.text}async save(){if(this.closed)return{ok:!1,code:"closed"};let n=this.snapshot;if(n.status!=="ready")return{ok:!1,code:"not-ready"};if(!n.dirty)return{ok:!0,version:n.version};if(n.saving)return{ok:!1,code:"busy"};let t=this.saveTransport;if(t===void 0)return this.publish({...n,error:{code:"unavailable",message:""}}),{ok:!1,code:"unavailable"};let r=n.text,o=n.version;this.publish({...n,saving:!0,error:null});try{let i=await t({sessionId:this.sessionId,path:this.path,text:r,expectedVersion:o});if(this.closed)return{ok:!1,code:"closed"};if(!i.ok)return this.publish({...this.snapshot,saving:!1,conflict:i.code==="stale-version"?!0:this.snapshot.conflict,error:{code:i.code,message:i.message}}),{ok:!1,code:i.code};let a=i.version??o;return this.publish({...this.snapshot,saving:!1,savedText:r,version:a,dirty:this.snapshot.text!==r,conflict:!1,error:null}),{ok:!0,version:a}}catch(i){if(this.closed)return{ok:!1,code:"closed"};let a=i instanceof Error?i.message:String(i);return this.publish({...this.snapshot,saving:!1,error:{code:"io-error",message:a}}),{ok:!1,code:"io-error"}}}async reload(n){if(this.closed||this.snapshot.dirty&&n?.force!==!0)return;let t=++this.generation,r=this.snapshot.status==="ready";this.publish({...this.snapshot,status:r?"ready":"loading",error:null});try{let o=await this.open(this.sessionId,this.path);if(this.closed||t!==this.generation)return;if(!o.ok){this.publish({...this.snapshot,status:r?"ready":"failed",error:{code:o.code,message:o.message}});return}let i=n?.force===!0&&this.snapshot.text!==o.text?this.snapshot.text:null;this.publish({...this.snapshot,status:"ready",text:o.text,savedText:o.text,version:o.version??null,dirty:!1,saving:!1,conflict:!1,discarded:i,error:null})}catch(o){if(this.closed||t!==this.generation)return;this.publish({...this.snapshot,status:r?"ready":"failed",error:{code:"io-error",message:o instanceof Error?o.message:String(o)}})}}dispose(){this.closed||this.references<=0||(this.references-=1,!(this.references>0||this.snapshot.dirty)&&this.close())}abandon(){this.closed||this.close()}close(){this.closed=!0,this.listeners.clear(),this.onRelease()}publish(n){this.snapshot=Object.freeze(n);for(let t of[...this.listeners])t();this.onChange()}};var ar=Object.freeze([{id:"fs.nextPanel",action:"nextPanel",code:"ArrowDown",modifiers:["primary","alt"],labelKey:"key.nextPanel",desktop:!0,web:!0},{id:"fs.previousPanel",action:"previousPanel",code:"ArrowUp",modifiers:["primary","alt"],labelKey:"key.previousPanel",desktop:!0,web:!0},{id:"fs.closePanel",action:"closePanel",code:"KeyW",modifiers:["control"],labelKey:"key.closePanel",desktop:!0,web:!1}]);function Po(){if(typeof navigator>"u")return"other";let e=typeof navigator.platform=="string"?navigator.platform:"",n=typeof navigator.userAgent=="string"?navigator.userAgent:"";return/mac|iphone|ipad|ipod/iu.test(e)||/mac os x|iphone|ipad/iu.test(n)?"mac":"other"}function Ea(e,n,t=Po()){if(e.isComposing===!0||e.code!==n.code)return!1;let r=n.modifiers,o=r.includes("meta")||r.includes("primary")&&t==="mac",i=r.includes("control")||r.includes("primary")&&t!=="mac",a=r.includes("alt"),d=r.includes("shift");return e.metaKey===!0===o&&e.ctrlKey===!0===i&&e.altKey===!0===a&&e.shiftKey===!0===d}function Fa(e){if(e===null||typeof e!="object")return!1;let n=e;if(n.isContentEditable===!0)return!0;if(typeof n.tagName!="string")return!1;let t=n.tagName.toLowerCase();return t==="input"||t==="textarea"||t==="select"}function Dc(e){let n=e?.querySelector("[data-composer-input]");if(n==null||typeof n!="object")return!1;let t=n.focus;return typeof t!="function"?!1:(t.call(n),!0)}function sr(e){let n=e?.querySelector('[aria-modal="true"], [role="dialog"], dialog[open], [data-dsh-modal]');return n!=null}function dr(e){let n=e.doc??(typeof document>"u"?void 0:document);return t=>{if(t.key!=="Escape"||t.defaultPrevented===!0||t.isComposing===!0||e.hasModal())return;t.preventDefault(),e.focusComposer()!==!0&&Dc(n),e.onClose?.()}}function Ma(e){return e.viewSessionId===void 0||e.viewSessionId!==e.currentSessionId||e.activePanel===null?"pass":e.confirming?"hold":"close"}function La(e){let n=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return n<0?e:e.slice(n+1)}function lr(e){return e===null||typeof e!="object"?!1:typeof e.list=="function"}function cr(e){try{return e()}catch{return}}function Na(e){return()=>{let n=cr(()=>e.fileReferences);if(lr(n))return n;let t=cr(()=>typeof e.get=="function"?e.get("fileReferences"):void 0);if(lr(t))return t;let r=cr(()=>e.remote?.fileReferences);if(lr(r))return r;let o=cr(()=>typeof e.get=="function"?e.get("remote.fileReferences"):void 0);return lr(o)?o:void 0}}function Ia(e){if(e===null||typeof e!="object")return[];let n=e;if(n.ok===!1)return[];let t=n.ok===!0?n.value:e;if(!Array.isArray(t))return[];let r=[];for(let o of t){if(o===null||typeof o!="object")continue;let i=o;typeof i.path!="string"||i.path===""||i.kind!=="file"&&i.kind!=="directory"||r.push({path:i.path,kind:i.kind})}return r}function Aa(e){let n=e.trim();return n===""?void 0:n}function To(e,n){let t=[],r=new Set;for(let o of e){let i=o.path.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(i===""||r.has(i))continue;r.add(i);let a=o.kind,d=a==="file"?Xt(i,n):void 0,u=Oc(i);t.push({type:"entry",path:i,name:La(i),kind:a,depth:0,expanded:!1,...d===void 0?{}:{status:d},...u===""?{}:{directory:u}})}return t}function Oc(e){let n=e.replace(/\\/gu,"/"),t=n.lastIndexOf("/");return t<=0?"":n.slice(0,t)}function Vn(e){let n=[];for(let[t,r]of e)for(let o of r.nodes)n.push({path:ze(t,o.name),kind:o.kind});return n}function Ba(e,n){let t=n.toLowerCase();return e.filter(r=>La(r.path).toLowerCase().includes(t))}function Da(e){return xt(e)}var qn=require("react");function fr(e){let n=ln(e);return n===""?e:n}function ur(e,n){if(typeof e!="string")return;let t=e.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,""),r=n?t:t.replace(/^\/+/u,"");return r===""?void 0:r}var jc=Object.freeze({panels:Object.freeze([]),active:null});function Oa(e,n){return n===void 0?e:`git\0${n}\0${e}`}var _c=/^git:([0-9a-f]{4,64}):(.+)$/iu;function ja(e,n,t){let r=e.findIndex(i=>i.key===n);return r<0?[]:(t==="others"?e.filter((i,a)=>a!==r):e.slice(r+1)).map(i=>i.key)}function Co(){let e=[],n=null,t=jc,r=new Set,o=()=>{t=Object.freeze({panels:Object.freeze(e.slice()),active:n});for(let s of[...r])s()},i=s=>e.findIndex(c=>c.key===s),a=s=>e.findIndex(c=>c.revision===void 0&&c.key===s),d=s=>{if(typeof s!="string")return;if(i(s)>=0)return s;let c=_c.exec(s);if(c!==null){let y=(c[1]??"").toLowerCase(),w=ur(c[2]??"",!1);if(w===void 0)return;let T=Oa(w,y);return i(T)>=0?T:void 0}let f=ur(s,!0);if(f===void 0)return;if(a(f)>=0)return f;let g=ur(s,!1);if(!(g===void 0||g===f))return a(g)>=0?g:void 0},u=s=>{if(e.length===0)return;let c=n===null?-1:i(n),f=e[(c+s+e.length)%e.length];f===void 0||f.key===n||(n=f.key,o())};return{open(s,c=1,f=!1,g){let y=ur(s,f);if(y===void 0)return;let w=typeof g=="string"&&g.trim()!==""?g.trim().toLowerCase():void 0,T=Oa(y,w),F=Number.isFinite(c)&&c>0?Math.trunc(c):1,p=i(T);if(p>=0){let L=e[p],S=L!==void 0&&(L.line!==F||L.absolute!==f);if(S&&(e=e.map((v,j)=>j===p?{...v,line:F,absolute:f}:v)),n===T){S&&o();return}n=T,o();return}let B=n===null?e.length:i(n)+1,O={key:T,path:y,line:F,absolute:f,...w===void 0?{}:{revision:w}};e=[...e.slice(0,B),O,...e.slice(B)],n=T,o()},close(s){let c=s===void 0?n:d(s)??null;if(c===null)return;let f=i(c);f<0||(e=e.filter(g=>g.key!==c),n===c&&(n=(e[f]??e[f-1])?.key??null),o())},activate(s){let c=d(s);c===void 0||i(c)<0||n===c||(n=c,o())},next(){u(1)},previous(){u(-1)},reset(){e.length===0&&n===null||(e=[],n=null,o())},isOpen(s){let c=d(s);return c!==void 0&&i(c)>=0},activeEntry(){return e.find(s=>s.key===n)},snapshot:()=>t,subscribe(s){return r.add(s),()=>{r.delete(s)}}}}function _a(){let e=new Map;return{forSession(n){let t=n??"",r=e.get(t);if(r!==void 0)return r;let o=Co();return e.set(t,o),o}}}function pr(e,n){let t=Qt(e);return t===void 0?!1:t.reveal===!0?n.reveal===void 0?!1:(n.reveal(t.path),!0):t.enter===!0?n.enter===void 0?!1:(n.enter(t.path,t.absolute),!0):(n.open(t.path,t.line,t.absolute,t.revision),!0)}var J=require("react/jsx-runtime"),Eo={zh:{"panel.dirty":"\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","panel.confirm.title":"\u300C{name}\u300D\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539","panel.confirm.save":"\u4FDD\u5B58\u5E76\u5173\u95ED","panel.confirm.saving":"\u6B63\u5728\u4FDD\u5B58\u2026","panel.confirm.discard":"\u653E\u5F03","panel.confirm.cancel":"\u53D6\u6D88","panel.confirm.failed":"\u4FDD\u5B58\u5931\u8D25\uFF0C\u9762\u677F\u4FDD\u6301\u6253\u5F00"},en:{"panel.dirty":"Unsaved changes","panel.confirm.title":'"{name}" has unsaved changes',"panel.confirm.save":"Save and close","panel.confirm.saving":"Saving\u2026","panel.confirm.discard":"Discard","panel.confirm.cancel":"Cancel","panel.confirm.failed":"Save failed; the panel stays open"}},Wc=()=>()=>{},$c=()=>"";function zc(e,n,t){return e===void 0||n===void 0?[]:t.filter(r=>e.peek(n,r.path)?.dirty===!0).map(r=>r.path)}function Wa({panels:e,active:n,t,onActivate:r,onClose:o,onStep:i,onTabMenu:a,documents:d,sessionId:u}){let s=(0,qn.useRef)(null);(0,qn.useEffect)(()=>{s.current?.scrollIntoView?.({block:"nearest",inline:"nearest"})},[n]);let c=(0,qn.useSyncExternalStore)(d?.subscribe??Wc,()=>zc(d,u,e).join("\0"),$c),f=new Set(c===""?[]:c.split("\0"));if(e.length===0)return null;let g=y=>{if(y.key==="ArrowRight"||y.key==="ArrowLeft"){y.preventDefault(),y.stopPropagation(),i(y.key==="ArrowRight"?1:-1);return}(y.key==="Delete"||y.key==="Backspace")&&n!==null&&(y.preventDefault(),y.stopPropagation(),o(n))};return(0,J.jsx)("div",{className:"fx-tabs",role:"tablist","aria-label":t("panel.tabs"),onKeyDown:g,"data-testid":"fs-tabs",children:e.map((y,w)=>{let T=y.key===n,F=fr(y.path),p=t("panel.close").replace("{name}",F);return(0,J.jsxs)("div",{className:"fx-tab","data-active":T?"true":"false","data-dirty":f.has(y.path)?"true":"false",role:"presentation",onContextMenu:a===void 0?void 0:B=>{B.preventDefault(),B.stopPropagation(),a(y.key,{x:B.clientX,y:B.clientY},B.currentTarget)},children:[(0,J.jsxs)("button",{type:"button",className:"fx-tab-main",role:"tab",id:`fx-tab-${w}`,"aria-controls":`fx-panel-${w}`,"aria-selected":T,tabIndex:T?0:-1,title:y.path,"data-testid":"fs-tab","data-path":y.path,"data-key":y.key,ref:T?s:void 0,onClick:()=>r(y.key),children:[(0,J.jsx)("span",{className:"fx-badge fx-tab-badge","data-icon":kn(y.path),"aria-hidden":"true",children:vn(y.path)}),(0,J.jsx)("span",{className:"fx-tab-name",children:F}),y.revision===void 0?null:(0,J.jsx)("span",{className:"fx-tab-rev","data-testid":"fs-tab-revision",title:y.revision,children:y.revision.slice(0,7)}),f.has(y.path)?(0,J.jsx)("span",{className:"fx-tab-dirty","data-testid":"fs-tab-dirty","data-dirty":"true",role:"img","aria-label":t("panel.dirty"),title:t("panel.dirty")}):null]}),(0,J.jsx)("button",{type:"button",className:"fx-tab-close",tabIndex:T?0:-1,"aria-label":p,title:p,"data-testid":"fs-tab-close",onClick:()=>o(y.key),children:"\xD7"})]},y.key)})})}function $a({name:e,t:n,saving:t,error:r,onSave:o,onDiscard:i,onCancel:a}){return(0,J.jsxs)("div",{className:"fx-close-confirm","data-testid":"fs-close-confirm",role:"group","aria-label":n("panel.confirm.title").replace("{name}",e),children:[(0,J.jsx)("span",{className:"fx-close-confirm-text",children:n("panel.confirm.title").replace("{name}",e)}),r===null?null:(0,J.jsx)("span",{className:"fx-close-confirm-error","data-testid":"fs-close-error",children:r}),(0,J.jsx)("span",{className:"fx-spacer"}),(0,J.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-close-save",disabled:t,onClick:o,children:n(t?"panel.confirm.saving":"panel.confirm.save")}),(0,J.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-close-discard",disabled:t,onClick:i,children:n("panel.confirm.discard")}),(0,J.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-close-cancel",disabled:t,onClick:a,children:n("panel.confirm.cancel")})]})}function Hc(){return(0,J.jsxs)("svg",{width:"34",height:"34",viewBox:"0 0 32 32",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,J.jsx)("path",{d:"M7.5 4.5h11l6 6v17h-17z"}),(0,J.jsx)("path",{d:"M18.5 4.5v6h6"}),(0,J.jsx)("path",{d:"M11 16h10M11 20h10M11 24h6"})]})}function Kc(){return typeof document<"u"&&document.documentElement.dataset.platform!==void 0&&Po()==="mac"?"\u2318W":"Ctrl+W"}function za({t:e}){return(0,J.jsxs)("div",{className:"fx-editor-empty","data-testid":"fs-panel-empty",children:[(0,J.jsx)("span",{className:"fx-editor-glyph","aria-hidden":"true",children:(0,J.jsx)(Hc,{})}),(0,J.jsx)("strong",{children:e("panel.empty.title")}),(0,J.jsx)("span",{children:e("panel.empty.description")}),(0,J.jsxs)("span",{className:"fx-empty-keys",children:[(0,J.jsx)("kbd",{className:"fx-kbd",children:"\u2318\u2325\u2193"}),(0,J.jsx)("kbd",{className:"fx-kbd",children:"\u2318\u2325\u2191"}),(0,J.jsx)("kbd",{className:"fx-kbd",children:Kc()}),(0,J.jsx)("span",{children:e("panel.empty.keys")})]})]})}var Ha=require("react");function we(e,n,...t){let r=t.filter(a=>a!=null&&a!==!1),o=(0,Ha.createElement)(e,n??void 0,...r);if(o!==null&&typeof o=="object")return o;let i={...n??{}};return r.length===1?i.children=r[0]:r.length>1&&(i.children=r),{type:e,props:i,key:null}}function Gc(e){let n=e.trim();if(!(n===""||n.startsWith("//"))&&(/^(https?:|mailto:)/iu.test(n)||n.startsWith("/")||n.startsWith("#")||n.startsWith("./")||n.startsWith("../")))return n}var Vc=/(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|\*[^*\n]+\*|_[^_\n]+_|\[[^\]\n]+\]\([^)\n]+\))/gu;function Ln(e){let n=[],t=0;for(let r of e.matchAll(Vc)){let o=r.index??0;o>t&&n.push(e.slice(t,o));let i=r[0];if(i.startsWith("`"))n.push(we("code",null,i.slice(1,-1)));else if(i.startsWith("**")||i.startsWith("__"))n.push(we("strong",null,...Ln(i.slice(2,-2))));else if(i.startsWith("~~"))n.push(we("del",null,...Ln(i.slice(2,-2))));else if(i.startsWith("*")||i.startsWith("_"))n.push(we("em",null,...Ln(i.slice(1,-1))));else{let a=/^\[([^\]]+)\]\(([^)]+)\)$/u.exec(i),d=a?.[1]??i,u=a===null?void 0:Gc(a[2]??"");n.push(u===void 0?d:we("a",{href:u,rel:"noreferrer noopener"},d))}t=o+i.length}return t<e.length&&n.push(e.slice(t)),n}var Ka=/^\s{0,3}(`{3,}|~{3,})\s*([\w#+.-]*)\s*$/u,Ga=/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/u,Va=/^\s{0,3}(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$/u,Fo=/^\s{0,3}>\s?(.*)$/u,Mo=/^\s{0,3}[-*+]\s+(.*)$/u,Lo=/^\s{0,3}\d+[.)]\s+(.*)$/u;function qc(e){return Ka.test(e)||Ga.test(e)||Va.test(e)||Fo.test(e)||Mo.test(e)||Lo.test(e)}function qa(e){let n=[],t=0;for(;t<e.length;){let r=e[t]??"";if(r.trim()===""){t+=1;continue}let o=Ka.exec(r);if(o!==null){let s=(o[1]??"```").slice(0,1),c=o[2]??"",f=[];for(t+=1;t<e.length&&!new RegExp(`^\\s{0,3}${s}{3,}\\s*$`,"u").test(e[t]??"");)f.push(e[t]??""),t+=1;t+=1,n.push(we("pre",null,we("code",c===""?null:{className:`language-${c}`},f.join(`
`))));continue}let i=Ga.exec(r);if(i!==null){let s=(i[1]??"#").length;n.push(we(`h${String(s)}`,null,...Ln(i[2]??""))),t+=1;continue}if(Va.test(r)){n.push(we("hr",null)),t+=1;continue}if(Fo.test(r)){let s=[];for(;t<e.length;){let c=Fo.exec(e[t]??"");if(c===null)break;s.push(c[1]??""),t+=1}n.push(we("blockquote",null,...qa(s)));continue}if(Mo.exec(r)!==null){let s=[];for(;t<e.length;){let c=Mo.exec(e[t]??"");if(c===null)break;s.push(we("li",null,...Ln(c[1]??""))),t+=1}n.push(we("ul",null,...s));continue}if(Lo.exec(r)!==null){let s=[];for(;t<e.length;){let c=Lo.exec(e[t]??"");if(c===null)break;s.push(we("li",null,...Ln(c[1]??""))),t+=1}n.push(we("ol",null,...s));continue}let u=[r.trim()];for(t+=1;t<e.length;){let s=e[t]??"";if(s.trim()===""||qc(s))break;u.push(s.trim()),t+=1}n.push(we("p",null,...Ln(u.join(" "))))}return n}function mr(e){let n=e.replace(/\r\n?/gu,`
`).split(`
`);return we("div",{className:"fx-md"},...qa(n))}var Ua=[{id:"bat",extensions:[".bat",".cmd"],filenames:[],filenamePatterns:[],aliases:["Batch","bat"],firstLine:null,disposition:"backlog"},{id:"clojure",extensions:[".clj",".cljs",".cljc",".cljx",".clojure",".edn"],filenames:[],filenamePatterns:[],aliases:["Clojure","clojure"],firstLine:null,disposition:"approx"},{id:"coffeescript",extensions:[".coffee",".cson",".iced"],filenames:[],filenamePatterns:[],aliases:["CoffeeScript","coffeescript","coffee"],firstLine:null,disposition:"approx"},{id:"jsonc",extensions:[".code-workspace","language-configuration.json","icon-theme.json","color-theme.json",".jsonc",".eslintrc",".eslintrc.json",".jsfmtrc",".jshintrc",".swcrc",".hintrc",".babelrc",".toolset.jsonc"],filenames:["settings.json","launch.json","tasks.json","mcp.json","keybindings.json","extensions.json","argv.json","profiles.json","devcontainer.json",".devcontainer.json","babel.config.json","bun.lock",".babelrc.json",".ember-cli","typedoc.json","tsconfig.json","jsconfig.json"],filenamePatterns:["**/.github/hooks/*.json","tsconfig.*.json","jsconfig.*.json","tsconfig-*.json","jsconfig-*.json"],aliases:["JSON with Comments"],firstLine:null,disposition:"approx"},{id:"json",extensions:[".code-profile",".json",".bowerrc",".jscsrc",".webmanifest",".js.map",".css.map",".ts.map",".har",".jslintrc",".jsonld",".geojson",".ipynb",".vuerc",".tsbuildinfo"],filenames:["composer.lock",".watchmanconfig"],filenamePatterns:[],aliases:["JSON","json"],firstLine:null,disposition:"exact",chunk:!0},{id:"ignore",extensions:[".gitignore_global",".gitignore",".git-blame-ignore-revs",".npmignore"],filenames:[".vscodeignore"],filenamePatterns:[".copilotignore"],aliases:["Ignore","ignore"],firstLine:null,disposition:"approx"},{id:"markdown",extensions:[".copilotmd",".md",".mkd",".mkdn",".mdwn",".mdown",".markdown",".markdn",".mdtxt",".mdtext",".litcoffee",".ron",".ronn",".workbook"],filenames:[],filenamePatterns:["**/.cursor/**/*.mdc"],aliases:["Markdown","markdown"],firstLine:null,disposition:"exact",chunk:!0},{id:"c",extensions:[".c",".i"],filenames:[],filenamePatterns:[],aliases:["C","c"],firstLine:null,disposition:"exact"},{id:"cpp",extensions:[".cpp",".cppm",".cc",".ccm",".cxx",".cxxm",".c++",".c++m",".hpp",".hh",".hxx",".h++",".h",".ii",".ino",".inl",".ipp",".ixx",".mpp",".mxx",".tpp",".txx",".hpp.in",".h.in"],filenames:[],filenamePatterns:[],aliases:["C++","Cpp","cpp"],firstLine:null,disposition:"exact"},{id:"cuda-cpp",extensions:[".cu",".cuh"],filenames:[],filenamePatterns:[],aliases:["CUDA C++"],firstLine:null,disposition:"approx"},{id:"csharp",extensions:[".cs",".csx",".cake"],filenames:[],filenamePatterns:[],aliases:["C#","csharp"],firstLine:null,disposition:"approx"},{id:"css",extensions:[".css"],filenames:[],filenamePatterns:[],aliases:["CSS","css"],firstLine:null,disposition:"exact",chunk:!0},{id:"dart",extensions:[".dart"],filenames:[],filenamePatterns:[],aliases:["Dart"],firstLine:null,disposition:"approx"},{id:"diff",extensions:[".diff",".patch",".rej"],filenames:[],filenamePatterns:[],aliases:["Diff","diff"],firstLine:null,disposition:"approx"},{id:"dockerfile",extensions:[".dockerfile",".containerfile"],filenames:["Dockerfile","Containerfile"],filenamePatterns:["Dockerfile.*","Containerfile.*"],aliases:["Docker","Dockerfile","Containerfile"],firstLine:null,disposition:"approx"},{id:"dotenv",extensions:[".env"],filenames:[".env",".flaskenv","user-dirs.dirs"],filenamePatterns:[".env.*"],aliases:["Dotenv"],firstLine:null,disposition:"approx"},{id:"fsharp",extensions:[".fs",".fsi",".fsx",".fsscript"],filenames:[],filenamePatterns:[],aliases:["F#","FSharp","fsharp"],firstLine:null,disposition:"approx"},{id:"git-commit",extensions:[],filenames:["COMMIT_EDITMSG","MERGE_MSG"],filenamePatterns:[],aliases:["Git Commit Message","git-commit"],firstLine:null,disposition:"backlog"},{id:"git-rebase",extensions:[],filenames:["git-rebase-todo"],filenamePatterns:["**/rebase-merge/done"],aliases:["Git Rebase Message","git-rebase"],firstLine:null,disposition:"backlog"},{id:"go",extensions:[".go"],filenames:[],filenamePatterns:[],aliases:["Go"],firstLine:null,disposition:"exact"},{id:"groovy",extensions:[".groovy",".gvy",".gradle",".jenkinsfile",".nf"],filenames:["Jenkinsfile"],filenamePatterns:["Jenkinsfile*"],aliases:["Groovy","groovy"],firstLine:"^#!.*\\bgroovy\\b",disposition:"approx"},{id:"handlebars",extensions:[".handlebars",".hbs",".hjs"],filenames:[],filenamePatterns:[],aliases:["Handlebars","handlebars"],firstLine:null,disposition:"exact"},{id:"hlsl",extensions:[".hlsl",".hlsli",".fx",".fxh",".vsh",".psh",".cginc",".compute"],filenames:[],filenamePatterns:[],aliases:["HLSL","hlsl"],firstLine:null,disposition:"approx"},{id:"html",extensions:[".html",".htm",".shtml",".xhtml",".xht",".mdoc",".jsp",".asp",".aspx",".jshtm",".volt",".ejs",".rhtml"],filenames:[],filenamePatterns:[],aliases:["HTML","htm","html","xhtml"],firstLine:null,disposition:"exact",chunk:!0},{id:"ini",extensions:[".ini"],filenames:[],filenamePatterns:[],aliases:["Ini","ini"],firstLine:null,disposition:"approx"},{id:"properties",extensions:[".conf",".properties",".cfg",".directory",".gitattributes",".gitconfig",".gitmodules",".editorconfig",".repo",".npmrc"],filenames:["gitconfig"],filenamePatterns:["**/.config/git/config","**/.git/config"],aliases:["Properties","properties"],firstLine:null,disposition:"approx"},{id:"java",extensions:[".java",".jav"],filenames:[],filenamePatterns:[],aliases:["Java","java"],firstLine:null,disposition:"exact"},{id:"javascriptreact",extensions:[".jsx"],filenames:[],filenamePatterns:[],aliases:["JavaScript JSX","JavaScript React","jsx"],firstLine:null,disposition:"exact",chunk:!0},{id:"javascript",extensions:[".js",".es6",".mjs",".cjs",".pac"],filenames:["jakefile"],filenamePatterns:[],aliases:["JavaScript","javascript","js"],firstLine:"^#!.*\\bnode",disposition:"exact",chunk:!0},{id:"jsx-tags",extensions:[],filenames:[],filenamePatterns:[],aliases:[],firstLine:null,disposition:"excluded"},{id:"jsonl",extensions:[".jsonl",".ndjson"],filenames:[],filenamePatterns:[],aliases:["JSON Lines"],firstLine:null,disposition:"approx"},{id:"snippets",extensions:[".code-snippets"],filenames:[],filenamePatterns:["**/User/snippets/*.json","**/User/profiles/*/snippets/*.json","**/snippets*.json"],aliases:["Code Snippets"],firstLine:null,disposition:"approx"},{id:"julia",extensions:[".jl"],filenames:[],filenamePatterns:[],aliases:["Julia","julia"],firstLine:"^#!\\s*/.*\\bjulia[0-9.-]*\\b",disposition:"approx"},{id:"juliamarkdown",extensions:[".jmd"],filenames:[],filenamePatterns:[],aliases:["Julia Markdown","juliamarkdown"],firstLine:null,disposition:"approx"},{id:"tex",extensions:[".sty",".cls",".bbx",".cbx"],filenames:[],filenamePatterns:[],aliases:["TeX","tex"],firstLine:null,disposition:"approx"},{id:"latex",extensions:[".tex",".ltx",".ctx"],filenames:[],filenamePatterns:[],aliases:["LaTeX","latex"],firstLine:null,disposition:"approx"},{id:"bibtex",extensions:[".bib"],filenames:[],filenamePatterns:[],aliases:["BibTeX","bibtex"],firstLine:null,disposition:"backlog"},{id:"cpp_embedded_latex",extensions:[],filenames:[],filenamePatterns:[],aliases:[],firstLine:null,disposition:"excluded"},{id:"markdown_latex_combined",extensions:[],filenames:[],filenamePatterns:[],aliases:[],firstLine:null,disposition:"excluded"},{id:"less",extensions:[".less"],filenames:[],filenamePatterns:[],aliases:["Less","less"],firstLine:null,disposition:"exact"},{id:"log",extensions:[".log","*.log.?"],filenames:[],filenamePatterns:[],aliases:["Log"],firstLine:null,disposition:"backlog"},{id:"lua",extensions:[".lua"],filenames:[],filenamePatterns:[],aliases:["Lua","lua"],firstLine:null,disposition:"approx"},{id:"makefile",extensions:[".mak",".mk"],filenames:["Makefile","makefile","GNUmakefile","OCamlMakefile"],filenamePatterns:[],aliases:["Makefile","makefile"],firstLine:"^#!\\s*/usr/bin/make",disposition:"backlog"},{id:"markdown-math",extensions:[],filenames:[],filenamePatterns:[],aliases:[],firstLine:null,disposition:"excluded"},{id:"objective-c",extensions:[".m"],filenames:[],filenamePatterns:[],aliases:["Objective-C"],firstLine:null,disposition:"approx"},{id:"objective-cpp",extensions:[".mm"],filenames:[],filenamePatterns:[],aliases:["Objective-C++"],firstLine:null,disposition:"approx"},{id:"perl",extensions:[".pl",".pm",".pod",".t",".PL",".psgi"],filenames:[],filenamePatterns:[],aliases:["Perl","perl"],firstLine:"^#!.*\\bperl\\b",disposition:"approx"},{id:"raku",extensions:[".raku",".rakumod",".rakutest",".rakudoc",".nqp",".p6",".pl6",".pm6"],filenames:[],filenamePatterns:[],aliases:["Raku","Perl6","perl6"],firstLine:"(^#!.*\\bperl6\\b)|use\\s+v6|raku|=begin\\spod|my\\sclass",disposition:"approx"},{id:"php",extensions:[".php",".php4",".php5",".phtml",".ctp"],filenames:[],filenamePatterns:[],aliases:["PHP","php"],firstLine:"^#!\\s*/.*\\bphp\\b",disposition:"exact"},{id:"powershell",extensions:[".ps1",".psm1",".psd1",".pssc",".psrc"],filenames:[],filenamePatterns:[],aliases:["PowerShell","powershell","ps","ps1","pwsh"],firstLine:"^#!\\s*/.*\\bpwsh\\b",disposition:"approx"},{id:"prompt",extensions:[".prompt.md"],filenames:[],filenamePatterns:[],aliases:["Prompt","prompt"],firstLine:null,disposition:"approx"},{id:"instructions",extensions:[".instructions.md","copilot-instructions.md"],filenames:[],filenamePatterns:["**/.claude/rules/**/*.md"],aliases:["Instructions","instructions"],firstLine:null,disposition:"approx"},{id:"chatagent",extensions:[".agent.md",".chatmode.md"],filenames:[],filenamePatterns:["**/.github/agents/*.md","**/.claude/agents/*.md"],aliases:["Agent","chat agent"],firstLine:null,disposition:"approx"},{id:"skill",extensions:[],filenames:["SKILL.md"],filenamePatterns:[],aliases:["Skill","skill"],firstLine:null,disposition:"approx"},{id:"jade",extensions:[".pug",".jade"],filenames:[],filenamePatterns:[],aliases:["Pug","Jade","jade"],firstLine:null,disposition:"approx"},{id:"python",extensions:[".py",".rpy",".pyw",".cpy",".gyp",".gypi",".pyi",".ipy",".pyt"],filenames:["SConstruct","SConscript"],filenamePatterns:[],aliases:["Python","py"],firstLine:"^#!\\s*/?.*\\bpython[0-9.-]*\\b",disposition:"exact",chunk:!0},{id:"r",extensions:[".R",".Rhistory",".Rprofile",".rt"],filenames:[],filenamePatterns:[],aliases:["R","r"],firstLine:null,disposition:"approx"},{id:"razor",extensions:[".cshtml",".razor"],filenames:[],filenamePatterns:[],aliases:["Razor","razor"],firstLine:null,disposition:"approx"},{id:"restructuredtext",extensions:[".rst"],filenames:[],filenamePatterns:[],aliases:["reStructuredText"],firstLine:null,disposition:"backlog"},{id:"ruby",extensions:[".rb",".rbx",".rjs",".gemspec",".rake",".ru",".erb",".podspec",".rbi"],filenames:["rakefile","gemfile","guardfile","podfile","capfile","cheffile","hobofile","vagrantfile","appraisals","rantfile","berksfile","berksfile.lock","thorfile","puppetfile","dangerfile","brewfile","fastfile","appfile","deliverfile","matchfile","scanfile","snapfile","gymfile"],filenamePatterns:[],aliases:["Ruby","rb"],firstLine:"^#!\\s*/.*\\bruby\\b",disposition:"approx"},{id:"rust",extensions:[".rs"],filenames:[],filenamePatterns:[],aliases:["Rust","rust"],firstLine:null,disposition:"exact"},{id:"scss",extensions:[".scss"],filenames:[],filenamePatterns:[],aliases:["SCSS","scss"],firstLine:null,disposition:"exact"},{id:"search-result",extensions:[".code-search"],filenames:[],filenamePatterns:[],aliases:["Search Result"],firstLine:null,disposition:"backlog"},{id:"shaderlab",extensions:[".shader"],filenames:[],filenamePatterns:[],aliases:["ShaderLab","shaderlab"],firstLine:null,disposition:"approx"},{id:"shellscript",extensions:[".sh",".bash",".bashrc",".bash_aliases",".bash_profile",".bash_login",".ebuild",".eclass",".profile",".bash_logout",".xprofile",".xsession",".xsessionrc",".Xsession",".zsh",".zshrc",".zprofile",".zlogin",".zlogout",".zshenv",".zsh-theme",".fish",".ksh",".csh",".cshrc",".tcshrc",".yashrc",".yash_profile"],filenames:["APKBUILD","PKGBUILD",".envrc",".hushlogin","zshrc","zshenv","zlogin","zprofile","zlogout","bashrc_Apple_Terminal","zshrc_Apple_Terminal"],filenamePatterns:[],aliases:["Shell Script","shellscript","bash","fish","sh","zsh","ksh","csh"],firstLine:"^#!.*\\b(bash|fish|zsh|sh|ksh|dtksh|pdksh|mksh|ash|dash|yash|sh|csh|jcsh|tcsh|itcsh).*|^#\\s*-\\*-[^*]*mode:\\s*shell-script[^*]*-\\*-",disposition:"approx"},{id:"sql",extensions:[".sql",".dsql"],filenames:[],filenamePatterns:[],aliases:["MS SQL","T-SQL"],firstLine:null,disposition:"exact"},{id:"swift",extensions:[".swift"],filenames:[],filenamePatterns:[],aliases:["Swift","swift"],firstLine:null,disposition:"approx"},{id:"typescript",extensions:[".ts",".cts",".mts"],filenames:[],filenamePatterns:[],aliases:["TypeScript","ts","typescript"],firstLine:"^#!.*\\b(deno|bun|ts-node)\\b",disposition:"exact",chunk:!0},{id:"typescriptreact",extensions:[".tsx"],filenames:[],filenamePatterns:[],aliases:["TypeScript JSX","TypeScript React","tsx"],firstLine:null,disposition:"exact",chunk:!0},{id:"vb",extensions:[".vb",".brs",".vbs",".bas",".vba"],filenames:[],filenamePatterns:[],aliases:["Visual Basic","vb"],firstLine:null,disposition:"approx"},{id:"xml",extensions:[".xml",".xsd",".ascx",".atom",".axml",".axaml",".bpmn",".cpt",".csl",".csproj",".csproj.user",".dita",".ditamap",".dtd",".ent",".mod",".dtml",".fsproj",".fxml",".iml",".isml",".jmx",".launch",".menu",".mxml",".nuspec",".opml",".owl",".proj",".props",".pt",".publishsettings",".pubxml",".pubxml.user",".rbxlx",".rbxmx",".rdf",".rng",".rss",".shproj",".slnx",".storyboard",".svg",".targets",".tld",".tmx",".vbproj",".vbproj.user",".vcxproj",".vcxproj.filters",".wixproj",".wsdl",".wxi",".wxl",".wxs",".xaml",".xbl",".xib",".xlf",".xliff",".xpdl",".xul",".xoml"],filenames:[],filenamePatterns:[],aliases:["XML","xml"],firstLine:"(\\<\\?xml.*)|(\\<svg)|(\\<\\!doctype\\s+svg)",disposition:"exact"},{id:"xsl",extensions:[".xsl",".xslt"],filenames:[],filenamePatterns:[],aliases:["XSL","xsl"],firstLine:null,disposition:"exact"},{id:"dockercompose",extensions:[],filenames:[],filenamePatterns:["compose.yml","compose.yaml","compose.*.yml","compose.*.yaml","*docker*compose*.yml","*docker*compose*.yaml"],aliases:["Compose","compose"],firstLine:null,disposition:"approx"},{id:"yaml",extensions:[".yaml",".yml",".eyaml",".eyml",".cff",".yaml-tmlanguage",".yaml-tmpreferences",".yaml-tmtheme",".winget"],filenames:[],filenamePatterns:[],aliases:["YAML","yaml"],firstLine:"^#cloud-config",disposition:"exact",chunk:!0}];var No=[{suffix:".h",from:"cpp",to:"c",reason:"VS Code associates a bare .h with C; the C++ grammar mis-colours plain C headers"},{suffix:".cfg",from:"properties",to:"plaintext",reason:"the properties grammar is an ini scheme, so generic .cfg files would be painted in the wrong colours"}],Xa=[{suffix:".mdx",to:"markdown",reason:"upstream has no row for .mdx; the read-only surface already reads it as markdown, and unknown would drop markdown reading mode"},{suffix:".json5",to:"json",reason:"the old hardcoded table coloured .json5 as json; upstream has no row, so this keeps it coloured"},{suffix:".sass",to:"css",reason:"the old hardcoded table coloured .sass as css; upstream has no row, so this keeps it coloured"},{suffix:".pcss",to:"css",reason:"the old hardcoded table coloured .pcss as css; upstream has no row, so this keeps it coloured"},{suffix:".postcss",to:"css",reason:"the old hardcoded table coloured .postcss as css; upstream has no row, so this keeps it coloured"}],Uc=[{id:"vue",extensions:[".vue"],filenames:[],filenamePatterns:[],aliases:["Vue","vue"],firstLine:null,disposition:"approx",chunk:"html",nonBuiltin:!0,reason:"not a VS Code builtin; the official Vue grammar is html-based and both surfaces already mapped it to html"},{id:"svelte",extensions:[".svelte"],filenames:[],filenamePatterns:[],aliases:["Svelte","svelte"],firstLine:null,disposition:"approx",chunk:"html",nonBuiltin:!0,reason:"not a VS Code builtin; the official Svelte grammar is html-based and both surfaces already mapped it to html"}],Ya={id:"plaintext",extensions:[".txt",".text"],filenames:["LICENSE","README","CHANGELOG"],filenamePatterns:[],aliases:["Plain Text","plaintext"],firstLine:null,disposition:"exact",nonBuiltin:!0,reason:"repo-owned row: upstream has no plaintext language, and this row carries the suffixes and filenames this repo decided are monochrome"},bt={css:"css",html:"html",javascript:"javascript",javascriptreact:"javascriptreact",json:"json",markdown:"markdown",python:"python",typescript:"typescript",typescriptreact:"typescriptreact",yaml:"yaml",vue:"html",svelte:"html",razor:"html",juliamarkdown:"markdown",prompt:"markdown",instructions:"markdown",chatagent:"markdown",skill:"markdown",dockercompose:"yaml",c:"batch-systems",cpp:"batch-systems","objective-c":"batch-systems","objective-cpp":"batch-systems","cuda-cpp":"batch-systems",hlsl:"batch-systems",shaderlab:"batch-systems",csharp:"batch-systems",dart:"batch-systems",fsharp:"batch-systems",vb:"batch-systems",go:"batch-script",rust:"batch-script",swift:"batch-script",java:"batch-script",groovy:"batch-script",clojure:"batch-script",ruby:"batch-script",perl:"batch-script",raku:"batch-script",lua:"batch-script",r:"batch-script",julia:"batch-script",powershell:"batch-script",shellscript:"batch-script",coffeescript:"batch-script",php:"batch-webstyle",handlebars:"batch-webstyle",less:"batch-webstyle",scss:"batch-webstyle",properties:"batch-webstyle",ini:"batch-webstyle",ignore:"batch-webstyle",dotenv:"batch-webstyle",jade:"batch-webstyle",sql:"batch-datadoc",xml:"batch-datadoc",xsl:"batch-datadoc",jsonc:"batch-datadoc",jsonl:"batch-datadoc",snippets:"batch-datadoc",diff:"batch-datadoc",dockerfile:"batch-datadoc",tex:"batch-datadoc",latex:"batch-datadoc"};function Xc(e){let n={id:e.id,extensions:e.extensions,filenames:e.filenames,filenamePatterns:e.filenamePatterns,aliases:e.aliases,firstLine:e.firstLine,disposition:e.disposition,nonBuiltin:!1},t=bt[e.id],r=t===void 0?n:{...n,chunk:t};if(e.disposition==="exact")return r;let o=Yc[e.id],i=Jc[e.id];if(o===void 0&&i===void 0)throw new Error(`non-exact row without a grammar or a reason: ${e.id}`);return{...r,...o===void 0?{}:{grammar:o},reason:i??`approximated by ${o}`}}var Yc={clojure:"mode/clojure",coffeescript:"mode/coffeescript",csharp:"mode/clike#csharp",dart:"mode/clike#dart",diff:"mode/diff",dockerfile:"mode/dockerfile",fsharp:"mode/mllike#fsharp",groovy:"mode/groovy",ini:"mode/properties",properties:"mode/properties",julia:"mode/julia",tex:"mode/stex",latex:"mode/stex",lua:"mode/lua","objective-c":"mode/clike#objective-c","objective-cpp":"mode/clike#objective-cpp",perl:"mode/perl",powershell:"mode/powershell",jade:"mode/pug",r:"mode/r",ruby:"mode/ruby",shellscript:"mode/shell",swift:"mode/swift",vb:"mode/vb",jsonc:"mode/javascript",jsonl:"mode/javascript",snippets:"mode/javascript",ignore:"mode/properties",dotenv:"mode/properties",raku:"mode/perl","cuda-cpp":"mode/clike#cpp",hlsl:"mode/clike#cpp",shaderlab:"mode/clike#cpp",razor:"lang-html",juliamarkdown:"lang-markdown",prompt:"lang-markdown",instructions:"lang-markdown",chatagent:"lang-markdown",skill:"lang-markdown",dockercompose:"lang-yaml"},Jc={bat:"no grammar or mode covers batch files; a forced approximation would mis-colour","git-commit":"no grammar covers commit messages; the file is a filename-only entry","git-rebase":"no grammar covers rebase todos; the file is a filename-only entry",log:"no grammar covers log files; the wildcard entry is not a suffix claim",bibtex:"no grammar or mode covers bibtex",makefile:"no grammar covers makefiles; kept as a filename row so the mechanism is visible",restructuredtext:"no grammar or mode covers reStructuredText","search-result":"no grammar covers VS Code search output","jsx-tags":"injected inside the javascript grammar; there is no file that opens as this language",cpp_embedded_latex:"a combined grammar inside the latex extension; no file opens as this language",markdown_latex_combined:"a combined grammar inside the latex extension; no file opens as this language","markdown-math":"injected inside the markdown grammar; there is no file that opens as this language"};function Zc(e){let n=new Map;for(let o of No)n.set(o.suffix,o);let t=e.map(o=>{let i=o.extensions.filter(a=>{let d=n.get(a.toLowerCase());return d===void 0||d.from!==o.id});return i.length===o.extensions.length?o:{...o,extensions:i}});for(let o of No){let i=t.find(a=>a.id===o.to);if(i===void 0)throw new Error(`suffix move target missing: ${o.to}`);if(i.extensions.some(a=>a.toLowerCase()===o.suffix))throw new Error(`suffix move target already owns ${o.suffix}: ${o.to}`)}let r=t.map(o=>{let i=No.filter(a=>a.to===o.id).map(a=>a.suffix);return i.length===0?o:{...o,extensions:[...o.extensions,...i]}});for(let o of Xa){let i=r.find(a=>a.extensions.some(d=>d.toLowerCase()===o.suffix));if(i!==void 0)throw new Error(`suffix addition ${o.suffix} is already owned by ${i.id}`)}return r.map(o=>{let i=Xa.filter(a=>a.to===o.id).map(a=>a.suffix);return i.length===0?o:{...o,extensions:[...o.extensions,...i]}})}var Io=Zc([...Ua.map(Xc),Ya]),wn=[...Io,...Uc],Ja=Ya.id;function Za(e){return/[*?[\]]/.test(e)}function Qc(e){return!e.startsWith(".")&&!Za(e)}function eu(e=wn){let n=new Map,t=[],r=[];for(let o of e)for(let i of o.extensions){if(Za(i)){t.push({id:o.id,entry:i});continue}if(Qc(i)){r.push({id:o.id,entry:i});continue}let a=i.toLowerCase(),d=n.get(a);if(d!==void 0&&d!==o.id)throw new Error(`suffix ${a} claimed by both ${d} and ${o.id}`);n.set(a,o.id)}return{bySuffix:n,wildcards:t,bareNames:r}}var gr=eu(),Qa=[...gr.bySuffix.keys()].sort((e,n)=>n.length-e.length),kt=new Map(wn.map(e=>[e.id,e]));var nu="(?:[^/]+/)*";function tu(e){return/[.*+?^${}()|[\]\\]/.test(e)?"\\"+e:e}function ru(e,n){let t=n+1,r="[";for((e[t]==="!"||e[t]==="^")&&(r+="^",t++),e[t]==="]"&&(r+="\\]",t++);t<e.length;t++){let o=e[t];if(o==="]")return{source:r+"]",next:t+1};r+=o==="\\"?"\\\\":o}return{source:"\\[",next:n+1}}function es(e){let n="^",t=0;for(;t<e.length;){let o=e[t];if(o==="*"){if(e[t+1]==="*"){e[t+2]==="/"?(n+=nu,t+=3):(n+=".*",t+=2);continue}n+="[^/]*",t++;continue}if(o==="?"){n+="[^/]",t++;continue}if(o==="["){let i=ru(e,t);n+=i.source,t=i.next;continue}n+=tu(o),t++}n+="$";let r=new RegExp(n);return o=>r.test(o)}function ts(e){let n=e.replace(/\\/g,"/"),t=n.lastIndexOf("/");return t===-1?n:n.slice(t+1)}var ou=wn.flatMap(e=>e.filenamePatterns.map(n=>{let t=es(n),r=n.includes("/");return{id:e.id,match:o=>t(r?o.replace(/\\/g,"/"):ts(o))}})),iu=new Map(wn.flatMap(e=>[...e.filenames.map(n=>[n,e.id]),...gr.bareNames.filter(n=>n.id===e.id).map(n=>[n.entry,e.id])])),ns=new Map;function au(e){let n=ns.get(e);if(n!==void 0)return n;let t=null;try{t=new RegExp(e)}catch{t=null}return ns.set(e,t),t}var su=Io.filter(e=>e.firstLine!==null);function du(e){let n=ts(e),t=iu.get(n);if(t!==void 0)return t;for(let o of ou)if(o.match(e))return o.id;let r=n.toLowerCase();for(let o of Qa)if(r.endsWith(o))return gr.bySuffix.get(o)??null;return null}function lu(e){let n=e.split(/\r?\n/,1)[0]??"";for(let t of su){let r=au(t.firstLine);if(r!==null&&r.test(n))return t.id}return null}function Un(e,n){let t=du(e);if(t!==null)return kt.get(t)??null;if(n!==void 0&&n!==""){let r=lu(n);if(r!==null)return kt.get(r)??null}return null}function yr(e){return Un(e)?.id??Ja}var Ao=Object.freeze(Object.fromEntries(wn.filter(e=>e.chunk!==void 0).map(e=>[e.id,`client.lang-${e.chunk}.js`]))),rs=Object.freeze(Object.fromEntries([...new Set(Object.values(bt))].map(e=>[e,Object.freeze(Object.keys(bt).filter(n=>bt[n]===e))])));function cu(e){return e!==null&&typeof e=="object"}function fn(e){let n=cu(e)?e:{},t=typeof n.code=="string"?n.code:"",r=typeof n.detail=="string"?n.detail:"",o=typeof n.message=="string"&&n.message!==""?n.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",i=`${t} ${r} ${o}`.toLowerCase();return i.includes("symlink")?{kind:"symlink",code:t,message:o}:i.includes("git/submodule")||i.includes("\u5B50\u6A21\u5757")?{kind:"submodule",code:t,message:o}:i.includes("git/binary")||i.includes("\u63D0\u4EA4\u7248\u672C\u4E2D\u7684\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236")?{kind:"commit-binary",code:t,message:o}:i.includes("eacces")||i.includes("eperm")||i.includes("permission")||i.includes("denied")||i.includes("forbidden")||i.includes("\u6743\u9650")?{kind:"denied",code:t,message:o}:i.includes("not-found")||i.includes("not_found")||i.includes("enoent")||i.includes("no such file")||i.includes("deleted")||i.includes("\u4E0D\u5B58\u5728")?{kind:"deleted",code:t,message:o}:i.includes("not-regular-file")||i.includes("not a regular file")?{kind:"binary",code:t,message:o}:i.includes("not-text")||i.includes("utf-8")||i.includes("binary")?{kind:"binary",code:t,message:o}:i.includes("too-large")||i.includes("too large")||i.includes("maxbytes")?{kind:"too-large",code:t,message:o}:i.includes("unavailable")?{kind:"unavailable",code:t,message:o}:{kind:"unknown",code:t,message:o}}var Bo=200;function Xn(e){return yr(e)==="markdown"}var Le=class extends Error{code;detail;constructor(n,t,r=""){super(t),this.name="PreviewReadError",this.code=n,this.detail=r}};function hr(e){return e!==null&&typeof e=="object"}function uu(e){return e===""?0:e.split(`
`).length}function Yn(e,n){if(!hr(e))throw new Le("preview/unknown","\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94");if(e.ok===!1){let c=hr(e.error)?e.error:{},f=typeof c.code=="string"?c.code:"preview/unknown",g=typeof c.message=="string"?c.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",y=hr(c.details)?c.details:{},w=typeof y.kind=="string"?y.kind:"";throw new Le(f,g,w)}let t=e.ok===!0?e.value:e;if(!hr(t)||typeof t.text!="string")throw new Le("preview/unknown","\u6587\u4EF6\u9875\u9762\u7F3A\u5C11 text");let r=typeof t.lines=="number"&&Number.isFinite(t.lines)?Math.max(0,Math.trunc(t.lines)):uu(t.text),o=typeof t.totalLines=="number"&&Number.isFinite(t.totalLines)&&t.totalLines>0?Math.trunc(t.totalLines):void 0,i=typeof t.offset=="number"&&Number.isFinite(t.offset)&&t.offset>0?Math.trunc(t.offset):n,a=t.eof===!0||o!==void 0&&r>0&&i+r-1>=o,d=t.source==="first-parent"?"first-parent":t.source==="commit"?"commit":void 0,u=typeof t.linkTarget=="string"&&t.linkTarget!==""?t.linkTarget:void 0,s={text:t.text,lines:r,offset:i,eof:a,...d===void 0?{}:{source:d},...u===void 0?{}:{linkTarget:u}};return o===void 0?s:{...s,totalLines:o}}var vt=Object.freeze({status:"idle",text:"",offset:1,lines:0,eof:!1});function xr({files:e,maxLines:n=Bo}){let t=Math.max(1,Math.trunc(n)),r=vt,o=0,i=null,a=[1],d=new Set,u=c=>{r=c;for(let f of d)f()},s=async(c,f)=>{o+=1;let g=o;i?.abort();let y=new AbortController;i=y,u({status:"loading",path:c,text:r.path===c?r.text:"",offset:f,lines:r.path===c?r.lines:0,...r.path===c&&r.totalLines!==void 0?{totalLines:r.totalLines}:{},...r.path===c&&r.source!==void 0?{source:r.source}:{},eof:r.path===c?r.eof:!1});try{let w=await e.read(c,f>1?{offset:f,limit:t}:{limit:t},y.signal);if(g!==o)return;let T=Yn(w,f);if(T.lines===0&&f>1){u({...r,status:"ready",eof:!0,text:"",lines:0});return}let F={status:"ready",path:c,text:T.text,offset:T.offset,lines:T.lines,eof:T.eof,...T.source===void 0?{}:{source:T.source},...T.linkTarget===void 0?{}:{linkTarget:T.linkTarget,linkPath:c}};u(T.totalLines===void 0?F:{...F,totalLines:T.totalLines})}catch(w){if(g!==o||y.signal.aborted)return;u({status:"failed",path:c,text:"",offset:f,lines:0,eof:!1,failure:fn(w)})}};return{maxLines:t,getSnapshot:()=>r,subscribe(c){return d.add(c),()=>{d.delete(c)}},async open(c,f=1){let g=Number.isFinite(f)&&f>1?Math.trunc(f):1;a=g>1?[Math.max(1,g-t),g]:[1],await s(c,g),g>1&&r.status==="ready"&&r.lines===0&&(a=[1],await s(c,1))},async next(){if(r.status!=="ready"||r.path===void 0||r.eof)return;let c=r.offset+Math.max(r.lines,1);r.totalLines!==void 0&&c>r.totalLines||(a.push(c),await s(r.path,c))},async prev(){if(r.path===void 0||a.length<=1)return;a=a.slice(0,-1);let c=a[a.length-1]??1;await s(r.path,c)},async retry(){r.path!==void 0&&await s(r.path,r.offset)},close(){o+=1,i?.abort(),i=null,a=[1],u(vt)}}}function br(e){if(e.status!=="ready"||e.lines===0)return{range:"\u2014"};let n=e.offset+e.lines-1,t=`${String(e.offset)}\u2013${String(n)}`;return e.totalLines===void 0?{range:t}:{range:t,total:String(e.totalLines)}}function fu(e){return e.replace(/^client\.lang-/u,"").replace(/\.js$/u,"")}function os(e){let n=null,t=new Map,r=Object.freeze(Object.keys(rs));function o(a){let d=Ao[a];return d===void 0?null:{chunk:d,id:`${e}/${d}`}}function i(a){let d=o(a);if(d===null)return Promise.reject(new Error(`${e}: no language chunk for ${a}`));let u=t.get(d.chunk);if(u!==void 0)return u;let s=n;if(s===null||typeof s.async!="function")return Promise.reject(new Error(`${e}: the loader require was not handed over`));let c=fu(d.chunk),f=s.async(`./${d.chunk}`).then(g=>{let y=g;if(y===null||typeof y.mount!="function"||y.renderer!==c)throw new Error(`${e}: chunk ${d.id} is not the ${c} renderer`);return y});return t.set(d.chunk,f),f.catch(()=>{t.get(d.chunk)===f&&t.delete(d.chunk)}),f}return{chunkIds:r,route:o,has:a=>Ao[a]!==void 0,load:i,boot(a){n=a}}}var Do=Object.freeze({chunk:to.chunk,id:`${Me}/${to.chunk}`}),Oo=null,wt=null,kr=new Map,vr=os(Me),Cm=vr.chunkIds;function is(e){Oo=e,vr.boot(e)}function as(){return Do}function pu(e){let n=Kt[e];return{chunk:n,id:`${Me}/${n}`}}function jo(e){return vr.has(e)}function ss(e){return vr.load(e)}function _o(){if(wt!==null)return wt;let e=Oo;if(e===null||typeof e.async!="function")return Promise.reject(new Error(`${Me}: the loader require was not handed over`));let n=e.async(`./${Do.chunk}`).then(t=>{let r=t;if(r===null||typeof r.mountCodePreview!="function"||typeof r.MarkdownView!="function")throw new Error(`${Me}: chunk ${Do.id} is missing its preview renderers`);return r.boot?.(e),r});return wt=n,n.catch(()=>{wt===n&&(wt=null)}),n}function ds(e){let n=kr.get(e);if(n!==void 0)return n;let t=Oo;if(t===null||typeof t.async!="function")return Promise.reject(new Error(`${Me}: the loader require was not handed over`));let r=pu(e),o=t.async(`./${r.chunk}`).then(i=>{let a=i;if(a===null||typeof a.FamilyView!="function"||a.renderer!==e)throw new Error(`${Me}: chunk ${r.id} is not the ${e} view`);return a});return kr.set(e,o),o.catch(()=>{kr.get(e)===o&&kr.delete(e)}),o}var ls=Object.freeze({}),mu="@deepseek-ai/dsh-client-ui-primitives",$o=null,Wo;function cs(e){$o=e}function gu(e,n){try{let t=e(n);return t===null||typeof t!="object"&&typeof t!="function"?void 0:t}catch{return}}function Jn(){if(Wo!=null)return Wo;if($o===null)return ls;let e=gu($o,mu);if(e===void 0)return ls;let n=g=>{let y=e[g];if(typeof y=="function"||typeof y=="object"&&y!==null)return y},t=g=>{let y=e[g];return typeof y=="function"?y:void 0},r={},o=n("Menu");o!==void 0&&(r.Menu=o);let i=n("MenuSurface");i!==void 0&&(r.MenuSurface=i);let a=n("MenuItemButton");a!==void 0&&(r.MenuItemButton=a);let d=n("Input");d!==void 0&&(r.Input=d);let u=n("IconChevronDownOutlineRegular");u!==void 0&&(r.IconChevronDownOutlineRegular=u);let s=n("IconWarningOutlineRegular");s!==void 0&&(r.IconWarningOutlineRegular=s);let c=n("Toast");c!==void 0&&(r.Toast=c);let f=t("useAnchoredPosition");return f!==void 0&&(r.useAnchoredPosition=f),r}var $=require("react");async function Nn(e){let n=typeof navigator>"u"?void 0:navigator.clipboard;if(n!==void 0&&typeof n.writeText=="function")try{return await n.writeText(e),!0}catch{}if(typeof document>"u")return!1;let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();try{return document.execCommand("copy")}catch{return!1}finally{t.remove()}}function yu(e){return e.replace(/[.*+?^${}()|[\]\\]/gu,"\\$&")}function wr(e,n){if(e===""||n==="")return[];let t=[];for(let r of e.matchAll(new RegExp(yu(n),"giu"))){let o=r.index;if(o===void 0)continue;let i=o+r[0].length;i>o&&t.push({from:o,to:i})}return t}function us(e,n,t){return n<=0?0:((e+t)%n+n)%n}function fs(e){let n=[],t=[],r=0,o=0;return e.forEach((i,a)=>{a>0&&(n.push(`
`),r+=1);for(let d of i)d!==""&&t.push({node:o,start:r,length:d.length}),n.push(d),r+=d.length,o+=1}),{text:n.join(""),runs:t}}function zo(e,n){let t=Math.max(0,Math.min(n,e.text.length)),r;for(let o of e.runs){if(o.start>t)break;r=o}if(r!==void 0)return{node:r.node,offset:Math.min(t-r.start,r.length)}}function ps(e){let n=null,t=null,r=[],o=i=>{let a=e.text();return(a!==n||i!==t)&&(n=a,t=i,r=wr(a,i)),r};return{scope:e.scope??"page",count:i=>o(i).length,reveal:(i,a)=>{let d=o(i)[a];d!==void 0&&e.select(d.from,d.to)},clear:e.clear}}var hu=new Set(["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","BR","DD","DIV","DL","DT","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"]),xu=new Set(["SCRIPT","STYLE","TEMPLATE"]);function bu(e){let n=[],t=[],r=o=>{for(let i of Array.from(o.childNodes)){if(i.nodeType===3){let s=i.data;if(s==="")continue;let c=n.at(-1);c===void 0?n.push([s]):c.push(s),t.push(i);continue}if(i.nodeType!==1)continue;let a=i,d=a.tagName.toUpperCase();if(xu.has(d))continue;if(d==="BR"){n.push([]);continue}let u=hu.has(d);u&&n.push([]),r(a),u&&n.push([])}};return r(e),{layout:fs(n),nodes:t}}function ms(e){let n=()=>{let r=e();return r===null?void 0:bu(r)},t=()=>e()?.ownerDocument.defaultView?.getSelection()??void 0;return{scope:"page",count:r=>{let o=n();return o===void 0?0:wr(o.layout.text,r).length},reveal:(r,o)=>{let i=n(),a=e();if(i===void 0||a===null)return;let d=wr(i.layout.text,r)[o];if(d===void 0)return;let u=zo(i.layout,d.from),s=zo(i.layout,d.to);if(u===void 0||s===void 0)return;let c=i.nodes[u.node],f=i.nodes[s.node];if(c===void 0||f===void 0)return;let g=a.ownerDocument.createRange();try{g.setStart(c,Math.min(u.offset,c.data.length)),g.setEnd(f,Math.min(s.offset,f.data.length))}catch{return}let y=t();y!==void 0&&(y.removeAllRanges(),y.addRange(g));let w=g.startContainer.parentElement;w!==null&&typeof w.scrollIntoView=="function"&&w.scrollIntoView({block:"center"})},clear:()=>t()?.removeAllRanges()}}var pn=require("react/jsx-runtime");function ku(e,n){switch(e.kind){case"deleted":return n("preview.deleted.title");case"denied":return n("preview.denied.title");case"symlink":return n("preview.symlink.title");case"binary":return n("preview.binary.title");case"commit-binary":return n("preview.commitBinary.title");case"submodule":return n("preview.submodule.title");case"too-large":return n("preview.tooLarge.title");case"unavailable":return n("preview.unavailable.title");default:return n("preview.unknown.title")}}function vu(e,n){switch(e.kind){case"deleted":return n("preview.deleted.description");case"denied":return n("preview.denied.description");case"symlink":return n("preview.symlink.description");case"binary":return n("preview.binary.description");case"commit-binary":return n("preview.commitBinary.description");case"submodule":return n("preview.submodule.description");case"too-large":return n("preview.tooLarge.description");case"unavailable":return n("preview.unavailable.description");default:return n("preview.unknown.description")}}function Ho({failure:e,t:n,onRetry:t}){return(0,pn.jsxs)("div",{className:"fx-empty","data-state":"failed","data-testid":"fs-preview-failed","data-kind":e.kind,children:[(0,pn.jsx)("strong",{children:ku(e,n)}),(0,pn.jsx)("span",{children:vu(e,n)}),e.message===""?null:(0,pn.jsx)("code",{className:"fx-preview-hint",children:e.message}),(0,pn.jsx)("button",{type:"button",className:"fx-btn",onClick:t,"data-testid":"fs-preview-retry",children:n("preview.retry")})]})}function Ko({t:e}){return(0,pn.jsxs)("div",{className:"fx-loading",role:"status","aria-live":"polite","data-testid":"fs-preview-loading",children:[(0,pn.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}),e("preview.loading")]})}var Oe=require("react");var Sn=require("react/jsx-runtime");function gs({t:e,surface:n,stamp:t,onClose:r}){let[o,i]=(0,Oe.useState)(""),[a,d]=(0,Oe.useState)(0),[u,s]=(0,Oe.useState)(0),c=(0,Oe.useRef)(null),f=(0,Oe.useRef)(null);(0,Oe.useEffect)(()=>{c.current?.focus()},[]),(0,Oe.useEffect)(()=>{if(o===""){s(0),d(0);return}let p=n().count(o);s(p),d(B=>p===0?0:Math.min(B,p-1))},[o,t,n]),(0,Oe.useEffect)(()=>{if(o===""||u===0)return;let p=document.activeElement;f.current!==null&&p!==null&&!f.current.contains(p)||n().reveal(o,a)},[o,a,u,t,n]);let g=(0,Oe.useCallback)(()=>{n().clear(),r()},[n,r]),y=(0,Oe.useCallback)(p=>{u!==0&&d(B=>us(B,u,p))},[u]),w=p=>{if(!p.nativeEvent.isComposing){if(p.key==="Escape"){p.preventDefault(),p.stopPropagation(),g();return}if(p.key==="Enter"){p.preventDefault(),y(p.shiftKey?-1:1);return}(p.key==="ArrowDown"||p.key==="ArrowUp")&&p.stopPropagation()}},T=n().scope,F=o===""?e(`preview.find.hint.${T}`):u===0?e(`preview.find.none.${T}`):e(`preview.find.count.${T}`).replace("{index}",String(a+1)).replace("{count}",String(u));return(0,Sn.jsxs)("div",{ref:f,className:"fx-find","data-testid":"fs-preview-find-bar",onKeyDown:w,children:[(0,Sn.jsx)("input",{ref:c,type:"search",className:"fx-find-input","data-testid":"fs-preview-find-input",value:o,spellCheck:!1,autoComplete:"off",placeholder:e("preview.find.placeholder"),"aria-label":e("preview.find.placeholder"),onChange:p=>{i(p.currentTarget.value),d(0)}}),(0,Sn.jsx)("span",{className:"fx-find-count","data-testid":"fs-preview-find-count","data-state":u===0?"empty":"ready",title:e(`preview.find.scope.${T}`),children:F}),(0,Sn.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-find-prev",disabled:u===0,title:e("preview.find.prev"),"aria-label":e("preview.find.prev"),onClick:()=>y(-1),children:"\u2191"}),(0,Sn.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-find-next",disabled:u===0,title:e("preview.find.next"),"aria-label":e("preview.find.next"),onClick:()=>y(1),children:"\u2193"}),(0,Sn.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-find-close",title:e("preview.find.close"),"aria-label":e("preview.find.close"),onClick:g,children:"\xD7"})]})}var ye=require("react");function wu(e){if(e.startsWith("//")){let t=e.slice(2).split("/"),r=t[0]??"",o=t[1]??"";return o===""?`//${r}`:`//${r}/${o}`}let n=/^[A-Za-z]:/u.exec(e);return n===null?"/":n[0]}function ys(e){let t=e.replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"").replace(/(?<!^)\/{2,}/gu,"/").replace(/\/+$/u,"");if(t==="")return{absolute:!1,segments:[]};let r=cn(t),o=r?wu(t):"",a=(r?t.slice(o.length):t).split("/").filter(s=>s!==""&&s!==".");if(a.length===0)return{absolute:!1,segments:[]};let d=[],u=o;for(let[s,c]of a.entries()){let f=u==="/"?`/${c}`:ze(u,c);d.push({name:c,path:f,kind:s===a.length-1?"file":"directory",parent:u}),u=f}return{absolute:r,segments:d}}var X=require("react");var In=require("react/jsx-runtime");function hs(e,n){let t=Array.isArray(n)?n:[n];return(0,In.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.map((r,o)=>(0,In.jsx)("path",{...r},o))})}function Zn({open:e=!0,size:n=14}){return e?hs(n,[{d:"M1.9 12.4V4.1c0-.6.5-1.1 1.1-1.1h3.1l1.4 1.6H12c.6 0 1.1.5 1.1 1.1v.9"},{d:"M1.9 12.4 3.5 7.3c.1-.4.5-.7.9-.7h8.2c.6 0 1 .5.9 1.1l-1.1 4c-.1.4-.5.7-.9.7H3c-.6 0-1.1-.5-1.1-1.1Z"}]):hs(n,{d:"M1.9 12.4V4.1c0-.6.5-1.1 1.1-1.1h3.1l1.4 1.6H12c.6 0 1.1.5 1.1 1.1v6.7c0 .6-.5 1.1-1.1 1.1H3c-.6 0-1.1-.5-1.1-1.1Z"})}function Su({name:e}){return(0,In.jsx)("span",{className:"fx-badge","data-icon":kn(e),"aria-hidden":"true",children:vn(e)})}function xs({name:e,kind:n,open:t=!1}){return n==="directory"?(0,In.jsx)("span",{className:"fx-folder","data-open":t?"true":"false","aria-hidden":"true",children:(0,In.jsx)(Zn,{open:t})}):(0,In.jsx)(Su,{name:e})}var bs=`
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
`;function vs(e,n,t,r=800){return t-n<=r?e:""}function ws(e,n){let t=n===void 0?void 0:e[n];if(t?.type==="entry"&&t.kind==="directory")return t.path;if(t?.type!=="entry"||n===void 0)return"";for(let r=n-1;r>=0;r-=1){let o=e[r];if(o?.type==="entry"&&o.depth<t.depth)return o.path}return""}function Ss(e,n){if(n===""){let o=[];for(let i=0;i<e.length;i+=1){let a=e[i];a?.type==="entry"&&a.depth===0&&o.push(i)}return o}let t=e.findIndex(o=>o.type==="entry"&&o.path===n),r=e[t];return r?.type!=="entry"?[]:Ru(e,t+1,r.depth,r.depth+1)}function Ru(e,n,t,r){let o=[];for(let i=n;i<e.length;i+=1){let a=e[i];if(a?.type==="entry"){if(a.depth<=t)break;a.depth===r&&o.push(i)}}return o}var Pu=/^.$/u;function Rs(e){if(e.composing||e.alt||e.meta||e.ctrl||e.repeat)return{kind:"ignore"};if(e.key==="Escape")return{kind:"clear"};if(!Pu.test(e.key))return{kind:"ignore"};let n=e.key.toLowerCase();if(e.query.length===1&&e.query.toLowerCase()===n){let a=ks(e.names,n),d=a.find(u=>u>e.active)??a[0];return d===void 0?{kind:"miss"}:{kind:"jump",index:d,query:n}}let t=`${e.query}${n}`,r=ks(e.names,t);if(r.length===0)return{kind:"miss"};let i=(r.includes(e.active)?e.active:void 0)??r.find(a=>a>e.active)??r[0];return i===void 0?{kind:"miss"}:{kind:"jump",index:i,query:t}}function ks(e,n){let t=n.toLowerCase(),r=[];for(let o=0;o<e.length;o+=1){let i=e[o];i!==void 0&&i.toLowerCase().startsWith(t)&&r.push(o)}return r}var U=require("react/jsx-runtime"),Tu=22;function Cu(){return(0,U.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,U.jsx)("path",{d:"M6 3.5 10.5 8 6 12.5"})})}function Ps(){return(0,U.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,U.jsx)("path",{d:"M13 6.2A5.3 5.3 0 1 0 13.1 10"}),(0,U.jsx)("path",{d:"M13 2.8v3.4H9.6"})]})}function Ts(){return(0,U.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,U.jsx)("circle",{cx:"7",cy:"7",r:"4.2"}),(0,U.jsx)("path",{d:"m10.2 10.2 3.3 3.3"})]})}function Cs(){return(0,U.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,U.jsx)("path",{d:"M4 6.2 8 2.5l4 3.7M4 9.8l4 3.7 4-3.7"})})}function Eu({row:e,selected:n,cursor:t,top:r,t:o,onToggle:i,onSelect:a,onRowActivate:d,onContextMenu:u}){let s=e.kind==="directory",c={top:r,paddingLeft:8+e.depth*12};return(0,U.jsxs)("button",{type:"button",className:"fx-row",role:"treeitem","aria-level":e.depth+1,"aria-selected":n,...s?{"aria-expanded":e.expanded}:{},"data-kind":e.kind,"data-selected":n?"true":"false","data-cursor":t?"true":"false","data-expanded":s?e.expanded?"true":"false":void 0,"data-status":e.status,"data-path":e.path,"data-testid":"fx-row",...e.ignored===!0?{"data-ignored":"true"}:{},title:e.ignored===!0?`${e.path} \xB7 ${o("status.ignored")}`:e.path,style:c,onClick:()=>{d(e.path),s?i(e.path):a(e.path)},onContextMenu:f=>{f.preventDefault(),f.stopPropagation(),u(e,f)},children:[(0,U.jsx)("span",{className:"fx-chevron","data-open":s&&e.expanded?"true":"false","data-visible":s?"true":"false","aria-hidden":"true",children:(0,U.jsx)(Cu,{})}),(0,U.jsx)(xs,{name:e.name,kind:e.kind,open:s&&e.expanded}),(0,U.jsx)("span",{className:"fx-name",children:e.name}),e.directory===void 0||e.directory===""?null:(0,U.jsx)("span",{className:"fx-row-dir","data-testid":"fx-row-dir",children:e.directory}),e.tag===void 0?null:(0,U.jsx)("span",{className:"fx-tag","data-tag":e.tag,"data-testid":"fx-tag",title:o(`tag.${e.tag}`),"aria-label":o(`tag.${e.tag}`),children:e.tag==="submodule"?"SUB":"PKG"}),e.status===void 0?null:(0,U.jsx)("span",{className:"fx-status-badge fx-tone","data-tone":yt(e.status),"data-testid":"fx-file-status",title:o(ro(e.status)),"aria-label":o(ro(e.status)),children:Ut(e.status)}),e.statusCount===void 0?null:(0,U.jsx)("span",{className:"fx-dir-status fx-tone","data-tone":e.statusTone??"neutral","data-testid":"fx-dir-status",children:o("status.directoryChanges").replace("{count}",String(e.statusCount))}),(0,U.jsx)("span",{className:"fx-row-fill"}),e.diff===void 0?null:(0,U.jsx)("span",{className:"fx-diff","data-testid":"fx-diff","aria-hidden":"true",children:"binary"in e.diff?(0,U.jsx)("span",{className:"fx-diff-bin",children:o("row.binary")}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)("span",{className:"fx-diff-add",children:`+${String(e.diff.additions)}`}),(0,U.jsx)("span",{className:"fx-diff-del",children:`-${String(e.diff.deletions)}`})]})}),e.size===void 0?null:(0,U.jsx)("span",{className:"fx-size",children:nr(e.size)})]})}function Fu({row:e,top:n,t,onRetry:r}){let o=e.state==="loading"?t("state.loadingDirectory"):e.state==="empty"?e.label??t("state.emptyDirectory"):e.state==="failed"?e.message??t("state.failedDirectory"):e.label??t("state.truncated");return(0,U.jsxs)("div",{className:"fx-status","data-state":e.state,"data-testid":"fx-status",role:"note",style:{top:n,paddingLeft:8+e.depth*12+22},children:[e.state==="loading"?(0,U.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}):null,(0,U.jsx)("span",{className:"fx-status-text",title:o,children:o}),e.state==="truncated"?(0,U.jsx)("span",{className:"fx-status-note","aria-hidden":"true",children:"\u21A7"}):null,e.state==="failed"?(0,U.jsx)("button",{type:"button",className:"fx-linkbtn",onClick:()=>r(e.path),children:t("action.retry")}):null]})}function Mu(e){if(e===null)return;let n=e.ownerDocument;n.activeElement!==null&&e.contains(n.activeElement)||e.focus({preventScroll:!0})}function Es({rows:e,selectedPath:n,entryFocus:t,t:r,onToggle:o,onSelect:i,onRetry:a,onEntryFocusSettled:d,onContextMenu:u,cursorRequest:s,onCursorMove:c,initialCursorPath:f,initialScrollTop:g,onScrollTopChange:y}){let w=(0,X.useRef)(null),[T,F]=(0,X.useState)(0),[p,B]=(0,X.useState)(0),O=wa(Tu),[L,S]=(0,X.useState)(void 0),v=(0,X.useRef)(void 0),j=(0,X.useRef)({query:"",at:0}),N=(0,X.useRef)(void 0),G=(0,X.useRef)(void 0),re=(0,X.useRef)(L);re.current=L;let R=(0,X.useMemo)(()=>e.flatMap((k,z)=>k.type==="entry"?[z]:[]),[e]),C=(0,X.useRef)(f),b=(0,X.useRef)(g===void 0),E=(0,X.useRef)(y);E.current=y,(0,X.useEffect)(()=>{if(b.current)return;let k=w.current;k===null||e.length===0||(b.current=!0,g!==void 0&&(k.scrollTop=g,F(k.scrollTop),E.current?.(k.scrollTop)))},[e,g]),(0,X.useEffect)(()=>{if(t!==void 0){C.current=void 0;return}let k=C.current;if(k===void 0)return;let z=e.findIndex(D=>D.type==="entry"&&D.path===k);z<0||(C.current=void 0,S(z))},[e,t]),(0,X.useEffect)(()=>{let k=G.current!==n;if(G.current=n,N.current!==void 0||n===void 0)return;let z=re.current===void 0?void 0:e[re.current];if(!aa({cursorPath:z?.type==="entry"?z.path:void 0,selectionMoved:k}))return;let D=e.findIndex(ie=>ie.type==="entry"&&ie.path===n);D>=0&&S(D)},[n,e]),(0,X.useEffect)(()=>{let k=N.current;if(k===void 0)return;let z=e.findIndex(be=>be.type==="entry"&&be.path===k),D=e[z];if(D?.type!=="entry"||D.kind!=="directory"||!D.expanded){N.current=void 0;return}let ie=sa(e,k);ie!==void 0&&(N.current=void 0,S(ie))},[e]),(0,X.useEffect)(()=>{L!==void 0&&e[L]?.type!=="entry"&&S(void 0)},[e,L]),(0,X.useEffect)(()=>{let k=w.current;if(L===void 0||k===null)return;let z=ao({scrollTop:k.scrollTop,viewport:k.clientHeight,rowHeight:O,index:L});z!==k.scrollTop&&(k.scrollTop=z)},[L,O]);let A=(0,X.useCallback)((k,z=!0)=>{S(k),z&&w.current?.focus({preventScroll:!0})},[]),H=(0,X.useRef)(void 0);(0,X.useEffect)(()=>{if(s===void 0||H.current===s.nonce)return;let k=R.at(-1);if(s.path!==void 0){let D=e.findIndex(ie=>ie.type==="entry"&&ie.path===s.path);H.current=s.nonce,D>=0&&A(D,s.focus);return}if(s.delta===void 0){H.current=s.nonce;return}if(H.current=s.nonce,L===void 0){let D=s.delta>0?R[0]:k;D!==void 0&&A(D,s.focus);return}let z=s.delta>0?R.find(D=>D>L):[...R].reverse().find(D=>D<L);z!==void 0&&A(z,s.focus)},[s,L,R,A,e]),(0,X.useEffect)(()=>{if(c===void 0)return;let k=L===void 0?void 0:e[L];c(k?.type==="entry"?k.path:void 0)},[L,e,c]);let q=(0,X.useCallback)(k=>{let z=e.findIndex(D=>D.type==="entry"&&D.path===k);z>=0&&S(z)},[e]),de=(0,X.useCallback)((k,z,D)=>{q(k.path),u(k,z,D)},[q,u]),Pe=(0,X.useCallback)(k=>{k.preventDefault(),u(void 0,{x:k.clientX,y:k.clientY},k.currentTarget)},[u]),ne=(0,X.useCallback)(k=>{if(k.nativeEvent.isComposing||k.altKey||k.metaKey||k.ctrlKey)return;let z=R.at(-1);if(k.key==="ArrowDown"){if(k.preventDefault(),L===void 0){R[0]!==void 0&&A(R[0]);return}let Q=R.find(ee=>ee>L);Q!==void 0&&A(Q);return}if(k.key==="ArrowUp"){if(k.preventDefault(),L===void 0){z!==void 0&&A(z);return}let Q=[...R].reverse().find(ee=>ee<L);Q!==void 0&&A(Q);return}if(k.key==="PageDown"||k.key==="PageUp"){k.preventDefault();let Q=w.current?.clientHeight||p||480,ee=ia(R,L,k.key==="PageUp"?-1:1,oa(Q,O));ee!==void 0&&A(ee);return}if(L===void 0)return;let D=e[L];if(D===void 0||D.type!=="entry")return;if(k.key==="ArrowRight"){if(k.preventDefault(),D.kind==="directory"&&!D.expanded)N.current=D.path,o(D.path);else{let Q=R.find(ee=>ee>L);Q!==void 0&&e[Q]?.depth===D.depth+1&&A(Q)}return}if(k.key==="ArrowLeft"){if(k.preventDefault(),D.kind==="directory"&&D.expanded)o(D.path);else{let Q=[...R].reverse().find(ee=>ee<L&&e[ee]?.type==="entry"&&e[ee].depth<D.depth);Q!==void 0&&A(Q)}return}if(k.key==="Enter"&&D.kind!=="directory"){k.preventDefault(),i(D.path);return}if(k.key==="ContextMenu"||k.key==="F10"&&k.shiftKey){k.preventDefault();let Q=w.current?.getBoundingClientRect(),ee=Q===void 0?0:Q.top+L*O-(w.current?.scrollTop??0);de(D,{x:Q?.left??0,y:ee+O},w.current??void 0);return}if(k.key==="Home"){k.preventDefault(),R[0]!==void 0&&A(R[0]);return}if(k.key==="End"){k.preventDefault(),z!==void 0&&A(z);return}let ie=Date.now(),be=ws(e,L),Ne=Ss(e,be),Ce=Ne.map(Q=>{let ee=e[Q];return ee?.type==="entry"?ee.name:""}),ae=Rs({query:vs(j.current.query,j.current.at,ie),key:k.key,composing:!1,alt:!1,meta:!1,ctrl:!1,repeat:k.nativeEvent.repeat,names:Ce,active:L===void 0?-1:Ne.indexOf(L)});if(ae.kind==="clear"){j.current={query:"",at:0};return}if(ae.kind!=="jump")return;let oe=Ne[ae.index];if(oe===void 0)return;let pe=e[oe];pe?.type==="entry"&&(j.current={query:ae.query,at:ie},k.preventDefault(),A(oe),pe.kind!=="directory"&&i(pe.path))},[L,R,p,A,o,i,de,O,e]);(0,X.useEffect)(()=>{let k=w.current;if(k===null)return;let z=()=>B(k.clientHeight);if(z(),typeof ResizeObserver>"u")return;let D=new ResizeObserver(z);return D.observe(k),()=>D.disconnect()},[]),(0,X.useEffect)(()=>{if(n===void 0)return;let k=w.current;if(k===null)return;let z=e.findIndex(ie=>ie.type==="entry"&&ie.path===n);if(z<0)return;let D=z*O;(D<k.scrollTop||D+O>k.scrollTop+k.clientHeight)&&(k.scrollTop=Math.max(0,D-k.clientHeight/2))},[n,e,O]),(0,X.useEffect)(()=>{if(t===void 0||v.current===t)return;let k=w.current;if(k===null)return;let z=t.path===void 0?-1:e.findIndex(D=>D.type==="entry"&&D.path===t.path);if(!(t.path!==void 0&&z<0)){if(v.current=t,z>=0){let D=ao({scrollTop:k.scrollTop,viewport:k.clientHeight===0?480:k.clientHeight,rowHeight:O,index:z});D!==k.scrollTop&&(k.scrollTop=D,F(D)),S(z)}Mu(k),d?.()}},[t,e,d,O]);let Ze=k=>{let z=k.currentTarget.scrollTop;F(z),E.current?.(z)},Te=Zt(e,{scrollTop:T,height:p===0?480:p,rowHeight:O}),hn={"--fx-row-h":`${String(O)}px`};return(0,U.jsx)("div",{className:"fx-scroll",ref:w,style:hn,onScroll:Ze,onKeyDown:ne,onContextMenu:Pe,tabIndex:0,"data-testid":"fs-tree-scroll","data-page-keys":"own",role:"tree","aria-label":r("view.tree"),children:(0,U.jsx)("div",{className:"fx-vlist",style:{height:e.length*O},children:Te.rows.map((k,z)=>{let D=(Te.startIndex+z)*O;return k.type==="entry"?(0,U.jsx)(Eu,{row:k,top:D,selected:k.path===n,cursor:L===Te.startIndex+z,t:r,onToggle:o,onSelect:i,onRowActivate:q,onContextMenu:(ie,be)=>de(ie,{x:be.clientX,y:be.clientY},be.currentTarget instanceof HTMLElement?be.currentTarget:void 0)},k.path):(0,U.jsx)(Fu,{row:k,top:D,t:r,onRetry:a},k.key)})})})}function Sr(e){return e===null||typeof e!="object"?!1:typeof e.list=="function"}function en(e){try{return e()}catch{return}}function He(e){return e!==null&&typeof e=="object"}function Is(e){return()=>{let n=en(()=>e.workspaceFiles);if(Sr(n))return n;let t=en(()=>typeof e.get=="function"?e.get("workspaceFiles"):void 0);if(Sr(t))return t;let r=en(()=>e.remote?.workspaceFiles);if(Sr(r))return r;let o=en(()=>typeof e.get=="function"?e.get("remote.workspaceFiles"):void 0);if(Sr(o))return o}}function As(e,n){if(e===void 0||n===void 0)return;let t=e.read;if(typeof t=="function")return{read(r,o,i){return t.call(e,n,r,o,i)}}}function Bs(e,n){return{async read(t,r,o){let i=await e.read(t,r,o),a;try{return Yn(i,r.offset??1),i}catch(s){if(!(s instanceof Le)||fn(s).kind!=="symlink")throw s;a=s}let d=await n(t,o);if(d===void 0)throw a;return{...Yn(await e.read(d.absolutePath,r,o),r.offset??1),linkTarget:d.absolutePath}}}}function Fs(e){return e===null||typeof e!="object"?!1:typeof e.show=="function"}function Lu(e){let n=en(()=>typeof e.get=="function"?e.get("connection"):void 0),t=He(n)?n.rpc:void 0;if(!He(t)||typeof t.call!="function")return;let r=t.call;return{show:(o,i)=>r.call(t,"/api","gitExplorer/show",{args:{request:o}},i)}}function Ds(e){return()=>{let n=en(()=>e.remote?.gitExplorer);if(Fs(n))return n;let t=en(()=>typeof e.get=="function"?e.get("remote.gitExplorer"):void 0);return Fs(t)?t:Lu(e)}}function Nu(e){return e===""?0:e.split(`
`).length}function Ms(e){let n=He(e)?e:{},t=typeof n.code=="string"?n.code:"preview/unknown",r=typeof n.message=="string"&&n.message!==""?n.message:"\u8BFB\u53D6\u63D0\u4EA4\u7248\u672C\u5931\u8D25";return new Le(t,r)}function Os(e,n,t){return{async read(r,o,i){let a={sessionId:n,hash:t,path:r,...o.offset===void 0?{}:{offset:o.offset},...o.limit===void 0?{}:{limit:o.limit}},d=await e.show(a,i);if(!He(d))throw new Le("preview/unknown","Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94");if(d.ok===!1)throw Ms(d.error);let u=d;if(d.ok===!0&&(u=d.value),!He(u))throw new Le("preview/unknown","Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94");if(u.ok===!1)throw Ms(u.error);let s=u;if(u.ok===!0&&(s=u.page),!He(s))throw new Le("preview/unknown","\u63D0\u4EA4\u7248\u672C\u7F3A\u5C11\u9875\u9762\u6570\u636E");if(s.kind==="submodule")throw new Le("git/submodule","\u8FD9\u662F\u4E00\u4E2A\u5B50\u6A21\u5757\uFF0C\u6CA1\u6709\u53EF\u9884\u89C8\u7684\u6587\u672C\u5185\u5BB9");if(s.binary===!0||s.kind==="binary")throw new Le("git/binary","\u8BE5\u63D0\u4EA4\u7248\u672C\u4E2D\u7684\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236\uFF0C\u65E0\u6CD5\u9884\u89C8");if(typeof s.text!="string")throw new Le("preview/unknown","\u6587\u4EF6\u9875\u9762\u7F3A\u5C11 text");let c=typeof s.lines=="number"&&Number.isFinite(s.lines)?Math.max(0,Math.trunc(s.lines)):Nu(s.text),f=typeof s.offset=="number"&&Number.isFinite(s.offset)&&s.offset>0?Math.trunc(s.offset):o.offset??1,g=s.source==="first-parent"?"first-parent":s.source==="commit"?"commit":void 0;return{text:s.text,lines:c,offset:f,eof:s.eof===!0,...g===void 0?{}:{source:g}}}}}function qo(e){if(!He(e))return{ok:!1,error:{code:"preview/unknown",message:"\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"}};if(e.ok===!1)return{ok:!1,error:e.error};let n=e.ok===!0?e.value:e,t=He(n)?n.data:void 0;return t instanceof Uint8Array?{ok:!0,value:{data:t}}:{ok:!1,error:{code:"preview/unknown",message:"\u5B57\u8282\u8BFB\u53D6\u7F3A\u5C11 data"}}}function Iu(e){let n=He(e)?e:{},t=typeof n.code=="string"?n.code:"preview/unknown",r=typeof n.message=="string"&&n.message!==""?n.message:"\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25",o=He(n.details)?n.details:{},i=typeof o.kind=="string"?o.kind:"";return new Le(t,r,i)}function Uo(e){if(e===void 0)return;let n=e.readBytes;if(typeof n=="function")return async(t,r,o)=>{let i=qo(await n.call(e,t,r,{},o));if(!i.ok)throw Iu(i.error);return i.value.data}}function St(e){if(e!==null&&typeof e=="object"){let n=e;if(typeof n.message=="string"&&n.message!=="")return n.message;if(typeof n.code=="string"&&n.code!=="")return n.code}return typeof e=="string"&&e!==""?e:"\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u9519\u8BEF"}function Go(e){if(e===null||typeof e!="object")return{ok:!1,message:"\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let n=e;return Array.isArray(n.entries)?{ok:!0,listing:{entries:n.entries.filter(r=>r===null||typeof r!="object"?!1:typeof r.name=="string"),truncated:n.truncated===!0,...typeof n.path=="string"?{path:n.path}:{}}}:{ok:!1,message:"\u76EE\u5F55\u5217\u8868\u7F3A\u5C11 entries"}}function mn(e){if(e===null||typeof e!="object")return{ok:!1,message:"\u6587\u4EF6\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let n=e;if(n.ok===!1)return{ok:!1,message:St(n.error)};if(n.ok===!0){let t=n.value;if(t!==null&&typeof t=="object"&&typeof t.ok=="boolean"){let r=t;return r.ok?Go(r.value):{ok:!1,message:St(r.error)}}return Go(t)}return Go(n)}function Rr(e){return e instanceof Error?e.message:St(e)}function Ls(e){return e===null||typeof e!="object"?!1:typeof e.snapshot=="function"}function Au(e){let n=en(()=>typeof e.get=="function"?e.get("connection"):void 0),t=He(n)?n.rpc:void 0;if(!He(t)||typeof t.call!="function")return;let r=t.call;return{snapshot:(o,i)=>r.call(t,"/api","gitExplorer/snapshot",{args:{request:o}},i)}}function js(e){return()=>{let n=Au(e);if(n!==void 0)return n;let t=en(()=>e.remote?.gitExplorer);if(Ls(t))return t;let r=en(()=>typeof e.get=="function"?e.get("remote.gitExplorer"):void 0);if(Ls(r))return r}}function Ns(e){if(e===null)return null;if(typeof e=="number"&&Number.isFinite(e)&&e>=0)return e}function Bu(e){if(!Array.isArray(e))return;let n=[];for(let t of e){if(t===null||typeof t!="object")continue;let r=t;if(typeof r.path!="string"||r.path==="")continue;let o=Ns(r.additions),i=Ns(r.deletions);o===void 0||i===void 0||n.push({path:r.path,additions:o,deletions:i})}return n}function Du(e){if(e===null||typeof e!="object")return;let n=e,t=a=>typeof a=="number"&&Number.isFinite(a)&&a>=0?a:void 0,r=typeof n.upstream=="string"&&n.upstream!==""?n.upstream:void 0,o=t(n.ahead),i=t(n.behind);return{hash:typeof n.hash=="string"&&n.hash!==""?n.hash:null,branch:typeof n.branch=="string"&&n.branch!==""?n.branch:null,detached:n.detached===!0,...r===void 0?{}:{upstream:r},...o===void 0?{}:{ahead:o},...i===void 0?{}:{behind:i}}}function Ou(e){if(!Array.isArray(e))return;let n=[];for(let t of e){if(t===null||typeof t!="object")continue;let r=t;typeof r.name!="string"||r.name===""||typeof r.url!="string"||r.url===""||n.push({name:r.name,url:r.url})}return n}function Vo(e){if(e===null||typeof e!="object")return{ok:!1,message:"Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let n=e;if(typeof n.status!="string")return{ok:!1,message:"Git \u5FEB\u7167\u7F3A\u5C11 status"};let t=Bu(n.stats),r=Du(n.head),o=typeof n.root=="string"&&n.root!==""?n.root:void 0,i=Ou(n.remotes);return{ok:!0,status:n.isRepository===!1?"":n.status,...t===void 0?{}:{stats:t},...r===void 0?{}:{head:r},...o===void 0?{}:{root:o},...i===void 0?{}:{remotes:i}}}function Pr(e){if(e===null||typeof e!="object")return{ok:!1,message:"Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let n=e;if(n.ok===!1)return{ok:!1,message:St(n.error)};if(n.ok!==!0)return{ok:!1,message:"Git \u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"};let t=n.value;if(t!==null&&typeof t=="object"&&typeof t.ok=="boolean"){let o=t;return o.ok?Vo(o.snapshot):{ok:!1,message:St(o.error)}}let r=e;return r.snapshot!==void 0?Vo(r.snapshot):Vo(t)}var Se=require("react/jsx-runtime"),Jo={zh:{"preview.crumbs.open":"\u6253\u5F00\u540C\u7EA7\u9762\u677F","preview.crumbs.loading":"\u8F7D\u5165\u4E2D\u2026","preview.crumbs.empty":"\u7A7A\u76EE\u5F55","preview.crumbs.failed":"\u8BFB\u53D6\u76EE\u5F55\u5931\u8D25","preview.crumbs.truncated":"\u4EC5\u663E\u793A\u524D {count} \u9879"},en:{"preview.crumbs.open":"Open the sibling panel","preview.crumbs.loading":"Loading\u2026","preview.crumbs.empty":"Empty directory","preview.crumbs.failed":"Could not read the directory","preview.crumbs.truncated":"Showing the first {count} items"}},ju=4,Xo=8,_u=220;function Yo(e,n){return{dir:e,status:"failed",nodes:[],prefix:e,truncated:!1,message:n}}function _s(e){let{path:n,sessionId:t,files:r,t:o,interactive:i,unavailableReason:a,onOpenPeer:d}=e,u=ys(n),[s,c]=(0,ye.useState)(null),[f,g]=(0,ye.useState)(null),[y,w]=(0,ye.useState)(null),T=(0,ye.useRef)(null),F=(0,ye.useRef)(null),p=(0,ye.useRef)([]),B=(0,ye.useRef)(!0),O=(0,ye.useRef)(0);(0,ye.useEffect)(()=>(B.current=!0,()=>{B.current=!1}),[]);let L=(0,ye.useCallback)(async b=>{let E=++O.current,A=Pe=>{!B.current||E!==O.current||g(Pe)};if(g({dir:b,status:"loading",nodes:[],prefix:b,truncated:!1,message:""}),r===void 0||t===void 0){A(Yo(b,""));return}let H;try{H=await r.list(t,b)}catch(Pe){A(Yo(b,Rr(Pe)));return}let q=mn(H);if(!q.ok){A(Yo(b,q.message));return}let{listing:de}=q;A({dir:b,status:"ready",nodes:Hn(de.entries),prefix:typeof de.path=="string"?de.path:b,truncated:de.truncated===!0,message:""})},[r,t]),S=(0,ye.useCallback)(b=>{let E=T.current;O.current+=1,c(null),g(null),w(null),b&&E?.focus()},[]),v=(0,ye.useCallback)((b,E)=>{if(s===b){S(!1);return}T.current=E;let A=E.getBoundingClientRect(),H=typeof window>"u"?0:window.innerWidth,q=H>0?Math.max(Xo,Math.min(A.left,H-_u-Xo)):Math.max(Xo,A.left);w({left:q,top:A.bottom+ju}),c(b),L(Kn(u.segments[b]?.parent??""))},[S,L,u.segments,s]);(0,ye.useEffect)(()=>{if(s===null||f===null||f.status!=="ready")return;let b=f.nodes.findIndex(E=>E.name===u.segments[s]?.name);p.current[b>=0?b:0]?.focus()},[u.segments,s,f]),(0,ye.useEffect)(()=>{if(s===null)return;let b=A=>{A.key==="Escape"&&(A.preventDefault(),S(!0))},E=A=>{let H=A.target;!(H instanceof Node)||(H instanceof Element?H.closest(".fx-preview-crumbs")!==null:F.current?.contains(H)===!0)||S(!1)};return document.addEventListener("keydown",b,!0),document.addEventListener("pointerdown",E,!0),()=>{document.removeEventListener("keydown",b,!0),document.removeEventListener("pointerdown",E,!0)}},[S,s]);let j=b=>{let E=p.current.filter(de=>de!==null);if(E.length===0)return;let A=E.indexOf(document.activeElement),H=A>=0?A:0,q;switch(b.key){case"ArrowDown":q=Math.min(E.length-1,H+1);break;case"ArrowUp":q=Math.max(0,H-1);break;case"Home":q=0;break;case"End":q=E.length-1;break;default:return}b.preventDefault(),E[q]?.focus()},N=(b,E)=>{b.key==="ArrowDown"&&(b.preventDefault(),v(E,b.currentTarget))},G=s===null?"":u.segments[s]?.name??"",re=u.segments.length-1,R=f===null?"":f.dir===""||f.dir==="."?"./":f.dir,C=f===null?"":f.status==="loading"?o("preview.crumbs.loading"):f.status==="failed"?o("preview.crumbs.failed"):f.nodes.length===0?o("preview.crumbs.empty"):"";return(0,Se.jsxs)("div",{className:"fx-preview-crumbs","data-dcp-ref-skip":"",title:i?void 0:a,"data-interactive":i?"true":"false",children:[u.segments.map((b,E)=>{let A=s===E,H=`${o("preview.crumbs.open")}: ${b.name}`;return(0,Se.jsxs)("span",{className:"fx-crumb-slot",children:[E>0?(0,Se.jsx)("span",{className:"fx-crumb-sep","aria-hidden":"true",children:">"}):null,i?(0,Se.jsx)("button",{type:"button",className:"fx-crumb","data-testid":"fs-preview-crumb","data-crumb-name":b.name,"data-file":E===re?"true":void 0,"aria-haspopup":"dialog","aria-expanded":A,"aria-label":H,title:b.path,onClick:q=>v(E,q.currentTarget),onKeyDown:q=>N(q,E),children:b.name}):(0,Se.jsx)("span",{className:"fx-crumb","data-testid":"fs-preview-crumb","data-crumb-name":b.name,"data-file":E===re?"true":void 0,title:b.path,children:b.name})]},`${b.path}:${E}`)}),i&&f!==null&&y!==null?(0,Se.jsxs)("div",{className:"fx-peers","data-testid":"fs-preview-crumbs",role:"dialog","aria-label":o("preview.crumbs.open"),ref:F,style:{left:`${y.left}px`,top:`${y.top}px`},onKeyDown:j,children:[(0,Se.jsx)("div",{className:"fx-peers-head","data-testid":"fs-preview-crumb-head",title:R,children:R}),f.nodes.map((b,E)=>{let A=b.name===G;return(0,Se.jsxs)("button",{type:"button",className:"fx-peers-row","data-testid":"fs-preview-crumb-peer","data-kind":b.kind,"data-current":A?"true":void 0,ref:H=>{p.current[E]=H},onClick:()=>{if(b.kind==="directory"){L(ze(f.prefix,b.name));return}d(ze(f.prefix,b.name),"file"),S(!1)},children:[b.kind==="directory"?(0,Se.jsx)(Zn,{open:!1,size:13}):(0,Se.jsx)("span",{className:"fx-badge","data-icon":kn(b.name),"aria-hidden":"true",children:vn(b.name)}),(0,Se.jsx)("span",{className:"fx-peers-name",children:b.name}),b.kind==="directory"?(0,Se.jsx)("span",{className:"fx-crumb-chevron","aria-hidden":"true",children:"\u203A"}):null]},`${b.kind}:${b.name}`)}),C===""?null:(0,Se.jsx)("div",{className:"fx-peers-status","data-testid":"fs-preview-crumb-status",title:f.message===""?void 0:f.message,children:C}),f.status==="ready"&&f.truncated?(0,Se.jsx)("div",{className:"fx-peers-status",children:o("preview.crumbs.truncated").replace("{count}",String(f.nodes.length))}):null]}):null]})}var Wu=new Map([["png","image/png"],["jpg","image/jpeg"],["jpeg","image/jpeg"],["gif","image/gif"],["webp","image/webp"],["bmp","image/bmp"],["ico","image/x-icon"],["svg","image/svg+xml"]]);function $u(e){let n=e.slice(e.lastIndexOf("/")+1),t=n.lastIndexOf(".");return t<=0?null:n.slice(t+1).toLowerCase()}function Ws(e){let n=$u(e);return n===null?null:Wu.get(n)??null}var zu=/^([A-Za-z][A-Za-z0-9+.-]*):/u,Hu=new Set(["http","https","mailto","tel"]),Ku=/^(?:[A-Za-z]:[\\/]|\\\\)/u,Gu=/:\d+(?::\d+)?$/u;function Tr(e){let n=e.trim();if(n.startsWith("<")&&n.endsWith(">")&&(n=n.slice(1,-1).trim()),n===""||n.startsWith("#")||n.startsWith("//"))return;let t=zu.exec(n);if(t!==null){let i=(t[1]??"").toLowerCase();return Hu.has(i)?{kind:"external",href:n}:void 0}let o=n.replace(/[#?].*$/u,"").replace(Gu,"").replace(/\\/gu,"/");return o===""?void 0:{kind:"path",path:o}}function Zo(e){let n=[];for(let t of e.split("/"))if(!(t===""||t===".")){if(t===".."){if(n.length===0)return;n.pop();continue}n.push(t)}return n.join("/")}function Qo(e){let n=e.lastIndexOf("/");return n<=0?"":e.slice(0,n)}function Cr(e,n){if(Ku.test(n))return[{path:n,absolute:!0}];if(n.startsWith("~"))return[];if(n.startsWith("/")){let i=Zo(n);return i===void 0||i===""?[{path:n,absolute:!0}]:[{path:i,absolute:!1},{path:n,absolute:!0}]}let t=[],r=e===void 0?void 0:Zo(`${Qo(e)}/${n}`);r!==void 0&&r!==""&&t.push({path:r,absolute:!1});let o=Zo(n);return o!==void 0&&o!==""&&o!==r&&t.push({path:o,absolute:!1}),t}function $s(e,n){let t=n.path.slice(n.path.lastIndexOf("/")+1);if(t==="")return;let r=e.find(o=>o.name===t);if(r!==void 0)return{path:n.path,kind:io(r),absolute:n.absolute}}function zs(e){let{files:n,sessionId:t,documentPath:r}=e,o=new Map,i=async a=>{let d=Ws(a);if(d===null)return;let u=await n.readBytes?.(t,a,{}),s=qo(u);if(s.ok)return{data:s.value.data,mime:d}};return{load(a){let d=Tr(a);if(d===void 0||d.kind!=="path")return Promise.resolve(void 0);let u=`${r??""}\0${d.path}`,s=o.get(u);if(s!==void 0)return s;let c=(async()=>{for(let f of Cr(r,d.path))try{let g=await i(f.path);if(g!==void 0)return g}catch{}})();return o.set(u,c),c}}}var te=require("react"),Vu=["[data-preview-scroll]",".cm-scroller",".fmd-source",".fmd-langs-placeholder",".fx-plaintext",".fx-pre"],Ks=Vu.join(","),qu=3e3;function Hs(e){return e===null?null:e.querySelector(Ks)??e}function Uu(e,n){if(n===null||e===null)return!1;let t=n.ownerDocument.defaultView;return t===null||!(e instanceof t.HTMLElement)?!1:e===n?!0:n.contains(e)?e.matches(Ks):!1}function Gs({hostRef:e,reading:n,ready:t,visible:r,initial:o,onChange:i,stamp:a}){let d=(0,te.useRef)({...o}),u=(0,te.useRef)(n);u.current=n;let s=(0,te.useRef)(t);s.current=t;let c=(0,te.useRef)(r);c.current=r;let f=(0,te.useRef)(i);f.current=i;let g=(0,te.useRef)(!1),y=(0,te.useRef)(null),w=(0,te.useRef)(0),T=(0,te.useRef)({reading:null,source:null}),F=(0,te.useCallback)(()=>{f.current?.(d.current)},[]),p=(0,te.useCallback)((v,j,N)=>{T.current[v]=j;let G=!1;d.current[v]!==N&&(d.current[v]=N,G=!0);let re=v==="reading"?"source":"reading";T.current[re]===j&&d.current[re]!==N&&(d.current[re]=N,G=!0),G&&F()},[F]),B=(0,te.useCallback)(()=>{w.current+=1,y.current=null,g.current=!1},[]),O=(0,te.useCallback)(()=>{if(!g.current||c.current===!1)return;let v=u.current?"reading":"source",j=d.current[v]??0;if(j<=0){y.current=null,g.current=!1;return}let N=w.current+=1,G=Date.now()+qu,re=0,R=()=>{if(N!==w.current)return;let C=e.current;if(C===null||c.current===!1){y.current=null,g.current=!1;return}let b=Hs(C);if(y.current={element:b,target:j},b!==null){if(T.current[u.current?"reading":"source"]=b,Math.abs(b.scrollTop-j)>1?(b.scrollTop=j,re=0):b!==C||u.current&&s.current?re+=1:re=0,re>=2){p(v,b,b.scrollTop),y.current=null,g.current=!1;return}}else re=0;if(Date.now()>=G){y.current=null,g.current=!1;return}window.requestAnimationFrame(R)};R()},[e,p]);(0,te.useLayoutEffect)(()=>{if(r===!1){B();return}return g.current=!0,O(),B},[r,B,O]),(0,te.useLayoutEffect)(()=>{g.current&&O()},[a,O]),(0,te.useEffect)(()=>{let v=e.current;if(v===null)return;let j=N=>{if(c.current===!1||!Uu(N.target,v)||y.current!==null)return;let G=u.current?"reading":"source";p(G,N.target,N.target.scrollTop)};return v.addEventListener("scroll",j,!0),()=>v.removeEventListener("scroll",j,!0)},[e,p]),(0,te.useEffect)(()=>{let v=e.current;if(v===null||typeof MutationObserver>"u")return;let j=new MutationObserver(()=>{g.current&&O()});return j.observe(v,{childList:!0,subtree:!0}),()=>j.disconnect()},[e,O]),(0,te.useEffect)(()=>{let v=e.current;if(v===null)return;let j=()=>{y.current!==null&&B()},N={capture:!0,passive:!0};return v.addEventListener("wheel",j,N),v.addEventListener("pointerdown",j,N),v.addEventListener("keydown",j,!0),()=>{v.removeEventListener("wheel",j,N),v.removeEventListener("pointerdown",j,N),v.removeEventListener("keydown",j,!0)}},[e,B]);let L=(0,te.useCallback)(v=>{if(!Number.isFinite(v)||v<1)return;let j=Math.trunc(v);d.current.offset!==j&&(d.current.offset=j,F())},[F]),S=(0,te.useCallback)(()=>{let v=u.current?"reading":"source";d.current[v]!==0&&(d.current[v]=0,F());let j=Hs(e.current);j!==null&&j.scrollTop!==0&&(j.scrollTop=0)},[e,F]);return(0,te.useMemo)(()=>({rememberOffset:L,resetSurface:S}),[L,S])}var ei="fsExplorer",Vs=1;function Xu(e){let n=e.slice(e.lastIndexOf("/")+1).toLowerCase(),t=n.lastIndexOf(".");return t<=0?"":n.slice(t)}function Yu(e){let n=e.toLowerCase();return n.startsWith(".")?n:`.${n}`}function Ju(e){return e.slice(e.lastIndexOf("/")+1).toLowerCase()}function Zu(e,n,t,r){return e.extensions.length===0&&e.families.length===0&&e.names.length===0||n!==""&&e.extensions.includes(n)||t!==null&&e.families.includes(t)?!0:e.names.includes(r)}function Qu(e,n){let t=(e.priority??0)-(n.priority??0);return t!==0?t>0:e.id<n.id}function Er(e={}){let n=e.warn??(()=>{}),t=new Map,r=new Set,o=()=>{for(let i of[...r])i()};return{register(i){let a=i?.id;if(typeof a!="string"||a==="")return n("renderer registry: a contribution without an id was refused"),()=>{};if(typeof i.load!="function")return n(`renderer registry: "${a}" has no load(); it was refused`),()=>{};if(t.has(a))return n(`renderer registry: "${a}" is already registered; the first registration stays`),()=>{};t.set(a,{contribution:i,extensions:(i.match?.extensions??[]).map(Yu),families:[...i.match?.families??[]],names:(i.match?.names??[]).map(u=>u.toLowerCase())}),o();let d=!0;return()=>{d&&(d=!1,t.delete(a),o())}},resolve(i){let a=Xu(i.path),d=mt(i.path),u=Ju(i.path),s;for(let c of t.values())i.pageOnly===!0&&c.contribution.pageOnly!==!0||Zu(c,a,d,u)&&(s===void 0||Qu(c.contribution,s.contribution))&&(s=c);return s?.contribution},snapshot(){return Object.freeze([...t.values()].map(i=>i.contribution))},subscribe(i){return r.add(i),()=>{r.delete(i)}}}}function qs(e,n){let t=e.resolve(n);if(t===void 0)return;let r=new Promise(o=>o(t.load()));return{contribution:t,module:r}}var I=require("react/jsx-runtime"),oi={zh:{...Jo.zh,"preview.crumbs.unavailable":"\u63D0\u4EA4\u7248\u672C\u4E0E\u5DE5\u4F5C\u533A\u5916\u7684\u8DEF\u5F84\u6CA1\u6709\u540C\u7EA7\u9762\u677F","preview.save":"\u4FDD\u5B58","preview.saving":"\u4FDD\u5B58\u4E2D\u2026","preview.saveFailed":"\u4FDD\u5B58\u5931\u8D25\uFF1A{message}","preview.saveUnavailable":"\u5F53\u524D\u90E8\u7F72\u6CA1\u6709\u63D0\u4F9B\u4FDD\u5B58\u901A\u9053","preview.saveNotReady":"\u6587\u6863\u8FD8\u6CA1\u6709\u8BFB\u53D6\u5B8C\u6210","preview.saveBusy":"\u6B63\u5728\u4FDD\u5B58\uFF0C\u8BF7\u7A0D\u5019","preview.conflict.title":"\u78C1\u76D8\u6587\u4EF6\u5DF2\u53D8\u5316","preview.conflict.hint":"\u4F60\u7684\u8349\u7A3F\u8FD8\u5728\u5185\u5B58\u91CC\uFF0C\u6CA1\u6709\u88AB\u8986\u76D6\u3002","preview.conflict.reload":"\u91CD\u65B0\u8F7D\u5165","preview.conflict.discard":"\u786E\u8BA4\u4E22\u5F03\u8349\u7A3F","preview.conflict.discardedTitle":"\u5DF2\u8F7D\u5165\u78C1\u76D8\u7248\u672C","preview.conflict.discardedHint":"\u88AB\u4E22\u5F03\u7684\u8349\u7A3F\u8FD8\u7559\u5728\u5185\u5B58\u91CC\uFF0C\u53EF\u4EE5\u6062\u590D\u3002","preview.conflict.restore":"\u6062\u590D\u8349\u7A3F","preview.conflict.copy":"\u590D\u5236\u8349\u7A3F","preview.conflict.copied":"\u5DF2\u590D\u5236"},en:{...Jo.en,"preview.crumbs.unavailable":"Commit versions and paths outside the workspace expose no sibling panels","preview.save":"Save","preview.saving":"Saving\u2026","preview.saveFailed":"Save failed: {message}","preview.saveUnavailable":"This deployment exposes no save channel","preview.saveNotReady":"The document has not been read yet","preview.saveBusy":"A save is already running","preview.conflict.title":"The file changed on disk","preview.conflict.hint":"Your draft is still in memory; it was not overwritten.","preview.conflict.reload":"Reload","preview.conflict.discard":"Discard draft","preview.conflict.discardedTitle":"The on-disk version is loaded","preview.conflict.discardedHint":"The discarded draft is still in memory; you can restore it.","preview.conflict.restore":"Restore draft","preview.conflict.copy":"Copy draft","preview.conflict.copied":"Copied"}},ef=()=>()=>{},Us=()=>{},nf=()=>{};function ii(e,n,t){switch(e){case"unavailable":return t("preview.saveUnavailable");case"not-ready":case"closed":return t("preview.saveNotReady");case"busy":return t("preview.saveBusy");default:return n===""?e:n}}var ni={status:"idle"},tf=(kt.get("markdown")?.extensions??[]).filter(e=>e.startsWith(".")&&!/[*?[\]]/u.test(e)),Xs=wn.filter(e=>e.id==="plaintext"||e.disposition==="backlog"),rf=[...new Set(Xs.flatMap(e=>e.extensions).filter(e=>!/[*?[\]]/u.test(e)))],of=[...new Set(Xs.flatMap(e=>e.filenames))],af=-100,sf=-1e3,Ys="builtin.source";function ri({t:e,revision:n}){return(0,I.jsxs)("div",{className:"fx-empty","data-testid":"fs-preview-unavailable",children:[(0,I.jsx)("strong",{children:e("preview.unavailable.title")}),(0,I.jsx)("span",{children:e(n===void 0?"preview.unavailable.description":"preview.commitUnavailable.description")})]})}function df(e){if(e.offset===1)return e.text.split(/\r?\n/u,1)[0]}function ai({chunk:e,text:n,path:t,offset:r,find:o}){let i=(0,$.useRef)(null),a=(0,$.useRef)(null),d=(0,$.useRef)(n);d.current=n;let u=(0,$.useRef)(r);u.current=r;let[s,c]=(0,$.useState)(!1),f=r===1?n.split(/\r?\n/u,1)[0]:void 0,y=Un(t,f)?.id??null,w=y!==null&&jo(y);return(0,$.useEffect)(()=>{c(!1)},[e,t]),(0,$.useEffect)(()=>{let F=i.current;if(!(e===null||F===null||w))try{let p=e.mountCodePreview(F,{text:n,path:t,offset:r});return a.current=p,()=>{p.destroy(),a.current===p&&(a.current=null)}}catch{c(!0);return}},[e,t,w]),(0,$.useEffect)(()=>{let F=i.current;if(F===null||!w)return;let p=!0,B=null;return ss(y).then(O=>{if(!(!p||Un(t,u.current===1?d.current.split(/\r?\n/u,1)[0]:void 0)?.id!==y))try{let S=O.mount(F,{text:d.current,path:t,offset:u.current},y);B=S,a.current?.destroy(),a.current=S}catch{c(!0)}},()=>{p&&c(!0)}),()=>{p=!1,B?.destroy(),a.current===B&&(a.current=null)}},[w,y,t]),(0,$.useEffect)(()=>{a.current?.update(n,r)},[n,r,e]),(0,$.useEffect)(()=>{if(!(o===void 0||s))return o.register({scope:"page",text:()=>d.current,select:(F,p)=>a.current?.revealRange(F,p),clear:()=>a.current?.clearSelection()}),()=>o.register(null)},[o,s]),!s&&(w||e!==null)?(0,I.jsx)("div",{className:"fx-code-host",ref:i,"data-testid":"fs-preview-code","data-renderer":w?y:e?.renderer??"plain"}):(0,I.jsx)("pre",{className:"fx-pre","data-testid":"fs-preview-plain",children:n})}function lf({page:e,path:n,mode:t}){let r=e?.text??"";return t==="reading"&&Xn(n)?(0,I.jsx)("div",{className:"fx-preview-read","data-testid":"fs-preview-markdown","data-renderer":"fallback",children:mr(r)}):(0,I.jsx)("pre",{className:"fx-pre","data-testid":"fs-preview-plain",children:r})}function cf(e){function n({page:t,path:r,mode:o,find:i,t:a}){return o==="reading"?(0,I.jsx)("div",{className:"fx-preview-read","data-testid":"fs-preview-markdown","data-renderer":"gfm",children:(0,I.jsx)(e.MarkdownView,{text:t?.text??"",t:a})}):(0,I.jsx)(ai,{chunk:e,text:t?.text??"",path:r,offset:t?.offset??1,find:i})}return{Body:n,renderer:e.renderer}}function uf({page:e,find:n}){let t=e?.text??"",r=e?.offset??1,o=t===""?[]:t.replace(/\n$/u,"").split(`
`),i=(0,$.useRef)(t);return i.current=t,(0,$.useEffect)(()=>{if(n!==void 0)return n.register({scope:"page",text:()=>i.current,select:()=>{},clear:()=>{}}),()=>n.register(null)},[n]),(0,I.jsxs)("div",{className:"fx-plaintext","data-testid":"fs-preview-plaintext",children:[(0,I.jsx)("div",{className:"fx-plaintext-gutter","data-testid":"fs-preview-plaintext-gutter","aria-hidden":"true",children:o.map((a,d)=>(0,I.jsx)("span",{children:r+d},d))}),(0,I.jsx)("pre",{className:"fx-plaintext-body",children:t})]})}function ff(){return{renderer:"plaintext",Body:uf}}function pf(e){function n({page:t,path:r,find:o}){return(0,I.jsx)(ai,{chunk:e,text:t?.text??"",path:r,offset:t?.offset??1,find:o})}return{Body:n,renderer:e.renderer}}var mf={Body:({page:e,path:n,find:t})=>(0,I.jsx)(ai,{chunk:null,text:e?.text??"",path:n,offset:e?.offset??1,find:t}),renderer:"plain"};function gf({chunk:e,path:n,sessionId:t,files:r,t:o,visible:i,locate:a}){let d=(0,$.useMemo)(()=>{let u=Uo(r);return u===void 0||t===void 0||a===void 0?u:async(s,c,f)=>{if(s!==t||c!==n)return u(s,c,f);let g=await a(c,f);return u(s,g?.absolutePath??c,f)}},[r,t,n,a]);return t===void 0||d===void 0?(0,I.jsx)(ri,{t:o}):(0,I.jsx)(e.FamilyView,{path:n,sessionId:t,readFile:d,t:o,visible:i})}function yf(e){return{Body:n=>(0,I.jsx)(gf,{chunk:e,...n}),renderer:e.renderer}}function Fr(){return[{id:"builtin.markdown",label:"Markdown",match:{extensions:[...tf]},priority:0,pageOnly:!0,load:()=>_o().then(cf)},{id:"builtin.plaintext",label:"\u7EAF\u6587\u672C",match:{extensions:[...rf],names:[...of]},priority:af,pageOnly:!0,load:()=>Promise.resolve(ff())},{id:Ys,label:"\u6E90\u7801",match:{},priority:sf,pageOnly:!0,load:()=>_o().then(pf)},...Object.keys(Kt).map(e=>({id:`builtin.family.${e}`,label:e,match:{families:[e]},priority:0,load:()=>ds(e).then(yf)}))]}var ti;function hf(){if(ti!==void 0)return ti;let e=Er();for(let n of Fr())e.register(n);return ti=e,e}function Js({sessionId:e,files:n,path:t,revision:r,git:o,t:i,visible:a=!0,renderers:d,documents:u,locate:s,onOpenPeer:c,onOpenReference:f,initialScroll:g,onScrollChange:y}){let w=(0,$.useMemo)(()=>{let K=r===void 0?As(n,e):o===void 0||e===void 0?void 0:Os(o,e,r);return K===void 0||r!==void 0||s===void 0?K:Bs(K,s)},[n,e,r,o,s]),T=(0,$.useMemo)(()=>r===void 0?Uo(n):void 0,[n,r]),F=d??hf(),p=t===void 0?null:mt(t),B=p!==null,O=r===void 0&&e!==void 0&&T!==void 0?{sessionId:e,readFile:T}:null,[L,S]=(0,$.useState)(null),[v,j]=(0,$.useState)(vt),[N,G]=(0,$.useState)(ni),[re,R]=(0,$.useState)(0),[C,b]=(0,$.useState)(0),[E,A]=(0,$.useState)(0),[H,q]=(0,$.useState)("reading"),[de,Pe]=(0,$.useState)(!1),[ne,Ze]=(0,$.useState)(!1),[Te,hn]=(0,$.useState)(void 0),[k,z]=(0,$.useState)(!1),[D,ie]=(0,$.useState)(!1),be=(0,$.useRef)(null),Ne=(0,$.useRef)(null),Ce=(0,$.useRef)(void 0),ae=(0,$.useRef)(void 0),oe=(0,$.useSyncExternalStore)(u?.subscribe??ef,()=>u===void 0||e===void 0||t===void 0?Us():u.peek(e,t),Us),pe=u===void 0||e===void 0||t===void 0?void 0:u.find(e,t),Q=t!==void 0&&!B&&Xn(t)&&H==="reading",ee=B?N.status==="ready":v.status==="ready"&&(N.status==="ready"||N.status==="failed"),Pn=[t??"",String(Q),N.status,v.status].join("|"),rn=Gs({hostRef:be,reading:Q,ready:ee,visible:a,stamp:Pn,...g===void 0?{}:{initial:g},...y===void 0?{}:{onChange:y}}),Tn=(0,$.useRef)(g?.offset),nt=(0,$.useRef)(g?.offset??1);(0,$.useEffect)(()=>{if(w===void 0){S(null);return}let K=xr({files:w,maxLines:Bo});return S(K),()=>K.close()},[w]),(0,$.useEffect)(()=>{if(L===null){j(vt);return}return j(L.getSnapshot()),L.subscribe(()=>j(L.getSnapshot()))},[L]),(0,$.useEffect)(()=>{L===null||t===void 0||p!==null||L.open(t,Tn.current)},[L,t,p]),(0,$.useEffect)(()=>{B||v.path!==t||v.status!=="ready"||nt.current!==v.offset&&(nt.current=v.offset,rn.rememberOffset(v.offset),rn.resetSurface())},[B,t,v.status,v.offset,v.path,rn]),(0,$.useEffect)(()=>{if(!B||t===void 0||s===void 0){hn(void 0);return}let K=new AbortController,Z=!0;return(async()=>{let xe=await s(t,K.signal);Z&&!K.signal.aborted&&hn(xe?.absolutePath)})(),()=>{Z=!1,K.abort()}},[B,t,s]),(0,$.useEffect)(()=>{q("reading"),Pe(!1),z(!1)},[t]),(0,$.useEffect)(()=>()=>{Ce.current!==void 0&&clearTimeout(Ce.current),ae.current!==void 0&&clearTimeout(ae.current)},[]),(0,$.useEffect)(()=>{oe?.conflict!==!0&&(Ze(!1),z(!1),ae.current!==void 0&&clearTimeout(ae.current))},[oe?.conflict]),(0,$.useEffect)(()=>F.subscribe(()=>R(K=>K+1)),[F]);let on=v.path===t?df(v):void 0,tt=on===void 0||on===""?void 0:on,rt=v.path===t&&(v.status==="ready"||v.status==="failed");if((0,$.useEffect)(()=>{if(t===void 0){G(ni);return}let K=r!==void 0;if(!/[^/]\.[^/]+$/u.test(t)&&!rt)return;let xe=F.resolve({path:t,pageOnly:K}),Cn=Un(t,tt);if(xe!==void 0&&xe.id===Ys&&Cn!==null&&jo(Cn.id)){G({status:"ready",contribution:xe,module:mf});return}let je=qs(F,{path:t,pageOnly:K});if(je===void 0){G(ni);return}let{contribution:Ee}=je,Fe=!0;return G($e=>$e.status==="ready"&&$e.contribution.id===Ee.id?$e:{status:"loading",contribution:Ee}),je.module.then($e=>{Fe&&G({status:"ready",contribution:Ee,module:$e})},$e=>{Fe&&G({status:"failed",contribution:Ee,failure:fn($e)})}),()=>{Fe=!1}},[F,t,r,re,C,tt,rt]),t===void 0)return(0,I.jsx)("section",{className:"fx-preview","data-testid":"fs-preview","data-state":"empty",children:(0,I.jsxs)("div",{className:"fx-empty fx-preview-empty","data-testid":"fs-preview-empty",children:[(0,I.jsx)("strong",{children:i("preview.empty.title")}),(0,I.jsx)("span",{children:i("preview.empty.description")})]})});let ke=B&&r!==void 0,Ie=br(v),ue=v.linkPath??t,_=B?Te:v.linkTarget,Ve=r===void 0&&e!==void 0&&n!==void 0&&c!==void 0&&!cn(ue),ot=!B&&Xn(t),an=B?!ke&&O!==null&&N.status!=="ready"&&N.status!=="failed":v.status==="loading",xn=v.status==="ready",qe=ot&&H==="reading",zr=B?ke||O===null?"unavailable":N.status==="failed"?"failed":N.status==="ready"?"ready":"loading":v.status,Ue=N.status==="ready"?N.module.renderer??N.contribution.id:B?"pending":qe?"fallback":"plain",jn=(0,$.useMemo)(()=>ms(()=>be.current),[]),it=(0,$.useMemo)(()=>()=>Ne.current??jn,[jn]),at=(0,$.useMemo)(()=>({register:K=>{Ne.current=K===null?null:ps(K),A(Z=>Z+1)},invalidate:()=>A(K=>K+1)}),[]),sn=[ue,String(H),v.offset,v.text.length,Ue,String(E)].join("|"),st=!B&&xn,Ae=(0,$.useMemo)(()=>{if(f===void 0||n===void 0||e===void 0)return;let K=_??t;return Z=>{let xe=Tr(Z);if(xe===void 0)return;if(xe.kind==="external"){try{window.open(xe.href,"_blank","noopener,noreferrer")}catch{}return}let Cn=Cr(K,xe.path),je=async Ee=>{let Fe=Cn[Ee];if(Fe===void 0)return;let $e=mn(await n.list(e,Qo(Fe.path))),$n=$e.ok?$s($e.listing.entries,Fe):void 0;if($n===void 0){await je(Ee+1);return}f($n.path,$n.kind,$n.absolute)};je(0).catch(()=>{})}},[f,n,e,t,_]),_n=(0,$.useMemo)(()=>{if(!(n===void 0||e===void 0||t===void 0))return zs({files:n,sessionId:e,documentPath:_??t})},[n,e,t,_]),Lt={path:_??t,sessionId:e,files:n,t:i,visible:a,mode:H,...B?{}:{page:{text:v.text,offset:v.offset}},...s===void 0?{}:{locate:s},...st?{find:at}:{},...Ae===void 0?{}:{follow:Ae},..._n===void 0?{}:{media:K=>_n.load(K)}},Nt=()=>{Nn(_??ue).then(K=>{K&&(Pe(!0),Ce.current!==void 0&&clearTimeout(Ce.current),Ce.current=setTimeout(()=>Pe(!1),1400))})},Hr=()=>{let K=pe?.copyDraft();K!==void 0&&Nn(K).then(Z=>{Z&&(Ze(!0),ae.current!==void 0&&clearTimeout(ae.current),ae.current=setTimeout(()=>Ze(!1),1400))})},Xe=oe?.error,Wn=Xe!=null&&oe?.conflict!==!0,ve=oe?.conflict===!0,We=oe?.discarded??null,dn=!ve&&We!==null&&oe?.dirty!==!0&&We!==oe?.text,Qe;if(B){let K=N.status==="ready"?N.module.Body:void 0;Qe=ke?(0,I.jsxs)("div",{className:"fx-empty","data-testid":"fs-preview-commit-binary",children:[(0,I.jsx)("strong",{children:i("preview.commitBinary.title")}),(0,I.jsx)("span",{children:i("preview.commitBinary.description")})]}):O===null?(0,I.jsx)(ri,{t:i,revision:r}):N.status==="failed"?(0,I.jsx)(Ho,{failure:N.failure,t:i,onRetry:()=>b(Z=>Z+1)}):K===void 0?(0,I.jsx)(Ko,{t:i}):(0,I.jsx)(K,{...Lt})}else if(w===void 0)Qe=(0,I.jsx)(ri,{t:i,revision:r});else if(v.status==="failed")Qe=(0,I.jsx)(Ho,{failure:v.failure??{kind:"unknown",code:"",message:""},t:i,onRetry:()=>{L?.retry()}});else if(!xn)Qe=(0,I.jsx)(Ko,{t:i});else{let K=N.status==="ready"?N.module.Body:lf;Qe=(0,I.jsx)(K,{...Lt})}return(0,I.jsxs)("section",{className:"fx-preview","data-testid":"fs-preview","data-state":zr,"data-mode":B?"binary":qe?"reading":"code","data-renderer":Ue,children:[(0,I.jsxs)("header",{className:"fx-preview-bar",children:[(0,I.jsxs)("div",{className:"fx-preview-path",title:_===void 0?ue:`${ue} \u2192 ${_}`,"data-testid":"fs-preview-path",..._===void 0?{}:{"data-link":"followed"},children:[(0,I.jsx)(_s,{path:ue,sessionId:e,files:n,t:i,interactive:Ve,unavailableReason:i("preview.crumbs.unavailable"),onOpenPeer:c??nf}),_===void 0?null:(0,I.jsxs)("span",{className:"fx-preview-link","data-testid":"fs-preview-link-target",children:[" \u2192 ",_]})]}),B?null:(0,I.jsxs)("span",{className:"fx-preview-range","data-testid":"fs-preview-range",title:i("preview.range"),children:[Ie.range,Ie.range==="\u2014"?null:(0,I.jsxs)(I.Fragment,{children:[" ",i("preview.lines")]}),Ie.total===void 0?null:(0,I.jsxs)("span",{className:"fx-preview-total",children:[" / ",Ie.total," ",i("preview.lines")]})]}),(0,I.jsxs)("div",{className:"fx-preview-actions",children:[oe===void 0?null:(0,I.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-save",disabled:!oe.dirty||oe.saving||oe.status!=="ready",onClick:()=>{pe?.save()},children:oe.saving?i("preview.saving"):i("preview.save")}),ot?(0,I.jsx)("button",{type:"button",className:"fx-pbtn",onClick:()=>q(K=>K==="reading"?"source":"reading"),"data-testid":"fs-preview-mode",children:i(H==="reading"?"preview.source":"preview.reading")}):null,B?null:(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)("button",{type:"button",className:"fx-pbtn",disabled:!xn||an||v.offset<=1,onClick:()=>{L?.prev()},"data-testid":"fs-preview-prev",children:i("preview.prev")}),(0,I.jsx)("button",{type:"button",className:"fx-pbtn",disabled:!xn||an||v.eof,onClick:()=>{L?.next()},"data-testid":"fs-preview-next",children:i("preview.next")})]}),st?(0,I.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-preview-find","data-open":D?"true":"false",title:i("preview.find"),"aria-label":i("preview.find"),"aria-pressed":D,onClick:()=>ie(K=>!K),children:i("preview.find")}):null,(0,I.jsx)("button",{type:"button",className:"fx-pbtn",onClick:Nt,"data-testid":"fs-preview-copy",children:i(de?"preview.copied":"preview.copyPath")}),an?(0,I.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}):null]})]}),D&&st?(0,I.jsx)(gs,{t:i,surface:it,stamp:sn,onClose:()=>ie(!1)}):null,v.source==="first-parent"?(0,I.jsx)("div",{className:"fx-preview-notice","data-testid":"fs-preview-deleted",children:i("preview.deletedCommit")}):null,ve||dn?(0,I.jsxs)("div",{className:"fx-conflict",role:"alert","data-testid":"fs-preview-conflict","data-state":ve?"conflict":"discarded",children:[(0,I.jsx)("strong",{children:i(ve?"preview.conflict.title":"preview.conflict.discardedTitle")}),(0,I.jsx)("span",{className:"fx-conflict-hint",children:i(ve?"preview.conflict.hint":"preview.conflict.discardedHint")}),(0,I.jsx)("span",{className:"fx-spacer"}),ve?(0,I.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-conflict-reload","data-confirm":k?"discard":void 0,onClick:()=>{if(!k&&oe?.dirty===!0){z(!0);return}z(!1),pe?.reload({force:!0})},children:i(k?"preview.conflict.discard":"preview.conflict.reload")}):null,dn?(0,I.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-conflict-restore",onClick:()=>{We!==null&&pe?.setDraft(We)},children:i("preview.conflict.restore")}):null,ve?(0,I.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-conflict-copy",onClick:Hr,children:i(ne?"preview.conflict.copied":"preview.conflict.copy")}):null]}):null,Wn?(0,I.jsx)("div",{className:"fx-save-error",role:"alert","data-testid":"fs-preview-save-error",children:i("preview.saveFailed").replace("{message}",ii(Xe?.code??"io-error",Xe?.message??"",i))}):null,(0,I.jsx)("div",{className:"fx-preview-body","data-scroll":qe?"y":"none",ref:be,children:Qe})]})}var Zs=Object.freeze([{id:"keyword"},{id:"string"},{id:"number"},{id:"comment",italic:!0},{id:"function"},{id:"type"},{id:"property"},{id:"heading",weight:"600"},{id:"link",underline:!0},{id:"invalid"}]);function xf(e){switch(e){case"keyword":return"var(--dsw-alias-state-business-primary, currentColor)";case"string":return"var(--dsw-alias-state-success-primary, currentColor)";case"number":return"var(--dsw-alias-state-warn-primary, currentColor)";case"comment":return"var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, currentColor))";case"function":return"color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 65%, var(--dsw-alias-state-success-primary, currentColor))";case"type":return"var(--dsw-alias-state-error-primary, currentColor)";case"property":return"var(--dsw-alias-label-secondary, currentColor)";case"heading":return"var(--dsw-alias-label-primary, currentColor)";case"link":return"var(--dsw-alias-brand-primary, currentColor)";case"invalid":return"var(--dsw-alias-state-error-primary, currentColor)";default:throw new Error(`dsh-text-highlight: unknown syntax role ${e}`)}}function bf(e){return`hl-syn-${e}`}function Qs(e,n){let t=Zs.map(o=>`  --${n}-syn-${o.id}: ${xf(o.id)};`),r=Zs.map(o=>{let i=[`color: var(--${n}-syn-${o.id})`];return o.italic===!0&&i.push("font-style: italic"),o.weight!==void 0&&i.push(`font-weight: ${o.weight}`),o.underline===!0&&i.push("text-decoration: underline"),`${e} .${bf(o.id)} { ${i.join("; ")}; }`});return[`${e} {`,...t,"}","",...r,""].join(`
`)}var ed="dsh-fs-explorer-styles",kf=`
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
${bs}
/* The syntax palette and its token classes, from the package the review map also
   builds against: one table decides what a keyword looks like on both surfaces. */
${Qs(".fx-root","fx")}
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
`;function nd(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${ed}"]`)!==null)return()=>{};let t=e.createElement("style");return t.dataset.dshStyle=ed,t.textContent=kf,e.head.appendChild(t),()=>{t.remove()}}var td="lionad.fs",vf="@";function si(e){let n=e.replace(/\\/gu,"/").trim();for(;n.startsWith("./");)n=n.slice(2);return n.replace(/^\/+/u,"").replace(/\/+$/u,"")}function Mr(e){let n=si(e);if(n==="")return"";let t=n.lastIndexOf("/");return t<0?n:n.slice(t+1)}function di(e){let n=e.kind==="directory"?"/":"";return`@${e.path}${n}`}function rd(e,n,t){let r=si(e),o=n.trim()===""?Mr(r):n.trim(),i={path:r,label:o,kind:t},a=di(i);return{kind:t==="directory"?"fs.directory":"fs.file",path:r,label:o,clipboardText:a,modelText:a,ref:JSON.stringify(i)}}function li(e){let n;try{n=JSON.parse(e)}catch{return}if(n===null||typeof n!="object")return;let t=n;if(!(typeof t.path!="string"||t.path===""))return{path:t.path,label:typeof t.label=="string"?t.label:Mr(t.path),kind:t.kind==="directory"?"directory":"file"}}function wf(e){let n=li(e);return n===void 0?`@${e}`:di(n)}function Sf(e){let n=li(e);return n===void 0?`@${e}`:di(n)}function od(e,n){let t={source:td,ref:n.ref,label:n.label,clipboardText:n.clipboardText,appearance:n.kind==="fs.directory"?"folder":"file"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(t,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(t,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(n.clipboardText,r)?"text":"failed"}function ci(e){if(e===void 0||!e.session)return"noSession";if(!e.insertReference)return"noReference";if(!e.source)return"noReferenceSource"}function id(e){if(e===null||typeof e!="object")return{};let n=e,t=n.views,r=t?.open,o=n.openView,i=n.viewFocus,a=i?.request,d=i?.take,u=n.openViewOrSwitch,s=n.currentSessionId;return{openView:typeof r=="function"?(c,f,g)=>r.call(t,c,f,g):typeof o=="function"?(c,f,g)=>o.call(n,f,g):void 0,requestFocus:typeof a=="function"?(c,f)=>{a.call(i,c,f)}:void 0,takeFocus:typeof d=="function"?c=>{d.call(i,c)}:void 0,openViewOrSwitch:typeof u=="function"?(c,f)=>u.call(n,c,f):void 0,currentSessionId:typeof s=="function"?()=>s.call(n):void 0}}function Rf(e){if(e===null||typeof e!="object")return;let n=e;if(typeof n.id=="string"&&n.id!=="")return n.id;if(typeof n.sessionId=="string"&&n.sessionId!=="")return n.sessionId}function Pf(e,n,t){let r=li(t);if(r===void 0)return!1;let o=si(r.path);if(o===""||n===void 0||n==="")return!1;let i=e.currentSessionId?.();if(i!==void 0&&i!==n)return!1;let a=`reveal:${o}`;return e.openView?.(n,le,a)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(le,a),e.openViewOrSwitch?.(le)?.opened===!0?!0:(e.takeFocus?.(le),!1)):e.openViewOrSwitch?.(le,a)?.focused===!0}function Tf(e=()=>({})){return{trigger:vf,name:td,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:wf,async serialize(n){return Sf(n)}},openReference(n,t){let r=t!==null&&typeof t=="object"?t.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=Rf(n)??o.currentSessionId?.();return Pf(o,i,r)}catch{return!1}}}}function Cf(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function ad(e,n){let t=Tf(n),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],a=>{a.effect(()=>(r=a.inputTriggers.registerSource(t),o),"dsh-fs-explorer: reference source")}),i}catch{}try{let a=e.get?.("inputTriggers");if(Cf(a))return r=a.registerSource(t),i}catch{}return i}var h=require("react");var ce={createFile:"create.file",createFolder:"create.folder",reveal:"reveal",copyAbsolute:"copy.absolute",copyRelative:"copy.relative",copyRemote:"copy.remote",addBookmark:"add.bookmark",reference:"reference.input"},gn={close:"tab.close",closeOthers:"tab.close.others",closeRight:"tab.close.right",reference:ce.reference};function sd(e){let n=e.replace(/\/+$/u,""),t=n.lastIndexOf("/");return t<0?"":n.slice(0,t)}function Ef(e){return e==="finder"?"menu.reveal.finder":e==="explorer"?"menu.reveal.explorer":"menu.reveal.directory"}function dd(e,n){let{row:t,notices:r,capabilities:o,absolutePath:i,createParent:a}=e,d=r.workspace&&a!==void 0,u=[{id:ce.createFile,label:n("menu.create.file"),...d?{}:{disabled:!0,reason:n("menu.create.reason")}},{id:ce.createFolder,label:n("menu.create.folder"),...d?{}:{disabled:!0,reason:n("menu.create.reason")}}];if(t===void 0)return u;let s=r.workspace&&o?.canReveal===!0&&o.fileManager!==null,c={id:ce.reveal,label:n(Ef(o?.fileManager??null)),...s?{}:{disabled:!0,reason:n("menu.reveal.reason")}},f={id:ce.copyAbsolute,label:n("menu.copy.absolute"),...i===void 0?{disabled:!0,reason:n("menu.copy.absolute.reason")}:{}},g={id:ce.copyRelative,label:n("menu.copy.relative")},y=ci(e.inputTarget),w={id:ce.reference,label:n("menu.reference"),...y===void 0?{}:{disabled:!0,reason:n(`menu.reference.reason.${y}`)}},T=e.remoteLinks,F=T!==void 0&&T.length>0?{id:ce.copyRemote,label:n("menu.copy.remote"),submenu:T.map(p=>({id:p.id,label:p.label}))}:{id:ce.copyRemote,label:n("menu.copy.remote"),disabled:!0,reason:n("menu.copy.remote.reason")};return[...u,c,{id:"menu.copy",label:n("menu.copy"),submenu:[f,g]},F,w,{id:ce.addBookmark,label:n("menu.addBookmark"),...r.workspace&&e.bookmarkTarget!==void 0?{}:{disabled:!0,reason:n("menu.addBookmark.reason")}}]}function Ff(e){if(e.revision!==void 0)return"revision";if(e.absolute)return"absolute"}function ld(e,n){let t=e.panels.findIndex(u=>u.key===e.key);if(t<0)return[];let r=e.panels[t],o=Ff(r),i=ci(e.inputTarget),a=o??i;return[{id:gn.reference,label:n("menu.reference"),...a===void 0?{}:{disabled:!0,reason:n(`menu.reference.reason.${a}`)}},{id:gn.close,label:n("menu.tab.close")},{id:gn.closeOthers,label:n("menu.tab.closeOthers"),...e.panels.length>1?{}:{disabled:!0,reason:n("menu.tab.closeOthers.reason")}},...t===e.panels.length-1?[]:[{id:gn.closeRight,label:n("menu.tab.closeRight")}]]}var nn=require("react");var _e=require("react/jsx-runtime");function Mf(e){return new DOMRect(e.x,e.y,0,0)}function cd(e){return e.disabled!==!0||e.reason===void 0?e.label:(0,_e.jsxs)(_e.Fragment,{children:[e.label,(0,_e.jsx)("span",{className:"fx-menu-reason",children:e.reason})]})}function ui({entries:e,anchor:n,onSelect:t,onClose:r,returnFocus:o}){let i=Jn();if(i.Menu!==void 0){let a=i.Menu;return(0,_e.jsx)(a,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(d=>({id:d.id,label:cd(d),...d.disabled===!0?{disabled:!0}:{},...d.submenu===void 0?{}:{submenu:d.submenu.map(u=>({id:u.id,label:cd(u),...u.disabled===!0?{disabled:!0}:{}}))}})),onSelect:t,onClose:r,anchorPoint:{x:n.x,y:n.y},getAnchorRect:()=>Mf(n),...o===void 0?{}:{returnFocus:o},listClassName:"fx-menu-list"})}return(0,_e.jsx)(Lf,{entries:e,anchor:n,onSelect:t,onClose:r})}function Lf({entries:e,anchor:n,onSelect:t,onClose:r}){let o=(0,nn.useRef)(null),[i,a]=(0,nn.useState)(null),[d,u]=(0,nn.useState)({left:n.x,top:n.y});(0,nn.useEffect)(()=>{let c=o.current;if(c===null)return;let f=8,g=c.offsetWidth,y=c.offsetHeight,w=Math.min(Math.max(n.x,f),Math.max(f,window.innerWidth-g-f)),T=Math.min(Math.max(n.y,f),Math.max(f,window.innerHeight-y-f));u({left:w,top:T})},[n.x,n.y]),(0,nn.useEffect)(()=>{let c=g=>{g.target instanceof Node&&o.current?.contains(g.target)!==!0&&r()},f=g=>{g.key!=="Escape"||g.isComposing||(g.preventDefault(),g.stopPropagation(),r())};return document.addEventListener("pointerdown",c),document.addEventListener("keydown",f,!0),()=>{document.removeEventListener("pointerdown",c),document.removeEventListener("keydown",f,!0)}},[r]);let s=(0,nn.useCallback)(c=>{if(c.disabled!==!0){if(c.submenu!==void 0){a(f=>f===c.id?null:c.id);return}t(c.id)}},[t]);return(0,_e.jsx)("div",{ref:o,className:"fx-menu",role:"menu","data-testid":"fx-menu",style:d,onContextMenu:c=>c.preventDefault(),children:e.map(c=>(0,_e.jsxs)("div",{className:"fx-menu-item-wrap",children:[(0,_e.jsx)("button",{type:"button",role:"menuitem",className:"fx-menu-item","data-testid":"fx-menu-item","data-action":c.id,disabled:c.disabled===!0&&c.reason===void 0,"aria-disabled":c.disabled===!0?!0:void 0,"aria-haspopup":c.submenu===void 0?void 0:"menu","aria-expanded":c.submenu===void 0?void 0:i===c.id,title:c.disabled===!0?c.reason:void 0,onClick:()=>s(c),children:c.label}),c.submenu===void 0||i!==c.id?null:(0,_e.jsx)("div",{className:"fx-menu fx-menu-sub",role:"menu",children:c.submenu.map(f=>(0,_e.jsx)("button",{type:"button",role:"menuitem",className:"fx-menu-item","data-testid":"fx-menu-item","data-action":f.id,disabled:f.disabled===!0&&f.reason===void 0,"aria-disabled":f.disabled===!0?!0:void 0,title:f.disabled===!0?f.reason:void 0,onClick:()=>s(f),children:f.label},f.id))})]},c.id))})}var Re=require("react"),Y=require("react/jsx-runtime"),Nf=120,fi=280,Lr=8;function Nr(e){let n=typeof window>"u"?e:window.innerWidth-fi;return Math.max(Lr,Math.min(e,Math.max(Lr,n)))}function If(e,n){if(e===void 0)return{left:Lr,top:Lr};if(n<=1)return{left:Nr(e.left),top:e.bottom+4};let t=e.right+4,r=typeof window>"u"||t+fi<=window.innerWidth;return{left:Nr(r?t:e.left-fi-4),top:e.top}}function ud(){return(0,Y.jsx)("svg",{width:"10",height:"10",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Y.jsx)("path",{d:"M6 3.5 10.5 8 6 12.5"})})}function fd({node:e,t:n,onOpen:t}){return(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-manage","data-testid":"fx-bookmark-manage","aria-haspopup":"menu","aria-label":n("bookmarks.manage"),title:n("bookmarks.manage"),onClick:r=>{r.stopPropagation(),t(e,r.currentTarget)},children:(0,Y.jsx)("span",{"aria-hidden":"true",children:"\u22EF"})})}function pd({tree:e,t:n,onOpenFile:t,onOpenFolder:r,onCreateGroup:o,onRename:i,onRemove:a,onMove:d,onReorder:u}){let[s,c]=(0,Re.useState)([]),f=(0,Re.useRef)(null),[g,y]=(0,Re.useState)(null),[w,T]=(0,Re.useState)(null),F=(0,Re.useCallback)(()=>{f.current!==null&&(clearTimeout(f.current),f.current=null)},[]),p=(0,Re.useCallback)(()=>{F(),c([])},[F]),B=(0,Re.useCallback)(()=>{F(),f.current=setTimeout(()=>{f.current=null,c([])},Nf)},[F]);(0,Re.useEffect)(()=>()=>{f.current!==null&&clearTimeout(f.current)},[]),(0,Re.useEffect)(()=>{if(s.length===0||typeof document>"u")return;let R=C=>{C.key!=="Escape"||C.isComposing||(C.preventDefault(),C.stopPropagation(),p())};return document.addEventListener("keydown",R,!0),()=>document.removeEventListener("keydown",R,!0)},[p,s.length]);let O=(0,Re.useCallback)((R,C,b)=>{F();let{left:E,top:A}=If(b?.getBoundingClientRect(),C);c(H=>{let q=H.slice(0,C);return q.length===C&&q[C-1]?.groupId===R?H:[...q,{groupId:R,left:E,top:A,depth:C}]})},[F]),L=(0,Re.useCallback)(R=>{p(),R.kind==="file"?t(R.path):R.kind==="folder"&&r(R.path)},[p,t,r]),S=R=>{let C,b=E=>{for(let A of E)A.kind==="group"&&(A.id===R&&(C=A),b(A.children))};return b(e.roots),C},v=R=>{let C=(b,E)=>{if(b.some(A=>A.id===R))return{parentId:E,siblings:b};for(let A of b){if(A.kind!=="group")continue;let H=C(A.children,A.id);if(H!==void 0)return H}};return C(e.roots,null)??{parentId:null,siblings:[]}},j=(R,C)=>{let b=C?.getBoundingClientRect(),{parentId:E,siblings:A}=v(R.id);y({node:R,parentId:E,siblings:A,left:Nr(b?.left??0),top:(b?.bottom??0)+4})},N=(R,C)=>{let{parentId:b,siblings:E}=v(R.id);y({node:R,parentId:b,siblings:E,left:Nr(C.clientX),top:C.clientY})},G=(R,C)=>{let{parentId:b,siblings:E}=v(R.id),A=E.map(ne=>ne.id),H=A.indexOf(R.id),q=H+C;if(H<0||q<0||q>=A.length)return;let de=[...A],[Pe]=de.splice(H,1);Pe!==void 0&&(de.splice(q,0,Pe),y(null),u?.(b,de))},re=R=>{let C=w;if(T(null),C===null||C===R)return;let b=e.roots.map(de=>de.id),E=b.indexOf(C),A=b.indexOf(R);if(E<0||A<0)return;let H=[...b],[q]=H.splice(E,1);q!==void 0&&(H.splice(A,0,q),u?.(null,H))};return(0,Re.useEffect)(()=>{if(g===null||typeof document>"u")return;let R=b=>{b.target instanceof Node&&(b.target instanceof Element&&b.target.closest("[data-testid='fx-bookmark-manage-menu'], [data-testid='fx-bookmark-manage']")!==null||y(null))},C=b=>{b.key!=="Escape"||b.isComposing||(b.preventDefault(),b.stopPropagation(),y(null))};return document.addEventListener("pointerdown",R),document.addEventListener("keydown",C,!0),()=>{document.removeEventListener("pointerdown",R),document.removeEventListener("keydown",C,!0)}},[g]),(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("nav",{className:"fx-bookmarks","data-testid":"fx-bookmarks","aria-label":n("bookmarks.label"),children:e.roots.length===0?(0,Y.jsx)("span",{className:"fx-bookmark-empty","data-testid":"fx-bookmark-empty",children:n("bookmarks.empty")}):e.roots.map(R=>(0,Y.jsxs)("span",{className:"fx-bookmark-slot","data-dragging":w===R.id?"true":void 0,draggable:!0,onDragStart:()=>T(R.id),onDragEnd:()=>T(null),onDragOver:C=>C.preventDefault(),onDrop:C=>{C.preventDefault(),re(R.id)},children:[R.kind==="group"?(0,Y.jsxs)("button",{type:"button",className:"fx-bookmark fx-bookmark-group","data-testid":"fx-bookmark","data-kind":"group","aria-haspopup":"menu","aria-expanded":s.some(C=>C.groupId===R.id),title:n("bookmarks.group"),onPointerEnter:C=>O(R.id,1,C.currentTarget),onFocus:C=>O(R.id,1,C.currentTarget),onPointerLeave:B,onContextMenu:C=>{C.preventDefault(),C.stopPropagation(),N(R,C)},children:[(0,Y.jsx)("span",{className:"fx-bookmark-name",children:R.name}),(0,Y.jsx)("span",{className:"fx-bookmark-chevron","aria-hidden":"true",children:(0,Y.jsx)(ud,{})})]}):(0,Y.jsx)("button",{type:"button",className:"fx-bookmark","data-testid":"fx-bookmark","data-kind":R.kind,title:R.path,onClick:()=>L(R),onContextMenu:C=>{C.preventDefault(),C.stopPropagation(),N(R,C)},children:(0,Y.jsx)("span",{className:"fx-bookmark-name",children:R.name})}),(0,Y.jsx)(fd,{node:R,t:n,onOpen:j})]},R.id))}),g===null?null:(0,Y.jsxs)("div",{className:"fx-bookmark-manage-menu","data-testid":"fx-bookmark-manage-menu",role:"menu","aria-label":n("bookmarks.manage"),style:{left:g.left,top:g.top},children:[(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-rename",onClick:()=>{y(null),i?.(g.node)},children:n("bookmarks.rename")}),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-remove",onClick:()=>{y(null),a?.(g.node)},children:n("bookmarks.remove")}),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-up",disabled:g.siblings[0]?.id===g.node.id,onClick:()=>G(g.node,-1),children:n("bookmarks.moveUp")}),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-down",disabled:g.siblings[g.siblings.length-1]?.id===g.node.id,onClick:()=>G(g.node,1),children:n("bookmarks.moveDown")}),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item",role:"menuitem","data-testid":"fx-bookmark-manage-move",onClick:()=>{y(null),d?.(g.node)},children:n("bookmarks.moveToGroup")})]}),s.map(R=>{let C=S(R.groupId);return C===void 0?null:(0,Y.jsxs)("div",{className:R.depth===1?"fx-bookmark-flyout":"fx-bookmark-flyout fx-bookmark-flyout-sub","data-testid":"fx-bookmark-flyout","data-depth":R.depth,role:"menu","aria-label":C.name,style:{left:R.left,top:R.top},onPointerEnter:F,onPointerLeave:B,children:[C.children.length===0?null:C.children.map(b=>(0,Y.jsxs)("span",{className:"fx-bookmark-item-wrap",children:[b.kind==="group"?(0,Y.jsxs)("button",{type:"button",className:"fx-bookmark-item","data-testid":"fx-bookmark-item","data-kind":"group",role:"menuitem","aria-haspopup":"menu","aria-expanded":s.some(E=>E.groupId===b.id),onPointerEnter:E=>O(b.id,R.depth+1,E.currentTarget),onFocus:E=>O(b.id,R.depth+1,E.currentTarget),onContextMenu:E=>{E.preventDefault(),E.stopPropagation(),N(b,E)},children:[(0,Y.jsx)("span",{className:"fx-bookmark-name",children:b.name}),(0,Y.jsx)("span",{className:"fx-bookmark-chevron","aria-hidden":"true",children:(0,Y.jsx)(ud,{})})]}):(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item","data-testid":"fx-bookmark-item","data-kind":b.kind,role:"menuitem",title:b.path,onClick:()=>L(b),onContextMenu:E=>{E.preventDefault(),E.stopPropagation(),N(b,E)},children:(0,Y.jsx)("span",{className:"fx-bookmark-name",children:b.name})}),(0,Y.jsx)(fd,{node:b,t:n,onOpen:j})]},b.id)),(0,Y.jsx)("button",{type:"button",className:"fx-bookmark-item fx-bookmark-new","data-testid":"fx-bookmark-item","data-kind":"new-group",role:"menuitem",disabled:o===void 0,"aria-disabled":o===void 0?!0:void 0,title:o===void 0?n("bookmarks.newGroup.reason"):void 0,onClick:()=>{o!==void 0&&(p(),o(C.id))},children:n("bookmarks.newGroup")})]},C.id)})]})}var Ye=require("react");var Af="dsh_fs_explorer",Bf="bookmarks";function Ke(e){throw new Error(`bookmarks: ${e}`)}function md(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Ir(e,n,t){typeof e!="string"&&Ke(`${n} must be a string`);let r=e.trim();return r===""&&Ke(`${n} must not be empty`),r.length>t&&Ke(`${n} must be at most ${String(t)} characters`),r}function gd(e,n,t,r){t>32&&Ke(`${n} is nested deeper than ${String(32)} levels`),md(e)||Ke(`${n} must be an object`);let o=Ir(e.id,`${n}.id`,200);r.has(o)&&Ke(`duplicate id "${o}" at ${n}`),r.add(o);let i=Ir(e.name,`${n}.name`,200),a=e.createdAt;(typeof a!="number"||!Number.isFinite(a))&&Ke(`${n}.createdAt must be a finite number`);let d=e.kind;if(d==="group"){let u=e.children;return Array.isArray(u)||Ke(`${n}.children must be an array`),{id:o,kind:"group",name:i,createdAt:a,children:u.map((s,c)=>gd(s,`${n}.children[${String(c)}]`,t+1,r))}}if(d==="file"||d==="folder"){let u=Ir(e.path,`${n}.path`,4096);return{id:o,kind:d,name:i,createdAt:a,path:u}}return Ke(`${n}.kind must be "group", "file" or "folder"`)}function Qn(e){md(e)||Ke("a bookmark tree must be an object"),e.version!==1&&Ke(`version must be 1, received ${JSON.stringify(e.version)}`);let n=Ir(e.updatedAt,"updatedAt",4096),t=e.roots;Array.isArray(t)||Ke("roots must be an array");let r=new Set;return{version:1,roots:t.map((o,i)=>gd(o,`roots[${String(i)}]`,1,r)),updatedAt:n}}var Wg={name:Af,version:1,invalidRecords:"backup-and-skip",tables:{[Bf]:{valueSchema:{parse:Qn}}}};function he(e){throw new Error(`bookmarks: ${e}`)}function An(e){return{version:1,roots:[],updatedAt:e}}function Rt(e,n){let t=n.name.trim();if(t===""&&he("a node needs a non-empty name"),e==="group")return{id:n.id,kind:"group",name:t,createdAt:n.createdAt,children:[]};let r=typeof n.path=="string"?n.path.trim():"";return r===""&&he(`a ${e} bookmark needs a non-empty path`),{id:n.id,kind:e,name:t,createdAt:n.createdAt,path:r}}function Df(e,n){let t=0,r=(o,i)=>{for(let a of o){if(a.id===n)return t=i,!0;if(a.kind==="group"&&r(a.children,i+1))return!0}return!1};return r(e.roots,1),t}function hd(e,n){return e.kind!=="group"?n:e.children.reduce((t,r)=>Math.max(t,hd(r,n+1)),n)}function xd(e,n){let t=Df(e,n.id);t!==0&&hd(n,t)>32&&he(`a bookmark cannot be nested deeper than ${String(32)} levels`)}function pi(e,n,t=null){for(let r of e)n(r,t),r.kind==="group"&&pi(r.children,n,r.id)}function yn(e,n){let t;return pi(e.roots,r=>{r.id===n&&(t=r)}),t}function bd(e,n){let t;return pi(e.roots,(r,o)=>{r.id===n&&(t=o)}),t}function kd(e,n){return e.id===n?!0:e.children.some(t=>t.kind==="group"&&kd(t,n))}function mi(e,n){if(n===null)return e.roots;let t=yn(e,n);return t===void 0&&he(`no group with id "${n}"`),t.kind!=="group"&&he(`"${n}" is not a group`),t.children}function vd(e,n){return e===void 0||!Number.isFinite(e)?n:Math.min(Math.max(0,Math.trunc(e)),n)}function et(e,n,t){return n===null?t(e):e.map(r=>r.kind!=="group"?r:r.id===n?{...r,children:t(r.children)}:{...r,children:et(r.children,n,t)})}function Pt(e,n,t){return{version:1,roots:n,updatedAt:t}}var Tt=()=>new Date().toISOString();function Ct(e,n,t,r,o=Tt){let i=mi(e,n);yn(e,t.id)!==void 0&&he(`a node with id "${t.id}" already exists`);let a=vd(r,i.length),d=et(e.roots,n,s=>[...s.slice(0,a),t,...s.slice(a)]),u=Pt(e,d,o());return xd(u,t),u}function wd(e,n,t=Tt){let r=yn(e,n);r===void 0&&he(`no node with id "${n}"`);let o=bd(e,n);o===void 0&&he(`no node with id "${n}"`);let i=et(e.roots,o,a=>a.filter(d=>d.id!==n));return{tree:Pt(e,i,t()),removed:r}}function Sd(e,n,t,r=Tt){let o=t.trim();o===""&&he("a node needs a non-empty name"),yn(e,n)===void 0&&he(`no node with id "${n}"`);let i=a=>a.map(d=>{let u=d.id===n?{...d,name:o}:d;return u.kind==="group"?{...u,children:i(u.children)}:u});return Pt(e,i(e.roots),r())}function Rd(e,n,t,r,o=Tt){let i=yn(e,n);i===void 0&&he(`no node with id "${n}"`);let a=bd(e,n);if(a===void 0&&he(`no node with id "${n}"`),t!==null){let g=yn(e,t);g===void 0&&he(`no group with id "${t}"`),g.kind!=="group"&&he(`"${t}" is not a group`),i.kind==="group"&&kd(i,t)&&he(`cannot move "${n}" into itself or its own descendant`)}let d=et(e.roots,a,g=>g.filter(y=>y.id!==n)),u=mi({version:1,roots:d,updatedAt:e.updatedAt},t),s=vd(r,u.length),c=et(d,t,g=>[...g.slice(0,s),i,...g.slice(s)]),f=Pt(e,c,o());return xd(f,i),f}function Pd(e,n,t,r=Tt){let o=mi(e,n),i=new Set(o.map(s=>s.id)),a=new Set(t);(t.length!==o.length||a.size!==t.length)&&he(`the new order must name each of the ${String(o.length)} children exactly once`);for(let s of t)i.has(s)||he(`"${s}" is not a child of ${n??"the root"}`);let d=new Map(o.map(s=>[s.id,s])),u=et(e.roots,n,()=>t.map(s=>{let c=d.get(s);return c===void 0&&he(`"${s}" is not a child of ${n??"the root"}`),c}));return Pt(e,u,r())}var tn=require("react");var Ge=require("react/jsx-runtime"),Of=200;function jf(e,n){let t=e.trim();return t===""?{ok:!1,reason:"empty"}:t==="."||t===".."?{ok:!1,reason:"dot"}:t.includes("/")||t.includes("\\")||t.includes("\0")?{ok:!1,reason:"separator"}:t.length>Of?{ok:!1,reason:"too-long"}:{ok:!0,name:t}}function _f(e){return e==="directory"?"\u65B0\u5EFA\u6587\u4EF6\u5939":"untitled.md"}function Et({kind:e,parent:n,t,onSubmit:r,onCancel:o,error:i,busy:a=!1,initialName:d,titleKey:u,submitKey:s}){let[c,f]=(0,tn.useState)(()=>d??_f(e)),[g,y]=(0,tn.useState)(void 0),w=(0,tn.useRef)(null),T=Jn();(0,tn.useEffect)(()=>{d!==void 0&&(f(d),y(void 0))},[d]),(0,tn.useEffect)(()=>{let S=w.current;S!==null&&(S.focus(),S.select())},[]);let F=(0,tn.useCallback)(()=>{if(a)return;let S=jf(c,e);if(!S.ok){y(t(`prompt.error.${S.reason}`));return}y(void 0),r(S.name)},[a,e,r,t,c]),p=S=>{if(!S.nativeEvent.isComposing){if(S.key==="Escape"){S.preventDefault(),S.stopPropagation(),o();return}S.key==="Enter"&&(S.preventDefault(),F())}},B=g??i,O=T.Input,L=u??(e==="directory"?"prompt.title.folder":"prompt.title.file");return(0,Ge.jsxs)("div",{className:"fx-name-prompt",role:"dialog","aria-modal":"false","aria-label":t(L),"data-testid":"fx-name-prompt","data-kind":e,onKeyDown:p,children:[(0,Ge.jsxs)("div",{className:"fx-name-prompt-head",children:[(0,Ge.jsx)("strong",{children:t(L)}),(0,Ge.jsx)("span",{className:"fx-name-prompt-parent",children:n===""?t("prompt.root"):n})]}),O===void 0?(0,Ge.jsx)("input",{ref:w,className:"fx-name-input",type:"text",value:c,disabled:a,spellCheck:!1,autoComplete:"off","aria-label":t("prompt.input"),"aria-invalid":B===void 0?void 0:!0,"data-testid":"fx-name-input",onChange:S=>{f(S.target.value),y(void 0)}}):(0,Ge.jsx)(O,{ref:w,className:"fx-name-input",value:c,disabled:a,"aria-label":t("prompt.input"),"aria-invalid":B===void 0?void 0:!0,"data-testid":"fx-name-input",onChange:S=>{f(S.target.value),y(void 0)}}),B===void 0?null:(0,Ge.jsx)("div",{className:"fx-name-prompt-error",role:"alert","data-testid":"fx-name-error",children:B}),(0,Ge.jsxs)("div",{className:"fx-name-prompt-actions",children:[(0,Ge.jsx)("button",{type:"button",className:"fx-btn fx-btn-text",disabled:a,onClick:o,children:t("prompt.cancel")}),(0,Ge.jsx)("button",{type:"button",className:"fx-btn fx-btn-primary",disabled:a,onClick:F,children:t(s??"prompt.submit")})]})]})}var fe=require("react/jsx-runtime");function Td(){let e=globalThis.crypto?.randomUUID;return typeof e=="function"?e.call(globalThis.crypto):`bm-${String(Date.now())}-${Math.random().toString(36).slice(2)}`}function Wf(e,n){if(n===null)return[];let t=[],r=(o,i)=>{for(let a of o){if(a.kind!=="group")continue;let d=[...i,a];if(a.id===n)return t.push(...d),!0;if(r(a.children,d))return!0}return!1};return r(e.roots,[]),t}function Cd({tree:e,target:n,t,mode:r,node:o,onCommit:i,onClose:a}){let[d,u]=(0,Ye.useState)(null),[s,c]=(0,Ye.useState)(e),[f,g]=(0,Ye.useState)(!1),[y,w]=(0,Ye.useState)(void 0),T=(0,Ye.useRef)(null);(0,Ye.useEffect)(()=>{let v=N=>{N.target instanceof Node&&T.current?.contains(N.target)!==!0&&a()},j=N=>{N.key!=="Escape"||N.isComposing||f||(N.preventDefault(),N.stopPropagation(),a())};return document.addEventListener("pointerdown",v),document.addEventListener("keydown",j,!0),()=>{document.removeEventListener("pointerdown",v),document.removeEventListener("keydown",j,!0)}},[f,a]);let F=()=>(d===null?s.roots:yn(s,d)?.kind==="group"?yn(s,d).children:[]).filter(j=>j.kind==="group"),p=(0,Ye.useCallback)(()=>{try{if(r==="move"){if(o===void 0)return;i(Rd(s,o.id,d));return}if(n===void 0)return;let v=Rt(n.kind==="directory"?"folder":"file",{id:Td(),name:n.name,path:n.path,createdAt:Date.now()});i(Ct(s,d,v))}catch(v){w(v instanceof Error?v.message:String(v))}},[d,s,r,o,i,n]),B=v=>{try{let j=Rt("group",{id:Td(),name:v,createdAt:Date.now()}),N=Ct(s,d,j);c(N),g(!1),w(void 0),u(j.id)}catch(j){w(j instanceof Error?j.message:String(j))}},O=Wf(s,d),L=t(r==="move"?"bookmarks.picker.move":"bookmarks.picker.add"),S=t(r==="move"?"bookmarks.picker.moveHere":"bookmarks.picker.addHere");return(0,fe.jsxs)("div",{ref:T,className:"fx-bookmark-picker",role:"dialog","aria-modal":"false","aria-label":L,"data-testid":"fx-bookmark-picker","data-mode":r,children:[(0,fe.jsxs)("div",{className:"fx-bookmark-picker-head",children:[(0,fe.jsx)("strong",{children:L}),r==="add"&&n!==void 0?(0,fe.jsx)("span",{className:"fx-bookmark-picker-target",children:n.name}):null,r==="move"&&o!==void 0?(0,fe.jsx)("span",{className:"fx-bookmark-picker-target",children:o.name}):null]}),(0,fe.jsxs)("nav",{className:"fx-bookmark-crumbs","aria-label":t("bookmarks.picker.root"),children:[(0,fe.jsx)("button",{type:"button",className:"fx-bookmark-crumb","data-testid":"fx-bookmark-crumb",onClick:()=>u(null),children:t("bookmarks.picker.root")}),O.map(v=>(0,fe.jsx)("button",{type:"button",className:"fx-bookmark-crumb","data-testid":"fx-bookmark-crumb",onClick:()=>u(v.id),children:v.name},v.id))]}),(0,fe.jsx)("div",{className:"fx-bookmark-picker-list",role:"group",children:F().length===0?(0,fe.jsx)("span",{className:"fx-bookmark-empty",children:t("bookmarks.picker.empty")}):F().map(v=>(0,fe.jsx)("button",{type:"button",className:"fx-bookmark-item","data-testid":"fx-bookmark-picker-group",onClick:()=>u(v.id),children:(0,fe.jsx)("span",{className:"fx-bookmark-name",children:v.name})},v.id))}),y===void 0?null:(0,fe.jsx)("div",{className:"fx-name-prompt-error",role:"alert","data-testid":"fx-bookmark-picker-error",children:y}),f?(0,fe.jsx)(Et,{kind:"directory",parent:d??"",t,initialName:t("bookmarks.newGroup"),titleKey:"bookmarks.newGroup",onSubmit:B,onCancel:()=>g(!1)}):(0,fe.jsxs)("div",{className:"fx-bookmark-picker-actions",children:[(0,fe.jsx)("button",{type:"button",className:"fx-btn fx-btn-text",onClick:()=>g(!0),children:t("bookmarks.newGroup")}),(0,fe.jsx)("button",{type:"button",className:"fx-btn fx-btn-primary","data-testid":"fx-bookmark-picker-commit",onClick:p,children:S})]})]})}function gi(e){return`dsh-fs-explorer.bookmarks.${e}`}function yi(e){return`${gi(e)}.pending`}function Ar(){try{return globalThis.localStorage??void 0}catch{return}}function Ed(e){let n=Ar();if(n===void 0)return;let t;try{t=n.getItem(gi(e))}catch{return}if(t!==null)try{return Qn(JSON.parse(t))}catch{return}}function $f(e,n){let t=Ar();if(t!==void 0)try{t.setItem(gi(e),JSON.stringify(n)),t.setItem(yi(e),"1")}catch{}}function zf(e){let n=Ar();if(n===void 0)return!1;try{return n.getItem(yi(e))==="1"}catch{return!1}}function Fd(e){let n=Ar();if(n!==void 0)try{n.removeItem(yi(e))}catch{}}function Md(e){return{async load(n){let t=e?.loadBookmarks;if(t!==void 0)try{let r=await t.call(e,n);if(r.ok)return r.tree!==null?(Fd(n),r.tree):zf(n)?Ed(n)??An(new Date().toISOString()):An(new Date().toISOString())}catch{}return Ed(n)??An(new Date().toISOString())},async save(n,t){let r=Qn(t),o=e?.saveBookmarks;if(o!==void 0)try{if((await o.call(e,n,r)).ok){Fd(n);return}}catch{}$f(n,r)}}}var hi="fs-explorer.treePaneWidth";function xi(e){return Math.min(520,Math.max(180,e))}function Nd(e){if(e==null)return null;let n;try{n=e.getItem(hi)}catch{return null}if(n===null)return null;let t=Number(n);return!Number.isFinite(t)||t<180||t>520?null:t}function Br(e,n){let t=Math.round(xi(n));if(e!=null)try{e.setItem(hi,String(t))}catch{}return t}function Id(e){if(e!=null)try{e.removeItem(hi)}catch{}}function Ad(e,n){return Math.round(e)===Math.round(n)}var Ld=16;function Bd(e,n){if(n)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Ld};case"ArrowRight":return{kind:"nudge",delta:Ld};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function Dd(){let e=new Map;return{forSession(n){let t=n??"",r=e.get(t);if(r!==void 0)return r;let o={};return e.set(t,o),o}}}var Ft=require("react"),Rn=require("react/jsx-runtime");function Od({t:e,value:n,origin:t,count:r,busy:o,onChange:i,onStep:a,onActivate:d,onClose:u,focusSignal:s}){let c=(0,Ft.useRef)(null),f=(0,Ft.useRef)(s);(0,Ft.useEffect)(()=>{f.current!==s&&(f.current=s,c.current?.focus())},[s]);let g=w=>{if(!w.nativeEvent.isComposing){if(w.key==="Escape"){w.preventDefault(),w.stopPropagation(),u();return}if(w.key==="ArrowDown"||w.key==="ArrowUp"){w.preventDefault(),a(w.key==="ArrowDown"?1:-1);return}w.key==="Enter"&&(w.preventDefault(),d())}},y=t===null?null:e(t==="index"?"search.scope.index":"search.scope.loaded");return(0,Rn.jsxs)("div",{className:"fx-search","data-testid":"fs-tree-search",onKeyDown:g,children:[(0,Rn.jsx)("input",{ref:c,type:"search",className:"fx-search-input","data-testid":"fs-tree-search-input",value:n,spellCheck:!1,autoComplete:"off",placeholder:e("search.placeholder"),"aria-label":e("search.placeholder"),onChange:w=>i(w.currentTarget.value)}),y===null?null:(0,Rn.jsxs)("span",{className:"fx-search-scope","data-testid":"fs-tree-search-scope","data-origin":t,title:e("search.scope"),children:[y,o?(0,Rn.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}):null]}),t===null?null:(0,Rn.jsx)("span",{className:"fx-search-count","data-testid":"fs-tree-search-count","data-state":r===0?"empty":"ready",children:r===0?e("search.none"):e("search.count").replace("{count}",String(r))}),n===""?null:(0,Rn.jsx)("button",{type:"button",className:"fx-pbtn","data-testid":"fs-tree-search-close",title:e("search.close"),"aria-label":e("search.close"),onClick:u,children:"\xD7"})]})}function Je(e){return e!==null&&typeof e=="object"}function Dr(e){try{return e()}catch{return}}function Hf(e){let n=Dr(()=>typeof e.get=="function"?e.get("connection"):void 0),t=Je(n)?n.rpc:void 0;if(!(!Je(t)||typeof t.call!="function"))return(r,o,i)=>t.call.call(t,"/api",`${Hi}/${r}`,o,i)}function Kf(e){let n=t=>(r,o)=>e(t,{args:{request:r}},o);return{capabilities:n("capabilities"),info:n("info"),reveal:n("reveal"),create:n("create"),loadBookmarks:n("loadBookmarks"),saveBookmarks:n("saveBookmarks"),ignored:n("ignored")}}function bi(e){return Je(e)&&typeof e.capabilities=="function"&&typeof e.info=="function"&&typeof e.reveal=="function"}function Gf(e){return()=>{let n=Hf(e);if(n!==void 0)return Kf(n);let t=Dr(()=>e.fsExplorerWorkspace);if(bi(t))return t;let r=Dr(()=>Je(e.remote)?e.remote.fsExplorerWorkspace:void 0);if(bi(r))return r;let o=Dr(()=>typeof e.get=="function"?e.get("remote.fsExplorerWorkspace"):void 0);if(bi(o))return o}}function Bn(e){let n=Je(e)?e:void 0;if(n===void 0)return;if(n.ok===!1){let r=Je(n.error)?n.error:void 0;return{ok:!1,...r===void 0?{}:{error:r}}}let t=n.ok===!0&&"value"in n?n.value:e;return Je(t)?t:void 0}var Vf=["no-workspace","outside-workspace","not-found","not-directory","exists","invalid-name","unsupported","permission","no-storage","io-error"];function Dn(e){let n=Je(e)?e:{},t=typeof n.code=="string"?n.code:"";return{code:Vf.find(r=>r===t)??"io-error",message:typeof n.message=="string"?n.message:""}}function qf(e){let n=Bn(e);if(n===void 0)return{ok:!1,error:{code:"io-error",message:""}};if(n.ok===!1)return{ok:!1,error:Dn(n.error)};let t=Je(n.capabilities)?n.capabilities:void 0;if(t===void 0)return{ok:!1,error:{code:"io-error",message:""}};let r=t.fileManager;return{ok:!0,capabilities:{fileManager:r==="finder"||r==="explorer"||r==="directory"?r:null,canReveal:t.canReveal===!0}}}function Uf(e){let n=Bn(e);if(n===void 0)return{ok:!1,error:{code:"io-error",message:""}};if(n.ok===!1)return{ok:!1,error:Dn(n.error)};let t=Je(n.info)?n.info:void 0;return t===void 0||typeof t.absolutePath!="string"||t.absolutePath===""?{ok:!1,error:{code:"io-error",message:""}}:{ok:!0,info:{absolutePath:t.absolutePath,type:t.type==="file"||t.type==="directory"?t.type:"other",exists:t.exists===!0}}}function Xf(e){let n=Bn(e);return n===void 0?{ok:!1,error:{code:"io-error",message:""}}:n.ok===!1?{ok:!1,error:Dn(n.error)}:{ok:!0}}function Yf(e){let n=Bn(e);return n===void 0?{ok:!1,error:{code:"io-error",message:""}}:n.ok===!1?{ok:!1,error:Dn(n.error)}:typeof n.path=="string"&&n.path!==""?{ok:!0,path:n.path}:{ok:!1,error:{code:"io-error",message:""}}}function Jf(e){let n=Bn(e);if(n===void 0)return{ok:!1,error:{code:"io-error",message:""}};if(n.ok===!1)return{ok:!1,error:Dn(n.error)};if(n.tree===null||n.tree===void 0)return{ok:!0,tree:null};try{return{ok:!0,tree:Qn(n.tree)}}catch(t){return{ok:!1,error:{code:"io-error",message:t instanceof Error?t.message:""}}}}function Zf(e){let n=Bn(e);return n===void 0?{ok:!1,error:{code:"io-error",message:""}}:n.ok===!1?{ok:!1,error:Dn(n.error)}:{ok:!0}}function Qf(e){let n=Bn(e);if(n===void 0)return{ok:!1,error:{code:"io-error",message:""}};if(n.ok===!1)return{ok:!1,error:Dn(n.error)};let t=Je(n.ignored)?n.ignored:void 0;return t===void 0?{ok:!1,error:{code:"io-error",message:""}}:{ok:!0,entries:(Array.isArray(t.entries)?t.entries:[]).filter(i=>typeof i=="string"&&i!==""),truncated:t.truncated===!0}}var Mt={code:"unsupported",message:"the workspace service is unavailable"};function jd(e){let n=Gf(e),t=async(r,o)=>{let i=n();if(i===void 0)return o({ok:!1,error:Mt});try{return o(await r(i))}catch(a){return o({ok:!1,error:{code:"io-error",message:a instanceof Error?a.message:String(a)}})}};return{capabilities:(r,o)=>t(i=>i.capabilities({sessionId:r},o),qf),info:(r,o,i)=>t(a=>a.info({sessionId:r,path:o},i),Uf),reveal:(r,o,i)=>t(a=>a.reveal({sessionId:r,path:o},i),Xf),create:(r,o,i,a,d)=>t(u=>{let s=u.create;return typeof s!="function"?{ok:!1,error:Mt}:s.call(u,{sessionId:r,parent:o,name:i,kind:a},d)},Yf),loadBookmarks:(r,o)=>t(i=>{let a=i.loadBookmarks;return typeof a!="function"?{ok:!1,error:Mt}:a.call(i,{sessionId:r},o)},Jf),saveBookmarks:(r,o,i)=>t(a=>{let d=a.saveBookmarks;return typeof d!="function"?{ok:!1,error:Mt}:d.call(a,{sessionId:r,tree:o},i)},Zf),ignored:(r,o)=>t(i=>{let a=i.ignored;return typeof a!="function"?{ok:!1,error:Mt}:a.call(i,{sessionId:r},o)},Qf)}}var ep={github:"GitHub",gitlab:"GitLab",gitee:"Gitee",bitbucket:"Bitbucket",codeberg:"Codeberg",generic:"Git"};function np(e){let n=e.toLowerCase();return n==="github.com"?"github":n==="gitee.com"?"gitee":n==="bitbucket.org"?"bitbucket":n==="codeberg.org"?"codeberg":n.includes("gitlab")?"gitlab":"generic"}var tp={github:{file:"blob",directory:"tree"},gitlab:{file:"-/blob",directory:"-/tree"},gitee:{file:"blob",directory:"tree"},bitbucket:{file:"src",directory:"src"},codeberg:{file:"src/branch",directory:"src/branch"},generic:{file:"blob",directory:"tree"}};function rp(e){let n=e.trim();if(n==="")return;let t=/^(?:[^@/\s]+)@([^:/\s]+):(.+)$/u.exec(n);if(t!==null&&!n.includes("://")){let u=t[1]??"",s=_d(t[2]??"");return s===""?void 0:{base:`https://${u}/${s}`,host:u}}if(/^([a-z][a-z0-9+.-]*):\/\//iu.exec(n)===null)return;let o;try{o=new URL(n)}catch{return}let i=o.protocol.toLowerCase();if(i!=="http:"&&i!=="https:"&&i!=="ssh:"&&i!=="git:"||o.hostname==="")return;let a=_d(o.pathname);return a===""?void 0:{base:`${i==="http:"?"http":"https"}://${o.hostname}/${a}`,host:o.hostname}}function _d(e){return e.replace(/^\/+/u,"").replace(/\/+$/u,"").replace(/\.git$/u,"").replace(/\/+$/u,"")}function op(e){return e.split("/").filter(n=>n!=="").map(n=>encodeURIComponent(n)).join("/")}function ip(e){let n=e?.branch;if(typeof n=="string"&&n!=="")return ap(n);let t=e?.hash;return typeof t=="string"&&t!==""?t:"HEAD"}function ap(e){return e.split("/").map(n=>encodeURIComponent(n)).join("/")}function sp(e,n){let t=e.replace(/\/+$/u,"");if(t!==""){if(n===t)return"";if(n.startsWith(`${t}/`))return n.slice(t.length+1)}}function Wd(e){let{remotes:n,root:t,absolutePath:r,kind:o,head:i}=e;if(n===void 0||n.length===0)return[];if(t===void 0||r===void 0)return[];let a=sp(t,r);if(a===void 0)return[];let d=ip(i),u=op(a),s=[],c=new Set;for(let f of n){if(c.has(f.name))continue;let g=rp(f.url);if(g===void 0)continue;c.add(f.name);let y=np(g.host),w=tp[y][o],T=u===""?"":`/${u}`;s.push({id:`copy.remote.${f.name}`,label:`${f.name} \xB7 ${ep[y]}`,url:`${g.base}/${w}/${d}${T}`})}return s}var M=require("react/jsx-runtime");function dp({open:e}){return(0,M.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,M.jsx)("path",{d:"M1.5 8S4 3.8 8 3.8 14.5 8 14.5 8 12 12.2 8 12.2 1.5 8 1.5 8Z"}),(0,M.jsx)("circle",{cx:"8",cy:"8",r:"1.9"}),e?null:(0,M.jsx)("path",{d:"M2.6 13.4 13.4 2.6"})]})}function lp(){let e=globalThis.crypto?.randomUUID;return typeof e=="function"?e.call(globalThis.crypto):`bm-${String(Date.now())}-${Math.random().toString(36).slice(2)}`}var cp=()=>({status:"loading",nodes:[],truncated:!1,total:0});function vi(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Hd="dsh-fs-explorer.show-ignored";function up(e){if(e==null)return!0;try{return e.getItem(Hd)!=="0"}catch{return!0}}function fp(e,n){if(n!=null)try{n.setItem(Hd,e?"1":"0")}catch{}}var pp=()=>typeof window>"u"||window.matchMedia("(max-width: 760px)").matches,zd=new Map;function mp(e){if(e===null||typeof e!="object")return;let n=e;if(n.ok===!1)return;let t=n.ok===!0?n.value:e;if(t===null||typeof t!="object")return;let r=t.text;return typeof r=="string"?r:void 0}function Or({title:e,description:n,actionLabel:t,onAction:r,testId:o}){return(0,M.jsxs)("div",{className:"fx-empty",role:"note","data-testid":o??"fs-state",children:[(0,M.jsx)("strong",{children:e}),n===void 0?null:(0,M.jsx)("span",{children:n}),t===void 0||r===void 0?null:(0,M.jsx)("button",{type:"button",className:"fx-btn",onClick:r,children:t})]})}function gp(e){return e.isComposing===!0||e.code!=="KeyS"?!1:(e.metaKey===!0||e.ctrlKey===!0)&&e.altKey!==!0&&e.shiftKey!==!0}function yp({notice:e,onDone:n}){let t=Jn(),r=t.Toast;return r!==void 0?(0,M.jsx)(r,{text:e.text,...e.tone==="ok"?{tone:"success"}:{},...e.tone==="error"&&t.IconWarningOutlineRegular!==void 0?{icon:(0,M.jsx)(t.IconWarningOutlineRegular,{})}:{},onDone:n},e.seq):(0,M.jsx)(hp,{notice:e,onDone:n})}function hp({notice:e,onDone:n}){return(0,h.useEffect)(()=>{let t=setTimeout(n,4e3);return()=>clearTimeout(t)},[e.seq,n]),(0,M.jsx)("div",{className:"fx-notice",role:"status","data-tone":e.tone,"data-testid":"fx-notice",children:e.text})}function Kd({workbench:e,version:n,t,files:r,status:o,git:i=()=>{},renderers:a,documents:d,locate:u,workspace:s,fileReferences:c,reference:f,referenceSourceAvailable:g}){let y=_a(),w=Dd();function T(F){let p=F.sessionId??e.currentSessionId(),B=(0,h.useRef)(p);B.current=p;let O=(0,h.useMemo)(()=>w.forSession(p),[w,p]),L=(0,h.useCallback)(l=>{let m=O.previews??={};return m[l]??={}},[O]),S=(0,h.useMemo)(()=>r(),[r]),v=(0,h.useMemo)(()=>o(),[o]),j=(0,h.useMemo)(()=>i(),[i]),N=(0,h.useMemo)(()=>p===void 0||u===void 0?void 0:u(p),[u,p]),G=(0,h.useMemo)(()=>p===void 0||s===void 0?void 0:s(p),[s,p]),re=(0,h.useMemo)(()=>Md(G),[G]),[R,C]=(0,h.useState)(()=>An(new Date().toISOString())),b=(0,h.useRef)(!1),[E,A]=(0,h.useState)(null),[H,q]=(0,h.useState)(null),de=(0,h.useRef)(!1),Pe=(0,h.useRef)(!1),[ne,Ze]=(0,h.useState)(null),[Te,hn]=(0,h.useState)(null),[k,z]=(0,h.useState)(void 0),[D,ie]=(0,h.useState)(null),be=(0,h.useRef)(0),[Ne,Ce]=(0,h.useState)(null),[ae,oe]=(0,h.useState)(()=>new Map),[pe,Q]=(0,h.useState)(void 0),[ee,Pn]=(0,h.useState)(void 0),[rn,Tn]=(0,h.useState)(void 0),[nt,on]=(0,h.useState)(void 0),[tt,rt]=(0,h.useState)(zd),ke=(0,h.useRef)(ae);ke.current=ae;let[Ie,ue]=(0,h.useState)(()=>new Set(O.expanded)),_=(0,h.useMemo)(()=>y.forSession(p),[y,p]),Ve=(0,h.useSyncExternalStore)(_.subscribe,_.snapshot,_.snapshot),ot=Ve.panels.find(l=>l.key===Ve.active),an=ot?.path,xn=ot?.revision,[qe,zr]=(0,h.useState)(0),Ue=(0,h.useRef)(new Map),jn=(0,h.useRef)(void 0),[it,at]=(0,h.useState)([]),[sn,st]=(0,h.useState)(()=>up(vi())),[Ae,_n]=(0,h.useState)(null),[Lt,Nt]=(0,h.useState)(!1),[Hr,Xe]=(0,h.useState)(null),Wn=(0,h.useRef)(null);Wn.current=Ae?.path??null;let ve=(0,h.useMemo)(()=>vi(),[]),[We,dn]=(0,h.useState)(()=>Nd(ve)),Qe=(0,h.useRef)(null),K=(0,h.useRef)(null),Z=ae.get(""),xe=Z?.status==="ready",Cn=(0,h.useCallback)((l,m,x,P)=>{_.open(l,m,x,P)},[_]),je=(0,h.useCallback)(l=>{let m=new Set(_.snapshot().panels.map(W=>W.key)),x=[];for(let W of l){if(!m.has(W))continue;if((p===void 0?void 0:d?.peek(p,W))?.dirty===!0){x.push(W);continue}p!==void 0&&d?.forget(p,W),_.close(W)}let P=x[0];Xe(null),_n(P===void 0?null:{path:P,rest:x.slice(1)})},[d,p,_]),Ee=(0,h.useCallback)(l=>{_n(null),Xe(null),l.length>0&&je(l)},[je]),Fe=(0,h.useCallback)(l=>{let m=l??_.snapshot().active??void 0;m!==void 0&&je([m])},[je,_]);(0,h.useEffect)(()=>{let l=e.registerPageCloser;if(typeof l=="function")return l(()=>{let m=Ma({viewSessionId:p,currentSessionId:e.currentSessionId(),activePanel:_.snapshot().active,confirming:Wn.current!==null});return m==="close"&&Fe(),m!=="pass"})},[Fe,p,_,e]);let $e=(0,h.useCallback)(()=>{let l=Ae;if(l===null)return;let m=p===void 0?void 0:d?.find(p,l.path);if(m===void 0){p!==void 0&&d?.forget(p,l.path),_.close(l.path),Ee(l.rest);return}Nt(!0),Xe(null),m.save().then(x=>{if(Nt(!1),!x.ok){let P=m.getSnapshot().error;Xe(t("panel.confirm.failed").replace("{message}",ii(x.code,P?.message??"",t)));return}p!==void 0&&d?.forget(p,l.path),_.close(l.path),Ee(l.rest)})},[Ee,d,Ae,p,_,t]),$n=(0,h.useCallback)(()=>{let l=Ae;if(Xe(null),l===null){_n(null);return}p!==void 0&&d?.forget(p,l.path),_.close(l.path),Ee(l.rest)},[Ee,d,Ae,p,_]),Kr=(0,h.useCallback)(()=>{let l=Ae;if(l===null){Xe(null);return}Ee(l.rest)},[Ee,Ae]),me=(0,h.useCallback)(async(l,m,x)=>{Ue.current.get(l)?.abort();let P=new AbortController;Ue.current.set(l,P),oe(W=>new Map(W).set(l,cp()));try{let W=await x.list(m,Kn(l),P.signal);if(P.signal.aborted||B.current!==m)return!1;let V=mn(W);if(!V.ok)return oe(ge=>new Map(ge).set(l,{status:"failed",nodes:[],truncated:!1,total:0,message:V.message})),!1;let Be=Hn(V.listing.entries);return oe(ge=>new Map(ge).set(l,{status:"ready",nodes:Be,truncated:V.listing.truncated===!0,total:V.listing.entries.length})),!0}catch(W){return P.signal.aborted||oe(V=>new Map(V).set(l,{status:"failed",nodes:[],truncated:!1,total:0,message:Rr(W)})),!1}finally{Ue.current.get(l)===P&&Ue.current.delete(l)}},[]),Ri=(0,h.useRef)(p),Pi=(0,h.useRef)(qe);(0,h.useEffect)(()=>{for(let x of Ue.current.values())x.abort();Ue.current.clear(),oe(new Map);let l=Ri.current!==p,m=Pi.current!==qe;return Ri.current=p,Pi.current=qe,l?ue(new Set(O.expanded)):m&&ue(new Set),jn.current=void 0,p!==void 0&&S!==void 0&&me("",p,S),()=>{for(let x of Ue.current.values())x.abort();Ue.current.clear()}},[p,O,S,qe,me]),(0,h.useEffect)(()=>{O.expanded=[...Ie]},[O,Ie]),(0,h.useEffect)(()=>{if(!xe||p===void 0||S===void 0)return;let l=[...Ie].filter(m=>ke.current.get(m)===void 0);for(let m of l)me(m,p,S)},[Ie,xe,p,S,me]),(0,h.useEffect)(()=>{if(p===void 0||v===void 0){Q(void 0),Pn(void 0),Tn(void 0),on(void 0);return}let l=!0,m=new AbortController;return Q(void 0),Pn(void 0),Tn(void 0),on(void 0),Promise.resolve().then(()=>v.snapshot({sessionId:p,maxCommits:1},m.signal)).then(x=>{if(!l)return;let P=Pr(x);if(!P.ok){Q(void 0),Pn(void 0),Tn(void 0),on(void 0);return}Q(Ji(qt(P.status),P.stats)),Pn(P.head),Tn(P.root),on(P.remotes)}).catch(()=>{l&&(Q(void 0),Pn(void 0),Tn(void 0),on(void 0))}),()=>{l=!1,m.abort()}},[p,v,qe]),(0,h.useEffect)(()=>{let l=S?.read;if(p===void 0||S===void 0||typeof l!="function"||!xe){rt(zd);return}let m=p,x=new AbortController,P=async(V,Be)=>{try{let ge=mp(await l.call(S,m,Be,{},x.signal));return ge===void 0?void 0:[V,ge]}catch{return}},W=na.filter(V=>V!==".gitmodules").map(V=>P(V,V));return rn!==void 0&&W.push(P(".gitmodules",`${rn.replace(/\/+$/u,"")}/.gitmodules`)),Promise.all(W).then(V=>{if(x.signal.aborted||B.current!==m)return;let Be=new Map;for(let Fn of V)Fn!==void 0&&Be.set(Fn[0],Fn[1]);let ge=ke.current.get(""),ft=new Set(ge?.status==="ready"?ge.nodes.filter(Fn=>Fn.kind==="directory").map(Fn=>Fn.name):[]);rt(Yt(Be,ft))}),()=>x.abort()},[p,S,xe,rn,qe]);let[Zd,Qd]=(0,h.useState)(void 0),Gr=(0,h.useRef)(void 0),Ti=(0,h.useRef)(0),Vr=(0,h.useRef)(void 0),qr=(0,h.useRef)(!1),[It,Ci]=(0,h.useState)(void 0),dt=(0,h.useCallback)((l,m,x)=>{Ti.current+=1,Qd({nonce:Ti.current,...l===void 0?{}:{path:l},...m===void 0?{}:{delta:m},focus:x})},[]),zn=(0,h.useCallback)((l,m)=>{let x=Da(l);if(ue(P=>{let W=new Set(P);for(let V of x)W.add(V);return W}),!(p===void 0||S===void 0)){for(let P of x)ke.current.get(P)===void 0&&me(P,p,S);m==="directory"&&ke.current.get(l)===void 0&&me(l,p,S)}},[S,me,p]),At=(0,h.useCallback)(l=>{let m=Vn(ke.current).find(x=>x.path===l);if(zn(l,m?.kind),m?.kind==="directory"&&ue(x=>new Set(x).add(l)),qr.current=!0,m===void 0){Vr.current=l;return}dt(l,void 0,!0)},[dt,zn]),lt=(0,h.useCallback)(l=>{l!==""&&(Ci({path:l}),At(l))},[At]),Ur=(0,h.useCallback)((l,m)=>{if(m==="directory"){lt(l);return}_.open(l,1,!1)},[lt,_]),el=(0,h.useCallback)((l,m,x)=>{if(!x){Ur(l,m);return}m==="file"&&_.open(l,1,!0)},[Ur,_]),Ei=(0,h.useCallback)((l,m)=>{if(!m){lt(l);return}if(p===void 0||S===void 0)return;qr.current=!0;let x=p;Promise.resolve(S.list(x,l)).then(P=>{if(B.current!==x)return;let W=mn(P),V=W.ok?W.listing.path:void 0;V===void 0||V===""||lt(V)},()=>{})},[lt,S,p]),Bt=(0,h.useCallback)(l=>{pr(l,{open:Cn,reveal:At,enter:Ei})},[Cn,At,Ei]);(0,h.useEffect)(()=>{let l=F.viewRequest;if(l==null||l.view!==le)return;let m=`${l.view}:${l.focus}`;jn.current!==m&&(jn.current=m,Bt(l.focus),F.completeViewRequest?.())},[F.viewRequest,F.completeViewRequest,Bt]),(0,h.useEffect)(()=>{let l=e.viewFocus;if(l===void 0||p===void 0)return;let m=()=>{let x=l.take(le);x!==void 0&&Bt(x)};return m(),l.subscribe(m)},[e,p,Bt]),(0,h.useEffect)(()=>{if(an===void 0||xn!==void 0||!xe||cn(an))return;let l=xt(an);if(l.length===0||(ue(x=>l.every(P=>x.has(P))?x:new Set([...x,...l])),p===void 0||S===void 0))return;let m=l.filter(x=>ke.current.get(x)?.status!=="ready");m.length!==0&&Promise.all(m.map(x=>me(x,p,S)))},[an,xn,xe,p,S,me]);let Fi=(0,h.useCallback)(()=>{if(typeof document>"u")return!1;let l=document.querySelector("[data-composer-input]");return l===null?!1:(l.focus(),!0)},[]),nl=(0,h.useCallback)(l=>{if(l.button!==0||K.current!==null||pp())return;let m=Qe.current?.previousElementSibling;if(m instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}K.current={pointerId:l.pointerId,startX:l.clientX,baseWidth:m.getBoundingClientRect().width,restWidth:We},document.body.classList.add("fx-pane-resizing")}},[We]),tl=(0,h.useCallback)(l=>{let m=K.current;m===null||m.pointerId!==l.pointerId||dn(xi(m.baseWidth+l.clientX-m.startX))},[]),Xr=(0,h.useCallback)(l=>{let m=K.current;if(m===null||m.pointerId!==l.pointerId)return;K.current=null,document.body.classList.remove("fx-pane-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let x=m.baseWidth+l.clientX-m.startX;if(Ad(x,m.baseWidth)){dn(m.restWidth);return}dn(Br(ve,x))},[ve]),Yr=(0,h.useCallback)(()=>{Id(ve),dn(null)},[ve]),rl=(0,h.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let m=Bd(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(m===null)return;if(l.preventDefault(),l.stopPropagation(),m.kind==="reset"){Yr();return}if(m.kind==="min"||m.kind==="max"){let W=m.kind==="min"?180:520;dn(Br(ve,W));return}let x=Qe.current?.previousElementSibling,P=x instanceof HTMLElement?x.getBoundingClientRect().width:We??180;dn(Br(ve,P+m.delta))},[ve,Yr,We]);(0,h.useEffect)(()=>()=>{K.current!==null&&document.body.classList.remove("fx-pane-resizing")},[]),(0,h.useEffect)(()=>{if(typeof document>"u")return;let l=m=>{if(!(m.isComposing||Fa(m.target))){if(gp(m)){let x=_.snapshot().active,P=x===null||d===void 0||p===void 0?void 0:d.find(p,x);if(P===void 0)return;m.preventDefault(),m.stopPropagation(),P.save();return}for(let x of ar)if(Ea(m,x)){if(x.action==="closePanel"&&_.snapshot().active===null)return;m.preventDefault(),m.stopPropagation(),x.action==="nextPanel"?_.next():x.action==="previousPanel"?_.previous():Fe();return}}};return document.addEventListener("keydown",l,!0),()=>document.removeEventListener("keydown",l,!0)},[d,Fe,p,_]),(0,h.useEffect)(()=>{if(typeof document>"u")return;let l=dr({focusComposer:Fi,hasModal:()=>Wn.current!==null||de.current||Pe.current||sr(document)}),m=x=>l(x);return document.addEventListener("keydown",m,!0),()=>document.removeEventListener("keydown",m,!0)},[Fi]),(0,h.useEffect)(()=>{if(Ae===null||typeof document>"u")return;let l=m=>{m.key!=="Escape"||m.isComposing||(m.preventDefault(),m.stopPropagation(),Kr())};return document.addEventListener("keydown",l,!0),()=>document.removeEventListener("keydown",l,!0)},[Ae,Kr]);let Mi=(0,h.useMemo)(()=>Gt(it),[it]),Dt=(0,h.useMemo)(()=>er(ae,Ie,pe,tt,{ignored:Mi,showIgnored:sn,hiddenLabel:l=>t("state.hiddenDirectory").replace("{count}",String(l))}),[ae,Ie,pe,tt,Mi,sn,t]),[bn,Li]=(0,h.useState)(""),[Ni,Ot]=(0,h.useState)([]),[Ii,jt]=(0,h.useState)(null),[ol,ct]=(0,h.useState)(!1),[il,al]=(0,h.useState)(0),sl=(0,h.useCallback)(()=>al(l=>l+1),[]);(0,h.useEffect)(()=>{let l=Aa(bn);if(l===void 0){Ot([]),jt(null),ct(!1);return}let m=()=>{let W=Ba(Vn(ke.current),l);Ot(To(W.map(V=>({path:V.path,kind:V.kind==="directory"?"directory":"file"})),pe)),jt("loaded"),ct(!1)},x=c?.();if(x===void 0||p===void 0){m();return}let P=new AbortController;return ct(!0),Promise.resolve(x.list(p,l,P.signal)).then(W=>{if(P.signal.aborted)return;let V=Ia(W);Ot(To(V,pe)),jt("index"),ct(!1)},W=>{P.signal.aborted||(console.debug(`[${Me}] the file index failed, searching listed rows instead`,W),m())}),()=>P.abort()},[bn,p,pe,c]);let Jr=Ii!==null,dl=Jr?Ni:Dt;(0,h.useEffect)(()=>{let l=Vr.current;if(l===void 0)return;let m=Vn(ke.current).find(x=>x.path===l);m!==void 0&&(Vr.current=void 0,m.kind==="directory"&&(zn(l,m.kind),ue(x=>new Set(x).add(l))),dt(l,void 0,!0))},[Dt,dt,zn]),(0,h.useEffect)(()=>{if(It===void 0)return;let l=ae.get(It.path);if(l===void 0||l.status==="loading"||(Ci(void 0),l.status!=="ready"))return;let m=la(l.nodes,It.path);m!==void 0&&_.open(m,1,!1)},[It,ae,_]);let[ll,_t]=(0,h.useState)(void 0),Ai=(0,h.useRef)(!1);(0,h.useEffect)(()=>{if(Ai.current||typeof document>"u")return;let l=ca({rows:Dt,panelCount:_.snapshot().panels.length,hasModal:sr(document)});l.kind!=="skip"&&(Ai.current=!0,!qr.current&&(l.open!==void 0&&_.open(l.open),_t({path:l.focus})))},[Dt,_]);let cl=(0,h.useCallback)(()=>_t(void 0),[]),ut=pe===void 0?void 0:Object.keys(pe).length,ul=pe===void 0?"neutral":Object.values(pe).some(l=>l.status==="conflicted")?"conflict":ut===0?"success":"warning",Bi=Yi(ee),fl=(0,h.useCallback)(l=>{if(p===void 0||S===void 0)return;if(Ie.has(l)){ue(x=>{let P=new Set(x);return P.delete(l),P});return}ue(x=>new Set(x).add(l));let m=ae.get(l);(m===void 0||m.status==="failed")&&me(l,p,S)},[Ie,ae,p,S,me]),Di=(0,h.useCallback)(l=>{p===void 0||S===void 0||me(l,p,S)},[p,S,me]);(0,h.useEffect)(()=>{let l=!0;if(b.current=!1,p===void 0){C(An(new Date().toISOString()));return}return re.load(p).then(m=>{l&&!b.current&&C(m)}).catch(()=>{}),()=>{l=!1}},[re,p]);let pl=(0,h.useCallback)(l=>{let m=[...xt(l),l];if(ue(x=>{let P=new Set(x);for(let W of m)P.add(W);return P}),p!==void 0&&S!==void 0){let x=m.filter(P=>ke.current.get(P)?.status!=="ready");x.length>0&&Promise.all(x.map(P=>me(P,p,S)))}_t({path:l})},[p,S,me]),ml=(0,h.useCallback)(l=>{_.open(l)},[_]),se=(0,h.useCallback)((l,m)=>{be.current+=1,ie({text:l,tone:m,seq:be.current})},[]),gl=(0,h.useCallback)(()=>{ie(null)},[]),En=(0,h.useCallback)(l=>{b.current=!0,C(l),p!==void 0&&re.save(p,l).catch(()=>{se(t("bookmarks.saveFailed"),"error")})},[se,re,p,t]),yl=(0,h.useCallback)(l=>{try{En(wd(R,l.id).tree),se(t("bookmarks.removed"),"ok")}catch{}},[se,R,En,t]),hl=(0,h.useCallback)((l,m)=>{try{En(Pd(R,l,m))}catch{}},[R,En]);(0,h.useEffect)(()=>{if(G===void 0){z(void 0);return}let l=!0;return G.capabilities(p??"").then(m=>{l&&z(m.ok?m.capabilities:void 0)}),()=>{l=!1}},[G,p]),(0,h.useEffect)(()=>{let l=G?.ignored;if(p===void 0||G===void 0||typeof l!="function"){at([]);return}let m=new AbortController,x=!0;return Promise.resolve().then(()=>l.call(G,p,m.signal)).then(P=>{x&&at(P.ok?P.entries:[])}).catch(()=>{x&&at([])}),()=>{x=!1,m.abort()}},[p,G,qe]);let xl=(0,h.useCallback)(()=>{st(l=>{let m=!l;return fp(m,vi()),m})},[]),bl=(0,h.useCallback)((l,m,x)=>{let P=l===void 0?"":l.kind==="directory"?l.path:sd(l.path);if(Ze({row:l,anchor:m,absolutePath:void 0,trigger:x,createParent:P}),l===void 0||G===void 0)return;let W=l.path;G.info(p??"",W).then(V=>{Ze(Be=>Be===null||Be.row?.path!==W?Be:{...Be,absolutePath:V.ok?V.info.absolutePath:void 0})})},[p,G]),kl=(0,h.useCallback)(()=>Ze(null),[]),vl=(0,h.useCallback)((l,m,x)=>{hn({key:l,anchor:m,trigger:x})},[]),wl=(0,h.useCallback)(()=>hn(null),[]),Wt=(0,h.useCallback)(()=>{let l=F.inputActions;return p===void 0||l===void 0?void 0:{session:!0,insertReference:typeof f?.(p)?.insertReference=="function",source:g?.()===!0}},[F.inputActions,g,f,p]),$t=(0,h.useCallback)((l,m,x)=>{let P=F.inputActions;if(p===void 0||P===void 0){se(t("notice.referenceFailed"),"error");return}let W=f?.(p),V=rd(l,m,x),Be=od({captureSpan:()=>{let ge=P.captureInsertion?.();return ge===void 0?void 0:{start:ge.start,end:ge.end,draftRev:ge.draftRev}},insertReference:(ge,ft)=>W?.insertReference?.(ge,ft)??!1,insertText:(ge,ft)=>P.insertText?.(ge,ft)??!1,canInsertReference:g?.()===!0},V);if(Be==="failed"){se(t("notice.referenceFailed"),"error"),W?.notify?.("error",t("notice.referenceFailed"));return}W?.focus?.(),Be==="text"&&se(t("notice.referenced").replace("{name}",V.label),"ok")},[se,F.inputActions,f,p,t]),Sl=(0,h.useCallback)(l=>{let m=Te;if(hn(null),m===null)return;if(l===gn.reference){let P=_.snapshot().panels.find(V=>V.key===m.key);if(P===void 0)return;let W=Vn(ke.current).find(V=>V.path===P.path);$t(P.path,Mr(P.path),W?.kind==="directory"?"directory":"file");return}if(l===gn.close){Fe(m.key);return}let x=l===gn.closeOthers?"others":l===gn.closeRight?"right":void 0;x!==void 0&&je(ja(_.snapshot().panels,m.key,x))},[je,$t,Fe,_,Te]);de.current=ne!==null,Pe.current=Te!==null;let zt=(0,h.useMemo)(()=>Wd({remotes:nt,root:rn,absolutePath:ne?.absolutePath,kind:ne?.row?.kind??"file",head:ee}),[ne?.absolutePath,ne?.row?.kind,rn,ee,nt]),Zr=(0,h.useCallback)(l=>t("notice.revealFailed").replace("{reason}",t(`notice.reveal.${l.code}`)),[t]),Rl=(0,h.useCallback)(l=>{let m=ne;if(Ze(null),m===null)return;if(l===ce.createFile||l===ce.createFolder){let P=m.createParent;if(P===void 0)return;Ce({kind:l===ce.createFolder?"directory":"file",parent:P,error:void 0,busy:!1});return}let x=m.row;if(x!==void 0){if(l.startsWith(`${ce.copyRemote}.`)){let P=zt.find(W=>W.id===l);if(P===void 0)return;Nn(P.url).then(W=>{se(W?t("notice.copiedRemote").replace("{remote}",P.label):t("notice.copyFailed"),W?"ok":"error")});return}if(l===ce.copyRelative){Nn(x.path).then(P=>{se(t(P?"notice.copiedRelative":"notice.copyFailed"),P?"ok":"error")});return}if(l===ce.copyAbsolute){let P=m.absolutePath;if(P===void 0)return;Nn(P).then(W=>{se(t(W?"notice.copiedAbsolute":"notice.copyFailed"),W?"ok":"error")});return}if(l===ce.addBookmark){A({mode:"add",target:{name:x.name,path:x.path,kind:x.kind}});return}if(l===ce.reference){$t(x.path,x.name,x.kind);return}if(l===ce.reveal){if(G===void 0){se(Zr({code:"unsupported",message:""}),"error");return}G.reveal(p??"",x.path).then(P=>{if(!P.ok){se(Zr(P.error),"error");return}let W=t(`menu.manager.${k?.fileManager??"directory"}`);se(t("notice.revealed").replace("{manager}",W),"ok")})}}},[se,k,ne,$t,zt,Zr,p,t,G]),Pl=(0,h.useCallback)(l=>{let m=Ne;if(m===null)return;if(G===void 0||G.create===void 0){Ce({...m,error:t("prompt.error.unsupported"),busy:!1});return}let x=p;if(x===void 0){Ce({...m,error:t("prompt.error.no-workspace"),busy:!1});return}Ce({...m,busy:!0,error:void 0}),G.create(x,m.parent,l,m.kind).then(P=>{if(!P.ok){Ce(V=>V===null?V:{...V,busy:!1,error:t(`prompt.error.${P.error.code}`)});return}Ce(null);let W=P.path;if(S!==void 0&&me(m.parent,x,S),m.kind==="file"){_.open(W),se(t("notice.createdFile"),"ok");return}ue(V=>new Set(V).add(W)),S!==void 0&&me(W,x,S),_t({path:W}),se(t("notice.createdFolder"),"ok")})},[se,S,me,Ne,p,_,t,G]),Tl=(0,h.useCallback)(()=>Ce(null),[]),Cl=(0,h.useMemo)(()=>ne===null?[]:dd({row:ne.row,notices:{workspace:G!==void 0},capabilities:k,absolutePath:ne.absolutePath,createParent:ne.createParent,remoteLinks:ne.row===void 0?void 0:zt,bookmarkTarget:ne.row===void 0?void 0:{name:ne.row.name,path:ne.row.path,kind:ne.row.kind},inputTarget:Wt()},t),[k,ne,Wt,zt,t,G]),Oi=(0,h.useMemo)(()=>Te===null?[]:ld({panels:Ve.panels,key:Te.key,inputTarget:Wt()},t),[Ve.panels,Wt,t,Te]),Qr=(0,h.useCallback)(l=>{let m=Vn(ke.current).find(x=>x.path===l);if(zn(l,m?.kind),m?.kind==="directory"){ue(x=>new Set(x).add(l));return}_.open(l)},[zn,_]),El=(0,h.useCallback)(()=>{Gr.current!==void 0&&Qr(Gr.current)},[Qr]),Ht=(0,h.useCallback)(()=>{Li(""),Ot([]),jt(null),ct(!1),document.querySelector('[data-testid="fs-tree-scroll"]')?.focus({preventScroll:!0})},[]);(0,h.useEffect)(()=>{if(bn===""||typeof document>"u")return;let l=m=>{m.key!=="Escape"||m.isComposing||m.defaultPrevented||Wn.current!==null||sr(document)||(m.preventDefault(),m.stopPropagation(),Ht())};return document.addEventListener("keydown",l,!0),()=>document.removeEventListener("keydown",l,!0)},[bn,Ht]);let Fl=()=>ue(new Set),Ml=()=>zr(l=>l+1),Ll=p===void 0?"no-session":S===void 0?"no-service":Z===void 0||Z.status==="loading"?"loading":Z.status==="failed"?"failed":Z.nodes.length===0?"empty":"tree";return(0,M.jsxs)("section",{className:"fx-root","data-workbench-view":"fs-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":Ll,"data-session":p??"","data-testid":"fs-explorer-view",children:[(0,M.jsxs)("header",{className:"fx-head",children:[(0,M.jsx)("span",{className:"fx-head-icon","aria-hidden":"true",children:(0,M.jsx)(Zn,{open:!0})}),(0,M.jsx)("h2",{className:"fx-title",children:t("view.title")}),(0,M.jsx)("span",{className:"fx-scope",children:t("view.scope")}),(0,M.jsx)(pd,{tree:R,t,onOpenFile:ml,onOpenFolder:pl,onCreateGroup:l=>q({mode:"group",parentId:l}),onRename:l=>q({mode:"rename",node:l}),onRemove:yl,onMove:l=>A({mode:"move",node:l}),onReorder:hl}),(0,M.jsxs)("div",{className:"fx-head-meta",children:[Z?.status==="ready"?(0,M.jsxs)("span",{children:[(0,M.jsx)("b",{children:Z.nodes.length})," ",t("head.entries")]}):null,it.length===0?null:(0,M.jsx)("button",{type:"button",className:"fx-btn","data-testid":"fs-toggle-ignored","data-on":sn?"true":"false","aria-pressed":sn,title:t(sn?"head.hideIgnored":"head.showIgnored"),"aria-label":t(sn?"head.hideIgnored":"head.showIgnored"),onClick:xl,children:(0,M.jsx)(dp,{open:sn})}),(0,M.jsx)("button",{type:"button",className:"fx-btn","data-testid":"fs-search-open","data-open":bn===""?"false":"true",title:t("search.open"),"aria-label":t("search.open"),"aria-pressed":bn!=="",onClick:()=>{bn!==""?Ht():sl()},children:(0,M.jsx)(Ts,{})}),(0,M.jsx)("button",{type:"button",className:"fx-btn",title:t("head.collapseAll"),"aria-label":t("head.collapseAll"),disabled:Ie.size===0,onClick:Fl,children:(0,M.jsx)(Cs,{})}),(0,M.jsx)("button",{type:"button",className:"fx-btn",title:t("head.refresh"),"aria-label":t("head.refresh"),disabled:p===void 0||S===void 0||Z?.status==="loading",onClick:Ml,children:(0,M.jsx)(Ps,{})})]})]}),D===null?null:(0,M.jsx)(yp,{notice:D,onDone:gl}),(0,M.jsx)("div",{className:"fx-main",children:p===void 0?(0,M.jsx)(Or,{title:t("state.noSession.title"),description:t("state.noSession.description"),testId:"fs-no-session"}):S===void 0?(0,M.jsx)(Or,{title:t("state.noService.title"),description:t("state.noService.description"),testId:"fs-no-service"}):Z===void 0||Z.status==="loading"?(0,M.jsxs)("div",{className:"fx-loading","data-testid":"fs-loading",children:[(0,M.jsx)("span",{className:"fx-spinner","aria-hidden":"true"}),t("state.loading")]}):Z.status==="failed"?(0,M.jsx)(Or,{title:t("state.failed.title"),description:Z.message??t("state.failed.description"),actionLabel:t("action.retry"),onAction:()=>Di(""),testId:"fs-failed"}):Z.nodes.length===0?(0,M.jsx)(Or,{title:t("state.emptyWorkspace.title"),description:t("state.emptyWorkspace.description"),testId:"fs-empty"}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)("div",{className:"fx-tree-pane",style:We===null?void 0:{"--fx-tree-width":`${We}px`},children:[(0,M.jsx)(Od,{t,value:bn,origin:Ii,count:Ni.length,busy:ol,onChange:Li,onStep:l=>dt(void 0,l,!1),onActivate:El,onClose:Ht,focusSignal:il}),(0,M.jsx)(Es,{rows:dl,selectedPath:xn===void 0?an:void 0,entryFocus:Jr?void 0:ll,t,onToggle:fl,onSelect:l=>Jr?Qr(l):_.open(l),onRetry:Di,onEntryFocusSettled:cl,onContextMenu:bl,cursorRequest:Zd,initialCursorPath:O.cursor,initialScrollTop:O.scrollTop,onCursorMove:l=>{Gr.current=l,l===void 0?delete O.cursor:O.cursor=l},onScrollTopChange:l=>{O.scrollTop=l}},p??"")]}),(0,M.jsx)("div",{ref:Qe,className:"fx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":t("pane.resize"),"aria-valuemin":180,"aria-valuemax":520,"aria-valuenow":We??void 0,title:t("pane.resizeHint"),tabIndex:0,"data-testid":"fs-pane-handle",onPointerDown:nl,onPointerMove:tl,onPointerUp:Xr,onPointerCancel:Xr,onLostPointerCapture:Xr,onKeyDown:rl,onDoubleClick:Yr}),(0,M.jsxs)("div",{className:"fx-editor",children:[(0,M.jsx)(Wa,{panels:Ve.panels,active:Ve.active,t,onActivate:l=>_.activate(l),onClose:Fe,onStep:l=>l===1?_.next():_.previous(),onTabMenu:vl,documents:d,sessionId:p}),Ae===null?null:(0,M.jsx)($a,{name:fr(Ae.path),t,saving:Lt,error:Hr,onSave:$e,onDiscard:$n,onCancel:Kr}),(0,M.jsx)("div",{className:"fx-editor-body",children:Ve.panels.length===0?(0,M.jsx)(za,{t}):Ve.panels.map((l,m)=>{let x=l.key===Ve.active;return(0,M.jsx)("div",{className:"fx-panel",id:`fx-panel-${m}`,role:"tabpanel","aria-labelledby":`fx-tab-${m}`,hidden:!x,"data-line":l.line,"data-testid":"fs-panel",children:(0,M.jsx)(Js,{sessionId:p,files:S,path:l.path,revision:l.revision,git:j,t,visible:x,renderers:a,documents:d,locate:N,onOpenPeer:Ur,onOpenReference:el,initialScroll:L(l.key),onScrollChange:P=>{(O.previews??={})[l.key]=P}})},l.key)})})]})]})}),ne===null?null:(0,M.jsx)(ui,{entries:Cl,anchor:ne.anchor,onSelect:Rl,onClose:kl,...ne.trigger===void 0?{}:{returnFocus:()=>ne.trigger??null}}),Te===null||Oi.length===0?null:(0,M.jsx)(ui,{entries:Oi,anchor:Te.anchor,onSelect:Sl,onClose:wl,returnFocus:()=>Te.trigger}),Ne===null?null:(0,M.jsx)(Et,{kind:Ne.kind,parent:Ne.parent,t,error:Ne.error,busy:Ne.busy,onSubmit:Pl,onCancel:Tl}),E===null?null:(0,M.jsx)(Cd,{tree:R,target:E.mode==="add"?E.target:void 0,t,mode:E.mode,...E.mode==="move"?{node:E.node}:{},onCommit:l=>{let m=E.mode;En(l),A(null),se(t(m==="move"?"bookmarks.moved":"bookmarks.added"),"ok")},onClose:()=>A(null)}),H===null?null:(0,M.jsx)(Et,{kind:"directory",parent:"",t,initialName:H.mode==="rename"?H.node.name:t("bookmarks.newGroup"),titleKey:H.mode==="rename"?"bookmarks.rename":"bookmarks.newGroup",onSubmit:l=>{let m=H;q(null);try{if(m.mode==="rename"){En(Sd(R,m.node.id,l)),se(t("bookmarks.renamed"),"ok");return}let x=Rt("group",{id:lp(),name:l,createdAt:Date.now()});En(Ct(R,m.parentId,x)),se(t("bookmarks.groupCreated"),"ok")}catch{se(t("bookmarks.saveFailed"),"error")}},onCancel:()=>q(null)}),Z?.status==="ready"?(0,M.jsxs)("footer",{className:"fx-foot","data-testid":"fs-foot",children:[(0,M.jsxs)("span",{children:[t("view.scope")," ",(0,M.jsx)("b",{children:Z.nodes.length})," ",t("head.entries")]}),Z.truncated?(0,M.jsx)("span",{className:"fx-foot-warn",children:ht({entries:Z.nodes,truncated:!0,total:Z.total}).label}):null,(0,M.jsxs)("span",{className:"fx-foot-git","data-state":ut===void 0?"none":"ready","data-testid":"fs-git-status",children:[(0,M.jsx)("span",{className:"fx-foot-dot fx-tone","data-tone":ul,"aria-hidden":"true"}),ut===void 0?t("status.unavailable"):ut===0?t("status.clean"):t("status.summary").replace("{count}",String(ut))]}),Bi===null?null:(0,M.jsxs)("span",{className:"fx-foot-branch","data-testid":"fs-branch",title:t("foot.branch"),children:[Bi,ee?.upstream!==void 0&&(ee.ahead??0)>0?(0,M.jsx)("span",{className:"fx-foot-ahead",children:`\u2191${String(ee.ahead)}`}):null,ee?.upstream!==void 0&&(ee.behind??0)>0?(0,M.jsx)("span",{className:"fx-foot-behind",children:`\u2193${String(ee.behind)}`}):null]}),(0,M.jsx)("span",{className:"fx-spacer"}),(0,M.jsx)("span",{children:t("foot.order")})]}):null]})}return T}var Vd=["slots","locale","workbench","remote"];function bp(e){let n=e.locale.getSnapshot?.();return typeof n?.active=="string"?n.active:"en"}var jr,_r,wi,Wr,Si,qd;function Gd(e){return Si=e,Wr!==void 0||(Wr=Ca({open:(n,t,r)=>{let o=Si;return o===void 0?Promise.resolve({ok:!1,code:"unavailable",message:"the client context is gone"}):Pa(o)(n,t,r)},save:(n,t)=>{let r=Si;return r===void 0?Promise.resolve({ok:!1,code:"unavailable",message:"the client context is gone"}):Ta(r)(n,t)}})),Wr}function kp(){if(wi!==void 0)return wi;let e=Er({warn:n=>qd?.(n)});for(let n of Fr())e.register(n);return wi=e,e}var $r,On;function Ud(e){return n=>{let t=e.get?.("sessions"),r=e.get?.("conversation");if(t?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=t.scope(n);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,a=o.focus,d=o.notify;return{...typeof i=="function"?{insertReference:(u,s)=>i.call(o,u,s)}:{},...typeof a=="function"?{focus:()=>a.call(o)}:{},...typeof d=="function"?{notify:(u,s)=>d.call(o,u,s)}:{}}}}function Xd(e){let n=e.workbench;if(n==null)return()=>{};qd=y=>e.logger?.warn?.(y);let t=kp(),r={version:Vs,renderers:t,registerRenderer:y=>t.register(y),documents:Gd(e)};_r?.();let o=e.provide?.(ei,r);o===void 0&&e.logger?.warn?.(`${gt}: ctx.provide unavailable, ${ei} service not registered`),_r=o,jr?.();let i=e.locale.register(gt,{zh:{...yo,...Eo.zh,...oi.zh},en:{...ho,...Eo.en,...oi.en}});jr=i;let a=e.locale.bind(gt),d=nd(typeof document>"u"?void 0:document),u=va(e),s=ad(e,()=>id(e.workbench)),c=Kd({workbench:n,version:n.version,t:a,files:Is(e),status:js(e),git:Ds(e),renderers:t,documents:Gd(e),locate:y=>Ra(e,y),workspace:()=>jd(e),fileReferences:Na(e),reference:Ud(e),referenceSourceAvailable:()=>s.available});$r?.();let f=go(e,n);$r=f;let g;return e.slots.inject(no,()=>{On?.();let y=e.slots.register({name:no,id:le,order:100,label:()=>xo(bp(e)),locale:gt},c);return On=y,g=y,()=>{y(),On===y&&(On=void 0)}}),()=>{g!==void 0&&On===g&&(On(),On=void 0),g=void 0,o?.(),_r===o&&(_r=void 0),f(),$r===f&&($r=void 0),s.dispose(),d(),u(),i(),jr===i&&(jr=void 0)}}var Yd={createBuiltinRenderers:Fr,buildTree:Hn,describeListing:ht,iconFor:kn,computeTreeWindow:Zt,flattenTree:er,badgeFor:vn,formatSize:nr,joinPath:ze,listingPath:Kn,parseFocus:Qt,consumeViewRequest:pr,createPanelStack:Co,createEscapeHandler:dr,KEYMAP:ar,tabLabel:xo,indexIgnoredPaths:Gt,isIgnoredPath:Vt,normalizeListing:mn,normalizeStatusSnapshot:Pr,buildWorkspaceMap:Yt,workspaceTagFor:Jt,parseStatusZ:qt,statusTone:yt,statusBadge:Ut,createPreviewLoader:xr,renderMarkdown:mr,languageFor:yr,isMarkdownFile:Xn,describePage:br,classifyPreviewFailure:fn,normalizePreviewPage:Yn,previewChunkRoute:as,canBridgeFile:tr,decideBridge:po,focusForFileAddress:fo,forwardFocus:mo,registerAddressBridge:go},Jd={name:"dsh-fs-explorer",inject:Vd,apply:Xd,__test:Yd};function vp(e){cs(e),is(e)}var wp=Jd;

module.exports.boot?.(require);
    return module.exports.default ?? module.exports;
  }
});
