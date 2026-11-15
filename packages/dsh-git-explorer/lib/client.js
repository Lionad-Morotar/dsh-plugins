window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Pt=Object.defineProperty;var uo=Object.getOwnPropertyDescriptor;var po=Object.getOwnPropertyNames;var fo=Object.prototype.hasOwnProperty;var ho=(e,t)=>{for(var n in t)Pt(e,n,{get:t[n],enumerable:!0})},go=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of po(t))!fo.call(e,o)&&o!==n&&Pt(e,o,{get:()=>t[o],enumerable:!(r=uo(t,o))||r.enumerable});return e};var mo=e=>go(Pt({},"__esModule",{value:!0}),e);var Yi={};ho(Yi,{__test:()=>Xr,apply:()=>Jr,boot:()=>Mn,clientPlugin:()=>Yr,createReferenceResolver:()=>jr,createRemoteResolver:()=>Kr,createRpcCall:()=>Vr,createWorkspaceSwitch:()=>qr,createWorkspaceWatch:()=>Ur,default:()=>Xi,inject:()=>Br});module.exports=mo(Yi);var sn={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},ln={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var pn=require("react"),fn=14,xo="--dsh-content-font-size",cn=fn;function yo(e,t){return Math.max(e,Math.round(e*t/fn))}function bo(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function hn(){return typeof document>"u"||document.body===null?cn:bo(document.body.style.getPropertyValue(xo),cn)}var Nt=hn(),Ht=new Set;function dn(){return Nt}function vo(e){return Ht.add(e),()=>{Ht.delete(e)}}function wo(e){if(e!==Nt){Nt=e;for(let t of[...Ht])t()}}function un(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function ko(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function Co(e){try{let t=e.get?.("theme");if(un(t))return t}catch{}try{let t=e.theme;if(un(t))return t}catch{}}function gn(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let a=Co(i);if(a===void 0)return;let l=()=>{try{let g=ko(a.getTheme());wo(g??hn())}catch{}};l();let u=i.on?.("theme/change",l);if(typeof u!="function")return;let d=u;return n=d,d});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function mn(e){let t=(0,pn.useSyncExternalStore)(vo,dn,dn);return yo(e,t)}var Dt="conversation.view",Ee="git-explorer";var At="conversation.session.header.actions",xn="git-branch";var Ye="git-explorer",yn="gitExplorer";var G=require("react");var bn=Object.freeze([]);function vn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:bn}));let r=[];return e.forEach((o,i)=>{let a=So(o.name,n);a!==void 0&&r.push({match:{branch:o,ranges:Ro(a)},order:i,run:To(a)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function Ft(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&Wt(n.branch))return t}return-1}function wn(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return Ft(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&Wt(o.branch))return r}return t}function kn(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!Wt(n.branch)))return n.branch}function Wt(e){return e.worktreePath===void 0}function So(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),a=-1;for(let l=r;l<e.length;l+=1)if(e.charAt(l).toLowerCase()===i){a=l;break}if(a===-1)return;n.push(a),r=a+1}return n}function Ro(e){let t=e[0];if(t===void 0)return bn;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let a=e[i];if(a!==void 0){if(a===o){o=a+1;continue}n.push([r,o]),r=a,o=a+1}}return n.push([r,o]),n}function To(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Cn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show")}}function Pe(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ne(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var ut="service-unavailable",Mo=Object.freeze({status:"idle",revision:0,sessionId:null}),Gt;function Eo(e){let t=Mo,n=-1,r=0,o=new Set,i=d=>{t=d;for(let g of[...o])g()},a=d=>t.sessionId===d&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(d){return o.add(d),()=>{o.delete(d)}},getSnapshot:()=>t,load:async d=>{if(a(d))return;let g=e(),f=++r,s=t.revision,m=t.sessionId===d;i({status:"loading",...m&&t.list!==void 0?{list:t.list}:{},revision:s,sessionId:d});let y=()=>f!==r||t.revision!==s;if(typeof g?.branches!="function"){if(y())return;i({status:"error",error:ut,revision:s,sessionId:d});return}try{let F=await g.branches({sessionId:d});if(y())return;let N=Pe(F);if(!N.ok){i({status:"error",error:N.message,revision:s,sessionId:d});return}if(N.result.ok===!1){i({status:"error",error:N.result.error.message,revision:s,sessionId:d});return}n=s,i({status:"ready",list:N.result.list,revision:s,sessionId:d})}catch(F){if(y())return;i({status:"error",error:Ne(F),revision:s,sessionId:d})}},switchTo:async(d,g)=>{let f=()=>t.sessionId!==d,s=e();if(typeof s?.switchBranch!="function")return f()||i({...t,error:ut}),{switched:!1};try{let m=await s.switchBranch({sessionId:d,name:g}),y=Pe(m),F=y.ok?y.result.ok===!1?y.result.error.message:void 0:y.message;if(F!==void 0)return f()||i({...t,error:F}),{switched:!1};if(f())return{switched:!0};let N=y.ok&&y.result.ok===!0?y.result:void 0,R=N===void 0?g:N.branch,E=t.list;return i({status:E===void 0?t.status:"ready",...E===void 0?{}:{list:{...E,detached:!1,headHash:null,branches:E.branches.map(S=>({...S,current:S.name===R}))}},revision:t.revision+1,sessionId:d}),N===void 0||N.stash===void 0?{switched:!0}:{switched:!0,stash:N.stash}}catch(m){return f()||i({...t,error:Ne(m)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function Lo(e){return Gt=Eo(e),Gt}var Sn=Lo;function Rn(){return Gt}var Ge=require("react"),Io=Object.freeze({}),pt=null,Ot;function Mn(e){pt=e}function $e(){if(Ot!=null)return Ot;if(pt===null)return Io;let e=Tn(pt,"@deepseek-ai/dsh-client-ui-primitives"),t=Tn(pt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,a=t?.createPortal,l=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof a=="function"?{createPortal:a}:{},...typeof l=="function"?{Menu:l}:{}}}function Tn(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var En={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},Ln=e=>(0,Ge.createElement)("svg",{...En,className:e.className},(0,Ge.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,Ge.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,Ge.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,Ge.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,Ge.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),In=e=>(0,Ge.createElement)("svg",{...En,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,Ge.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var z=require("react/jsx-runtime"),Pn=320,Po="min(420px, 100vw - 32px)",Nn=5,ft=8;function No(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:Nn,margin:ft})??void 0:Ho(t,n)}function Ho(e,t){let[n,r]=(0,G.useState)(void 0);return(0,G.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let a=i.getBoundingClientRect(),l=Math.min(Pn,Math.max(160,window.innerWidth-ft*2)),u=Math.min(Math.max(a.right-l,ft),window.innerWidth-l-ft);r({left:u,top:a.bottom+Nn,width:l})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function Do(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Ao(t,n,o,i)}function Ao(e,t,n,r){(0,G.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function Fo(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[a,l]=o;a>r&&n.push((0,z.jsx)("span",{children:e.slice(r,a)},`plain-${i}`)),n.push((0,z.jsx)("span",{className:"gx-branch-match",children:e.slice(a,l)},`hit-${i}`)),r=l}),r<e.length&&n.push((0,z.jsx)("span",{children:e.slice(r)},"tail")),n}function Wo(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function Go(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function Hn({store:e,t}){function n({sessionId:r}){let o=(0,G.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,a]=(0,G.useState)(!1),[l,u]=(0,G.useState)(""),[d,g]=(0,G.useState)(-1),[f,s]=(0,G.useState)(null),[m,y]=(0,G.useState)(null),F=(0,G.useRef)(r);F.current=r;let N=(0,G.useRef)(null),R=(0,G.useRef)(null),E=(0,G.useRef)(null),S=(0,G.useRef)(null),D=(0,G.useRef)(null),oe=(0,G.useRef)(!1),ie=(0,G.useId)(),j=(0,G.useId)(),B=$e(),Q=B.createPortal!==void 0,J=B.IconBranch??Ln,v=B.IconChevron??In,k=o.list,X=k===void 0?void 0:Wo(k.root),_=(0,G.useMemo)(()=>vn(k?.branches??[],l),[k,l]),L=(0,G.useCallback)(()=>{a(!1),u(""),y(null)},[]),ue=(0,G.useCallback)(()=>{oe.current=!0,L(),R.current?.focus({preventScroll:!0})},[L]),C=(0,G.useCallback)(()=>{oe.current=!0,L()},[L]);(0,G.useEffect)(()=>{L(),s(null),r!==void 0&&e.load(r)},[e,r,L]),(0,G.useLayoutEffect)(()=>{i&&S.current?.focus({preventScroll:!0})},[i]),(0,G.useLayoutEffect)(()=>{if(i||!oe.current)return;oe.current=!1;let A=document.activeElement;(A===null||A===document.body||A===R.current||N.current?.contains(A)===!0)&&R.current?.focus({preventScroll:!0})},[i]),(0,G.useEffect)(()=>{g(Ft(_))},[_]),(0,G.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[d,_]),(0,G.useEffect)(()=>{if(!i)return;let A=le=>{le.key!=="Escape"||le.isComposing||(le.preventDefault(),ue())};return document.addEventListener("keydown",A),()=>document.removeEventListener("keydown",A)},[i,ue]);let H=No(B,i,R,E);Do(B,N,E,Q,i,C);let W=()=>{if(i){L();return}a(!0),r!==void 0&&e.load(r)},U=()=>{r!==void 0&&e.load(r)},q=async A=>{if(f!==null||A.worktreePath!==void 0)return;if(A.current){ue();return}if(r===void 0)return;s(A.name);let le=await e.switchTo(r,A.name);if(F.current===r&&(s(null),!!le.switched)){if(e.load(r),le.stash?.conflict===!0){y(le.stash);return}ue()}},Ce=()=>{let A=kn(_,d);A!==void 0&&q(A)},T=A=>{if(!(A.metaKey||A.ctrlKey||A.altKey)&&!A.nativeEvent.isComposing){if(A.key==="ArrowDown"||A.key==="ArrowUp"){A.preventDefault();let le=A.key==="ArrowDown"?1:-1;g(te=>wn(_,te,le));return}A.key==="Enter"&&(A.preventDefault(),Ce())}};if(r===void 0)return null;let K=k?.branches.find(A=>A.current)?.name,re=k===void 0?t("branch.loading"):k.detached?k.headHash??t("head.detached"):K??t("branch.unborn");if(!i&&k?.isRepository!==!0)return null;let xe=`${t("head.detached")} ${k?.headHash??""}`.trim(),Se=k?.detached===!0?xe:re,Ae=k?.isRepository===!0?k.worktree:void 0,fe=Ae===void 0?void 0:Go(Ae,t),Xe=t("branch.worktreeSep"),Fe=fe===void 0?Se:fe.description,de=fe===void 0||Ae?.dirty!==!0?`${t("branch.title")}: ${Se}`:`${t("branch.title")}: ${Se}${Xe}${fe.description}`,Re=o.error===ut?t("state.noService.title"):o.error,Te=(0,z.jsxs)("div",{ref:E,id:j,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:Pn,maxWidth:Po,...H},children:[m?.conflict===!0?(0,z.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,z.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),m.message===void 0||m.message===""?null:(0,z.jsx)("span",{className:"gx-branch-warning-detail",children:m.message})]}):null,k===void 0||X===void 0?null:(0,z.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:k.root,children:[(0,z.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,z.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,z.jsx)("span",{className:"gx-branch-scope-parent",children:X.parent}),(0,z.jsx)("span",{className:"gx-branch-scope-name",children:X.name})]})]}),(0,z.jsx)("input",{ref:S,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:l,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":k===void 0?void 0:ie,"aria-activedescendant":d>=0&&k!==void 0?`${ie}-option-${d}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:A=>u(A.target.value),onKeyDown:T}),Re!==void 0?(0,z.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,z.jsx)("span",{className:"gx-branch-error-text",children:Re}),(0,z.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:U,children:t("action.retry")})]}):null,o.status==="loading"&&k===void 0?(0,z.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,k!==void 0?(0,z.jsxs)("div",{className:"gx-branch-list",id:ie,role:"listbox","aria-label":t("branch.title"),children:[k.branches.length===0?(0,z.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,k.branches.length>0&&_.length===0?(0,z.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,_.map((A,le)=>{let te=A.branch,ye=le===d;return(0,z.jsxs)("button",{ref:ye?D:void 0,type:"button",role:"option",id:`${ie}-option-${le}`,"aria-selected":ye,"data-active":ye?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${te.name}`,"data-current":te.current?"true":void 0,"aria-current":te.current?"true":void 0,title:te.worktreePath===void 0?te.name:`${te.name} ${t("branch.worktree")}: ${te.worktreePath}`,disabled:f!==null||te.worktreePath!==void 0,onClick:()=>{q(te)},children:[(0,z.jsx)("span",{className:"gx-branch-row-name",children:Fo(te.name,A.ranges)}),te.worktreePath===void 0?null:(0,z.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),te.current?(0,z.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},te.name)})]}):null]});return(0,z.jsxs)("div",{className:"gx-branch-action",ref:N,children:[(0,z.jsxs)("button",{ref:R,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":de,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?j:void 0,title:Fe,onClick:W,children:[(0,z.jsx)(J,{className:"gx-branch-icon"}),(0,z.jsx)("span",{className:"gx-branch-name",title:Se,children:re}),fe===void 0||Ae?.dirty!==!0?null:(0,z.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:fe.dot?t("branch.worktreeDirty"):void 0,children:[fe.additions>0?(0,z.jsxs)("span",{className:"gx-branch-add",children:["+",fe.additions]}):null,fe.deletions>0?(0,z.jsxs)("span",{className:"gx-branch-del",children:["\u2212",fe.deletions]}):null,fe.dot?(0,z.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,z.jsx)(v,{className:"gx-branch-chevron"})]}),i?B.createPortal===void 0?Te:B.createPortal(Te,document.body):null]})}return n}function Dn(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function ht(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function gt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function mt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function An(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var Oo={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function Be(e){return Oo[e]}var Fn={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function zo(e,t){return(Fn[e]??0)>=(Fn[t]??0)?e:t}function Wn(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function zt(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function _o(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:zo(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let a=i[0];if(a==="1"){let l=i.slice(2),u=l.slice(0,2),d=zt(l,7);d!==""&&r({path:d,status:Wn(u),staged:u[0]!==".",isDirectory:!1})}else if(a==="2"){let l=i.slice(2),u=l.slice(0,2),d=zt(l,8),g=t[o+1]??"";d!==""&&g!==""&&(o+=1,r({path:d,status:Wn(u),staged:u[0]!==".",isDirectory:!1,origPath:g}))}else if(a==="u"){let l=i.slice(2),u=zt(l,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(a==="?"){let l=i.slice(2);if(l==="")continue;let u=l.endsWith("/");r({path:u?l.slice(0,-1):l,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function $o(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function _t(e){let t=new Map;for(let n of e){let r=$o(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function Qe(e){return _t(_o(e))}function $t(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let a=Math.floor(i/7);if(a<5)return`${a}w`;let l=Math.floor(i/30);return l<12?`${l}mo`:`${Math.floor(i/365)}y`}function xt(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:$t(e.time,t)}}function yt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function Gn({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=typeof n=="string"?n.trim().toLowerCase():"";if(i===""||typeof r!="string")return;let a=r.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(a==="")return;let l=Number.isFinite(o)&&o>0?Math.floor(o):1,u=`git:${i}:${String(l)}:${a}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("fs-explorer",u);let d=e.openViewOrSwitch("fs-explorer",u);if(d.focused){e.viewFocus?.take?.("fs-explorer");return}if(d.opened)return;e.viewFocus?.take?.("fs-explorer")}e.views?.open(t,"fs-explorer",u)!==!0&&e.openView?.("fs-explorer",u)!==!0&&e.viewFocus?.request?.("fs-explorer",u)}}function On({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(r==="")return;let o=`compare:${r}:HEAD`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("pr-explorer",o);let i=e.openViewOrSwitch("pr-explorer",o);if(i.focused){e.viewFocus?.take?.("pr-explorer");return}if(i.opened)return;e.viewFocus?.take?.("pr-explorer")}e.views?.open(t,"pr-explorer",o)!==!0&&e.openView?.("pr-explorer",o)!==!0&&e.viewFocus?.request?.("pr-explorer",o)}}function zn({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("review-map",o);let i=e.openViewOrSwitch("review-map",o);if(i.focused){e.viewFocus?.take?.("review-map");return}if(i.opened)return;e.viewFocus?.take?.("review-map")}e.views?.open(t,"review-map",o)!==!0&&e.openView?.("review-map",o)!==!0&&e.viewFocus?.request?.("review-map",o)}}var Bo=/^commit:([0-9a-f]{4,64})$/iu;function _n(e){if(e===void 0)return;let t=Bo.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var $n=24;function bt(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),a=Math.max(0,e.length-i-o*2),l=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(l,0),a),d=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,d),startIndex:u,endIndex:d}}function Bn(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return Dn({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function Kn(e){let t=[],n=[],r=[],o=0,i=[],a=()=>r.length===0?o++:(r.sort((g,f)=>g-f),r.shift()??o++),l=d=>{d!==null&&!r.includes(d)&&r.push(d)},u=()=>{let d=t.indexOf(null);return d>=0?d:(t.push(null),n.push(null),t.length-1)};for(let d of e){let g=[...t],f=[...n],s=g.indexOf(d.hash),m=s>=0;m||(s=u());let y=m?n[s]??null:null;y===null&&(y=a(),n[s]=y);for(let E=0;E<g.length;E+=1)E!==s&&g[E]===d.hash&&(l(n[E]??null),t[E]=null,n[E]=null);let F=d.parents[0];F===void 0?(l(n[s]??null),t[s]=null,n[s]=null):(t[s]=F,n[s]=y);let N=[];for(let E=1;E<d.parents.length;E+=1){let S=d.parents[E];if(S===void 0)continue;let D=t.indexOf(S);D<0&&(D=u(),t[D]=S),n[D]===null&&(n[D]=a()),N.push(D)}let R=[];for(let E=0;E<g.length;E+=1){let S=g[E];if(S===null)continue;let D=f[E]??y;S===d.hash?R.push({kind:"into",from:E,to:s,color:D}):R.push({kind:"pass",from:E,to:E,color:D})}F!==void 0&&R.push({kind:"out",from:s,to:s,color:n[s]??y});for(let E of N)R.push({kind:"out",from:s,to:E,color:n[E]??y});for(i.push({lane:s,color:y,merge:d.parents.length>=2,segments:R});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function Vn(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function He(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function jn(e,t){return`${e.trim().toLowerCase()}\0${t}`}function qn(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function Un(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),a=e.right+r;a>i&&(a=e.left-t.width-r,a<o&&(a=Math.min(i,Math.max(o,e.left))));let l=Math.max(o,n.height-t.height-o),u=e.bottom+r,d=e.top-t.height-r,g;return u<=l?g=Math.max(o,u):d>=o?g=d:g=Math.min(l,Math.max(o,e.top)),{left:a,top:g}}var Jn="dsh-git-explorer-styles",Ko=`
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
`;function Xn(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${Jn}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=Jn,n.textContent=Ko,e.head.appendChild(n),()=>{n.remove()}}var Yn="lionad.git",Vo="@",Bt=60;function jo(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=Bt)return t;let n=t.slice(0,Bt),r=n.lastIndexOf(" ");return`${(r>Bt*.75?n.slice(0,r):n).trimEnd()}\u2026`}function qo(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function Qn(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function Uo(e,t,n){return{hash:e.hash,subject:jo(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:qo(e.time),short:t}}function Zn(e,t,n=[]){let r=Uo(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:Qn(r),ref:JSON.stringify(r)}}function Jo(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:Qn({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function Xo(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function er(e,t){let n={source:Yn,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function tr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function nr(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,a=i?.request,l=i?.take,u=t.openViewOrSwitch,d=t.currentSessionId;return{openView:typeof r=="function"?(g,f,s)=>r.call(n,g,f,s)===!0:typeof o=="function"?(g,f,s)=>o.call(t,f,s):void 0,requestFocus:typeof a=="function"?(g,f)=>{a.call(i,g,f)}:void 0,takeFocus:typeof l=="function"?g=>{l.call(i,g)}:void 0,openViewOrSwitch:typeof u=="function"?(g,f)=>u.call(t,g,f):void 0,currentSessionId:typeof d=="function"?()=>d.call(t):void 0}}function Yo(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function Qo(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function Zo(e,t,n){let r=Qo(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Ee,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Ee,i),e.openViewOrSwitch?.(Ee)?.opened===!0?!0:(e.takeFocus?.(Ee),!1)):e.openViewOrSwitch?.(Ee,i)?.focused===!0}function ei(e=()=>({})){return{trigger:Vo,name:Yn,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Xo,async serialize(t){return Jo(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=Yo(t)??o.currentSessionId?.();return Zo(o,i,r)}catch{return!1}}}}function ti(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function rr(e,t){let n=ei(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],a=>{a.effect(()=>(r=a.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let a=e.get?.("inputTriggers");if(ti(a))return r=a.registerSource(n),i}catch{}return i}var x=require("react");var ne=require("react");function or(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(a=>a.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var Y=require("react/jsx-runtime");function ze(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function ni(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function ri(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function oi(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function ii({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,Y.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,Y.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function ir({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:a}){let l=(0,ne.useRef)(null),u=(0,ne.useRef)(null),[d,g]=(0,ne.useState)(()=>a?.query??""),f=(0,ne.useMemo)(()=>or(e,d),[e,d]),s=(0,ne.useMemo)(()=>ni(f),[f]),m=(0,ne.useMemo)(()=>s.map(ze),[s]),y=e.reduce((v,k)=>v+k.files.length,0),F=(0,ne.useMemo)(()=>f.reduce((v,k)=>v+k.files.length,0),[f]),N=d.trim()!=="",[R,E]=(0,ne.useState)(()=>a?.cursor),S=(0,ne.useMemo)(()=>R===void 0?-1:m.indexOf(R),[R,m]),D=(0,ne.useCallback)(v=>{a!==void 0&&(v===void 0?delete a.cursor:a.cursor=v),E(v)},[a]),oe=(0,ne.useRef)(0);(0,ne.useEffect)(()=>{S>=0&&(oe.current=S)},[S]);let ie=(0,ne.useRef)(s);ie.current=s;let j=(0,ne.useRef)(!1);(0,ne.useEffect)(()=>{if(!o||j.current)return;if(j.current=!0,i(),S>=0){oi(u.current,S);return}ri(l.current);let v=ie.current.find(k=>k.kind==="file");v!==void 0&&D(ze(v))},[o,S,i]);let B=(0,ne.useRef)(a?.scrollTop);(0,ne.useEffect)(()=>{let v=u.current,k=B.current;v===null||k===void 0||(B.current=void 0,v.scrollTop=k)},[]),(0,ne.useEffect)(()=>{if(R===void 0||S>=0||s.length===0)return;let v=s[Math.min(oe.current,s.length-1)];v!==void 0&&D(ze(v))},[S,R,s]);let Q=(0,ne.useCallback)(v=>{let k=m[v];k!==void 0&&(D(k),u.current?.focus({preventScroll:!0}))},[m]);(0,ne.useEffect)(()=>{if(S<0)return;u.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[S,R]);let J=(0,ne.useCallback)(v=>{let k=gt({key:v.key,composing:v.nativeEvent.isComposing,alt:v.altKey,ctrl:v.ctrlKey,meta:v.metaKey,shift:v.shiftKey});if(k===null)return;if(v.preventDefault(),k==="activate"){let C=S<0?void 0:s[S];C?.kind==="file"&&!C.file.isDirectory&&r(C.file.path,1);return}let X=u.current?.clientHeight??480,L=u.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,ue=mt(S<0?void 0:S,k,s.length,ht(X,L));ue!==void 0&&Q(ue)},[S,Q,r,s]);return(0,Y.jsxs)("section",{ref:l,className:"gx-pane","data-testid":"git-changes",children:[(0,Y.jsxs)("header",{className:"gx-pane-head",children:[(0,Y.jsx)("span",{children:n("changes.title")}),(0,Y.jsx)("span",{className:"gx-count",children:N?`${String(F)} / ${String(y)}`:y}),(0,Y.jsx)("span",{className:"gx-spacer"}),(0,Y.jsx)("input",{className:"gx-filter",type:"search",value:d,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:v=>{let k=v.currentTarget.value;a!==void 0&&(k===""?delete a.query:a.query=k),g(k)}})]}),(0,Y.jsx)("div",{className:"gx-scroll",ref:u,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:J,onScroll:v=>{a!==void 0&&(a.scrollTop=v.currentTarget.scrollTop)},children:y===0?(0,Y.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,Y.jsx)("strong",{children:n("changes.empty")})}):s.length===0?(0,Y.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,Y.jsx)("strong",{children:n("changes.noMatch")})}):s.map(v=>v.kind==="group"?(0,Y.jsxs)("div",{className:"gx-group-head","data-cursor":ze(v)===R?"true":"false",children:[(0,Y.jsx)("span",{className:"gx-group-dir",children:v.dir===""?n("changes.root"):v.dir}),(0,Y.jsx)("span",{className:"gx-count",children:v.count})]},ze(v)):(0,Y.jsxs)("button",{type:"button",className:"gx-file","data-status":v.file.status,"data-directory":v.file.isDirectory?"true":"false","data-renamed":v.file.origPath===void 0?"false":"true","data-cursor":ze(v)===R?"true":"false","data-testid":"git-change-file",title:v.file.isDirectory?`${n(`status.${v.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${v.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{D(ze(v)),u.current?.focus({preventScroll:!0}),v.file.isDirectory||r(v.file.path,1)},children:[(0,Y.jsx)("span",{className:"gx-badge","data-status":v.file.status,children:Be(v.file.status)}),(0,Y.jsxs)("span",{className:"gx-file-name",children:[He(v.file.path),v.file.origPath===void 0?null:(0,Y.jsx)("span",{className:"gx-file-orig",children:He(v.file.origPath)})]}),(0,Y.jsx)("span",{className:"gx-file-stats",children:(0,Y.jsx)(ii,{stat:t.get(v.file.path)})})]},ze(v)))})]})}var Z=require("react"),ar=require("react-dom");var w=require("react/jsx-runtime"),ai=200,si=40,li=24,ci=7;function di({additions:e,deletions:t}){return e===null&&t===null?(0,w.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,w.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function ui(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function pi({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,w.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,w.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,w.jsx)("strong",{children:t("preview.unavailable")}),(0,w.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,w.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,w.jsx)("strong",{children:t("preview.unavailable")}),(0,w.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,w.jsxs)(w.Fragment,{children:[r.text===""?(0,w.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,w.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,w.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,w.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function fi({preview:e,hash:t,t:n}){let r=(0,Z.useRef)(null),o=(0,Z.useRef)(null),[i,a]=(0,Z.useState)(null),[l,u]=(0,Z.useState)(!1);return(0,Z.useLayoutEffect)(()=>{let d=r.current;if(d===null)return;let g=d.getBoundingClientRect();a(Un(e.anchor,{width:g.width,height:g.height},{width:window.innerWidth,height:window.innerHeight}));let f=o.current;u(f!==null&&f.scrollHeight>f.clientHeight+1)},[e]),typeof document>"u"?null:(0,ar.createPortal)((0,w.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":l?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,w.jsxs)("div",{className:"gx-preview-head",children:[(0,w.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:Be(e.file.status)}),(0,w.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:He(e.file.path)}),(0,w.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,ci)} \xB7 ${n("preview.revision")}`})]}),(0,w.jsx)("div",{className:"gx-preview-body",children:(0,w.jsx)(pi,{preview:e,t:n,textRef:o})})]}),document.body)}function sr({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:a,onReviewCommit:l,refs:u,inputActions:d,phase:g,sourceAvailable:f,onReference:s}){let[m,y]=(0,Z.useState)({kind:"idle"}),[F,N]=(0,Z.useState)(0),R=(0,Z.useRef)(new Map),E=(0,Z.useRef)(!1),[S,D]=(0,Z.useState)({kind:"idle"}),oe=(0,Z.useRef)(qn(li)),ie=(0,Z.useRef)(void 0),j=(0,Z.useRef)(void 0),B=(0,Z.useRef)(void 0),Q=(0,Z.useRef)(null),J=(0,Z.useCallback)(()=>{ie.current=void 0,j.current!==void 0&&(window.clearTimeout(j.current),j.current=void 0),B.current?.abort(),B.current=void 0,D(C=>C.kind==="idle"?C:{kind:"idle"})},[]),v=(0,Z.useCallback)((C,H)=>{if(J(),t===void 0)return;let W=H.getBoundingClientRect(),U={left:W.left,top:W.top,right:W.right,bottom:W.bottom},q=jn(t,C.path);ie.current=q,j.current=window.setTimeout(()=>{if(j.current=void 0,ie.current!==q)return;let Ce=oe.current.get(q);if(Ce!==void 0){D({kind:"ready",file:C,anchor:U,page:Ce});return}if(e===void 0||n===void 0||typeof n.show!="function"){D({kind:"unavailable",file:C,anchor:U,message:r("preview.noService")});return}let T=new AbortController;B.current=T,D({kind:"loading",file:C,anchor:U}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:C.path,offset:1,limit:si},T.signal)).then(K=>{if(T.signal.aborted||ie.current!==q)return;let re=Pe(K);if(!re.ok){D({kind:"unavailable",file:C,anchor:U,message:re.message});return}let xe=re.result;if(!xe.ok){D({kind:"unavailable",file:C,anchor:U,message:ui(xe.error.code,xe.error.message,r)});return}oe.current.set(q,xe.page),D({kind:"ready",file:C,anchor:U,page:xe.page})}).catch(K=>{T.signal.aborted||ie.current!==q||D({kind:"unavailable",file:C,anchor:U,message:Ne(K)})}).finally(()=>{B.current===T&&(B.current=void 0)})},ai)},[J,t,n,e,r]);(0,Z.useEffect)(()=>{if(t===void 0){y({kind:"idle"});return}let C=R.current.get(t);if(C!==void 0){y({kind:"ready",detail:C});return}if(n===void 0||e===void 0){y({kind:"failed",message:r("state.noService.description")});return}let H=!0;return y({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(W=>{if(!H)return;let U=Pe(W);if(!U.ok){y({kind:"failed",message:U.message});return}let q=U.result;q.ok?(R.current.set(t,q.detail),y({kind:"ready",detail:q.detail})):y({kind:"failed",message:q.error.message===""?q.error.code:q.error.message})}).catch(W=>{H&&y({kind:"failed",message:Ne(W)})}),()=>{H=!1}},[t,n,e,F,r]),(0,Z.useEffect)(()=>{if(S.kind==="idle")return;let C=H=>{H.key==="Escape"&&J()};return document.addEventListener("keydown",C),()=>document.removeEventListener("keydown",C)},[S.kind,J]),(0,Z.useEffect)(()=>{let C=Q.current;if(C===null)return;let H=()=>J();return C.addEventListener("scroll",H,{passive:!0}),()=>C.removeEventListener("scroll",H)},[J]),(0,Z.useEffect)(()=>{J()},[t,F,e,n,J]),(0,Z.useEffect)(()=>()=>{ie.current=void 0,j.current!==void 0&&window.clearTimeout(j.current),B.current?.abort()},[]);let k=xt(m.kind==="ready"?m.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),X=tr({sessionId:e,hasComposer:d!==void 0&&typeof d.captureInsertion=="function",phase:g,sourceAvailable:f===!0}),_=X.enabled&&m.kind==="ready"&&s!==void 0,L=X.enabled?m.kind==="ready"?void 0:r("detail.empty"):r(X.reasonKey),ue=()=>{if(!(!_||E.current||m.kind!=="ready"||s===void 0)){E.current=!0;try{s(Zn(m.detail,k.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{E.current=!1}}};return(0,w.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,w.jsxs)("header",{className:"gx-detail-head",children:[(0,w.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,w.jsx)("span",{className:"gx-hash",children:k.shortHash}),(0,w.jsx)("span",{className:"gx-spacer",style:{flex:1}}),a===void 0||t===void 0?null:(0,w.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>a(t),children:r("compare.action")}),l===void 0||t===void 0?null:(0,w.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>l(t),children:r("review.action")}),(0,w.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!_,"aria-disabled":!_,title:L??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:ue,children:r("reference.action")})]}),(0,w.jsx)("div",{className:"gx-detail-body",ref:Q,children:m.kind==="idle"?(0,w.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):m.kind==="loading"?(0,w.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):m.kind==="failed"?(0,w.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,w.jsx)("strong",{children:r("detail.failed")}),(0,w.jsx)("span",{children:m.message}),(0,w.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>N(C=>C+1),children:r("action.retry")})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("div",{className:"gx-detail-subject",children:m.detail.subject}),(0,w.jsxs)("div",{className:"gx-detail-meta",children:[(0,w.jsx)("span",{className:"gx-author",children:m.detail.author}),(0,w.jsx)("span",{children:k.relative}),(0,w.jsx)("span",{title:new Date(m.detail.time*1e3).toLocaleString(),children:new Date(m.detail.time*1e3).toLocaleDateString()})]}),(0,w.jsxs)("div",{className:"gx-parents",children:[(0,w.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),m.detail.parents.length===0?(0,w.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):m.detail.parents.map(C=>(0,w.jsx)("button",{type:"button",className:"gx-parent",title:C,onClick:()=>o(C),children:C.slice(0,7)},C))]}),m.detail.body===""?null:(0,w.jsx)("pre",{className:"gx-body-text",children:m.detail.body}),(0,w.jsxs)("div",{className:"gx-detail-files",children:[(0,w.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(m.detail.files.length)}`}),m.detail.files.length===0?(0,w.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):_t(m.detail.files).map(C=>(0,w.jsxs)("div",{className:"gx-detail-group",children:[(0,w.jsx)("div",{className:"gx-detail-dir",children:C.dir===""?r("changes.root"):C.dir}),C.files.map(H=>(0,w.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:H.path,onClick:()=>i?.(H.path),onMouseEnter:W=>v(H,W.currentTarget),onMouseLeave:J,children:[(0,w.jsx)("span",{className:"gx-badge","data-status":H.status,children:Be(H.status)}),(0,w.jsxs)("span",{className:"gx-file-name",children:[He(H.path),H.origPath===void 0?null:(0,w.jsx)("span",{className:"gx-file-orig",children:He(H.origPath)})]}),(0,w.jsx)("span",{className:"gx-file-stats",children:(0,w.jsx)(di,{additions:H.additions,deletions:H.deletions})})]},H.path))]},C.dir===""?".":C.dir))]})]})}),S.kind==="idle"?null:(0,w.jsx)(fi,{preview:S,hash:t??"",t:r})]})}var ee=require("react/jsx-runtime");function hi(e,t){let n=0,r=0,o=0;for(let i of e)for(let a of i.files){let l=t.get(a.path);l!==void 0&&(n+=l.additions??0,r+=l.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function lr({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((a,l)=>a+l.files.length,0),i=hi(e,t);return(0,ee.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,ee.jsxs)("header",{className:"gx-detail-head",children:[(0,ee.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,ee.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,ee.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,ee.jsxs)("span",{className:"gx-detail-stats",children:[(0,ee.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,ee.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,ee.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(a=>(0,ee.jsxs)("div",{className:"gx-detail-group",children:[(0,ee.jsxs)("div",{className:"gx-group-head",children:[(0,ee.jsx)("span",{className:"gx-group-dir",children:a.dir===""?n("changes.root"):a.dir}),(0,ee.jsx)("span",{className:"gx-count",children:a.files.length})]}),a.files.map(l=>(0,ee.jsxs)("button",{type:"button",className:"gx-file","data-status":l.status,"data-directory":l.isDirectory?"true":"false","data-testid":"git-change-file",title:l.isDirectory?`${n(`status.${l.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${l.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{l.isDirectory||r(l.path,1)},children:[(0,ee.jsx)("span",{className:"gx-badge","data-status":l.status,children:Be(l.status)}),(0,ee.jsxs)("span",{className:"gx-file-name",children:[He(l.path),l.origPath===void 0?null:(0,ee.jsx)("span",{className:"gx-file-orig",children:He(l.origPath)})]}),(0,ee.jsx)("span",{className:"gx-file-stats",children:(0,ee.jsx)(gi,{stat:t.get(l.path)})})]},l.path))]},a.dir))})]})}function gi({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ee.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ee.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var $=require("react");var me="uncommitted",vt={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"};function Kt(e){if(!(e===void 0||e.hash===me))return{hash:e.hash,subject:e.subject}}function cr(e,t){return e===void 0?[]:[{id:vt.copyHash,label:t("commit.menu.copyHash")},{id:vt.copySubject,label:t("commit.menu.copySubject")}]}function dr(e,t){if(t===vt.copyHash)return e.hash;if(t===vt.copySubject)return e.subject}function ur(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var Ze=require("react/jsx-runtime");function pr(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function fr({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,a=n/2,l=e.segments.map((u,d)=>{let g=i(u.from),f=i(u.to),s=u.kind==="pass"?`M ${String(g)} 0 L ${String(f)} ${String(n)}`:u.kind==="into"?`M ${String(g)} 0 C ${String(g)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(a)}`:`M ${String(g)} ${String(a)} C ${String(g)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(n)}`;return(0,Ze.jsx)("path",{d:s,fill:"none",stroke:pr(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(d)}`)});return(0,Ze.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[l,(0,Ze.jsx)("circle",{cx:i(e.lane),cy:a,r:e.merge?4:3.2,fill:pr(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var Vt="git-explorer.leftColumnWidth";function jt(e){return Math.min(560,Math.max(240,e))}function gr(e){if(e==null)return null;let t;try{t=e.getItem(Vt)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function wt(e,t){let n=Math.round(jt(t));if(e!=null)try{e.setItem(Vt,String(n))}catch{}return n}function mr(e){if(e!=null)try{e.removeItem(Vt)}catch{}}function et(e,t){return Math.round(e)===Math.round(t)}var hr=16;function xr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-hr};case"ArrowRight":return{kind:"nudge",delta:hr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var tt=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],Ut="git-explorer.historyColumns",yr=16,De={time:84,author:96,hash:68};function br(e){return tt.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function Jt(e,t){let n=br(e);return Math.min(n.max,Math.max(n.min,t))}function qt(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=br(t);return n<r.min||n>r.max?null:n}function mi(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function Xt(e){if(e==null)return De;let t;try{t=e.getItem(Ut)}catch{return De}if(t===null)return De;let n=mi(t);return n===null?De:{time:qt(n,"time")??De.time,author:qt(n,"author")??De.author,hash:qt(n,"hash")??De.hash}}function xi(e,t){if(e==null)return;let n={};for(let r of tt){let o=t[r.id];o!==De[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(Ut):e.setItem(Ut,JSON.stringify(n))}catch{}}function kt(e,t,n){let r=Math.round(Jt(t,n)),o={...Xt(e),[t]:r};return xi(e,o),o}function vr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-yr};case"ArrowRight":return{kind:"nudge",delta:yr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function wr(e,t){return et(e,t)}var M=require("react/jsx-runtime");var yi=12;function bi(e,t,n,r){if(e===void 0)return;if(e===me)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function Yt(e){return Math.min(116,Math.max(36,e*12))}function vi(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function kr(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function wi({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:a,head:l,cursor:u,onSelect:d,onOpenMenu:g}){return(0,M.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":a?"true":"false","data-head":l?"true":"false","data-cursor":u?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>d(e.hash),onContextMenu:f=>{g!==void 0&&(f.preventDefault(),f.stopPropagation(),g(f.clientX,f.clientY,f.currentTarget))},onKeyDown:f=>{if(g===void 0||!kr(f))return;f.preventDefault(),f.stopPropagation();let s=f.currentTarget.getBoundingClientRect();g(s.left,s.bottom,f.currentTarget)},children:[n===void 0?(0,M.jsx)("span",{className:"gx-graph",style:{width:Yt(r)}}):(0,M.jsx)(fr,{row:n,laneCount:r,height:o}),(0,M.jsxs)("span",{className:"gx-subject",children:[(0,M.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(f=>(0,M.jsxs)("span",{className:"gx-ref","data-kind":f.kind,children:[(0,M.jsx)("span",{className:"gx-ref-name",children:ur(f.name)}),(0,M.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:f.name})]},`${f.kind}:${f.name}`))}),(0,M.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,M.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:$t(e.time)}),(0,M.jsx)("span",{className:"gx-author",children:e.author}),(0,M.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function ki({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:a,onSelect:l}){let u=Yt(t),g=u/Math.max(1,t)/2,f=0,s=0,m=0;for(let y of e.groups)for(let F of y.files){let N=e.stats.get(F.path);N!==void 0&&(f+=N.additions??0,s+=N.deletions??0,m+=1)}return(0,M.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:a("uncommitted.hint"),onClick:l,children:[(0,M.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,M.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:g,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,M.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,M.jsx)("span",{className:"gx-subject-text",children:`${a("uncommitted.label")} (${String(e.fileCount)})`})}),(0,M.jsx)("span",{className:"gx-time",children:m===0?null:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("span",{className:"gx-add",children:`+${String(f)}`})," ",(0,M.jsx)("span",{className:"gx-del",children:`-${String(s)}`})]})}),(0,M.jsx)("span",{className:"gx-author"}),(0,M.jsx)("span",{className:"gx-hash"})]})}var Ci=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function Si({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:a,onReset:l}){let u=d=>tt.find(g=>g.id===d);return(0,M.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:Ci.map(d=>{let g=d.id==="graph"||d.id==="subject"?void 0:u(d.id);return(0,M.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${d.id}`,children:[(0,M.jsx)("span",{className:"gx-colhead-label",children:n(d.key)}),g===void 0?null:(0,M.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(d.key)}`,"aria-valuemin":g.min,"aria-valuemax":g.max,"aria-valuenow":e[g.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${g.id}`,onPointerDown:f=>r(g.id,f),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:f=>a(g.id,f),onDoubleClick:()=>l(g.id)})]},d.id)})})}function Cr(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:a,loadingMore:l,loadError:u,searching:d,search:g,t:f,onSelect:s,onLoadMore:m,onSearch:y,onSelectUncommitted:F,onCommitMenu:N,memory:R}=e,E=(0,$.useRef)(null),[S,D]=(0,$.useState)(0),[oe,ie]=(0,$.useState)(0),j=(0,$.useRef)(!1),[B]=(0,$.useState)(()=>e.columnStorage===void 0?vi():e.columnStorage),[Q,J]=(0,$.useState)(()=>Xt(B)),[v,k]=(0,$.useState)(0),X=mn($n),_=(0,$.useRef)(null),[L,ue]=(0,$.useState)(void 0),C=e.workingTree,H=C!==void 0&&C.fileCount>0,W=H?1:0,U=t.length+W,q=r===void 0?-1:r===me?H?0:-1:t.findIndex(h=>h.hash===r)+(H?1:0),Ce=L===void 0?void 0:L<W?me:t[L-W]?.hash,T=(0,$.useRef)(void 0),K=(0,$.useCallback)(h=>{if(R!==void 0){let b=h===void 0?void 0:h<W?me:t[h-W]?.hash;b===void 0?delete R.cursor:R.cursor=b}ue(h)},[R,t,W]),re=(0,$.useRef)(R?.cursor),xe=(0,$.useRef)(R?.scrollTop);(0,$.useEffect)(()=>{if(re.current===void 0)return;if(L!==void 0){re.current=void 0;return}let h=bi(re.current,t,H,W);h!==void 0&&(re.current=void 0,K(h))},[t,L,H,W]),(0,$.useEffect)(()=>{let h=E.current,b=xe.current;h===null||b===void 0||(xe.current=void 0,h.scrollTop=b,D(h.scrollTop))},[]),(0,$.useEffect)(()=>{let h=E.current;if(h===null)return;let b=()=>{ie(h.clientHeight),k(Math.max(0,h.offsetWidth-h.clientWidth))};if(b(),typeof ResizeObserver>"u")return;let ae=new ResizeObserver(b);return ae.observe(h),()=>ae.disconnect()},[t.length]),(0,$.useEffect)(()=>{l||(j.current=!1)},[l]);let Se=(0,$.useCallback)(()=>{!a||l||j.current||(j.current=!0,m())},[a,l,m]),Ae=h=>{let b=h.currentTarget;D(b.scrollTop),R!==void 0&&(R.scrollTop=b.scrollTop),b.scrollTop+b.clientHeight>=b.scrollHeight-160&&Se()};(0,$.useEffect)(()=>{let h=Ce;if(h===void 0)return;let b=h===me?H?0:-1:t.findIndex(ae=>ae.hash===h)+W;b!==L&&b>=0?K(b):b<0&&K(void 0)},[t,L,Ce,H,W]),(0,$.useEffect)(()=>{let h=T.current!==r;T.current=r,!(!h||L===void 0||r===void 0)&&q>=0&&q!==L&&K(q)},[r,t,L,q]),(0,$.useEffect)(()=>{if(L===void 0)return;let h=E.current;if(h===null)return;let b=Bn({scrollTop:h.scrollTop,viewport:h.clientHeight===0?480:h.clientHeight,rowHeight:X,index:L,rowCount:U});b!==h.scrollTop&&(h.scrollTop=b,D(b),R!==void 0&&(R.scrollTop=b))},[L,U,X,R]),(0,$.useEffect)(()=>{if(L===void 0)return;let h=L-W;h<0||!An(h,t.length,yi)||Se()},[L,t.length,Se,W]);let fe=(0,$.useCallback)(h=>{if(N!==void 0&&kr(h)){let Me=L??(q>=0?q:void 0);if(Me===void 0||Me<W)return;let je=t[Me-W];if(je===void 0)return;let _e=Kt(je);if(_e===void 0)return;h.preventDefault(),K(Me);let it=E.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(Me)}"]`),qe=it?.getBoundingClientRect();N(_e,{x:qe?.left??0,y:qe?.bottom??0},it??h.currentTarget);return}let b=gt({key:h.key,composing:h.nativeEvent.isComposing,alt:h.altKey,ctrl:h.ctrlKey,meta:h.metaKey,shift:h.shiftKey});if(b===null)return;h.preventDefault();let ae=L??(q>=0?q:void 0),ce=mt(ae,b,U,ht(oe===0?480:oe,X));if(ce===void 0)return;if(K(ce),ce===0&&H){F?.();return}let Le=t[ce-W];Le!==void 0&&s(Le.hash)},[t,L,H,oe,N,s,F,U,X,W,q]),Xe=bt(Array.from({length:U},(h,b)=>b),{scrollTop:S,height:oe===0?480:oe,rowHeight:X}),Fe=Math.max(1,Vn(n)),de=(0,$.useCallback)((h,b)=>{if(!(b.button!==0||_.current!==null)){b.preventDefault(),b.stopPropagation();try{b.currentTarget.setPointerCapture(b.pointerId)}catch{return}_.current={pointerId:b.pointerId,startX:b.clientX,baseWidth:Q[h],restWidth:Q[h],id:h},document.body.classList.add("gx-col-resizing")}},[Q]),Re=(0,$.useCallback)(h=>{let b=_.current;if(b===null||b.pointerId!==h.pointerId)return;let ae=Jt(b.id,b.baseWidth+h.clientX-b.startX);J(ce=>({...ce,[b.id]:ae}))},[]),Te=(0,$.useCallback)(h=>{let b=_.current;if(b===null||b.pointerId!==h.pointerId)return;_.current=null,document.body.classList.remove("gx-col-resizing");try{h.currentTarget.releasePointerCapture(h.pointerId)}catch{}let ae=b.baseWidth+h.clientX-b.startX;if(wr(ae,b.baseWidth)){J(ce=>({...ce,[b.id]:b.restWidth}));return}J(kt(B,b.id,ae))},[B]),A=(0,$.useCallback)(h=>{J(kt(B,h,De[h]))},[B]),le=(0,$.useCallback)((h,b)=>{if(b.nativeEvent.isComposing)return;let ae=vr(b.key,b.altKey||b.ctrlKey||b.metaKey||b.shiftKey);if(ae===null)return;if(b.preventDefault(),b.stopPropagation(),ae.kind==="reset"){A(h);return}let ce=tt.find(Me=>Me.id===h);if(ce===void 0)return;let Le=ae.kind==="nudge"?Q[h]+ae.delta:ae.kind==="min"?ce.min:ce.max;J(kt(B,h,Le))},[A,B,Q]),te=(0,$.useMemo)(()=>({"--gx-col-graph":`${String(Yt(Fe))}px`,"--gx-col-time":`${String(Q.time)}px`,"--gx-col-author":`${String(Q.author)}px`,"--gx-col-hash":`${String(Q.hash)}px`,"--gx-row-h":`${String(X)}px`}),[Fe,X,Q]),ye=g.trim()!=="",Ve=ye?f("history.noMatch"):e.emptyTitle??f("history.empty"),We=ye?void 0:e.emptyDescription;return(0,M.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:te,children:[(0,M.jsxs)("header",{className:"gx-pane-head",children:[(0,M.jsx)("span",{children:f("history.title")}),(0,M.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,M.jsx)("span",{className:"gx-spacer"}),(0,M.jsx)("input",{className:"gx-filter",type:"search",value:g,spellCheck:!1,placeholder:f("history.search"),"aria-label":f("history.search"),"data-testid":"gx-history-search",onChange:h=>y(h.currentTarget.value)})]}),t.length===0&&!(H&&!ye)?(0,M.jsxs)("div",{className:"gx-empty",children:[(0,M.jsx)("strong",{children:Ve}),We===void 0?null:(0,M.jsx)("span",{children:We}),e.onRetry===void 0?null:(0,M.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??f("action.retry")})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Si,{widths:Q,gutter:v,t:f,onPointerDown:de,onPointerMove:Re,onPointerEnd:Te,onKeyDown:le,onReset:A}),(0,M.jsx)("div",{className:"gx-scroll",ref:E,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:Ae,onKeyDown:fe,children:(0,M.jsx)("div",{className:"gx-vlist",style:{height:U*X},children:Xe.rows.map(h=>{let b=h*X;if(h===0&&H&&C!==void 0)return(0,M.jsx)(ki,{summary:C,laneCount:Fe,rowHeight:X,top:b,selected:r===me,cursor:L===0,t:f,onSelect:()=>{K(0),F?.()}},"uncommitted");let ae=h-W,ce=t[ae];return ce===void 0?null:(0,M.jsx)(wi,{commit:ce,rowIndex:h,row:n[ae],laneCount:Fe,rowHeight:X,top:b,selected:ce.hash===r,head:ce.hash===o,cursor:h===L,onSelect:Le=>{K(h),s(Le)},onOpenMenu:N===void 0?void 0:(Le,Me,je)=>{let _e=Kt(ce);_e!==void 0&&(K(h),N(_e,{x:Le,y:Me},je))}},ce.hash)})})})]}),(0,M.jsxs)("footer",{className:"gx-loadbar",children:[(0,M.jsx)("span",{children:`${f("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,M.jsx)("span",{className:"gx-del",children:u}),d?(0,M.jsx)("span",{className:"gx-search-status",children:f("history.searching")}):null,(0,M.jsx)("span",{className:"gx-spacer"}),a?(0,M.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:l,onClick:Se,children:f(l?"history.loading":"history.loadMore")}):(0,M.jsx)("span",{children:t.length===0?"":f("history.noMore")})]})]})}var we=require("react");var nt=require("react/jsx-runtime");function Ri(e){return{id:e.id,label:e.label}}function Rr({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=$e(),a=(0,we.useRef)(o);a.current=o,(0,we.useEffect)(()=>()=>{a.current()?.focus({preventScroll:!0})},[]);let l=(0,we.useCallback)(u=>{n(u),r()},[n,r]);if(i.Menu!==void 0){let u=i.Menu;return(0,nt.jsx)(u,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(Ri),onSelect:l,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>a.current(),listClassName:"gx-commit-menu-list"})}return(0,nt.jsx)(Ei,{entries:e,anchor:t,onSelect:l,onClose:r})}var Ti={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Mi={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Sr={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"};function Ei({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,we.useRef)(null),[i,a]=(0,we.useState)(null),[l,u]=(0,we.useState)({left:t.x,top:t.y});(0,we.useEffect)(()=>{let s=o.current;if(s===null)return;let m=8,y=s.offsetWidth,F=s.offsetHeight,N=Math.min(Math.max(t.x,m),Math.max(m,window.innerWidth-y-m)),R=Math.min(Math.max(t.y,m),Math.max(m,window.innerHeight-F-m));u({left:N,top:R})},[t.x,t.y]),(0,we.useEffect)(()=>{let s=y=>{y.target instanceof Node&&o.current?.contains(y.target)!==!0&&r()},m=y=>{y.key!=="Escape"||y.isComposing||(y.preventDefault(),y.stopPropagation(),r())};return document.addEventListener("pointerdown",s),document.addEventListener("keydown",m,!0),()=>{document.removeEventListener("pointerdown",s),document.removeEventListener("keydown",m,!0)}},[r]),(0,we.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]')?.focus({preventScroll:!0})},[]);let d=s=>{let m=Array.from(o.current?.querySelectorAll('[role="menuitem"]')??[]);if(m.length===0)return;let y=m.findIndex(N=>N===document.activeElement),F;s.key==="ArrowDown"?F=y<0?0:(y+1)%m.length:s.key==="ArrowUp"?F=y<0?m.length-1:(y-1+m.length)%m.length:s.key==="Home"?F=0:s.key==="End"&&(F=m.length-1),F!==void 0&&(s.preventDefault(),s.stopPropagation(),m[F]?.focus({preventScroll:!0}))},g=(0,nt.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...Ti,...Mi,...l},onKeyDown:d,onContextMenu:s=>s.preventDefault(),children:e.map(s=>(0,nt.jsx)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":s.id,style:i===s.id?{...Sr,background:"var(--gx-hover)"}:Sr,onMouseEnter:()=>a(s.id),onMouseLeave:()=>a(m=>m===s.id?null:m),onClick:()=>n(s.id),children:s.label},s.id))}),f=$e().createPortal;return f===void 0||typeof document>"u"?g:f(g,document.body)}function Qt(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function Tr(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var Zt="git-explorer.detailHeight";function Mr(e){return Math.min(88,Math.max(6,e))}function Ke(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function rt(e,t){let n=t>0?t:600;return Mr(Math.round(e/n*1e3)/10)}function Er(e,t){let n=t>0?t:600;return e/100*n}function Lr(e){if(e==null)return null;let t;try{t=e.getItem(Zt)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Ct(e,t){let n=Math.round(Mr(t)*10)/10;if(e!=null)try{e.setItem(Zt,String(n))}catch{}return n}function Ir(e){if(e!=null)try{e.removeItem(Zt)}catch{}}function Pr(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var V=require("react");function ot(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function Nr(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function Hr(e,t){let n=Nr(e);if(n!==""){for(let r of t)if(Nr(r.path)===n)return r.workspaceId}}function Dr(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var ke=require("react/jsx-runtime"),Ar=320,Li="min(420px, 100vw - 32px)",Fr=5,St=8,Ii=Object.freeze([]);function Pi(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:Fr,margin:St}):Ni(t,n)}function Ni(e,t){let[n,r]=(0,V.useState)(void 0);return(0,V.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),a=typeof window>"u"?void 0:window,l=Math.min(Ar,(a?.innerWidth??Ar)-St*2),u=Math.max(St,Math.min(i.left,(a?.innerWidth??l)-l-St));r({position:"fixed",left:u,top:i.bottom+Fr,width:l,maxWidth:Li})},[e,t]),n}function Hi(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Di(t,n,o,i)}function Di(e,t,n,r){(0,V.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function Ai(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function Wr(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function a({root:l}){let[u,d]=(0,V.useState)(!1),[g,f]=(0,V.useState)(""),[s,m]=(0,V.useState)(-1),[y,F]=(0,V.useState)(null),N=(0,V.useRef)(null),R=(0,V.useRef)(null),E=(0,V.useRef)(null),S=(0,V.useRef)(null),D=(0,V.useRef)(null),oe=(0,V.useRef)(!1),ie=(0,V.useId)(),j=$e(),B=j.createPortal!==void 0,Q=o===void 0?Ii:o(),J=i!==void 0&&(n===void 0||n()),[,v]=(0,V.useState)(0);(0,V.useEffect)(()=>{if(!(J||r===void 0))return r(()=>v(T=>T+1))},[J,r]);let k=(0,V.useMemo)(()=>Dr(Q,g),[Q,g]),X=Hr(l,Q),_=(0,V.useCallback)(()=>{d(!1),f(""),F(null)},[]),L=(0,V.useCallback)(()=>{oe.current=!0,_(),N.current?.focus({preventScroll:!0})},[_]),ue=(0,V.useCallback)(()=>{oe.current=!0,_()},[_]);(0,V.useLayoutEffect)(()=>{u&&S.current?.focus({preventScroll:!0})},[u]),(0,V.useLayoutEffect)(()=>{if(u||!oe.current)return;oe.current=!1;let T=document.activeElement;(T===null||T===document.body||T===N.current||R.current?.contains(T)===!0)&&N.current?.focus({preventScroll:!0})},[u]),(0,V.useEffect)(()=>{if(k.length===0){m(-1);return}let T=k.findIndex(K=>K.workspaceId===X);m(T===-1?0:T)},[k,X]),(0,V.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[s,k]),(0,V.useEffect)(()=>{if(!u)return;let T=K=>{K.key!=="Escape"||K.isComposing||(K.preventDefault(),L())};return document.addEventListener("keydown",T),()=>document.removeEventListener("keydown",T)},[u,L]);let C=Pi(j,u,N,E);Hi(j,R,E,B,u,ue);let H=()=>{if(u){_();return}d(!0)},W=T=>{if(T.workspaceId===X){L();return}if(i!==void 0){try{i(T.workspaceId)}catch{F(t("workspace.failed"));return}L()}},U=()=>{let T=s<0?void 0:k[s];T!==void 0&&W(T)},q=T=>{if(!(T.metaKey||T.ctrlKey||T.altKey)&&!T.nativeEvent.isComposing){if(T.key==="ArrowDown"||T.key==="ArrowUp"){T.preventDefault();let K=T.key==="ArrowDown"?1:-1;m(re=>Ai(k.length,re,K));return}T.key==="Enter"&&(T.preventDefault(),U())}},Ce=(0,ke.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:E,style:C??void 0,role:"listbox",id:ie,"aria-label":t("workspace.title"),children:[(0,ke.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:S,type:"text",value:g,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":ie,onChange:T=>f(T.target.value),onKeyDown:q}),y===null?null:(0,ke.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:y}),(0,ke.jsx)("div",{className:"gx-workspace-list",children:k.length===0?(0,ke.jsx)("div",{className:"gx-workspace-empty",role:"note",children:Q.length===0?t("workspace.none"):t("workspace.empty")}):k.map((T,K)=>{let re=T.workspaceId===X;return(0,ke.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${T.workspaceId}`,"data-current":re?"true":void 0,"data-active":K===s?"true":void 0,ref:K===s?D:void 0,role:"option","aria-selected":re,title:T.path,onClick:()=>W(T),children:[(0,ke.jsx)("span",{className:"gx-workspace-row-title",children:T.title}),(0,ke.jsx)("span",{className:"gx-workspace-row-path",children:T.path})]},T.workspaceId)})})]});return J?(0,ke.jsxs)("div",{className:"gx-workspace-switch",ref:R,children:[(0,ke.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:N,title:l,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?ie:void 0,onClick:H,children:ot(l)}),u?j.createPortal===void 0?Ce:j.createPortal(Ce,document.body):null]}):(0,ke.jsx)("span",{className:"gx-repo",title:l,children:ot(l)})}return a}var P=require("react/jsx-runtime"),zi=250;function _i(e,t){return e===void 0?"idle":t?"loading":"no-service"}function zr(e,t){let n=_n(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function $i(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var Bi={display:"flex",alignItems:"center",gap:8};function Ki(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Vi=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function ji(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Rt({title:e,description:t,actionLabel:n,onAction:r}){return(0,P.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,P.jsx)("strong",{children:e}),t===void 0?null:(0,P.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function _r(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:a,workspaces:l}=e,u=l===void 0?void 0:Wr({t:r,...l}),d=Tr();function g(f){let s=f.sessionId??t.currentSessionId(),m=(0,x.useRef)(s);m.current=s;let y=(0,x.useMemo)(()=>d.forSession(s),[d,s]),N=(f.useInput??(()=>{}))(c=>c.phase),R=(0,x.useMemo)(()=>o(),[o]),[E]=(0,x.useState)(Rn),[S,D]=(0,x.useState)(()=>({kind:_i(s,R!==void 0)})),[oe,ie]=(0,x.useState)(0),[j,B]=(0,x.useState)([]),[Q,J]=(0,x.useState)(!1),[v,k]=(0,x.useState)(!1),[X,_]=(0,x.useState)(void 0),[L,ue]=(0,x.useState)(()=>y.history.selected),[C,H]=(0,x.useState)(null),W=(0,x.useRef)(null),[U,q]=(0,x.useState)(()=>y.history.search??""),[Ce,T]=(0,x.useState)(!1),K=(0,x.useRef)(""),re=(0,x.useRef)(0),xe=(0,x.useRef)(void 0),Se=(0,x.useRef)(y.history.selected),Ae=(0,x.useRef)(y.history.search!==void 0&&y.history.search!==""),fe=(0,x.useRef)(void 0),[Xe,Fe]=(0,x.useState)(!0),de=(0,x.useMemo)(()=>Ki(),[]),[Re,Te]=(0,x.useState)(()=>gr(de)),A=(0,x.useRef)(null),le=(0,x.useRef)(null),[te,ye]=(0,x.useState)(()=>Lr(de)),Ve=(0,x.useRef)(null),We=(0,x.useRef)(null),h=(0,x.useCallback)(c=>{y.history.selected=c,ue(c)},[y]),b=(0,x.useCallback)(c=>{xe.current=c,h(c),Fe(!1)},[h]),ae=(0,x.useCallback)(()=>{Fe(!1)},[]),ce=(0,x.useCallback)((c,p,I)=>{h(c.hash),H({target:c,anchor:p,trigger:I})},[h]),Le=(0,x.useCallback)(()=>H(null),[]),Me=(0,x.useCallback)(()=>C!==null&&C.trigger.isConnected?C.trigger:W.current?.querySelector('[data-testid="git-history-scroll"]')??null,[C]),je=(0,x.useCallback)(c=>{let p=C;if(H(null),p===null)return;let I=dr(p.target,c);I!==void 0&&ji(I)},[C]),_e=(0,x.useCallback)(c=>{if(c.button!==0||le.current!==null||Vi())return;let p=A.current?.previousElementSibling;if(p instanceof HTMLElement){try{c.currentTarget.setPointerCapture(c.pointerId)}catch{return}le.current={pointerId:c.pointerId,startX:c.clientX,baseWidth:p.getBoundingClientRect().width,restWidth:Re},document.body.classList.add("gx-pane-resizing")}},[Re]),it=(0,x.useCallback)(c=>{let p=le.current;p===null||p.pointerId!==c.pointerId||Te(jt(p.baseWidth+c.clientX-p.startX))},[]),qe=(0,x.useCallback)(c=>{let p=le.current;if(p===null||p.pointerId!==c.pointerId)return;le.current=null,document.body.classList.remove("gx-pane-resizing");try{c.currentTarget.releasePointerCapture(c.pointerId)}catch{}let I=p.baseWidth+c.clientX-p.startX;if(et(I,p.baseWidth)){Te(p.restWidth);return}Te(wt(de,I))},[de]),Mt=(0,x.useCallback)(()=>{mr(de),Te(null)},[de]),Qr=(0,x.useCallback)(c=>{if(c.nativeEvent.isComposing)return;let p=xr(c.key,c.altKey||c.ctrlKey||c.metaKey||c.shiftKey);if(p===null)return;if(c.preventDefault(),c.stopPropagation(),p.kind==="reset"){Mt();return}if(p.kind==="min"||p.kind==="max"){let O=p.kind==="min"?240:560;Te(wt(de,O));return}let I=A.current?.previousElementSibling,pe=I instanceof HTMLElement?I.getBoundingClientRect().width:Re??240;Te(wt(de,pe+p.delta))},[de,Mt,Re]),tn=(0,x.useCallback)(()=>{let c=Ve.current?.parentElement;return c instanceof HTMLElement?c.getBoundingClientRect().height:0},[]),at=(0,x.useCallback)(()=>tn()||600,[tn]),nn=(0,x.useCallback)(()=>{let c=at();return Ke(Er(te===null?38:te,c),c)},[at,te]),Zr=(0,x.useCallback)(c=>{if(c.button!==0||We.current!==null)return;let p=Ve.current?.parentElement;if(!(p instanceof HTMLElement))return;let I=Ve.current?.nextElementSibling;if(I instanceof HTMLElement){try{c.currentTarget.setPointerCapture(c.pointerId)}catch{return}We.current={pointerId:c.pointerId,startY:c.clientY,baseHeight:I.getBoundingClientRect().height,columnHeight:p.getBoundingClientRect().height||600,restHeight:te},document.body.classList.add("gx-row-resizing")}},[te]),eo=(0,x.useCallback)(c=>{let p=We.current;if(p===null||p.pointerId!==c.pointerId)return;let I=Ke(p.baseHeight-(c.clientY-p.startY),p.columnHeight);ye(rt(I,p.columnHeight))},[]),Et=(0,x.useCallback)(c=>{let p=We.current;if(p===null||p.pointerId!==c.pointerId)return;We.current=null,document.body.classList.remove("gx-row-resizing");try{c.currentTarget.releasePointerCapture(c.pointerId)}catch{}let I=Ke(p.baseHeight-(c.clientY-p.startY),p.columnHeight);if(et(I,p.baseHeight)){ye(p.restHeight);return}ye(Ct(de,rt(I,p.columnHeight)))},[de]),Lt=(0,x.useCallback)(()=>{Ir(de),ye(null)},[de]),to=(0,x.useCallback)(c=>{if(c.nativeEvent.isComposing)return;let p=Pr(c.key,c.altKey||c.ctrlKey||c.metaKey||c.shiftKey);if(p===null)return;if(c.preventDefault(),c.stopPropagation(),p.kind==="reset"){Lt();return}let I=at();if(p.kind==="min"||p.kind==="max"){let O=p.kind==="min"?Ke(180,I):Ke(I,I);ye(Ct(de,rt(O,I)));return}let pe=Ke(nn()+p.delta,I);ye(Ct(de,rt(pe,I)))},[at,nn,de,Lt]);(0,x.useEffect)(()=>()=>{le.current!==null&&document.body.classList.remove("gx-pane-resizing"),We.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,x.useEffect)(()=>{if(s===void 0||f.openView===void 0)return;let c=t.views;if(c?.bind!==void 0)return c.bind(s,f.openView)},[s,f.openView,t]),(0,x.useEffect)(()=>{if(s===void 0){D({kind:"idle"});return}if(R===void 0){D({kind:"no-service"});return}let c=!0;return D({kind:"loading"}),_(void 0),re.current+=1,K.current="",Ae.current?Ae.current=!1:q(""),T(!1),Promise.resolve().then(()=>R.snapshot({sessionId:s})).then(p=>{if(!c)return;let I=Pe(p);if(!I.ok){D({kind:"failed",message:I.message});return}let pe=I.result;if(!pe.ok){D({kind:"failed",message:pe.error.message===""?pe.error.code:pe.error.message});return}let O=pe.snapshot;D({kind:"ready",snapshot:O}),B(O.commits),J(O.commits.length<O.counts.commits);let se=xe.current;xe.current=void 0;let ge=Se.current;Se.current=void 0,ue(be=>{if(se!==void 0)return se;let Je=Qe(O.status).length>0;return ge!==void 0?ge===me?Je?ge:O.commits[0]?.hash:ge:be===me?Je?be:O.commits[0]?.hash:be!==void 0&&O.commits.some(ve=>ve.hash===be)?be:O.commits[0]?.hash})}).catch(p=>{c&&D({kind:"failed",message:Ne(p)})}),()=>{c=!1}},[s,R,oe]),(0,x.useEffect)(()=>{L!==void 0&&(y.history.selected=L)},[y,L]),(0,x.useEffect)(()=>{U===""?delete y.history.search:y.history.search=U},[y,U]),(0,x.useEffect)(()=>{let c=f.viewRequest;if(c==null||c.view!==Ee)return;let p=`${c.view}:${c.focus}`;fe.current!==p&&(fe.current=p,zr(c.focus,{select:b,complete:()=>f.completeViewRequest?.()}))},[f.viewRequest,f.completeViewRequest,b]),(0,x.useEffect)(()=>{let c=t.viewFocus;if(c===void 0||s===void 0)return;let p=()=>{let I=c.take(Ee);I!==void 0&&zr(I,{select:b})};return p(),c.subscribe(p)},[t,s,b]);let no=(0,x.useMemo)(()=>Kn(j),[j]),he=S.kind==="ready"?S.snapshot:void 0,st=(0,x.useMemo)(()=>he===void 0?[]:Qe(he.status),[he]),It=(0,x.useMemo)(()=>{let c=new Map;for(let p of he?.stats??[])c.set(p.path,{additions:p.additions,deletions:p.deletions});return c},[he]),lt=(0,x.useMemo)(()=>{let c=new Map;for(let p of he?.branches??[]){let I=c.get(p.hash);I===void 0?c.set(p.hash,[{kind:p.kind,name:p.name,head:p.head}]):I.push({kind:p.kind,name:p.name,head:p.head})}return c},[he]);(0,x.useEffect)(()=>{if(s===void 0||R===void 0||S.kind!=="ready")return;let c=U.trim();if(c===K.current)return;let p=s,I=re.current+1;if(re.current=I,_(void 0),k(!1),c===""){K.current="",T(!1);let O=S.snapshot.commits;B(O),J(O.length<S.snapshot.counts.commits),ue(se=>se===me||se!==void 0&&O.some(ge=>ge.hash===se)?se:O[0]?.hash);return}T(!0);let pe=setTimeout(()=>{K.current=c,Promise.resolve().then(()=>R.query(Qt(s,c,0))).then(O=>{if(re.current!==I||m.current!==p)return;let se=Pe(O);if(!se.ok){_(se.message);return}let ge=se.result;if(!ge.ok){_(ge.error.message===""?ge.error.code:ge.error.message);return}let be=ge.page,Je=lt;B(be.commits.map(ve=>({...ve,refs:Je.get(ve.hash)??[]}))),J(be.hasMore),ue(ve=>ve===me||ve!==void 0&&be.commits.some(Oe=>Oe.hash===ve)?ve:be.commits[0]?.hash)}).catch(O=>{re.current===I&&_(Ne(O))}).finally(()=>{re.current===I&&T(!1)})},zi);return()=>{clearTimeout(pe)}},[U,s,R,S.kind,lt]);let ro=(0,x.useCallback)(()=>{if(s===void 0||R===void 0||!Q||v)return;let c=s,p=K.current,I=re.current;k(!0),_(void 0),Promise.resolve().then(()=>R.query(Qt(s,p,j.length))).then(pe=>{if(m.current!==c||re.current!==I)return;let O=Pe(pe);if(!O.ok){_(O.message);return}let se=O.result;if(!se.ok){_(se.error.message===""?se.error.code:se.error.message);return}let ge=se.page;B(be=>{let Je=new Set(be.map(Oe=>Oe.hash)),ve=ge.commits.filter(Oe=>!Je.has(Oe.hash)).map(Oe=>({...Oe,refs:lt.get(Oe.hash)??[]}));return ve.length===0?be:[...be,...ve]}),J(ge.hasMore)}).catch(pe=>_(Ne(pe))).finally(()=>k(!1))},[s,R,Q,v,j.length,lt]),oo=(0,x.useMemo)(()=>{let c=t.views??{open:(p,I)=>t.openView?.(p,I)??!1};return yt({views:c,sessionId:s??""})},[t,s]),rn=(c,p=1)=>{s!==void 0&&oo(c,p)},io=(0,x.useMemo)(()=>{let c={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(p,I)=>t.openViewOrSwitch?.(p,I)??{opened:!1,focused:!1}}};return Gn({seam:c,sessionId:s??""})},[t,s]),ao=(c,p=1)=>{s!==void 0&&L!==void 0&&io(L,c,p)},on=(0,x.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let p={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return On({seam:p,sessionId:s??""})},[t,s]),an=(0,x.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let p={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return zn({seam:p,sessionId:s??""})},[t,s]),so=c=>{let p=f.inputActions;if(s===void 0||p===void 0)return"failed";let I=i?.(s),pe=er({captureSpan:()=>{let O=p.captureInsertion?.();return O===void 0?void 0:{start:O.start,end:O.end,draftRev:O.draftRev}},insertReference:(O,se)=>I?.insertReference?.(O,se)??!1,insertText:(O,se)=>p.insertText?.(O,se)??!1,canInsertReference:a?.()===!0},c);return pe!=="failed"?I?.focus?.():I?.notify?.("error",r("reference.failed")),pe},Ue=(0,x.useCallback)(()=>ie(c=>c+1),[]),Qi=()=>ie(c=>c+1);(0,x.useEffect)(()=>$i(E,Ue),[E,Ue]);let Ie=he?.head,ct=st.reduce((c,p)=>c+p.files.length,0),dt=(0,x.useMemo)(()=>ct===0?void 0:{groups:st,stats:It,fileCount:ct},[ct,st,It]),lo=(0,x.useMemo)(()=>{if(L===void 0)return;let c=j.find(p=>p.hash===L);return c===void 0?void 0:c.refs.map(p=>p.name)},[j,L]),co=(0,x.useMemo)(()=>cr(C?.target,r),[C,r]);return(0,P.jsxs)("section",{ref:W,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":S.kind,"data-session":s??"","data-testid":"git-explorer-view",children:[(0,P.jsxs)("header",{className:"gx-head",children:[(0,P.jsxs)("div",{className:"gx-head-main",children:[(0,P.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,P.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,P.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,P.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,P.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,P.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),he===void 0?(0,P.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,P.jsx)("span",{className:"gx-repo",title:he.root,children:ot(he.root)}):(0,P.jsx)(u,{root:he.root}),Ie?.branch===null||Ie?.branch===void 0?null:(0,P.jsx)("span",{className:"gx-branch",children:Ie.branch}),Ie?.detached===!0?(0,P.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,Ie?.ahead!==void 0&&Ie.ahead>0?(0,P.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(Ie.ahead)}`}):null,Ie?.behind!==void 0&&Ie.behind>0?(0,P.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(Ie.behind)}`}):null]}),(0,P.jsxs)("div",{className:"gx-head-meta",style:Bi,children:[he===void 0?null:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)("span",{children:[r("head.changes")," ",(0,P.jsx)("b",{children:ct})]}),(0,P.jsxs)("span",{children:[r("head.commits")," ",(0,P.jsx)("b",{children:he.counts.commits})]}),(0,P.jsxs)("span",{children:[r("head.branches")," ",(0,P.jsx)("b",{children:he.counts.branches})]})]}),(0,P.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:S.kind==="loading",onClick:Ue,children:"\u21BB"})]})]}),s===void 0?(0,P.jsx)(Rt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):S.kind==="no-service"?(0,P.jsx)(Rt,{title:r("state.noService.title"),description:r("state.noService.description")}):S.kind==="loading"?(0,P.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):S.kind==="failed"?(0,P.jsx)(Rt,{title:r("state.failed.title"),description:S.message,actionLabel:r("action.retry"),onAction:Ue}):S.kind==="ready"&&!S.snapshot.isRepository?(0,P.jsx)(Rt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Ue}):S.kind==="ready"?(0,P.jsxs)("div",{className:"gx-body",style:Re===null?void 0:{"--gx-left-col":`${Re}px`},children:[(0,P.jsx)(ir,{groups:st,stats:It,t:r,onOpen:rn,claimFocus:Xe,onFocusClaimed:ae,memory:y.changes}),(0,P.jsx)("div",{ref:A,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":Re??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:_e,onPointerMove:it,onPointerUp:qe,onPointerCancel:qe,onLostPointerCapture:qe,onKeyDown:Qr,onDoubleClick:Mt}),(0,P.jsxs)("div",{className:"gx-col",style:te===null?void 0:{"--gx-detail-h":`${String(te)}%`},children:[(0,P.jsx)(Cr,{commits:j,graph:no,selectedHash:L,headHash:S.snapshot.head?.hash??null,total:S.snapshot.counts.commits,hasMore:Q,loadingMore:v,loadError:X,searching:Ce,search:U,t:r,onSelect:h,onLoadMore:ro,onSearch:q,workingTree:dt,onSelectUncommitted:()=>h(me),onCommitMenu:ce,memory:y.history,...S.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Ue,retryLabel:r("action.retry")}:{}}),(0,P.jsx)("div",{ref:Ve,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":te??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:Zr,onPointerMove:eo,onPointerUp:Et,onPointerCancel:Et,onLostPointerCapture:Et,onKeyDown:to,onDoubleClick:Lt}),L===me&&dt!==void 0?(0,P.jsx)(lr,{groups:dt.groups,stats:dt.stats,t:r,onOpen:rn}):(0,P.jsx)(sr,{sessionId:s,hash:L,remote:R,t:r,onSelect:h,onOpenFile:ao,...on===void 0?{}:{onCompareToHead:on},...an===void 0?{}:{onReviewCommit:an},refs:lo,...f.inputActions===void 0?{}:{inputActions:f.inputActions},...N===void 0?{}:{phase:N},sourceAvailable:a?.()===!0,onReference:so})]})]}):null,C===null?null:(0,P.jsx)(Rr,{entries:co,anchor:C.anchor,onSelect:je,onClose:Le,returnFocus:Me})]})}return g}var Br=["slots","locale","workbench","remote"];function $r(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function Kr(e){return()=>{try{let n=e.remote?.gitExplorer;if($r(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if($r(n))return n}catch{}let t=Vr(e);return t===void 0?void 0:Cn(t)}}function Vr(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${yn}/${r}`,o,i)}function jr(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,a=o.focus,l=o.notify;return{...typeof i=="function"?{insertReference:(u,d)=>i.call(o,u,d)}:{},...typeof a=="function"?{focus:()=>a.call(o)}:{},...typeof l=="function"?{notify:(u,d)=>l.call(o,u,d)}:{}}}}function qr(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>Ji(e),watch:Ur(e),list:t,startSession:n}}function Ur(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function Ji(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Tt;function Jr(e){let t=e.locale.bind(Ye);Tt?.();let n=e.locale.register(Ye,{zh:sn,en:ln});Tt=n;let r=Xn(typeof document>"u"?void 0:document),o=gn(e),i=Kr(e),a=jr(e),l=rr(e,()=>nr(e.workbench)),u=Hn({store:Sn(i),t});e.slots.inject(At,()=>e.slots.register({name:At,id:xn,order:30,locale:Ye},u));let d=e.workbench;if(d!=null){let g=qr(e),f=_r({workbench:d,version:d.version,t,remote:i,reference:a,referenceSourceAvailable:()=>l.available,workspaces:g});e.slots.inject(Dt,()=>e.slots.register({name:Dt,id:Ee,order:110,label:()=>t("tab.label"),locale:Ye},f))}return()=>{r(),o(),l.dispose(),n(),Tt===n&&(Tt=void 0)}}var Xr={groupChanges:Qe,formatCommitDetail:xt,createJump:yt,computeWindow:bt},Yr={name:"dsh-git-explorer",inject:Br,apply:Jr,__test:Xr},Xi=Yr;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
