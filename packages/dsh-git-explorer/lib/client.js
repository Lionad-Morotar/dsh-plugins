window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var kt=Object.defineProperty;var qr=Object.getOwnPropertyDescriptor;var Ur=Object.getOwnPropertyNames;var Jr=Object.prototype.hasOwnProperty;var Xr=(e,t)=>{for(var n in t)kt(e,n,{get:t[n],enumerable:!0})},Yr=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Ur(t))!Jr.call(e,o)&&o!==n&&kt(e,o,{get:()=>t[o],enumerable:!(r=qr(t,o))||r.enumerable});return e};var Qr=e=>Yr(kt({},"__esModule",{value:!0}),e);var Li={};Xr(Li,{__test:()=>Fr,apply:()=>Dr,boot:()=>xn,clientPlugin:()=>Ar,createReferenceResolver:()=>Nr,createRemoteResolver:()=>Lr,createRpcCall:()=>Ir,createWorkspaceSwitch:()=>Pr,createWorkspaceWatch:()=>Hr,default:()=>Mi,inject:()=>Mr});module.exports=Qr(Li);var Xt={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},Yt={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var tn=require("react"),nn=14,Zr="--dsh-content-font-size",Qt=nn;function eo(e,t){return Math.max(e,Math.round(e*t/nn))}function to(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function rn(){return typeof document>"u"||document.body===null?Qt:to(document.body.style.getPropertyValue(Zr),Qt)}var St=rn(),Ct=new Set;function Zt(){return St}function no(e){return Ct.add(e),()=>{Ct.delete(e)}}function ro(e){if(e!==St){St=e;for(let t of[...Ct])t()}}function en(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function oo(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function io(e){try{let t=e.get?.("theme");if(en(t))return t}catch{}try{let t=e.theme;if(en(t))return t}catch{}}function on(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let a=io(i);if(a===void 0)return;let l=()=>{try{let g=oo(a.getTheme());ro(g??rn())}catch{}};l();let u=i.on?.("theme/change",l);if(typeof u!="function")return;let c=u;return n=c,c});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function an(e){let t=(0,tn.useSyncExternalStore)(no,Zt,Zt);return eo(e,t)}var Rt="conversation.view",Re="git-explorer";var Tt="conversation.session.header.actions",sn="git-branch";var Ve="git-explorer",ln="gitExplorer";var A=require("react");var cn=Object.freeze([]);function dn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:cn}));let r=[];return e.forEach((o,i)=>{let a=ao(o.name,n);a!==void 0&&r.push({match:{branch:o,ranges:so(a)},order:i,run:lo(a)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function Et(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&Mt(n.branch))return t}return-1}function un(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return Et(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&Mt(o.branch))return r}return t}function pn(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!Mt(n.branch)))return n.branch}function Mt(e){return e.worktreePath===void 0}function ao(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),a=-1;for(let l=r;l<e.length;l+=1)if(e.charAt(l).toLowerCase()===i){a=l;break}if(a===-1)return;n.push(a),r=a+1}return n}function so(e){let t=e[0];if(t===void 0)return cn;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let a=e[i];if(a!==void 0){if(a===o){o=a+1;continue}n.push([r,o]),r=a,o=a+1}}return n.push([r,o]),n}function lo(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function fn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show")}}function Le(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ie(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var nt="service-unavailable",co=Object.freeze({status:"idle",revision:0,sessionId:null}),Lt;function uo(e){let t=co,n=-1,r=0,o=new Set,i=c=>{t=c;for(let g of[...o])g()},a=c=>t.sessionId===c&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(c){return o.add(c),()=>{o.delete(c)}},getSnapshot:()=>t,load:async c=>{if(a(c))return;let g=e(),f=++r,d=t.revision,T=t.sessionId===c;i({status:"loading",...T&&t.list!==void 0?{list:t.list}:{},revision:d,sessionId:c});let C=()=>f!==r||t.revision!==d;if(typeof g?.branches!="function"){if(C())return;i({status:"error",error:nt,revision:d,sessionId:c});return}try{let K=await g.branches({sessionId:c});if(C())return;let M=Le(K);if(!M.ok){i({status:"error",error:M.message,revision:d,sessionId:c});return}if(M.result.ok===!1){i({status:"error",error:M.result.error.message,revision:d,sessionId:c});return}n=d,i({status:"ready",list:M.result.list,revision:d,sessionId:c})}catch(K){if(C())return;i({status:"error",error:Ie(K),revision:d,sessionId:c})}},switchTo:async(c,g)=>{let f=()=>t.sessionId!==c,d=e();if(typeof d?.switchBranch!="function")return f()||i({...t,error:nt}),{switched:!1};try{let T=await d.switchBranch({sessionId:c,name:g}),C=Le(T),K=C.ok?C.result.ok===!1?C.result.error.message:void 0:C.message;if(K!==void 0)return f()||i({...t,error:K}),{switched:!1};if(f())return{switched:!0};let M=C.ok&&C.result.ok===!0?C.result:void 0,L=M===void 0?g:M.branch,I=t.list;return i({status:I===void 0?t.status:"ready",...I===void 0?{}:{list:{...I,detached:!1,headHash:null,branches:I.branches.map(k=>({...k,current:k.name===L}))}},revision:t.revision+1,sessionId:c}),M===void 0||M.stash===void 0?{switched:!0}:{switched:!0,stash:M.stash}}catch(T){return f()||i({...t,error:Ie(T)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function po(e){return Lt=uo(e),Lt}var hn=po;function gn(){return Lt}var De=require("react"),fo=Object.freeze({}),rt=null,It;function xn(e){rt=e}function ot(){if(It!=null)return It;if(rt===null)return fo;let e=mn(rt,"@deepseek-ai/dsh-client-ui-primitives"),t=mn(rt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,a=t?.createPortal;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof a=="function"?{createPortal:a}:{}}}function mn(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var yn={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},bn=e=>(0,De.createElement)("svg",{...yn,className:e.className},(0,De.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,De.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,De.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,De.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,De.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),vn=e=>(0,De.createElement)("svg",{...yn,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,De.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var z=require("react/jsx-runtime"),wn=320,ho="min(420px, 100vw - 32px)",kn=5,it=8;function go(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:kn,margin:it})??void 0:mo(t,n)}function mo(e,t){let[n,r]=(0,A.useState)(void 0);return(0,A.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let a=i.getBoundingClientRect(),l=Math.min(wn,Math.max(160,window.innerWidth-it*2)),u=Math.min(Math.max(a.right-l,it),window.innerWidth-l-it);r({left:u,top:a.bottom+kn,width:l})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function xo(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}yo(t,n,o,i)}function yo(e,t,n,r){(0,A.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function bo(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[a,l]=o;a>r&&n.push((0,z.jsx)("span",{children:e.slice(r,a)},`plain-${i}`)),n.push((0,z.jsx)("span",{className:"gx-branch-match",children:e.slice(a,l)},`hit-${i}`)),r=l}),r<e.length&&n.push((0,z.jsx)("span",{children:e.slice(r)},"tail")),n}function vo(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function wo(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function Sn({store:e,t}){function n({sessionId:r}){let o=(0,A.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,a]=(0,A.useState)(!1),[l,u]=(0,A.useState)(""),[c,g]=(0,A.useState)(-1),[f,d]=(0,A.useState)(null),[T,C]=(0,A.useState)(null),K=(0,A.useRef)(r);K.current=r;let M=(0,A.useRef)(null),L=(0,A.useRef)(null),I=(0,A.useRef)(null),k=(0,A.useRef)(null),D=(0,A.useRef)(null),ce=(0,A.useRef)(!1),Z=(0,A.useId)(),W=(0,A.useId)(),G=ot(),re=G.createPortal!==void 0,ee=G.IconBranch??bn,y=G.IconChevron??vn,m=o.list,oe=m===void 0?void 0:vo(m.root),E=(0,A.useMemo)(()=>dn(m?.branches??[],l),[m,l]),B=(0,A.useCallback)(()=>{a(!1),u(""),C(null)},[]),le=(0,A.useCallback)(()=>{ce.current=!0,B(),L.current?.focus({preventScroll:!0})},[B]),w=(0,A.useCallback)(()=>{ce.current=!0,B()},[B]);(0,A.useEffect)(()=>{B(),d(null),r!==void 0&&e.load(r)},[e,r,B]),(0,A.useLayoutEffect)(()=>{i&&k.current?.focus({preventScroll:!0})},[i]),(0,A.useLayoutEffect)(()=>{if(i||!ce.current)return;ce.current=!1;let F=document.activeElement;(F===null||F===document.body||F===L.current||M.current?.contains(F)===!0)&&L.current?.focus({preventScroll:!0})},[i]),(0,A.useEffect)(()=>{g(Et(E))},[E]),(0,A.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[c,E]),(0,A.useEffect)(()=>{if(!i)return;let F=ue=>{ue.key!=="Escape"||ue.isComposing||(ue.preventDefault(),le())};return document.addEventListener("keydown",F),()=>document.removeEventListener("keydown",F)},[i,le]);let P=go(G,i,L,I);xo(G,M,I,re,i,w);let te=()=>{if(i){B();return}a(!0),r!==void 0&&e.load(r)},j=()=>{r!==void 0&&e.load(r)},U=async F=>{if(f!==null||F.worktreePath!==void 0)return;if(F.current){le();return}if(r===void 0)return;d(F.name);let ue=await e.switchTo(r,F.name);if(K.current===r&&(d(null),!!ue.switched)){if(e.load(r),ue.stash?.conflict===!0){C(ue.stash);return}le()}},de=()=>{let F=pn(E,c);F!==void 0&&U(F)},S=F=>{if(!(F.metaKey||F.ctrlKey||F.altKey)&&!F.nativeEvent.isComposing){if(F.key==="ArrowDown"||F.key==="ArrowUp"){F.preventDefault();let ue=F.key==="ArrowDown"?1:-1;g(Y=>un(E,Y,ue));return}F.key==="Enter"&&(F.preventDefault(),de())}};if(r===void 0)return null;let ne=m?.branches.find(F=>F.current)?.name,fe=m===void 0?t("branch.loading"):m.detached?m.headHash??t("head.detached"):ne??t("branch.unborn");if(!i&&m?.isRepository!==!0)return null;let he=`${t("head.detached")} ${m?.headHash??""}`.trim(),Fe=m?.detached===!0?he:fe,He=m?.isRepository===!0?m.worktree:void 0,V=He===void 0?void 0:wo(He,t),ye=t("branch.worktreeSep"),Te=V===void 0?Fe:V.description,Ge=V===void 0||He?.dirty!==!0?`${t("branch.title")}: ${Fe}`:`${t("branch.title")}: ${Fe}${ye}${V.description}`,Se=o.error===nt?t("state.noService.title"):o.error,ge=(0,z.jsxs)("div",{ref:I,id:W,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:wn,maxWidth:ho,...P},children:[T?.conflict===!0?(0,z.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,z.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),T.message===void 0||T.message===""?null:(0,z.jsx)("span",{className:"gx-branch-warning-detail",children:T.message})]}):null,m===void 0||oe===void 0?null:(0,z.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:m.root,children:[(0,z.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,z.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,z.jsx)("span",{className:"gx-branch-scope-parent",children:oe.parent}),(0,z.jsx)("span",{className:"gx-branch-scope-name",children:oe.name})]})]}),(0,z.jsx)("input",{ref:k,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:l,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":m===void 0?void 0:Z,"aria-activedescendant":c>=0&&m!==void 0?`${Z}-option-${c}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:F=>u(F.target.value),onKeyDown:S}),Se!==void 0?(0,z.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,z.jsx)("span",{className:"gx-branch-error-text",children:Se}),(0,z.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:j,children:t("action.retry")})]}):null,o.status==="loading"&&m===void 0?(0,z.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,m!==void 0?(0,z.jsxs)("div",{className:"gx-branch-list",id:Z,role:"listbox","aria-label":t("branch.title"),children:[m.branches.length===0?(0,z.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,m.branches.length>0&&E.length===0?(0,z.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,E.map((F,ue)=>{let Y=F.branch,Ce=ue===c;return(0,z.jsxs)("button",{ref:Ce?D:void 0,type:"button",role:"option",id:`${Z}-option-${ue}`,"aria-selected":Ce,"data-active":Ce?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${Y.name}`,"data-current":Y.current?"true":void 0,"aria-current":Y.current?"true":void 0,title:Y.worktreePath===void 0?Y.name:`${Y.name} ${t("branch.worktree")}: ${Y.worktreePath}`,disabled:f!==null||Y.worktreePath!==void 0,onClick:()=>{U(Y)},children:[(0,z.jsx)("span",{className:"gx-branch-row-name",children:bo(Y.name,F.ranges)}),Y.worktreePath===void 0?null:(0,z.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),Y.current?(0,z.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},Y.name)})]}):null]});return(0,z.jsxs)("div",{className:"gx-branch-action",ref:M,children:[(0,z.jsxs)("button",{ref:L,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":Ge,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?W:void 0,title:Te,onClick:te,children:[(0,z.jsx)(ee,{className:"gx-branch-icon"}),(0,z.jsx)("span",{className:"gx-branch-name",title:Fe,children:fe}),V===void 0||He?.dirty!==!0?null:(0,z.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:V.dot?t("branch.worktreeDirty"):void 0,children:[V.additions>0?(0,z.jsxs)("span",{className:"gx-branch-add",children:["+",V.additions]}):null,V.deletions>0?(0,z.jsxs)("span",{className:"gx-branch-del",children:["\u2212",V.deletions]}):null,V.dot?(0,z.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,z.jsx)(y,{className:"gx-branch-chevron"})]}),i?G.createPortal===void 0?ge:G.createPortal(ge,document.body):null]})}return n}function Cn(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function at(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function st(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function lt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function Rn(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var ko={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function ze(e){return ko[e]}var Tn={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function So(e,t){return(Tn[e]??0)>=(Tn[t]??0)?e:t}function En(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function Nt(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function Co(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:So(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let a=i[0];if(a==="1"){let l=i.slice(2),u=l.slice(0,2),c=Nt(l,7);c!==""&&r({path:c,status:En(u),staged:u[0]!==".",isDirectory:!1})}else if(a==="2"){let l=i.slice(2),u=l.slice(0,2),c=Nt(l,8),g=t[o+1]??"";c!==""&&g!==""&&(o+=1,r({path:c,status:En(u),staged:u[0]!==".",isDirectory:!1,origPath:g}))}else if(a==="u"){let l=i.slice(2),u=Nt(l,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(a==="?"){let l=i.slice(2);if(l==="")continue;let u=l.endsWith("/");r({path:u?l.slice(0,-1):l,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function Ro(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function Pt(e){let t=new Map;for(let n of e){let r=Ro(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function Ke(e){return Pt(Co(e))}function Ht(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let a=Math.floor(i/7);if(a<5)return`${a}w`;let l=Math.floor(i/30);return l<12?`${l}mo`:`${Math.floor(i/365)}y`}function ct(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:Ht(e.time,t)}}function dt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function Mn({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=typeof n=="string"?n.trim().toLowerCase():"";if(i===""||typeof r!="string")return;let a=r.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(a==="")return;let l=Number.isFinite(o)&&o>0?Math.floor(o):1,u=`git:${i}:${String(l)}:${a}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("fs-explorer",u);let c=e.openViewOrSwitch("fs-explorer",u);if(c.focused){e.viewFocus?.take?.("fs-explorer");return}if(c.opened)return;e.viewFocus?.take?.("fs-explorer")}e.views?.open(t,"fs-explorer",u)!==!0&&e.openView?.("fs-explorer",u)!==!0&&e.viewFocus?.request?.("fs-explorer",u)}}function Ln({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(r==="")return;let o=`compare:${r}:HEAD`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("pr-explorer",o);let i=e.openViewOrSwitch("pr-explorer",o);if(i.focused){e.viewFocus?.take?.("pr-explorer");return}if(i.opened)return;e.viewFocus?.take?.("pr-explorer")}e.views?.open(t,"pr-explorer",o)!==!0&&e.openView?.("pr-explorer",o)!==!0&&e.viewFocus?.request?.("pr-explorer",o)}}function In({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("review-map",o);let i=e.openViewOrSwitch("review-map",o);if(i.focused){e.viewFocus?.take?.("review-map");return}if(i.opened)return;e.viewFocus?.take?.("review-map")}e.views?.open(t,"review-map",o)!==!0&&e.openView?.("review-map",o)!==!0&&e.viewFocus?.request?.("review-map",o)}}var To=/^commit:([0-9a-f]{4,64})$/iu;function Nn(e){if(e===void 0)return;let t=To.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var Pn=24;function ut(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),a=Math.max(0,e.length-i-o*2),l=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(l,0),a),c=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,c),startIndex:u,endIndex:c}}function Hn(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return Cn({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function Dn(e){let t=[],n=[],r=[],o=0,i=[],a=()=>r.length===0?o++:(r.sort((g,f)=>g-f),r.shift()??o++),l=c=>{c!==null&&!r.includes(c)&&r.push(c)},u=()=>{let c=t.indexOf(null);return c>=0?c:(t.push(null),n.push(null),t.length-1)};for(let c of e){let g=[...t],f=[...n],d=g.indexOf(c.hash),T=d>=0;T||(d=u());let C=T?n[d]??null:null;C===null&&(C=a(),n[d]=C);for(let I=0;I<g.length;I+=1)I!==d&&g[I]===c.hash&&(l(n[I]??null),t[I]=null,n[I]=null);let K=c.parents[0];K===void 0?(l(n[d]??null),t[d]=null,n[d]=null):(t[d]=K,n[d]=C);let M=[];for(let I=1;I<c.parents.length;I+=1){let k=c.parents[I];if(k===void 0)continue;let D=t.indexOf(k);D<0&&(D=u(),t[D]=k),n[D]===null&&(n[D]=a()),M.push(D)}let L=[];for(let I=0;I<g.length;I+=1){let k=g[I];if(k===null)continue;let D=f[I]??C;k===c.hash?L.push({kind:"into",from:I,to:d,color:D}):L.push({kind:"pass",from:I,to:I,color:D})}K!==void 0&&L.push({kind:"out",from:d,to:d,color:n[d]??C});for(let I of M)L.push({kind:"out",from:d,to:I,color:n[I]??C});for(i.push({lane:d,color:C,merge:c.parents.length>=2,segments:L});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function Fn(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function Ne(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function An(e,t){return`${e.trim().toLowerCase()}\0${t}`}function Wn(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function Gn(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),a=e.right+r;a>i&&(a=e.left-t.width-r,a<o&&(a=Math.min(i,Math.max(o,e.left))));let l=Math.max(o,n.height-t.height-o),u=e.bottom+r,c=e.top-t.height-r,g;return u<=l?g=Math.max(o,u):c>=o?g=c:g=Math.min(l,Math.max(o,e.top)),{left:a,top:g}}var On="dsh-git-explorer-styles",Eo=`
/* The token block is shared with the hover card because the card portals out of
   .gx-root and would otherwise lose the theme variables with it. */
.gx-root, .gx-preview, .gx-workspace-panel {
  --gx-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  --gx-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  /* The host's own axes: body text for the interface, code size for monospace
     text. Both keep the design baseline as their fallback so a host that
     writes neither still gets the sizes this panel shipped with. */
  --gx-fs: var(--dsh-content-font-size, 14px);
  --gx-fs-code: var(--dsh-code-font-size, 11px);
  /* The one row height the virtual window and this sheet share; the floor
     keeps a row clickable below the design baseline, matching the TS helper. */
  --gx-row-h: max(24px, calc(var(--gx-fs) * 1.7143));
  --gx-text: var(--dsw-alias-label-primary, inherit);
  --gx-text-2: var(--dsw-alias-label-secondary, inherit);
  --gx-text-3: var(--dsw-alias-label-tertiary, inherit);
  --gx-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
  --gx-border: var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent));
  --gx-border-soft: var(--dsw-alias-border-l1, color-mix(in srgb, currentColor 10%, transparent));
  --gx-panel: var(--dsw-alias-bg-layer-1, transparent);
  /* The hover card portals out of the panel and can be read over another
     surface, so its fallback must be opaque: Canvas is the system surface
     colour, which keeps the card solid on a host that publishes no layer-2. */
  --gx-panel-2: var(--dsw-alias-bg-layer-2, Canvas);
  --gx-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent));
  --gx-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, currentColor 12%, transparent));
  --gx-accent: var(--dsw-alias-brand-primary, currentColor);
  --gx-added: var(--dsw-alias-state-success-primary, currentColor);
  --gx-deleted: var(--dsw-alias-state-error-primary, currentColor);
  --gx-modified: var(--dsw-alias-state-warn-primary, currentColor);
  --gx-renamed: var(--dsw-alias-state-business-primary, currentColor);
  --gx-untracked: var(--dsw-alias-state-success-primary, currentColor);
  --gx-conflict: var(--dsw-alias-state-error-primary, currentColor);
  --gx-lane-0: var(--dsw-alias-brand-primary, currentColor);
  --gx-lane-1: var(--dsw-alias-state-success-primary, currentColor);
  --gx-lane-2: var(--dsw-alias-state-warn-primary, currentColor);
  --gx-lane-3: var(--dsw-alias-state-business-primary, currentColor);
  --gx-lane-4: color-mix(in oklab, var(--dsw-alias-brand-primary, currentColor) 55%, var(--dsw-alias-state-success-primary, currentColor));
  --gx-lane-5: color-mix(in oklab, var(--dsw-alias-state-warn-primary, currentColor) 60%, var(--dsw-alias-brand-primary, currentColor));
  --gx-lane-6: color-mix(in oklab, var(--dsw-alias-state-error-primary, currentColor) 55%, var(--dsw-alias-state-business-primary, currentColor));
  --gx-lane-7: var(--dsw-alias-label-tertiary, currentColor);
}
.gx-root {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  align-self: stretch;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  overflow: hidden;
  color: var(--gx-text);
  background: var(--dsw-alias-bg-base, transparent);
  font-family: var(--gx-font);
  font-size: calc(var(--gx-fs) * 0.8571);
  line-height: 1.45;
  padding-bottom: calc(var(--dsh-composer-height, 140px) + 12px);
}

.gx-head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
  min-height: calc(var(--gx-fs) * 2.7143);
  padding: 6px 12px;
  border-bottom: 1px solid var(--gx-border-soft);
}
.gx-head-main { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
.gx-head-icon { display: inline-flex; color: var(--gx-accent); flex: none; }
.gx-repo {
  font-weight: 600;
  font-size: calc(var(--gx-fs) * 0.9286);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 34ch;
}
/* The switchable name keeps the label's metrics so the header does not reflow
   when the host gains the Workspace services; only the affordance is new. */
.gx-repo-switch {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  margin: -1px -5px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 600;
  font-size: calc(var(--gx-fs) * 0.9286);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 34ch;
  cursor: pointer;
}
.gx-repo-switch:hover { background: var(--gx-hover); }
.gx-repo-switch:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
.gx-repo-switch[aria-expanded="true"] { background: var(--gx-active); }
.gx-branch, .gx-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: calc(var(--gx-fs-code) * 1.6364);
  padding: 0 7px;
  border: 1px solid var(--gx-border);
  border-radius: 999px;
  color: var(--gx-text-2);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  white-space: nowrap;
  flex: none;
}
.gx-branch { color: var(--gx-accent); border-color: color-mix(in srgb, var(--gx-accent) 40%, transparent); }
.gx-head-meta { display: flex; align-items: center; gap: 8px; flex: none; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7857); }
.gx-head-meta b { color: var(--gx-text-2); font-weight: 600; font-variant-numeric: tabular-nums; }
.gx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: calc(var(--gx-fs) * 1.7143);
  min-width: 24px;
  padding: 0 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--gx-text-2);
  font: inherit;
  cursor: pointer;
}
.gx-btn:hover:not(:disabled) { background: var(--gx-hover); color: var(--gx-text); border-color: var(--gx-border-soft); }
.gx-btn:disabled { opacity: .45; cursor: default; }
.gx-btn:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }

.gx-body {
  display: grid;
  /* A user-dragged width arrives as the --gx-left-col inline variable; the
     fallback keeps the shipped fluid track for everyone who never dragged. The
     middle track carries the divider and replaces the old column gap, so the
     gutter between the columns stays 10px. */
  grid-template-columns: var(--gx-left-col, minmax(240px, 31%)) 10px minmax(0, 1fr);
  row-gap: 10px;
  column-gap: 0;
  flex: 1;
  min-height: 0;
  padding: 10px 12px 0;
  box-sizing: border-box;
}
.gx-pane-handle {
  position: relative;
  width: 6px;
  justify-self: center;
  cursor: col-resize;
  touch-action: none;
}
.gx-pane-handle::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  transform: translateX(-.5px);
  background: var(--gx-accent);
  opacity: 0;
}
.gx-pane-handle:hover::before { opacity: .55; }
/* The handle is 6px wide, so the default focus ring collapses into noise;
   the keyboard focus reuses the hover line instead. */
.gx-pane-handle:focus-visible { outline: none; }
.gx-pane-handle:focus-visible::before { opacity: .55; }
/* Applied to the document body while a drag is live: no text selection under a
   moving pointer and a stable cursor wherever it travels. */
body.gx-pane-resizing { user-select: none; cursor: col-resize; }
/* The right column is history, a row separator, then the detail pane. The
   separator is the gutter itself, so the column keeps the 10px rhythm it had
   when the two panes were simply spaced, and the vertical divider above stays
   the only element that owns a grid track. */
.gx-col { display: flex; flex-direction: column; min-width: 0; min-height: 0; gap: 0; }
.gx-col > .gx-pane { flex: 1; }
.gx-row-handle {
  position: relative;
  flex: 0 0 10px;
  cursor: row-resize;
  touch-action: none;
}
.gx-row-handle::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  transform: translateY(-.5px);
  background: var(--gx-accent);
  opacity: 0;
}
.gx-row-handle:hover::before { opacity: .55; }
/* 10px tall, so the default focus ring collapses into noise; the keyboard
   focus reuses the hover line instead, exactly like the column divider. */
.gx-row-handle:focus-visible { outline: none; }
.gx-row-handle:focus-visible::before { opacity: .55; }
body.gx-row-resizing { user-select: none; cursor: row-resize; }
.gx-pane {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  border: 1px solid var(--gx-border);
  border-radius: 10px;
  background: var(--gx-panel);
  overflow: hidden;
}
.gx-pane-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  height: calc(var(--gx-fs) * 2.1429);
  padding: 0 10px;
  border-bottom: 1px solid var(--gx-border-soft);
  color: var(--gx-text-2);
  font-size: calc(var(--gx-fs) * 0.7857);
  font-weight: 600;
  letter-spacing: .02em;
}
.gx-pane-head .gx-count { color: var(--gx-caption); font-weight: 400; font-variant-numeric: tabular-nums; }
.gx-pane-head .gx-spacer { flex: 1; }
/* The filter seat sits in the header, so it keeps the header's type scale and
   only grows a hairline: a full input chrome would outweigh the row list. */
.gx-filter {
  flex: none;
  width: 132px;
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 6px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 5px;
  background: color-mix(in srgb, currentColor 7%, transparent);
  color: var(--gx-text);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-weight: 400;
  letter-spacing: 0;
  outline: none;
}
.gx-filter::placeholder { color: var(--gx-caption); }
.gx-filter:hover { background: color-mix(in srgb, currentColor 11%, transparent); }
.gx-filter:focus { border-color: var(--gx-accent); background: transparent; }
/* The search reads as an input rather than as a text field with a control bar:
   the native cancel affordance is the only chrome the seat needs. */
.gx-filter::-webkit-search-cancel-button { cursor: pointer; }
/* The in-flight note lives in the footer, where the row count already reports
   progress; it is caption-weight so it never competes with a load error. */
.gx-search-status { color: var(--gx-caption); }
.gx-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  /* The keyboard cursor lives here, so the container must not grow a second ring
     on top of the row it already outlines. */
  outline: none;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l2, color-mix(in srgb, currentColor 22%, transparent)) transparent;
}
.gx-scroll::-webkit-scrollbar { width: 10px; height: 10px; }
.gx-scroll::-webkit-scrollbar-thumb { background: var(--dsw-alias-scrollbar-bg-l2, color-mix(in srgb, currentColor 22%, transparent)); border-radius: 999px; border: 3px solid transparent; background-clip: padding-box; }
.gx-scroll::-webkit-scrollbar-thumb:hover { background: var(--dsw-alias-scrollbar-hover-l2, color-mix(in srgb, currentColor 34%, transparent)); background-clip: padding-box; }

.gx-group-head {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  height: calc(var(--gx-fs) * 1.5714);
  padding: 0 10px;
  background: var(--gx-panel-2);
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.75);
  border-bottom: 1px solid var(--gx-border-soft);
}
.gx-group-head .gx-group-dir { font-family: var(--gx-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-group-head .gx-count { margin-left: auto; font-variant-numeric: tabular-nums; }
/* A group header is a cursor stop too, so it needs the same stroke the file rows
   use. -2px rather than -1.5px because the header is only 22px tall and is
   already separated by hairlines; the softer inset keeps the stroke off them. */
.gx-group-head[data-cursor="true"] { outline: 1.5px solid var(--gx-accent); outline-offset: -2px; }

.gx-file {
  display: grid;
  /* The status badge scales with the code axis, so its track has to as well. */
  grid-template-columns: calc(var(--gx-fs-code) * 1.4545) minmax(0, 1fr) auto;
  align-items: center;
  gap: 7px;
  width: 100%;
  height: var(--gx-row-h);
  padding: 0 8px 0 10px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--gx-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}
.gx-file:hover { background: var(--gx-hover); }
.gx-file:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
/* The keyboard cursor, in the same language as the file tree: a 1.5px inset
   stroke that reads as "this row" without competing with the selection wash. */
.gx-file[data-cursor="true"] { outline: 1.5px solid var(--gx-accent); outline-offset: -1.5px; z-index: 1; }
/* The cursor outlives the pointer leaving the row, so it reuses the hover wash
   instead of inventing a second selection colour. */
.gx-file[data-cursor="true"]:hover { background: var(--gx-hover); }
.gx-file[data-directory="true"] { cursor: default; color: var(--gx-text-2); }
.gx-file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: calc(var(--gx-fs) * 0.8571); }
.gx-file-name .gx-file-dir { color: var(--gx-caption); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9545); margin-right: 4px; }
.gx-file[data-renamed="true"] .gx-file-name { color: var(--gx-text-2); }
.gx-file-orig { color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7143); margin-left: 4px; text-decoration: line-through; }
.gx-file-stats { display: inline-flex; align-items: center; gap: 5px; font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9545); font-variant-numeric: tabular-nums; }
.gx-add { color: var(--gx-added); }
.gx-del { color: var(--gx-deleted); }
.gx-stat-muted { color: var(--gx-caption); }

.gx-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--gx-fs-code) * 1.3636);
  height: calc(var(--gx-fs-code) * 1.3636);
  border-radius: 4px;
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.8636);
  font-weight: 700;
  line-height: 1;
  background: color-mix(in oklab, currentColor 16%, transparent);
  color: var(--gx-text-2);
}
.gx-badge[data-status="added"] { color: var(--gx-added); }
.gx-badge[data-status="modified"] { color: var(--gx-modified); }
.gx-badge[data-status="deleted"] { color: var(--gx-deleted); }
.gx-badge[data-status="renamed"] { color: var(--gx-renamed); }
.gx-badge[data-status="copied"] { color: var(--gx-renamed); }
.gx-badge[data-status="typechange"] { color: var(--gx-modified); }
.gx-badge[data-status="untracked"] { color: var(--gx-untracked); }
.gx-badge[data-status="conflicted"] { color: var(--gx-conflict); }

.gx-vlist { position: relative; width: 100%; }
/* The row and the header share one grid template, built from the column
   variables the pane root publishes. Two templates would drift the moment a
   column is dragged, and the header would stop labelling the cells under it. */
.gx-row {
  position: absolute;
  left: 0;
  right: 0;
  display: grid;
  grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-author, 96px) var(--gx-col-hash, 68px);
  align-items: center;
  column-gap: 8px;
  height: var(--gx-row-h);
  padding: 0 10px 0 4px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--gx-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
  white-space: nowrap;
}
.gx-row:hover { background: var(--gx-hover); }
.gx-row[data-selected="true"] { background: var(--gx-active); box-shadow: inset 2px 0 0 var(--gx-accent); }
.gx-row:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
/* Same cursor language as the changes pane and the file tree. z-index keeps
   the stroke above the neighbouring rows, which are absolutely positioned and
   would otherwise paint over its edge. */
.gx-row[data-cursor="true"] { outline: 1.5px solid var(--gx-accent); outline-offset: -1.5px; z-index: 1; }
.gx-graph { flex: none; display: block; overflow: visible; }
/* The hash column moved to the end, where it reads as the commit's identity
   rather than as a prefix in front of the subject. */
.gx-hash { min-width: 0; overflow: hidden; text-overflow: ellipsis; color: var(--gx-caption); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9545); text-align: right; }
.gx-subject {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
  font-size: calc(var(--gx-fs) * 0.8571);
}
/* The subject text is one flex item beside the refs chips, so the ellipsis
   moves onto its own box: the parent now clips the row, not the sentence. */
.gx-subject-text { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* The refs chips share the subject cell. The container never grows beyond its
   content and clips from the right, so a commit carrying many refs degrades
   into shorter chips before it can push the date column off the row. */
.gx-refs { display: flex; align-items: center; gap: 4px; flex: none; min-width: 0; overflow: hidden; }
.gx-refs:empty { display: none; }
.gx-ref {
  position: relative;
  flex: 0 1 auto;
  min-width: 4ch;
  max-width: 40ch;
  padding: 0 5px;
  border: 1px solid color-mix(in srgb, var(--gx-accent) 35%, transparent);
  border-radius: 999px;
  color: var(--gx-accent);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.8636);
  line-height: calc(var(--gx-fs-code) * 1.3636);
}
.gx-ref-name { display: block; overflow: hidden; text-overflow: ellipsis; }
/* The chip lives inside the row button, whose title suppresses a child's native
   tooltip, so the full ref name is a hover label of its own. */
.gx-ref-tip {
  display: none;
  position: absolute;
  z-index: 5;
  top: calc(100% + 4px);
  right: 0;
  max-width: 48ch;
  padding: 2px 6px;
  border: 1px solid var(--gx-border);
  border-radius: 6px;
  background: var(--gx-panel-2);
  color: var(--gx-text);
  font-size: calc(var(--gx-fs) * 0.75);
  line-height: calc(var(--gx-fs) * 1.1429);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--gx-text) 16%, transparent);
  pointer-events: none;
}
.gx-ref:hover .gx-ref-tip { display: block; }
.gx-ref[data-kind="tag"] { color: var(--gx-modified); border-color: color-mix(in srgb, var(--gx-modified) 35%, transparent); }
.gx-author, .gx-time { min-width: 0; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.75); }
.gx-author { overflow: hidden; text-overflow: ellipsis; }
.gx-time { font-family: var(--gx-mono); font-variant-numeric: tabular-nums; text-align: right; }

/* The header is the row grid without a row: same template, same gap, same
   horizontal padding, so every label sits over the cells it names. It stays
   outside the scroller, so the pane pads it by the scrollbar gutter instead. */
.gx-colhead {
  display: grid;
  grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-author, 96px) var(--gx-col-hash, 68px);
  align-items: center;
  column-gap: 8px;
  flex: none;
  /* The header labels the cells under it, so it takes the row height itself
     rather than a second expression that could round differently. */
  height: var(--gx-row-h);
  padding: 0 10px 0 4px;
  box-sizing: border-box;
  border-bottom: 1px solid var(--gx-border-soft);
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7143);
  font-weight: 600;
  letter-spacing: .02em;
  white-space: nowrap;
}
/* The cell stretches the full header height and centres its label. It must not
   clip: the handle hangs across the column boundary, and overflow hidden here
   would cut off the half that sits over the next column, leaving a 4px sliver
   to grab. The label below is what truncates the text instead. */
.gx-colhead-cell {
  position: relative;
  align-self: stretch;
  display: flex;
  align-items: center;
  min-width: 0;
  overflow: visible;
}
.gx-colhead-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* Right alignment moves to the flex container now that the text is a child box
   rather than the cell's own inline content. */
.gx-colhead-time, .gx-colhead-hash { justify-content: flex-end; }
/* The working-tree row carries a resting band, not just a selected one. The
   reference graph reads this line as a summary header above the commits: the
   reader scans for "is anything uncommitted" before reading any single row, and
   a row that only differs once selected is invisible during that scan. The band
   is the layer-2 panel colour rather than a literal grey, so it keeps its
   contrast in both themes.
   It is deliberately a single-class rule placed after .gx-row: that puts it
   over the row's own transparent while staying under .gx-row:hover and
   .gx-row[data-selected="true"], which both outrank it on specificity, so
   hover and selection still paint over the band without any !important. The
   cursor's outline is a separate property and is untouched. */
.gx-uncommitted { background: var(--gx-panel-2); }
/* The working-tree row reads as a peer of the commits, but its label is what
   says so: the row carries no hash, so the weight has to do the work. */
.gx-uncommitted-label { font-weight: 600; color: var(--gx-text); }
/* The line totals sit in the date column, where a commit shows its age. */
.gx-uncommitted .gx-time { display: flex; justify-content: flex-end; gap: 4px; }
.gx-uncommitted .gx-add { color: var(--gx-added); }
.gx-uncommitted .gx-del { color: var(--gx-deleted); }
/* The handle sits on the column's right edge and overhangs it, so the hit area
   straddles the boundary the pointer is aiming at. It spans the header's full
   height: a handle only as tall as the text line would leave the top and bottom
   of the boundary dead, and the reader aims at the boundary, not at the glyphs. */
.gx-col-handle {
  position: absolute;
  top: 0;
  right: -5px;
  bottom: 0;
  width: 11px;
  cursor: col-resize;
  touch-action: none;
}
.gx-col-handle::before {
  content: "";
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 50%;
  width: 1px;
  transform: translateX(-.5px);
  background: var(--gx-accent);
  opacity: 0;
}
.gx-col-handle:hover::before { opacity: .55; }
/* The handle is 11px wide, so the default focus ring collapses into noise; the
   keyboard focus reuses the hover line instead, like the column divider. */
.gx-col-handle:focus-visible { outline: none; }
.gx-col-handle:focus-visible::before { opacity: .55; }
/* Applied to the document body while a column drag is live: no text selection
   under a moving pointer and a stable cursor wherever it travels. */
body.gx-col-resizing { user-select: none; cursor: col-resize; }

.gx-loadbar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  height: calc(var(--gx-fs) * 2);
  padding: 0 10px;
  border-top: 1px solid var(--gx-border-soft);
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.75);
}
.gx-loadbar .gx-spacer { flex: 1; }
.gx-loadbar .gx-del { max-width: 42ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-linkbtn {
  border: 0;
  background: transparent;
  color: var(--gx-accent);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 4px;
}
.gx-linkbtn:hover:not(:disabled) { background: var(--gx-hover); }
.gx-linkbtn:disabled { opacity: .45; cursor: default; }

.gx-detail { display: flex; flex-direction: column; flex: none; height: var(--gx-detail-h, 38%); min-height: 180px; border: 1px solid var(--gx-border); border-radius: 10px; background: var(--gx-panel); overflow: hidden; }
.gx-detail-head { display: flex; align-items: center; gap: 8px; flex: none; height: calc(var(--gx-fs) * 2); padding: 0 10px; border-bottom: 1px solid var(--gx-border-soft); color: var(--gx-text-2); font-size: calc(var(--gx-fs) * 0.7857); font-weight: 600; }
.gx-detail-head .gx-hash { color: var(--gx-text-2); }
/* The reference button rides the header's own height instead of the generic
   .gx-btn box, so it lines up with the hash beside it and does not grow the
   header when the label is long. */
.gx-refbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  height: calc(var(--gx-fs) * 1.5714);
  padding: 0 7px;
  border: 1px solid var(--gx-border-soft);
  border-radius: 5px;
  background: transparent;
  color: var(--gx-text-2);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
}
.gx-refbtn:hover:not(:disabled) { background: var(--gx-hover); color: var(--gx-text); border-color: var(--gx-border); }
.gx-refbtn:disabled { opacity: .45; cursor: default; }
.gx-refbtn:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
.gx-detail-body { flex: 1; min-height: 0; overflow: auto; padding: 8px 10px 10px; box-sizing: border-box; }
.gx-detail-subject { font-size: calc(var(--gx-fs) * 0.9286); font-weight: 600; line-height: 1.4; word-break: break-word; }
.gx-detail-meta { display: flex; align-items: center; gap: 8px; margin-top: 4px; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.75); }
.gx-detail-meta .gx-author { max-width: none; }
.gx-parents { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
.gx-parents-label { color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7143); }
.gx-parent {
  border: 1px solid var(--gx-border);
  border-radius: 5px;
  background: transparent;
  color: var(--gx-text-2);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9091);
  padding: 1px 5px;
  cursor: pointer;
}
.gx-parent:hover { color: var(--gx-accent); border-color: color-mix(in srgb, var(--gx-accent) 45%, transparent); }
.gx-body-text { margin: 8px 0 0; padding: 6px 8px; border-radius: 6px; background: var(--gx-panel-2); color: var(--gx-text-2); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9545); line-height: 1.5; white-space: pre-wrap; word-break: break-word; }
.gx-detail-files { margin-top: 10px; }
.gx-detail-files-title { color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7143); letter-spacing: .02em; margin-bottom: 2px; }
.gx-detail-group { margin-top: 4px; }
.gx-detail-dir { color: var(--gx-caption); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9091); }
.gx-detail-file {
  display: grid;
  grid-template-columns: calc(var(--gx-fs-code) * 1.3636) minmax(0, 1fr) auto;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 2px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.gx-detail-file:hover { background: var(--gx-hover); }
.gx-detail-file:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
.gx-detail-file .gx-file-name { font-size: calc(var(--gx-fs) * 0.7857); }

/* The hover card portals out of .gx-root, so it declares the shared token block
   above and carries its own fixed frame; pointer-events none keeps it from ever
   sitting between the reader and the row that owns the click. */
.gx-preview {
  display: flex;
  flex-direction: column;
  width: min(420px, calc(100vw - 16px));
  max-height: min(420px, calc(100vh - 16px));
  z-index: 40;
  border: 1px solid var(--gx-border);
  border-radius: 8px;
  /* The card floats over other rows, so it must be opaque: a skin may publish
     layer-2 as a translucent ground colour, so the raised surface is restated
     at alpha 1 instead of trusting the token's alpha. Canvas is the system
     surface colour, which keeps the card solid on a host that publishes no
     layer-2 at all. */
  background: var(--gx-panel-2);
  background: rgb(from var(--gx-panel-2) r g b / 1);
  color: var(--gx-text);
  box-shadow: 0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent);
  overflow: hidden;
  font-family: var(--gx-font);
  font-size: calc(var(--gx-fs) * 0.7857);
  line-height: 1.45;
}
.gx-preview-head {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: none;
  height: calc(var(--gx-fs) * 1.8571);
  padding: 0 10px;
  border-bottom: 1px solid var(--gx-border-soft);
  background: var(--gx-panel);
}
.gx-preview-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.gx-preview-rev { margin-left: auto; flex: none; color: var(--gx-caption); font-family: var(--gx-mono); font-size: calc(var(--gx-fs-code) * 0.9091); }
.gx-preview-body { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; padding: 8px 10px; overflow: hidden; }
.gx-preview-text {
  margin: 0;
  flex: 1 1 auto;
  min-height: 0;
  color: var(--gx-text-2);
  font-family: var(--gx-mono);
  font-size: calc(var(--gx-fs-code) * 0.9545);
  line-height: 1.5;
  white-space: pre;
  overflow: hidden;
}
.gx-preview-note { flex: none; margin-top: 6px; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7143); }
/* A capped card can clip the fortieth line; fading the last rows tells the
   reader the text continues without pretending the card is the full file. */
.gx-preview[data-clipped="true"] .gx-preview-text {
  -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent);
  mask-image: linear-gradient(to bottom, #000 calc(100% - 22px), transparent);
}
.gx-preview-unavailable { display: flex; flex-direction: column; gap: 3px; color: var(--gx-text-2); }
.gx-preview-unavailable strong { color: var(--gx-text); font-size: calc(var(--gx-fs) * 0.8214); }

.gx-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  flex: 1;
  min-height: 120px;
  margin: 12px;
  padding: 18px;
  border: 1px dashed var(--gx-border);
  border-radius: 10px;
  color: var(--gx-text-2);
  text-align: center;
}
.gx-empty strong { color: var(--gx-text); font-size: calc(var(--gx-fs) * 0.9286); font-weight: 600; }
.gx-empty span { color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7857); max-width: 46ch; }
.gx-empty .gx-btn { margin-top: 4px; border-color: var(--gx-border); }
.gx-empty-inline { min-height: 80px; margin: 8px; padding: 10px; }
.gx-skeleton { padding: 12px; color: var(--gx-caption); font-size: calc(var(--gx-fs) * 0.7857); }

/* Session header branch action. It renders outside .gx-root, so it cannot use
   the panel variables above: every value is an alias token with a readable
   fallback, which keeps light and dark themes on the shell's own colours. */
.gx-branch-action, .gx-branch-panel {
  /* Outside .gx-root: the trigger lives in the session header and the panel
     portals to body, so neither inherits the root's font axes. */
  --gx-fs: var(--dsh-content-font-size, 14px);
  --gx-fs-code: var(--dsh-code-font-size, 11px);
}
.gx-branch-action { position: relative; display: inline-flex; align-items: center; }
.gx-branch-trigger {
  align-items: center;
  display: inline-flex;
  gap: 4px;
  min-height: calc(var(--gx-fs) * 2);
  max-width: min(320px, 40vw);
  padding: 3px 2px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: 0 0;
  color: var(--dsw-alias-label-tertiary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.8571);
  line-height: calc(var(--gx-fs) * 1.2857);
  cursor: pointer;
}
.gx-branch-trigger:hover,
.gx-branch-trigger:focus-visible,
.gx-branch-trigger[aria-expanded="true"] { color: var(--dsw-alias-label-primary, inherit); }
.gx-branch-trigger:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, currentColor); outline-offset: -2px; }
.gx-branch-icon, .gx-branch-chevron { flex: none; display: block; }
.gx-branch-chevron { transition: transform .12s; }
.gx-branch-trigger[aria-expanded="true"] .gx-branch-chevron { transform: rotate(180deg); }
.gx-branch-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* The worktree reading sits right after the name; the trigger's 4px gap is the
   separation, so the numbers keep their space even when the name ellipsizes.
   Zero sides are not rendered at all, which leaves +128 or \u221234 alone. */
.gx-branch-dirty {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  flex: none;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.gx-branch-add { color: var(--dsw-alias-state-success-primary, inherit); }
.gx-branch-del { color: var(--dsw-alias-state-error-primary, inherit); }
.gx-branch-dot { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); }

.gx-branch-panel {
  position: fixed;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 320px;
  max-width: min(420px, 100vw - 32px);
  max-height: min(420px, calc(100vh - 24px));
  padding: 4px;
  box-sizing: border-box;
  overflow: hidden;
  border-radius: var(--dsw-radius-lg, 10px);
  /* A popup is opaque: a frosted fill only reads as glass while the surface
     behind it is opaque, and a skin may publish the sidebar's fill as a
     translucent ground colour so its picture shows through the shell. The
     sidebar's own colour is therefore restated at alpha 1 (keeping the skin's
     hue), with a top-light gradient on top so the pane still reads as a raised
     sheet rather than a flat tint. A browser without relative-colour syntax
     drops the second declaration and keeps the first. */
  background-color: var(--dsw-specific-sidebar-fill, var(--dsw-menu-surface-fill, #f8f9fa));
  background-color: rgb(from var(--dsw-specific-sidebar-fill, var(--dsw-menu-surface-fill, #f8f9fa)) r g b / 1);
  background-image: linear-gradient(
    180deg,
    color-mix(in srgb, var(--dsw-alias-label-primary, #000) 4%, transparent),
    transparent 42%
  );
  box-shadow:
    var(--dsw-elevation-prominent, 0 8px 24px color-mix(in srgb, var(--dsw-alias-label-primary, currentColor) 16%, transparent)),
    inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary, #fff) 6%, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font-size: calc(var(--gx-fs) * 0.9286);
  line-height: 1.45;
}
.gx-branch-list { display: flex; flex-direction: column; gap: 0; min-width: 0; min-height: 0; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; }
/* The scope line names the worktree the switch lands in. The parent chain is
   the part that clips, so the repository or worktree name survives any width;
   the full path stays on the row's title. */
.gx-branch-scope {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  min-width: 0;
  padding: 4px 8px 5px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
  font-size: calc(var(--gx-fs) * 0.7857);
  line-height: calc(var(--gx-fs) * 1.1429);
}
.gx-branch-scope-label { flex: none; }
.gx-branch-scope-path { display: flex; flex: 1; min-width: 0; font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace; }
.gx-branch-scope-parent { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-branch-scope-name { flex: none; max-width: 70%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary, inherit); }
/* The search seat keeps the row's horizontal padding so the caret lines up with
   the names below; a single hairline separates it without adding a second
   surface inside the popover. */
.gx-branch-search {
  flex: none;
  width: 100%;
  height: calc(var(--gx-fs) * 2);
  padding: 4px 8px;
  box-sizing: border-box;
  border: 0;
  border-bottom: 1px solid var(--dsw-alias-border-l1, color-mix(in srgb, currentColor 10%, transparent));
  border-radius: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.9286);
  outline: none;
}
.gx-branch-search::placeholder { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); }
.gx-branch-search:focus-visible { border-bottom-color: var(--dsw-alias-link, var(--dsw-alias-state-business-primary, currentColor)); }
.gx-branch-row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  min-width: 0;
  min-height: calc(var(--gx-fs) * 2.1429);
  padding: 5px 8px;
  box-sizing: border-box;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.9286);
  text-align: left;
  cursor: pointer;
}
.gx-branch-row:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent)); }
/* The arrow-key cursor outlives the pointer leaving the row, so it reuses the
   hover wash instead of inventing a second selection colour. */
.gx-branch-row[data-active="true"]:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent)); }
.gx-branch-row:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, currentColor); outline-offset: -2px; }
.gx-branch-row[data-current="true"] { color: var(--dsw-alias-brand-primary, inherit); }
.gx-branch-row:disabled { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); opacity: .55; cursor: default; }
/* A disabled row only greys out, which reads as a rendering glitch; the tag
   names the reason without needing the title tooltip. */
.gx-branch-taken {
  flex: none;
  padding: 0 6px;
  border: 1px dashed color-mix(in srgb, currentColor 45%, transparent);
  border-radius: 999px;
  color: inherit;
  font-size: calc(var(--gx-fs) * 0.7143);
  line-height: calc(var(--gx-fs) * 1.0714);
  white-space: nowrap;
}
.gx-branch-row-name {
  flex: 1;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
}
.gx-branch-match { color: var(--dsw-alias-label-primary, inherit); font-weight: 500; }

/* The Workspace switch reuses the branch popover's solid surface and metrics:
   the two sit in the same header and open the same way, so a second visual
   language would read as a different kind of control. */
.gx-workspace-panel {
  position: fixed;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 320px;
  max-width: min(420px, 100vw - 32px);
  max-height: min(420px, calc(100vh - 24px));
  padding: 4px;
  box-sizing: border-box;
  overflow: hidden;
  border-radius: var(--dsw-radius-lg, 10px);
  background-color: var(--dsw-specific-sidebar-fill, var(--dsw-menu-surface-fill, #f8f9fa));
  background-color: rgb(from var(--dsw-specific-sidebar-fill, var(--dsw-menu-surface-fill, #f8f9fa)) r g b / 1);
  background-image: linear-gradient(
    180deg,
    color-mix(in srgb, var(--dsw-alias-label-primary, #000) 4%, transparent),
    transparent 42%
  );
  box-shadow:
    var(--dsw-elevation-prominent, 0 8px 24px color-mix(in srgb, var(--dsw-alias-label-primary, currentColor) 16%, transparent)),
    inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary, #fff) 6%, transparent);
  color: var(--dsw-alias-label-primary, inherit);
  font-size: calc(var(--gx-fs) * 0.9286);
  line-height: 1.45;
}
.gx-workspace-search {
  flex: none;
  width: 100%;
  height: calc(var(--gx-fs) * 2);
  padding: 4px 8px;
  box-sizing: border-box;
  border: 0;
  border-bottom: 1px solid var(--dsw-alias-border-l1, color-mix(in srgb, currentColor 10%, transparent));
  border-radius: 0;
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.9286);
  outline: none;
}
.gx-workspace-search::placeholder { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); }
.gx-workspace-search:focus-visible { border-bottom-color: var(--dsw-alias-link, var(--dsw-alias-state-business-primary, currentColor)); }
.gx-workspace-list { display: flex; flex-direction: column; gap: 0; min-width: 0; min-height: 0; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.gx-workspace-row {
  display: flex;
  flex-direction: column;
  gap: 1px;
  width: 100%;
  min-width: 0;
  padding: 5px 8px;
  box-sizing: border-box;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.9286);
  text-align: left;
  cursor: pointer;
}
.gx-workspace-row:hover { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent)); }
/* The arrow-key cursor outlives the pointer leaving the row, so it reuses the
   hover wash instead of inventing a second selection colour. */
.gx-workspace-row[data-active="true"] { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent)); }
.gx-workspace-row:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, currentColor); outline-offset: -2px; }
.gx-workspace-row[data-current="true"] .gx-workspace-row-title { color: var(--dsw-alias-brand-primary, inherit); }
.gx-workspace-row-title {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}
.gx-workspace-row-path {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  font-size: calc(var(--gx-fs-code) * 0.9091);
}
.gx-workspace-empty {
  padding: 8px;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
  font-size: calc(var(--gx-fs) * 0.8571);
}
.gx-workspace-failure {
  flex: none;
  padding: 4px 8px;
  color: var(--dsw-alias-state-error-primary, inherit);
  font-size: calc(var(--gx-fs) * 0.8571);
}
.gx-branch-tag {
  flex: none;
  padding: 0 6px;
  border: 1px solid color-mix(in srgb, currentColor 40%, transparent);
  border-radius: 999px;
  color: inherit;
  font-size: calc(var(--gx-fs) * 0.7143);
  line-height: calc(var(--gx-fs) * 1.0714);
  opacity: .85;
}
/* The automatic stash can leave changes parked when applying them back hit a
   conflict. This notice owns the top of the popover until it closes, and the
   git stderr summary wraps underneath instead of widening the panel. */
.gx-branch-warning {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: none;
  margin-bottom: 2px;
  padding: 5px 8px;
  border-radius: var(--dsw-radius-md, 8px);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, currentColor) 12%, transparent);
  color: var(--dsw-alias-state-warn-primary, currentColor);
  font-size: calc(var(--gx-fs) * 0.8571);
}
.gx-branch-warning-text { font-weight: 500; }
.gx-branch-warning-detail {
  word-break: break-word;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  font-size: var(--gx-fs-code);
}
.gx-branch-error {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  margin-bottom: 2px;
  padding: 5px 8px;
  border-radius: var(--dsw-radius-md, 8px);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, currentColor) 12%, transparent);
  color: var(--dsw-alias-state-error-primary, currentColor);
  font-size: calc(var(--gx-fs) * 0.8571);
}
.gx-branch-error-text { flex: 1; min-width: 0; word-break: break-word; }
.gx-branch-retry {
  flex: none;
  padding: 1px 6px;
  border: 1px solid color-mix(in srgb, currentColor 45%, transparent);
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: calc(var(--gx-fs) * 0.7857);
  cursor: pointer;
}
.gx-branch-retry:hover { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 10%, transparent)); }
.gx-branch-hint { padding: 8px 9px; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); font-size: calc(var(--gx-fs) * 0.8571); }
.gx-branch-nomatch { padding: 12px 9px; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit)); font-size: calc(var(--gx-fs) * 0.8571); text-align: center; }


@media (max-width: 720px) {
  .gx-body { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(140px, 34%) minmax(0, 1fr); }
  /* Stacked columns have no horizontal split to resize, so the handle and any
     persisted width (this rule wins the cascade over the variable) both go
     inert. */
  .gx-pane-handle { display: none; }
  /* The author column leaves the row and the header together: dropping it from
     one template only would shift every later label off its cells. */
  .gx-author, .gx-colhead-author { display: none; }
  .gx-row, .gx-colhead {
    grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-hash, 68px);
  }
}
`;function zn(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${On}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=On,n.textContent=Eo,e.head.appendChild(n),()=>{n.remove()}}var _n="lionad.git",Mo="@",Dt=60;function Lo(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=Dt)return t;let n=t.slice(0,Dt),r=n.lastIndexOf(" ");return`${(r>Dt*.75?n.slice(0,r):n).trimEnd()}\u2026`}function Io(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function $n(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function No(e,t,n){return{hash:e.hash,subject:Lo(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:Io(e.time),short:t}}function Bn(e,t,n=[]){let r=No(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:$n(r),ref:JSON.stringify(r)}}function Po(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:$n({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function Ho(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function Vn(e,t){let n={source:_n,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function Kn(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function jn(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,a=i?.request,l=i?.take,u=t.openViewOrSwitch,c=t.currentSessionId;return{openView:typeof r=="function"?(g,f,d)=>r.call(n,g,f,d)===!0:typeof o=="function"?(g,f,d)=>o.call(t,f,d):void 0,requestFocus:typeof a=="function"?(g,f)=>{a.call(i,g,f)}:void 0,takeFocus:typeof l=="function"?g=>{l.call(i,g)}:void 0,openViewOrSwitch:typeof u=="function"?(g,f)=>u.call(t,g,f):void 0,currentSessionId:typeof c=="function"?()=>c.call(t):void 0}}function Do(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function Fo(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function Ao(e,t,n){let r=Fo(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Re,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Re,i),e.openViewOrSwitch?.(Re)?.opened===!0?!0:(e.takeFocus?.(Re),!1)):e.openViewOrSwitch?.(Re,i)?.focused===!0}function Wo(e=()=>({})){return{trigger:Mo,name:_n,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Ho,async serialize(t){return Po(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=Do(t)??o.currentSessionId?.();return Ao(o,i,r)}catch{return!1}}}}function Go(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function qn(e,t){let n=Wo(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],a=>{a.effect(()=>(r=a.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let a=e.get?.("inputTriggers");if(Go(a))return r=a.registerSource(n),i}catch{}return i}var x=require("react");var Q=require("react");function Un(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(a=>a.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var q=require("react/jsx-runtime");function We(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function Oo(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function zo(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function _o(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function $o({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,q.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,q.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function Jn({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:a}){let l=(0,Q.useRef)(null),u=(0,Q.useRef)(null),[c,g]=(0,Q.useState)(()=>a?.query??""),f=(0,Q.useMemo)(()=>Un(e,c),[e,c]),d=(0,Q.useMemo)(()=>Oo(f),[f]),T=(0,Q.useMemo)(()=>d.map(We),[d]),C=e.reduce((y,m)=>y+m.files.length,0),K=(0,Q.useMemo)(()=>f.reduce((y,m)=>y+m.files.length,0),[f]),M=c.trim()!=="",[L,I]=(0,Q.useState)(()=>a?.cursor),k=(0,Q.useMemo)(()=>L===void 0?-1:T.indexOf(L),[L,T]),D=(0,Q.useCallback)(y=>{a!==void 0&&(y===void 0?delete a.cursor:a.cursor=y),I(y)},[a]),ce=(0,Q.useRef)(0);(0,Q.useEffect)(()=>{k>=0&&(ce.current=k)},[k]);let Z=(0,Q.useRef)(d);Z.current=d;let W=(0,Q.useRef)(!1);(0,Q.useEffect)(()=>{if(!o||W.current)return;if(W.current=!0,i(),k>=0){_o(u.current,k);return}zo(l.current);let y=Z.current.find(m=>m.kind==="file");y!==void 0&&D(We(y))},[o,k,i]);let G=(0,Q.useRef)(a?.scrollTop);(0,Q.useEffect)(()=>{let y=u.current,m=G.current;y===null||m===void 0||(G.current=void 0,y.scrollTop=m)},[]),(0,Q.useEffect)(()=>{if(L===void 0||k>=0||d.length===0)return;let y=d[Math.min(ce.current,d.length-1)];y!==void 0&&D(We(y))},[k,L,d]);let re=(0,Q.useCallback)(y=>{let m=T[y];m!==void 0&&(D(m),u.current?.focus({preventScroll:!0}))},[T]);(0,Q.useEffect)(()=>{if(k<0)return;u.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[k,L]);let ee=(0,Q.useCallback)(y=>{let m=st({key:y.key,composing:y.nativeEvent.isComposing,alt:y.altKey,ctrl:y.ctrlKey,meta:y.metaKey,shift:y.shiftKey});if(m===null)return;if(y.preventDefault(),m==="activate"){let w=k<0?void 0:d[k];w?.kind==="file"&&!w.file.isDirectory&&r(w.file.path,1);return}let oe=u.current?.clientHeight??480,B=u.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,le=lt(k<0?void 0:k,m,d.length,at(oe,B));le!==void 0&&re(le)},[k,re,r,d]);return(0,q.jsxs)("section",{ref:l,className:"gx-pane","data-testid":"git-changes",children:[(0,q.jsxs)("header",{className:"gx-pane-head",children:[(0,q.jsx)("span",{children:n("changes.title")}),(0,q.jsx)("span",{className:"gx-count",children:M?`${String(K)} / ${String(C)}`:C}),(0,q.jsx)("span",{className:"gx-spacer"}),(0,q.jsx)("input",{className:"gx-filter",type:"search",value:c,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:y=>{let m=y.currentTarget.value;a!==void 0&&(m===""?delete a.query:a.query=m),g(m)}})]}),(0,q.jsx)("div",{className:"gx-scroll",ref:u,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:ee,onScroll:y=>{a!==void 0&&(a.scrollTop=y.currentTarget.scrollTop)},children:C===0?(0,q.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,q.jsx)("strong",{children:n("changes.empty")})}):d.length===0?(0,q.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,q.jsx)("strong",{children:n("changes.noMatch")})}):d.map(y=>y.kind==="group"?(0,q.jsxs)("div",{className:"gx-group-head","data-cursor":We(y)===L?"true":"false",children:[(0,q.jsx)("span",{className:"gx-group-dir",children:y.dir===""?n("changes.root"):y.dir}),(0,q.jsx)("span",{className:"gx-count",children:y.count})]},We(y)):(0,q.jsxs)("button",{type:"button",className:"gx-file","data-status":y.file.status,"data-directory":y.file.isDirectory?"true":"false","data-renamed":y.file.origPath===void 0?"false":"true","data-cursor":We(y)===L?"true":"false","data-testid":"git-change-file",title:y.file.isDirectory?`${n(`status.${y.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${y.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{D(We(y)),u.current?.focus({preventScroll:!0}),y.file.isDirectory||r(y.file.path,1)},children:[(0,q.jsx)("span",{className:"gx-badge","data-status":y.file.status,children:ze(y.file.status)}),(0,q.jsxs)("span",{className:"gx-file-name",children:[Ne(y.file.path),y.file.origPath===void 0?null:(0,q.jsx)("span",{className:"gx-file-orig",children:Ne(y.file.origPath)})]}),(0,q.jsx)("span",{className:"gx-file-stats",children:(0,q.jsx)($o,{stat:t.get(y.file.path)})})]},We(y)))})]})}var J=require("react"),Xn=require("react-dom");var v=require("react/jsx-runtime"),Bo=200,Vo=40,Ko=24,jo=7;function qo({additions:e,deletions:t}){return e===null&&t===null?(0,v.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,v.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Uo(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function Jo({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,v.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,v.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,v.jsx)("strong",{children:t("preview.unavailable")}),(0,v.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,v.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,v.jsx)("strong",{children:t("preview.unavailable")}),(0,v.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,v.jsxs)(v.Fragment,{children:[r.text===""?(0,v.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,v.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,v.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,v.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function Xo({preview:e,hash:t,t:n}){let r=(0,J.useRef)(null),o=(0,J.useRef)(null),[i,a]=(0,J.useState)(null),[l,u]=(0,J.useState)(!1);return(0,J.useLayoutEffect)(()=>{let c=r.current;if(c===null)return;let g=c.getBoundingClientRect();a(Gn(e.anchor,{width:g.width,height:g.height},{width:window.innerWidth,height:window.innerHeight}));let f=o.current;u(f!==null&&f.scrollHeight>f.clientHeight+1)},[e]),typeof document>"u"?null:(0,Xn.createPortal)((0,v.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":l?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,v.jsxs)("div",{className:"gx-preview-head",children:[(0,v.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:ze(e.file.status)}),(0,v.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:Ne(e.file.path)}),(0,v.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,jo)} \xB7 ${n("preview.revision")}`})]}),(0,v.jsx)("div",{className:"gx-preview-body",children:(0,v.jsx)(Jo,{preview:e,t:n,textRef:o})})]}),document.body)}function Yn({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:a,onReviewCommit:l,refs:u,inputActions:c,phase:g,sourceAvailable:f,onReference:d}){let[T,C]=(0,J.useState)({kind:"idle"}),[K,M]=(0,J.useState)(0),L=(0,J.useRef)(new Map),I=(0,J.useRef)(!1),[k,D]=(0,J.useState)({kind:"idle"}),ce=(0,J.useRef)(Wn(Ko)),Z=(0,J.useRef)(void 0),W=(0,J.useRef)(void 0),G=(0,J.useRef)(void 0),re=(0,J.useRef)(null),ee=(0,J.useCallback)(()=>{Z.current=void 0,W.current!==void 0&&(window.clearTimeout(W.current),W.current=void 0),G.current?.abort(),G.current=void 0,D(w=>w.kind==="idle"?w:{kind:"idle"})},[]),y=(0,J.useCallback)((w,P)=>{if(ee(),t===void 0)return;let te=P.getBoundingClientRect(),j={left:te.left,top:te.top,right:te.right,bottom:te.bottom},U=An(t,w.path);Z.current=U,W.current=window.setTimeout(()=>{if(W.current=void 0,Z.current!==U)return;let de=ce.current.get(U);if(de!==void 0){D({kind:"ready",file:w,anchor:j,page:de});return}if(e===void 0||n===void 0||typeof n.show!="function"){D({kind:"unavailable",file:w,anchor:j,message:r("preview.noService")});return}let S=new AbortController;G.current=S,D({kind:"loading",file:w,anchor:j}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:w.path,offset:1,limit:Vo},S.signal)).then(ne=>{if(S.signal.aborted||Z.current!==U)return;let fe=Le(ne);if(!fe.ok){D({kind:"unavailable",file:w,anchor:j,message:fe.message});return}let he=fe.result;if(!he.ok){D({kind:"unavailable",file:w,anchor:j,message:Uo(he.error.code,he.error.message,r)});return}ce.current.set(U,he.page),D({kind:"ready",file:w,anchor:j,page:he.page})}).catch(ne=>{S.signal.aborted||Z.current!==U||D({kind:"unavailable",file:w,anchor:j,message:Ie(ne)})}).finally(()=>{G.current===S&&(G.current=void 0)})},Bo)},[ee,t,n,e,r]);(0,J.useEffect)(()=>{if(t===void 0){C({kind:"idle"});return}let w=L.current.get(t);if(w!==void 0){C({kind:"ready",detail:w});return}if(n===void 0||e===void 0){C({kind:"failed",message:r("state.noService.description")});return}let P=!0;return C({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(te=>{if(!P)return;let j=Le(te);if(!j.ok){C({kind:"failed",message:j.message});return}let U=j.result;U.ok?(L.current.set(t,U.detail),C({kind:"ready",detail:U.detail})):C({kind:"failed",message:U.error.message===""?U.error.code:U.error.message})}).catch(te=>{P&&C({kind:"failed",message:Ie(te)})}),()=>{P=!1}},[t,n,e,K,r]),(0,J.useEffect)(()=>{if(k.kind==="idle")return;let w=P=>{P.key==="Escape"&&ee()};return document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)},[k.kind,ee]),(0,J.useEffect)(()=>{let w=re.current;if(w===null)return;let P=()=>ee();return w.addEventListener("scroll",P,{passive:!0}),()=>w.removeEventListener("scroll",P)},[ee]),(0,J.useEffect)(()=>{ee()},[t,K,e,n,ee]),(0,J.useEffect)(()=>()=>{Z.current=void 0,W.current!==void 0&&window.clearTimeout(W.current),G.current?.abort()},[]);let m=ct(T.kind==="ready"?T.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),oe=Kn({sessionId:e,hasComposer:c!==void 0&&typeof c.captureInsertion=="function",phase:g,sourceAvailable:f===!0}),E=oe.enabled&&T.kind==="ready"&&d!==void 0,B=oe.enabled?T.kind==="ready"?void 0:r("detail.empty"):r(oe.reasonKey),le=()=>{if(!(!E||I.current||T.kind!=="ready"||d===void 0)){I.current=!0;try{d(Bn(T.detail,m.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{I.current=!1}}};return(0,v.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,v.jsxs)("header",{className:"gx-detail-head",children:[(0,v.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,v.jsx)("span",{className:"gx-hash",children:m.shortHash}),(0,v.jsx)("span",{className:"gx-spacer",style:{flex:1}}),a===void 0||t===void 0?null:(0,v.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>a(t),children:r("compare.action")}),l===void 0||t===void 0?null:(0,v.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>l(t),children:r("review.action")}),(0,v.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!E,"aria-disabled":!E,title:B??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:le,children:r("reference.action")})]}),(0,v.jsx)("div",{className:"gx-detail-body",ref:re,children:T.kind==="idle"?(0,v.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):T.kind==="loading"?(0,v.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):T.kind==="failed"?(0,v.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,v.jsx)("strong",{children:r("detail.failed")}),(0,v.jsx)("span",{children:T.message}),(0,v.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>M(w=>w+1),children:r("action.retry")})]}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("div",{className:"gx-detail-subject",children:T.detail.subject}),(0,v.jsxs)("div",{className:"gx-detail-meta",children:[(0,v.jsx)("span",{className:"gx-author",children:T.detail.author}),(0,v.jsx)("span",{children:m.relative}),(0,v.jsx)("span",{title:new Date(T.detail.time*1e3).toLocaleString(),children:new Date(T.detail.time*1e3).toLocaleDateString()})]}),(0,v.jsxs)("div",{className:"gx-parents",children:[(0,v.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),T.detail.parents.length===0?(0,v.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):T.detail.parents.map(w=>(0,v.jsx)("button",{type:"button",className:"gx-parent",title:w,onClick:()=>o(w),children:w.slice(0,7)},w))]}),T.detail.body===""?null:(0,v.jsx)("pre",{className:"gx-body-text",children:T.detail.body}),(0,v.jsxs)("div",{className:"gx-detail-files",children:[(0,v.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(T.detail.files.length)}`}),T.detail.files.length===0?(0,v.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):Pt(T.detail.files).map(w=>(0,v.jsxs)("div",{className:"gx-detail-group",children:[(0,v.jsx)("div",{className:"gx-detail-dir",children:w.dir===""?r("changes.root"):w.dir}),w.files.map(P=>(0,v.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:P.path,onClick:()=>i?.(P.path),onMouseEnter:te=>y(P,te.currentTarget),onMouseLeave:ee,children:[(0,v.jsx)("span",{className:"gx-badge","data-status":P.status,children:ze(P.status)}),(0,v.jsxs)("span",{className:"gx-file-name",children:[Ne(P.path),P.origPath===void 0?null:(0,v.jsx)("span",{className:"gx-file-orig",children:Ne(P.origPath)})]}),(0,v.jsx)("span",{className:"gx-file-stats",children:(0,v.jsx)(qo,{additions:P.additions,deletions:P.deletions})})]},P.path))]},w.dir===""?".":w.dir))]})]})}),k.kind==="idle"?null:(0,v.jsx)(Xo,{preview:k,hash:t??"",t:r})]})}var X=require("react/jsx-runtime");function Yo(e,t){let n=0,r=0,o=0;for(let i of e)for(let a of i.files){let l=t.get(a.path);l!==void 0&&(n+=l.additions??0,r+=l.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function Qn({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((a,l)=>a+l.files.length,0),i=Yo(e,t);return(0,X.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,X.jsxs)("header",{className:"gx-detail-head",children:[(0,X.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,X.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,X.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,X.jsxs)("span",{className:"gx-detail-stats",children:[(0,X.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,X.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,X.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(a=>(0,X.jsxs)("div",{className:"gx-detail-group",children:[(0,X.jsxs)("div",{className:"gx-group-head",children:[(0,X.jsx)("span",{className:"gx-group-dir",children:a.dir===""?n("changes.root"):a.dir}),(0,X.jsx)("span",{className:"gx-count",children:a.files.length})]}),a.files.map(l=>(0,X.jsxs)("button",{type:"button",className:"gx-file","data-status":l.status,"data-directory":l.isDirectory?"true":"false","data-testid":"git-change-file",title:l.isDirectory?`${n(`status.${l.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${l.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{l.isDirectory||r(l.path,1)},children:[(0,X.jsx)("span",{className:"gx-badge","data-status":l.status,children:ze(l.status)}),(0,X.jsxs)("span",{className:"gx-file-name",children:[Ne(l.path),l.origPath===void 0?null:(0,X.jsx)("span",{className:"gx-file-orig",children:Ne(l.origPath)})]}),(0,X.jsx)("span",{className:"gx-file-stats",children:(0,X.jsx)(Qo,{stat:t.get(l.path)})})]},l.path))]},a.dir))})]})}function Qo({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,X.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,X.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var _=require("react");function Zn(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var je=require("react/jsx-runtime");function er(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function tr({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,a=n/2,l=e.segments.map((u,c)=>{let g=i(u.from),f=i(u.to),d=u.kind==="pass"?`M ${String(g)} 0 L ${String(f)} ${String(n)}`:u.kind==="into"?`M ${String(g)} 0 C ${String(g)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(a)}`:`M ${String(g)} ${String(a)} C ${String(g)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(n)}`;return(0,je.jsx)("path",{d,fill:"none",stroke:er(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(c)}`)});return(0,je.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[l,(0,je.jsx)("circle",{cx:i(e.lane),cy:a,r:e.merge?4:3.2,fill:er(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var Ft="git-explorer.leftColumnWidth";function At(e){return Math.min(560,Math.max(240,e))}function rr(e){if(e==null)return null;let t;try{t=e.getItem(Ft)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function pt(e,t){let n=Math.round(At(t));if(e!=null)try{e.setItem(Ft,String(n))}catch{}return n}function or(e){if(e!=null)try{e.removeItem(Ft)}catch{}}function qe(e,t){return Math.round(e)===Math.round(t)}var nr=16;function ir(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-nr};case"ArrowRight":return{kind:"nudge",delta:nr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var Ue=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],Gt="git-explorer.historyColumns",ar=16,Pe={time:84,author:96,hash:68};function sr(e){return Ue.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function Ot(e,t){let n=sr(e);return Math.min(n.max,Math.max(n.min,t))}function Wt(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=sr(t);return n<r.min||n>r.max?null:n}function Zo(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function zt(e){if(e==null)return Pe;let t;try{t=e.getItem(Gt)}catch{return Pe}if(t===null)return Pe;let n=Zo(t);return n===null?Pe:{time:Wt(n,"time")??Pe.time,author:Wt(n,"author")??Pe.author,hash:Wt(n,"hash")??Pe.hash}}function ei(e,t){if(e==null)return;let n={};for(let r of Ue){let o=t[r.id];o!==Pe[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(Gt):e.setItem(Gt,JSON.stringify(n))}catch{}}function ft(e,t,n){let r=Math.round(Ot(t,n)),o={...zt(e),[t]:r};return ei(e,o),o}function lr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-ar};case"ArrowRight":return{kind:"nudge",delta:ar};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function cr(e,t){return qe(e,t)}var R=require("react/jsx-runtime");var ti=12,we="uncommitted";function ni(e,t,n,r){if(e===void 0)return;if(e===we)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function _t(e){return Math.min(116,Math.max(36,e*12))}function ri(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function oi({commit:e,row:t,laneCount:n,rowHeight:r,top:o,selected:i,head:a,cursor:l,onSelect:u}){return(0,R.jsxs)("button",{type:"button",className:"gx-row",style:{top:o},"data-selected":i?"true":"false","data-head":a?"true":"false","data-cursor":l?"true":"false","data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>u(e.hash),children:[t===void 0?(0,R.jsx)("span",{className:"gx-graph",style:{width:_t(n)}}):(0,R.jsx)(tr,{row:t,laneCount:n,height:r}),(0,R.jsxs)("span",{className:"gx-subject",children:[(0,R.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(c=>(0,R.jsxs)("span",{className:"gx-ref","data-kind":c.kind,children:[(0,R.jsx)("span",{className:"gx-ref-name",children:Zn(c.name)}),(0,R.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:c.name})]},`${c.kind}:${c.name}`))}),(0,R.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,R.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:Ht(e.time)}),(0,R.jsx)("span",{className:"gx-author",children:e.author}),(0,R.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function ii({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:a,onSelect:l}){let u=_t(t),g=u/Math.max(1,t)/2,f=0,d=0,T=0;for(let C of e.groups)for(let K of C.files){let M=e.stats.get(K.path);M!==void 0&&(f+=M.additions??0,d+=M.deletions??0,T+=1)}return(0,R.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:a("uncommitted.hint"),"aria-label":a("uncommitted.hint"),onClick:l,children:[(0,R.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,R.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:g,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,R.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,R.jsx)("span",{className:"gx-subject-text",children:`${a("uncommitted.label")} (${String(e.fileCount)})`})}),(0,R.jsx)("span",{className:"gx-time",children:T===0?null:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("span",{className:"gx-add",children:`+${String(f)}`})," ",(0,R.jsx)("span",{className:"gx-del",children:`-${String(d)}`})]})}),(0,R.jsx)("span",{className:"gx-author"}),(0,R.jsx)("span",{className:"gx-hash"})]})}var ai=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function si({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:a,onReset:l}){let u=c=>Ue.find(g=>g.id===c);return(0,R.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:ai.map(c=>{let g=c.id==="graph"||c.id==="subject"?void 0:u(c.id);return(0,R.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${c.id}`,children:[(0,R.jsx)("span",{className:"gx-colhead-label",children:n(c.key)}),g===void 0?null:(0,R.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(c.key)}`,"aria-valuemin":g.min,"aria-valuemax":g.max,"aria-valuenow":e[g.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${g.id}`,onPointerDown:f=>r(g.id,f),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:f=>a(g.id,f),onDoubleClick:()=>l(g.id)})]},c.id)})})}function dr(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:a,loadingMore:l,loadError:u,searching:c,search:g,t:f,onSelect:d,onLoadMore:T,onSearch:C,onSelectUncommitted:K,memory:M}=e,L=(0,_.useRef)(null),[I,k]=(0,_.useState)(0),[D,ce]=(0,_.useState)(0),Z=(0,_.useRef)(!1),[W]=(0,_.useState)(()=>e.columnStorage===void 0?ri():e.columnStorage),[G,re]=(0,_.useState)(()=>zt(W)),[ee,y]=(0,_.useState)(0),m=an(Pn),oe=(0,_.useRef)(null),[E,B]=(0,_.useState)(void 0),le=e.workingTree,w=le!==void 0&&le.fileCount>0,P=w?1:0,te=t.length+P,j=r===void 0?-1:r===we?w?0:-1:t.findIndex(h=>h.hash===r)+(w?1:0),U=E===void 0?void 0:E<P?we:t[E-P]?.hash,de=(0,_.useRef)(void 0),S=(0,_.useCallback)(h=>{if(M!==void 0){let b=h===void 0?void 0:h<P?we:t[h-P]?.hash;b===void 0?delete M.cursor:M.cursor=b}B(h)},[M,t,P]),ne=(0,_.useRef)(M?.cursor),fe=(0,_.useRef)(M?.scrollTop);(0,_.useEffect)(()=>{if(ne.current===void 0)return;if(E!==void 0){ne.current=void 0;return}let h=ni(ne.current,t,w,P);h!==void 0&&(ne.current=void 0,S(h))},[t,E,w,P]),(0,_.useEffect)(()=>{let h=L.current,b=fe.current;h===null||b===void 0||(fe.current=void 0,h.scrollTop=b,k(h.scrollTop))},[]),(0,_.useEffect)(()=>{let h=L.current;if(h===null)return;let b=()=>{ce(h.clientHeight),y(Math.max(0,h.offsetWidth-h.clientWidth))};if(b(),typeof ResizeObserver>"u")return;let ie=new ResizeObserver(b);return ie.observe(h),()=>ie.disconnect()},[t.length]),(0,_.useEffect)(()=>{l||(Z.current=!1)},[l]);let he=(0,_.useCallback)(()=>{!a||l||Z.current||(Z.current=!0,T())},[a,l,T]),Fe=h=>{let b=h.currentTarget;k(b.scrollTop),M!==void 0&&(M.scrollTop=b.scrollTop),b.scrollTop+b.clientHeight>=b.scrollHeight-160&&he()};(0,_.useEffect)(()=>{let h=U;if(h===void 0)return;let b=h===we?w?0:-1:t.findIndex(ie=>ie.hash===h)+P;b!==E&&b>=0?S(b):b<0&&S(void 0)},[t,E,U,w,P]),(0,_.useEffect)(()=>{let h=de.current!==r;de.current=r,!(!h||E===void 0||r===void 0)&&j>=0&&j!==E&&S(j)},[r,t,E,j]),(0,_.useEffect)(()=>{if(E===void 0)return;let h=L.current;if(h===null)return;let b=Hn({scrollTop:h.scrollTop,viewport:h.clientHeight===0?480:h.clientHeight,rowHeight:m,index:E,rowCount:te});b!==h.scrollTop&&(h.scrollTop=b,k(b),M!==void 0&&(M.scrollTop=b))},[E,te,m,M]),(0,_.useEffect)(()=>{if(E===void 0)return;let h=E-P;h<0||!Rn(h,t.length,ti)||he()},[E,t.length,he,P]);let He=(0,_.useCallback)(h=>{let b=st({key:h.key,composing:h.nativeEvent.isComposing,alt:h.altKey,ctrl:h.ctrlKey,meta:h.metaKey,shift:h.shiftKey});if(b===null)return;h.preventDefault();let ie=E??(j>=0?j:void 0),ae=lt(ie,b,te,at(D===0?480:D,m));if(ae===void 0)return;if(S(ae),ae===0&&w){K?.();return}let Ee=t[ae-P];Ee!==void 0&&d(Ee.hash)},[t,E,w,D,d,K,te,m,P,j]),V=ut(Array.from({length:te},(h,b)=>b),{scrollTop:I,height:D===0?480:D,rowHeight:m}),ye=Math.max(1,Fn(n)),Te=(0,_.useCallback)((h,b)=>{if(!(b.button!==0||oe.current!==null)){b.preventDefault(),b.stopPropagation();try{b.currentTarget.setPointerCapture(b.pointerId)}catch{return}oe.current={pointerId:b.pointerId,startX:b.clientX,baseWidth:G[h],restWidth:G[h],id:h},document.body.classList.add("gx-col-resizing")}},[G]),Ge=(0,_.useCallback)(h=>{let b=oe.current;if(b===null||b.pointerId!==h.pointerId)return;let ie=Ot(b.id,b.baseWidth+h.clientX-b.startX);re(ae=>({...ae,[b.id]:ie}))},[]),Se=(0,_.useCallback)(h=>{let b=oe.current;if(b===null||b.pointerId!==h.pointerId)return;oe.current=null,document.body.classList.remove("gx-col-resizing");try{h.currentTarget.releasePointerCapture(h.pointerId)}catch{}let ie=b.baseWidth+h.clientX-b.startX;if(cr(ie,b.baseWidth)){re(ae=>({...ae,[b.id]:b.restWidth}));return}re(ft(W,b.id,ie))},[W]),ge=(0,_.useCallback)(h=>{re(ft(W,h,Pe[h]))},[W]),F=(0,_.useCallback)((h,b)=>{if(b.nativeEvent.isComposing)return;let ie=lr(b.key,b.altKey||b.ctrlKey||b.metaKey||b.shiftKey);if(ie===null)return;if(b.preventDefault(),b.stopPropagation(),ie.kind==="reset"){ge(h);return}let ae=Ue.find(yt=>yt.id===h);if(ae===void 0)return;let Ee=ie.kind==="nudge"?G[h]+ie.delta:ie.kind==="min"?ae.min:ae.max;re(ft(W,h,Ee))},[ge,W,G]),ue=(0,_.useMemo)(()=>({"--gx-col-graph":`${String(_t(ye))}px`,"--gx-col-time":`${String(G.time)}px`,"--gx-col-author":`${String(G.author)}px`,"--gx-col-hash":`${String(G.hash)}px`,"--gx-row-h":`${String(m)}px`}),[ye,m,G]),Y=g.trim()!=="",Ce=Y?f("history.noMatch"):e.emptyTitle??f("history.empty"),Oe=Y?void 0:e.emptyDescription;return(0,R.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:ue,children:[(0,R.jsxs)("header",{className:"gx-pane-head",children:[(0,R.jsx)("span",{children:f("history.title")}),(0,R.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,R.jsx)("span",{className:"gx-spacer"}),(0,R.jsx)("input",{className:"gx-filter",type:"search",value:g,spellCheck:!1,placeholder:f("history.search"),"aria-label":f("history.search"),"data-testid":"gx-history-search",onChange:h=>C(h.currentTarget.value)})]}),t.length===0&&!(w&&!Y)?(0,R.jsxs)("div",{className:"gx-empty",children:[(0,R.jsx)("strong",{children:Ce}),Oe===void 0?null:(0,R.jsx)("span",{children:Oe}),e.onRetry===void 0?null:(0,R.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??f("action.retry")})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(si,{widths:G,gutter:ee,t:f,onPointerDown:Te,onPointerMove:Ge,onPointerEnd:Se,onKeyDown:F,onReset:ge}),(0,R.jsx)("div",{className:"gx-scroll",ref:L,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:Fe,onKeyDown:He,children:(0,R.jsx)("div",{className:"gx-vlist",style:{height:te*m},children:V.rows.map(h=>{let b=h*m;if(h===0&&w&&le!==void 0)return(0,R.jsx)(ii,{summary:le,laneCount:ye,rowHeight:m,top:b,selected:r===we,cursor:E===0,t:f,onSelect:()=>{S(0),K?.()}},"uncommitted");let ie=h-P,ae=t[ie];return ae===void 0?null:(0,R.jsx)(oi,{commit:ae,row:n[ie],laneCount:ye,rowHeight:m,top:b,selected:ae.hash===r,head:ae.hash===o,cursor:h===E,onSelect:Ee=>{S(h),d(Ee)}},ae.hash)})})})]}),(0,R.jsxs)("footer",{className:"gx-loadbar",children:[(0,R.jsx)("span",{children:`${f("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,R.jsx)("span",{className:"gx-del",children:u}),c?(0,R.jsx)("span",{className:"gx-search-status",children:f("history.searching")}):null,(0,R.jsx)("span",{className:"gx-spacer"}),a?(0,R.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:l,onClick:he,children:f(l?"history.loading":"history.loadMore")}):(0,R.jsx)("span",{children:t.length===0?"":f("history.noMore")})]})]})}function $t(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function ur(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var Bt="git-explorer.detailHeight";function pr(e){return Math.min(88,Math.max(6,e))}function _e(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function Je(e,t){let n=t>0?t:600;return pr(Math.round(e/n*1e3)/10)}function fr(e,t){let n=t>0?t:600;return e/100*n}function hr(e){if(e==null)return null;let t;try{t=e.getItem(Bt)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function ht(e,t){let n=Math.round(pr(t)*10)/10;if(e!=null)try{e.setItem(Bt,String(n))}catch{}return n}function gr(e){if(e!=null)try{e.removeItem(Bt)}catch{}}function mr(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var $=require("react");function Xe(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function xr(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function yr(e,t){let n=xr(e);if(n!==""){for(let r of t)if(xr(r.path)===n)return r.workspaceId}}function br(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var ke=require("react/jsx-runtime"),vr=320,li="min(420px, 100vw - 32px)",wr=5,gt=8,ci=Object.freeze([]);function di(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:wr,margin:gt}):ui(t,n)}function ui(e,t){let[n,r]=(0,$.useState)(void 0);return(0,$.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),a=typeof window>"u"?void 0:window,l=Math.min(vr,(a?.innerWidth??vr)-gt*2),u=Math.max(gt,Math.min(i.left,(a?.innerWidth??l)-l-gt));r({position:"fixed",left:u,top:i.bottom+wr,width:l,maxWidth:li})},[e,t]),n}function pi(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}fi(t,n,o,i)}function fi(e,t,n,r){(0,$.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function hi(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function kr(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function a({root:l}){let[u,c]=(0,$.useState)(!1),[g,f]=(0,$.useState)(""),[d,T]=(0,$.useState)(-1),[C,K]=(0,$.useState)(null),M=(0,$.useRef)(null),L=(0,$.useRef)(null),I=(0,$.useRef)(null),k=(0,$.useRef)(null),D=(0,$.useRef)(null),ce=(0,$.useRef)(!1),Z=(0,$.useId)(),W=ot(),G=W.createPortal!==void 0,re=o===void 0?ci:o(),ee=i!==void 0&&(n===void 0||n()),[,y]=(0,$.useState)(0);(0,$.useEffect)(()=>{if(!(ee||r===void 0))return r(()=>y(S=>S+1))},[ee,r]);let m=(0,$.useMemo)(()=>br(re,g),[re,g]),oe=yr(l,re),E=(0,$.useCallback)(()=>{c(!1),f(""),K(null)},[]),B=(0,$.useCallback)(()=>{ce.current=!0,E(),M.current?.focus({preventScroll:!0})},[E]),le=(0,$.useCallback)(()=>{ce.current=!0,E()},[E]);(0,$.useLayoutEffect)(()=>{u&&k.current?.focus({preventScroll:!0})},[u]),(0,$.useLayoutEffect)(()=>{if(u||!ce.current)return;ce.current=!1;let S=document.activeElement;(S===null||S===document.body||S===M.current||L.current?.contains(S)===!0)&&M.current?.focus({preventScroll:!0})},[u]),(0,$.useEffect)(()=>{if(m.length===0){T(-1);return}let S=m.findIndex(ne=>ne.workspaceId===oe);T(S===-1?0:S)},[m,oe]),(0,$.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[d,m]),(0,$.useEffect)(()=>{if(!u)return;let S=ne=>{ne.key!=="Escape"||ne.isComposing||(ne.preventDefault(),B())};return document.addEventListener("keydown",S),()=>document.removeEventListener("keydown",S)},[u,B]);let w=di(W,u,M,I);pi(W,L,I,G,u,le);let P=()=>{if(u){E();return}c(!0)},te=S=>{if(S.workspaceId===oe){B();return}if(i!==void 0){try{i(S.workspaceId)}catch{K(t("workspace.failed"));return}B()}},j=()=>{let S=d<0?void 0:m[d];S!==void 0&&te(S)},U=S=>{if(!(S.metaKey||S.ctrlKey||S.altKey)&&!S.nativeEvent.isComposing){if(S.key==="ArrowDown"||S.key==="ArrowUp"){S.preventDefault();let ne=S.key==="ArrowDown"?1:-1;T(fe=>hi(m.length,fe,ne));return}S.key==="Enter"&&(S.preventDefault(),j())}},de=(0,ke.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:I,style:w??void 0,role:"listbox",id:Z,"aria-label":t("workspace.title"),children:[(0,ke.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:k,type:"text",value:g,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":Z,onChange:S=>f(S.target.value),onKeyDown:U}),C===null?null:(0,ke.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:C}),(0,ke.jsx)("div",{className:"gx-workspace-list",children:m.length===0?(0,ke.jsx)("div",{className:"gx-workspace-empty",role:"note",children:re.length===0?t("workspace.none"):t("workspace.empty")}):m.map((S,ne)=>{let fe=S.workspaceId===oe;return(0,ke.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${S.workspaceId}`,"data-current":fe?"true":void 0,"data-active":ne===d?"true":void 0,ref:ne===d?D:void 0,role:"option","aria-selected":fe,title:S.path,onClick:()=>te(S),children:[(0,ke.jsx)("span",{className:"gx-workspace-row-title",children:S.title}),(0,ke.jsx)("span",{className:"gx-workspace-row-path",children:S.path})]},S.workspaceId)})})]});return ee?(0,ke.jsxs)("div",{className:"gx-workspace-switch",ref:L,children:[(0,ke.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:M,title:l,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?Z:void 0,onClick:P,children:Xe(l)}),u?W.createPortal===void 0?de:W.createPortal(de,document.body):null]}):(0,ke.jsx)("span",{className:"gx-repo",title:l,children:Xe(l)})}return a}var N=require("react/jsx-runtime"),bi=250;function vi(e,t){return e===void 0?"idle":t?"loading":"no-service"}function Rr(e,t){let n=Nn(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function wi(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var ki={display:"flex",alignItems:"center",gap:8};function Si(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Ci=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;function mt({title:e,description:t,actionLabel:n,onAction:r}){return(0,N.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,N.jsx)("strong",{children:e}),t===void 0?null:(0,N.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,N.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function Tr(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:a,workspaces:l}=e,u=l===void 0?void 0:kr({t:r,...l}),c=ur();function g(f){let d=f.sessionId??t.currentSessionId(),T=(0,x.useRef)(d);T.current=d;let C=(0,x.useMemo)(()=>c.forSession(d),[c,d]),M=(f.useInput??(()=>{}))(s=>s.phase),L=(0,x.useMemo)(()=>o(),[o]),[I]=(0,x.useState)(gn),[k,D]=(0,x.useState)(()=>({kind:vi(d,L!==void 0)})),[ce,Z]=(0,x.useState)(0),[W,G]=(0,x.useState)([]),[re,ee]=(0,x.useState)(!1),[y,m]=(0,x.useState)(!1),[oe,E]=(0,x.useState)(void 0),[B,le]=(0,x.useState)(()=>C.history.selected),[w,P]=(0,x.useState)(()=>C.history.search??""),[te,j]=(0,x.useState)(!1),U=(0,x.useRef)(""),de=(0,x.useRef)(0),S=(0,x.useRef)(void 0),ne=(0,x.useRef)(C.history.selected),fe=(0,x.useRef)(C.history.search!==void 0&&C.history.search!==""),he=(0,x.useRef)(void 0),[Fe,He]=(0,x.useState)(!0),V=(0,x.useMemo)(()=>Si(),[]),[ye,Te]=(0,x.useState)(()=>rr(V)),Ge=(0,x.useRef)(null),Se=(0,x.useRef)(null),[ge,F]=(0,x.useState)(()=>hr(V)),ue=(0,x.useRef)(null),Y=(0,x.useRef)(null),Ce=(0,x.useCallback)(s=>{C.history.selected=s,le(s)},[C]),Oe=(0,x.useCallback)(s=>{S.current=s,Ce(s),He(!1)},[Ce]),h=(0,x.useCallback)(()=>{He(!1)},[]),b=(0,x.useCallback)(s=>{if(s.button!==0||Se.current!==null||Ci())return;let p=Ge.current?.previousElementSibling;if(p instanceof HTMLElement){try{s.currentTarget.setPointerCapture(s.pointerId)}catch{return}Se.current={pointerId:s.pointerId,startX:s.clientX,baseWidth:p.getBoundingClientRect().width,restWidth:ye},document.body.classList.add("gx-pane-resizing")}},[ye]),ie=(0,x.useCallback)(s=>{let p=Se.current;p===null||p.pointerId!==s.pointerId||Te(At(p.baseWidth+s.clientX-p.startX))},[]),ae=(0,x.useCallback)(s=>{let p=Se.current;if(p===null||p.pointerId!==s.pointerId)return;Se.current=null,document.body.classList.remove("gx-pane-resizing");try{s.currentTarget.releasePointerCapture(s.pointerId)}catch{}let H=p.baseWidth+s.clientX-p.startX;if(qe(H,p.baseWidth)){Te(p.restWidth);return}Te(pt(V,H))},[V]),Ee=(0,x.useCallback)(()=>{or(V),Te(null)},[V]),yt=(0,x.useCallback)(s=>{if(s.nativeEvent.isComposing)return;let p=ir(s.key,s.altKey||s.ctrlKey||s.metaKey||s.shiftKey);if(p===null)return;if(s.preventDefault(),s.stopPropagation(),p.kind==="reset"){Ee();return}if(p.kind==="min"||p.kind==="max"){let O=p.kind==="min"?240:560;Te(pt(V,O));return}let H=Ge.current?.previousElementSibling,pe=H instanceof HTMLElement?H.getBoundingClientRect().width:ye??240;Te(pt(V,pe+p.delta))},[V,Ee,ye]),Kt=(0,x.useCallback)(()=>{let s=ue.current?.parentElement;return s instanceof HTMLElement?s.getBoundingClientRect().height:0},[]),Ye=(0,x.useCallback)(()=>Kt()||600,[Kt]),jt=(0,x.useCallback)(()=>{let s=Ye();return _e(fr(ge===null?38:ge,s),s)},[Ye,ge]),Wr=(0,x.useCallback)(s=>{if(s.button!==0||Y.current!==null)return;let p=ue.current?.parentElement;if(!(p instanceof HTMLElement))return;let H=ue.current?.nextElementSibling;if(H instanceof HTMLElement){try{s.currentTarget.setPointerCapture(s.pointerId)}catch{return}Y.current={pointerId:s.pointerId,startY:s.clientY,baseHeight:H.getBoundingClientRect().height,columnHeight:p.getBoundingClientRect().height||600,restHeight:ge},document.body.classList.add("gx-row-resizing")}},[ge]),Gr=(0,x.useCallback)(s=>{let p=Y.current;if(p===null||p.pointerId!==s.pointerId)return;let H=_e(p.baseHeight-(s.clientY-p.startY),p.columnHeight);F(Je(H,p.columnHeight))},[]),bt=(0,x.useCallback)(s=>{let p=Y.current;if(p===null||p.pointerId!==s.pointerId)return;Y.current=null,document.body.classList.remove("gx-row-resizing");try{s.currentTarget.releasePointerCapture(s.pointerId)}catch{}let H=_e(p.baseHeight-(s.clientY-p.startY),p.columnHeight);if(qe(H,p.baseHeight)){F(p.restHeight);return}F(ht(V,Je(H,p.columnHeight)))},[V]),vt=(0,x.useCallback)(()=>{gr(V),F(null)},[V]),Or=(0,x.useCallback)(s=>{if(s.nativeEvent.isComposing)return;let p=mr(s.key,s.altKey||s.ctrlKey||s.metaKey||s.shiftKey);if(p===null)return;if(s.preventDefault(),s.stopPropagation(),p.kind==="reset"){vt();return}let H=Ye();if(p.kind==="min"||p.kind==="max"){let O=p.kind==="min"?_e(180,H):_e(H,H);F(ht(V,Je(O,H)));return}let pe=_e(jt()+p.delta,H);F(ht(V,Je(pe,H)))},[Ye,jt,V,vt]);(0,x.useEffect)(()=>()=>{Se.current!==null&&document.body.classList.remove("gx-pane-resizing"),Y.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,x.useEffect)(()=>{if(d===void 0||f.openView===void 0)return;let s=t.views;if(s?.bind!==void 0)return s.bind(d,f.openView)},[d,f.openView,t]),(0,x.useEffect)(()=>{if(d===void 0){D({kind:"idle"});return}if(L===void 0){D({kind:"no-service"});return}let s=!0;return D({kind:"loading"}),E(void 0),de.current+=1,U.current="",fe.current?fe.current=!1:P(""),j(!1),Promise.resolve().then(()=>L.snapshot({sessionId:d})).then(p=>{if(!s)return;let H=Le(p);if(!H.ok){D({kind:"failed",message:H.message});return}let pe=H.result;if(!pe.ok){D({kind:"failed",message:pe.error.message===""?pe.error.code:pe.error.message});return}let O=pe.snapshot;D({kind:"ready",snapshot:O}),G(O.commits),ee(O.commits.length<O.counts.commits);let se=S.current;S.current=void 0;let xe=ne.current;ne.current=void 0,le(be=>{if(se!==void 0)return se;let Be=Ke(O.status).length>0;return xe!==void 0?xe===we?Be?xe:O.commits[0]?.hash:xe:be===we?Be?be:O.commits[0]?.hash:be!==void 0&&O.commits.some(ve=>ve.hash===be)?be:O.commits[0]?.hash})}).catch(p=>{s&&D({kind:"failed",message:Ie(p)})}),()=>{s=!1}},[d,L,ce]),(0,x.useEffect)(()=>{B!==void 0&&(C.history.selected=B)},[C,B]),(0,x.useEffect)(()=>{w===""?delete C.history.search:C.history.search=w},[C,w]),(0,x.useEffect)(()=>{let s=f.viewRequest;if(s==null||s.view!==Re)return;let p=`${s.view}:${s.focus}`;he.current!==p&&(he.current=p,Rr(s.focus,{select:Oe,complete:()=>f.completeViewRequest?.()}))},[f.viewRequest,f.completeViewRequest,Oe]),(0,x.useEffect)(()=>{let s=t.viewFocus;if(s===void 0||d===void 0)return;let p=()=>{let H=s.take(Re);H!==void 0&&Rr(H,{select:Oe})};return p(),s.subscribe(p)},[t,d,Oe]);let zr=(0,x.useMemo)(()=>Dn(W),[W]),me=k.kind==="ready"?k.snapshot:void 0,Qe=(0,x.useMemo)(()=>me===void 0?[]:Ke(me.status),[me]),wt=(0,x.useMemo)(()=>{let s=new Map;for(let p of me?.stats??[])s.set(p.path,{additions:p.additions,deletions:p.deletions});return s},[me]),Ze=(0,x.useMemo)(()=>{let s=new Map;for(let p of me?.branches??[]){let H=s.get(p.hash);H===void 0?s.set(p.hash,[{kind:p.kind,name:p.name,head:p.head}]):H.push({kind:p.kind,name:p.name,head:p.head})}return s},[me]);(0,x.useEffect)(()=>{if(d===void 0||L===void 0||k.kind!=="ready")return;let s=w.trim();if(s===U.current)return;let p=d,H=de.current+1;if(de.current=H,E(void 0),m(!1),s===""){U.current="",j(!1);let O=k.snapshot.commits;G(O),ee(O.length<k.snapshot.counts.commits),le(se=>se===we||se!==void 0&&O.some(xe=>xe.hash===se)?se:O[0]?.hash);return}j(!0);let pe=setTimeout(()=>{U.current=s,Promise.resolve().then(()=>L.query($t(d,s,0))).then(O=>{if(de.current!==H||T.current!==p)return;let se=Le(O);if(!se.ok){E(se.message);return}let xe=se.result;if(!xe.ok){E(xe.error.message===""?xe.error.code:xe.error.message);return}let be=xe.page,Be=Ze;G(be.commits.map(ve=>({...ve,refs:Be.get(ve.hash)??[]}))),ee(be.hasMore),le(ve=>ve===we||ve!==void 0&&be.commits.some(Ae=>Ae.hash===ve)?ve:be.commits[0]?.hash)}).catch(O=>{de.current===H&&E(Ie(O))}).finally(()=>{de.current===H&&j(!1)})},bi);return()=>{clearTimeout(pe)}},[w,d,L,k.kind,Ze]);let _r=(0,x.useCallback)(()=>{if(d===void 0||L===void 0||!re||y)return;let s=d,p=U.current,H=de.current;m(!0),E(void 0),Promise.resolve().then(()=>L.query($t(d,p,W.length))).then(pe=>{if(T.current!==s||de.current!==H)return;let O=Le(pe);if(!O.ok){E(O.message);return}let se=O.result;if(!se.ok){E(se.error.message===""?se.error.code:se.error.message);return}let xe=se.page;G(be=>{let Be=new Set(be.map(Ae=>Ae.hash)),ve=xe.commits.filter(Ae=>!Be.has(Ae.hash)).map(Ae=>({...Ae,refs:Ze.get(Ae.hash)??[]}));return ve.length===0?be:[...be,...ve]}),ee(xe.hasMore)}).catch(pe=>E(Ie(pe))).finally(()=>m(!1))},[d,L,re,y,W.length,Ze]),$r=(0,x.useMemo)(()=>{let s=t.views??{open:(p,H)=>t.openView?.(p,H)??!1};return dt({views:s,sessionId:d??""})},[t,d]),qt=(s,p=1)=>{d!==void 0&&$r(s,p)},Br=(0,x.useMemo)(()=>{let s={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(p,H)=>t.openViewOrSwitch?.(p,H)??{opened:!1,focused:!1}}};return Mn({seam:s,sessionId:d??""})},[t,d]),Vr=(s,p=1)=>{d!==void 0&&B!==void 0&&Br(B,s,p)},Ut=(0,x.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let p={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return Ln({seam:p,sessionId:d??""})},[t,d]),Jt=(0,x.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let p={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return In({seam:p,sessionId:d??""})},[t,d]),Kr=s=>{let p=f.inputActions;if(d===void 0||p===void 0)return"failed";let H=i?.(d),pe=Vn({captureSpan:()=>{let O=p.captureInsertion?.();return O===void 0?void 0:{start:O.start,end:O.end,draftRev:O.draftRev}},insertReference:(O,se)=>H?.insertReference?.(O,se)??!1,insertText:(O,se)=>p.insertText?.(O,se)??!1,canInsertReference:a?.()===!0},s);return pe!=="failed"?H?.focus?.():H?.notify?.("error",r("reference.failed")),pe},$e=(0,x.useCallback)(()=>Z(s=>s+1),[]),Ii=()=>Z(s=>s+1);(0,x.useEffect)(()=>wi(I,$e),[I,$e]);let Me=me?.head,et=Qe.reduce((s,p)=>s+p.files.length,0),tt=(0,x.useMemo)(()=>et===0?void 0:{groups:Qe,stats:wt,fileCount:et},[et,Qe,wt]),jr=(0,x.useMemo)(()=>{if(B===void 0)return;let s=W.find(p=>p.hash===B);return s===void 0?void 0:s.refs.map(p=>p.name)},[W,B]);return(0,N.jsxs)("section",{className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":k.kind,"data-session":d??"","data-testid":"git-explorer-view",children:[(0,N.jsxs)("header",{className:"gx-head",children:[(0,N.jsxs)("div",{className:"gx-head-main",children:[(0,N.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,N.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,N.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,N.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,N.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,N.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),me===void 0?(0,N.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,N.jsx)("span",{className:"gx-repo",title:me.root,children:Xe(me.root)}):(0,N.jsx)(u,{root:me.root}),Me?.branch===null||Me?.branch===void 0?null:(0,N.jsx)("span",{className:"gx-branch",children:Me.branch}),Me?.detached===!0?(0,N.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,Me?.ahead!==void 0&&Me.ahead>0?(0,N.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(Me.ahead)}`}):null,Me?.behind!==void 0&&Me.behind>0?(0,N.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(Me.behind)}`}):null]}),(0,N.jsxs)("div",{className:"gx-head-meta",style:ki,children:[me===void 0?null:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)("span",{children:[r("head.changes")," ",(0,N.jsx)("b",{children:et})]}),(0,N.jsxs)("span",{children:[r("head.commits")," ",(0,N.jsx)("b",{children:me.counts.commits})]}),(0,N.jsxs)("span",{children:[r("head.branches")," ",(0,N.jsx)("b",{children:me.counts.branches})]})]}),(0,N.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:k.kind==="loading",onClick:$e,children:"\u21BB"})]})]}),d===void 0?(0,N.jsx)(mt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):k.kind==="no-service"?(0,N.jsx)(mt,{title:r("state.noService.title"),description:r("state.noService.description")}):k.kind==="loading"?(0,N.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):k.kind==="failed"?(0,N.jsx)(mt,{title:r("state.failed.title"),description:k.message,actionLabel:r("action.retry"),onAction:$e}):k.kind==="ready"&&!k.snapshot.isRepository?(0,N.jsx)(mt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:$e}):k.kind==="ready"?(0,N.jsxs)("div",{className:"gx-body",style:ye===null?void 0:{"--gx-left-col":`${ye}px`},children:[(0,N.jsx)(Jn,{groups:Qe,stats:wt,t:r,onOpen:qt,claimFocus:Fe,onFocusClaimed:h,memory:C.changes}),(0,N.jsx)("div",{ref:Ge,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":ye??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:b,onPointerMove:ie,onPointerUp:ae,onPointerCancel:ae,onLostPointerCapture:ae,onKeyDown:yt,onDoubleClick:Ee}),(0,N.jsxs)("div",{className:"gx-col",style:ge===null?void 0:{"--gx-detail-h":`${String(ge)}%`},children:[(0,N.jsx)(dr,{commits:W,graph:zr,selectedHash:B,headHash:k.snapshot.head?.hash??null,total:k.snapshot.counts.commits,hasMore:re,loadingMore:y,loadError:oe,searching:te,search:w,t:r,onSelect:Ce,onLoadMore:_r,onSearch:P,workingTree:tt,onSelectUncommitted:()=>Ce(we),memory:C.history,...k.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:$e,retryLabel:r("action.retry")}:{}}),(0,N.jsx)("div",{ref:ue,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":ge??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:Wr,onPointerMove:Gr,onPointerUp:bt,onPointerCancel:bt,onLostPointerCapture:bt,onKeyDown:Or,onDoubleClick:vt}),B===we&&tt!==void 0?(0,N.jsx)(Qn,{groups:tt.groups,stats:tt.stats,t:r,onOpen:qt}):(0,N.jsx)(Yn,{sessionId:d,hash:B,remote:L,t:r,onSelect:Ce,onOpenFile:Vr,...Ut===void 0?{}:{onCompareToHead:Ut},...Jt===void 0?{}:{onReviewCommit:Jt},refs:jr,...f.inputActions===void 0?{}:{inputActions:f.inputActions},...M===void 0?{}:{phase:M},sourceAvailable:a?.()===!0,onReference:Kr})]})]}):null]})}return g}var Mr=["slots","locale","workbench","remote"];function Er(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function Lr(e){return()=>{try{let n=e.remote?.gitExplorer;if(Er(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(Er(n))return n}catch{}let t=Ir(e);return t===void 0?void 0:fn(t)}}function Ir(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${ln}/${r}`,o,i)}function Nr(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,a=o.focus,l=o.notify;return{...typeof i=="function"?{insertReference:(u,c)=>i.call(o,u,c)}:{},...typeof a=="function"?{focus:()=>a.call(o)}:{},...typeof l=="function"?{notify:(u,c)=>l.call(o,u,c)}:{}}}}function Pr(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>Ei(e),watch:Hr(e),list:t,startSession:n}}function Hr(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function Ei(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var xt;function Dr(e){let t=e.locale.bind(Ve);xt?.();let n=e.locale.register(Ve,{zh:Xt,en:Yt});xt=n;let r=zn(typeof document>"u"?void 0:document),o=on(e),i=Lr(e),a=Nr(e),l=qn(e,()=>jn(e.workbench)),u=Sn({store:hn(i),t});e.slots.inject(Tt,()=>e.slots.register({name:Tt,id:sn,order:30,locale:Ve},u));let c=e.workbench;if(c!=null){let g=Pr(e),f=Tr({workbench:c,version:c.version,t,remote:i,reference:a,referenceSourceAvailable:()=>l.available,workspaces:g});e.slots.inject(Rt,()=>e.slots.register({name:Rt,id:Re,order:110,label:()=>t("tab.label"),locale:Ve},f))}return()=>{r(),o(),l.dispose(),n(),xt===n&&(xt=void 0)}}var Fr={groupChanges:Ke,formatCommitDetail:ct,createJump:dt,computeWindow:ut},Ar={name:"dsh-git-explorer",inject:Mr,apply:Dr,__test:Fr},Mi=Ar;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
