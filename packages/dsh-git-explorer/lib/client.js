window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Dt=Object.defineProperty;var Do=Object.getOwnPropertyDescriptor;var Fo=Object.getOwnPropertyNames;var Wo=Object.prototype.hasOwnProperty;var Go=(e,t)=>{for(var n in t)Dt(e,n,{get:t[n],enumerable:!0})},Oo=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Fo(t))!Wo.call(e,o)&&o!==n&&Dt(e,o,{get:()=>t[o],enumerable:!(r=Do(t,o))||r.enumerable});return e};var _o=e=>Oo(Dt({},"__esModule",{value:!0}),e);var Pa={};Go(Pa,{__test:()=>mo,apply:()=>fo,boot:()=>Dn,clientPlugin:()=>ho,createReferenceResolver:()=>co,createRemoteResolver:()=>so,createRpcCall:()=>lo,createWorkspaceSwitch:()=>uo,createWorkspaceWatch:()=>po,default:()=>La,inject:()=>ao});module.exports=_o(Pa);var mn={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},hn={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.disabled.hash":"Incomplete commit hash","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.noService":"This host does not support write actions","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var bn=require("react"),vn=14,zo="--dsh-content-font-size",gn=vn;function Bo(e,t){return Math.max(e,Math.round(e*t/vn))}function Ko(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function wn(){return typeof document>"u"||document.body===null?gn:Ko(document.body.style.getPropertyValue(zo),gn)}var Ft=wn(),Wt=new Set;function xn(){return Ft}function $o(e){return Wt.add(e),()=>{Wt.delete(e)}}function Vo(e){if(e!==Ft){Ft=e;for(let t of[...Wt])t()}}function yn(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function jo(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function qo(e){try{let t=e.get?.("theme");if(yn(t))return t}catch{}try{let t=e.theme;if(yn(t))return t}catch{}}function kn(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let s=qo(i);if(s===void 0)return;let c=()=>{try{let h=jo(s.getTheme());Vo(h??wn())}catch{}};c();let u=i.on?.("theme/change",c);if(typeof u!="function")return;let p=u;return n=p,p});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function Cn(e){let t=(0,bn.useSyncExternalStore)($o,xn,xn);return Bo(e,t)}var Gt="conversation.view",Le="git-explorer";var Ot="conversation.session.header.actions",Sn="git-branch";var Qe="git-explorer",Rn="gitExplorer";var O=require("react");var Tn=Object.freeze([]);function Mn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:Tn}));let r=[];return e.forEach((o,i)=>{let s=Uo(o.name,n);s!==void 0&&r.push({match:{branch:o,ranges:Jo(s)},order:i,run:Xo(s)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function _t(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&zt(n.branch))return t}return-1}function En(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return _t(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&zt(o.branch))return r}return t}function Ln(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!zt(n.branch)))return n.branch}function zt(e){return e.worktreePath===void 0}function Uo(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),s=-1;for(let c=r;c<e.length;c+=1)if(e.charAt(c).toLowerCase()===i){s=c;break}if(s===-1)return;n.push(s),r=s+1}return n}function Jo(e){let t=e[0];if(t===void 0)return Tn;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let s=e[i];if(s!==void 0){if(s===o){o=s+1;continue}n.push([r,o]),r=s,o=s+1}}return n.push([r,o]),n}function Xo(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Pn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var Yo="0".repeat(40);async function In(e,t){if(e===void 0)return!1;let n=e.run;if(typeof n!="function")return!1;try{let r=await n.call(e,{sessionId:t,operation:"checkout",hash:Yo});return Ee(r).ok}catch{return!1}}function Ee(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Pe(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var ft="service-unavailable",Qo=Object.freeze({status:"idle",revision:0,sessionId:null}),Bt;function Zo(e){let t=Qo,n=-1,r=0,o=new Set,i=p=>{t=p;for(let h of[...o])h()},s=p=>t.sessionId===p&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(p){return o.add(p),()=>{o.delete(p)}},getSnapshot:()=>t,load:async p=>{if(s(p))return;let h=e(),f=++r,a=t.revision,x=t.sessionId===p;i({status:"loading",...x&&t.list!==void 0?{list:t.list}:{},revision:a,sessionId:p});let y=()=>f!==r||t.revision!==a;if(typeof h?.branches!="function"){if(y())return;i({status:"error",error:ft,revision:a,sessionId:p});return}try{let W=await h.branches({sessionId:p});if(y())return;let N=Ee(W);if(!N.ok){i({status:"error",error:N.message,revision:a,sessionId:p});return}if(N.result.ok===!1){i({status:"error",error:N.result.error.message,revision:a,sessionId:p});return}n=a,i({status:"ready",list:N.result.list,revision:a,sessionId:p})}catch(W){if(y())return;i({status:"error",error:Pe(W),revision:a,sessionId:p})}},switchTo:async(p,h)=>{let f=()=>t.sessionId!==p,a=e();if(typeof a?.switchBranch!="function")return f()||i({...t,error:ft}),{switched:!1};try{let x=await a.switchBranch({sessionId:p,name:h}),y=Ee(x),W=y.ok?y.result.ok===!1?y.result.error.message:void 0:y.message;if(W!==void 0)return f()||i({...t,error:W}),{switched:!1};if(f())return{switched:!0};let N=y.ok&&y.result.ok===!0?y.result:void 0,S=N===void 0?h:N.branch,b=t.list;return i({status:b===void 0?t.status:"ready",...b===void 0?{}:{list:{...b,detached:!1,headHash:null,branches:b.branches.map(w=>({...w,current:w.name===S}))}},revision:t.revision+1,sessionId:p}),N===void 0||N.stash===void 0?{switched:!0}:{switched:!0,stash:N.stash}}catch(x){return f()||i({...t,error:Pe(x)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function ei(e){return Bt=Zo(e),Bt}var Nn=ei;function Hn(){return Bt}var We=require("react"),ti=Object.freeze({}),mt=null,Kt;function Dn(e){mt=e}function Ge(){if(Kt!=null)return Kt;if(mt===null)return ti;let e=An(mt,"@deepseek-ai/dsh-client-ui-primitives"),t=An(mt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,s=t?.createPortal,c=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof s=="function"?{createPortal:s}:{},...typeof c=="function"?{Menu:c}:{}}}function An(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var Fn={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},Wn=e=>(0,We.createElement)("svg",{...Fn,className:e.className},(0,We.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,We.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,We.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,We.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,We.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),Gn=e=>(0,We.createElement)("svg",{...Fn,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,We.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var _=require("react/jsx-runtime"),On=320,ni="min(420px, 100vw - 32px)",_n=5,ht=8;function ri(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:_n,margin:ht})??void 0:oi(t,n)}function oi(e,t){let[n,r]=(0,O.useState)(void 0);return(0,O.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),c=Math.min(On,Math.max(160,window.innerWidth-ht*2)),u=Math.min(Math.max(s.right-c,ht),window.innerWidth-c-ht);r({left:u,top:s.bottom+_n,width:c})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function ii(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}ai(t,n,o,i)}function ai(e,t,n,r){(0,O.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function si(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,c]=o;s>r&&n.push((0,_.jsx)("span",{children:e.slice(r,s)},`plain-${i}`)),n.push((0,_.jsx)("span",{className:"gx-branch-match",children:e.slice(s,c)},`hit-${i}`)),r=c}),r<e.length&&n.push((0,_.jsx)("span",{children:e.slice(r)},"tail")),n}function li(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function ci(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function zn({store:e,t}){function n({sessionId:r}){let o=(0,O.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,s]=(0,O.useState)(!1),[c,u]=(0,O.useState)(""),[p,h]=(0,O.useState)(-1),[f,a]=(0,O.useState)(null),[x,y]=(0,O.useState)(null),W=(0,O.useRef)(r);W.current=r;let N=(0,O.useRef)(null),S=(0,O.useRef)(null),b=(0,O.useRef)(null),w=(0,O.useRef)(null),P=(0,O.useRef)(null),ae=(0,O.useRef)(!1),ue=(0,O.useId)(),j=(0,O.useId)(),$=Ge(),Z=$.createPortal!==void 0,X=$.IconBranch??Wn,k=$.IconChevron??Gn,R=o.list,Y=R===void 0?void 0:li(R.root),z=(0,O.useMemo)(()=>Mn(R?.branches??[],c),[R,c]),I=(0,O.useCallback)(()=>{s(!1),u(""),y(null)},[]),he=(0,O.useCallback)(()=>{ae.current=!0,I(),S.current?.focus({preventScroll:!0})},[I]),T=(0,O.useCallback)(()=>{ae.current=!0,I()},[I]);(0,O.useEffect)(()=>{I(),a(null),r!==void 0&&e.load(r)},[e,r,I]),(0,O.useLayoutEffect)(()=>{i&&w.current?.focus({preventScroll:!0})},[i]),(0,O.useLayoutEffect)(()=>{if(i||!ae.current)return;ae.current=!1;let F=document.activeElement;(F===null||F===document.body||F===S.current||N.current?.contains(F)===!0)&&S.current?.focus({preventScroll:!0})},[i]),(0,O.useEffect)(()=>{h(_t(z))},[z]),(0,O.useEffect)(()=>{P.current?.scrollIntoView?.({block:"nearest"})},[p,z]),(0,O.useEffect)(()=>{if(!i)return;let F=J=>{J.key!=="Escape"||J.isComposing||(J.preventDefault(),he())};return document.addEventListener("keydown",F),()=>document.removeEventListener("keydown",F)},[i,he]);let D=ri($,i,S,b);ii($,N,b,Z,i,T);let A=()=>{if(i){I();return}s(!0),r!==void 0&&e.load(r)},q=()=>{r!==void 0&&e.load(r)},U=async F=>{if(f!==null||F.worktreePath!==void 0)return;if(F.current){he();return}if(r===void 0)return;a(F.name);let J=await e.switchTo(r,F.name);if(W.current===r&&(a(null),!!J.switched)){if(e.load(r),J.stash?.conflict===!0){y(J.stash);return}he()}},ke=()=>{let F=Ln(z,p);F!==void 0&&U(F)},E=F=>{if(!(F.metaKey||F.ctrlKey||F.altKey)&&!F.nativeEvent.isComposing){if(F.key==="ArrowDown"||F.key==="ArrowUp"){F.preventDefault();let J=F.key==="ArrowDown"?1:-1;h(se=>En(z,se,J));return}F.key==="Enter"&&(F.preventDefault(),ke())}};if(r===void 0)return null;let K=R?.branches.find(F=>F.current)?.name,me=R===void 0?t("branch.loading"):R.detached?R.headHash??t("head.detached"):K??t("branch.unborn");if(!i&&R?.isRepository!==!0)return null;let Te=`${t("head.detached")} ${R?.headHash??""}`.trim(),be=R?.detached===!0?Te:me,Me=R?.isRepository===!0?R.worktree:void 0,pe=Me===void 0?void 0:ci(Me,t),Be=t("branch.worktreeSep"),De=pe===void 0?be:pe.description,qe=pe===void 0||Me?.dirty!==!0?`${t("branch.title")}: ${be}`:`${t("branch.title")}: ${be}${Be}${pe.description}`,Ke=o.error===ft?t("state.noService.title"):o.error,Ue=(0,_.jsxs)("div",{ref:b,id:j,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:On,maxWidth:ni,...D},children:[x?.conflict===!0?(0,_.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,_.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),x.message===void 0||x.message===""?null:(0,_.jsx)("span",{className:"gx-branch-warning-detail",children:x.message})]}):null,R===void 0||Y===void 0?null:(0,_.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:R.root,children:[(0,_.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,_.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,_.jsx)("span",{className:"gx-branch-scope-parent",children:Y.parent}),(0,_.jsx)("span",{className:"gx-branch-scope-name",children:Y.name})]})]}),(0,_.jsx)("input",{ref:w,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:c,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":R===void 0?void 0:ue,"aria-activedescendant":p>=0&&R!==void 0?`${ue}-option-${p}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:F=>u(F.target.value),onKeyDown:E}),Ke!==void 0?(0,_.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,_.jsx)("span",{className:"gx-branch-error-text",children:Ke}),(0,_.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:q,children:t("action.retry")})]}):null,o.status==="loading"&&R===void 0?(0,_.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,R!==void 0?(0,_.jsxs)("div",{className:"gx-branch-list",id:ue,role:"listbox","aria-label":t("branch.title"),children:[R.branches.length===0?(0,_.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,R.branches.length>0&&z.length===0?(0,_.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,z.map((F,J)=>{let se=F.branch,ve=J===p;return(0,_.jsxs)("button",{ref:ve?P:void 0,type:"button",role:"option",id:`${ue}-option-${J}`,"aria-selected":ve,"data-active":ve?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${se.name}`,"data-current":se.current?"true":void 0,"aria-current":se.current?"true":void 0,title:se.worktreePath===void 0?se.name:`${se.name} ${t("branch.worktree")}: ${se.worktreePath}`,disabled:f!==null||se.worktreePath!==void 0,onClick:()=>{U(se)},children:[(0,_.jsx)("span",{className:"gx-branch-row-name",children:si(se.name,F.ranges)}),se.worktreePath===void 0?null:(0,_.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),se.current?(0,_.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},se.name)})]}):null]});return(0,_.jsxs)("div",{className:"gx-branch-action",ref:N,children:[(0,_.jsxs)("button",{ref:S,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":qe,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?j:void 0,title:De,onClick:A,children:[(0,_.jsx)(X,{className:"gx-branch-icon"}),(0,_.jsx)("span",{className:"gx-branch-name",title:be,children:me}),pe===void 0||Me?.dirty!==!0?null:(0,_.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:pe.dot?t("branch.worktreeDirty"):void 0,children:[pe.additions>0?(0,_.jsxs)("span",{className:"gx-branch-add",children:["+",pe.additions]}):null,pe.deletions>0?(0,_.jsxs)("span",{className:"gx-branch-del",children:["\u2212",pe.deletions]}):null,pe.dot?(0,_.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,_.jsx)(k,{className:"gx-branch-chevron"})]}),i?$.createPortal===void 0?Ue:$.createPortal(Ue,document.body):null]})}return n}function Bn(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function gt(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function xt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function yt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function Kn(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var di={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function Ve(e){return di[e]}var $n={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function ui(e,t){return($n[e]??0)>=($n[t]??0)?e:t}function Vn(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function $t(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function pi(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:ui(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let s=i[0];if(s==="1"){let c=i.slice(2),u=c.slice(0,2),p=$t(c,7);p!==""&&r({path:p,status:Vn(u),staged:u[0]!==".",isDirectory:!1})}else if(s==="2"){let c=i.slice(2),u=c.slice(0,2),p=$t(c,8),h=t[o+1]??"";p!==""&&h!==""&&(o+=1,r({path:p,status:Vn(u),staged:u[0]!==".",isDirectory:!1,origPath:h}))}else if(s==="u"){let c=i.slice(2),u=$t(c,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(s==="?"){let c=i.slice(2);if(c==="")continue;let u=c.endsWith("/");r({path:u?c.slice(0,-1):c,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function fi(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function Vt(e){let t=new Map;for(let n of e){let r=fi(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function Ze(e){return Vt(pi(e))}function jt(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let s=Math.floor(i/7);if(s<5)return`${s}w`;let c=Math.floor(i/30);return c<12?`${c}mo`:`${Math.floor(i/365)}y`}function bt(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:jt(e.time,t)}}function vt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function jn({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=typeof n=="string"?n.trim().toLowerCase():"";if(i===""||typeof r!="string")return;let s=r.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(s==="")return;let c=Number.isFinite(o)&&o>0?Math.floor(o):1,u=`git:${i}:${String(c)}:${s}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("fs-explorer",u);let p=e.openViewOrSwitch("fs-explorer",u);if(p.focused){e.viewFocus?.take?.("fs-explorer");return}if(p.opened)return;e.viewFocus?.take?.("fs-explorer")}e.views?.open(t,"fs-explorer",u)!==!0&&e.openView?.("fs-explorer",u)!==!0&&e.viewFocus?.request?.("fs-explorer",u)}}function qn({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(r==="")return;let o=`compare:${r}:HEAD`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("pr-explorer",o);let i=e.openViewOrSwitch("pr-explorer",o);if(i.focused){e.viewFocus?.take?.("pr-explorer");return}if(i.opened)return;e.viewFocus?.take?.("pr-explorer")}e.views?.open(t,"pr-explorer",o)!==!0&&e.openView?.("pr-explorer",o)!==!0&&e.viewFocus?.request?.("pr-explorer",o)}}function Un({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("review-map",o);let i=e.openViewOrSwitch("review-map",o);if(i.focused){e.viewFocus?.take?.("review-map");return}if(i.opened)return;e.viewFocus?.take?.("review-map")}e.views?.open(t,"review-map",o)!==!0&&e.openView?.("review-map",o)!==!0&&e.viewFocus?.request?.("review-map",o)}}var mi=/^commit:([0-9a-f]{4,64})$/iu;function Jn(e){if(e===void 0)return;let t=mi.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var Xn=24;function wt(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),s=Math.max(0,e.length-i-o*2),c=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(c,0),s),p=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,p),startIndex:u,endIndex:p}}function Yn(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return Bn({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function Qn(e){let t=[],n=[],r=[],o=0,i=[],s=()=>r.length===0?o++:(r.sort((h,f)=>h-f),r.shift()??o++),c=p=>{p!==null&&!r.includes(p)&&r.push(p)},u=()=>{let p=t.indexOf(null);return p>=0?p:(t.push(null),n.push(null),t.length-1)};for(let p of e){let h=[...t],f=[...n],a=h.indexOf(p.hash),x=a>=0;x||(a=u());let y=x?n[a]??null:null;y===null&&(y=s(),n[a]=y);for(let b=0;b<h.length;b+=1)b!==a&&h[b]===p.hash&&(c(n[b]??null),t[b]=null,n[b]=null);let W=p.parents[0];W===void 0?(c(n[a]??null),t[a]=null,n[a]=null):(t[a]=W,n[a]=y);let N=[];for(let b=1;b<p.parents.length;b+=1){let w=p.parents[b];if(w===void 0)continue;let P=t.indexOf(w);P<0&&(P=u(),t[P]=w),n[P]===null&&(n[P]=s()),N.push(P)}let S=[];for(let b=0;b<h.length;b+=1){let w=h[b];if(w===null)continue;let P=f[b]??y;w===p.hash?S.push({kind:"into",from:b,to:a,color:P}):S.push({kind:"pass",from:b,to:b,color:P})}W!==void 0&&S.push({kind:"out",from:a,to:a,color:n[a]??y});for(let b of N)S.push({kind:"out",from:a,to:b,color:n[b]??y});for(i.push({lane:a,color:y,merge:p.parents.length>=2,segments:S});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function Zn(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function Ne(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function er(e,t){return`${e.trim().toLowerCase()}\0${t}`}function tr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function nr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),s=e.right+r;s>i&&(s=e.left-t.width-r,s<o&&(s=Math.min(i,Math.max(o,e.left))));let c=Math.max(o,n.height-t.height-o),u=e.bottom+r,p=e.top-t.height-r,h;return u<=c?h=Math.max(o,u):p>=o?h=p:h=Math.min(c,Math.max(o,e.top)),{left:s,top:h}}var rr="dsh-git-explorer-styles",hi=`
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
`;function or(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${rr}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=rr,n.textContent=hi,e.head.appendChild(n),()=>{n.remove()}}var ir="lionad.git",gi="@",qt=60;function xi(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=qt)return t;let n=t.slice(0,qt),r=n.lastIndexOf(" ");return`${(r>qt*.75?n.slice(0,r):n).trimEnd()}\u2026`}function yi(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function ar(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function bi(e,t,n){return{hash:e.hash,subject:xi(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:yi(e.time),short:t}}function sr(e,t,n=[]){let r=bi(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:ar(r),ref:JSON.stringify(r)}}function vi(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:ar({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function wi(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function lr(e,t){let n={source:ir,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function cr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function dr(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,s=i?.request,c=i?.take,u=t.openViewOrSwitch,p=t.currentSessionId;return{openView:typeof r=="function"?(h,f,a)=>r.call(n,h,f,a)===!0:typeof o=="function"?(h,f,a)=>o.call(t,f,a):void 0,requestFocus:typeof s=="function"?(h,f)=>{s.call(i,h,f)}:void 0,takeFocus:typeof c=="function"?h=>{c.call(i,h)}:void 0,openViewOrSwitch:typeof u=="function"?(h,f)=>u.call(t,h,f):void 0,currentSessionId:typeof p=="function"?()=>p.call(t):void 0}}function ki(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function Ci(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function Si(e,t,n){let r=Ci(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Le,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Le,i),e.openViewOrSwitch?.(Le)?.opened===!0?!0:(e.takeFocus?.(Le),!1)):e.openViewOrSwitch?.(Le,i)?.focused===!0}function Ri(e=()=>({})){return{trigger:gi,name:ir,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:wi,async serialize(t){return vi(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=ki(t)??o.currentSessionId?.();return Si(o,i,r)}catch{return!1}}}}function Ti(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function ur(e,t){let n=Ri(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],s=>{s.effect(()=>(r=s.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let s=e.get?.("inputTriggers");if(Ti(s))return r=s.registerSource(n),i}catch{}return i}var g=require("react");var ie=require("react");function pr(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(s=>s.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var Q=require("react/jsx-runtime");function ze(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function Mi(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function Ei(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Li(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Pi({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,Q.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,Q.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function fr({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:s}){let c=(0,ie.useRef)(null),u=(0,ie.useRef)(null),[p,h]=(0,ie.useState)(()=>s?.query??""),f=(0,ie.useMemo)(()=>pr(e,p),[e,p]),a=(0,ie.useMemo)(()=>Mi(f),[f]),x=(0,ie.useMemo)(()=>a.map(ze),[a]),y=e.reduce((k,R)=>k+R.files.length,0),W=(0,ie.useMemo)(()=>f.reduce((k,R)=>k+R.files.length,0),[f]),N=p.trim()!=="",[S,b]=(0,ie.useState)(()=>s?.cursor),w=(0,ie.useMemo)(()=>S===void 0?-1:x.indexOf(S),[S,x]),P=(0,ie.useCallback)(k=>{s!==void 0&&(k===void 0?delete s.cursor:s.cursor=k),b(k)},[s]),ae=(0,ie.useRef)(0);(0,ie.useEffect)(()=>{w>=0&&(ae.current=w)},[w]);let ue=(0,ie.useRef)(a);ue.current=a;let j=(0,ie.useRef)(!1);(0,ie.useEffect)(()=>{if(!o||j.current)return;if(j.current=!0,i(),w>=0){Li(u.current,w);return}Ei(c.current);let k=ue.current.find(R=>R.kind==="file");k!==void 0&&P(ze(k))},[o,w,i]);let $=(0,ie.useRef)(s?.scrollTop);(0,ie.useEffect)(()=>{let k=u.current,R=$.current;k===null||R===void 0||($.current=void 0,k.scrollTop=R)},[]),(0,ie.useEffect)(()=>{if(S===void 0||w>=0||a.length===0)return;let k=a[Math.min(ae.current,a.length-1)];k!==void 0&&P(ze(k))},[w,S,a]);let Z=(0,ie.useCallback)(k=>{let R=x[k];R!==void 0&&(P(R),u.current?.focus({preventScroll:!0}))},[x]);(0,ie.useEffect)(()=>{if(w<0)return;u.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[w,S]);let X=(0,ie.useCallback)(k=>{let R=xt({key:k.key,composing:k.nativeEvent.isComposing,alt:k.altKey,ctrl:k.ctrlKey,meta:k.metaKey,shift:k.shiftKey});if(R===null)return;if(k.preventDefault(),R==="activate"){let T=w<0?void 0:a[w];T?.kind==="file"&&!T.file.isDirectory&&r(T.file.path,1);return}let Y=u.current?.clientHeight??480,I=u.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,he=yt(w<0?void 0:w,R,a.length,gt(Y,I));he!==void 0&&Z(he)},[w,Z,r,a]);return(0,Q.jsxs)("section",{ref:c,className:"gx-pane","data-testid":"git-changes",children:[(0,Q.jsxs)("header",{className:"gx-pane-head",children:[(0,Q.jsx)("span",{children:n("changes.title")}),(0,Q.jsx)("span",{className:"gx-count",children:N?`${String(W)} / ${String(y)}`:y}),(0,Q.jsx)("span",{className:"gx-spacer"}),(0,Q.jsx)("input",{className:"gx-filter",type:"search",value:p,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:k=>{let R=k.currentTarget.value;s!==void 0&&(R===""?delete s.query:s.query=R),h(R)}})]}),(0,Q.jsx)("div",{className:"gx-scroll",ref:u,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:X,onScroll:k=>{s!==void 0&&(s.scrollTop=k.currentTarget.scrollTop)},children:y===0?(0,Q.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,Q.jsx)("strong",{children:n("changes.empty")})}):a.length===0?(0,Q.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,Q.jsx)("strong",{children:n("changes.noMatch")})}):a.map(k=>k.kind==="group"?(0,Q.jsxs)("div",{className:"gx-group-head","data-cursor":ze(k)===S?"true":"false",children:[(0,Q.jsx)("span",{className:"gx-group-dir",children:k.dir===""?n("changes.root"):k.dir}),(0,Q.jsx)("span",{className:"gx-count",children:k.count})]},ze(k)):(0,Q.jsxs)("button",{type:"button",className:"gx-file","data-status":k.file.status,"data-directory":k.file.isDirectory?"true":"false","data-renamed":k.file.origPath===void 0?"false":"true","data-cursor":ze(k)===S?"true":"false","data-testid":"git-change-file",title:k.file.isDirectory?`${n(`status.${k.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${k.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{P(ze(k)),u.current?.focus({preventScroll:!0}),k.file.isDirectory||r(k.file.path,1)},children:[(0,Q.jsx)("span",{className:"gx-badge","data-status":k.file.status,children:Ve(k.file.status)}),(0,Q.jsxs)("span",{className:"gx-file-name",children:[Ne(k.file.path),k.file.origPath===void 0?null:(0,Q.jsx)("span",{className:"gx-file-orig",children:Ne(k.file.origPath)})]}),(0,Q.jsx)("span",{className:"gx-file-stats",children:(0,Q.jsx)(Pi,{stat:t.get(k.file.path)})})]},ze(k)))})]})}var ee=require("react"),mr=require("react-dom");var C=require("react/jsx-runtime"),Ii=200,Ni=40,Hi=24,Ai=7;function Di({additions:e,deletions:t}){return e===null&&t===null?(0,C.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,C.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Fi(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function Wi({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,C.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,C.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,C.jsx)("strong",{children:t("preview.unavailable")}),(0,C.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,C.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,C.jsx)("strong",{children:t("preview.unavailable")}),(0,C.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,C.jsxs)(C.Fragment,{children:[r.text===""?(0,C.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,C.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,C.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,C.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function Gi({preview:e,hash:t,t:n}){let r=(0,ee.useRef)(null),o=(0,ee.useRef)(null),[i,s]=(0,ee.useState)(null),[c,u]=(0,ee.useState)(!1);return(0,ee.useLayoutEffect)(()=>{let p=r.current;if(p===null)return;let h=p.getBoundingClientRect();s(nr(e.anchor,{width:h.width,height:h.height},{width:window.innerWidth,height:window.innerHeight}));let f=o.current;u(f!==null&&f.scrollHeight>f.clientHeight+1)},[e]),typeof document>"u"?null:(0,mr.createPortal)((0,C.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":c?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,C.jsxs)("div",{className:"gx-preview-head",children:[(0,C.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:Ve(e.file.status)}),(0,C.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:Ne(e.file.path)}),(0,C.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,Ai)} \xB7 ${n("preview.revision")}`})]}),(0,C.jsx)("div",{className:"gx-preview-body",children:(0,C.jsx)(Wi,{preview:e,t:n,textRef:o})})]}),document.body)}function hr({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:s,onReviewCommit:c,refs:u,inputActions:p,phase:h,sourceAvailable:f,onReference:a}){let[x,y]=(0,ee.useState)({kind:"idle"}),[W,N]=(0,ee.useState)(0),S=(0,ee.useRef)(new Map),b=(0,ee.useRef)(!1),[w,P]=(0,ee.useState)({kind:"idle"}),ae=(0,ee.useRef)(tr(Hi)),ue=(0,ee.useRef)(void 0),j=(0,ee.useRef)(void 0),$=(0,ee.useRef)(void 0),Z=(0,ee.useRef)(null),X=(0,ee.useCallback)(()=>{ue.current=void 0,j.current!==void 0&&(window.clearTimeout(j.current),j.current=void 0),$.current?.abort(),$.current=void 0,P(T=>T.kind==="idle"?T:{kind:"idle"})},[]),k=(0,ee.useCallback)((T,D)=>{if(X(),t===void 0)return;let A=D.getBoundingClientRect(),q={left:A.left,top:A.top,right:A.right,bottom:A.bottom},U=er(t,T.path);ue.current=U,j.current=window.setTimeout(()=>{if(j.current=void 0,ue.current!==U)return;let ke=ae.current.get(U);if(ke!==void 0){P({kind:"ready",file:T,anchor:q,page:ke});return}if(e===void 0||n===void 0||typeof n.show!="function"){P({kind:"unavailable",file:T,anchor:q,message:r("preview.noService")});return}let E=new AbortController;$.current=E,P({kind:"loading",file:T,anchor:q}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:T.path,offset:1,limit:Ni},E.signal)).then(K=>{if(E.signal.aborted||ue.current!==U)return;let me=Ee(K);if(!me.ok){P({kind:"unavailable",file:T,anchor:q,message:me.message});return}let Te=me.result;if(!Te.ok){P({kind:"unavailable",file:T,anchor:q,message:Fi(Te.error.code,Te.error.message,r)});return}ae.current.set(U,Te.page),P({kind:"ready",file:T,anchor:q,page:Te.page})}).catch(K=>{E.signal.aborted||ue.current!==U||P({kind:"unavailable",file:T,anchor:q,message:Pe(K)})}).finally(()=>{$.current===E&&($.current=void 0)})},Ii)},[X,t,n,e,r]);(0,ee.useEffect)(()=>{if(t===void 0){y({kind:"idle"});return}let T=S.current.get(t);if(T!==void 0){y({kind:"ready",detail:T});return}if(n===void 0||e===void 0){y({kind:"failed",message:r("state.noService.description")});return}let D=!0;return y({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(A=>{if(!D)return;let q=Ee(A);if(!q.ok){y({kind:"failed",message:q.message});return}let U=q.result;U.ok?(S.current.set(t,U.detail),y({kind:"ready",detail:U.detail})):y({kind:"failed",message:U.error.message===""?U.error.code:U.error.message})}).catch(A=>{D&&y({kind:"failed",message:Pe(A)})}),()=>{D=!1}},[t,n,e,W,r]),(0,ee.useEffect)(()=>{if(w.kind==="idle")return;let T=D=>{D.key==="Escape"&&X()};return document.addEventListener("keydown",T),()=>document.removeEventListener("keydown",T)},[w.kind,X]),(0,ee.useEffect)(()=>{let T=Z.current;if(T===null)return;let D=()=>X();return T.addEventListener("scroll",D,{passive:!0}),()=>T.removeEventListener("scroll",D)},[X]),(0,ee.useEffect)(()=>{X()},[t,W,e,n,X]),(0,ee.useEffect)(()=>()=>{ue.current=void 0,j.current!==void 0&&window.clearTimeout(j.current),$.current?.abort()},[]);let R=bt(x.kind==="ready"?x.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),Y=cr({sessionId:e,hasComposer:p!==void 0&&typeof p.captureInsertion=="function",phase:h,sourceAvailable:f===!0}),z=Y.enabled&&x.kind==="ready"&&a!==void 0,I=Y.enabled?x.kind==="ready"?void 0:r("detail.empty"):r(Y.reasonKey),he=()=>{if(!(!z||b.current||x.kind!=="ready"||a===void 0)){b.current=!0;try{a(sr(x.detail,R.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{b.current=!1}}};return(0,C.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,C.jsxs)("header",{className:"gx-detail-head",children:[(0,C.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,C.jsx)("span",{className:"gx-hash",children:R.shortHash}),(0,C.jsx)("span",{className:"gx-spacer",style:{flex:1}}),s===void 0||t===void 0?null:(0,C.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>s(t),children:r("compare.action")}),c===void 0||t===void 0?null:(0,C.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>c(t),children:r("review.action")}),(0,C.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!z,"aria-disabled":!z,title:I??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:he,children:r("reference.action")})]}),(0,C.jsx)("div",{className:"gx-detail-body",ref:Z,children:x.kind==="idle"?(0,C.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):x.kind==="loading"?(0,C.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):x.kind==="failed"?(0,C.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,C.jsx)("strong",{children:r("detail.failed")}),(0,C.jsx)("span",{children:x.message}),(0,C.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>N(T=>T+1),children:r("action.retry")})]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("div",{className:"gx-detail-subject",children:x.detail.subject}),(0,C.jsxs)("div",{className:"gx-detail-meta",children:[(0,C.jsx)("span",{className:"gx-author",children:x.detail.author}),(0,C.jsx)("span",{children:R.relative}),(0,C.jsx)("span",{title:new Date(x.detail.time*1e3).toLocaleString(),children:new Date(x.detail.time*1e3).toLocaleDateString()})]}),(0,C.jsxs)("div",{className:"gx-parents",children:[(0,C.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),x.detail.parents.length===0?(0,C.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):x.detail.parents.map(T=>(0,C.jsx)("button",{type:"button",className:"gx-parent",title:T,onClick:()=>o(T),children:T.slice(0,7)},T))]}),x.detail.body===""?null:(0,C.jsx)("pre",{className:"gx-body-text",children:x.detail.body}),(0,C.jsxs)("div",{className:"gx-detail-files",children:[(0,C.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(x.detail.files.length)}`}),x.detail.files.length===0?(0,C.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):Vt(x.detail.files).map(T=>(0,C.jsxs)("div",{className:"gx-detail-group",children:[(0,C.jsx)("div",{className:"gx-detail-dir",children:T.dir===""?r("changes.root"):T.dir}),T.files.map(D=>(0,C.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:D.path,onClick:()=>i?.(D.path),onMouseEnter:A=>k(D,A.currentTarget),onMouseLeave:X,children:[(0,C.jsx)("span",{className:"gx-badge","data-status":D.status,children:Ve(D.status)}),(0,C.jsxs)("span",{className:"gx-file-name",children:[Ne(D.path),D.origPath===void 0?null:(0,C.jsx)("span",{className:"gx-file-orig",children:Ne(D.origPath)})]}),(0,C.jsx)("span",{className:"gx-file-stats",children:(0,C.jsx)(Di,{additions:D.additions,deletions:D.deletions})})]},D.path))]},T.dir===""?".":T.dir))]})]})}),w.kind==="idle"?null:(0,C.jsx)(Gi,{preview:w,hash:t??"",t:r})]})}var te=require("react/jsx-runtime");function Oi(e,t){let n=0,r=0,o=0;for(let i of e)for(let s of i.files){let c=t.get(s.path);c!==void 0&&(n+=c.additions??0,r+=c.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function gr({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((s,c)=>s+c.files.length,0),i=Oi(e,t);return(0,te.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,te.jsxs)("header",{className:"gx-detail-head",children:[(0,te.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,te.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,te.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,te.jsxs)("span",{className:"gx-detail-stats",children:[(0,te.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,te.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,te.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,te.jsxs)("div",{className:"gx-detail-group",children:[(0,te.jsxs)("div",{className:"gx-group-head",children:[(0,te.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,te.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(c=>(0,te.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},children:[(0,te.jsx)("span",{className:"gx-badge","data-status":c.status,children:Ve(c.status)}),(0,te.jsxs)("span",{className:"gx-file-name",children:[Ne(c.path),c.origPath===void 0?null:(0,te.jsx)("span",{className:"gx-file-orig",children:Ne(c.origPath)})]}),(0,te.jsx)("span",{className:"gx-file-stats",children:(0,te.jsx)(_i,{stat:t.get(c.path)})})]},c.path))]},s.dir))})]})}function _i({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,te.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,te.jsxs)(te.Fragment,{children:[(0,te.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,te.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var B=require("react");var zi=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function Ut(e){return zi.test(e)}function Bi(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function xr(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function yr(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0}}function Ki(e,t){if(!Ut(e.target.hash))return{ok:!1,issue:"hashIncomplete"};let n=Bi(e.name);return n!==null?{ok:!1,issue:n}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:!1}}}function br(e,t){if(e.phase!=="editing")return{state:e};let n=Ki(e,t);return n.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:n.request}:{state:{...e,issue:n.issue,error:void 0}}}function Jt(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function vr(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}var ye="uncommitted",kt={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},Ct={addTag:"commit.action.addTag",createBranch:"commit.action.createBranch"};function Xt(e){if(!(e===void 0||e.hash===ye))return{hash:e.hash,subject:e.subject}}function wr(e,t,n={}){if(e===void 0)return[];let r=[{id:kt.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:kt.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=!Ut(e.hash),i=o?t("commit.menu.disabled.hash"):void 0,s=(c,u)=>({id:c,label:u,group:"create",...o?{disabled:!0,reason:i}:{}});return r.push(s(Ct.addTag,t("commit.menu.addTag"))),r.push(s(Ct.createBranch,t("commit.menu.createBranch"))),r}function kr(e){if(e===Ct.addTag)return"add-tag";if(e===Ct.createBranch)return"create-branch"}function Cr(e,t){if(t===kt.copyHash)return e.hash;if(t===kt.copySubject)return e.subject}function Sr(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var et=require("react/jsx-runtime");function Rr(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function Tr({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,s=n/2,c=e.segments.map((u,p)=>{let h=i(u.from),f=i(u.to),a=u.kind==="pass"?`M ${String(h)} 0 L ${String(f)} ${String(n)}`:u.kind==="into"?`M ${String(h)} 0 C ${String(h)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(s)}`:`M ${String(h)} ${String(s)} C ${String(h)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(n)}`;return(0,et.jsx)("path",{d:a,fill:"none",stroke:Rr(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(p)}`)});return(0,et.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[c,(0,et.jsx)("circle",{cx:i(e.lane),cy:s,r:e.merge?4:3.2,fill:Rr(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var Yt="git-explorer.leftColumnWidth";function Qt(e){return Math.min(560,Math.max(240,e))}function Er(e){if(e==null)return null;let t;try{t=e.getItem(Yt)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function St(e,t){let n=Math.round(Qt(t));if(e!=null)try{e.setItem(Yt,String(n))}catch{}return n}function Lr(e){if(e!=null)try{e.removeItem(Yt)}catch{}}function tt(e,t){return Math.round(e)===Math.round(t)}var Mr=16;function Pr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Mr};case"ArrowRight":return{kind:"nudge",delta:Mr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var nt=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],en="git-explorer.historyColumns",Ir=16,He={time:84,author:96,hash:68};function Nr(e){return nt.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function tn(e,t){let n=Nr(e);return Math.min(n.max,Math.max(n.min,t))}function Zt(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=Nr(t);return n<r.min||n>r.max?null:n}function $i(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function nn(e){if(e==null)return He;let t;try{t=e.getItem(en)}catch{return He}if(t===null)return He;let n=$i(t);return n===null?He:{time:Zt(n,"time")??He.time,author:Zt(n,"author")??He.author,hash:Zt(n,"hash")??He.hash}}function Vi(e,t){if(e==null)return;let n={};for(let r of nt){let o=t[r.id];o!==He[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(en):e.setItem(en,JSON.stringify(n))}catch{}}function Rt(e,t,n){let r=Math.round(tn(t,n)),o={...nn(e),[t]:r};return Vi(e,o),o}function Hr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Ir};case"ArrowRight":return{kind:"nudge",delta:Ir};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function Ar(e,t){return tt(e,t)}var M=require("react/jsx-runtime");var ji=12;function qi(e,t,n,r){if(e===void 0)return;if(e===ye)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function rn(e){return Math.min(116,Math.max(36,e*12))}function Ui(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Dr(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function Ji({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:s,head:c,cursor:u,onSelect:p,onOpenMenu:h}){return(0,M.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":s?"true":"false","data-head":c?"true":"false","data-cursor":u?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>p(e.hash),onContextMenu:f=>{h!==void 0&&(f.preventDefault(),f.stopPropagation(),h(f.clientX,f.clientY,f.currentTarget))},onKeyDown:f=>{if(h===void 0||!Dr(f))return;f.preventDefault(),f.stopPropagation();let a=f.currentTarget.getBoundingClientRect();h(a.left,a.bottom,f.currentTarget)},children:[n===void 0?(0,M.jsx)("span",{className:"gx-graph",style:{width:rn(r)}}):(0,M.jsx)(Tr,{row:n,laneCount:r,height:o}),(0,M.jsxs)("span",{className:"gx-subject",children:[(0,M.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(f=>(0,M.jsxs)("span",{className:"gx-ref","data-kind":f.kind,children:[(0,M.jsx)("span",{className:"gx-ref-name",children:Sr(f.name)}),(0,M.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:f.name})]},`${f.kind}:${f.name}`))}),(0,M.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,M.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:jt(e.time)}),(0,M.jsx)("span",{className:"gx-author",children:e.author}),(0,M.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function Xi({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:s,onSelect:c}){let u=rn(t),h=u/Math.max(1,t)/2,f=0,a=0,x=0;for(let y of e.groups)for(let W of y.files){let N=e.stats.get(W.path);N!==void 0&&(f+=N.additions??0,a+=N.deletions??0,x+=1)}return(0,M.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:s("uncommitted.hint"),onClick:c,children:[(0,M.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,M.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:h,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,M.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,M.jsx)("span",{className:"gx-subject-text",children:`${s("uncommitted.label")} (${String(e.fileCount)})`})}),(0,M.jsx)("span",{className:"gx-time",children:x===0?null:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("span",{className:"gx-add",children:`+${String(f)}`})," ",(0,M.jsx)("span",{className:"gx-del",children:`-${String(a)}`})]})}),(0,M.jsx)("span",{className:"gx-author"}),(0,M.jsx)("span",{className:"gx-hash"})]})}var Yi=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function Qi({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:s,onReset:c}){let u=p=>nt.find(h=>h.id===p);return(0,M.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:Yi.map(p=>{let h=p.id==="graph"||p.id==="subject"?void 0:u(p.id);return(0,M.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${p.id}`,children:[(0,M.jsx)("span",{className:"gx-colhead-label",children:n(p.key)}),h===void 0?null:(0,M.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(p.key)}`,"aria-valuemin":h.min,"aria-valuemax":h.max,"aria-valuenow":e[h.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${h.id}`,onPointerDown:f=>r(h.id,f),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:f=>s(h.id,f),onDoubleClick:()=>c(h.id)})]},p.id)})})}function Fr(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:s,loadingMore:c,loadError:u,searching:p,search:h,t:f,onSelect:a,onLoadMore:x,onSearch:y,onSelectUncommitted:W,onCommitMenu:N,memory:S}=e,b=(0,B.useRef)(null),[w,P]=(0,B.useState)(0),[ae,ue]=(0,B.useState)(0),j=(0,B.useRef)(!1),[$]=(0,B.useState)(()=>e.columnStorage===void 0?Ui():e.columnStorage),[Z,X]=(0,B.useState)(()=>nn($)),[k,R]=(0,B.useState)(0),Y=Cn(Xn),z=(0,B.useRef)(null),[I,he]=(0,B.useState)(void 0),T=e.workingTree,D=T!==void 0&&T.fileCount>0,A=D?1:0,q=t.length+A,U=r===void 0?-1:r===ye?D?0:-1:t.findIndex(m=>m.hash===r)+(D?1:0),ke=I===void 0?void 0:I<A?ye:t[I-A]?.hash,E=(0,B.useRef)(void 0),K=(0,B.useCallback)(m=>{if(S!==void 0){let v=m===void 0?void 0:m<A?ye:t[m-A]?.hash;v===void 0?delete S.cursor:S.cursor=v}he(m)},[S,t,A]),me=(0,B.useRef)(S?.cursor),Te=(0,B.useRef)(S?.scrollTop);(0,B.useEffect)(()=>{if(me.current===void 0)return;if(I!==void 0){me.current=void 0;return}let m=qi(me.current,t,D,A);m!==void 0&&(me.current=void 0,K(m))},[t,I,D,A]),(0,B.useEffect)(()=>{let m=b.current,v=Te.current;m===null||v===void 0||(Te.current=void 0,m.scrollTop=v,P(m.scrollTop))},[]),(0,B.useEffect)(()=>{let m=b.current;if(m===null)return;let v=()=>{ue(m.clientHeight),R(Math.max(0,m.offsetWidth-m.clientWidth))};if(v(),typeof ResizeObserver>"u")return;let le=new ResizeObserver(v);return le.observe(m),()=>le.disconnect()},[t.length]),(0,B.useEffect)(()=>{c||(j.current=!1)},[c]);let be=(0,B.useCallback)(()=>{!s||c||j.current||(j.current=!0,x())},[s,c,x]),Me=m=>{let v=m.currentTarget;P(v.scrollTop),S!==void 0&&(S.scrollTop=v.scrollTop),v.scrollTop+v.clientHeight>=v.scrollHeight-160&&be()};(0,B.useEffect)(()=>{let m=ke;if(m===void 0)return;let v=m===ye?D?0:-1:t.findIndex(le=>le.hash===m)+A;v!==I&&v>=0?K(v):v<0&&K(void 0)},[t,I,ke,D,A]),(0,B.useEffect)(()=>{let m=E.current!==r;E.current=r,!(!m||I===void 0||r===void 0)&&U>=0&&U!==I&&K(U)},[r,t,I,U]),(0,B.useEffect)(()=>{if(I===void 0)return;let m=b.current;if(m===null)return;let v=Yn({scrollTop:m.scrollTop,viewport:m.clientHeight===0?480:m.clientHeight,rowHeight:Y,index:I,rowCount:q});v!==m.scrollTop&&(m.scrollTop=v,P(v),S!==void 0&&(S.scrollTop=v))},[I,q,Y,S]),(0,B.useEffect)(()=>{if(I===void 0)return;let m=I-A;m<0||!Kn(m,t.length,ji)||be()},[I,t.length,be,A]);let pe=(0,B.useCallback)(m=>{if(N!==void 0&&Dr(m)){let we=I??(U>=0?U:void 0);if(we===void 0||we<A)return;let Je=t[we-A];if(Je===void 0)return;let $e=Xt(Je);if($e===void 0)return;m.preventDefault(),K(we);let at=b.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(we)}"]`),st=at?.getBoundingClientRect();N($e,{x:st?.left??0,y:st?.bottom??0},at??m.currentTarget);return}let v=xt({key:m.key,composing:m.nativeEvent.isComposing,alt:m.altKey,ctrl:m.ctrlKey,meta:m.metaKey,shift:m.shiftKey});if(v===null)return;m.preventDefault();let le=I??(U>=0?U:void 0),ne=yt(le,v,q,gt(ae===0?480:ae,Y));if(ne===void 0)return;if(K(ne),ne===0&&D){W?.();return}let ge=t[ne-A];ge!==void 0&&a(ge.hash)},[t,I,D,ae,N,a,W,q,Y,A,U]),Be=wt(Array.from({length:q},(m,v)=>v),{scrollTop:w,height:ae===0?480:ae,rowHeight:Y}),De=Math.max(1,Zn(n)),qe=(0,B.useCallback)((m,v)=>{if(!(v.button!==0||z.current!==null)){v.preventDefault(),v.stopPropagation();try{v.currentTarget.setPointerCapture(v.pointerId)}catch{return}z.current={pointerId:v.pointerId,startX:v.clientX,baseWidth:Z[m],restWidth:Z[m],id:m},document.body.classList.add("gx-col-resizing")}},[Z]),Ke=(0,B.useCallback)(m=>{let v=z.current;if(v===null||v.pointerId!==m.pointerId)return;let le=tn(v.id,v.baseWidth+m.clientX-v.startX);X(ne=>({...ne,[v.id]:le}))},[]),Ue=(0,B.useCallback)(m=>{let v=z.current;if(v===null||v.pointerId!==m.pointerId)return;z.current=null,document.body.classList.remove("gx-col-resizing");try{m.currentTarget.releasePointerCapture(m.pointerId)}catch{}let le=v.baseWidth+m.clientX-v.startX;if(Ar(le,v.baseWidth)){X(ne=>({...ne,[v.id]:v.restWidth}));return}X(Rt($,v.id,le))},[$]),F=(0,B.useCallback)(m=>{X(Rt($,m,He[m]))},[$]),J=(0,B.useCallback)((m,v)=>{if(v.nativeEvent.isComposing)return;let le=Hr(v.key,v.altKey||v.ctrlKey||v.metaKey||v.shiftKey);if(le===null)return;if(v.preventDefault(),v.stopPropagation(),le.kind==="reset"){F(m);return}let ne=nt.find(we=>we.id===m);if(ne===void 0)return;let ge=le.kind==="nudge"?Z[m]+le.delta:le.kind==="min"?ne.min:ne.max;X(Rt($,m,ge))},[F,$,Z]),se=(0,B.useMemo)(()=>({"--gx-col-graph":`${String(rn(De))}px`,"--gx-col-time":`${String(Z.time)}px`,"--gx-col-author":`${String(Z.author)}px`,"--gx-col-hash":`${String(Z.hash)}px`,"--gx-row-h":`${String(Y)}px`}),[De,Y,Z]),ve=h.trim()!=="",Ye=ve?f("history.noMatch"):e.emptyTitle??f("history.empty"),Fe=ve?void 0:e.emptyDescription;return(0,M.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:se,children:[(0,M.jsxs)("header",{className:"gx-pane-head",children:[(0,M.jsx)("span",{children:f("history.title")}),(0,M.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,M.jsx)("span",{className:"gx-spacer"}),(0,M.jsx)("input",{className:"gx-filter",type:"search",value:h,spellCheck:!1,placeholder:f("history.search"),"aria-label":f("history.search"),"data-testid":"gx-history-search",onChange:m=>y(m.currentTarget.value)})]}),t.length===0&&!(D&&!ve)?(0,M.jsxs)("div",{className:"gx-empty",children:[(0,M.jsx)("strong",{children:Ye}),Fe===void 0?null:(0,M.jsx)("span",{children:Fe}),e.onRetry===void 0?null:(0,M.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??f("action.retry")})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Qi,{widths:Z,gutter:k,t:f,onPointerDown:qe,onPointerMove:Ke,onPointerEnd:Ue,onKeyDown:J,onReset:F}),(0,M.jsx)("div",{className:"gx-scroll",ref:b,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:Me,onKeyDown:pe,children:(0,M.jsx)("div",{className:"gx-vlist",style:{height:q*Y},children:Be.rows.map(m=>{let v=m*Y;if(m===0&&D&&T!==void 0)return(0,M.jsx)(Xi,{summary:T,laneCount:De,rowHeight:Y,top:v,selected:r===ye,cursor:I===0,t:f,onSelect:()=>{K(0),W?.()}},"uncommitted");let le=m-A,ne=t[le];return ne===void 0?null:(0,M.jsx)(Ji,{commit:ne,rowIndex:m,row:n[le],laneCount:De,rowHeight:Y,top:v,selected:ne.hash===r,head:ne.hash===o,cursor:m===I,onSelect:ge=>{K(m),a(ge)},onOpenMenu:N===void 0?void 0:(ge,we,Je)=>{let $e=Xt(ne);$e!==void 0&&(K(m),N($e,{x:ge,y:we},Je))}},ne.hash)})})})]}),(0,M.jsxs)("footer",{className:"gx-loadbar",children:[(0,M.jsx)("span",{children:`${f("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,M.jsx)("span",{className:"gx-del",children:u}),p?(0,M.jsx)("span",{className:"gx-search-status",children:f("history.searching")}):null,(0,M.jsx)("span",{className:"gx-spacer"}),s?(0,M.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:c,onClick:be,children:f(c?"history.loading":"history.loadMore")}):(0,M.jsx)("span",{children:t.length===0?"":f("history.noMore")})]})]})}var Ae=require("react");var de=require("react/jsx-runtime"),Zi={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},ea={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},on={display:"flex",flexDirection:"column",gap:4,marginTop:10},Wr={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},ta={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},Gr={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function na(e){return e.slice(0,7)}function ra(e,t){return t(`commit.action.error.${e}`)}function Or({value:e,checked:t,label:n,onPick:r}){return(0,de.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,de.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function _r({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:s}){let c=(0,Ae.useRef)(null),u=(0,Ae.useRef)(s);u.current=s;let[p,h]=(0,Ae.useState)({left:t.x,top:t.y}),f=e.phase==="submitting",a=(0,Ae.useRef)(i);a.current=i,(0,Ae.useEffect)(()=>{let b=c.current;if(b===null)return;let w=8,P=Math.min(Math.max(t.x,w),Math.max(w,window.innerWidth-b.offsetWidth-w)),ae=Math.min(Math.max(t.y,w),Math.max(w,window.innerHeight-b.offsetHeight-w));h({left:P,top:ae})},[t.x,t.y]),(0,Ae.useEffect)(()=>{let b=P=>{f||P.target instanceof Node&&c.current?.contains(P.target)!==!0&&a.current()},w=P=>{P.key!=="Escape"||P.isComposing||f||(P.preventDefault(),P.stopPropagation(),a.current())};return document.addEventListener("pointerdown",b),document.addEventListener("keydown",w,!0),()=>{document.removeEventListener("pointerdown",b),document.removeEventListener("keydown",w,!0)}},[f]),(0,Ae.useEffect)(()=>()=>{u.current()?.focus({preventScroll:!0})},[]);let x=e.kind==="add-tag"?n("commit.action.addTag.title"):n("commit.action.createBranch.title"),y=e.error??(e.issue===void 0?void 0:ra(e.issue,n)),W=b=>{b.preventDefault(),f||o()},N=(0,de.jsx)("div",{ref:c,className:"gx-commit-action",role:"dialog","aria-label":x,"data-testid":"gx-commit-action",style:{...Zi,...ea,...p},children:(0,de.jsxs)("form",{onSubmit:W,noValidate:!0,children:[(0,de.jsx)("strong",{style:{display:"block"},children:x}),(0,de.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${e.target.hash} ${e.target.subject}`,children:`${na(e.target.hash)} ${e.target.subject}`}),(0,de.jsxs)("label",{style:on,children:[(0,de.jsx)("span",{children:n("commit.action.name")}),(0,de.jsx)("input",{"data-testid":"gx-commit-action-name",style:Wr,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:f,onChange:b=>r({name:b.currentTarget.value}),onFocus:b=>b.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,de.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.createBranch.hint")}):null,e.kind==="add-tag"?(0,de.jsxs)("fieldset",{style:{...on,border:0,padding:0},children:[(0,de.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,de.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,de.jsx)(Or,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:b=>r({tagKind:b})}),(0,de.jsx)(Or,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:b=>r({tagKind:b})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,de.jsxs)("label",{style:on,children:[(0,de.jsx)("span",{children:n("commit.action.message")}),(0,de.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...Wr,minHeight:56,resize:"vertical"},value:e.message,disabled:f,onChange:b=>r({message:b.currentTarget.value})})]}):null,y===void 0?null:(0,de.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:y}),(0,de.jsxs)("div",{style:ta,children:[(0,de.jsx)("button",{type:"button",style:Gr,"data-testid":"gx-commit-action-cancel",disabled:f,onClick:i,children:n("commit.action.cancel")}),(0,de.jsx)("button",{type:"submit",style:Gr,"data-testid":"gx-commit-action-submit",disabled:f,children:n(f?"commit.action.submitting":"commit.action.submit")})]})]})}),S=Ge().createPortal;return S===void 0||typeof document>"u"?N:S(N,document.body)}var Se=require("react");var rt=require("react/jsx-runtime");function oa(e){return{id:e.id,label:e.label}}function Br({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=Ge(),s=(0,Se.useRef)(o);s.current=o,(0,Se.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let c=(0,Se.useCallback)(u=>{n(u),r()},[n,r]);if(i.Menu!==void 0){let u=i.Menu;return(0,rt.jsx)(u,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(oa),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,rt.jsx)(sa,{entries:e,anchor:t,onSelect:c,onClose:r})}var ia={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},aa={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},zr={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"};function sa({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Se.useRef)(null),[i,s]=(0,Se.useState)(null),[c,u]=(0,Se.useState)({left:t.x,top:t.y});(0,Se.useEffect)(()=>{let a=o.current;if(a===null)return;let x=8,y=a.offsetWidth,W=a.offsetHeight,N=Math.min(Math.max(t.x,x),Math.max(x,window.innerWidth-y-x)),S=Math.min(Math.max(t.y,x),Math.max(x,window.innerHeight-W-x));u({left:N,top:S})},[t.x,t.y]),(0,Se.useEffect)(()=>{let a=y=>{y.target instanceof Node&&o.current?.contains(y.target)!==!0&&r()},x=y=>{y.key!=="Escape"||y.isComposing||(y.preventDefault(),y.stopPropagation(),r())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",x,!0),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",x,!0)}},[r]),(0,Se.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]')?.focus({preventScroll:!0})},[]);let p=a=>{let x=Array.from(o.current?.querySelectorAll('[role="menuitem"]')??[]);if(x.length===0)return;let y=x.findIndex(N=>N===document.activeElement),W;a.key==="ArrowDown"?W=y<0?0:(y+1)%x.length:a.key==="ArrowUp"?W=y<0?x.length-1:(y-1+x.length)%x.length:a.key==="Home"?W=0:a.key==="End"&&(W=x.length-1),W!==void 0&&(a.preventDefault(),a.stopPropagation(),x[W]?.focus({preventScroll:!0}))},h=(0,rt.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...ia,...aa,...c},onKeyDown:p,onContextMenu:a=>a.preventDefault(),children:e.map(a=>(0,rt.jsx)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":a.id,style:i===a.id?{...zr,background:"var(--gx-hover)"}:zr,onMouseEnter:()=>s(a.id),onMouseLeave:()=>s(x=>x===a.id?null:x),onClick:()=>n(a.id),children:a.label},a.id))}),f=Ge().createPortal;return f===void 0||typeof document>"u"?h:f(h,document.body)}function an(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function Kr(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var sn="git-explorer.detailHeight";function $r(e){return Math.min(88,Math.max(6,e))}function je(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function ot(e,t){let n=t>0?t:600;return $r(Math.round(e/n*1e3)/10)}function Vr(e,t){let n=t>0?t:600;return e/100*n}function jr(e){if(e==null)return null;let t;try{t=e.getItem(sn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Tt(e,t){let n=Math.round($r(t)*10)/10;if(e!=null)try{e.setItem(sn,String(n))}catch{}return n}function qr(e){if(e!=null)try{e.removeItem(sn)}catch{}}function Ur(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var V=require("react");function it(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function Jr(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function Xr(e,t){let n=Jr(e);if(n!==""){for(let r of t)if(Jr(r.path)===n)return r.workspaceId}}function Yr(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Re=require("react/jsx-runtime"),Qr=320,la="min(420px, 100vw - 32px)",Zr=5,Mt=8,ca=Object.freeze([]);function da(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:Zr,margin:Mt}):ua(t,n)}function ua(e,t){let[n,r]=(0,V.useState)(void 0);return(0,V.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),s=typeof window>"u"?void 0:window,c=Math.min(Qr,(s?.innerWidth??Qr)-Mt*2),u=Math.max(Mt,Math.min(i.left,(s?.innerWidth??c)-c-Mt));r({position:"fixed",left:u,top:i.bottom+Zr,width:c,maxWidth:la})},[e,t]),n}function pa(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}fa(t,n,o,i)}function fa(e,t,n,r){(0,V.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function ma(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function eo(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function s({root:c}){let[u,p]=(0,V.useState)(!1),[h,f]=(0,V.useState)(""),[a,x]=(0,V.useState)(-1),[y,W]=(0,V.useState)(null),N=(0,V.useRef)(null),S=(0,V.useRef)(null),b=(0,V.useRef)(null),w=(0,V.useRef)(null),P=(0,V.useRef)(null),ae=(0,V.useRef)(!1),ue=(0,V.useId)(),j=Ge(),$=j.createPortal!==void 0,Z=o===void 0?ca:o(),X=i!==void 0&&(n===void 0||n()),[,k]=(0,V.useState)(0);(0,V.useEffect)(()=>{if(!(X||r===void 0))return r(()=>k(E=>E+1))},[X,r]);let R=(0,V.useMemo)(()=>Yr(Z,h),[Z,h]),Y=Xr(c,Z),z=(0,V.useCallback)(()=>{p(!1),f(""),W(null)},[]),I=(0,V.useCallback)(()=>{ae.current=!0,z(),N.current?.focus({preventScroll:!0})},[z]),he=(0,V.useCallback)(()=>{ae.current=!0,z()},[z]);(0,V.useLayoutEffect)(()=>{u&&w.current?.focus({preventScroll:!0})},[u]),(0,V.useLayoutEffect)(()=>{if(u||!ae.current)return;ae.current=!1;let E=document.activeElement;(E===null||E===document.body||E===N.current||S.current?.contains(E)===!0)&&N.current?.focus({preventScroll:!0})},[u]),(0,V.useEffect)(()=>{if(R.length===0){x(-1);return}let E=R.findIndex(K=>K.workspaceId===Y);x(E===-1?0:E)},[R,Y]),(0,V.useEffect)(()=>{P.current?.scrollIntoView?.({block:"nearest"})},[a,R]),(0,V.useEffect)(()=>{if(!u)return;let E=K=>{K.key!=="Escape"||K.isComposing||(K.preventDefault(),I())};return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[u,I]);let T=da(j,u,N,b);pa(j,S,b,$,u,he);let D=()=>{if(u){z();return}p(!0)},A=E=>{if(E.workspaceId===Y){I();return}if(i!==void 0){try{i(E.workspaceId)}catch{W(t("workspace.failed"));return}I()}},q=()=>{let E=a<0?void 0:R[a];E!==void 0&&A(E)},U=E=>{if(!(E.metaKey||E.ctrlKey||E.altKey)&&!E.nativeEvent.isComposing){if(E.key==="ArrowDown"||E.key==="ArrowUp"){E.preventDefault();let K=E.key==="ArrowDown"?1:-1;x(me=>ma(R.length,me,K));return}E.key==="Enter"&&(E.preventDefault(),q())}},ke=(0,Re.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:b,style:T??void 0,role:"listbox",id:ue,"aria-label":t("workspace.title"),children:[(0,Re.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:w,type:"text",value:h,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":ue,onChange:E=>f(E.target.value),onKeyDown:U}),y===null?null:(0,Re.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:y}),(0,Re.jsx)("div",{className:"gx-workspace-list",children:R.length===0?(0,Re.jsx)("div",{className:"gx-workspace-empty",role:"note",children:Z.length===0?t("workspace.none"):t("workspace.empty")}):R.map((E,K)=>{let me=E.workspaceId===Y;return(0,Re.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${E.workspaceId}`,"data-current":me?"true":void 0,"data-active":K===a?"true":void 0,ref:K===a?P:void 0,role:"option","aria-selected":me,title:E.path,onClick:()=>A(E),children:[(0,Re.jsx)("span",{className:"gx-workspace-row-title",children:E.title}),(0,Re.jsx)("span",{className:"gx-workspace-row-path",children:E.path})]},E.workspaceId)})})]});return X?(0,Re.jsxs)("div",{className:"gx-workspace-switch",ref:S,children:[(0,Re.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:N,title:c,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?ue:void 0,onClick:D,children:it(c)}),u?j.createPortal===void 0?ke:j.createPortal(ke,document.body):null]}):(0,Re.jsx)("span",{className:"gx-repo",title:c,children:it(c)})}return s}var H=require("react/jsx-runtime"),ba=250;function va(e,t){return e===void 0?"idle":t?"loading":"no-service"}function ro(e,t){let n=Jn(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function wa(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var ka={display:"flex",alignItems:"center",gap:8};function Ca(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Sa=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function Ra(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Et({title:e,description:t,actionLabel:n,onAction:r}){return(0,H.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,H.jsx)("strong",{children:e}),t===void 0?null:(0,H.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,H.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function oo(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:s,workspaces:c}=e,u=c===void 0?void 0:eo({t:r,...c}),p=Kr();function h(f){let a=f.sessionId??t.currentSessionId(),x=(0,g.useRef)(a);x.current=a;let y=(0,g.useMemo)(()=>p.forSession(a),[p,a]),N=(f.useInput??(()=>{}))(l=>l.phase),S=(0,g.useMemo)(()=>o(),[o]),[b]=(0,g.useState)(Hn),[w,P]=(0,g.useState)(()=>({kind:va(a,S!==void 0)})),[ae,ue]=(0,g.useState)(0),[j,$]=(0,g.useState)([]),[Z,X]=(0,g.useState)(!1),[k,R]=(0,g.useState)(!1),[Y,z]=(0,g.useState)(void 0),[I,he]=(0,g.useState)(()=>y.history.selected),[T,D]=(0,g.useState)(null),[A,q]=(0,g.useState)(null),[U,ke]=(0,g.useState)(!1),E=(0,g.useRef)(null),[K,me]=(0,g.useState)(()=>y.history.search??""),[Te,be]=(0,g.useState)(!1),Me=(0,g.useRef)(""),pe=(0,g.useRef)(0),Be=(0,g.useRef)(void 0),De=(0,g.useRef)(y.history.selected),qe=(0,g.useRef)(y.history.search!==void 0&&y.history.search!==""),Ke=(0,g.useRef)(void 0),[Ue,F]=(0,g.useState)(!0),J=(0,g.useMemo)(()=>Ca(),[]),[se,ve]=(0,g.useState)(()=>Er(J)),Ye=(0,g.useRef)(null),Fe=(0,g.useRef)(null),[m,v]=(0,g.useState)(()=>jr(J)),le=(0,g.useRef)(null),ne=(0,g.useRef)(null),ge=(0,g.useCallback)(l=>{y.history.selected=l,he(l)},[y]),we=(0,g.useCallback)(l=>{Be.current=l,ge(l),F(!1)},[ge]),Je=(0,g.useCallback)(()=>{F(!1)},[]),$e=(0,g.useCallback)((l,d,L)=>{ge(l.hash),q(null),D({target:l,anchor:d,trigger:L})},[ge]),at=(0,g.useCallback)(()=>D(null),[]),st=(0,g.useCallback)(()=>T!==null&&T.trigger.isConnected?T.trigger:E.current?.querySelector('[data-testid="git-history-scroll"]')??null,[T]),go=(0,g.useCallback)(l=>{let d=T;if(D(null),d===null)return;let L=Cr(d.target,l);if(L!==void 0){Ra(L);return}let re=kr(l);re!==void 0&&q({state:xr(re,d.target),anchor:d.anchor,trigger:d.trigger})},[T]),xo=(0,g.useCallback)(()=>A!==null&&A.trigger.isConnected?A.trigger:E.current?.querySelector('[data-testid="git-history-scroll"]')??null,[A]),yo=(0,g.useCallback)(l=>{q(d=>d===null?null:{...d,state:yr(d.state,l)})},[]),bo=(0,g.useCallback)(()=>q(null),[]),vo=(0,g.useCallback)(l=>{if(l.button!==0||Fe.current!==null||Sa())return;let d=Ye.current?.previousElementSibling;if(d instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}Fe.current={pointerId:l.pointerId,startX:l.clientX,baseWidth:d.getBoundingClientRect().width,restWidth:se},document.body.classList.add("gx-pane-resizing")}},[se]),wo=(0,g.useCallback)(l=>{let d=Fe.current;d===null||d.pointerId!==l.pointerId||ve(Qt(d.baseWidth+l.clientX-d.startX))},[]),Pt=(0,g.useCallback)(l=>{let d=Fe.current;if(d===null||d.pointerId!==l.pointerId)return;Fe.current=null,document.body.classList.remove("gx-pane-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let L=d.baseWidth+l.clientX-d.startX;if(tt(L,d.baseWidth)){ve(d.restWidth);return}ve(St(J,L))},[J]),It=(0,g.useCallback)(()=>{Lr(J),ve(null)},[J]),ko=(0,g.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let d=Pr(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(d===null)return;if(l.preventDefault(),l.stopPropagation(),d.kind==="reset"){It();return}if(d.kind==="min"||d.kind==="max"){let G=d.kind==="min"?240:560;ve(St(J,G));return}let L=Ye.current?.previousElementSibling,re=L instanceof HTMLElement?L.getBoundingClientRect().width:se??240;ve(St(J,re+d.delta))},[J,It,se]),cn=(0,g.useCallback)(()=>{let l=le.current?.parentElement;return l instanceof HTMLElement?l.getBoundingClientRect().height:0},[]),lt=(0,g.useCallback)(()=>cn()||600,[cn]),dn=(0,g.useCallback)(()=>{let l=lt();return je(Vr(m===null?38:m,l),l)},[lt,m]),Co=(0,g.useCallback)(l=>{if(l.button!==0||ne.current!==null)return;let d=le.current?.parentElement;if(!(d instanceof HTMLElement))return;let L=le.current?.nextElementSibling;if(L instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}ne.current={pointerId:l.pointerId,startY:l.clientY,baseHeight:L.getBoundingClientRect().height,columnHeight:d.getBoundingClientRect().height||600,restHeight:m},document.body.classList.add("gx-row-resizing")}},[m]),So=(0,g.useCallback)(l=>{let d=ne.current;if(d===null||d.pointerId!==l.pointerId)return;let L=je(d.baseHeight-(l.clientY-d.startY),d.columnHeight);v(ot(L,d.columnHeight))},[]),Nt=(0,g.useCallback)(l=>{let d=ne.current;if(d===null||d.pointerId!==l.pointerId)return;ne.current=null,document.body.classList.remove("gx-row-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let L=je(d.baseHeight-(l.clientY-d.startY),d.columnHeight);if(tt(L,d.baseHeight)){v(d.restHeight);return}v(Tt(J,ot(L,d.columnHeight)))},[J]),Ht=(0,g.useCallback)(()=>{qr(J),v(null)},[J]),Ro=(0,g.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let d=Ur(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(d===null)return;if(l.preventDefault(),l.stopPropagation(),d.kind==="reset"){Ht();return}let L=lt();if(d.kind==="min"||d.kind==="max"){let G=d.kind==="min"?je(180,L):je(L,L);v(Tt(J,ot(G,L)));return}let re=je(dn()+d.delta,L);v(Tt(J,ot(re,L)))},[lt,dn,J,Ht]);(0,g.useEffect)(()=>()=>{Fe.current!==null&&document.body.classList.remove("gx-pane-resizing"),ne.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,g.useEffect)(()=>{if(a===void 0||f.openView===void 0)return;let l=t.views;if(l?.bind!==void 0)return l.bind(a,f.openView)},[a,f.openView,t]),(0,g.useEffect)(()=>{if(a===void 0){P({kind:"idle"});return}if(S===void 0){P({kind:"no-service"});return}let l=!0;return P({kind:"loading"}),z(void 0),pe.current+=1,Me.current="",qe.current?qe.current=!1:me(""),be(!1),Promise.resolve().then(()=>S.snapshot({sessionId:a})).then(d=>{if(!l)return;let L=Ee(d);if(!L.ok){P({kind:"failed",message:L.message});return}let re=L.result;if(!re.ok){P({kind:"failed",message:re.error.message===""?re.error.code:re.error.message});return}let G=re.snapshot;P({kind:"ready",snapshot:G}),$(G.commits),X(G.commits.length<G.counts.commits);let ce=Be.current;Be.current=void 0;let oe=De.current;De.current=void 0,he(fe=>{if(ce!==void 0)return ce;let Xe=Ze(G.status).length>0;return oe!==void 0?oe===ye?Xe?oe:G.commits[0]?.hash:oe:fe===ye?Xe?fe:G.commits[0]?.hash:fe!==void 0&&G.commits.some(Ce=>Ce.hash===fe)?fe:G.commits[0]?.hash})}).catch(d=>{l&&P({kind:"failed",message:Pe(d)})}),()=>{l=!1}},[a,S,ae]),(0,g.useEffect)(()=>{I!==void 0&&(y.history.selected=I)},[y,I]),(0,g.useEffect)(()=>{K===""?delete y.history.search:y.history.search=K},[y,K]),(0,g.useEffect)(()=>{let l=f.viewRequest;if(l==null||l.view!==Le)return;let d=`${l.view}:${l.focus}`;Ke.current!==d&&(Ke.current=d,ro(l.focus,{select:we,complete:()=>f.completeViewRequest?.()}))},[f.viewRequest,f.completeViewRequest,we]),(0,g.useEffect)(()=>{let l=t.viewFocus;if(l===void 0||a===void 0)return;let d=()=>{let L=l.take(Le);L!==void 0&&ro(L,{select:we})};return d(),l.subscribe(d)},[t,a,we]);let To=(0,g.useMemo)(()=>Qn(j),[j]),xe=w.kind==="ready"?w.snapshot:void 0,ct=(0,g.useMemo)(()=>xe===void 0?[]:Ze(xe.status),[xe]),At=(0,g.useMemo)(()=>{let l=new Map;for(let d of xe?.stats??[])l.set(d.path,{additions:d.additions,deletions:d.deletions});return l},[xe]),dt=(0,g.useMemo)(()=>{let l=new Map;for(let d of xe?.branches??[]){let L=l.get(d.hash);L===void 0?l.set(d.hash,[{kind:d.kind,name:d.name,head:d.head}]):L.push({kind:d.kind,name:d.name,head:d.head})}return l},[xe]);(0,g.useEffect)(()=>{if(a===void 0||S===void 0||w.kind!=="ready")return;let l=K.trim();if(l===Me.current)return;let d=a,L=pe.current+1;if(pe.current=L,z(void 0),R(!1),l===""){Me.current="",be(!1);let G=w.snapshot.commits;$(G),X(G.length<w.snapshot.counts.commits),he(ce=>ce===ye||ce!==void 0&&G.some(oe=>oe.hash===ce)?ce:G[0]?.hash);return}be(!0);let re=setTimeout(()=>{Me.current=l,Promise.resolve().then(()=>S.query(an(a,l,0))).then(G=>{if(pe.current!==L||x.current!==d)return;let ce=Ee(G);if(!ce.ok){z(ce.message);return}let oe=ce.result;if(!oe.ok){z(oe.error.message===""?oe.error.code:oe.error.message);return}let fe=oe.page,Xe=dt;$(fe.commits.map(Ce=>({...Ce,refs:Xe.get(Ce.hash)??[]}))),X(fe.hasMore),he(Ce=>Ce===ye||Ce!==void 0&&fe.commits.some(_e=>_e.hash===Ce)?Ce:fe.commits[0]?.hash)}).catch(G=>{pe.current===L&&z(Pe(G))}).finally(()=>{pe.current===L&&be(!1)})},ba);return()=>{clearTimeout(re)}},[K,a,S,w.kind,dt]);let Mo=(0,g.useCallback)(()=>{if(a===void 0||S===void 0||!Z||k)return;let l=a,d=Me.current,L=pe.current;R(!0),z(void 0),Promise.resolve().then(()=>S.query(an(a,d,j.length))).then(re=>{if(x.current!==l||pe.current!==L)return;let G=Ee(re);if(!G.ok){z(G.message);return}let ce=G.result;if(!ce.ok){z(ce.error.message===""?ce.error.code:ce.error.message);return}let oe=ce.page;$(fe=>{let Xe=new Set(fe.map(_e=>_e.hash)),Ce=oe.commits.filter(_e=>!Xe.has(_e.hash)).map(_e=>({..._e,refs:dt.get(_e.hash)??[]}));return Ce.length===0?fe:[...fe,...Ce]}),X(oe.hasMore)}).catch(re=>z(Pe(re))).finally(()=>R(!1))},[a,S,Z,k,j.length,dt]),Eo=(0,g.useMemo)(()=>{let l=t.views??{open:(d,L)=>t.openView?.(d,L)??!1};return vt({views:l,sessionId:a??""})},[t,a]),un=(l,d=1)=>{a!==void 0&&Eo(l,d)},Lo=(0,g.useMemo)(()=>{let l={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(d,L)=>t.openViewOrSwitch?.(d,L)??{opened:!1,focused:!1}}};return jn({seam:l,sessionId:a??""})},[t,a]),Po=(l,d=1)=>{a!==void 0&&I!==void 0&&Lo(I,l,d)},pn=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return qn({seam:d,sessionId:a??""})},[t,a]),fn=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return Un({seam:d,sessionId:a??""})},[t,a]),Io=l=>{let d=f.inputActions;if(a===void 0||d===void 0)return"failed";let L=i?.(a),re=lr({captureSpan:()=>{let G=d.captureInsertion?.();return G===void 0?void 0:{start:G.start,end:G.end,draftRev:G.draftRev}},insertReference:(G,ce)=>L?.insertReference?.(G,ce)??!1,insertText:(G,ce)=>d.insertText?.(G,ce)??!1,canInsertReference:s?.()===!0},l);return re!=="failed"?L?.focus?.():L?.notify?.("error",r("reference.failed")),re},Oe=(0,g.useCallback)(()=>ue(l=>l+1),[]),Ia=()=>ue(l=>l+1);(0,g.useEffect)(()=>{if(a===void 0||S===void 0){ke(!1);return}let l=!0;return In(S,a).then(d=>{l&&ke(d)}),()=>{l=!1}},[a,S]);let No=(0,g.useCallback)(()=>{let l=A;if(l===null||a===void 0)return;let d=br(l.state,a);q({...l,state:d.state});let L=d.request;if(L===void 0)return;let re=S;if(re===void 0||typeof re.run!="function"){q(oe=>oe===null?null:{...oe,state:Jt(oe.state,r("commit.action.error.noService"))});return}let G=re.run,ce=oe=>{if(oe!==void 0){q(fe=>fe===null?null:{...fe,state:Jt(fe.state,oe)});return}q(null),Oe(),b?.bump(),b?.load(a)};Promise.resolve().then(()=>G.call(re,L)).then(oe=>{let fe=Ee(oe);ce(fe.ok?vr(fe.result):fe.message)}).catch(oe=>ce(Pe(oe)))},[A,a,S,r,Oe,b]);(0,g.useEffect)(()=>wa(b,Oe),[b,Oe]);let Ie=xe?.head,ut=ct.reduce((l,d)=>l+d.files.length,0),pt=(0,g.useMemo)(()=>ut===0?void 0:{groups:ct,stats:At,fileCount:ut},[ut,ct,At]),Ho=(0,g.useMemo)(()=>{if(I===void 0)return;let l=j.find(d=>d.hash===I);return l===void 0?void 0:l.refs.map(d=>d.name)},[j,I]),Ao=(0,g.useMemo)(()=>wr(T?.target,r,{canRun:U}),[T,r,U]);return(0,H.jsxs)("section",{ref:E,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":w.kind,"data-session":a??"","data-testid":"git-explorer-view",children:[(0,H.jsxs)("header",{className:"gx-head",children:[(0,H.jsxs)("div",{className:"gx-head-main",children:[(0,H.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,H.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,H.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,H.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,H.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,H.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),xe===void 0?(0,H.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,H.jsx)("span",{className:"gx-repo",title:xe.root,children:it(xe.root)}):(0,H.jsx)(u,{root:xe.root}),Ie?.branch===null||Ie?.branch===void 0?null:(0,H.jsx)("span",{className:"gx-branch",children:Ie.branch}),Ie?.detached===!0?(0,H.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,Ie?.ahead!==void 0&&Ie.ahead>0?(0,H.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(Ie.ahead)}`}):null,Ie?.behind!==void 0&&Ie.behind>0?(0,H.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(Ie.behind)}`}):null]}),(0,H.jsxs)("div",{className:"gx-head-meta",style:ka,children:[xe===void 0?null:(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("span",{children:[r("head.changes")," ",(0,H.jsx)("b",{children:ut})]}),(0,H.jsxs)("span",{children:[r("head.commits")," ",(0,H.jsx)("b",{children:xe.counts.commits})]}),(0,H.jsxs)("span",{children:[r("head.branches")," ",(0,H.jsx)("b",{children:xe.counts.branches})]})]}),(0,H.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:w.kind==="loading",onClick:Oe,children:"\u21BB"})]})]}),a===void 0?(0,H.jsx)(Et,{title:r("state.noSession.title"),description:r("state.noSession.description")}):w.kind==="no-service"?(0,H.jsx)(Et,{title:r("state.noService.title"),description:r("state.noService.description")}):w.kind==="loading"?(0,H.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):w.kind==="failed"?(0,H.jsx)(Et,{title:r("state.failed.title"),description:w.message,actionLabel:r("action.retry"),onAction:Oe}):w.kind==="ready"&&!w.snapshot.isRepository?(0,H.jsx)(Et,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Oe}):w.kind==="ready"?(0,H.jsxs)("div",{className:"gx-body",style:se===null?void 0:{"--gx-left-col":`${se}px`},children:[(0,H.jsx)(fr,{groups:ct,stats:At,t:r,onOpen:un,claimFocus:Ue,onFocusClaimed:Je,memory:y.changes}),(0,H.jsx)("div",{ref:Ye,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":se??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:vo,onPointerMove:wo,onPointerUp:Pt,onPointerCancel:Pt,onLostPointerCapture:Pt,onKeyDown:ko,onDoubleClick:It}),(0,H.jsxs)("div",{className:"gx-col",style:m===null?void 0:{"--gx-detail-h":`${String(m)}%`},children:[(0,H.jsx)(Fr,{commits:j,graph:To,selectedHash:I,headHash:w.snapshot.head?.hash??null,total:w.snapshot.counts.commits,hasMore:Z,loadingMore:k,loadError:Y,searching:Te,search:K,t:r,onSelect:ge,onLoadMore:Mo,onSearch:me,workingTree:pt,onSelectUncommitted:()=>ge(ye),onCommitMenu:$e,memory:y.history,...w.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Oe,retryLabel:r("action.retry")}:{}}),(0,H.jsx)("div",{ref:le,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":m??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:Co,onPointerMove:So,onPointerUp:Nt,onPointerCancel:Nt,onLostPointerCapture:Nt,onKeyDown:Ro,onDoubleClick:Ht}),I===ye&&pt!==void 0?(0,H.jsx)(gr,{groups:pt.groups,stats:pt.stats,t:r,onOpen:un}):(0,H.jsx)(hr,{sessionId:a,hash:I,remote:S,t:r,onSelect:ge,onOpenFile:Po,...pn===void 0?{}:{onCompareToHead:pn},...fn===void 0?{}:{onReviewCommit:fn},refs:Ho,...f.inputActions===void 0?{}:{inputActions:f.inputActions},...N===void 0?{}:{phase:N},sourceAvailable:s?.()===!0,onReference:Io})]})]}):null,T===null?null:(0,H.jsx)(Br,{entries:Ao,anchor:T.anchor,onSelect:go,onClose:at,returnFocus:st}),A===null?null:(0,H.jsx)(_r,{state:A.state,anchor:A.anchor,t:r,onEdit:yo,onSubmit:No,onClose:bo,returnFocus:xo})]})}return h}var ao=["slots","locale","workbench","remote"];function io(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function so(e){return()=>{try{let n=e.remote?.gitExplorer;if(io(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(io(n))return n}catch{}let t=lo(e);return t===void 0?void 0:Pn(t)}}function lo(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${Rn}/${r}`,o,i)}function co(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,s=o.focus,c=o.notify;return{...typeof i=="function"?{insertReference:(u,p)=>i.call(o,u,p)}:{},...typeof s=="function"?{focus:()=>s.call(o)}:{},...typeof c=="function"?{notify:(u,p)=>c.call(o,u,p)}:{}}}}function uo(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>Ea(e),watch:po(e),list:t,startSession:n}}function po(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function Ea(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Lt;function fo(e){let t=e.locale.bind(Qe);Lt?.();let n=e.locale.register(Qe,{zh:mn,en:hn});Lt=n;let r=or(typeof document>"u"?void 0:document),o=kn(e),i=so(e),s=co(e),c=ur(e,()=>dr(e.workbench)),u=zn({store:Nn(i),t});e.slots.inject(Ot,()=>e.slots.register({name:Ot,id:Sn,order:30,locale:Qe},u));let p=e.workbench;if(p!=null){let h=uo(e),f=oo({workbench:p,version:p.version,t,remote:i,reference:s,referenceSourceAvailable:()=>c.available,workspaces:h});e.slots.inject(Gt,()=>e.slots.register({name:Gt,id:Le,order:110,label:()=>t("tab.label"),locale:Qe},f))}return()=>{r(),o(),c.dispose(),n(),Lt===n&&(Lt=void 0)}}var mo={groupChanges:Ze,formatCommitDetail:bt,createJump:vt,computeWindow:wt},ho={name:"dsh-git-explorer",inject:ao,apply:fo,__test:mo},La=ho;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
