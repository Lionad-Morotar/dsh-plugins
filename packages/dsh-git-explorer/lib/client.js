window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Ot=Object.defineProperty;var Oo=Object.getOwnPropertyDescriptor;var _o=Object.getOwnPropertyNames;var zo=Object.prototype.hasOwnProperty;var Bo=(e,t)=>{for(var n in t)Ot(e,n,{get:t[n],enumerable:!0})},$o=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of _o(t))!zo.call(e,o)&&o!==n&&Ot(e,o,{get:()=>t[o],enumerable:!(r=Oo(t,o))||r.enumerable});return e};var Ko=e=>$o(Ot({},"__esModule",{value:!0}),e);var Fa={};Bo(Fa,{__test:()=>xo,apply:()=>go,boot:()=>Wn,clientPlugin:()=>yo,createReferenceResolver:()=>fo,createRemoteResolver:()=>uo,createRpcCall:()=>po,createWorkspaceSwitch:()=>mo,createWorkspaceWatch:()=>ho,default:()=>Da,inject:()=>lo});module.exports=Ko(Fa);var gn={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},xn={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.disabled.hash":"Incomplete commit hash","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.noService":"This host does not support write actions","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var wn=require("react"),kn=14,Vo="--dsh-content-font-size",yn=kn;function jo(e,t){return Math.max(e,Math.round(e*t/kn))}function qo(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function Cn(){return typeof document>"u"||document.body===null?yn:qo(document.body.style.getPropertyValue(Vo),yn)}var _t=Cn(),zt=new Set;function bn(){return _t}function Uo(e){return zt.add(e),()=>{zt.delete(e)}}function Jo(e){if(e!==_t){_t=e;for(let t of[...zt])t()}}function vn(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function Xo(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function Yo(e){try{let t=e.get?.("theme");if(vn(t))return t}catch{}try{let t=e.theme;if(vn(t))return t}catch{}}function Sn(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let a=Yo(i);if(a===void 0)return;let l=()=>{try{let h=Xo(a.getTheme());Jo(h??Cn())}catch{}};l();let u=i.on?.("theme/change",l);if(typeof u!="function")return;let p=u;return n=p,p});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function Rn(e){let t=(0,wn.useSyncExternalStore)(Uo,bn,bn);return jo(e,t)}var Bt="conversation.view",Le="git-explorer";var $t="conversation.session.header.actions",Tn="git-branch";var Ze="git-explorer",Mn="gitExplorer";var O=require("react");var En=Object.freeze([]);function Pn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:En}));let r=[];return e.forEach((o,i)=>{let a=Qo(o.name,n);a!==void 0&&r.push({match:{branch:o,ranges:Zo(a)},order:i,run:ei(a)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function Kt(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&Vt(n.branch))return t}return-1}function Ln(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return Kt(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&Vt(o.branch))return r}return t}function In(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!Vt(n.branch)))return n.branch}function Vt(e){return e.worktreePath===void 0}function Qo(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),a=-1;for(let l=r;l<e.length;l+=1)if(e.charAt(l).toLowerCase()===i){a=l;break}if(a===-1)return;n.push(a),r=a+1}return n}function Zo(e){let t=e[0];if(t===void 0)return En;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let a=e[i];if(a!==void 0){if(a===o){o=a+1;continue}n.push([r,o]),r=a,o=a+1}}return n.push([r,o]),n}function ei(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Hn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var Nn="0".repeat(40);function Ee(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ie(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var ht="service-unavailable",ti=Object.freeze({status:"idle",revision:0,sessionId:null}),jt;function ni(e){let t=ti,n=-1,r=0,o=new Set,i=p=>{t=p;for(let h of[...o])h()},a=p=>t.sessionId===p&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(p){return o.add(p),()=>{o.delete(p)}},getSnapshot:()=>t,load:async p=>{if(a(p))return;let h=e(),f=++r,s=t.revision,x=t.sessionId===p;i({status:"loading",...x&&t.list!==void 0?{list:t.list}:{},revision:s,sessionId:p});let b=()=>f!==r||t.revision!==s;if(typeof h?.branches!="function"){if(b())return;i({status:"error",error:ht,revision:s,sessionId:p});return}try{let W=await h.branches({sessionId:p});if(b())return;let N=Ee(W);if(!N.ok){i({status:"error",error:N.message,revision:s,sessionId:p});return}if(N.result.ok===!1){i({status:"error",error:N.result.error.message,revision:s,sessionId:p});return}n=s,i({status:"ready",list:N.result.list,revision:s,sessionId:p})}catch(W){if(b())return;i({status:"error",error:Ie(W),revision:s,sessionId:p})}},switchTo:async(p,h)=>{let f=()=>t.sessionId!==p,s=e();if(typeof s?.switchBranch!="function")return f()||i({...t,error:ht}),{switched:!1};try{let x=await s.switchBranch({sessionId:p,name:h}),b=Ee(x),W=b.ok?b.result.ok===!1?b.result.error.message:void 0:b.message;if(W!==void 0)return f()||i({...t,error:W}),{switched:!1};if(f())return{switched:!0};let N=b.ok&&b.result.ok===!0?b.result:void 0,C=N===void 0?h:N.branch,T=t.list;return i({status:T===void 0?t.status:"ready",...T===void 0?{}:{list:{...T,detached:!1,headHash:null,branches:T.branches.map(y=>({...y,current:y.name===C}))}},revision:t.revision+1,sessionId:p}),N===void 0||N.stash===void 0?{switched:!0}:{switched:!0,stash:N.stash}}catch(x){return f()||i({...t,error:Ie(x)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function ri(e){return jt=ni(e),jt}var An=ri;function Dn(){return jt}var Oe=require("react"),oi=Object.freeze({}),gt=null,qt;function Wn(e){gt=e}function _e(){if(qt!=null)return qt;if(gt===null)return oi;let e=Fn(gt,"@deepseek-ai/dsh-client-ui-primitives"),t=Fn(gt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,a=t?.createPortal,l=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof a=="function"?{createPortal:a}:{},...typeof l=="function"?{Menu:l}:{}}}function Fn(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var Gn={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},On=e=>(0,Oe.createElement)("svg",{...Gn,className:e.className},(0,Oe.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,Oe.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,Oe.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,Oe.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,Oe.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),_n=e=>(0,Oe.createElement)("svg",{...Gn,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,Oe.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var _=require("react/jsx-runtime"),zn=320,ii="min(420px, 100vw - 32px)",Bn=5,xt=8;function ai(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:Bn,margin:xt})??void 0:si(t,n)}function si(e,t){let[n,r]=(0,O.useState)(void 0);return(0,O.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let a=i.getBoundingClientRect(),l=Math.min(zn,Math.max(160,window.innerWidth-xt*2)),u=Math.min(Math.max(a.right-l,xt),window.innerWidth-l-xt);r({left:u,top:a.bottom+Bn,width:l})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function ci(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}li(t,n,o,i)}function li(e,t,n,r){(0,O.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function di(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[a,l]=o;a>r&&n.push((0,_.jsx)("span",{children:e.slice(r,a)},`plain-${i}`)),n.push((0,_.jsx)("span",{className:"gx-branch-match",children:e.slice(a,l)},`hit-${i}`)),r=l}),r<e.length&&n.push((0,_.jsx)("span",{children:e.slice(r)},"tail")),n}function ui(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function pi(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function $n({store:e,t}){function n({sessionId:r}){let o=(0,O.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,a]=(0,O.useState)(!1),[l,u]=(0,O.useState)(""),[p,h]=(0,O.useState)(-1),[f,s]=(0,O.useState)(null),[x,b]=(0,O.useState)(null),W=(0,O.useRef)(r);W.current=r;let N=(0,O.useRef)(null),C=(0,O.useRef)(null),T=(0,O.useRef)(null),y=(0,O.useRef)(null),L=(0,O.useRef)(null),$=(0,O.useRef)(!1),le=(0,O.useId)(),J=(0,O.useId)(),V=_e(),te=V.createPortal!==void 0,Q=V.IconBranch??On,w=V.IconChevron??_n,S=o.list,Z=S===void 0?void 0:ui(S.root),z=(0,O.useMemo)(()=>Pn(S?.branches??[],l),[S,l]),I=(0,O.useCallback)(()=>{a(!1),u(""),b(null)},[]),he=(0,O.useCallback)(()=>{$.current=!0,I(),C.current?.focus({preventScroll:!0})},[I]),R=(0,O.useCallback)(()=>{$.current=!0,I()},[I]);(0,O.useEffect)(()=>{I(),s(null),r!==void 0&&e.load(r)},[e,r,I]),(0,O.useLayoutEffect)(()=>{i&&y.current?.focus({preventScroll:!0})},[i]),(0,O.useLayoutEffect)(()=>{if(i||!$.current)return;$.current=!1;let F=document.activeElement;(F===null||F===document.body||F===C.current||N.current?.contains(F)===!0)&&C.current?.focus({preventScroll:!0})},[i]),(0,O.useEffect)(()=>{h(Kt(z))},[z]),(0,O.useEffect)(()=>{L.current?.scrollIntoView?.({block:"nearest"})},[p,z]),(0,O.useEffect)(()=>{if(!i)return;let F=X=>{X.key!=="Escape"||X.isComposing||(X.preventDefault(),he())};return document.addEventListener("keydown",F),()=>document.removeEventListener("keydown",F)},[i,he]);let D=ai(V,i,C,T);ci(V,N,T,te,i,R);let A=()=>{if(i){I();return}a(!0),r!==void 0&&e.load(r)},j=()=>{r!==void 0&&e.load(r)},q=async F=>{if(f!==null||F.worktreePath!==void 0)return;if(F.current){he();return}if(r===void 0)return;s(F.name);let X=await e.switchTo(r,F.name);if(W.current===r&&(s(null),!!X.switched)){if(e.load(r),X.stash?.conflict===!0){b(X.stash);return}he()}},Ce=()=>{let F=In(z,p);F!==void 0&&q(F)},E=F=>{if(!(F.metaKey||F.ctrlKey||F.altKey)&&!F.nativeEvent.isComposing){if(F.key==="ArrowDown"||F.key==="ArrowUp"){F.preventDefault();let X=F.key==="ArrowDown"?1:-1;h(de=>Ln(z,de,X));return}F.key==="Enter"&&(F.preventDefault(),Ce())}};if(r===void 0)return null;let K=S?.branches.find(F=>F.current)?.name,me=S===void 0?t("branch.loading"):S.detached?S.headHash??t("head.detached"):K??t("branch.unborn");if(!i&&S?.isRepository!==!0)return null;let Te=`${t("head.detached")} ${S?.headHash??""}`.trim(),ve=S?.detached===!0?Te:me,Me=S?.isRepository===!0?S.worktree:void 0,fe=Me===void 0?void 0:pi(Me,t),$e=t("branch.worktreeSep"),Fe=fe===void 0?ve:fe.description,Ue=fe===void 0||Me?.dirty!==!0?`${t("branch.title")}: ${ve}`:`${t("branch.title")}: ${ve}${$e}${fe.description}`,Ke=o.error===ht?t("state.noService.title"):o.error,Je=(0,_.jsxs)("div",{ref:T,id:J,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:zn,maxWidth:ii,...D},children:[x?.conflict===!0?(0,_.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,_.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),x.message===void 0||x.message===""?null:(0,_.jsx)("span",{className:"gx-branch-warning-detail",children:x.message})]}):null,S===void 0||Z===void 0?null:(0,_.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:S.root,children:[(0,_.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,_.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,_.jsx)("span",{className:"gx-branch-scope-parent",children:Z.parent}),(0,_.jsx)("span",{className:"gx-branch-scope-name",children:Z.name})]})]}),(0,_.jsx)("input",{ref:y,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:l,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":S===void 0?void 0:le,"aria-activedescendant":p>=0&&S!==void 0?`${le}-option-${p}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:F=>u(F.target.value),onKeyDown:E}),Ke!==void 0?(0,_.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,_.jsx)("span",{className:"gx-branch-error-text",children:Ke}),(0,_.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:j,children:t("action.retry")})]}):null,o.status==="loading"&&S===void 0?(0,_.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,S!==void 0?(0,_.jsxs)("div",{className:"gx-branch-list",id:le,role:"listbox","aria-label":t("branch.title"),children:[S.branches.length===0?(0,_.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,S.branches.length>0&&z.length===0?(0,_.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,z.map((F,X)=>{let de=F.branch,we=X===p;return(0,_.jsxs)("button",{ref:we?L:void 0,type:"button",role:"option",id:`${le}-option-${X}`,"aria-selected":we,"data-active":we?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${de.name}`,"data-current":de.current?"true":void 0,"aria-current":de.current?"true":void 0,title:de.worktreePath===void 0?de.name:`${de.name} ${t("branch.worktree")}: ${de.worktreePath}`,disabled:f!==null||de.worktreePath!==void 0,onClick:()=>{q(de)},children:[(0,_.jsx)("span",{className:"gx-branch-row-name",children:di(de.name,F.ranges)}),de.worktreePath===void 0?null:(0,_.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),de.current?(0,_.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},de.name)})]}):null]});return(0,_.jsxs)("div",{className:"gx-branch-action",ref:N,children:[(0,_.jsxs)("button",{ref:C,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":Ue,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?J:void 0,title:Fe,onClick:A,children:[(0,_.jsx)(Q,{className:"gx-branch-icon"}),(0,_.jsx)("span",{className:"gx-branch-name",title:ve,children:me}),fe===void 0||Me?.dirty!==!0?null:(0,_.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:fe.dot?t("branch.worktreeDirty"):void 0,children:[fe.additions>0?(0,_.jsxs)("span",{className:"gx-branch-add",children:["+",fe.additions]}):null,fe.deletions>0?(0,_.jsxs)("span",{className:"gx-branch-del",children:["\u2212",fe.deletions]}):null,fe.dot?(0,_.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,_.jsx)(w,{className:"gx-branch-chevron"})]}),i?V.createPortal===void 0?Je:V.createPortal(Je,document.body):null]})}return n}function Kn(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function yt(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function bt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function vt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function Vn(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var fi={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function je(e){return fi[e]}var jn={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function mi(e,t){return(jn[e]??0)>=(jn[t]??0)?e:t}function qn(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function Ut(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function hi(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:mi(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let a=i[0];if(a==="1"){let l=i.slice(2),u=l.slice(0,2),p=Ut(l,7);p!==""&&r({path:p,status:qn(u),staged:u[0]!==".",isDirectory:!1})}else if(a==="2"){let l=i.slice(2),u=l.slice(0,2),p=Ut(l,8),h=t[o+1]??"";p!==""&&h!==""&&(o+=1,r({path:p,status:qn(u),staged:u[0]!==".",isDirectory:!1,origPath:h}))}else if(a==="u"){let l=i.slice(2),u=Ut(l,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(a==="?"){let l=i.slice(2);if(l==="")continue;let u=l.endsWith("/");r({path:u?l.slice(0,-1):l,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function gi(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function Jt(e){let t=new Map;for(let n of e){let r=gi(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function et(e){return Jt(hi(e))}function Xt(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let a=Math.floor(i/7);if(a<5)return`${a}w`;let l=Math.floor(i/30);return l<12?`${l}mo`:`${Math.floor(i/365)}y`}function wt(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:Xt(e.time,t)}}function kt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function Un({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=typeof n=="string"?n.trim().toLowerCase():"";if(i===""||typeof r!="string")return;let a=r.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(a==="")return;let l=Number.isFinite(o)&&o>0?Math.floor(o):1,u=`git:${i}:${String(l)}:${a}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("fs-explorer",u);let p=e.openViewOrSwitch("fs-explorer",u);if(p.focused){e.viewFocus?.take?.("fs-explorer");return}if(p.opened)return;e.viewFocus?.take?.("fs-explorer")}e.views?.open(t,"fs-explorer",u)!==!0&&e.openView?.("fs-explorer",u)!==!0&&e.viewFocus?.request?.("fs-explorer",u)}}function Jn({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(r==="")return;let o=`compare:${r}:HEAD`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("pr-explorer",o);let i=e.openViewOrSwitch("pr-explorer",o);if(i.focused){e.viewFocus?.take?.("pr-explorer");return}if(i.opened)return;e.viewFocus?.take?.("pr-explorer")}e.views?.open(t,"pr-explorer",o)!==!0&&e.openView?.("pr-explorer",o)!==!0&&e.viewFocus?.request?.("pr-explorer",o)}}function Xn({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("review-map",o);let i=e.openViewOrSwitch("review-map",o);if(i.focused){e.viewFocus?.take?.("review-map");return}if(i.opened)return;e.viewFocus?.take?.("review-map")}e.views?.open(t,"review-map",o)!==!0&&e.openView?.("review-map",o)!==!0&&e.viewFocus?.request?.("review-map",o)}}var xi=/^commit:([0-9a-f]{4,64})$/iu;function Yn(e){if(e===void 0)return;let t=xi.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var Qn=24;function Ct(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),a=Math.max(0,e.length-i-o*2),l=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(l,0),a),p=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,p),startIndex:u,endIndex:p}}function Zn(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return Kn({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function er(e){let t=[],n=[],r=[],o=0,i=[],a=()=>r.length===0?o++:(r.sort((h,f)=>h-f),r.shift()??o++),l=p=>{p!==null&&!r.includes(p)&&r.push(p)},u=()=>{let p=t.indexOf(null);return p>=0?p:(t.push(null),n.push(null),t.length-1)};for(let p of e){let h=[...t],f=[...n],s=h.indexOf(p.hash),x=s>=0;x||(s=u());let b=x?n[s]??null:null;b===null&&(b=a(),n[s]=b);for(let T=0;T<h.length;T+=1)T!==s&&h[T]===p.hash&&(l(n[T]??null),t[T]=null,n[T]=null);let W=p.parents[0];W===void 0?(l(n[s]??null),t[s]=null,n[s]=null):(t[s]=W,n[s]=b);let N=[];for(let T=1;T<p.parents.length;T+=1){let y=p.parents[T];if(y===void 0)continue;let L=t.indexOf(y);L<0&&(L=u(),t[L]=y),n[L]===null&&(n[L]=a()),N.push(L)}let C=[];for(let T=0;T<h.length;T+=1){let y=h[T];if(y===null)continue;let L=f[T]??b;y===p.hash?C.push({kind:"into",from:T,to:s,color:L}):C.push({kind:"pass",from:T,to:T,color:L})}W!==void 0&&C.push({kind:"out",from:s,to:s,color:n[s]??b});for(let T of N)C.push({kind:"out",from:s,to:T,color:n[T]??b});for(i.push({lane:s,color:b,merge:p.parents.length>=2,segments:C});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function tr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function Ne(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function nr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function rr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function or(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),a=e.right+r;a>i&&(a=e.left-t.width-r,a<o&&(a=Math.min(i,Math.max(o,e.left))));let l=Math.max(o,n.height-t.height-o),u=e.bottom+r,p=e.top-t.height-r,h;return u<=l?h=Math.max(o,u):p>=o?h=p:h=Math.min(l,Math.max(o,e.top)),{left:a,top:h}}var ir="dsh-git-explorer-styles",yi=`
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
`;function ar(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${ir}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=ir,n.textContent=yi,e.head.appendChild(n),()=>{n.remove()}}var sr="lionad.git",bi="@",Yt=60;function vi(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=Yt)return t;let n=t.slice(0,Yt),r=n.lastIndexOf(" ");return`${(r>Yt*.75?n.slice(0,r):n).trimEnd()}\u2026`}function wi(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function cr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function ki(e,t,n){return{hash:e.hash,subject:vi(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:wi(e.time),short:t}}function lr(e,t,n=[]){let r=ki(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:cr(r),ref:JSON.stringify(r)}}function Ci(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:cr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function Si(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function dr(e,t){let n={source:sr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function ur(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function pr(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,a=i?.request,l=i?.take,u=t.openViewOrSwitch,p=t.currentSessionId;return{openView:typeof r=="function"?(h,f,s)=>r.call(n,h,f,s)===!0:typeof o=="function"?(h,f,s)=>o.call(t,f,s):void 0,requestFocus:typeof a=="function"?(h,f)=>{a.call(i,h,f)}:void 0,takeFocus:typeof l=="function"?h=>{l.call(i,h)}:void 0,openViewOrSwitch:typeof u=="function"?(h,f)=>u.call(t,h,f):void 0,currentSessionId:typeof p=="function"?()=>p.call(t):void 0}}function Ri(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function Ti(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function Mi(e,t,n){let r=Ti(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Le,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Le,i),e.openViewOrSwitch?.(Le)?.opened===!0?!0:(e.takeFocus?.(Le),!1)):e.openViewOrSwitch?.(Le,i)?.focused===!0}function Ei(e=()=>({})){return{trigger:bi,name:sr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Si,async serialize(t){return Ci(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=Ri(t)??o.currentSessionId?.();return Mi(o,i,r)}catch{return!1}}}}function Pi(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function fr(e,t){let n=Ei(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],a=>{a.effect(()=>(r=a.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let a=e.get?.("inputTriggers");if(Pi(a))return r=a.registerSource(n),i}catch{}return i}var g=require("react");var ce=require("react");function mr(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(a=>a.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var ee=require("react/jsx-runtime");function Be(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function Li(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function Ii(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Hi(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Ni({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ee.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ee.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function hr({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:a}){let l=(0,ce.useRef)(null),u=(0,ce.useRef)(null),[p,h]=(0,ce.useState)(()=>a?.query??""),f=(0,ce.useMemo)(()=>mr(e,p),[e,p]),s=(0,ce.useMemo)(()=>Li(f),[f]),x=(0,ce.useMemo)(()=>s.map(Be),[s]),b=e.reduce((w,S)=>w+S.files.length,0),W=(0,ce.useMemo)(()=>f.reduce((w,S)=>w+S.files.length,0),[f]),N=p.trim()!=="",[C,T]=(0,ce.useState)(()=>a?.cursor),y=(0,ce.useMemo)(()=>C===void 0?-1:x.indexOf(C),[C,x]),L=(0,ce.useCallback)(w=>{a!==void 0&&(w===void 0?delete a.cursor:a.cursor=w),T(w)},[a]),$=(0,ce.useRef)(0);(0,ce.useEffect)(()=>{y>=0&&($.current=y)},[y]);let le=(0,ce.useRef)(s);le.current=s;let J=(0,ce.useRef)(!1);(0,ce.useEffect)(()=>{if(!o||J.current)return;if(J.current=!0,i(),y>=0){Hi(u.current,y);return}Ii(l.current);let w=le.current.find(S=>S.kind==="file");w!==void 0&&L(Be(w))},[o,y,i]);let V=(0,ce.useRef)(a?.scrollTop);(0,ce.useEffect)(()=>{let w=u.current,S=V.current;w===null||S===void 0||(V.current=void 0,w.scrollTop=S)},[]),(0,ce.useEffect)(()=>{if(C===void 0||y>=0||s.length===0)return;let w=s[Math.min($.current,s.length-1)];w!==void 0&&L(Be(w))},[y,C,s]);let te=(0,ce.useCallback)(w=>{let S=x[w];S!==void 0&&(L(S),u.current?.focus({preventScroll:!0}))},[x]);(0,ce.useEffect)(()=>{if(y<0)return;u.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[y,C]);let Q=(0,ce.useCallback)(w=>{let S=bt({key:w.key,composing:w.nativeEvent.isComposing,alt:w.altKey,ctrl:w.ctrlKey,meta:w.metaKey,shift:w.shiftKey});if(S===null)return;if(w.preventDefault(),S==="activate"){let R=y<0?void 0:s[y];R?.kind==="file"&&!R.file.isDirectory&&r(R.file.path,1);return}let Z=u.current?.clientHeight??480,I=u.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,he=vt(y<0?void 0:y,S,s.length,yt(Z,I));he!==void 0&&te(he)},[y,te,r,s]);return(0,ee.jsxs)("section",{ref:l,className:"gx-pane","data-testid":"git-changes",children:[(0,ee.jsxs)("header",{className:"gx-pane-head",children:[(0,ee.jsx)("span",{children:n("changes.title")}),(0,ee.jsx)("span",{className:"gx-count",children:N?`${String(W)} / ${String(b)}`:b}),(0,ee.jsx)("span",{className:"gx-spacer"}),(0,ee.jsx)("input",{className:"gx-filter",type:"search",value:p,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:w=>{let S=w.currentTarget.value;a!==void 0&&(S===""?delete a.query:a.query=S),h(S)}})]}),(0,ee.jsx)("div",{className:"gx-scroll",ref:u,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:Q,onScroll:w=>{a!==void 0&&(a.scrollTop=w.currentTarget.scrollTop)},children:b===0?(0,ee.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,ee.jsx)("strong",{children:n("changes.empty")})}):s.length===0?(0,ee.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,ee.jsx)("strong",{children:n("changes.noMatch")})}):s.map(w=>w.kind==="group"?(0,ee.jsxs)("div",{className:"gx-group-head","data-cursor":Be(w)===C?"true":"false",children:[(0,ee.jsx)("span",{className:"gx-group-dir",children:w.dir===""?n("changes.root"):w.dir}),(0,ee.jsx)("span",{className:"gx-count",children:w.count})]},Be(w)):(0,ee.jsxs)("button",{type:"button",className:"gx-file","data-status":w.file.status,"data-directory":w.file.isDirectory?"true":"false","data-renamed":w.file.origPath===void 0?"false":"true","data-cursor":Be(w)===C?"true":"false","data-testid":"git-change-file",title:w.file.isDirectory?`${n(`status.${w.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${w.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{L(Be(w)),u.current?.focus({preventScroll:!0}),w.file.isDirectory||r(w.file.path,1)},children:[(0,ee.jsx)("span",{className:"gx-badge","data-status":w.file.status,children:je(w.file.status)}),(0,ee.jsxs)("span",{className:"gx-file-name",children:[Ne(w.file.path),w.file.origPath===void 0?null:(0,ee.jsx)("span",{className:"gx-file-orig",children:Ne(w.file.origPath)})]}),(0,ee.jsx)("span",{className:"gx-file-stats",children:(0,ee.jsx)(Ni,{stat:t.get(w.file.path)})})]},Be(w)))})]})}var re=require("react"),gr=require("react-dom");var k=require("react/jsx-runtime"),Ai=200,Di=40,Fi=24,Wi=7;function Gi({additions:e,deletions:t}){return e===null&&t===null?(0,k.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,k.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Oi(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function _i({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,k.jsxs)(k.Fragment,{children:[r.text===""?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,k.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function zi({preview:e,hash:t,t:n}){let r=(0,re.useRef)(null),o=(0,re.useRef)(null),[i,a]=(0,re.useState)(null),[l,u]=(0,re.useState)(!1);return(0,re.useLayoutEffect)(()=>{let p=r.current;if(p===null)return;let h=p.getBoundingClientRect();a(or(e.anchor,{width:h.width,height:h.height},{width:window.innerWidth,height:window.innerHeight}));let f=o.current;u(f!==null&&f.scrollHeight>f.clientHeight+1)},[e]),typeof document>"u"?null:(0,gr.createPortal)((0,k.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":l?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,k.jsxs)("div",{className:"gx-preview-head",children:[(0,k.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:je(e.file.status)}),(0,k.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:Ne(e.file.path)}),(0,k.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,Wi)} \xB7 ${n("preview.revision")}`})]}),(0,k.jsx)("div",{className:"gx-preview-body",children:(0,k.jsx)(_i,{preview:e,t:n,textRef:o})})]}),document.body)}function xr({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:a,onReviewCommit:l,refs:u,inputActions:p,phase:h,sourceAvailable:f,onReference:s}){let[x,b]=(0,re.useState)({kind:"idle"}),[W,N]=(0,re.useState)(0),C=(0,re.useRef)(new Map),T=(0,re.useRef)(!1),[y,L]=(0,re.useState)({kind:"idle"}),$=(0,re.useRef)(rr(Fi)),le=(0,re.useRef)(void 0),J=(0,re.useRef)(void 0),V=(0,re.useRef)(void 0),te=(0,re.useRef)(null),Q=(0,re.useCallback)(()=>{le.current=void 0,J.current!==void 0&&(window.clearTimeout(J.current),J.current=void 0),V.current?.abort(),V.current=void 0,L(R=>R.kind==="idle"?R:{kind:"idle"})},[]),w=(0,re.useCallback)((R,D)=>{if(Q(),t===void 0)return;let A=D.getBoundingClientRect(),j={left:A.left,top:A.top,right:A.right,bottom:A.bottom},q=nr(t,R.path);le.current=q,J.current=window.setTimeout(()=>{if(J.current=void 0,le.current!==q)return;let Ce=$.current.get(q);if(Ce!==void 0){L({kind:"ready",file:R,anchor:j,page:Ce});return}if(e===void 0||n===void 0||typeof n.show!="function"){L({kind:"unavailable",file:R,anchor:j,message:r("preview.noService")});return}let E=new AbortController;V.current=E,L({kind:"loading",file:R,anchor:j}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:R.path,offset:1,limit:Di},E.signal)).then(K=>{if(E.signal.aborted||le.current!==q)return;let me=Ee(K);if(!me.ok){L({kind:"unavailable",file:R,anchor:j,message:me.message});return}let Te=me.result;if(!Te.ok){L({kind:"unavailable",file:R,anchor:j,message:Oi(Te.error.code,Te.error.message,r)});return}$.current.set(q,Te.page),L({kind:"ready",file:R,anchor:j,page:Te.page})}).catch(K=>{E.signal.aborted||le.current!==q||L({kind:"unavailable",file:R,anchor:j,message:Ie(K)})}).finally(()=>{V.current===E&&(V.current=void 0)})},Ai)},[Q,t,n,e,r]);(0,re.useEffect)(()=>{if(t===void 0){b({kind:"idle"});return}let R=C.current.get(t);if(R!==void 0){b({kind:"ready",detail:R});return}if(n===void 0||e===void 0){b({kind:"failed",message:r("state.noService.description")});return}let D=!0;return b({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(A=>{if(!D)return;let j=Ee(A);if(!j.ok){b({kind:"failed",message:j.message});return}let q=j.result;q.ok?(C.current.set(t,q.detail),b({kind:"ready",detail:q.detail})):b({kind:"failed",message:q.error.message===""?q.error.code:q.error.message})}).catch(A=>{D&&b({kind:"failed",message:Ie(A)})}),()=>{D=!1}},[t,n,e,W,r]),(0,re.useEffect)(()=>{if(y.kind==="idle")return;let R=D=>{D.key==="Escape"&&Q()};return document.addEventListener("keydown",R),()=>document.removeEventListener("keydown",R)},[y.kind,Q]),(0,re.useEffect)(()=>{let R=te.current;if(R===null)return;let D=()=>Q();return R.addEventListener("scroll",D,{passive:!0}),()=>R.removeEventListener("scroll",D)},[Q]),(0,re.useEffect)(()=>{Q()},[t,W,e,n,Q]),(0,re.useEffect)(()=>()=>{le.current=void 0,J.current!==void 0&&window.clearTimeout(J.current),V.current?.abort()},[]);let S=wt(x.kind==="ready"?x.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),Z=ur({sessionId:e,hasComposer:p!==void 0&&typeof p.captureInsertion=="function",phase:h,sourceAvailable:f===!0}),z=Z.enabled&&x.kind==="ready"&&s!==void 0,I=Z.enabled?x.kind==="ready"?void 0:r("detail.empty"):r(Z.reasonKey),he=()=>{if(!(!z||T.current||x.kind!=="ready"||s===void 0)){T.current=!0;try{s(lr(x.detail,S.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{T.current=!1}}};return(0,k.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,k.jsxs)("header",{className:"gx-detail-head",children:[(0,k.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,k.jsx)("span",{className:"gx-hash",children:S.shortHash}),(0,k.jsx)("span",{className:"gx-spacer",style:{flex:1}}),a===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>a(t),children:r("compare.action")}),l===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>l(t),children:r("review.action")}),(0,k.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!z,"aria-disabled":!z,title:I??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:he,children:r("reference.action")})]}),(0,k.jsx)("div",{className:"gx-detail-body",ref:te,children:x.kind==="idle"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):x.kind==="loading"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):x.kind==="failed"?(0,k.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,k.jsx)("strong",{children:r("detail.failed")}),(0,k.jsx)("span",{children:x.message}),(0,k.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>N(R=>R+1),children:r("action.retry")})]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("div",{className:"gx-detail-subject",children:x.detail.subject}),(0,k.jsxs)("div",{className:"gx-detail-meta",children:[(0,k.jsx)("span",{className:"gx-author",children:x.detail.author}),(0,k.jsx)("span",{children:S.relative}),(0,k.jsx)("span",{title:new Date(x.detail.time*1e3).toLocaleString(),children:new Date(x.detail.time*1e3).toLocaleDateString()})]}),(0,k.jsxs)("div",{className:"gx-parents",children:[(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),x.detail.parents.length===0?(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):x.detail.parents.map(R=>(0,k.jsx)("button",{type:"button",className:"gx-parent",title:R,onClick:()=>o(R),children:R.slice(0,7)},R))]}),x.detail.body===""?null:(0,k.jsx)("pre",{className:"gx-body-text",children:x.detail.body}),(0,k.jsxs)("div",{className:"gx-detail-files",children:[(0,k.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(x.detail.files.length)}`}),x.detail.files.length===0?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):Jt(x.detail.files).map(R=>(0,k.jsxs)("div",{className:"gx-detail-group",children:[(0,k.jsx)("div",{className:"gx-detail-dir",children:R.dir===""?r("changes.root"):R.dir}),R.files.map(D=>(0,k.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:D.path,onClick:()=>i?.(D.path),onMouseEnter:A=>w(D,A.currentTarget),onMouseLeave:Q,children:[(0,k.jsx)("span",{className:"gx-badge","data-status":D.status,children:je(D.status)}),(0,k.jsxs)("span",{className:"gx-file-name",children:[Ne(D.path),D.origPath===void 0?null:(0,k.jsx)("span",{className:"gx-file-orig",children:Ne(D.origPath)})]}),(0,k.jsx)("span",{className:"gx-file-stats",children:(0,k.jsx)(Gi,{additions:D.additions,deletions:D.deletions})})]},D.path))]},R.dir===""?".":R.dir))]})]})}),y.kind==="idle"?null:(0,k.jsx)(zi,{preview:y,hash:t??"",t:r})]})}var oe=require("react/jsx-runtime");function Bi(e,t){let n=0,r=0,o=0;for(let i of e)for(let a of i.files){let l=t.get(a.path);l!==void 0&&(n+=l.additions??0,r+=l.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function yr({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((a,l)=>a+l.files.length,0),i=Bi(e,t);return(0,oe.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,oe.jsxs)("header",{className:"gx-detail-head",children:[(0,oe.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,oe.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,oe.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,oe.jsxs)("span",{className:"gx-detail-stats",children:[(0,oe.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,oe.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,oe.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(a=>(0,oe.jsxs)("div",{className:"gx-detail-group",children:[(0,oe.jsxs)("div",{className:"gx-group-head",children:[(0,oe.jsx)("span",{className:"gx-group-dir",children:a.dir===""?n("changes.root"):a.dir}),(0,oe.jsx)("span",{className:"gx-count",children:a.files.length})]}),a.files.map(l=>(0,oe.jsxs)("button",{type:"button",className:"gx-file","data-status":l.status,"data-directory":l.isDirectory?"true":"false","data-testid":"git-change-file",title:l.isDirectory?`${n(`status.${l.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${l.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{l.isDirectory||r(l.path,1)},children:[(0,oe.jsx)("span",{className:"gx-badge","data-status":l.status,children:je(l.status)}),(0,oe.jsxs)("span",{className:"gx-file-name",children:[Ne(l.path),l.origPath===void 0?null:(0,oe.jsx)("span",{className:"gx-file-orig",children:Ne(l.origPath)})]}),(0,oe.jsx)("span",{className:"gx-file-stats",children:(0,oe.jsx)($i,{stat:t.get(l.path)})})]},l.path))]},a.dir))})]})}function $i({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,oe.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,oe.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var B=require("react");var Ki=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function Qt(e){return Ki.test(e)}function Vi(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function br(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function vr(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0}}function ji(e,t){if(!Qt(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};let n=Vi(e.name);return n!==null?{ok:!1,issue:n}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function wr(e,t){if(e.phase!=="editing")return{state:e};let n=ji(e,t);return n.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:n.request}:{state:{...e,issue:n.issue,error:void 0}}}function St(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function kr(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function Cr(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var be="uncommitted",Rt={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},Ye={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch"};function Zt(e){if(!(e===void 0||e.hash===be))return{hash:e.hash,subject:e.subject}}function Sr(e,t,n={}){if(e===void 0)return[];let r=[{id:Rt.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Rt.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=!Qt(e.hash),i=o?t("commit.menu.disabled.hash"):void 0,a=(l,u)=>({id:l,label:u,group:"create",...o?{disabled:!0,reason:i}:{}});return n.canCheckout===!0&&r.push(a(Ye.checkout,t("commit.menu.checkout"))),r.push(a(Ye.addTag,t("commit.menu.addTag"))),r.push(a(Ye.createBranch,t("commit.menu.createBranch"))),r}function Rr(e){if(e===Ye.checkout)return"checkout";if(e===Ye.addTag)return"add-tag";if(e===Ye.createBranch)return"create-branch"}function Tr(e,t){if(t===Rt.copyHash)return e.hash;if(t===Rt.copySubject)return e.subject}function Mr(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var tt=require("react/jsx-runtime");function Er(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function Pr({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,a=n/2,l=e.segments.map((u,p)=>{let h=i(u.from),f=i(u.to),s=u.kind==="pass"?`M ${String(h)} 0 L ${String(f)} ${String(n)}`:u.kind==="into"?`M ${String(h)} 0 C ${String(h)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(a)}`:`M ${String(h)} ${String(a)} C ${String(h)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(n)}`;return(0,tt.jsx)("path",{d:s,fill:"none",stroke:Er(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(p)}`)});return(0,tt.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[l,(0,tt.jsx)("circle",{cx:i(e.lane),cy:a,r:e.merge?4:3.2,fill:Er(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var en="git-explorer.leftColumnWidth";function tn(e){return Math.min(560,Math.max(240,e))}function Ir(e){if(e==null)return null;let t;try{t=e.getItem(en)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function Tt(e,t){let n=Math.round(tn(t));if(e!=null)try{e.setItem(en,String(n))}catch{}return n}function Hr(e){if(e!=null)try{e.removeItem(en)}catch{}}function nt(e,t){return Math.round(e)===Math.round(t)}var Lr=16;function Nr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Lr};case"ArrowRight":return{kind:"nudge",delta:Lr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var rt=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],rn="git-explorer.historyColumns",Ar=16,Ae={time:84,author:96,hash:68};function Dr(e){return rt.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function on(e,t){let n=Dr(e);return Math.min(n.max,Math.max(n.min,t))}function nn(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=Dr(t);return n<r.min||n>r.max?null:n}function qi(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function an(e){if(e==null)return Ae;let t;try{t=e.getItem(rn)}catch{return Ae}if(t===null)return Ae;let n=qi(t);return n===null?Ae:{time:nn(n,"time")??Ae.time,author:nn(n,"author")??Ae.author,hash:nn(n,"hash")??Ae.hash}}function Ui(e,t){if(e==null)return;let n={};for(let r of rt){let o=t[r.id];o!==Ae[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(rn):e.setItem(rn,JSON.stringify(n))}catch{}}function Mt(e,t,n){let r=Math.round(on(t,n)),o={...an(e),[t]:r};return Ui(e,o),o}function Fr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Ar};case"ArrowRight":return{kind:"nudge",delta:Ar};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function Wr(e,t){return nt(e,t)}var M=require("react/jsx-runtime");var Ji=12;function Xi(e,t,n,r){if(e===void 0)return;if(e===be)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function sn(e){return Math.min(116,Math.max(36,e*12))}function Yi(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Gr(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function Qi({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:a,head:l,cursor:u,onSelect:p,onOpenMenu:h}){return(0,M.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":a?"true":"false","data-head":l?"true":"false","data-cursor":u?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>p(e.hash),onContextMenu:f=>{h!==void 0&&(f.preventDefault(),f.stopPropagation(),h(f.clientX,f.clientY,f.currentTarget))},onKeyDown:f=>{if(h===void 0||!Gr(f))return;f.preventDefault(),f.stopPropagation();let s=f.currentTarget.getBoundingClientRect();h(s.left,s.bottom,f.currentTarget)},children:[n===void 0?(0,M.jsx)("span",{className:"gx-graph",style:{width:sn(r)}}):(0,M.jsx)(Pr,{row:n,laneCount:r,height:o}),(0,M.jsxs)("span",{className:"gx-subject",children:[(0,M.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(f=>(0,M.jsxs)("span",{className:"gx-ref","data-kind":f.kind,children:[(0,M.jsx)("span",{className:"gx-ref-name",children:Mr(f.name)}),(0,M.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:f.name})]},`${f.kind}:${f.name}`))}),(0,M.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,M.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:Xt(e.time)}),(0,M.jsx)("span",{className:"gx-author",children:e.author}),(0,M.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function Zi({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:a,onSelect:l}){let u=sn(t),h=u/Math.max(1,t)/2,f=0,s=0,x=0;for(let b of e.groups)for(let W of b.files){let N=e.stats.get(W.path);N!==void 0&&(f+=N.additions??0,s+=N.deletions??0,x+=1)}return(0,M.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:a("uncommitted.hint"),onClick:l,children:[(0,M.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,M.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:h,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,M.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,M.jsx)("span",{className:"gx-subject-text",children:`${a("uncommitted.label")} (${String(e.fileCount)})`})}),(0,M.jsx)("span",{className:"gx-time",children:x===0?null:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("span",{className:"gx-add",children:`+${String(f)}`})," ",(0,M.jsx)("span",{className:"gx-del",children:`-${String(s)}`})]})}),(0,M.jsx)("span",{className:"gx-author"}),(0,M.jsx)("span",{className:"gx-hash"})]})}var ea=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function ta({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:a,onReset:l}){let u=p=>rt.find(h=>h.id===p);return(0,M.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:ea.map(p=>{let h=p.id==="graph"||p.id==="subject"?void 0:u(p.id);return(0,M.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${p.id}`,children:[(0,M.jsx)("span",{className:"gx-colhead-label",children:n(p.key)}),h===void 0?null:(0,M.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(p.key)}`,"aria-valuemin":h.min,"aria-valuemax":h.max,"aria-valuenow":e[h.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${h.id}`,onPointerDown:f=>r(h.id,f),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:f=>a(h.id,f),onDoubleClick:()=>l(h.id)})]},p.id)})})}function Or(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:a,loadingMore:l,loadError:u,searching:p,search:h,t:f,onSelect:s,onLoadMore:x,onSearch:b,onSelectUncommitted:W,onCommitMenu:N,memory:C}=e,T=(0,B.useRef)(null),[y,L]=(0,B.useState)(0),[$,le]=(0,B.useState)(0),J=(0,B.useRef)(!1),[V]=(0,B.useState)(()=>e.columnStorage===void 0?Yi():e.columnStorage),[te,Q]=(0,B.useState)(()=>an(V)),[w,S]=(0,B.useState)(0),Z=Rn(Qn),z=(0,B.useRef)(null),[I,he]=(0,B.useState)(void 0),R=e.workingTree,D=R!==void 0&&R.fileCount>0,A=D?1:0,j=t.length+A,q=r===void 0?-1:r===be?D?0:-1:t.findIndex(m=>m.hash===r)+(D?1:0),Ce=I===void 0?void 0:I<A?be:t[I-A]?.hash,E=(0,B.useRef)(void 0),K=(0,B.useCallback)(m=>{if(C!==void 0){let v=m===void 0?void 0:m<A?be:t[m-A]?.hash;v===void 0?delete C.cursor:C.cursor=v}he(m)},[C,t,A]),me=(0,B.useRef)(C?.cursor),Te=(0,B.useRef)(C?.scrollTop);(0,B.useEffect)(()=>{if(me.current===void 0)return;if(I!==void 0){me.current=void 0;return}let m=Xi(me.current,t,D,A);m!==void 0&&(me.current=void 0,K(m))},[t,I,D,A]),(0,B.useEffect)(()=>{let m=T.current,v=Te.current;m===null||v===void 0||(Te.current=void 0,m.scrollTop=v,L(m.scrollTop))},[]),(0,B.useEffect)(()=>{let m=T.current;if(m===null)return;let v=()=>{le(m.clientHeight),S(Math.max(0,m.offsetWidth-m.clientWidth))};if(v(),typeof ResizeObserver>"u")return;let ue=new ResizeObserver(v);return ue.observe(m),()=>ue.disconnect()},[t.length]),(0,B.useEffect)(()=>{l||(J.current=!1)},[l]);let ve=(0,B.useCallback)(()=>{!a||l||J.current||(J.current=!0,x())},[a,l,x]),Me=m=>{let v=m.currentTarget;L(v.scrollTop),C!==void 0&&(C.scrollTop=v.scrollTop),v.scrollTop+v.clientHeight>=v.scrollHeight-160&&ve()};(0,B.useEffect)(()=>{let m=Ce;if(m===void 0)return;let v=m===be?D?0:-1:t.findIndex(ue=>ue.hash===m)+A;v!==I&&v>=0?K(v):v<0&&K(void 0)},[t,I,Ce,D,A]),(0,B.useEffect)(()=>{let m=E.current!==r;E.current=r,!(!m||I===void 0||r===void 0)&&q>=0&&q!==I&&K(q)},[r,t,I,q]),(0,B.useEffect)(()=>{if(I===void 0)return;let m=T.current;if(m===null)return;let v=Zn({scrollTop:m.scrollTop,viewport:m.clientHeight===0?480:m.clientHeight,rowHeight:Z,index:I,rowCount:j});v!==m.scrollTop&&(m.scrollTop=v,L(v),C!==void 0&&(C.scrollTop=v))},[I,j,Z,C]),(0,B.useEffect)(()=>{if(I===void 0)return;let m=I-A;m<0||!Vn(m,t.length,Ji)||ve()},[I,t.length,ve,A]);let fe=(0,B.useCallback)(m=>{if(N!==void 0&&Gr(m)){let ke=I??(q>=0?q:void 0);if(ke===void 0||ke<A)return;let Xe=t[ke-A];if(Xe===void 0)return;let Ve=Zt(Xe);if(Ve===void 0)return;m.preventDefault(),K(ke);let ct=T.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(ke)}"]`),lt=ct?.getBoundingClientRect();N(Ve,{x:lt?.left??0,y:lt?.bottom??0},ct??m.currentTarget);return}let v=bt({key:m.key,composing:m.nativeEvent.isComposing,alt:m.altKey,ctrl:m.ctrlKey,meta:m.metaKey,shift:m.shiftKey});if(v===null)return;m.preventDefault();let ue=I??(q>=0?q:void 0),ie=vt(ue,v,j,yt($===0?480:$,Z));if(ie===void 0)return;if(K(ie),ie===0&&D){W?.();return}let ge=t[ie-A];ge!==void 0&&s(ge.hash)},[t,I,D,$,N,s,W,j,Z,A,q]),$e=Ct(Array.from({length:j},(m,v)=>v),{scrollTop:y,height:$===0?480:$,rowHeight:Z}),Fe=Math.max(1,tr(n)),Ue=(0,B.useCallback)((m,v)=>{if(!(v.button!==0||z.current!==null)){v.preventDefault(),v.stopPropagation();try{v.currentTarget.setPointerCapture(v.pointerId)}catch{return}z.current={pointerId:v.pointerId,startX:v.clientX,baseWidth:te[m],restWidth:te[m],id:m},document.body.classList.add("gx-col-resizing")}},[te]),Ke=(0,B.useCallback)(m=>{let v=z.current;if(v===null||v.pointerId!==m.pointerId)return;let ue=on(v.id,v.baseWidth+m.clientX-v.startX);Q(ie=>({...ie,[v.id]:ue}))},[]),Je=(0,B.useCallback)(m=>{let v=z.current;if(v===null||v.pointerId!==m.pointerId)return;z.current=null,document.body.classList.remove("gx-col-resizing");try{m.currentTarget.releasePointerCapture(m.pointerId)}catch{}let ue=v.baseWidth+m.clientX-v.startX;if(Wr(ue,v.baseWidth)){Q(ie=>({...ie,[v.id]:v.restWidth}));return}Q(Mt(V,v.id,ue))},[V]),F=(0,B.useCallback)(m=>{Q(Mt(V,m,Ae[m]))},[V]),X=(0,B.useCallback)((m,v)=>{if(v.nativeEvent.isComposing)return;let ue=Fr(v.key,v.altKey||v.ctrlKey||v.metaKey||v.shiftKey);if(ue===null)return;if(v.preventDefault(),v.stopPropagation(),ue.kind==="reset"){F(m);return}let ie=rt.find(ke=>ke.id===m);if(ie===void 0)return;let ge=ue.kind==="nudge"?te[m]+ue.delta:ue.kind==="min"?ie.min:ie.max;Q(Mt(V,m,ge))},[F,V,te]),de=(0,B.useMemo)(()=>({"--gx-col-graph":`${String(sn(Fe))}px`,"--gx-col-time":`${String(te.time)}px`,"--gx-col-author":`${String(te.author)}px`,"--gx-col-hash":`${String(te.hash)}px`,"--gx-row-h":`${String(Z)}px`}),[Fe,Z,te]),we=h.trim()!=="",Qe=we?f("history.noMatch"):e.emptyTitle??f("history.empty"),We=we?void 0:e.emptyDescription;return(0,M.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:de,children:[(0,M.jsxs)("header",{className:"gx-pane-head",children:[(0,M.jsx)("span",{children:f("history.title")}),(0,M.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,M.jsx)("span",{className:"gx-spacer"}),(0,M.jsx)("input",{className:"gx-filter",type:"search",value:h,spellCheck:!1,placeholder:f("history.search"),"aria-label":f("history.search"),"data-testid":"gx-history-search",onChange:m=>b(m.currentTarget.value)})]}),t.length===0&&!(D&&!we)?(0,M.jsxs)("div",{className:"gx-empty",children:[(0,M.jsx)("strong",{children:Qe}),We===void 0?null:(0,M.jsx)("span",{children:We}),e.onRetry===void 0?null:(0,M.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??f("action.retry")})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(ta,{widths:te,gutter:w,t:f,onPointerDown:Ue,onPointerMove:Ke,onPointerEnd:Je,onKeyDown:X,onReset:F}),(0,M.jsx)("div",{className:"gx-scroll",ref:T,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:Me,onKeyDown:fe,children:(0,M.jsx)("div",{className:"gx-vlist",style:{height:j*Z},children:$e.rows.map(m=>{let v=m*Z;if(m===0&&D&&R!==void 0)return(0,M.jsx)(Zi,{summary:R,laneCount:Fe,rowHeight:Z,top:v,selected:r===be,cursor:I===0,t:f,onSelect:()=>{K(0),W?.()}},"uncommitted");let ue=m-A,ie=t[ue];return ie===void 0?null:(0,M.jsx)(Qi,{commit:ie,rowIndex:m,row:n[ue],laneCount:Fe,rowHeight:Z,top:v,selected:ie.hash===r,head:ie.hash===o,cursor:m===I,onSelect:ge=>{K(m),s(ge)},onOpenMenu:N===void 0?void 0:(ge,ke,Xe)=>{let Ve=Zt(ie);Ve!==void 0&&(K(m),N(Ve,{x:ge,y:ke},Xe))}},ie.hash)})})})]}),(0,M.jsxs)("footer",{className:"gx-loadbar",children:[(0,M.jsx)("span",{children:`${f("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,M.jsx)("span",{className:"gx-del",children:u}),p?(0,M.jsx)("span",{className:"gx-search-status",children:f("history.searching")}):null,(0,M.jsx)("span",{className:"gx-spacer"}),a?(0,M.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:l,onClick:ve,children:f(l?"history.loading":"history.loadMore")}):(0,M.jsx)("span",{children:t.length===0?"":f("history.noMore")})]})]})}var De=require("react");var Y=require("react/jsx-runtime"),na={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},ra={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Et={display:"flex",flexDirection:"column",gap:4,marginTop:10},_r={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},oa={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},zr={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function ia(e){return e.slice(0,7)}function aa(e,t){return t(`commit.action.error.${e}`)}function sa(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":"commit.action.checkout.title")}function ca(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function Br({value:e,checked:t,label:n,onPick:r}){return(0,Y.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,Y.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function $r({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:a}){let l=(0,De.useRef)(null),u=(0,De.useRef)(a);u.current=a;let[p,h]=(0,De.useState)({left:t.x,top:t.y}),f=e.phase==="submitting",s=(0,De.useRef)(i);s.current=i,(0,De.useEffect)(()=>{let y=l.current;if(y===null)return;let L=8,$=Math.min(Math.max(t.x,L),Math.max(L,window.innerWidth-y.offsetWidth-L)),le=Math.min(Math.max(t.y,L),Math.max(L,window.innerHeight-y.offsetHeight-L));h({left:$,top:le})},[t.x,t.y]),(0,De.useEffect)(()=>{let y=$=>{f||$.target instanceof Node&&l.current?.contains($.target)!==!0&&s.current()},L=$=>{$.key!=="Escape"||$.isComposing||f||($.preventDefault(),$.stopPropagation(),s.current())};return document.addEventListener("pointerdown",y),document.addEventListener("keydown",L,!0),()=>{document.removeEventListener("pointerdown",y),document.removeEventListener("keydown",L,!0)}},[f]),(0,De.useEffect)(()=>()=>{u.current()?.focus({preventScroll:!0})},[]);let x=sa(e.kind,n),b=e.error??(e.issue===void 0?void 0:aa(e.issue,n)),W=e.kind==="create-branch"&&e.checkout===!0,N=y=>{y.preventDefault(),f||o()},C=(0,Y.jsx)("div",{ref:l,className:"gx-commit-action",role:"dialog","aria-label":x,"data-testid":"gx-commit-action",style:{...na,...ra,...p},children:(0,Y.jsxs)("form",{onSubmit:N,noValidate:!0,children:[(0,Y.jsx)("strong",{style:{display:"block"},children:x}),(0,Y.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${e.target.hash} ${e.target.subject}`,children:`${ia(e.target.hash)} ${e.target.subject}`}),e.kind==="checkout"?(0,Y.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):(0,Y.jsxs)("label",{style:Et,children:[(0,Y.jsx)("span",{children:n("commit.action.name")}),(0,Y.jsx)("input",{"data-testid":"gx-commit-action-name",style:_r,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:f,onChange:y=>r({name:y.currentTarget.value}),onFocus:y=>y.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)("label",{style:{...Et,flexDirection:"row",alignItems:"center",gap:6},children:[(0,Y.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:f,onChange:y=>r({checkout:y.currentTarget.checked})}),(0,Y.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,Y.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(W?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,Y.jsxs)("fieldset",{style:{...Et,border:0,padding:0},children:[(0,Y.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,Y.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,Y.jsx)(Br,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:y=>r({tagKind:y})}),(0,Y.jsx)(Br,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:y=>r({tagKind:y})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,Y.jsxs)("label",{style:Et,children:[(0,Y.jsx)("span",{children:n("commit.action.message")}),(0,Y.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{..._r,minHeight:56,resize:"vertical"},value:e.message,disabled:f,onChange:y=>r({message:y.currentTarget.value})})]}):null,b===void 0?null:(0,Y.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:b}),(0,Y.jsxs)("div",{style:oa,children:[(0,Y.jsx)("button",{type:"button",style:zr,"data-testid":"gx-commit-action-cancel",disabled:f,onClick:i,children:n("commit.action.cancel")}),(0,Y.jsx)("button",{type:"submit",style:zr,"data-testid":"gx-commit-action-submit",disabled:f,autoFocus:e.kind==="checkout",children:ca(e,f,n)})]})]})}),T=_e().createPortal;return T===void 0||typeof document>"u"?C:T(C,document.body)}var Se=require("react");var ot=require("react/jsx-runtime");function la(e){return{id:e.id,label:e.label}}function Vr({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=_e(),a=(0,Se.useRef)(o);a.current=o,(0,Se.useEffect)(()=>()=>{a.current()?.focus({preventScroll:!0})},[]);let l=(0,Se.useCallback)(u=>{n(u),r()},[n,r]);if(i.Menu!==void 0){let u=i.Menu;return(0,ot.jsx)(u,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(la),onSelect:l,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>a.current(),listClassName:"gx-commit-menu-list"})}return(0,ot.jsx)(pa,{entries:e,anchor:t,onSelect:l,onClose:r})}var da={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},ua={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Kr={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"};function pa({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Se.useRef)(null),[i,a]=(0,Se.useState)(null),[l,u]=(0,Se.useState)({left:t.x,top:t.y});(0,Se.useEffect)(()=>{let s=o.current;if(s===null)return;let x=8,b=s.offsetWidth,W=s.offsetHeight,N=Math.min(Math.max(t.x,x),Math.max(x,window.innerWidth-b-x)),C=Math.min(Math.max(t.y,x),Math.max(x,window.innerHeight-W-x));u({left:N,top:C})},[t.x,t.y]),(0,Se.useEffect)(()=>{let s=b=>{b.target instanceof Node&&o.current?.contains(b.target)!==!0&&r()},x=b=>{b.key!=="Escape"||b.isComposing||(b.preventDefault(),b.stopPropagation(),r())};return document.addEventListener("pointerdown",s),document.addEventListener("keydown",x,!0),()=>{document.removeEventListener("pointerdown",s),document.removeEventListener("keydown",x,!0)}},[r]),(0,Se.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]')?.focus({preventScroll:!0})},[]);let p=s=>{let x=Array.from(o.current?.querySelectorAll('[role="menuitem"]')??[]);if(x.length===0)return;let b=x.findIndex(N=>N===document.activeElement),W;s.key==="ArrowDown"?W=b<0?0:(b+1)%x.length:s.key==="ArrowUp"?W=b<0?x.length-1:(b-1+x.length)%x.length:s.key==="Home"?W=0:s.key==="End"&&(W=x.length-1),W!==void 0&&(s.preventDefault(),s.stopPropagation(),x[W]?.focus({preventScroll:!0}))},h=(0,ot.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...da,...ua,...l},onKeyDown:p,onContextMenu:s=>s.preventDefault(),children:e.map(s=>(0,ot.jsx)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":s.id,style:i===s.id?{...Kr,background:"var(--gx-hover)"}:Kr,onMouseEnter:()=>a(s.id),onMouseLeave:()=>a(x=>x===s.id?null:x),onClick:()=>n(s.id),children:s.label},s.id))}),f=_e().createPortal;return f===void 0||typeof document>"u"?h:f(h,document.body)}function cn(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function jr(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var ln="git-explorer.detailHeight";function qr(e){return Math.min(88,Math.max(6,e))}function qe(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function it(e,t){let n=t>0?t:600;return qr(Math.round(e/n*1e3)/10)}function Ur(e,t){let n=t>0?t:600;return e/100*n}function Jr(e){if(e==null)return null;let t;try{t=e.getItem(ln)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Pt(e,t){let n=Math.round(qr(t)*10)/10;if(e!=null)try{e.setItem(ln,String(n))}catch{}return n}function Xr(e){if(e!=null)try{e.removeItem(ln)}catch{}}function Yr(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var U=require("react");function at(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function Qr(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function Zr(e,t){let n=Qr(e);if(n!==""){for(let r of t)if(Qr(r.path)===n)return r.workspaceId}}function eo(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Re=require("react/jsx-runtime"),to=320,fa="min(420px, 100vw - 32px)",no=5,Lt=8,ma=Object.freeze([]);function ha(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:no,margin:Lt}):ga(t,n)}function ga(e,t){let[n,r]=(0,U.useState)(void 0);return(0,U.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),a=typeof window>"u"?void 0:window,l=Math.min(to,(a?.innerWidth??to)-Lt*2),u=Math.max(Lt,Math.min(i.left,(a?.innerWidth??l)-l-Lt));r({position:"fixed",left:u,top:i.bottom+no,width:l,maxWidth:fa})},[e,t]),n}function xa(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}ya(t,n,o,i)}function ya(e,t,n,r){(0,U.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function ba(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function ro(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function a({root:l}){let[u,p]=(0,U.useState)(!1),[h,f]=(0,U.useState)(""),[s,x]=(0,U.useState)(-1),[b,W]=(0,U.useState)(null),N=(0,U.useRef)(null),C=(0,U.useRef)(null),T=(0,U.useRef)(null),y=(0,U.useRef)(null),L=(0,U.useRef)(null),$=(0,U.useRef)(!1),le=(0,U.useId)(),J=_e(),V=J.createPortal!==void 0,te=o===void 0?ma:o(),Q=i!==void 0&&(n===void 0||n()),[,w]=(0,U.useState)(0);(0,U.useEffect)(()=>{if(!(Q||r===void 0))return r(()=>w(E=>E+1))},[Q,r]);let S=(0,U.useMemo)(()=>eo(te,h),[te,h]),Z=Zr(l,te),z=(0,U.useCallback)(()=>{p(!1),f(""),W(null)},[]),I=(0,U.useCallback)(()=>{$.current=!0,z(),N.current?.focus({preventScroll:!0})},[z]),he=(0,U.useCallback)(()=>{$.current=!0,z()},[z]);(0,U.useLayoutEffect)(()=>{u&&y.current?.focus({preventScroll:!0})},[u]),(0,U.useLayoutEffect)(()=>{if(u||!$.current)return;$.current=!1;let E=document.activeElement;(E===null||E===document.body||E===N.current||C.current?.contains(E)===!0)&&N.current?.focus({preventScroll:!0})},[u]),(0,U.useEffect)(()=>{if(S.length===0){x(-1);return}let E=S.findIndex(K=>K.workspaceId===Z);x(E===-1?0:E)},[S,Z]),(0,U.useEffect)(()=>{L.current?.scrollIntoView?.({block:"nearest"})},[s,S]),(0,U.useEffect)(()=>{if(!u)return;let E=K=>{K.key!=="Escape"||K.isComposing||(K.preventDefault(),I())};return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[u,I]);let R=ha(J,u,N,T);xa(J,C,T,V,u,he);let D=()=>{if(u){z();return}p(!0)},A=E=>{if(E.workspaceId===Z){I();return}if(i!==void 0){try{i(E.workspaceId)}catch{W(t("workspace.failed"));return}I()}},j=()=>{let E=s<0?void 0:S[s];E!==void 0&&A(E)},q=E=>{if(!(E.metaKey||E.ctrlKey||E.altKey)&&!E.nativeEvent.isComposing){if(E.key==="ArrowDown"||E.key==="ArrowUp"){E.preventDefault();let K=E.key==="ArrowDown"?1:-1;x(me=>ba(S.length,me,K));return}E.key==="Enter"&&(E.preventDefault(),j())}},Ce=(0,Re.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:T,style:R??void 0,role:"listbox",id:le,"aria-label":t("workspace.title"),children:[(0,Re.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:y,type:"text",value:h,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":le,onChange:E=>f(E.target.value),onKeyDown:q}),b===null?null:(0,Re.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:b}),(0,Re.jsx)("div",{className:"gx-workspace-list",children:S.length===0?(0,Re.jsx)("div",{className:"gx-workspace-empty",role:"note",children:te.length===0?t("workspace.none"):t("workspace.empty")}):S.map((E,K)=>{let me=E.workspaceId===Z;return(0,Re.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${E.workspaceId}`,"data-current":me?"true":void 0,"data-active":K===s?"true":void 0,ref:K===s?L:void 0,role:"option","aria-selected":me,title:E.path,onClick:()=>A(E),children:[(0,Re.jsx)("span",{className:"gx-workspace-row-title",children:E.title}),(0,Re.jsx)("span",{className:"gx-workspace-row-path",children:E.path})]},E.workspaceId)})})]});return Q?(0,Re.jsxs)("div",{className:"gx-workspace-switch",ref:C,children:[(0,Re.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:N,title:l,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?le:void 0,onClick:D,children:at(l)}),u?J.createPortal===void 0?Ce:J.createPortal(Ce,document.body):null]}):(0,Re.jsx)("span",{className:"gx-repo",title:l,children:at(l)})}return a}var H=require("react/jsx-runtime"),Sa=250,st={canRun:!1,canCheckout:!1};async function Ra(e,t){if(e===void 0||typeof e.run!="function")return st;try{let n=await e.run.call(e,{sessionId:t,operation:"checkout",hash:Nn}),r=Ee(n);return r.ok?{canRun:!0,canCheckout:r.result.ok||r.result.error.code!=="not-implemented"}:st}catch{return st}}function Ta(e,t){return e===void 0?"idle":t?"loading":"no-service"}function ao(e,t){let n=Yn(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function Ma(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var Ea={display:"flex",alignItems:"center",gap:8};function Pa(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var La=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function Ia(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function It({title:e,description:t,actionLabel:n,onAction:r}){return(0,H.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,H.jsx)("strong",{children:e}),t===void 0?null:(0,H.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,H.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function so(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:a,workspaces:l}=e,u=l===void 0?void 0:ro({t:r,...l}),p=jr();function h(f){let s=f.sessionId??t.currentSessionId(),x=(0,g.useRef)(s);x.current=s;let b=(0,g.useMemo)(()=>p.forSession(s),[p,s]),N=(f.useInput??(()=>{}))(c=>c.phase),C=(0,g.useMemo)(()=>o(),[o]),[T]=(0,g.useState)(Dn),[y,L]=(0,g.useState)(()=>({kind:Ta(s,C!==void 0)})),[$,le]=(0,g.useState)(0),[J,V]=(0,g.useState)([]),[te,Q]=(0,g.useState)(!1),[w,S]=(0,g.useState)(!1),[Z,z]=(0,g.useState)(void 0),[I,he]=(0,g.useState)(()=>b.history.selected),[R,D]=(0,g.useState)(null),[A,j]=(0,g.useState)(null),[q,Ce]=(0,g.useState)(st),E=(0,g.useRef)(null),[K,me]=(0,g.useState)(()=>b.history.search??""),[Te,ve]=(0,g.useState)(!1),Me=(0,g.useRef)(""),fe=(0,g.useRef)(0),$e=(0,g.useRef)(void 0),Fe=(0,g.useRef)(b.history.selected),Ue=(0,g.useRef)(b.history.search!==void 0&&b.history.search!==""),Ke=(0,g.useRef)(void 0),[Je,F]=(0,g.useState)(!0),X=(0,g.useMemo)(()=>Pa(),[]),[de,we]=(0,g.useState)(()=>Ir(X)),Qe=(0,g.useRef)(null),We=(0,g.useRef)(null),[m,v]=(0,g.useState)(()=>Jr(X)),ue=(0,g.useRef)(null),ie=(0,g.useRef)(null),ge=(0,g.useCallback)(c=>{b.history.selected=c,he(c)},[b]),ke=(0,g.useCallback)(c=>{$e.current=c,ge(c),F(!1)},[ge]),Xe=(0,g.useCallback)(()=>{F(!1)},[]),Ve=(0,g.useCallback)((c,d,P)=>{ge(c.hash),j(null),D({target:c,anchor:d,trigger:P})},[ge]),ct=(0,g.useCallback)(()=>D(null),[]),lt=(0,g.useCallback)(()=>R!==null&&R.trigger.isConnected?R.trigger:E.current?.querySelector('[data-testid="git-history-scroll"]')??null,[R]),bo=(0,g.useCallback)(c=>{let d=R;if(D(null),d===null)return;let P=Tr(d.target,c);if(P!==void 0){Ia(P);return}let ae=Rr(c);ae!==void 0&&j({state:br(ae,d.target),anchor:d.anchor,trigger:d.trigger})},[R]),vo=(0,g.useCallback)(()=>A!==null&&A.trigger.isConnected?A.trigger:E.current?.querySelector('[data-testid="git-history-scroll"]')??null,[A]),wo=(0,g.useCallback)(c=>{j(d=>d===null?null:{...d,state:vr(d.state,c)})},[]),ko=(0,g.useCallback)(()=>j(null),[]),Co=(0,g.useCallback)(c=>{if(c.button!==0||We.current!==null||La())return;let d=Qe.current?.previousElementSibling;if(d instanceof HTMLElement){try{c.currentTarget.setPointerCapture(c.pointerId)}catch{return}We.current={pointerId:c.pointerId,startX:c.clientX,baseWidth:d.getBoundingClientRect().width,restWidth:de},document.body.classList.add("gx-pane-resizing")}},[de]),So=(0,g.useCallback)(c=>{let d=We.current;d===null||d.pointerId!==c.pointerId||we(tn(d.baseWidth+c.clientX-d.startX))},[]),Nt=(0,g.useCallback)(c=>{let d=We.current;if(d===null||d.pointerId!==c.pointerId)return;We.current=null,document.body.classList.remove("gx-pane-resizing");try{c.currentTarget.releasePointerCapture(c.pointerId)}catch{}let P=d.baseWidth+c.clientX-d.startX;if(nt(P,d.baseWidth)){we(d.restWidth);return}we(Tt(X,P))},[X]),At=(0,g.useCallback)(()=>{Hr(X),we(null)},[X]),Ro=(0,g.useCallback)(c=>{if(c.nativeEvent.isComposing)return;let d=Nr(c.key,c.altKey||c.ctrlKey||c.metaKey||c.shiftKey);if(d===null)return;if(c.preventDefault(),c.stopPropagation(),d.kind==="reset"){At();return}if(d.kind==="min"||d.kind==="max"){let G=d.kind==="min"?240:560;we(Tt(X,G));return}let P=Qe.current?.previousElementSibling,ae=P instanceof HTMLElement?P.getBoundingClientRect().width:de??240;we(Tt(X,ae+d.delta))},[X,At,de]),un=(0,g.useCallback)(()=>{let c=ue.current?.parentElement;return c instanceof HTMLElement?c.getBoundingClientRect().height:0},[]),dt=(0,g.useCallback)(()=>un()||600,[un]),pn=(0,g.useCallback)(()=>{let c=dt();return qe(Ur(m===null?38:m,c),c)},[dt,m]),To=(0,g.useCallback)(c=>{if(c.button!==0||ie.current!==null)return;let d=ue.current?.parentElement;if(!(d instanceof HTMLElement))return;let P=ue.current?.nextElementSibling;if(P instanceof HTMLElement){try{c.currentTarget.setPointerCapture(c.pointerId)}catch{return}ie.current={pointerId:c.pointerId,startY:c.clientY,baseHeight:P.getBoundingClientRect().height,columnHeight:d.getBoundingClientRect().height||600,restHeight:m},document.body.classList.add("gx-row-resizing")}},[m]),Mo=(0,g.useCallback)(c=>{let d=ie.current;if(d===null||d.pointerId!==c.pointerId)return;let P=qe(d.baseHeight-(c.clientY-d.startY),d.columnHeight);v(it(P,d.columnHeight))},[]),Dt=(0,g.useCallback)(c=>{let d=ie.current;if(d===null||d.pointerId!==c.pointerId)return;ie.current=null,document.body.classList.remove("gx-row-resizing");try{c.currentTarget.releasePointerCapture(c.pointerId)}catch{}let P=qe(d.baseHeight-(c.clientY-d.startY),d.columnHeight);if(nt(P,d.baseHeight)){v(d.restHeight);return}v(Pt(X,it(P,d.columnHeight)))},[X]),Ft=(0,g.useCallback)(()=>{Xr(X),v(null)},[X]),Eo=(0,g.useCallback)(c=>{if(c.nativeEvent.isComposing)return;let d=Yr(c.key,c.altKey||c.ctrlKey||c.metaKey||c.shiftKey);if(d===null)return;if(c.preventDefault(),c.stopPropagation(),d.kind==="reset"){Ft();return}let P=dt();if(d.kind==="min"||d.kind==="max"){let G=d.kind==="min"?qe(180,P):qe(P,P);v(Pt(X,it(G,P)));return}let ae=qe(pn()+d.delta,P);v(Pt(X,it(ae,P)))},[dt,pn,X,Ft]);(0,g.useEffect)(()=>()=>{We.current!==null&&document.body.classList.remove("gx-pane-resizing"),ie.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,g.useEffect)(()=>{if(s===void 0||f.openView===void 0)return;let c=t.views;if(c?.bind!==void 0)return c.bind(s,f.openView)},[s,f.openView,t]),(0,g.useEffect)(()=>{if(s===void 0){L({kind:"idle"});return}if(C===void 0){L({kind:"no-service"});return}let c=!0;return L({kind:"loading"}),z(void 0),fe.current+=1,Me.current="",Ue.current?Ue.current=!1:me(""),ve(!1),Promise.resolve().then(()=>C.snapshot({sessionId:s})).then(d=>{if(!c)return;let P=Ee(d);if(!P.ok){L({kind:"failed",message:P.message});return}let ae=P.result;if(!ae.ok){L({kind:"failed",message:ae.error.message===""?ae.error.code:ae.error.message});return}let G=ae.snapshot;L({kind:"ready",snapshot:G}),V(G.commits),Q(G.commits.length<G.counts.commits);let ne=$e.current;$e.current=void 0;let se=Fe.current;Fe.current=void 0,he(pe=>{if(ne!==void 0)return ne;let Ge=et(G.status).length>0;return se!==void 0?se===be?Ge?se:G.commits[0]?.hash:se:pe===be?Ge?pe:G.commits[0]?.hash:pe!==void 0&&G.commits.some(xe=>xe.hash===pe)?pe:G.commits[0]?.hash})}).catch(d=>{c&&L({kind:"failed",message:Ie(d)})}),()=>{c=!1}},[s,C,$]),(0,g.useEffect)(()=>{I!==void 0&&(b.history.selected=I)},[b,I]),(0,g.useEffect)(()=>{K===""?delete b.history.search:b.history.search=K},[b,K]),(0,g.useEffect)(()=>{let c=f.viewRequest;if(c==null||c.view!==Le)return;let d=`${c.view}:${c.focus}`;Ke.current!==d&&(Ke.current=d,ao(c.focus,{select:ke,complete:()=>f.completeViewRequest?.()}))},[f.viewRequest,f.completeViewRequest,ke]),(0,g.useEffect)(()=>{let c=t.viewFocus;if(c===void 0||s===void 0)return;let d=()=>{let P=c.take(Le);P!==void 0&&ao(P,{select:ke})};return d(),c.subscribe(d)},[t,s,ke]);let Po=(0,g.useMemo)(()=>er(J),[J]),ye=y.kind==="ready"?y.snapshot:void 0,ut=(0,g.useMemo)(()=>ye===void 0?[]:et(ye.status),[ye]),Wt=(0,g.useMemo)(()=>{let c=new Map;for(let d of ye?.stats??[])c.set(d.path,{additions:d.additions,deletions:d.deletions});return c},[ye]),pt=(0,g.useMemo)(()=>{let c=new Map;for(let d of ye?.branches??[]){let P=c.get(d.hash);P===void 0?c.set(d.hash,[{kind:d.kind,name:d.name,head:d.head}]):P.push({kind:d.kind,name:d.name,head:d.head})}return c},[ye]);(0,g.useEffect)(()=>{if(s===void 0||C===void 0||y.kind!=="ready")return;let c=K.trim();if(c===Me.current)return;let d=s,P=fe.current+1;if(fe.current=P,z(void 0),S(!1),c===""){Me.current="",ve(!1);let G=y.snapshot.commits;V(G),Q(G.length<y.snapshot.counts.commits),he(ne=>ne===be||ne!==void 0&&G.some(se=>se.hash===ne)?ne:G[0]?.hash);return}ve(!0);let ae=setTimeout(()=>{Me.current=c,Promise.resolve().then(()=>C.query(cn(s,c,0))).then(G=>{if(fe.current!==P||x.current!==d)return;let ne=Ee(G);if(!ne.ok){z(ne.message);return}let se=ne.result;if(!se.ok){z(se.error.message===""?se.error.code:se.error.message);return}let pe=se.page,Ge=pt;V(pe.commits.map(xe=>({...xe,refs:Ge.get(xe.hash)??[]}))),Q(pe.hasMore),he(xe=>xe===be||xe!==void 0&&pe.commits.some(Pe=>Pe.hash===xe)?xe:pe.commits[0]?.hash)}).catch(G=>{fe.current===P&&z(Ie(G))}).finally(()=>{fe.current===P&&ve(!1)})},Sa);return()=>{clearTimeout(ae)}},[K,s,C,y.kind,pt]);let Lo=(0,g.useCallback)(()=>{if(s===void 0||C===void 0||!te||w)return;let c=s,d=Me.current,P=fe.current;S(!0),z(void 0),Promise.resolve().then(()=>C.query(cn(s,d,J.length))).then(ae=>{if(x.current!==c||fe.current!==P)return;let G=Ee(ae);if(!G.ok){z(G.message);return}let ne=G.result;if(!ne.ok){z(ne.error.message===""?ne.error.code:ne.error.message);return}let se=ne.page;V(pe=>{let Ge=new Set(pe.map(Pe=>Pe.hash)),xe=se.commits.filter(Pe=>!Ge.has(Pe.hash)).map(Pe=>({...Pe,refs:pt.get(Pe.hash)??[]}));return xe.length===0?pe:[...pe,...xe]}),Q(se.hasMore)}).catch(ae=>z(Ie(ae))).finally(()=>S(!1))},[s,C,te,w,J.length,pt]),Io=(0,g.useMemo)(()=>{let c=t.views??{open:(d,P)=>t.openView?.(d,P)??!1};return kt({views:c,sessionId:s??""})},[t,s]),fn=(c,d=1)=>{s!==void 0&&Io(c,d)},Ho=(0,g.useMemo)(()=>{let c={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(d,P)=>t.openViewOrSwitch?.(d,P)??{opened:!1,focused:!1}}};return Un({seam:c,sessionId:s??""})},[t,s]),No=(c,d=1)=>{s!==void 0&&I!==void 0&&Ho(I,c,d)},mn=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return Jn({seam:d,sessionId:s??""})},[t,s]),hn=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return Xn({seam:d,sessionId:s??""})},[t,s]),Ao=c=>{let d=f.inputActions;if(s===void 0||d===void 0)return"failed";let P=i?.(s),ae=dr({captureSpan:()=>{let G=d.captureInsertion?.();return G===void 0?void 0:{start:G.start,end:G.end,draftRev:G.draftRev}},insertReference:(G,ne)=>P?.insertReference?.(G,ne)??!1,insertText:(G,ne)=>d.insertText?.(G,ne)??!1,canInsertReference:a?.()===!0},c);return ae!=="failed"?P?.focus?.():P?.notify?.("error",r("reference.failed")),ae},ze=(0,g.useCallback)(()=>le(c=>c+1),[]),Wa=()=>le(c=>c+1);(0,g.useEffect)(()=>{if(s===void 0||C===void 0){Ce(st);return}let c=!0;return Ra(C,s).then(d=>{c&&Ce(d)}),()=>{c=!1}},[s,C]);let Do=(0,g.useCallback)(()=>{let c=A;if(c===null||s===void 0)return;let d=wr(c.state,s);j({...c,state:d.state});let P=d.request;if(P===void 0)return;let ae=C;if(ae===void 0||typeof ae.run!="function"){j(se=>se===null?null:{...se,state:St(se.state,r("commit.action.error.noService"))});return}let G=ae.run,ne=se=>{if(se!==void 0){j(pe=>pe===null?null:{...pe,state:St(pe.state,se)});return}ge(P.hash),ze(),T?.bump(),T?.load(s)};Promise.resolve().then(()=>G.call(ae,P)).then(se=>{let pe=Ee(se);if(!pe.ok){ne(pe.message);return}let Ge=kr(pe.result);if(Ge!==void 0){ne(Ge);return}ne(void 0);let xe=Cr(pe.result);if(xe===void 0){j(null);return}let Pe=r("commit.action.stashConflict"),Go=xe===""?Pe:`${Pe} ${xe}`;j(Gt=>Gt===null?null:{...Gt,state:St(Gt.state,Go)})}).catch(se=>ne(Ie(se)))},[A,s,C,r,ze,T,ge]);(0,g.useEffect)(()=>Ma(T,ze),[T,ze]);let He=ye?.head,ft=ut.reduce((c,d)=>c+d.files.length,0),mt=(0,g.useMemo)(()=>ft===0?void 0:{groups:ut,stats:Wt,fileCount:ft},[ft,ut,Wt]),Fo=(0,g.useMemo)(()=>{if(I===void 0)return;let c=J.find(d=>d.hash===I);return c===void 0?void 0:c.refs.map(d=>d.name)},[J,I]),Wo=(0,g.useMemo)(()=>Sr(R?.target,r,{canRun:q.canRun,canCheckout:q.canCheckout}),[R,r,q]);return(0,H.jsxs)("section",{ref:E,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":y.kind,"data-session":s??"","data-testid":"git-explorer-view",children:[(0,H.jsxs)("header",{className:"gx-head",children:[(0,H.jsxs)("div",{className:"gx-head-main",children:[(0,H.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,H.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,H.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,H.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,H.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,H.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),ye===void 0?(0,H.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,H.jsx)("span",{className:"gx-repo",title:ye.root,children:at(ye.root)}):(0,H.jsx)(u,{root:ye.root}),He?.branch===null||He?.branch===void 0?null:(0,H.jsx)("span",{className:"gx-branch",children:He.branch}),He?.detached===!0?(0,H.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,He?.ahead!==void 0&&He.ahead>0?(0,H.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(He.ahead)}`}):null,He?.behind!==void 0&&He.behind>0?(0,H.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(He.behind)}`}):null]}),(0,H.jsxs)("div",{className:"gx-head-meta",style:Ea,children:[ye===void 0?null:(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("span",{children:[r("head.changes")," ",(0,H.jsx)("b",{children:ft})]}),(0,H.jsxs)("span",{children:[r("head.commits")," ",(0,H.jsx)("b",{children:ye.counts.commits})]}),(0,H.jsxs)("span",{children:[r("head.branches")," ",(0,H.jsx)("b",{children:ye.counts.branches})]})]}),(0,H.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:y.kind==="loading",onClick:ze,children:"\u21BB"})]})]}),s===void 0?(0,H.jsx)(It,{title:r("state.noSession.title"),description:r("state.noSession.description")}):y.kind==="no-service"?(0,H.jsx)(It,{title:r("state.noService.title"),description:r("state.noService.description")}):y.kind==="loading"?(0,H.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):y.kind==="failed"?(0,H.jsx)(It,{title:r("state.failed.title"),description:y.message,actionLabel:r("action.retry"),onAction:ze}):y.kind==="ready"&&!y.snapshot.isRepository?(0,H.jsx)(It,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:ze}):y.kind==="ready"?(0,H.jsxs)("div",{className:"gx-body",style:de===null?void 0:{"--gx-left-col":`${de}px`},children:[(0,H.jsx)(hr,{groups:ut,stats:Wt,t:r,onOpen:fn,claimFocus:Je,onFocusClaimed:Xe,memory:b.changes}),(0,H.jsx)("div",{ref:Qe,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":de??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:Co,onPointerMove:So,onPointerUp:Nt,onPointerCancel:Nt,onLostPointerCapture:Nt,onKeyDown:Ro,onDoubleClick:At}),(0,H.jsxs)("div",{className:"gx-col",style:m===null?void 0:{"--gx-detail-h":`${String(m)}%`},children:[(0,H.jsx)(Or,{commits:J,graph:Po,selectedHash:I,headHash:y.snapshot.head?.hash??null,total:y.snapshot.counts.commits,hasMore:te,loadingMore:w,loadError:Z,searching:Te,search:K,t:r,onSelect:ge,onLoadMore:Lo,onSearch:me,workingTree:mt,onSelectUncommitted:()=>ge(be),onCommitMenu:Ve,memory:b.history,...y.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:ze,retryLabel:r("action.retry")}:{}}),(0,H.jsx)("div",{ref:ue,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":m??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:To,onPointerMove:Mo,onPointerUp:Dt,onPointerCancel:Dt,onLostPointerCapture:Dt,onKeyDown:Eo,onDoubleClick:Ft}),I===be&&mt!==void 0?(0,H.jsx)(yr,{groups:mt.groups,stats:mt.stats,t:r,onOpen:fn}):(0,H.jsx)(xr,{sessionId:s,hash:I,remote:C,t:r,onSelect:ge,onOpenFile:No,...mn===void 0?{}:{onCompareToHead:mn},...hn===void 0?{}:{onReviewCommit:hn},refs:Fo,...f.inputActions===void 0?{}:{inputActions:f.inputActions},...N===void 0?{}:{phase:N},sourceAvailable:a?.()===!0,onReference:Ao})]})]}):null,R===null?null:(0,H.jsx)(Vr,{entries:Wo,anchor:R.anchor,onSelect:bo,onClose:ct,returnFocus:lt}),A===null?null:(0,H.jsx)($r,{state:A.state,anchor:A.anchor,t:r,onEdit:wo,onSubmit:Do,onClose:ko,returnFocus:vo})]})}return h}var lo=["slots","locale","workbench","remote"];function co(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function uo(e){return()=>{try{let n=e.remote?.gitExplorer;if(co(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(co(n))return n}catch{}let t=po(e);return t===void 0?void 0:Hn(t)}}function po(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${Mn}/${r}`,o,i)}function fo(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,a=o.focus,l=o.notify;return{...typeof i=="function"?{insertReference:(u,p)=>i.call(o,u,p)}:{},...typeof a=="function"?{focus:()=>a.call(o)}:{},...typeof l=="function"?{notify:(u,p)=>l.call(o,u,p)}:{}}}}function mo(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>Aa(e),watch:ho(e),list:t,startSession:n}}function ho(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function Aa(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Ht;function go(e){let t=e.locale.bind(Ze);Ht?.();let n=e.locale.register(Ze,{zh:gn,en:xn});Ht=n;let r=ar(typeof document>"u"?void 0:document),o=Sn(e),i=uo(e),a=fo(e),l=fr(e,()=>pr(e.workbench)),u=$n({store:An(i),t});e.slots.inject($t,()=>e.slots.register({name:$t,id:Tn,order:30,locale:Ze},u));let p=e.workbench;if(p!=null){let h=mo(e),f=so({workbench:p,version:p.version,t,remote:i,reference:a,referenceSourceAvailable:()=>l.available,workspaces:h});e.slots.inject(Bt,()=>e.slots.register({name:Bt,id:Le,order:110,label:()=>t("tab.label"),locale:Ze},f))}return()=>{r(),o(),l.dispose(),n(),Ht===n&&(Ht=void 0)}}var xo={groupChanges:et,formatCommitDetail:wt,createJump:kt,computeWindow:Ct},yo={name:"dsh-git-explorer",inject:lo,apply:go,__test:xo},Da=yo;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
