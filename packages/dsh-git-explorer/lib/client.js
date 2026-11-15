window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var zt=Object.defineProperty;var Vo=Object.getOwnPropertyDescriptor;var qo=Object.getOwnPropertyNames;var jo=Object.prototype.hasOwnProperty;var Uo=(e,t)=>{for(var n in t)zt(e,n,{get:t[n],enumerable:!0})},Jo=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of qo(t))!jo.call(e,o)&&o!==n&&zt(e,o,{get:()=>t[o],enumerable:!(r=Vo(t,o))||r.enumerable});return e};var Xo=e=>Jo(zt({},"__esModule",{value:!0}),e);var $a={};Uo($a,{__test:()=>Co,apply:()=>ko,boot:()=>Bn,clientPlugin:()=>So,createReferenceResolver:()=>bo,createRemoteResolver:()=>xo,createRpcCall:()=>yo,createWorkspaceSwitch:()=>vo,createWorkspaceWatch:()=>wo,default:()=>Ba,inject:()=>go});module.exports=Xo($a);var kn={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},Cn={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.disabled.hash":"Incomplete commit hash","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.noService":"This host does not support write actions","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var Mn=require("react"),En=14,Yo="--dsh-content-font-size",Sn=En;function Qo(e,t){return Math.max(e,Math.round(e*t/En))}function Zo(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function Pn(){return typeof document>"u"||document.body===null?Sn:Zo(document.body.style.getPropertyValue(Yo),Sn)}var Bt=Pn(),$t=new Set;function Rn(){return Bt}function ei(e){return $t.add(e),()=>{$t.delete(e)}}function ti(e){if(e!==Bt){Bt=e;for(let t of[...$t])t()}}function Tn(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function ni(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function ri(e){try{let t=e.get?.("theme");if(Tn(t))return t}catch{}try{let t=e.theme;if(Tn(t))return t}catch{}}function Ln(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let a=ri(i);if(a===void 0)return;let c=()=>{try{let f=ni(a.getTheme());ti(f??Pn())}catch{}};c();let u=i.on?.("theme/change",c);if(typeof u!="function")return;let d=u;return n=d,d});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function In(e){let t=(0,Mn.useSyncExternalStore)(ei,Rn,Rn);return Qo(e,t)}var Kt="conversation.view",Ie="git-explorer";var Vt="conversation.session.header.actions",Nn="git-branch";var tt="git-explorer",Hn="gitExplorer";var _=require("react");var An=Object.freeze([]);function Dn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:An}));let r=[];return e.forEach((o,i)=>{let a=oi(o.name,n);a!==void 0&&r.push({match:{branch:o,ranges:ii(a)},order:i,run:ai(a)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function qt(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&jt(n.branch))return t}return-1}function Fn(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return qt(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&jt(o.branch))return r}return t}function Wn(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!jt(n.branch)))return n.branch}function jt(e){return e.worktreePath===void 0}function oi(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),a=-1;for(let c=r;c<e.length;c+=1)if(e.charAt(c).toLowerCase()===i){a=c;break}if(a===-1)return;n.push(a),r=a+1}return n}function ii(e){let t=e[0];if(t===void 0)return An;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let a=e[i];if(a!==void 0){if(a===o){o=a+1;continue}n.push([r,o]),r=a,o=a+1}}return n.push([r,o]),n}function ai(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Gn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var gt="0".repeat(40);function Le(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ne(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var xt="service-unavailable",si=Object.freeze({status:"idle",revision:0,sessionId:null}),Ut;function ci(e){let t=si,n=-1,r=0,o=new Set,i=d=>{t=d;for(let f of[...o])f()},a=d=>t.sessionId===d&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(d){return o.add(d),()=>{o.delete(d)}},getSnapshot:()=>t,load:async d=>{if(a(d))return;let f=e(),p=++r,s=t.revision,x=t.sessionId===d;i({status:"loading",...x&&t.list!==void 0?{list:t.list}:{},revision:s,sessionId:d});let y=()=>p!==r||t.revision!==s;if(typeof f?.branches!="function"){if(y())return;i({status:"error",error:xt,revision:s,sessionId:d});return}try{let G=await f.branches({sessionId:d});if(y())return;let N=Le(G);if(!N.ok){i({status:"error",error:N.message,revision:s,sessionId:d});return}if(N.result.ok===!1){i({status:"error",error:N.result.error.message,revision:s,sessionId:d});return}n=s,i({status:"ready",list:N.result.list,revision:s,sessionId:d})}catch(G){if(y())return;i({status:"error",error:Ne(G),revision:s,sessionId:d})}},switchTo:async(d,f)=>{let p=()=>t.sessionId!==d,s=e();if(typeof s?.switchBranch!="function")return p()||i({...t,error:xt}),{switched:!1};try{let x=await s.switchBranch({sessionId:d,name:f}),y=Le(x),G=y.ok?y.result.ok===!1?y.result.error.message:void 0:y.message;if(G!==void 0)return p()||i({...t,error:G}),{switched:!1};if(p())return{switched:!0};let N=y.ok&&y.result.ok===!0?y.result:void 0,C=N===void 0?f:N.branch,E=t.list;return i({status:E===void 0?t.status:"ready",...E===void 0?{}:{list:{...E,detached:!1,headHash:null,branches:E.branches.map(S=>({...S,current:S.name===C}))}},revision:t.revision+1,sessionId:d}),N===void 0||N.stash===void 0?{switched:!0}:{switched:!0,stash:N.stash}}catch(x){return p()||i({...t,error:Ne(x)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function li(e){return Ut=ci(e),Ut}var On=li;function _n(){return Ut}var _e=require("react"),di=Object.freeze({}),yt=null,Jt;function Bn(e){yt=e}function ze(){if(Jt!=null)return Jt;if(yt===null)return di;let e=zn(yt,"@deepseek-ai/dsh-client-ui-primitives"),t=zn(yt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,a=t?.createPortal,c=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof a=="function"?{createPortal:a}:{},...typeof c=="function"?{Menu:c}:{}}}function zn(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var $n={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},Kn=e=>(0,_e.createElement)("svg",{...$n,className:e.className},(0,_e.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,_e.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,_e.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,_e.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,_e.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),Vn=e=>(0,_e.createElement)("svg",{...$n,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,_e.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var B=require("react/jsx-runtime"),qn=320,ui="min(420px, 100vw - 32px)",jn=5,bt=8;function mi(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:jn,margin:bt})??void 0:pi(t,n)}function pi(e,t){let[n,r]=(0,_.useState)(void 0);return(0,_.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let a=i.getBoundingClientRect(),c=Math.min(qn,Math.max(160,window.innerWidth-bt*2)),u=Math.min(Math.max(a.right-c,bt),window.innerWidth-c-bt);r({left:u,top:a.bottom+jn,width:c})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function hi(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}fi(t,n,o,i)}function fi(e,t,n,r){(0,_.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function gi(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[a,c]=o;a>r&&n.push((0,B.jsx)("span",{children:e.slice(r,a)},`plain-${i}`)),n.push((0,B.jsx)("span",{className:"gx-branch-match",children:e.slice(a,c)},`hit-${i}`)),r=c}),r<e.length&&n.push((0,B.jsx)("span",{children:e.slice(r)},"tail")),n}function xi(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function yi(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function Un({store:e,t}){function n({sessionId:r}){let o=(0,_.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,a]=(0,_.useState)(!1),[c,u]=(0,_.useState)(""),[d,f]=(0,_.useState)(-1),[p,s]=(0,_.useState)(null),[x,y]=(0,_.useState)(null),G=(0,_.useRef)(r);G.current=r;let N=(0,_.useRef)(null),C=(0,_.useRef)(null),E=(0,_.useRef)(null),S=(0,_.useRef)(null),v=(0,_.useRef)(null),z=(0,_.useRef)(!1),q=(0,_.useId)(),j=(0,_.useId)(),J=ze(),ne=J.createPortal!==void 0,Z=J.IconBranch??Kn,w=J.IconChevron??Vn,R=o.list,ee=R===void 0?void 0:xi(R.root),$=(0,_.useMemo)(()=>Dn(R?.branches??[],c),[R,c]),I=(0,_.useCallback)(()=>{a(!1),u(""),y(null)},[]),ge=(0,_.useCallback)(()=>{z.current=!0,I(),C.current?.focus({preventScroll:!0})},[I]),T=(0,_.useCallback)(()=>{z.current=!0,I()},[I]);(0,_.useEffect)(()=>{I(),s(null),r!==void 0&&e.load(r)},[e,r,I]),(0,_.useLayoutEffect)(()=>{i&&S.current?.focus({preventScroll:!0})},[i]),(0,_.useLayoutEffect)(()=>{if(i||!z.current)return;z.current=!1;let W=document.activeElement;(W===null||W===document.body||W===C.current||N.current?.contains(W)===!0)&&C.current?.focus({preventScroll:!0})},[i]),(0,_.useEffect)(()=>{f(qt($))},[$]),(0,_.useEffect)(()=>{v.current?.scrollIntoView?.({block:"nearest"})},[d,$]),(0,_.useEffect)(()=>{if(!i)return;let W=Q=>{Q.key!=="Escape"||Q.isComposing||(Q.preventDefault(),ge())};return document.addEventListener("keydown",W),()=>document.removeEventListener("keydown",W)},[i,ge]);let F=mi(J,i,C,E);hi(J,N,E,ne,i,T);let D=()=>{if(i){I();return}a(!0),r!==void 0&&e.load(r)},X=()=>{r!==void 0&&e.load(r)},K=async W=>{if(p!==null||W.worktreePath!==void 0)return;if(W.current){ge();return}if(r===void 0)return;s(W.name);let Q=await e.switchTo(r,W.name);if(G.current===r&&(s(null),!!Q.switched)){if(e.load(r),Q.stash?.conflict===!0){y(Q.stash);return}ge()}},Re=()=>{let W=Wn($,d);W!==void 0&&K(W)},L=W=>{if(!(W.metaKey||W.ctrlKey||W.altKey)&&!W.nativeEvent.isComposing){if(W.key==="ArrowDown"||W.key==="ArrowUp"){W.preventDefault();let Q=W.key==="ArrowDown"?1:-1;f(de=>Fn($,de,Q));return}W.key==="Enter"&&(W.preventDefault(),Re())}};if(r===void 0)return null;let U=R?.branches.find(W=>W.current)?.name,he=R===void 0?t("branch.loading"):R.detached?R.headHash??t("head.detached"):U??t("branch.unborn");if(!i&&R?.isRepository!==!0)return null;let Ee=`${t("head.detached")} ${R?.headHash??""}`.trim(),we=R?.detached===!0?Ee:he,Pe=R?.isRepository===!0?R.worktree:void 0,me=Pe===void 0?void 0:yi(Pe,t),Ve=t("branch.worktreeSep"),We=me===void 0?we:me.description,Xe=me===void 0||Pe?.dirty!==!0?`${t("branch.title")}: ${we}`:`${t("branch.title")}: ${we}${Ve}${me.description}`,qe=o.error===xt?t("state.noService.title"):o.error,Ye=(0,B.jsxs)("div",{ref:E,id:j,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:qn,maxWidth:ui,...F},children:[x?.conflict===!0?(0,B.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,B.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),x.message===void 0||x.message===""?null:(0,B.jsx)("span",{className:"gx-branch-warning-detail",children:x.message})]}):null,R===void 0||ee===void 0?null:(0,B.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:R.root,children:[(0,B.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,B.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,B.jsx)("span",{className:"gx-branch-scope-parent",children:ee.parent}),(0,B.jsx)("span",{className:"gx-branch-scope-name",children:ee.name})]})]}),(0,B.jsx)("input",{ref:S,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:c,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":R===void 0?void 0:q,"aria-activedescendant":d>=0&&R!==void 0?`${q}-option-${d}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:W=>u(W.target.value),onKeyDown:L}),qe!==void 0?(0,B.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,B.jsx)("span",{className:"gx-branch-error-text",children:qe}),(0,B.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:X,children:t("action.retry")})]}):null,o.status==="loading"&&R===void 0?(0,B.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,R!==void 0?(0,B.jsxs)("div",{className:"gx-branch-list",id:q,role:"listbox","aria-label":t("branch.title"),children:[R.branches.length===0?(0,B.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,R.branches.length>0&&$.length===0?(0,B.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,$.map((W,Q)=>{let de=W.branch,ke=Q===d;return(0,B.jsxs)("button",{ref:ke?v:void 0,type:"button",role:"option",id:`${q}-option-${Q}`,"aria-selected":ke,"data-active":ke?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${de.name}`,"data-current":de.current?"true":void 0,"aria-current":de.current?"true":void 0,title:de.worktreePath===void 0?de.name:`${de.name} ${t("branch.worktree")}: ${de.worktreePath}`,disabled:p!==null||de.worktreePath!==void 0,onClick:()=>{K(de)},children:[(0,B.jsx)("span",{className:"gx-branch-row-name",children:gi(de.name,W.ranges)}),de.worktreePath===void 0?null:(0,B.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),de.current?(0,B.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},de.name)})]}):null]});return(0,B.jsxs)("div",{className:"gx-branch-action",ref:N,children:[(0,B.jsxs)("button",{ref:C,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":Xe,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?j:void 0,title:We,onClick:D,children:[(0,B.jsx)(Z,{className:"gx-branch-icon"}),(0,B.jsx)("span",{className:"gx-branch-name",title:we,children:he}),me===void 0||Pe?.dirty!==!0?null:(0,B.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:me.dot?t("branch.worktreeDirty"):void 0,children:[me.additions>0?(0,B.jsxs)("span",{className:"gx-branch-add",children:["+",me.additions]}):null,me.deletions>0?(0,B.jsxs)("span",{className:"gx-branch-del",children:["\u2212",me.deletions]}):null,me.dot?(0,B.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,B.jsx)(w,{className:"gx-branch-chevron"})]}),i?J.createPortal===void 0?Ye:J.createPortal(Ye,document.body):null]})}return n}function Jn(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function vt(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function wt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function kt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function Xn(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var bi={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function Ue(e){return bi[e]}var Yn={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function vi(e,t){return(Yn[e]??0)>=(Yn[t]??0)?e:t}function Qn(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function Xt(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function wi(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:vi(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let a=i[0];if(a==="1"){let c=i.slice(2),u=c.slice(0,2),d=Xt(c,7);d!==""&&r({path:d,status:Qn(u),staged:u[0]!==".",isDirectory:!1})}else if(a==="2"){let c=i.slice(2),u=c.slice(0,2),d=Xt(c,8),f=t[o+1]??"";d!==""&&f!==""&&(o+=1,r({path:d,status:Qn(u),staged:u[0]!==".",isDirectory:!1,origPath:f}))}else if(a==="u"){let c=i.slice(2),u=Xt(c,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(a==="?"){let c=i.slice(2);if(c==="")continue;let u=c.endsWith("/");r({path:u?c.slice(0,-1):c,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function ki(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function Yt(e){let t=new Map;for(let n of e){let r=ki(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function nt(e){return Yt(wi(e))}function Qt(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let a=Math.floor(i/7);if(a<5)return`${a}w`;let c=Math.floor(i/30);return c<12?`${c}mo`:`${Math.floor(i/365)}y`}function Ct(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:Qt(e.time,t)}}function St({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function Zn({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=typeof n=="string"?n.trim().toLowerCase():"";if(i===""||typeof r!="string")return;let a=r.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(a==="")return;let c=Number.isFinite(o)&&o>0?Math.floor(o):1,u=`git:${i}:${String(c)}:${a}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("fs-explorer",u);let d=e.openViewOrSwitch("fs-explorer",u);if(d.focused){e.viewFocus?.take?.("fs-explorer");return}if(d.opened)return;e.viewFocus?.take?.("fs-explorer")}e.views?.open(t,"fs-explorer",u)!==!0&&e.openView?.("fs-explorer",u)!==!0&&e.viewFocus?.request?.("fs-explorer",u)}}function er({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(r==="")return;let o=`compare:${r}:HEAD`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("pr-explorer",o);let i=e.openViewOrSwitch("pr-explorer",o);if(i.focused){e.viewFocus?.take?.("pr-explorer");return}if(i.opened)return;e.viewFocus?.take?.("pr-explorer")}e.views?.open(t,"pr-explorer",o)!==!0&&e.openView?.("pr-explorer",o)!==!0&&e.viewFocus?.request?.("pr-explorer",o)}}function tr({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("review-map",o);let i=e.openViewOrSwitch("review-map",o);if(i.focused){e.viewFocus?.take?.("review-map");return}if(i.opened)return;e.viewFocus?.take?.("review-map")}e.views?.open(t,"review-map",o)!==!0&&e.openView?.("review-map",o)!==!0&&e.viewFocus?.request?.("review-map",o)}}var Ci=/^commit:([0-9a-f]{4,64})$/iu;function nr(e){if(e===void 0)return;let t=Ci.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var rr=24;function Rt(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),a=Math.max(0,e.length-i-o*2),c=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(c,0),a),d=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,d),startIndex:u,endIndex:d}}function or(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return Jn({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function ir(e){let t=[],n=[],r=[],o=0,i=[],a=()=>r.length===0?o++:(r.sort((f,p)=>f-p),r.shift()??o++),c=d=>{d!==null&&!r.includes(d)&&r.push(d)},u=()=>{let d=t.indexOf(null);return d>=0?d:(t.push(null),n.push(null),t.length-1)};for(let d of e){let f=[...t],p=[...n],s=f.indexOf(d.hash),x=s>=0;x||(s=u());let y=x?n[s]??null:null;y===null&&(y=a(),n[s]=y);for(let E=0;E<f.length;E+=1)E!==s&&f[E]===d.hash&&(c(n[E]??null),t[E]=null,n[E]=null);let G=d.parents[0];G===void 0?(c(n[s]??null),t[s]=null,n[s]=null):(t[s]=G,n[s]=y);let N=[];for(let E=1;E<d.parents.length;E+=1){let S=d.parents[E];if(S===void 0)continue;let v=t.indexOf(S);v<0&&(v=u(),t[v]=S),n[v]===null&&(n[v]=a()),N.push(v)}let C=[];for(let E=0;E<f.length;E+=1){let S=f[E];if(S===null)continue;let v=p[E]??y;S===d.hash?C.push({kind:"into",from:E,to:s,color:v}):C.push({kind:"pass",from:E,to:E,color:v})}G!==void 0&&C.push({kind:"out",from:s,to:s,color:n[s]??y});for(let E of N)C.push({kind:"out",from:s,to:E,color:n[E]??y});for(i.push({lane:s,color:y,merge:d.parents.length>=2,segments:C});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function ar(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function Ae(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function sr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function cr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function lr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),a=e.right+r;a>i&&(a=e.left-t.width-r,a<o&&(a=Math.min(i,Math.max(o,e.left))));let c=Math.max(o,n.height-t.height-o),u=e.bottom+r,d=e.top-t.height-r,f;return u<=c?f=Math.max(o,u):d>=o?f=d:f=Math.min(c,Math.max(o,e.top)),{left:a,top:f}}var dr="dsh-git-explorer-styles",Si=`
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
`;function ur(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${dr}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=dr,n.textContent=Si,e.head.appendChild(n),()=>{n.remove()}}var mr="lionad.git",Ri="@",Zt=60;function Ti(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=Zt)return t;let n=t.slice(0,Zt),r=n.lastIndexOf(" ");return`${(r>Zt*.75?n.slice(0,r):n).trimEnd()}\u2026`}function Mi(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function pr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function Ei(e,t,n){return{hash:e.hash,subject:Ti(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:Mi(e.time),short:t}}function hr(e,t,n=[]){let r=Ei(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:pr(r),ref:JSON.stringify(r)}}function Pi(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:pr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function Li(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function fr(e,t){let n={source:mr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function gr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function xr(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,a=i?.request,c=i?.take,u=t.openViewOrSwitch,d=t.currentSessionId;return{openView:typeof r=="function"?(f,p,s)=>r.call(n,f,p,s)===!0:typeof o=="function"?(f,p,s)=>o.call(t,p,s):void 0,requestFocus:typeof a=="function"?(f,p)=>{a.call(i,f,p)}:void 0,takeFocus:typeof c=="function"?f=>{c.call(i,f)}:void 0,openViewOrSwitch:typeof u=="function"?(f,p)=>u.call(t,f,p):void 0,currentSessionId:typeof d=="function"?()=>d.call(t):void 0}}function Ii(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function Ni(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function Hi(e,t,n){let r=Ni(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Ie,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Ie,i),e.openViewOrSwitch?.(Ie)?.opened===!0?!0:(e.takeFocus?.(Ie),!1)):e.openViewOrSwitch?.(Ie,i)?.focused===!0}function Ai(e=()=>({})){return{trigger:Ri,name:mr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Li,async serialize(t){return Pi(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=Ii(t)??o.currentSessionId?.();return Hi(o,i,r)}catch{return!1}}}}function Di(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function yr(e,t){let n=Ai(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],a=>{a.effect(()=>(r=a.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let a=e.get?.("inputTriggers");if(Di(a))return r=a.registerSource(n),i}catch{}return i}var g=require("react");var le=require("react");function br(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(a=>a.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var te=require("react/jsx-runtime");function Ke(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function Fi(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function Wi(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Gi(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Oi({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,te.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,te.jsxs)(te.Fragment,{children:[(0,te.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,te.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function vr({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:a}){let c=(0,le.useRef)(null),u=(0,le.useRef)(null),[d,f]=(0,le.useState)(()=>a?.query??""),p=(0,le.useMemo)(()=>br(e,d),[e,d]),s=(0,le.useMemo)(()=>Fi(p),[p]),x=(0,le.useMemo)(()=>s.map(Ke),[s]),y=e.reduce((w,R)=>w+R.files.length,0),G=(0,le.useMemo)(()=>p.reduce((w,R)=>w+R.files.length,0),[p]),N=d.trim()!=="",[C,E]=(0,le.useState)(()=>a?.cursor),S=(0,le.useMemo)(()=>C===void 0?-1:x.indexOf(C),[C,x]),v=(0,le.useCallback)(w=>{a!==void 0&&(w===void 0?delete a.cursor:a.cursor=w),E(w)},[a]),z=(0,le.useRef)(0);(0,le.useEffect)(()=>{S>=0&&(z.current=S)},[S]);let q=(0,le.useRef)(s);q.current=s;let j=(0,le.useRef)(!1);(0,le.useEffect)(()=>{if(!o||j.current)return;if(j.current=!0,i(),S>=0){Gi(u.current,S);return}Wi(c.current);let w=q.current.find(R=>R.kind==="file");w!==void 0&&v(Ke(w))},[o,S,i]);let J=(0,le.useRef)(a?.scrollTop);(0,le.useEffect)(()=>{let w=u.current,R=J.current;w===null||R===void 0||(J.current=void 0,w.scrollTop=R)},[]),(0,le.useEffect)(()=>{if(C===void 0||S>=0||s.length===0)return;let w=s[Math.min(z.current,s.length-1)];w!==void 0&&v(Ke(w))},[S,C,s]);let ne=(0,le.useCallback)(w=>{let R=x[w];R!==void 0&&(v(R),u.current?.focus({preventScroll:!0}))},[x]);(0,le.useEffect)(()=>{if(S<0)return;u.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[S,C]);let Z=(0,le.useCallback)(w=>{let R=wt({key:w.key,composing:w.nativeEvent.isComposing,alt:w.altKey,ctrl:w.ctrlKey,meta:w.metaKey,shift:w.shiftKey});if(R===null)return;if(w.preventDefault(),R==="activate"){let T=S<0?void 0:s[S];T?.kind==="file"&&!T.file.isDirectory&&r(T.file.path,1);return}let ee=u.current?.clientHeight??480,I=u.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,ge=kt(S<0?void 0:S,R,s.length,vt(ee,I));ge!==void 0&&ne(ge)},[S,ne,r,s]);return(0,te.jsxs)("section",{ref:c,className:"gx-pane","data-testid":"git-changes",children:[(0,te.jsxs)("header",{className:"gx-pane-head",children:[(0,te.jsx)("span",{children:n("changes.title")}),(0,te.jsx)("span",{className:"gx-count",children:N?`${String(G)} / ${String(y)}`:y}),(0,te.jsx)("span",{className:"gx-spacer"}),(0,te.jsx)("input",{className:"gx-filter",type:"search",value:d,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:w=>{let R=w.currentTarget.value;a!==void 0&&(R===""?delete a.query:a.query=R),f(R)}})]}),(0,te.jsx)("div",{className:"gx-scroll",ref:u,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:Z,onScroll:w=>{a!==void 0&&(a.scrollTop=w.currentTarget.scrollTop)},children:y===0?(0,te.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,te.jsx)("strong",{children:n("changes.empty")})}):s.length===0?(0,te.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,te.jsx)("strong",{children:n("changes.noMatch")})}):s.map(w=>w.kind==="group"?(0,te.jsxs)("div",{className:"gx-group-head","data-cursor":Ke(w)===C?"true":"false",children:[(0,te.jsx)("span",{className:"gx-group-dir",children:w.dir===""?n("changes.root"):w.dir}),(0,te.jsx)("span",{className:"gx-count",children:w.count})]},Ke(w)):(0,te.jsxs)("button",{type:"button",className:"gx-file","data-status":w.file.status,"data-directory":w.file.isDirectory?"true":"false","data-renamed":w.file.origPath===void 0?"false":"true","data-cursor":Ke(w)===C?"true":"false","data-testid":"git-change-file",title:w.file.isDirectory?`${n(`status.${w.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${w.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{v(Ke(w)),u.current?.focus({preventScroll:!0}),w.file.isDirectory||r(w.file.path,1)},children:[(0,te.jsx)("span",{className:"gx-badge","data-status":w.file.status,children:Ue(w.file.status)}),(0,te.jsxs)("span",{className:"gx-file-name",children:[Ae(w.file.path),w.file.origPath===void 0?null:(0,te.jsx)("span",{className:"gx-file-orig",children:Ae(w.file.origPath)})]}),(0,te.jsx)("span",{className:"gx-file-stats",children:(0,te.jsx)(Oi,{stat:t.get(w.file.path)})})]},Ke(w)))})]})}var ie=require("react"),wr=require("react-dom");var k=require("react/jsx-runtime"),_i=200,zi=40,Bi=24,$i=7;function Ki({additions:e,deletions:t}){return e===null&&t===null?(0,k.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,k.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Vi(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function qi({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,k.jsxs)(k.Fragment,{children:[r.text===""?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,k.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function ji({preview:e,hash:t,t:n}){let r=(0,ie.useRef)(null),o=(0,ie.useRef)(null),[i,a]=(0,ie.useState)(null),[c,u]=(0,ie.useState)(!1);return(0,ie.useLayoutEffect)(()=>{let d=r.current;if(d===null)return;let f=d.getBoundingClientRect();a(lr(e.anchor,{width:f.width,height:f.height},{width:window.innerWidth,height:window.innerHeight}));let p=o.current;u(p!==null&&p.scrollHeight>p.clientHeight+1)},[e]),typeof document>"u"?null:(0,wr.createPortal)((0,k.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":c?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,k.jsxs)("div",{className:"gx-preview-head",children:[(0,k.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:Ue(e.file.status)}),(0,k.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:Ae(e.file.path)}),(0,k.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,$i)} \xB7 ${n("preview.revision")}`})]}),(0,k.jsx)("div",{className:"gx-preview-body",children:(0,k.jsx)(qi,{preview:e,t:n,textRef:o})})]}),document.body)}function kr({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:a,onReviewCommit:c,refs:u,inputActions:d,phase:f,sourceAvailable:p,onReference:s}){let[x,y]=(0,ie.useState)({kind:"idle"}),[G,N]=(0,ie.useState)(0),C=(0,ie.useRef)(new Map),E=(0,ie.useRef)(!1),[S,v]=(0,ie.useState)({kind:"idle"}),z=(0,ie.useRef)(cr(Bi)),q=(0,ie.useRef)(void 0),j=(0,ie.useRef)(void 0),J=(0,ie.useRef)(void 0),ne=(0,ie.useRef)(null),Z=(0,ie.useCallback)(()=>{q.current=void 0,j.current!==void 0&&(window.clearTimeout(j.current),j.current=void 0),J.current?.abort(),J.current=void 0,v(T=>T.kind==="idle"?T:{kind:"idle"})},[]),w=(0,ie.useCallback)((T,F)=>{if(Z(),t===void 0)return;let D=F.getBoundingClientRect(),X={left:D.left,top:D.top,right:D.right,bottom:D.bottom},K=sr(t,T.path);q.current=K,j.current=window.setTimeout(()=>{if(j.current=void 0,q.current!==K)return;let Re=z.current.get(K);if(Re!==void 0){v({kind:"ready",file:T,anchor:X,page:Re});return}if(e===void 0||n===void 0||typeof n.show!="function"){v({kind:"unavailable",file:T,anchor:X,message:r("preview.noService")});return}let L=new AbortController;J.current=L,v({kind:"loading",file:T,anchor:X}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:T.path,offset:1,limit:zi},L.signal)).then(U=>{if(L.signal.aborted||q.current!==K)return;let he=Le(U);if(!he.ok){v({kind:"unavailable",file:T,anchor:X,message:he.message});return}let Ee=he.result;if(!Ee.ok){v({kind:"unavailable",file:T,anchor:X,message:Vi(Ee.error.code,Ee.error.message,r)});return}z.current.set(K,Ee.page),v({kind:"ready",file:T,anchor:X,page:Ee.page})}).catch(U=>{L.signal.aborted||q.current!==K||v({kind:"unavailable",file:T,anchor:X,message:Ne(U)})}).finally(()=>{J.current===L&&(J.current=void 0)})},_i)},[Z,t,n,e,r]);(0,ie.useEffect)(()=>{if(t===void 0){y({kind:"idle"});return}let T=C.current.get(t);if(T!==void 0){y({kind:"ready",detail:T});return}if(n===void 0||e===void 0){y({kind:"failed",message:r("state.noService.description")});return}let F=!0;return y({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(D=>{if(!F)return;let X=Le(D);if(!X.ok){y({kind:"failed",message:X.message});return}let K=X.result;K.ok?(C.current.set(t,K.detail),y({kind:"ready",detail:K.detail})):y({kind:"failed",message:K.error.message===""?K.error.code:K.error.message})}).catch(D=>{F&&y({kind:"failed",message:Ne(D)})}),()=>{F=!1}},[t,n,e,G,r]),(0,ie.useEffect)(()=>{if(S.kind==="idle")return;let T=F=>{F.key==="Escape"&&Z()};return document.addEventListener("keydown",T),()=>document.removeEventListener("keydown",T)},[S.kind,Z]),(0,ie.useEffect)(()=>{let T=ne.current;if(T===null)return;let F=()=>Z();return T.addEventListener("scroll",F,{passive:!0}),()=>T.removeEventListener("scroll",F)},[Z]),(0,ie.useEffect)(()=>{Z()},[t,G,e,n,Z]),(0,ie.useEffect)(()=>()=>{q.current=void 0,j.current!==void 0&&window.clearTimeout(j.current),J.current?.abort()},[]);let R=Ct(x.kind==="ready"?x.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),ee=gr({sessionId:e,hasComposer:d!==void 0&&typeof d.captureInsertion=="function",phase:f,sourceAvailable:p===!0}),$=ee.enabled&&x.kind==="ready"&&s!==void 0,I=ee.enabled?x.kind==="ready"?void 0:r("detail.empty"):r(ee.reasonKey),ge=()=>{if(!(!$||E.current||x.kind!=="ready"||s===void 0)){E.current=!0;try{s(hr(x.detail,R.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{E.current=!1}}};return(0,k.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,k.jsxs)("header",{className:"gx-detail-head",children:[(0,k.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,k.jsx)("span",{className:"gx-hash",children:R.shortHash}),(0,k.jsx)("span",{className:"gx-spacer",style:{flex:1}}),a===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>a(t),children:r("compare.action")}),c===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>c(t),children:r("review.action")}),(0,k.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!$,"aria-disabled":!$,title:I??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:ge,children:r("reference.action")})]}),(0,k.jsx)("div",{className:"gx-detail-body",ref:ne,children:x.kind==="idle"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):x.kind==="loading"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):x.kind==="failed"?(0,k.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,k.jsx)("strong",{children:r("detail.failed")}),(0,k.jsx)("span",{children:x.message}),(0,k.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>N(T=>T+1),children:r("action.retry")})]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("div",{className:"gx-detail-subject",children:x.detail.subject}),(0,k.jsxs)("div",{className:"gx-detail-meta",children:[(0,k.jsx)("span",{className:"gx-author",children:x.detail.author}),(0,k.jsx)("span",{children:R.relative}),(0,k.jsx)("span",{title:new Date(x.detail.time*1e3).toLocaleString(),children:new Date(x.detail.time*1e3).toLocaleDateString()})]}),(0,k.jsxs)("div",{className:"gx-parents",children:[(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),x.detail.parents.length===0?(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):x.detail.parents.map(T=>(0,k.jsx)("button",{type:"button",className:"gx-parent",title:T,onClick:()=>o(T),children:T.slice(0,7)},T))]}),x.detail.body===""?null:(0,k.jsx)("pre",{className:"gx-body-text",children:x.detail.body}),(0,k.jsxs)("div",{className:"gx-detail-files",children:[(0,k.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(x.detail.files.length)}`}),x.detail.files.length===0?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):Yt(x.detail.files).map(T=>(0,k.jsxs)("div",{className:"gx-detail-group",children:[(0,k.jsx)("div",{className:"gx-detail-dir",children:T.dir===""?r("changes.root"):T.dir}),T.files.map(F=>(0,k.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:F.path,onClick:()=>i?.(F.path),onMouseEnter:D=>w(F,D.currentTarget),onMouseLeave:Z,children:[(0,k.jsx)("span",{className:"gx-badge","data-status":F.status,children:Ue(F.status)}),(0,k.jsxs)("span",{className:"gx-file-name",children:[Ae(F.path),F.origPath===void 0?null:(0,k.jsx)("span",{className:"gx-file-orig",children:Ae(F.origPath)})]}),(0,k.jsx)("span",{className:"gx-file-stats",children:(0,k.jsx)(Ki,{additions:F.additions,deletions:F.deletions})})]},F.path))]},T.dir===""?".":T.dir))]})]})}),S.kind==="idle"?null:(0,k.jsx)(ji,{preview:S,hash:t??"",t:r})]})}var ae=require("react/jsx-runtime");function Ui(e,t){let n=0,r=0,o=0;for(let i of e)for(let a of i.files){let c=t.get(a.path);c!==void 0&&(n+=c.additions??0,r+=c.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function Cr({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((a,c)=>a+c.files.length,0),i=Ui(e,t);return(0,ae.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,ae.jsxs)("header",{className:"gx-detail-head",children:[(0,ae.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,ae.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,ae.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,ae.jsxs)("span",{className:"gx-detail-stats",children:[(0,ae.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,ae.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,ae.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(a=>(0,ae.jsxs)("div",{className:"gx-detail-group",children:[(0,ae.jsxs)("div",{className:"gx-group-head",children:[(0,ae.jsx)("span",{className:"gx-group-dir",children:a.dir===""?n("changes.root"):a.dir}),(0,ae.jsx)("span",{className:"gx-count",children:a.files.length})]}),a.files.map(c=>(0,ae.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},children:[(0,ae.jsx)("span",{className:"gx-badge","data-status":c.status,children:Ue(c.status)}),(0,ae.jsxs)("span",{className:"gx-file-name",children:[Ae(c.path),c.origPath===void 0?null:(0,ae.jsx)("span",{className:"gx-file-orig",children:Ae(c.origPath)})]}),(0,ae.jsx)("span",{className:"gx-file-stats",children:(0,ae.jsx)(Ji,{stat:t.get(c.path)})})]},c.path))]},a.dir))})]})}function Ji({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ae.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ae.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var V=require("react");var Xi=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function Tt(e){return Xi.test(e)}function Yi(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function Rr(e,t){let n=t.parents!==void 0&&t.parents.length>1;return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...(e==="cherry-pick"||e==="revert")&&n?{mainline:1}:{},...e==="merge"?{noFastForward:!0}:{}}}function Tr(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function Qi(e,t,n){if(!Tt(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return Zi(e,t,n);if(e.kind==="cherry-pick")return Sr(e,"cherry-pick",t);if(e.kind==="revert")return Sr(e,"revert",t);let r=Yi(e.name);return r!==null?{ok:!1,issue:r}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function Zi(e,t,n){let r=n!==void 0&&Tt(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward!==!1,...r}}}function Sr(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0||!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function Mr(e,t,n){if(e.phase!=="editing")return{state:e};let r=Qi(e,t,n);return r.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:r.request}:{state:{...e,issue:r.issue,error:void 0}}}function en(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function Er(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function Pr(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function Lr(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var ve="uncommitted",Mt={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},Se={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase"};function tn(e){if(!(e===void 0||e.hash===ve))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function Ir(e,t,n={}){if(e===void 0)return[];let r=[{id:Mt.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Mt.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=!Tt(e.hash),i=o?t("commit.menu.disabled.hash"):void 0,a=(c,u,d="create")=>({id:c,label:u,group:d,...o?{disabled:!0,reason:i}:{}});return n.canCheckout===!0&&r.push(a(Se.checkout,t("commit.menu.checkout"))),r.push(a(Se.addTag,t("commit.menu.addTag"))),r.push(a(Se.createBranch,t("commit.menu.createBranch"))),n.canReplay===!0&&(r.push(a(Se.cherryPick,t("commit.menu.cherryPick"),"replay")),r.push(a(Se.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(r.push(a(Se.merge,t("commit.menu.merge"),"integrate")),r.push(a(Se.rebase,t("commit.menu.rebase"),"integrate"))),r}function Nr(e){if(e===Se.checkout)return"checkout";if(e===Se.addTag)return"add-tag";if(e===Se.createBranch)return"create-branch";if(e===Se.cherryPick)return"cherry-pick";if(e===Se.revert)return"revert";if(e===Se.merge)return"merge";if(e===Se.rebase)return"rebase"}function Hr(e,t){if(t===Mt.copyHash)return e.hash;if(t===Mt.copySubject)return e.subject}function Ar(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var rt=require("react/jsx-runtime");function Dr(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function Fr({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,a=n/2,c=e.segments.map((u,d)=>{let f=i(u.from),p=i(u.to),s=u.kind==="pass"?`M ${String(f)} 0 L ${String(p)} ${String(n)}`:u.kind==="into"?`M ${String(f)} 0 C ${String(f)} ${String(n*.55)}, ${String(p)} ${String(n*.45)}, ${String(p)} ${String(a)}`:`M ${String(f)} ${String(a)} C ${String(f)} ${String(n*.55)}, ${String(p)} ${String(n*.45)}, ${String(p)} ${String(n)}`;return(0,rt.jsx)("path",{d:s,fill:"none",stroke:Dr(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(d)}`)});return(0,rt.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[c,(0,rt.jsx)("circle",{cx:i(e.lane),cy:a,r:e.merge?4:3.2,fill:Dr(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var nn="git-explorer.leftColumnWidth";function rn(e){return Math.min(560,Math.max(240,e))}function Gr(e){if(e==null)return null;let t;try{t=e.getItem(nn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function Et(e,t){let n=Math.round(rn(t));if(e!=null)try{e.setItem(nn,String(n))}catch{}return n}function Or(e){if(e!=null)try{e.removeItem(nn)}catch{}}function ot(e,t){return Math.round(e)===Math.round(t)}var Wr=16;function _r(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Wr};case"ArrowRight":return{kind:"nudge",delta:Wr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var it=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],an="git-explorer.historyColumns",zr=16,De={time:84,author:96,hash:68};function Br(e){return it.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function sn(e,t){let n=Br(e);return Math.min(n.max,Math.max(n.min,t))}function on(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=Br(t);return n<r.min||n>r.max?null:n}function ea(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function cn(e){if(e==null)return De;let t;try{t=e.getItem(an)}catch{return De}if(t===null)return De;let n=ea(t);return n===null?De:{time:on(n,"time")??De.time,author:on(n,"author")??De.author,hash:on(n,"hash")??De.hash}}function ta(e,t){if(e==null)return;let n={};for(let r of it){let o=t[r.id];o!==De[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(an):e.setItem(an,JSON.stringify(n))}catch{}}function Pt(e,t,n){let r=Math.round(sn(t,n)),o={...cn(e),[t]:r};return ta(e,o),o}function $r(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-zr};case"ArrowRight":return{kind:"nudge",delta:zr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function Kr(e,t){return ot(e,t)}var P=require("react/jsx-runtime");var na=12;function ra(e,t,n,r){if(e===void 0)return;if(e===ve)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function ln(e){return Math.min(116,Math.max(36,e*12))}function oa(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Vr(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function ia({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:a,head:c,cursor:u,onSelect:d,onOpenMenu:f}){return(0,P.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":a?"true":"false","data-head":c?"true":"false","data-cursor":u?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>d(e.hash),onContextMenu:p=>{f!==void 0&&(p.preventDefault(),p.stopPropagation(),f(p.clientX,p.clientY,p.currentTarget))},onKeyDown:p=>{if(f===void 0||!Vr(p))return;p.preventDefault(),p.stopPropagation();let s=p.currentTarget.getBoundingClientRect();f(s.left,s.bottom,p.currentTarget)},children:[n===void 0?(0,P.jsx)("span",{className:"gx-graph",style:{width:ln(r)}}):(0,P.jsx)(Fr,{row:n,laneCount:r,height:o}),(0,P.jsxs)("span",{className:"gx-subject",children:[(0,P.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(p=>(0,P.jsxs)("span",{className:"gx-ref","data-kind":p.kind,children:[(0,P.jsx)("span",{className:"gx-ref-name",children:Ar(p.name)}),(0,P.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:p.name})]},`${p.kind}:${p.name}`))}),(0,P.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,P.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:Qt(e.time)}),(0,P.jsx)("span",{className:"gx-author",children:e.author}),(0,P.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function aa({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:a,onSelect:c}){let u=ln(t),f=u/Math.max(1,t)/2,p=0,s=0,x=0;for(let y of e.groups)for(let G of y.files){let N=e.stats.get(G.path);N!==void 0&&(p+=N.additions??0,s+=N.deletions??0,x+=1)}return(0,P.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:a("uncommitted.hint"),onClick:c,children:[(0,P.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,P.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:f,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,P.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,P.jsx)("span",{className:"gx-subject-text",children:`${a("uncommitted.label")} (${String(e.fileCount)})`})}),(0,P.jsx)("span",{className:"gx-time",children:x===0?null:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("span",{className:"gx-add",children:`+${String(p)}`})," ",(0,P.jsx)("span",{className:"gx-del",children:`-${String(s)}`})]})}),(0,P.jsx)("span",{className:"gx-author"}),(0,P.jsx)("span",{className:"gx-hash"})]})}var sa=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function ca({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:a,onReset:c}){let u=d=>it.find(f=>f.id===d);return(0,P.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:sa.map(d=>{let f=d.id==="graph"||d.id==="subject"?void 0:u(d.id);return(0,P.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${d.id}`,children:[(0,P.jsx)("span",{className:"gx-colhead-label",children:n(d.key)}),f===void 0?null:(0,P.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(d.key)}`,"aria-valuemin":f.min,"aria-valuemax":f.max,"aria-valuenow":e[f.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${f.id}`,onPointerDown:p=>r(f.id,p),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:p=>a(f.id,p),onDoubleClick:()=>c(f.id)})]},d.id)})})}function qr(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:a,loadingMore:c,loadError:u,searching:d,search:f,t:p,onSelect:s,onLoadMore:x,onSearch:y,onSelectUncommitted:G,onCommitMenu:N,memory:C}=e,E=(0,V.useRef)(null),[S,v]=(0,V.useState)(0),[z,q]=(0,V.useState)(0),j=(0,V.useRef)(!1),[J]=(0,V.useState)(()=>e.columnStorage===void 0?oa():e.columnStorage),[ne,Z]=(0,V.useState)(()=>cn(J)),[w,R]=(0,V.useState)(0),ee=In(rr),$=(0,V.useRef)(null),[I,ge]=(0,V.useState)(void 0),T=e.workingTree,F=T!==void 0&&T.fileCount>0,D=F?1:0,X=t.length+D,K=r===void 0?-1:r===ve?F?0:-1:t.findIndex(h=>h.hash===r)+(F?1:0),Re=I===void 0?void 0:I<D?ve:t[I-D]?.hash,L=(0,V.useRef)(void 0),U=(0,V.useCallback)(h=>{if(C!==void 0){let b=h===void 0?void 0:h<D?ve:t[h-D]?.hash;b===void 0?delete C.cursor:C.cursor=b}ge(h)},[C,t,D]),he=(0,V.useRef)(C?.cursor),Ee=(0,V.useRef)(C?.scrollTop);(0,V.useEffect)(()=>{if(he.current===void 0)return;if(I!==void 0){he.current=void 0;return}let h=ra(he.current,t,F,D);h!==void 0&&(he.current=void 0,U(h))},[t,I,F,D]),(0,V.useEffect)(()=>{let h=E.current,b=Ee.current;h===null||b===void 0||(Ee.current=void 0,h.scrollTop=b,v(h.scrollTop))},[]),(0,V.useEffect)(()=>{let h=E.current;if(h===null)return;let b=()=>{q(h.clientHeight),R(Math.max(0,h.offsetWidth-h.clientWidth))};if(b(),typeof ResizeObserver>"u")return;let ue=new ResizeObserver(b);return ue.observe(h),()=>ue.disconnect()},[t.length]),(0,V.useEffect)(()=>{c||(j.current=!1)},[c]);let we=(0,V.useCallback)(()=>{!a||c||j.current||(j.current=!0,x())},[a,c,x]),Pe=h=>{let b=h.currentTarget;v(b.scrollTop),C!==void 0&&(C.scrollTop=b.scrollTop),b.scrollTop+b.clientHeight>=b.scrollHeight-160&&we()};(0,V.useEffect)(()=>{let h=Re;if(h===void 0)return;let b=h===ve?F?0:-1:t.findIndex(ue=>ue.hash===h)+D;b!==I&&b>=0?U(b):b<0&&U(void 0)},[t,I,Re,F,D]),(0,V.useEffect)(()=>{let h=L.current!==r;L.current=r,!(!h||I===void 0||r===void 0)&&K>=0&&K!==I&&U(K)},[r,t,I,K]),(0,V.useEffect)(()=>{if(I===void 0)return;let h=E.current;if(h===null)return;let b=or({scrollTop:h.scrollTop,viewport:h.clientHeight===0?480:h.clientHeight,rowHeight:ee,index:I,rowCount:X});b!==h.scrollTop&&(h.scrollTop=b,v(b),C!==void 0&&(C.scrollTop=b))},[I,X,ee,C]),(0,V.useEffect)(()=>{if(I===void 0)return;let h=I-D;h<0||!Xn(h,t.length,na)||we()},[I,t.length,we,D]);let me=(0,V.useCallback)(h=>{if(N!==void 0&&Vr(h)){let Ce=I??(K>=0?K:void 0);if(Ce===void 0||Ce<D)return;let Qe=t[Ce-D];if(Qe===void 0)return;let je=tn(Qe);if(je===void 0)return;h.preventDefault(),U(Ce);let lt=E.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(Ce)}"]`),dt=lt?.getBoundingClientRect();N(je,{x:dt?.left??0,y:dt?.bottom??0},lt??h.currentTarget);return}let b=wt({key:h.key,composing:h.nativeEvent.isComposing,alt:h.altKey,ctrl:h.ctrlKey,meta:h.metaKey,shift:h.shiftKey});if(b===null)return;h.preventDefault();let ue=I??(K>=0?K:void 0),se=kt(ue,b,X,vt(z===0?480:z,ee));if(se===void 0)return;if(U(se),se===0&&F){G?.();return}let xe=t[se-D];xe!==void 0&&s(xe.hash)},[t,I,F,z,N,s,G,X,ee,D,K]),Ve=Rt(Array.from({length:X},(h,b)=>b),{scrollTop:S,height:z===0?480:z,rowHeight:ee}),We=Math.max(1,ar(n)),Xe=(0,V.useCallback)((h,b)=>{if(!(b.button!==0||$.current!==null)){b.preventDefault(),b.stopPropagation();try{b.currentTarget.setPointerCapture(b.pointerId)}catch{return}$.current={pointerId:b.pointerId,startX:b.clientX,baseWidth:ne[h],restWidth:ne[h],id:h},document.body.classList.add("gx-col-resizing")}},[ne]),qe=(0,V.useCallback)(h=>{let b=$.current;if(b===null||b.pointerId!==h.pointerId)return;let ue=sn(b.id,b.baseWidth+h.clientX-b.startX);Z(se=>({...se,[b.id]:ue}))},[]),Ye=(0,V.useCallback)(h=>{let b=$.current;if(b===null||b.pointerId!==h.pointerId)return;$.current=null,document.body.classList.remove("gx-col-resizing");try{h.currentTarget.releasePointerCapture(h.pointerId)}catch{}let ue=b.baseWidth+h.clientX-b.startX;if(Kr(ue,b.baseWidth)){Z(se=>({...se,[b.id]:b.restWidth}));return}Z(Pt(J,b.id,ue))},[J]),W=(0,V.useCallback)(h=>{Z(Pt(J,h,De[h]))},[J]),Q=(0,V.useCallback)((h,b)=>{if(b.nativeEvent.isComposing)return;let ue=$r(b.key,b.altKey||b.ctrlKey||b.metaKey||b.shiftKey);if(ue===null)return;if(b.preventDefault(),b.stopPropagation(),ue.kind==="reset"){W(h);return}let se=it.find(Ce=>Ce.id===h);if(se===void 0)return;let xe=ue.kind==="nudge"?ne[h]+ue.delta:ue.kind==="min"?se.min:se.max;Z(Pt(J,h,xe))},[W,J,ne]),de=(0,V.useMemo)(()=>({"--gx-col-graph":`${String(ln(We))}px`,"--gx-col-time":`${String(ne.time)}px`,"--gx-col-author":`${String(ne.author)}px`,"--gx-col-hash":`${String(ne.hash)}px`,"--gx-row-h":`${String(ee)}px`}),[We,ee,ne]),ke=f.trim()!=="",et=ke?p("history.noMatch"):e.emptyTitle??p("history.empty"),Ge=ke?void 0:e.emptyDescription;return(0,P.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:de,children:[(0,P.jsxs)("header",{className:"gx-pane-head",children:[(0,P.jsx)("span",{children:p("history.title")}),(0,P.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,P.jsx)("span",{className:"gx-spacer"}),(0,P.jsx)("input",{className:"gx-filter",type:"search",value:f,spellCheck:!1,placeholder:p("history.search"),"aria-label":p("history.search"),"data-testid":"gx-history-search",onChange:h=>y(h.currentTarget.value)})]}),t.length===0&&!(F&&!ke)?(0,P.jsxs)("div",{className:"gx-empty",children:[(0,P.jsx)("strong",{children:et}),Ge===void 0?null:(0,P.jsx)("span",{children:Ge}),e.onRetry===void 0?null:(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??p("action.retry")})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(ca,{widths:ne,gutter:w,t:p,onPointerDown:Xe,onPointerMove:qe,onPointerEnd:Ye,onKeyDown:Q,onReset:W}),(0,P.jsx)("div",{className:"gx-scroll",ref:E,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:Pe,onKeyDown:me,children:(0,P.jsx)("div",{className:"gx-vlist",style:{height:X*ee},children:Ve.rows.map(h=>{let b=h*ee;if(h===0&&F&&T!==void 0)return(0,P.jsx)(aa,{summary:T,laneCount:We,rowHeight:ee,top:b,selected:r===ve,cursor:I===0,t:p,onSelect:()=>{U(0),G?.()}},"uncommitted");let ue=h-D,se=t[ue];return se===void 0?null:(0,P.jsx)(ia,{commit:se,rowIndex:h,row:n[ue],laneCount:We,rowHeight:ee,top:b,selected:se.hash===r,head:se.hash===o,cursor:h===I,onSelect:xe=>{U(h),s(xe)},onOpenMenu:N===void 0?void 0:(xe,Ce,Qe)=>{let je=tn(se);je!==void 0&&(U(h),N(je,{x:xe,y:Ce},Qe))}},se.hash)})})})]}),(0,P.jsxs)("footer",{className:"gx-loadbar",children:[(0,P.jsx)("span",{children:`${p("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,P.jsx)("span",{className:"gx-del",children:u}),d?(0,P.jsx)("span",{className:"gx-search-status",children:p("history.searching")}):null,(0,P.jsx)("span",{className:"gx-spacer"}),a?(0,P.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:c,onClick:we,children:p(c?"history.loading":"history.loadMore")}):(0,P.jsx)("span",{children:t.length===0?"":p("history.noMore")})]})]})}var Fe=require("react");var A=require("react/jsx-runtime"),la={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},da={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Ze={display:"flex",flexDirection:"column",gap:4,marginTop:10},dn={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},ua={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},jr={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function ma(e){return e.slice(0,7)}function pa(e,t){return t(`commit.action.error.${e}`)}function ha(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":"commit.action.checkout.title")}function fa(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function Ur({value:e,checked:t,label:n,onPick:r}){return(0,A.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,A.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function Jr({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:a}){let c=(0,Fe.useRef)(null),u=(0,Fe.useRef)(a);u.current=a;let[d,f]=(0,Fe.useState)({left:t.x,top:t.y}),p=e.phase==="submitting",s=(0,Fe.useRef)(i);s.current=i,(0,Fe.useEffect)(()=>{let v=c.current;if(v===null)return;let z=8,q=Math.min(Math.max(t.x,z),Math.max(z,window.innerWidth-v.offsetWidth-z)),j=Math.min(Math.max(t.y,z),Math.max(z,window.innerHeight-v.offsetHeight-z));f({left:q,top:j})},[t.x,t.y]),(0,Fe.useEffect)(()=>{let v=q=>{p||q.target instanceof Node&&c.current?.contains(q.target)!==!0&&s.current()},z=q=>{q.key!=="Escape"||q.isComposing||p||(q.preventDefault(),q.stopPropagation(),s.current())};return document.addEventListener("pointerdown",v),document.addEventListener("keydown",z,!0),()=>{document.removeEventListener("pointerdown",v),document.removeEventListener("keydown",z,!0)}},[p]),(0,Fe.useEffect)(()=>()=>{u.current()?.focus({preventScroll:!0})},[]);let x=ha(e.kind,n),y=e.error??(e.issue===void 0?void 0:pa(e.issue,n)),G=e.kind==="create-branch"&&e.checkout===!0,N=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,C=v=>{v.preventDefault(),p||o()},E=(0,A.jsx)("div",{ref:c,className:"gx-commit-action",role:"dialog","aria-label":x,"data-testid":"gx-commit-action",style:{...la,...da,...d},children:(0,A.jsxs)("form",{onSubmit:C,noValidate:!0,children:[(0,A.jsx)("strong",{style:{display:"block"},children:x}),(0,A.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${e.target.hash} ${e.target.subject}`,children:`${ma(e.target.hash)} ${e.target.subject}`}),e.kind==="checkout"?(0,A.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),N>1?(0,A.jsxs)("label",{style:Ze,children:[(0,A.jsx)("span",{children:n("commit.action.mainline")}),(0,A.jsx)("select",{"data-testid":"gx-commit-action-mainline",style:dn,value:String(e.mainline??1),disabled:p,autoFocus:!0,onChange:v=>r({mainline:Number(v.currentTarget.value)}),children:Array.from({length:N},(v,z)=>z+1).map(v=>(0,A.jsx)("option",{value:v,children:v},v))})]}):null]}):e.kind==="merge"?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,A.jsxs)("label",{style:{...Ze,flexDirection:"row",alignItems:"center",gap:6},children:[(0,A.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward!==!1,disabled:p,onChange:v=>r({noFastForward:v.currentTarget.checked}),autoFocus:!0}),(0,A.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,A.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):(0,A.jsxs)("label",{style:Ze,children:[(0,A.jsx)("span",{children:n("commit.action.name")}),(0,A.jsx)("input",{"data-testid":"gx-commit-action-name",style:dn,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:p,onChange:v=>r({name:v.currentTarget.value}),onFocus:v=>v.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("label",{style:{...Ze,flexDirection:"row",alignItems:"center",gap:6},children:[(0,A.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:p,onChange:v=>r({checkout:v.currentTarget.checked})}),(0,A.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,A.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(G?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,A.jsxs)("fieldset",{style:{...Ze,border:0,padding:0},children:[(0,A.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,A.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,A.jsx)(Ur,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:v=>r({tagKind:v})}),(0,A.jsx)(Ur,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:v=>r({tagKind:v})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,A.jsxs)("label",{style:Ze,children:[(0,A.jsx)("span",{children:n("commit.action.message")}),(0,A.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...dn,minHeight:56,resize:"vertical"},value:e.message,disabled:p,onChange:v=>r({message:v.currentTarget.value})})]}):null,y===void 0?null:(0,A.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:y}),e.notice===void 0?null:(0,A.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,A.jsxs)("div",{style:ua,children:[(0,A.jsx)("button",{type:"button",style:jr,"data-testid":"gx-commit-action-cancel",disabled:p,onClick:i,children:n("commit.action.cancel")}),(0,A.jsx)("button",{type:"submit",style:jr,"data-testid":"gx-commit-action-submit",disabled:p,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:fa(e,p,n)})]})]})}),S=ze().createPortal;return S===void 0||typeof document>"u"?E:S(E,document.body)}var Te=require("react");var at=require("react/jsx-runtime");function ga(e){return{id:e.id,label:e.label}}function Yr({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=ze(),a=(0,Te.useRef)(o);a.current=o,(0,Te.useEffect)(()=>()=>{a.current()?.focus({preventScroll:!0})},[]);let c=(0,Te.useCallback)(u=>{n(u),r()},[n,r]);if(i.Menu!==void 0){let u=i.Menu;return(0,at.jsx)(u,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(ga),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>a.current(),listClassName:"gx-commit-menu-list"})}return(0,at.jsx)(ba,{entries:e,anchor:t,onSelect:c,onClose:r})}var xa={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},ya={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Xr={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"};function ba({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Te.useRef)(null),[i,a]=(0,Te.useState)(null),[c,u]=(0,Te.useState)({left:t.x,top:t.y});(0,Te.useEffect)(()=>{let s=o.current;if(s===null)return;let x=8,y=s.offsetWidth,G=s.offsetHeight,N=Math.min(Math.max(t.x,x),Math.max(x,window.innerWidth-y-x)),C=Math.min(Math.max(t.y,x),Math.max(x,window.innerHeight-G-x));u({left:N,top:C})},[t.x,t.y]),(0,Te.useEffect)(()=>{let s=y=>{y.target instanceof Node&&o.current?.contains(y.target)!==!0&&r()},x=y=>{y.key!=="Escape"||y.isComposing||(y.preventDefault(),y.stopPropagation(),r())};return document.addEventListener("pointerdown",s),document.addEventListener("keydown",x,!0),()=>{document.removeEventListener("pointerdown",s),document.removeEventListener("keydown",x,!0)}},[r]),(0,Te.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]')?.focus({preventScroll:!0})},[]);let d=s=>{let x=Array.from(o.current?.querySelectorAll('[role="menuitem"]')??[]);if(x.length===0)return;let y=x.findIndex(N=>N===document.activeElement),G;s.key==="ArrowDown"?G=y<0?0:(y+1)%x.length:s.key==="ArrowUp"?G=y<0?x.length-1:(y-1+x.length)%x.length:s.key==="Home"?G=0:s.key==="End"&&(G=x.length-1),G!==void 0&&(s.preventDefault(),s.stopPropagation(),x[G]?.focus({preventScroll:!0}))},f=(0,at.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...xa,...ya,...c},onKeyDown:d,onContextMenu:s=>s.preventDefault(),children:e.map(s=>(0,at.jsx)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":s.id,style:i===s.id?{...Xr,background:"var(--gx-hover)"}:Xr,onMouseEnter:()=>a(s.id),onMouseLeave:()=>a(x=>x===s.id?null:x),onClick:()=>n(s.id),children:s.label},s.id))}),p=ze().createPortal;return p===void 0||typeof document>"u"?f:p(f,document.body)}function un(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function Qr(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var mn="git-explorer.detailHeight";function Zr(e){return Math.min(88,Math.max(6,e))}function Je(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function st(e,t){let n=t>0?t:600;return Zr(Math.round(e/n*1e3)/10)}function eo(e,t){let n=t>0?t:600;return e/100*n}function to(e){if(e==null)return null;let t;try{t=e.getItem(mn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Lt(e,t){let n=Math.round(Zr(t)*10)/10;if(e!=null)try{e.setItem(mn,String(n))}catch{}return n}function no(e){if(e!=null)try{e.removeItem(mn)}catch{}}function ro(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var Y=require("react");function ct(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function oo(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function io(e,t){let n=oo(e);if(n!==""){for(let r of t)if(oo(r.path)===n)return r.workspaceId}}function ao(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Me=require("react/jsx-runtime"),so=320,va="min(420px, 100vw - 32px)",co=5,It=8,wa=Object.freeze([]);function ka(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:co,margin:It}):Ca(t,n)}function Ca(e,t){let[n,r]=(0,Y.useState)(void 0);return(0,Y.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),a=typeof window>"u"?void 0:window,c=Math.min(so,(a?.innerWidth??so)-It*2),u=Math.max(It,Math.min(i.left,(a?.innerWidth??c)-c-It));r({position:"fixed",left:u,top:i.bottom+co,width:c,maxWidth:va})},[e,t]),n}function Sa(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Ra(t,n,o,i)}function Ra(e,t,n,r){(0,Y.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function Ta(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function lo(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function a({root:c}){let[u,d]=(0,Y.useState)(!1),[f,p]=(0,Y.useState)(""),[s,x]=(0,Y.useState)(-1),[y,G]=(0,Y.useState)(null),N=(0,Y.useRef)(null),C=(0,Y.useRef)(null),E=(0,Y.useRef)(null),S=(0,Y.useRef)(null),v=(0,Y.useRef)(null),z=(0,Y.useRef)(!1),q=(0,Y.useId)(),j=ze(),J=j.createPortal!==void 0,ne=o===void 0?wa:o(),Z=i!==void 0&&(n===void 0||n()),[,w]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{if(!(Z||r===void 0))return r(()=>w(L=>L+1))},[Z,r]);let R=(0,Y.useMemo)(()=>ao(ne,f),[ne,f]),ee=io(c,ne),$=(0,Y.useCallback)(()=>{d(!1),p(""),G(null)},[]),I=(0,Y.useCallback)(()=>{z.current=!0,$(),N.current?.focus({preventScroll:!0})},[$]),ge=(0,Y.useCallback)(()=>{z.current=!0,$()},[$]);(0,Y.useLayoutEffect)(()=>{u&&S.current?.focus({preventScroll:!0})},[u]),(0,Y.useLayoutEffect)(()=>{if(u||!z.current)return;z.current=!1;let L=document.activeElement;(L===null||L===document.body||L===N.current||C.current?.contains(L)===!0)&&N.current?.focus({preventScroll:!0})},[u]),(0,Y.useEffect)(()=>{if(R.length===0){x(-1);return}let L=R.findIndex(U=>U.workspaceId===ee);x(L===-1?0:L)},[R,ee]),(0,Y.useEffect)(()=>{v.current?.scrollIntoView?.({block:"nearest"})},[s,R]),(0,Y.useEffect)(()=>{if(!u)return;let L=U=>{U.key!=="Escape"||U.isComposing||(U.preventDefault(),I())};return document.addEventListener("keydown",L),()=>document.removeEventListener("keydown",L)},[u,I]);let T=ka(j,u,N,E);Sa(j,C,E,J,u,ge);let F=()=>{if(u){$();return}d(!0)},D=L=>{if(L.workspaceId===ee){I();return}if(i!==void 0){try{i(L.workspaceId)}catch{G(t("workspace.failed"));return}I()}},X=()=>{let L=s<0?void 0:R[s];L!==void 0&&D(L)},K=L=>{if(!(L.metaKey||L.ctrlKey||L.altKey)&&!L.nativeEvent.isComposing){if(L.key==="ArrowDown"||L.key==="ArrowUp"){L.preventDefault();let U=L.key==="ArrowDown"?1:-1;x(he=>Ta(R.length,he,U));return}L.key==="Enter"&&(L.preventDefault(),X())}},Re=(0,Me.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:E,style:T??void 0,role:"listbox",id:q,"aria-label":t("workspace.title"),children:[(0,Me.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:S,type:"text",value:f,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":q,onChange:L=>p(L.target.value),onKeyDown:K}),y===null?null:(0,Me.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:y}),(0,Me.jsx)("div",{className:"gx-workspace-list",children:R.length===0?(0,Me.jsx)("div",{className:"gx-workspace-empty",role:"note",children:ne.length===0?t("workspace.none"):t("workspace.empty")}):R.map((L,U)=>{let he=L.workspaceId===ee;return(0,Me.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${L.workspaceId}`,"data-current":he?"true":void 0,"data-active":U===s?"true":void 0,ref:U===s?v:void 0,role:"option","aria-selected":he,title:L.path,onClick:()=>D(L),children:[(0,Me.jsx)("span",{className:"gx-workspace-row-title",children:L.title}),(0,Me.jsx)("span",{className:"gx-workspace-row-path",children:L.path})]},L.workspaceId)})})]});return Z?(0,Me.jsxs)("div",{className:"gx-workspace-switch",ref:C,children:[(0,Me.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:N,title:c,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?q:void 0,onClick:F,children:ct(c)}),u?j.createPortal===void 0?Re:j.createPortal(Re,document.body):null]}):(0,Me.jsx)("span",{className:"gx-repo",title:c,children:ct(c)})}return a}var H=require("react/jsx-runtime"),Ia=250,Ht={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1};async function Na(e,t){if(e===void 0||typeof e.run!="function")return Ht;let n=e.run,r=async c=>{try{let u=await n.call(e,c),d=Le(u);return d.ok?d.result.ok||d.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,a]=await Promise.all([r({sessionId:t,operation:"checkout",hash:gt}),r({sessionId:t,operation:"cherry-pick",hash:gt}),r({sessionId:t,operation:"merge",hash:gt,noFastForward:!0})]);return o===void 0&&i===void 0&&a===void 0?Ht:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:a===!0}}function Ha(e,t){return e===void 0?"idle":t?"loading":"no-service"}function po(e,t){let n=nr(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function Aa(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var Da={display:"flex",alignItems:"center",gap:8};function Fa(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Wa=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function Ga(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Nt({title:e,description:t,actionLabel:n,onAction:r}){return(0,H.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,H.jsx)("strong",{children:e}),t===void 0?null:(0,H.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,H.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function ho(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:a,workspaces:c}=e,u=c===void 0?void 0:lo({t:r,...c}),d=Qr();function f(p){let s=p.sessionId??t.currentSessionId(),x=(0,g.useRef)(s);x.current=s;let y=(0,g.useMemo)(()=>d.forSession(s),[d,s]),N=(p.useInput??(()=>{}))(l=>l.phase),C=(0,g.useMemo)(()=>o(),[o]),[E]=(0,g.useState)(_n),[S,v]=(0,g.useState)(()=>({kind:Ha(s,C!==void 0)})),[z,q]=(0,g.useState)(0),[j,J]=(0,g.useState)([]),[ne,Z]=(0,g.useState)(!1),[w,R]=(0,g.useState)(!1),[ee,$]=(0,g.useState)(void 0),[I,ge]=(0,g.useState)(()=>y.history.selected),[T,F]=(0,g.useState)(null),[D,X]=(0,g.useState)(null),[K,Re]=(0,g.useState)(Ht),L=(0,g.useRef)(null),[U,he]=(0,g.useState)(()=>y.history.search??""),[Ee,we]=(0,g.useState)(!1),Pe=(0,g.useRef)(""),me=(0,g.useRef)(0),Ve=(0,g.useRef)(void 0),We=(0,g.useRef)(y.history.selected),Xe=(0,g.useRef)(y.history.search!==void 0&&y.history.search!==""),qe=(0,g.useRef)(void 0),[Ye,W]=(0,g.useState)(!0),Q=(0,g.useMemo)(()=>Fa(),[]),[de,ke]=(0,g.useState)(()=>Gr(Q)),et=(0,g.useRef)(null),Ge=(0,g.useRef)(null),[h,b]=(0,g.useState)(()=>to(Q)),ue=(0,g.useRef)(null),se=(0,g.useRef)(null),xe=(0,g.useCallback)(l=>{y.history.selected=l,ge(l)},[y]),Ce=(0,g.useCallback)(l=>{Ve.current=l,xe(l),W(!1)},[xe]),Qe=(0,g.useCallback)(()=>{W(!1)},[]),je=(0,g.useCallback)((l,m,M)=>{xe(l.hash),X(null),F({target:l,anchor:m,trigger:M})},[xe]),lt=(0,g.useCallback)(()=>F(null),[]),dt=(0,g.useCallback)(()=>T!==null&&T.trigger.isConnected?T.trigger:L.current?.querySelector('[data-testid="git-history-scroll"]')??null,[T]),Ro=(0,g.useCallback)(l=>{let m=T;if(F(null),m===null)return;let M=Hr(m.target,l);if(M!==void 0){Ga(M);return}let ce=Nr(l);ce!==void 0&&X({state:Rr(ce,m.target),anchor:m.anchor,trigger:m.trigger})},[T]),To=(0,g.useCallback)(()=>D!==null&&D.trigger.isConnected?D.trigger:L.current?.querySelector('[data-testid="git-history-scroll"]')??null,[D]),Mo=(0,g.useCallback)(l=>{X(m=>m===null?null:{...m,state:Tr(m.state,l)})},[]),Eo=(0,g.useCallback)(()=>X(null),[]),Po=(0,g.useCallback)(l=>{if(l.button!==0||Ge.current!==null||Wa())return;let m=et.current?.previousElementSibling;if(m instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}Ge.current={pointerId:l.pointerId,startX:l.clientX,baseWidth:m.getBoundingClientRect().width,restWidth:de},document.body.classList.add("gx-pane-resizing")}},[de]),Lo=(0,g.useCallback)(l=>{let m=Ge.current;m===null||m.pointerId!==l.pointerId||ke(rn(m.baseWidth+l.clientX-m.startX))},[]),Dt=(0,g.useCallback)(l=>{let m=Ge.current;if(m===null||m.pointerId!==l.pointerId)return;Ge.current=null,document.body.classList.remove("gx-pane-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let M=m.baseWidth+l.clientX-m.startX;if(ot(M,m.baseWidth)){ke(m.restWidth);return}ke(Et(Q,M))},[Q]),Ft=(0,g.useCallback)(()=>{Or(Q),ke(null)},[Q]),Io=(0,g.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let m=_r(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(m===null)return;if(l.preventDefault(),l.stopPropagation(),m.kind==="reset"){Ft();return}if(m.kind==="min"||m.kind==="max"){let O=m.kind==="min"?240:560;ke(Et(Q,O));return}let M=et.current?.previousElementSibling,ce=M instanceof HTMLElement?M.getBoundingClientRect().width:de??240;ke(Et(Q,ce+m.delta))},[Q,Ft,de]),hn=(0,g.useCallback)(()=>{let l=ue.current?.parentElement;return l instanceof HTMLElement?l.getBoundingClientRect().height:0},[]),ut=(0,g.useCallback)(()=>hn()||600,[hn]),fn=(0,g.useCallback)(()=>{let l=ut();return Je(eo(h===null?38:h,l),l)},[ut,h]),No=(0,g.useCallback)(l=>{if(l.button!==0||se.current!==null)return;let m=ue.current?.parentElement;if(!(m instanceof HTMLElement))return;let M=ue.current?.nextElementSibling;if(M instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}se.current={pointerId:l.pointerId,startY:l.clientY,baseHeight:M.getBoundingClientRect().height,columnHeight:m.getBoundingClientRect().height||600,restHeight:h},document.body.classList.add("gx-row-resizing")}},[h]),Ho=(0,g.useCallback)(l=>{let m=se.current;if(m===null||m.pointerId!==l.pointerId)return;let M=Je(m.baseHeight-(l.clientY-m.startY),m.columnHeight);b(st(M,m.columnHeight))},[]),Wt=(0,g.useCallback)(l=>{let m=se.current;if(m===null||m.pointerId!==l.pointerId)return;se.current=null,document.body.classList.remove("gx-row-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let M=Je(m.baseHeight-(l.clientY-m.startY),m.columnHeight);if(ot(M,m.baseHeight)){b(m.restHeight);return}b(Lt(Q,st(M,m.columnHeight)))},[Q]),Gt=(0,g.useCallback)(()=>{no(Q),b(null)},[Q]),Ao=(0,g.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let m=ro(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(m===null)return;if(l.preventDefault(),l.stopPropagation(),m.kind==="reset"){Gt();return}let M=ut();if(m.kind==="min"||m.kind==="max"){let O=m.kind==="min"?Je(180,M):Je(M,M);b(Lt(Q,st(O,M)));return}let ce=Je(fn()+m.delta,M);b(Lt(Q,st(ce,M)))},[ut,fn,Q,Gt]);(0,g.useEffect)(()=>()=>{Ge.current!==null&&document.body.classList.remove("gx-pane-resizing"),se.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,g.useEffect)(()=>{if(s===void 0||p.openView===void 0)return;let l=t.views;if(l?.bind!==void 0)return l.bind(s,p.openView)},[s,p.openView,t]),(0,g.useEffect)(()=>{if(s===void 0){v({kind:"idle"});return}if(C===void 0){v({kind:"no-service"});return}let l=!0;return v({kind:"loading"}),$(void 0),me.current+=1,Pe.current="",Xe.current?Xe.current=!1:he(""),we(!1),Promise.resolve().then(()=>C.snapshot({sessionId:s})).then(m=>{if(!l)return;let M=Le(m);if(!M.ok){v({kind:"failed",message:M.message});return}let ce=M.result;if(!ce.ok){v({kind:"failed",message:ce.error.message===""?ce.error.code:ce.error.message});return}let O=ce.snapshot;v({kind:"ready",snapshot:O}),J(O.commits),Z(O.commits.length<O.counts.commits);let re=Ve.current;Ve.current=void 0;let fe=We.current;We.current=void 0,ge(be=>{if(re!==void 0)return re;let $e=nt(O.status).length>0;return fe!==void 0?fe===ve?$e?fe:O.commits[0]?.hash:fe:be===ve?$e?be:O.commits[0]?.hash:be!==void 0&&O.commits.some(oe=>oe.hash===be)?be:O.commits[0]?.hash})}).catch(m=>{l&&v({kind:"failed",message:Ne(m)})}),()=>{l=!1}},[s,C,z]),(0,g.useEffect)(()=>{I!==void 0&&(y.history.selected=I)},[y,I]),(0,g.useEffect)(()=>{U===""?delete y.history.search:y.history.search=U},[y,U]),(0,g.useEffect)(()=>{let l=p.viewRequest;if(l==null||l.view!==Ie)return;let m=`${l.view}:${l.focus}`;qe.current!==m&&(qe.current=m,po(l.focus,{select:Ce,complete:()=>p.completeViewRequest?.()}))},[p.viewRequest,p.completeViewRequest,Ce]),(0,g.useEffect)(()=>{let l=t.viewFocus;if(l===void 0||s===void 0)return;let m=()=>{let M=l.take(Ie);M!==void 0&&po(M,{select:Ce})};return m(),l.subscribe(m)},[t,s,Ce]);let Do=(0,g.useMemo)(()=>ir(j),[j]),ye=S.kind==="ready"?S.snapshot:void 0,mt=(0,g.useMemo)(()=>ye===void 0?[]:nt(ye.status),[ye]),Ot=(0,g.useMemo)(()=>{let l=new Map;for(let m of ye?.stats??[])l.set(m.path,{additions:m.additions,deletions:m.deletions});return l},[ye]),pt=(0,g.useMemo)(()=>{let l=new Map;for(let m of ye?.branches??[]){let M=l.get(m.hash);M===void 0?l.set(m.hash,[{kind:m.kind,name:m.name,head:m.head}]):M.push({kind:m.kind,name:m.name,head:m.head})}return l},[ye]);(0,g.useEffect)(()=>{if(s===void 0||C===void 0||S.kind!=="ready")return;let l=U.trim();if(l===Pe.current)return;let m=s,M=me.current+1;if(me.current=M,$(void 0),R(!1),l===""){Pe.current="",we(!1);let O=S.snapshot.commits;J(O),Z(O.length<S.snapshot.counts.commits),ge(re=>re===ve||re!==void 0&&O.some(fe=>fe.hash===re)?re:O[0]?.hash);return}we(!0);let ce=setTimeout(()=>{Pe.current=l,Promise.resolve().then(()=>C.query(un(s,l,0))).then(O=>{if(me.current!==M||x.current!==m)return;let re=Le(O);if(!re.ok){$(re.message);return}let fe=re.result;if(!fe.ok){$(fe.error.message===""?fe.error.code:fe.error.message);return}let be=fe.page,$e=pt;J(be.commits.map(oe=>({...oe,refs:$e.get(oe.hash)??[]}))),Z(be.hasMore),ge(oe=>oe===ve||oe!==void 0&&be.commits.some(pe=>pe.hash===oe)?oe:be.commits[0]?.hash)}).catch(O=>{me.current===M&&$(Ne(O))}).finally(()=>{me.current===M&&we(!1)})},Ia);return()=>{clearTimeout(ce)}},[U,s,C,S.kind,pt]);let Fo=(0,g.useCallback)(()=>{if(s===void 0||C===void 0||!ne||w)return;let l=s,m=Pe.current,M=me.current;R(!0),$(void 0),Promise.resolve().then(()=>C.query(un(s,m,j.length))).then(ce=>{if(x.current!==l||me.current!==M)return;let O=Le(ce);if(!O.ok){$(O.message);return}let re=O.result;if(!re.ok){$(re.error.message===""?re.error.code:re.error.message);return}let fe=re.page;J(be=>{let $e=new Set(be.map(pe=>pe.hash)),oe=fe.commits.filter(pe=>!$e.has(pe.hash)).map(pe=>({...pe,refs:pt.get(pe.hash)??[]}));return oe.length===0?be:[...be,...oe]}),Z(fe.hasMore)}).catch(ce=>$(Ne(ce))).finally(()=>R(!1))},[s,C,ne,w,j.length,pt]),Wo=(0,g.useMemo)(()=>{let l=t.views??{open:(m,M)=>t.openView?.(m,M)??!1};return St({views:l,sessionId:s??""})},[t,s]),gn=(l,m=1)=>{s!==void 0&&Wo(l,m)},Go=(0,g.useMemo)(()=>{let l={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(m,M)=>t.openViewOrSwitch?.(m,M)??{opened:!1,focused:!1}}};return Zn({seam:l,sessionId:s??""})},[t,s]),Oo=(l,m=1)=>{s!==void 0&&I!==void 0&&Go(I,l,m)},xn=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let m={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return er({seam:m,sessionId:s??""})},[t,s]),yn=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let m={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return tr({seam:m,sessionId:s??""})},[t,s]),_o=l=>{let m=p.inputActions;if(s===void 0||m===void 0)return"failed";let M=i?.(s),ce=fr({captureSpan:()=>{let O=m.captureInsertion?.();return O===void 0?void 0:{start:O.start,end:O.end,draftRev:O.draftRev}},insertReference:(O,re)=>M?.insertReference?.(O,re)??!1,insertText:(O,re)=>m.insertText?.(O,re)??!1,canInsertReference:a?.()===!0},l);return ce!=="failed"?M?.focus?.():M?.notify?.("error",r("reference.failed")),ce},Be=(0,g.useCallback)(()=>q(l=>l+1),[]),Ka=()=>q(l=>l+1);(0,g.useEffect)(()=>{if(s===void 0||C===void 0){Re(Ht);return}let l=!0;return Na(C,s).then(m=>{l&&Re(m)}),()=>{l=!1}},[s,C]);let zo=(0,g.useCallback)(()=>{let l=D;if(l===null||s===void 0)return;let m=Mr(l.state,s,ye?.head?.hash??void 0);X({...l,state:m.state});let M=m.request;if(M===void 0)return;let ce=C;if(ce===void 0||typeof ce.run!="function"){X(oe=>oe===null?null:{...oe,state:en(oe.state,r("commit.action.error.noService"))});return}let O=ce.run,re=oe=>{X(pe=>pe===null?null:{...pe,state:en(pe.state,oe)})},fe=oe=>{X(pe=>pe===null?null:{...pe,state:Er(pe.state,oe)})},be=oe=>{xe(oe),Be(),E?.bump(),E?.load(s)},$e=M.operation==="checkout"||M.operation==="cherry-pick"||M.operation==="revert"||M.operation==="merge"||M.operation==="rebase";Promise.resolve().then(()=>O.call(ce,M)).then(oe=>{let pe=Le(oe);if(!pe.ok){re(pe.message);return}let Oe=pe.result;if(!Oe.ok){re(Pr(Oe)??Oe.error.code);return}if(Oe.outcome==="noop"){fe(r("commit.action.noop"));return}let Ko=$e?Oe.headAfter??M.hash:M.hash;if(be(Ko),Oe.outcome==="conflict"){let vn=r("commit.action.conflict"),wn=Oe.conflictedPaths.join(", ");fe(wn===""?vn:`${vn}: ${wn}`);return}if(Oe.outcome==="empty"){fe(r("commit.action.empty"));return}let _t=Lr(Oe);if(_t===void 0){X(null);return}let bn=r("commit.action.stashConflict");re(_t===""?bn:`${bn} ${_t}`)}).catch(oe=>re(Ne(oe)))},[D,s,C,r,Be,E,xe,ye]);(0,g.useEffect)(()=>Aa(E,Be),[E,Be]);let He=ye?.head,ht=mt.reduce((l,m)=>l+m.files.length,0),ft=(0,g.useMemo)(()=>ht===0?void 0:{groups:mt,stats:Ot,fileCount:ht},[ht,mt,Ot]),Bo=(0,g.useMemo)(()=>{if(I===void 0)return;let l=j.find(m=>m.hash===I);return l===void 0?void 0:l.refs.map(m=>m.name)},[j,I]),$o=(0,g.useMemo)(()=>Ir(T?.target,r,{canRun:K.canRun,canCheckout:K.canCheckout,canReplay:K.canReplay,canIntegrate:K.canIntegrate}),[T,r,K]);return(0,H.jsxs)("section",{ref:L,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":S.kind,"data-session":s??"","data-testid":"git-explorer-view",children:[(0,H.jsxs)("header",{className:"gx-head",children:[(0,H.jsxs)("div",{className:"gx-head-main",children:[(0,H.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,H.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,H.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,H.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,H.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,H.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),ye===void 0?(0,H.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,H.jsx)("span",{className:"gx-repo",title:ye.root,children:ct(ye.root)}):(0,H.jsx)(u,{root:ye.root}),He?.branch===null||He?.branch===void 0?null:(0,H.jsx)("span",{className:"gx-branch",children:He.branch}),He?.detached===!0?(0,H.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,He?.ahead!==void 0&&He.ahead>0?(0,H.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(He.ahead)}`}):null,He?.behind!==void 0&&He.behind>0?(0,H.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(He.behind)}`}):null]}),(0,H.jsxs)("div",{className:"gx-head-meta",style:Da,children:[ye===void 0?null:(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("span",{children:[r("head.changes")," ",(0,H.jsx)("b",{children:ht})]}),(0,H.jsxs)("span",{children:[r("head.commits")," ",(0,H.jsx)("b",{children:ye.counts.commits})]}),(0,H.jsxs)("span",{children:[r("head.branches")," ",(0,H.jsx)("b",{children:ye.counts.branches})]})]}),(0,H.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:S.kind==="loading",onClick:Be,children:"\u21BB"})]})]}),s===void 0?(0,H.jsx)(Nt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):S.kind==="no-service"?(0,H.jsx)(Nt,{title:r("state.noService.title"),description:r("state.noService.description")}):S.kind==="loading"?(0,H.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):S.kind==="failed"?(0,H.jsx)(Nt,{title:r("state.failed.title"),description:S.message,actionLabel:r("action.retry"),onAction:Be}):S.kind==="ready"&&!S.snapshot.isRepository?(0,H.jsx)(Nt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Be}):S.kind==="ready"?(0,H.jsxs)("div",{className:"gx-body",style:de===null?void 0:{"--gx-left-col":`${de}px`},children:[(0,H.jsx)(vr,{groups:mt,stats:Ot,t:r,onOpen:gn,claimFocus:Ye,onFocusClaimed:Qe,memory:y.changes}),(0,H.jsx)("div",{ref:et,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":de??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:Po,onPointerMove:Lo,onPointerUp:Dt,onPointerCancel:Dt,onLostPointerCapture:Dt,onKeyDown:Io,onDoubleClick:Ft}),(0,H.jsxs)("div",{className:"gx-col",style:h===null?void 0:{"--gx-detail-h":`${String(h)}%`},children:[(0,H.jsx)(qr,{commits:j,graph:Do,selectedHash:I,headHash:S.snapshot.head?.hash??null,total:S.snapshot.counts.commits,hasMore:ne,loadingMore:w,loadError:ee,searching:Ee,search:U,t:r,onSelect:xe,onLoadMore:Fo,onSearch:he,workingTree:ft,onSelectUncommitted:()=>xe(ve),onCommitMenu:je,memory:y.history,...S.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Be,retryLabel:r("action.retry")}:{}}),(0,H.jsx)("div",{ref:ue,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":h??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:No,onPointerMove:Ho,onPointerUp:Wt,onPointerCancel:Wt,onLostPointerCapture:Wt,onKeyDown:Ao,onDoubleClick:Gt}),I===ve&&ft!==void 0?(0,H.jsx)(Cr,{groups:ft.groups,stats:ft.stats,t:r,onOpen:gn}):(0,H.jsx)(kr,{sessionId:s,hash:I,remote:C,t:r,onSelect:xe,onOpenFile:Oo,...xn===void 0?{}:{onCompareToHead:xn},...yn===void 0?{}:{onReviewCommit:yn},refs:Bo,...p.inputActions===void 0?{}:{inputActions:p.inputActions},...N===void 0?{}:{phase:N},sourceAvailable:a?.()===!0,onReference:_o})]})]}):null,T===null?null:(0,H.jsx)(Yr,{entries:$o,anchor:T.anchor,onSelect:Ro,onClose:lt,returnFocus:dt}),D===null?null:(0,H.jsx)(Jr,{state:D.state,anchor:D.anchor,t:r,onEdit:Mo,onSubmit:zo,onClose:Eo,returnFocus:To})]})}return f}var go=["slots","locale","workbench","remote"];function fo(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function xo(e){return()=>{try{let n=e.remote?.gitExplorer;if(fo(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(fo(n))return n}catch{}let t=yo(e);return t===void 0?void 0:Gn(t)}}function yo(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${Hn}/${r}`,o,i)}function bo(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,a=o.focus,c=o.notify;return{...typeof i=="function"?{insertReference:(u,d)=>i.call(o,u,d)}:{},...typeof a=="function"?{focus:()=>a.call(o)}:{},...typeof c=="function"?{notify:(u,d)=>c.call(o,u,d)}:{}}}}function vo(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>za(e),watch:wo(e),list:t,startSession:n}}function wo(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function za(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var At;function ko(e){let t=e.locale.bind(tt);At?.();let n=e.locale.register(tt,{zh:kn,en:Cn});At=n;let r=ur(typeof document>"u"?void 0:document),o=Ln(e),i=xo(e),a=bo(e),c=yr(e,()=>xr(e.workbench)),u=Un({store:On(i),t});e.slots.inject(Vt,()=>e.slots.register({name:Vt,id:Nn,order:30,locale:tt},u));let d=e.workbench;if(d!=null){let f=vo(e),p=ho({workbench:d,version:d.version,t,remote:i,reference:a,referenceSourceAvailable:()=>c.available,workspaces:f});e.slots.inject(Kt,()=>e.slots.register({name:Kt,id:Ie,order:110,label:()=>t("tab.label"),locale:tt},p))}return()=>{r(),o(),c.dispose(),n(),At===n&&(At=void 0)}}var Co={groupChanges:nt,formatCommitDetail:Ct,createJump:St,computeWindow:Rt},So={name:"dsh-git-explorer",inject:go,apply:ko,__test:Co},Ba=So;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
