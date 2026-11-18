window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var $t=Object.defineProperty;var bi=Object.getOwnPropertyDescriptor;var yi=Object.getOwnPropertyNames;var xi=Object.prototype.hasOwnProperty;var vi=(e,t)=>{for(var n in t)$t(e,n,{get:t[n],enumerable:!0})},wi=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of yi(t))!xi.call(e,o)&&o!==n&&$t(e,o,{get:()=>t[o],enumerable:!(r=bi(t,o))||r.enumerable});return e};var ki=e=>wi($t({},"__esModule",{value:!0}),e);var Ns={};vi(Ns,{__test:()=>qo,apply:()=>Vo,boot:()=>Zn,clientPlugin:()=>jo,createReferenceResolver:()=>_o,createRemoteResolver:()=>Wo,createRpcCall:()=>Oo,createWorkspaceSwitch:()=>$o,createWorkspaceWatch:()=>Ko,default:()=>Ls,inject:()=>Go});module.exports=ki(Ns);var Hn={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.divergePrefix":"\u76F8\u5BF9","branch.divergeBehind":"\u843D\u540E","branch.divergeAhead":"\u9886\u5148","branch.divergeCommit":"\u4E2A\u63D0\u4EA4","branch.divergeChanges":"\u6539\u52A8","branch.divergeLine":"\u884C","branch.divergeSync":"\u5DF2\u540C\u6B65","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","branch.switchFailed":"\u5207\u6362\u5206\u652F\u5931\u8D25","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","sidebar.collapse":"\u6536\u8D77\u53D8\u66F4\u680F","sidebar.expand":"\u5C55\u5F00\u53D8\u66F4\u680F","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","ref.menu.checkoutTag":"\u68C0\u51FA\u6B64\u6807\u7B7E","ref.menu.deleteTag":"\u5220\u9664\u6807\u7B7E\u2026","ref.menu.copyTag":"\u590D\u5236\u6807\u7B7E\u540D","ref.menu.checkoutBranch":"\u68C0\u51FA\u6B64\u5206\u652F","ref.menu.renameBranch":"\u91CD\u547D\u540D\u5206\u652F\u2026","ref.menu.deleteBranch":"\u5220\u9664\u5206\u652F\u2026","ref.menu.copyBranch":"\u590D\u5236\u5206\u652F\u540D","ref.menu.copyRemote":"\u590D\u5236\u8FDC\u7A0B\u5206\u652F\u540D","ref.menu.disabled.nextSlice":"\u5BBF\u4E3B\u80FD\u529B\u5C1A\u672A\u786E\u8BA4","ref.menu.disabled.currentBranch":"\u5DF2\u7ECF\u5728\u5F53\u524D\u5206\u652F","ref.menu.disabled.noHost":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","ref.menu.disabled.deleteCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","commit.action.error.branchCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.error.refMissing":"\u627E\u4E0D\u5230\u8981\u64CD\u4F5C\u7684\u5F15\u7528\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5","ref.action.deleteTag.title":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.hint":"\u5220\u9664\u540E\u8FD9\u4E2A\u6807\u7B7E\u540D\u5728\u672C\u4ED3\u5E93\u5C31\u4E0D\u5B58\u5728\u4E86\uFF1B\u5DF2\u7ECF\u63A8\u9001\u5230\u8FDC\u7AEF\u7684\u6807\u7B7E\u4E0D\u53D7\u5F71\u54CD\uFF0C\u9700\u8981\u53E6\u884C\u5220\u9664\u3002","ref.action.deleteTag.submit":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.submitting":"\u5220\u9664\u4E2D\u2026","ref.action.renameBranch.title":"\u91CD\u547D\u540D\u5206\u652F","ref.action.renameBranch.hint":"\u53EA\u6539\u672C\u5730\u5206\u652F\u540D\uFF0C\u63D0\u4EA4\u4E0E\u5DE5\u4F5C\u533A\u90FD\u4E0D\u52A8\u3002","ref.action.renameBranch.label":"\u65B0\u540D\u79F0","ref.action.renameBranch.placeholder":"\u4F8B\u5982 feat/login","ref.action.renameBranch.submit":"\u91CD\u547D\u540D","ref.action.renameBranch.submitting":"\u91CD\u547D\u540D\u4E2D\u2026","ref.action.deleteBranch.title":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.hint":"\u53EA\u5220\u6389\u5206\u652F\u540D\u3002\u5206\u652F\u4E0A\u6709\u8FD8\u6CA1\u5E76\u5165\u5F53\u524D\u5206\u652F\u6216\u4E0A\u6E38\u7684\u63D0\u4EA4\u65F6\uFF0CGit \u4F1A\u62D2\u7EDD\u5220\u9664\uFF1B\u5DF2\u5E76\u5165\u7684\u63D0\u4EA4\u4ECD\u80FD\u4ECE\u522B\u7684\u5206\u652F\u627E\u56DE\u3002","ref.action.deleteBranch.submit":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.submitting":"\u5220\u9664\u4E2D\u2026","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},In={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.divergePrefix":"vs","branch.divergeBehind":"behind","branch.divergeAhead":"ahead","branch.divergeCommit":"commits","branch.divergeChanges":"diff","branch.divergeLine":"lines","branch.divergeSync":"up to date","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","branch.switchFailed":"Could not switch branch","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","sidebar.collapse":"Collapse the changes column","sidebar.expand":"Expand the changes column","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","ref.menu.checkoutTag":"Check out this tag","ref.menu.deleteTag":"Delete tag\u2026","ref.menu.copyTag":"Copy tag name","ref.menu.checkoutBranch":"Check out this branch","ref.menu.renameBranch":"Rename branch\u2026","ref.menu.deleteBranch":"Delete branch\u2026","ref.menu.copyBranch":"Copy branch name","ref.menu.copyRemote":"Copy remote branch name","ref.menu.disabled.nextSlice":"Host capability not confirmed yet","ref.menu.disabled.currentBranch":"Already on this branch","ref.menu.disabled.noHost":"This host does not support write actions","ref.menu.disabled.deleteCurrent":"Cannot delete the branch that is checked out","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","commit.action.error.branchCurrent":"Cannot delete the branch that is checked out","commit.action.error.refMissing":"That ref could not be found; refresh and try again","ref.action.deleteTag.title":"Delete tag","ref.action.deleteTag.hint":"The tag name disappears from this repository. Tags already pushed to a remote are not touched; delete those separately.","ref.action.deleteTag.submit":"Delete tag","ref.action.deleteTag.submitting":"Deleting\u2026","ref.action.renameBranch.title":"Rename branch","ref.action.renameBranch.hint":"Changes the local branch name only; commits and the working tree stay as they are.","ref.action.renameBranch.label":"New name","ref.action.renameBranch.placeholder":"e.g. feat/login","ref.action.renameBranch.submit":"Rename","ref.action.renameBranch.submitting":"Renaming\u2026","ref.action.deleteBranch.title":"Delete branch","ref.action.deleteBranch.hint":"Removes the branch name only. Git refuses a branch with commits that are not merged into the current branch or its upstream; merged commits stay reachable from elsewhere.","ref.action.deleteBranch.submit":"Delete branch","ref.action.deleteBranch.submitting":"Deleting\u2026","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var zn=require("react"),Gn=14,Ci="--dsh-content-font-size",Fn=Gn;function Ri(e,t){return Math.max(e,Math.round(e*t/Gn))}function Si(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function Wn(){return typeof document>"u"||document.body===null?Fn:Si(document.body.style.getPropertyValue(Ci),Fn)}var Kt=Wn(),Vt=new Set;function Dn(){return Kt}function Ti(e){return Vt.add(e),()=>{Vt.delete(e)}}function Mi(e){if(e!==Kt){Kt=e;for(let t of[...Vt])t()}}function Bn(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function Ei(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function Ai(e){try{let t=e.get?.("theme");if(Bn(t))return t}catch{}try{let t=e.theme;if(Bn(t))return t}catch{}}function On(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let s=Ai(i);if(s===void 0)return;let c=()=>{try{let h=Ei(s.getTheme());Mi(h??Wn())}catch{}};c();let u=i.on?.("theme/change",c);if(typeof u!="function")return;let d=u;return n=d,d});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function _n(e){let t=(0,zn.useSyncExternalStore)(Ti,Dn,Dn);return Ri(e,t)}var qt="conversation.view",Te="git-explorer";var jt="conversation.session.header.actions",$n="git-branch";var ot="git-explorer",Kn="gitExplorer";var U=require("react");var Vn=Object.freeze([]);function qn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:Vn}));let r=[];return e.forEach((o,i)=>{let s=Pi(o.name,n);s!==void 0&&r.push({match:{branch:o,ranges:Li(s)},order:i,run:Ni(s)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function Ut(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&Yt(n.branch))return t}return-1}function jn(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return Ut(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&Yt(o.branch))return r}return t}function Un(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!Yt(n.branch)))return n.branch}function Yt(e){return e.worktreePath===void 0}function Pi(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),s=-1;for(let c=r;c<e.length;c+=1)if(e.charAt(c).toLowerCase()===i){s=c;break}if(s===-1)return;n.push(s),r=s+1}return n}function Li(e){let t=e[0];if(t===void 0)return Vn;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let s=e[i];if(s!==void 0){if(s===o){o=s+1;continue}n.push([r,o]),r=s,o=s+1}}return n.push([r,o]),n}function Ni(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Yn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var it="0".repeat(40);function Le(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ie(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var yt="service-unavailable",Hi=Object.freeze({status:"idle",revision:0,sessionId:null}),Jt;function Ii(e){let t=Hi,n=-1,r=0,o=new Set,i=d=>{t=d;for(let h of[...o])h()},s=d=>t.sessionId===d&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision,c=async(d,h)=>{if(!h&&s(d))return;let f=e(),a=++r,m=t.revision,v=t.sessionId===d;i({status:"loading",...v&&t.list!==void 0?{list:t.list}:{},revision:m,sessionId:d});let O=()=>a!==r||t.revision!==m,B=v&&t.list!==void 0?{list:t.list}:{};if(typeof f?.branches!="function"){if(O())return;i({status:"error",error:yt,revision:m,sessionId:d,...B});return}try{let N=await f.branches({sessionId:d});if(O())return;let y=Le(N);if(!y.ok){i({status:"error",error:y.message,revision:m,sessionId:d,...B});return}if(y.result.ok===!1){i({status:"error",error:y.result.error.message,revision:m,sessionId:d,...B});return}n=m,i({status:"ready",list:y.result.list,revision:m,sessionId:d})}catch(N){if(O())return;i({status:"error",error:Ie(N),revision:m,sessionId:d,...B})}};return{subscribe(d){return o.add(d),()=>{o.delete(d)}},getSnapshot:()=>t,load:d=>c(d,!1),refresh:d=>c(d,!0),switchTo:async(d,h)=>{let f=()=>t.sessionId!==d,a=e();if(typeof a?.switchBranch!="function")return f()||i({...t,error:yt}),{switched:!1};try{let m=await a.switchBranch({sessionId:d,name:h}),v=Le(m),O=v.ok?v.result.ok===!1?v.result.error.message:void 0:v.message;if(O!==void 0)return f()||i({...t,error:O}),{switched:!1};if(f())return{switched:!0};let B=v.ok&&v.result.ok===!0?v.result:void 0,N=B===void 0?h:B.branch,y=t.list;return i({status:y===void 0?t.status:"ready",...y===void 0?{}:{list:{...y,detached:!1,headHash:null,branches:y.branches.map(E=>({...E,current:E.name===N}))}},revision:t.revision+1,sessionId:d}),B===void 0||B.stash===void 0?{switched:!0}:{switched:!0,stash:B.stash}}catch(m){return f()||i({...t,error:Ie(m)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function Fi(e){return Jt=Ii(e),Jt}var Jn=Fi;function Xn(){return Jt}var _e=require("react"),Di=Object.freeze({}),xt=null,Xt;function Zn(e){xt=e}function $e(){if(Xt!=null)return Xt;if(xt===null)return Di;let e=Qn(xt,"@deepseek-ai/dsh-client-ui-primitives"),t=Qn(xt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,s=t?.createPortal,c=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof s=="function"?{createPortal:s}:{},...typeof c=="function"?{Menu:c}:{}}}function Qn(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var er={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},tr=e=>(0,_e.createElement)("svg",{...er,className:e.className},(0,_e.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,_e.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,_e.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,_e.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,_e.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),nr=e=>(0,_e.createElement)("svg",{...er,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,_e.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var _=require("react/jsx-runtime"),rr=320,Bi="min(420px, 100vw - 32px)",or=5,vt=8;function zi(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:or,margin:vt})??void 0:Gi(t,n)}function Gi(e,t){let[n,r]=(0,U.useState)(void 0);return(0,U.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),c=Math.min(rr,Math.max(160,window.innerWidth-vt*2)),u=Math.min(Math.max(s.right-c,vt),window.innerWidth-c-vt);r({left:u,top:s.bottom+or,width:c})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function Wi(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Oi(t,n,o,i)}function Oi(e,t,n,r){(0,U.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function _i(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,c]=o;s>r&&n.push((0,_.jsx)("span",{children:e.slice(r,s)},`plain-${i}`)),n.push((0,_.jsx)("span",{className:"gx-branch-match",children:e.slice(s,c)},`hit-${i}`)),r=c}),r<e.length&&n.push((0,_.jsx)("span",{children:e.slice(r)},"tail")),n}function $i(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function Ki(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function Vi(e,t){let n=[];e.behind>0&&n.push(`${t("branch.divergeBehind")} ${e.behind} ${t("branch.divergeCommit")}`),e.ahead>0&&n.push(`${t("branch.divergeAhead")} ${e.ahead} ${t("branch.divergeCommit")}`);let r=e.changes;if(r!==void 0&&(r.additions>0||r.deletions>0)){let i=[];r.additions>0&&i.push(`+${r.additions}`),r.deletions>0&&i.push(`\u2212${r.deletions}`),n.push(`${t("branch.divergeChanges")} ${i.join(" ")} ${t("branch.divergeLine")}`)}let o=`${t("branch.divergePrefix")} ${e.upstream}`;return{behind:e.behind,ahead:e.ahead,...r===void 0?{}:{changes:r},description:n.length===0?`${o} ${t("branch.divergeSync")}`:`${o} ${n.join(t("branch.worktreeSep"))}`}}function ir({store:e,t}){function n({sessionId:r}){let o=(0,U.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,s]=(0,U.useState)(!1),[c,u]=(0,U.useState)(""),[d,h]=(0,U.useState)(-1),[f,a]=(0,U.useState)(null),[m,v]=(0,U.useState)(null),O=(0,U.useRef)(r);O.current=r;let B=(0,U.useRef)(null),N=(0,U.useRef)(null),y=(0,U.useRef)(null),E=(0,U.useRef)(null),T=(0,U.useRef)(null),ie=(0,U.useRef)(!1),J=(0,U.useId)(),V=(0,U.useId)(),Q=$e(),se=Q.createPortal!==void 0,X=Q.IconBranch??tr,me=Q.IconChevron??nr,l=o.list,H=l===void 0?void 0:$i(l.root),I=(0,U.useMemo)(()=>qn(l?.branches??[],c),[l,c]),F=(0,U.useCallback)(()=>{s(!1),u(""),v(null)},[]),pe=(0,U.useCallback)(()=>{ie.current=!0,F(),N.current?.focus({preventScroll:!0})},[F]),M=(0,U.useCallback)(()=>{ie.current=!0,F()},[F]);(0,U.useEffect)(()=>{F(),a(null),r!==void 0&&e.load(r)},[e,r,F]),(0,U.useEffect)(()=>{if(r===void 0)return;let A=0,re=()=>{let oe=Date.now();oe-A<1e4||(A=oe,e.refresh(r))};return window.addEventListener("focus",re),()=>{window.removeEventListener("focus",re)}},[e,r]),(0,U.useLayoutEffect)(()=>{i&&E.current?.focus({preventScroll:!0})},[i]),(0,U.useLayoutEffect)(()=>{if(i||!ie.current)return;ie.current=!1;let A=document.activeElement;(A===null||A===document.body||A===N.current||B.current?.contains(A)===!0)&&N.current?.focus({preventScroll:!0})},[i]),(0,U.useEffect)(()=>{h(Ut(I))},[I]),(0,U.useEffect)(()=>{T.current?.scrollIntoView?.({block:"nearest"})},[d,I]),(0,U.useEffect)(()=>{if(!i)return;let A=re=>{re.key!=="Escape"||re.isComposing||(re.preventDefault(),pe())};return document.addEventListener("keydown",A),()=>document.removeEventListener("keydown",A)},[i,pe]);let D=zi(Q,i,N,y);Wi(Q,B,y,se,i,M);let G=()=>{if(i){F();return}s(!0),r!==void 0&&e.refresh(r)},p=()=>{r!==void 0&&e.load(r)},x=async A=>{if(f!==null||A.worktreePath!==void 0)return;if(A.current){pe();return}if(r===void 0)return;a(A.name);let re=await e.switchTo(r,A.name);if(O.current===r&&(a(null),!!re.switched)){if(e.load(r),re.stash?.conflict===!0){v(re.stash);return}pe()}},z=()=>{let A=Un(I,d);A!==void 0&&x(A)},w=A=>{if(!(A.metaKey||A.ctrlKey||A.altKey)&&!A.nativeEvent.isComposing){if(A.key==="ArrowDown"||A.key==="ArrowUp"){A.preventDefault();let re=A.key==="ArrowDown"?1:-1;h(oe=>jn(I,oe,re));return}A.key==="Enter"&&(A.preventDefault(),z())}};if(r===void 0)return null;let q=l?.branches.find(A=>A.current)?.name,ne=l===void 0?t("branch.loading"):l.detached?l.headHash??t("head.detached"):q??t("branch.unborn");if(!i&&l?.isRepository!==!0)return null;let be=`${t("head.detached")} ${l?.headHash??""}`.trim(),Pe=l?.detached===!0?be:ne,Ve=l?.isRepository===!0?l.worktree:void 0,ge=Ve===void 0?void 0:Ki(Ve,t),te=l?.diverge===void 0?void 0:Vi(l.diverge,t),ye=t("branch.worktreeSep"),Ue=ge===void 0&&te===void 0?Pe:[te?.description,ge?.description].filter(A=>A!==void 0).join(ye),tt=te===void 0?void 0:te.description,nt=Ve?.dirty===!0?ge?.description:void 0,Ye=[tt,nt].filter(A=>A!==void 0),Je=Ye.length===0?`${t("branch.title")}: ${Pe}`:`${t("branch.title")}: ${Pe}${ye}${Ye.join(ye)}`,Xe=ge!==void 0&&Ve?.dirty===!0,Re=te?.changes!==void 0&&(te.changes.additions>0||te.changes.deletions>0),R=o.error===yt?t("state.noService.title"):o.error,K=(0,_.jsxs)("div",{ref:y,id:V,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:rr,maxWidth:Bi,...D},children:[m?.conflict===!0?(0,_.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,_.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),m.message===void 0||m.message===""?null:(0,_.jsx)("span",{className:"gx-branch-warning-detail",children:m.message})]}):null,l===void 0||H===void 0?null:(0,_.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:l.root,children:[(0,_.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,_.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,_.jsx)("span",{className:"gx-branch-scope-parent",children:H.parent}),(0,_.jsx)("span",{className:"gx-branch-scope-name",children:H.name})]})]}),(0,_.jsx)("input",{ref:E,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:c,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":l===void 0?void 0:J,"aria-activedescendant":d>=0&&l!==void 0?`${J}-option-${d}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:A=>u(A.target.value),onKeyDown:w}),R!==void 0?(0,_.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,_.jsx)("span",{className:"gx-branch-error-text",children:R}),(0,_.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:p,children:t("action.retry")})]}):null,o.status==="loading"&&l===void 0?(0,_.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,l!==void 0?(0,_.jsxs)("div",{className:"gx-branch-list",id:J,role:"listbox","aria-label":t("branch.title"),children:[l.branches.length===0?(0,_.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,l.branches.length>0&&I.length===0?(0,_.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,I.map((A,re)=>{let oe=A.branch,we=re===d;return(0,_.jsxs)("button",{ref:we?T:void 0,type:"button",role:"option",id:`${J}-option-${re}`,"aria-selected":we,"data-active":we?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${oe.name}`,"data-current":oe.current?"true":void 0,"aria-current":oe.current?"true":void 0,title:oe.worktreePath===void 0?oe.name:`${oe.name} ${t("branch.worktree")}: ${oe.worktreePath}`,disabled:f!==null||oe.worktreePath!==void 0,onClick:()=>{x(oe)},children:[(0,_.jsx)("span",{className:"gx-branch-row-name",children:_i(oe.name,A.ranges)}),oe.worktreePath===void 0?null:(0,_.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),oe.current?(0,_.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},oe.name)})]}):null]});return(0,_.jsxs)("div",{className:"gx-branch-action",ref:B,children:[(0,_.jsxs)("button",{ref:N,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":Je,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?V:void 0,title:Ue,onClick:G,children:[(0,_.jsx)(X,{className:"gx-branch-icon"}),(0,_.jsx)("span",{className:"gx-branch-name",title:Pe,children:ne}),te===void 0||te.behind===0&&te.ahead===0?null:(0,_.jsxs)("span",{className:"gx-branch-diverge","data-testid":"gx-branch-diverge","aria-hidden":"true",title:te.description,children:[(0,_.jsx)("span",{className:"gx-branch-paren",children:"\uFF08"}),te.behind>0?(0,_.jsxs)("span",{className:"gx-branch-behind",children:["\u2193",te.behind]}):null,te.behind>0&&te.ahead>0?" ":null,te.ahead>0?(0,_.jsxs)("span",{className:"gx-branch-ahead",children:["\u2191",te.ahead]}):null,(0,_.jsx)("span",{className:"gx-branch-paren",children:"\uFF09"})]}),Re&&te?.changes!==void 0?(0,_.jsxs)("span",{className:"gx-branch-delta","data-testid":"gx-branch-delta","aria-hidden":"true",title:te.description,children:[te.changes.additions>0?(0,_.jsxs)("span",{className:"gx-branch-add",children:["+",te.changes.additions]}):null,te.changes.deletions>0?(0,_.jsxs)("span",{className:"gx-branch-del",children:["\u2212",te.changes.deletions]}):null]}):null,Re&&Xe?(0,_.jsx)("span",{className:"gx-branch-sep","aria-hidden":"true",children:"\xB7"}):null,Xe&&ge!==void 0?(0,_.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:ge.dot?t("branch.worktreeDirty"):void 0,children:[ge.additions>0?(0,_.jsxs)("span",{className:"gx-branch-add",children:["+",ge.additions]}):null,ge.deletions>0?(0,_.jsxs)("span",{className:"gx-branch-del",children:["\u2212",ge.deletions]}):null,ge.dot?(0,_.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}):null,(0,_.jsx)(me,{className:"gx-branch-chevron"})]}),i?Q.createPortal===void 0?K:Q.createPortal(K,document.body):null]})}return n}function ar(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function wt(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function kt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function Ct(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function sr(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var qi={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function Ze(e){return qi[e]}var cr={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function ji(e,t){return(cr[e]??0)>=(cr[t]??0)?e:t}function lr(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function Qt(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function Ui(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:ji(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let s=i[0];if(s==="1"){let c=i.slice(2),u=c.slice(0,2),d=Qt(c,7);d!==""&&r({path:d,status:lr(u),staged:u[0]!==".",isDirectory:!1})}else if(s==="2"){let c=i.slice(2),u=c.slice(0,2),d=Qt(c,8),h=t[o+1]??"";d!==""&&h!==""&&(o+=1,r({path:d,status:lr(u),staged:u[0]!==".",isDirectory:!1,origPath:h}))}else if(s==="u"){let c=i.slice(2),u=Qt(c,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(s==="?"){let c=i.slice(2);if(c==="")continue;let u=c.endsWith("/");r({path:u?c.slice(0,-1):c,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function Yi(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function Zt(e){let t=new Map;for(let n of e){let r=Yi(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function at(e){return Zt(Ui(e))}function en(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let s=Math.floor(i/7);if(s<5)return`${s}w`;let c=Math.floor(i/30);return c<12?`${c}mo`:`${Math.floor(i/365)}y`}function St(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:en(e.time,t)}}function Tt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function Rt(e,t,n,r){if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.(n,r);let o=e.openViewOrSwitch(n,r);if(o.focused)return e.viewFocus?.take?.(n),!0;if(o.opened)return!0;e.viewFocus?.take?.(n)}return e.views?.open(t,n,r)===!0||e.openView?.(n,r)===!0}function tn(e){let t=typeof e=="string"?e.trim().toLowerCase():"";return t===""?void 0:t}function Ji(e,t,n=1){let r=tn(e);if(r===void 0||typeof t!="string")return;let o=t.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(o==="")return;let i=Number.isFinite(n)&&n>0?Math.floor(n):1;return{reviewFocus:`commit:${r}:${o}`,fsFocus:`git:${r}:${String(i)}:${o}`}}function dr({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=Ji(n,r,o);i!==void 0&&(Rt(e,t,"review-map",i.reviewFocus)||Rt(e,t,"fs-explorer",i.fsFocus)||e.viewFocus?.request?.("fs-explorer",i.fsFocus))}}function ur({seam:e,sessionId:t}){return n=>{let r=tn(n);if(r===void 0)return;let o=`compare:${r}:HEAD`;Rt(e,t,"pr-explorer",o)||e.viewFocus?.request?.("pr-explorer",o)}}function mr({seam:e,sessionId:t}){return n=>{let r=tn(n);if(r===void 0||!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;Rt(e,t,"review-map",o)||e.viewFocus?.request?.("review-map",o)}}var Xi=/^commit:([0-9a-f]{4,64})$/iu;function fr(e){if(e===void 0)return;let t=Xi.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var hr=24;function Mt(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),s=Math.max(0,e.length-i-o*2),c=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(c,0),s),d=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,d),startIndex:u,endIndex:d}}function pr(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return ar({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function gr(e){let t=[],n=[],r=[],o=0,i=[],s=()=>r.length===0?o++:(r.sort((h,f)=>h-f),r.shift()??o++),c=d=>{d!==null&&!r.includes(d)&&r.push(d)},u=()=>{let d=t.indexOf(null);return d>=0?d:(t.push(null),n.push(null),t.length-1)};for(let d of e){let h=[...t],f=[...n],a=h.indexOf(d.hash),m=a>=0;m||(a=u());let v=m?n[a]??null:null;v===null&&(v=s(),n[a]=v);for(let y=0;y<h.length;y+=1)y!==a&&h[y]===d.hash&&(c(n[y]??null),t[y]=null,n[y]=null);let O=d.parents[0];O===void 0?(c(n[a]??null),t[a]=null,n[a]=null):(t[a]=O,n[a]=v);let B=[];for(let y=1;y<d.parents.length;y+=1){let E=d.parents[y];if(E===void 0)continue;let T=t.indexOf(E);T<0&&(T=u(),t[T]=E),n[T]===null&&(n[T]=s()),B.push(T)}let N=[];for(let y=0;y<h.length;y+=1){let E=h[y];if(E===null)continue;let T=f[y]??v;E===d.hash?N.push({kind:"into",from:y,to:a,color:T}):N.push({kind:"pass",from:y,to:y,color:T})}O!==void 0&&N.push({kind:"out",from:a,to:a,color:n[a]??v});for(let y of B)N.push({kind:"out",from:a,to:y,color:n[y]??v});for(i.push({lane:a,color:v,merge:d.parents.length>=2,segments:N});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function br(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function ze(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function yr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function xr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function vr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),s=e.right+r;s>i&&(s=e.left-t.width-r,s<o&&(s=Math.min(i,Math.max(o,e.left))));let c=Math.max(o,n.height-t.height-o),u=e.bottom+r,d=e.top-t.height-r,h;return u<=c?h=Math.max(o,u):d>=o?h=d:h=Math.min(c,Math.max(o,e.top)),{left:s,top:h}}var wr="dsh-git-explorer-styles",Qi=`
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
/* A collapsed left column leaves the two-track split behind: the rail sizes
   itself and the reading column takes the rest. */
.gx-body[data-sidebar="collapsed"] { grid-template-columns: auto minmax(0, 1fr); }
/* The strip the changes column leaves behind when it is collapsed. It exists
   to keep the expand button at the edge the collapse button sat on, and
   nothing else. */
.gx-sidebar-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 3px;
}
/* Header-parked affordances (the sidebar collapse button) keep the filter's
   neighbourhood: one gesture from the column they act on. */
.gx-pane-actions { display: inline-flex; align-items: center; gap: 4px; flex: none; }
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
/* The shared resize adapter marks the active axis on body so every migrated
   separator keeps text selection and cursor feedback consistent. */
body.dsh-resize-dragging { -webkit-user-select: none; user-select: none; }
body.dsh-resize-dragging.dsh-resize-x { cursor: col-resize; }
body.dsh-resize-dragging.dsh-resize-y { cursor: row-resize; }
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
/* Upstream drift sits between the name and the worktree reading: commit counts
   in parentheses, then the net line pair. The separator only appears when a
   line delta and a dirty worktree would otherwise form two bare number groups. */
.gx-branch-diverge,
.gx-branch-delta,
.gx-branch-sep {
  flex: none;
  font-size: calc(var(--gx-fs) * 0.7857);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* Inline, not a flex row: the space between \u21935 and \u219110 is a real text node,
   so copying the trigger keeps the pair readable. */
.gx-branch-diverge {
  display: inline;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}
.gx-branch-delta {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}
.gx-branch-sep {
  display: inline-flex;
  align-items: baseline;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary, inherit));
}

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
  /* The collapsed rail follows the stack: a thin band above the reading
     column rather than a sliver beside it. */
  .gx-body[data-sidebar="collapsed"] { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
  .gx-sidebar-rail { flex-direction: row; padding: 2px 6px; }
  /* The author column leaves the row and the header together: dropping it from
     one template only would shift every later label off its cells. */
  .gx-author, .gx-colhead-author { display: none; }
  .gx-row, .gx-colhead {
    grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-hash, 68px);
  }
}
`;function kr(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${wr}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=wr,n.textContent=Qi,e.head.appendChild(n),()=>{n.remove()}}var Cr="lionad.git",Zi="@",nn=60;function ea(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=nn)return t;let n=t.slice(0,nn),r=n.lastIndexOf(" ");return`${(r>nn*.75?n.slice(0,r):n).trimEnd()}\u2026`}function ta(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function Rr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function na(e,t,n){return{hash:e.hash,subject:ea(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:ta(e.time),short:t}}function Sr(e,t,n=[]){let r=na(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:Rr(r),ref:JSON.stringify(r)}}function ra(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:Rr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function oa(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function Tr(e,t){let n={source:Cr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function Mr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function Er(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,s=i?.request,c=i?.take,u=t.openViewOrSwitch,d=t.currentSessionId;return{openView:typeof r=="function"?(h,f,a)=>r.call(n,h,f,a)===!0:typeof o=="function"?(h,f,a)=>o.call(t,f,a):void 0,requestFocus:typeof s=="function"?(h,f)=>{s.call(i,h,f)}:void 0,takeFocus:typeof c=="function"?h=>{c.call(i,h)}:void 0,openViewOrSwitch:typeof u=="function"?(h,f)=>u.call(t,h,f):void 0,currentSessionId:typeof d=="function"?()=>d.call(t):void 0}}function ia(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function aa(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function sa(e,t,n){let r=aa(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Te,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Te,i),e.openViewOrSwitch?.(Te)?.opened===!0?!0:(e.takeFocus?.(Te),!1)):e.openViewOrSwitch?.(Te,i)?.focused===!0}function ca(e=()=>({})){return{trigger:Zi,name:Cr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:oa,async serialize(t){return ra(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=ia(t)??o.currentSessionId?.();return sa(o,i,r)}catch{return!1}}}}function la(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function Ar(e,t){let n=ca(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],s=>{s.effect(()=>(r=s.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let s=e.get?.("inputTriggers");if(la(s))return r=s.registerSource(n),i}catch{}return i}var g=require("react");function Pr(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let n=Math.abs(e);if(n===0)return 0;let r=n<=t?n/t/(1+n/t):1/(1+t/n),o=t*r;return(!Number.isFinite(o)||o>=t)&&(o=da(t)),e<0?-o:o}function Lr(e){switch(e){case"pane":return 16;case"column":return 8;case"height":return 12}}function da(e){let t=e*(1-Number.EPSILON);return t<e?t:e>Number.MIN_VALUE?e-Number.MIN_VALUE:0}var ua={value:0,elastic:0,overdraft:0};function Hr(e){let t=null;return{move(n){if(t!==null)return{...ua};let r=Nr(n,e.bounds),o=n-r;return{value:r,overdraft:o,elastic:Pr(o,e.limit??16)}},finish(n){return t!==null||(t=ma(n,e.base)?{kind:"restore"}:{kind:"commit",value:Nr(n,e.bounds)}),t},cancel(){return t!==null||(t={kind:"cancel"}),t}}}function ma(e,t){return Math.round(e)===Math.round(t)}function Nr(e,t){return Math.min(Math.max(e,t.min),t.max)}function Ir(e,t,n){if(t)return null;switch(e){case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};case"ArrowLeft":return n==="x"?{kind:"nudge",delta:-16}:null;case"ArrowRight":return n==="x"?{kind:"nudge",delta:16}:null;case"ArrowUp":return n==="y"?{kind:"nudge",delta:-16}:null;case"ArrowDown":return n==="y"?{kind:"nudge",delta:16}:null;default:return null}}var rn="data-dsh-resize-handle",fa=`
[data-dsh-resize-handle]{--dsh-resize-elastic:0px;}
[data-dsh-resize-handle][data-dsh-resize-axis="x"]{transform:translate3d(var(--dsh-resize-elastic),0,0);}
[data-dsh-resize-handle][data-dsh-resize-axis="y"]{transform:translate3d(0,var(--dsh-resize-elastic),0);}
@media (prefers-reduced-motion: reduce){[data-dsh-resize-handle]{transform:none !important;}}
@media print{[data-dsh-resize-handle]{transform:none !important;}}
`,Et=Symbol.for("dsh-resize.style-references");function Fr(e){let t=e.head.querySelector("style[data-dsh-resize-style]");t===null&&(t=e.createElement("style"),t.setAttribute("data-dsh-resize-style",""),t.textContent=fa,e.head.append(t));let n=t;n[Et]=(n[Et]??0)+1;let r=!1;return()=>{if(r)return;r=!0;let o=(n[Et]??1)-1;n[Et]=o,o===0&&n.remove()}}var Pt=new WeakMap,on="--dsh-resize-elastic",ha="(prefers-reduced-motion: reduce)",pa=220;function st(e){let t=e.pointerId;return typeof t=="number"?t:null}function Dr(e,t){return Math.min(Math.max(e,t.min),t.max)}function an(e,t){return t==="x"?e.clientX:e.clientY}function At(e,t,n=16){if(e!==null&&typeof e.requestAnimationFrame=="function"){let o=e.requestAnimationFrame(t);return{cancel:()=>{typeof e.cancelAnimationFrame=="function"&&e.cancelAnimationFrame(o)}}}let r=setTimeout(()=>t(zr(e)),n);return{cancel:()=>clearTimeout(r)}}function zr(e){return e!==null&&typeof e.performance?.now=="function"?e.performance.now():Date.now()}function ga(e,t){let n=Pt.get(e);n===void 0&&(n={total:0,x:0,y:0},Pt.set(e,n)),n.total+=1,n[t]+=1,e.body?.classList.add("dsh-resize-dragging",`dsh-resize-${t}`)}function Br(e,t){let n=Pt.get(e);if(n===void 0)return;n.total=Math.max(0,n.total-1),n[t]=Math.max(0,n[t]-1);let r=e.body;n.total===0&&r?.classList.remove("dsh-resize-dragging"),n[t]===0&&r?.classList.remove(`dsh-resize-${t}`),n.total===0&&Pt.delete(e)}function ct(e,t){let n=e.ownerDocument,r=n.defaultView,o=Fr(n),i=null,s=null,c=null,u=null,d=null,h=0,f=!1;e.setAttribute(rn,""),e.setAttribute("data-dsh-resize-axis",t.axis),e.setAttribute("role","separator"),e.setAttribute("aria-orientation",t.axis==="x"?"vertical":"horizontal"),e.setAttribute("aria-label",t.label),y();function a(){if(r===null||typeof r.matchMedia!="function")return!1;try{return r.matchMedia(ha).matches}catch{return!1}}function m(p){let x=a()?0:p;if(h=x,t.onElastic!==void 0){t.onElastic(x);return}e.style.setProperty(on,`${x}px`)}function v(){u?.cancel(),u=null,h=0,t.onElastic?.(0),e.style.setProperty(on,"0px")}function O(){u?.cancel(),u=null,(h!==0||e.style.getPropertyValue(on)!=="")&&m(0)}function B(){let p=h;if(p===0||a()){m(0);return}u?.cancel();let x=zr(r),z,w=q=>{if(u!==z)return;let ne=Math.min(1,Math.max(0,(q-x)/pa));if(ne>=1){u=null,m(0);return}m(p*(1-ne)**3),z=At(r,w),u=z};z=At(r,w),u=z}function N(){let p=t.bounds();return{min:t.valuemin??p.min,max:t.valuemax??p.max}}function y(){let p=N();e.setAttribute("aria-valuemin",String(p.min)),e.setAttribute("aria-valuemax",String(p.max)),T(void 0,p)}function E(){f||d!==null||(d=At(r,()=>{d=null,f||y()},0))}function T(p,x=N()){let z=p===void 0?i?.previewValue??t.value():p;e.setAttribute("aria-valuenow",String(Dr(z??t.measure(),x)))}function ie(p,x){return p.base+p.direction*(x-p.startPosition)}function J(p,x){let z=ie(p,x),w=p.session.move(z);p.previewValue=w.value,T(w.value),t.preview(w.value),m(w.elastic*p.direction)}function V(){c?.cancel(),c=null,s=null}function Q(){let p=i,x=s;s=null,!(p===null||x===null)&&J(p,x)}function se(p){if(typeof e.releasePointerCapture=="function")try{e.releasePointerCapture(p.pointerId)}catch{}}function X(p){let x=i;if(x===null||st(p)!==x.pointerId)return;V();let z=an(p,x.axis);J(x,z);let w=x.session.finish(ie(x,z));i=null,Br(n,x.axis),se(x),w.kind==="commit"?(t.commit(w.value),T(w.value)):(t.restore(),T()),E(),B()}function me(p){let x=i;x!==null&&(V(),i=null,x.session.cancel(),Br(n,x.axis),se(x),t.restore(),T(),E(),p&&B())}function l(p){if(f||p.button!==0||i!==null||t.disabled?.()===!0)return;let x=st(p);if(x===null||(p.preventDefault(),typeof e.setPointerCapture!="function"))return;try{e.setPointerCapture(x)}catch{return}O();let z=t.measure(),w=t.value(),q=t.bounds(),ne=z===0?w??q.min:z;i={pointerId:x,startPosition:an(p,t.axis),base:ne,direction:t.direction??1,axis:t.axis,previewValue:null,session:Hr({base:ne,rest:w,bounds:q,limit:t.limit??Lr("pane")})},ga(n,t.axis)}function H(p){let x=i;if(x===null||st(p)!==x.pointerId||(s=an(p,x.axis),c!==null))return;let z;z=At(r,()=>{c===z&&(c=null,Q())}),c=z}function I(p){X(p)}function F(p){let x=i;x===null||st(p)!==x.pointerId||me(!0)}function pe(p){let x=i;x===null||st(p)!==x.pointerId||me(!0)}function M(p){f||i===null||p.key!=="Escape"||(p.preventDefault(),p.stopPropagation(),me(!0))}function D(p){if(f||p.isComposing||p.keyCode===229||i!==null)return;let x=p.altKey||p.ctrlKey||p.metaKey||p.shiftKey,z=Ir(p.key,x,t.axis);if(z===null)return;if(p.preventDefault(),p.stopPropagation(),z.kind==="reset"){t.onReset?.(),T(),E();return}let w=t.bounds(),q=t.direction??1,ne=z.kind==="min"?q===1?w.min:w.max:z.kind==="max"?q===1?w.max:w.min:Dr(t.measure()+z.delta*q,w);t.commit(ne),T(ne),E()}function G(){f||(t.onReset?.(),T(),E())}return e.addEventListener("pointerenter",y),e.addEventListener("focus",y),e.addEventListener("pointerdown",l),e.addEventListener("pointermove",H),e.addEventListener("pointerup",I),e.addEventListener("pointercancel",F),e.addEventListener("lostpointercapture",pe),e.addEventListener("keydown",D),e.addEventListener("dblclick",G),r?.addEventListener("keydown",M,!0),r?.addEventListener("resize",y),()=>{f||(f=!0,e.removeEventListener("pointerenter",y),e.removeEventListener("focus",y),e.removeEventListener("pointerdown",l),e.removeEventListener("pointermove",H),e.removeEventListener("pointerup",I),e.removeEventListener("pointercancel",F),e.removeEventListener("lostpointercapture",pe),e.removeEventListener("keydown",D),e.removeEventListener("dblclick",G),r?.removeEventListener("keydown",M,!0),r?.removeEventListener("resize",y),d?.cancel(),d=null,V(),i!==null&&me(!1),O(),v(),e.removeAttribute(rn),e.removeAttribute("data-dsh-resize-axis"),o())}}var ue=require("react");function Gr(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(s=>s.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var ae=require("react/jsx-runtime");function je(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function ba(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function ya(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function xa(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function va({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ae.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ae.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function Wr({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:s,actions:c}){let u=(0,ue.useRef)(null),d=(0,ue.useRef)(null),[h,f]=(0,ue.useState)(()=>s?.query??""),a=(0,ue.useMemo)(()=>Gr(e,h),[e,h]),m=(0,ue.useMemo)(()=>ba(a),[a]),v=(0,ue.useMemo)(()=>m.map(je),[m]),O=e.reduce((l,H)=>l+H.files.length,0),B=(0,ue.useMemo)(()=>a.reduce((l,H)=>l+H.files.length,0),[a]),N=h.trim()!=="",[y,E]=(0,ue.useState)(()=>s?.cursor),T=(0,ue.useMemo)(()=>y===void 0?-1:v.indexOf(y),[y,v]),ie=(0,ue.useCallback)(l=>{s!==void 0&&(l===void 0?delete s.cursor:s.cursor=l),E(l)},[s]),J=(0,ue.useRef)(0);(0,ue.useEffect)(()=>{T>=0&&(J.current=T)},[T]);let V=(0,ue.useRef)(m);V.current=m;let Q=(0,ue.useRef)(!1);(0,ue.useEffect)(()=>{if(!o||Q.current)return;if(Q.current=!0,i(),T>=0){xa(d.current,T);return}ya(u.current);let l=V.current.find(H=>H.kind==="file");l!==void 0&&ie(je(l))},[o,T,i]);let se=(0,ue.useRef)(s?.scrollTop);(0,ue.useEffect)(()=>{let l=d.current,H=se.current;l===null||H===void 0||(se.current=void 0,l.scrollTop=H)},[]),(0,ue.useEffect)(()=>{if(y===void 0||T>=0||m.length===0)return;let l=m[Math.min(J.current,m.length-1)];l!==void 0&&ie(je(l))},[T,y,m]);let X=(0,ue.useCallback)(l=>{let H=v[l];H!==void 0&&(ie(H),d.current?.focus({preventScroll:!0}))},[v]);(0,ue.useEffect)(()=>{if(T<0)return;d.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[T,y]);let me=(0,ue.useCallback)(l=>{let H=kt({key:l.key,composing:l.nativeEvent.isComposing,alt:l.altKey,ctrl:l.ctrlKey,meta:l.metaKey,shift:l.shiftKey});if(H===null)return;if(l.preventDefault(),H==="activate"){let D=T<0?void 0:m[T];D?.kind==="file"&&!D.file.isDirectory&&r(D.file.path,1);return}let I=d.current?.clientHeight??480,pe=d.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,M=Ct(T<0?void 0:T,H,m.length,wt(I,pe));M!==void 0&&X(M)},[T,X,r,m]);return(0,ae.jsxs)("section",{ref:u,className:"gx-pane","data-testid":"git-changes",children:[(0,ae.jsxs)("header",{className:"gx-pane-head",children:[(0,ae.jsx)("span",{children:n("changes.title")}),(0,ae.jsx)("span",{className:"gx-count",children:N?`${String(B)} / ${String(O)}`:O}),(0,ae.jsx)("span",{className:"gx-spacer"}),(0,ae.jsx)("input",{className:"gx-filter",type:"search",value:h,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:l=>{let H=l.currentTarget.value;s!==void 0&&(H===""?delete s.query:s.query=H),f(H)}}),c===void 0?null:(0,ae.jsx)("span",{className:"gx-pane-actions",children:c})]}),(0,ae.jsx)("div",{className:"gx-scroll",ref:d,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"bare",onKeyDown:me,onScroll:l=>{s!==void 0&&(s.scrollTop=l.currentTarget.scrollTop)},children:O===0?(0,ae.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,ae.jsx)("strong",{children:n("changes.empty")})}):m.length===0?(0,ae.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,ae.jsx)("strong",{children:n("changes.noMatch")})}):m.map(l=>l.kind==="group"?(0,ae.jsxs)("div",{className:"gx-group-head","data-cursor":je(l)===y?"true":"false",children:[(0,ae.jsx)("span",{className:"gx-group-dir",children:l.dir===""?n("changes.root"):l.dir}),(0,ae.jsx)("span",{className:"gx-count",children:l.count})]},je(l)):(0,ae.jsxs)("button",{type:"button",className:"gx-file","data-status":l.file.status,"data-directory":l.file.isDirectory?"true":"false","data-renamed":l.file.origPath===void 0?"false":"true","data-cursor":je(l)===y?"true":"false","data-testid":"git-change-file",title:l.file.isDirectory?`${n(`status.${l.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${l.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{ie(je(l)),d.current?.focus({preventScroll:!0}),l.file.isDirectory||r(l.file.path,1)},children:[(0,ae.jsx)("span",{className:"gx-badge","data-status":l.file.status,children:Ze(l.file.status)}),(0,ae.jsxs)("span",{className:"gx-file-name",children:[ze(l.file.path),l.file.origPath===void 0?null:(0,ae.jsx)("span",{className:"gx-file-orig",children:ze(l.file.origPath)})]}),(0,ae.jsx)("span",{className:"gx-file-stats",children:(0,ae.jsx)(va,{stat:t.get(l.file.path)})})]},je(l)))})]})}var ce=require("react"),Or=require("react-dom");var S=require("react/jsx-runtime"),wa=200,ka=40,Ca=24,Ra=7;function Sa({additions:e,deletions:t}){return e===null&&t===null?(0,S.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,S.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Ta(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function Ma({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,S.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,S.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,S.jsx)("strong",{children:t("preview.unavailable")}),(0,S.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,S.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,S.jsx)("strong",{children:t("preview.unavailable")}),(0,S.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,S.jsxs)(S.Fragment,{children:[r.text===""?(0,S.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,S.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,S.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,S.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function Ea({preview:e,hash:t,t:n}){let r=(0,ce.useRef)(null),o=(0,ce.useRef)(null),[i,s]=(0,ce.useState)(null),[c,u]=(0,ce.useState)(!1);return(0,ce.useLayoutEffect)(()=>{let d=r.current;if(d===null)return;let h=d.getBoundingClientRect();s(vr(e.anchor,{width:h.width,height:h.height},{width:window.innerWidth,height:window.innerHeight}));let f=o.current;u(f!==null&&f.scrollHeight>f.clientHeight+1)},[e]),typeof document>"u"?null:(0,Or.createPortal)((0,S.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":c?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,S.jsxs)("div",{className:"gx-preview-head",children:[(0,S.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:Ze(e.file.status)}),(0,S.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:ze(e.file.path)}),(0,S.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,Ra)} \xB7 ${n("preview.revision")}`})]}),(0,S.jsx)("div",{className:"gx-preview-body",children:(0,S.jsx)(Ma,{preview:e,t:n,textRef:o})})]}),document.body)}function _r({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:s,onReviewCommit:c,refs:u,inputActions:d,phase:h,sourceAvailable:f,onReference:a}){let[m,v]=(0,ce.useState)({kind:"idle"}),[O,B]=(0,ce.useState)(0),N=(0,ce.useRef)(new Map),y=(0,ce.useRef)(!1),[E,T]=(0,ce.useState)({kind:"idle"}),ie=(0,ce.useRef)(xr(Ca)),J=(0,ce.useRef)(void 0),V=(0,ce.useRef)(void 0),Q=(0,ce.useRef)(void 0),se=(0,ce.useRef)(null),X=(0,ce.useCallback)(()=>{J.current=void 0,V.current!==void 0&&(window.clearTimeout(V.current),V.current=void 0),Q.current?.abort(),Q.current=void 0,T(M=>M.kind==="idle"?M:{kind:"idle"})},[]),me=(0,ce.useCallback)((M,D)=>{if(X(),t===void 0)return;let G=D.getBoundingClientRect(),p={left:G.left,top:G.top,right:G.right,bottom:G.bottom},x=yr(t,M.path);J.current=x,V.current=window.setTimeout(()=>{if(V.current=void 0,J.current!==x)return;let z=ie.current.get(x);if(z!==void 0){T({kind:"ready",file:M,anchor:p,page:z});return}if(e===void 0||n===void 0||typeof n.show!="function"){T({kind:"unavailable",file:M,anchor:p,message:r("preview.noService")});return}let w=new AbortController;Q.current=w,T({kind:"loading",file:M,anchor:p}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:M.path,offset:1,limit:ka},w.signal)).then(q=>{if(w.signal.aborted||J.current!==x)return;let ne=Le(q);if(!ne.ok){T({kind:"unavailable",file:M,anchor:p,message:ne.message});return}let be=ne.result;if(!be.ok){T({kind:"unavailable",file:M,anchor:p,message:Ta(be.error.code,be.error.message,r)});return}ie.current.set(x,be.page),T({kind:"ready",file:M,anchor:p,page:be.page})}).catch(q=>{w.signal.aborted||J.current!==x||T({kind:"unavailable",file:M,anchor:p,message:Ie(q)})}).finally(()=>{Q.current===w&&(Q.current=void 0)})},wa)},[X,t,n,e,r]);(0,ce.useEffect)(()=>{if(t===void 0){v({kind:"idle"});return}let M=N.current.get(t);if(M!==void 0){v({kind:"ready",detail:M});return}if(n===void 0||e===void 0){v({kind:"failed",message:r("state.noService.description")});return}let D=!0;return v({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(G=>{if(!D)return;let p=Le(G);if(!p.ok){v({kind:"failed",message:p.message});return}let x=p.result;x.ok?(N.current.set(t,x.detail),v({kind:"ready",detail:x.detail})):v({kind:"failed",message:x.error.message===""?x.error.code:x.error.message})}).catch(G=>{D&&v({kind:"failed",message:Ie(G)})}),()=>{D=!1}},[t,n,e,O,r]),(0,ce.useEffect)(()=>{if(E.kind==="idle")return;let M=D=>{D.key==="Escape"&&X()};return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[E.kind,X]),(0,ce.useEffect)(()=>{let M=se.current;if(M===null)return;let D=()=>X();return M.addEventListener("scroll",D,{passive:!0}),()=>M.removeEventListener("scroll",D)},[X]),(0,ce.useEffect)(()=>{X()},[t,O,e,n,X]),(0,ce.useEffect)(()=>()=>{J.current=void 0,V.current!==void 0&&window.clearTimeout(V.current),Q.current?.abort()},[]);let l=St(m.kind==="ready"?m.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),H=Mr({sessionId:e,hasComposer:d!==void 0&&typeof d.captureInsertion=="function",phase:h,sourceAvailable:f===!0}),I=H.enabled&&m.kind==="ready"&&a!==void 0,F=H.enabled?m.kind==="ready"?void 0:r("detail.empty"):r(H.reasonKey),pe=()=>{if(!(!I||y.current||m.kind!=="ready"||a===void 0)){y.current=!0;try{a(Sr(m.detail,l.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{y.current=!1}}};return(0,S.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,S.jsxs)("header",{className:"gx-detail-head",children:[(0,S.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,S.jsx)("span",{className:"gx-hash",children:l.shortHash}),(0,S.jsx)("span",{className:"gx-spacer",style:{flex:1}}),s===void 0||t===void 0?null:(0,S.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>s(t),children:r("compare.action")}),c===void 0||t===void 0?null:(0,S.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>c(t),children:r("review.action")}),(0,S.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!I,"aria-disabled":!I,title:F??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:pe,children:r("reference.action")})]}),(0,S.jsx)("div",{className:"gx-detail-body",ref:se,children:m.kind==="idle"?(0,S.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):m.kind==="loading"?(0,S.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):m.kind==="failed"?(0,S.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,S.jsx)("strong",{children:r("detail.failed")}),(0,S.jsx)("span",{children:m.message}),(0,S.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>B(M=>M+1),children:r("action.retry")})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("div",{className:"gx-detail-subject",children:m.detail.subject}),(0,S.jsxs)("div",{className:"gx-detail-meta",children:[(0,S.jsx)("span",{className:"gx-author",children:m.detail.author}),(0,S.jsx)("span",{children:l.relative}),(0,S.jsx)("span",{title:new Date(m.detail.time*1e3).toLocaleString(),children:new Date(m.detail.time*1e3).toLocaleDateString()})]}),(0,S.jsxs)("div",{className:"gx-parents",children:[(0,S.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),m.detail.parents.length===0?(0,S.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):m.detail.parents.map(M=>(0,S.jsx)("button",{type:"button",className:"gx-parent",title:M,onClick:()=>o(M),children:M.slice(0,7)},M))]}),m.detail.body===""?null:(0,S.jsx)("pre",{className:"gx-body-text",children:m.detail.body}),(0,S.jsxs)("div",{className:"gx-detail-files",children:[(0,S.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(m.detail.files.length)}`}),m.detail.files.length===0?(0,S.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):Zt(m.detail.files).map(M=>(0,S.jsxs)("div",{className:"gx-detail-group",children:[(0,S.jsx)("div",{className:"gx-detail-dir",children:M.dir===""?r("changes.root"):M.dir}),M.files.map(D=>(0,S.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:D.path,onClick:()=>i?.(D.path),onMouseEnter:G=>me(D,G.currentTarget),onMouseLeave:X,children:[(0,S.jsx)("span",{className:"gx-badge","data-status":D.status,children:Ze(D.status)}),(0,S.jsxs)("span",{className:"gx-file-name",children:[ze(D.path),D.origPath===void 0?null:(0,S.jsx)("span",{className:"gx-file-orig",children:ze(D.origPath)})]}),(0,S.jsx)("span",{className:"gx-file-stats",children:(0,S.jsx)(Sa,{additions:D.additions,deletions:D.deletions})})]},D.path))]},M.dir===""?".":M.dir))]})]})}),E.kind==="idle"?null:(0,S.jsx)(Ea,{preview:E,hash:t??"",t:r})]})}var le=require("react/jsx-runtime");function Aa(e,t){let n=0,r=0,o=0;for(let i of e)for(let s of i.files){let c=t.get(s.path);c!==void 0&&(n+=c.additions??0,r+=c.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function $r({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((s,c)=>s+c.files.length,0),i=Aa(e,t);return(0,le.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,le.jsxs)("header",{className:"gx-detail-head",children:[(0,le.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,le.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,le.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,le.jsxs)("span",{className:"gx-detail-stats",children:[(0,le.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,le.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,le.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,le.jsxs)("div",{className:"gx-detail-group",children:[(0,le.jsxs)("div",{className:"gx-group-head",children:[(0,le.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,le.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(c=>(0,le.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},children:[(0,le.jsx)("span",{className:"gx-badge","data-status":c.status,children:Ze(c.status)}),(0,le.jsxs)("span",{className:"gx-file-name",children:[ze(c.path),c.origPath===void 0?null:(0,le.jsx)("span",{className:"gx-file-orig",children:ze(c.origPath)})]}),(0,le.jsx)("span",{className:"gx-file-stats",children:(0,le.jsx)(Pa,{stat:t.get(c.path)})})]},c.path))]},s.dir))})]})}function Pa({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,le.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,le.jsxs)(le.Fragment,{children:[(0,le.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,le.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var Y=require("react");function La(e){return e==="delete-tag"||e==="rename-branch"||e==="delete-branch"}var Na=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function rt(e){return Na.test(e)}function Vr(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function qr(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!0}:{},...e==="reset"?{resetMode:"soft"}:{}}}function jr(e,t,n){return{kind:e,target:n,ref:t,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Ur(e,t){return{kind:"checkout",target:t,ref:e,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Yr(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function Ha(e,t,n,r){if(!rt(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return e.ref!==void 0&&e.ref.kind==="tag"?{ok:!0,request:{sessionId:t,operation:"checkout-tag",name:e.ref.name}}:{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return Da(e,t,n);if(e.kind==="cherry-pick")return Kr(e,"cherry-pick",t);if(e.kind==="revert")return Kr(e,"revert",t);if(e.kind==="reset")return Ia(e,t,n,r);if(La(e.kind))return Fa(e,t,n,r);let o=Vr(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function Ia(e,t,n,r){let o=n!==void 0&&rt(n)?{expectedHead:n}:{},i=e.resetMode??"soft",s=sn(e,r);return s!==null?{ok:!1,issue:s}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function sn(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function Fa(e,t,n,r){let o=e.ref;if(o===void 0)return{ok:!1,issue:"refMissing"};let i=cn(e,r);if(i!==null)return{ok:!1,issue:i};let s=n!==void 0&&rt(n)?{expectedHead:n}:{};if(e.kind==="delete-tag")return{ok:!0,request:{sessionId:t,operation:"delete-tag",hash:e.target.hash,name:o.name,...s}};if(e.kind==="delete-branch")return{ok:!0,request:{sessionId:t,operation:"delete-branch",hash:e.target.hash,name:o.name,...s}};let c=Vr(e.name);return c!==null?{ok:!1,issue:c}:{ok:!0,request:{sessionId:t,operation:"rename-branch",hash:e.target.hash,from:o.name,name:e.name,...s}}}function cn(e,t){if(e.kind!=="delete-branch")return null;let n=e.ref;return n===void 0?"refMissing":t==null||t===""?null:n.name===t?"branchCurrent":null}function Da(e,t,n){let r=n!==void 0&&rt(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward!==!1,...r}}}function Kr(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function Jr(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=Ha(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function Lt(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function Xr(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function Qr(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function Zr(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var Se="uncommitted",Nt={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},ke={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"},Ce={checkoutTag:"ref.checkoutTag",deleteTag:"ref.deleteTag",copyTag:"ref.copyTag",checkoutBranch:"ref.checkoutBranch",renameBranch:"ref.renameBranch",deleteBranch:"ref.deleteBranch",copyBranch:"ref.copyBranch",copyRemote:"ref.copyRemote"};function ln(e){if(!(e===void 0||e.hash===Se))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function eo(e,t,n={}){if(e===void 0)return[];let r=[{id:Nt.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Nt.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!rt(e.hash),s=i?t("commit.menu.disabled.hash"):void 0,c=(u,d,h="create")=>({id:u,label:d,group:h,...i?{disabled:!0,reason:s}:{}});return o.push(c(ke.addTag,t("commit.menu.addTag"))),o.push(c(ke.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(c(ke.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(c(ke.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(c(ke.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(c(ke.merge,t("commit.menu.merge"),"integrate")),o.push(c(ke.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(c(ke.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function to(e){if(e===ke.checkout)return"checkout";if(e===ke.addTag)return"add-tag";if(e===ke.createBranch)return"create-branch";if(e===ke.cherryPick)return"cherry-pick";if(e===ke.revert)return"revert";if(e===ke.merge)return"merge";if(e===ke.rebase)return"rebase";if(e===ke.reset)return"reset"}function no(e,t){if(t===Nt.copyHash)return e.hash;if(t===Nt.copySubject)return e.subject}function ro(e){if(!(e===void 0||e.name===""))return{kind:e.kind,name:e.name,current:e.kind==="branch"&&e.head}}function oo(e,t,n={}){if(e===void 0)return[];let r=()=>n.canRun===!0?{}:{disabled:!0,reason:n.canRun===!1?t("ref.menu.disabled.noHost"):t("ref.menu.disabled.nextSlice")};switch(e.kind){case"tag":return[{id:Ce.checkoutTag,label:t("ref.menu.checkoutTag"),group:"ref",...r()},{id:Ce.deleteTag,label:t("ref.menu.deleteTag"),group:"ref",...r()},{id:Ce.copyTag,label:t("ref.menu.copyTag"),group:"copy"}];case"branch":return[{id:Ce.checkoutBranch,label:t("ref.menu.checkoutBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.currentBranch")}:r()},{id:Ce.renameBranch,label:t("ref.menu.renameBranch"),group:"ref",...r()},{id:Ce.deleteBranch,label:t("ref.menu.deleteBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.deleteCurrent")}:r()},{id:Ce.copyBranch,label:t("ref.menu.copyBranch"),group:"copy"}];case"remote":return[{id:Ce.copyRemote,label:t("ref.menu.copyRemote"),group:"copy"}]}}function Ba(e){if(e===Ce.deleteTag)return"delete-tag";if(e===Ce.renameBranch)return"rename-branch";if(e===Ce.deleteBranch)return"delete-branch"}function za(e,t){let n=Ba(e);if(n!==void 0&&t.kind!=="remote"&&n==="delete-tag"==(t.kind==="tag"))return{kind:n,ref:{kind:t.kind,name:t.name}}}function io(e,t){return e===Ce.checkoutTag?t.kind==="tag"?{kind:"checkout-tag",ref:{kind:"tag",name:t.name}}:void 0:e===Ce.checkoutBranch?t.kind==="branch"&&t.current!==!0?{kind:"checkout-branch",ref:{kind:"branch",name:t.name}}:void 0:za(e,t)}function ao(e,t){switch(e.kind){case"tag":return t===Ce.copyTag?e.name:void 0;case"branch":return t===Ce.copyBranch?e.name:void 0;case"remote":return t===Ce.copyRemote?e.name:void 0}}function so(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var lt=require("react/jsx-runtime");function co(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function lo({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,s=n/2,c=e.segments.map((u,d)=>{let h=i(u.from),f=i(u.to),a=u.kind==="pass"?`M ${String(h)} 0 L ${String(f)} ${String(n)}`:u.kind==="into"?`M ${String(h)} 0 C ${String(h)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(s)}`:`M ${String(h)} ${String(s)} C ${String(h)} ${String(n*.55)}, ${String(f)} ${String(n*.45)}, ${String(f)} ${String(n)}`;return(0,lt.jsx)("path",{d:a,fill:"none",stroke:co(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(d)}`)});return(0,lt.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[c,(0,lt.jsx)("circle",{cx:i(e.lane),cy:s,r:e.merge?4:3.2,fill:co(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var dn="git-explorer.leftColumnWidth";function Ga(e){return Math.min(560,Math.max(240,e))}function uo(e){if(e==null)return null;let t;try{t=e.getItem(dn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function mo(e,t){let n=Math.round(Ga(t));if(e!=null)try{e.setItem(dn,String(n))}catch{}return n}function fo(e){if(e!=null)try{e.removeItem(dn)}catch{}}var Ht=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],mn="git-explorer.historyColumns";var Ge={time:84,author:96,hash:68};function ho(e){return Ht.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function Wa(e,t){let n=ho(e);return Math.min(n.max,Math.max(n.min,t))}function un(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=ho(t);return n<r.min||n>r.max?null:n}function Oa(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function fn(e){if(e==null)return Ge;let t;try{t=e.getItem(mn)}catch{return Ge}if(t===null)return Ge;let n=Oa(t);return n===null?Ge:{time:un(n,"time")??Ge.time,author:un(n,"author")??Ge.author,hash:un(n,"hash")??Ge.hash}}function _a(e,t){if(e==null)return;let n={};for(let r of Ht){let o=t[r.id];o!==Ge[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(mn):e.setItem(mn,JSON.stringify(n))}catch{}}function hn(e,t,n){let r=Math.round(Wa(t,n)),o={...fn(e),[t]:r};return _a(e,o),o}var P=require("react/jsx-runtime");var $a=12;function Ka(e,t,n,r){if(e===void 0)return;if(e===Se)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function pn(e){return Math.min(116,Math.max(36,e*12))}function Va(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function po(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function qa(e,t){if(!(e.target instanceof Element))return;let n=e.target.closest("[data-ref-kind]");if(n===null)return;let r=n.dataset.refKind,o=n.dataset.refName;return t.find(i=>i.kind===r&&i.name===o)}function ja({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:s,head:c,cursor:u,onSelect:d,onOpenMenu:h,onOpenRefMenu:f}){return(0,P.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":s?"true":"false","data-head":c?"true":"false","data-cursor":u?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>d(e.hash),onContextMenu:a=>{let m=qa(a,e.refs),v=m===void 0?void 0:ro(m);if(v!==void 0&&f!==void 0){a.preventDefault(),a.stopPropagation(),f(v,a.clientX,a.clientY,a.currentTarget);return}h!==void 0&&(a.preventDefault(),a.stopPropagation(),h(a.clientX,a.clientY,a.currentTarget))},onKeyDown:a=>{if(h===void 0||!po(a))return;a.preventDefault(),a.stopPropagation();let m=a.currentTarget.getBoundingClientRect();h(m.left,m.bottom,a.currentTarget)},children:[n===void 0?(0,P.jsx)("span",{className:"gx-graph",style:{width:pn(r)}}):(0,P.jsx)(lo,{row:n,laneCount:r,height:o}),(0,P.jsxs)("span",{className:"gx-subject",children:[(0,P.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(a=>(0,P.jsxs)("span",{className:"gx-ref","data-kind":a.kind,"data-ref-kind":a.kind,"data-ref-name":a.name,children:[(0,P.jsx)("span",{className:"gx-ref-name",children:so(a.name)}),(0,P.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:a.name})]},`${a.kind}:${a.name}`))}),(0,P.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,P.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:en(e.time)}),(0,P.jsx)("span",{className:"gx-author",children:e.author}),(0,P.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function Ua({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:s,onSelect:c}){let u=pn(t),h=u/Math.max(1,t)/2,f=0,a=0,m=0;for(let v of e.groups)for(let O of v.files){let B=e.stats.get(O.path);B!==void 0&&(f+=B.additions??0,a+=B.deletions??0,m+=1)}return(0,P.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:s("uncommitted.hint"),onClick:c,children:[(0,P.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,P.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:h,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,P.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,P.jsx)("span",{className:"gx-subject-text",children:`${s("uncommitted.label")} (${String(e.fileCount)})`})}),(0,P.jsx)("span",{className:"gx-time",children:m===0?null:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("span",{className:"gx-add",children:`+${String(f)}`})," ",(0,P.jsx)("span",{className:"gx-del",children:`-${String(a)}`})]})}),(0,P.jsx)("span",{className:"gx-author"}),(0,P.jsx)("span",{className:"gx-hash"})]})}var Ya=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function Ja({spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:s}){let c=(0,Y.useRef)(null),u=(0,Y.useRef)({spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:s});u.current={spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:s};let d=(0,Y.useRef)(void 0),h=(0,Y.useRef)(null);if(h.current===null){let f=()=>u.current;h.current={axis:"x",direction:1,bounds:()=>({min:f().spec.min,max:f().spec.max}),measure:()=>(d.current=f().width,f().width),value:()=>f().width,preview:a=>{let m=f();m.onPreview(m.spec.id,a)},commit:a=>{let m=f();m.onCommit(m.spec.id,a),d.current=void 0},restore:()=>{let a=f();a.onPreview(a.spec.id,d.current===void 0?a.width:d.current),d.current=void 0},onReset:()=>{let a=f();a.onReset(a.spec.id),d.current=void 0},limit:8,get label(){return f().label},get valuemin(){return f().spec.min},get valuemax(){return f().spec.max}}}return(0,Y.useEffect)(()=>{let f=c.current,a=h.current;if(!(f===null||a===null))return ct(f,a)},[]),(0,P.jsx)("span",{ref:c,className:"gx-col-handle",title:r,tabIndex:0,"data-testid":`gx-col-handle-${e.id}`})}function Xa({widths:e,gutter:t,t:n,onPreview:r,onCommit:o,onReset:i}){let s=c=>Ht.find(u=>u.id===c);return(0,P.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:Ya.map(c=>{let u=c.id==="graph"||c.id==="subject"?void 0:s(c.id);return(0,P.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${c.id}`,children:[(0,P.jsx)("span",{className:"gx-colhead-label",children:n(c.key)}),u===void 0?null:(0,P.jsx)(Ja,{spec:u,width:e[u.id],label:`${n("history.col.resize")}: ${n(c.key)}`,hint:n("history.col.resizeHint"),onPreview:r,onCommit:o,onReset:i})]},c.id)})})}function go(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:s,loadingMore:c,loadError:u,searching:d,search:h,t:f,onSelect:a,onLoadMore:m,onSearch:v,onSelectUncommitted:O,onCommitMenu:B,onRefMenu:N,memory:y}=e,E=(0,Y.useRef)(null),[T,ie]=(0,Y.useState)(0),[J,V]=(0,Y.useState)(0),Q=(0,Y.useRef)(!1),[se]=(0,Y.useState)(()=>e.columnStorage===void 0?Va():e.columnStorage),[X,me]=(0,Y.useState)(()=>fn(se)),[l,H]=(0,Y.useState)(0),I=_n(hr),[F,pe]=(0,Y.useState)(void 0),M=e.workingTree,D=M!==void 0&&M.fileCount>0,G=D?1:0,p=t.length+G,x=r===void 0?-1:r===Se?D?0:-1:t.findIndex(R=>R.hash===r)+(D?1:0),z=F===void 0?void 0:F<G?Se:t[F-G]?.hash,w=(0,Y.useRef)(void 0),q=(0,Y.useCallback)(R=>{if(y!==void 0){let K=R===void 0?void 0:R<G?Se:t[R-G]?.hash;K===void 0?delete y.cursor:y.cursor=K}pe(R)},[y,t,G]),ne=(0,Y.useRef)(y?.cursor),be=(0,Y.useRef)(y?.scrollTop);(0,Y.useEffect)(()=>{if(ne.current===void 0)return;if(F!==void 0){ne.current=void 0;return}let R=Ka(ne.current,t,D,G);R!==void 0&&(ne.current=void 0,q(R))},[t,F,D,G]),(0,Y.useEffect)(()=>{let R=E.current,K=be.current;R===null||K===void 0||(be.current=void 0,R.scrollTop=K,ie(R.scrollTop))},[]),(0,Y.useEffect)(()=>{let R=E.current;if(R===null)return;let K=()=>{V(R.clientHeight),H(Math.max(0,R.offsetWidth-R.clientWidth))};if(K(),typeof ResizeObserver>"u")return;let A=new ResizeObserver(K);return A.observe(R),()=>A.disconnect()},[t.length]),(0,Y.useEffect)(()=>{c||(Q.current=!1)},[c]);let Pe=(0,Y.useCallback)(()=>{!s||c||Q.current||(Q.current=!0,m())},[s,c,m]),Ve=R=>{let K=R.currentTarget;ie(K.scrollTop),y!==void 0&&(y.scrollTop=K.scrollTop),K.scrollTop+K.clientHeight>=K.scrollHeight-160&&Pe()};(0,Y.useEffect)(()=>{let R=z;if(R===void 0)return;let K=R===Se?D?0:-1:t.findIndex(A=>A.hash===R)+G;K!==F&&K>=0?q(K):K<0&&q(void 0)},[t,F,z,D,G]),(0,Y.useEffect)(()=>{let R=w.current!==r;w.current=r,!(!R||F===void 0||r===void 0)&&x>=0&&x!==F&&q(x)},[r,t,F,x]),(0,Y.useEffect)(()=>{if(F===void 0)return;let R=E.current;if(R===null)return;let K=pr({scrollTop:R.scrollTop,viewport:R.clientHeight===0?480:R.clientHeight,rowHeight:I,index:F,rowCount:p});K!==R.scrollTop&&(R.scrollTop=K,ie(K),y!==void 0&&(y.scrollTop=K))},[F,p,I,y]),(0,Y.useEffect)(()=>{if(F===void 0)return;let R=F-G;R<0||!sr(R,t.length,$a)||Pe()},[F,t.length,Pe,G]);let ge=(0,Y.useCallback)(R=>{if(B!==void 0&&po(R)){let we=F??(x>=0?x:void 0);if(we===void 0||we<G)return;let Fe=t[we-G];if(Fe===void 0)return;let Oe=ln(Fe);if(Oe===void 0)return;R.preventDefault(),q(we);let Me=E.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(we)}"]`),Wt=Me?.getBoundingClientRect();B(Oe,{x:Wt?.left??0,y:Wt?.bottom??0},Me??R.currentTarget);return}let K=kt({key:R.key,composing:R.nativeEvent.isComposing,alt:R.altKey,ctrl:R.ctrlKey,meta:R.metaKey,shift:R.shiftKey});if(K===null)return;R.preventDefault();let A=F??(x>=0?x:void 0),re=Ct(A,K,p,wt(J===0?480:J,I));if(re===void 0)return;if(q(re),re===0&&D){O?.();return}let oe=t[re-G];oe!==void 0&&a(oe.hash)},[t,F,D,J,B,a,O,p,I,G,x]),te=Mt(Array.from({length:p},(R,K)=>K),{scrollTop:T,height:J===0?480:J,rowHeight:I}),ye=Math.max(1,br(n)),Ue=(0,Y.useCallback)((R,K)=>{me(A=>({...A,[R]:K}))},[]),tt=(0,Y.useCallback)((R,K)=>{me(hn(se,R,K))},[se]),nt=(0,Y.useCallback)(R=>{me(hn(se,R,Ge[R]))},[se]),Ye=(0,Y.useMemo)(()=>({"--gx-col-graph":`${String(pn(ye))}px`,"--gx-col-time":`${String(X.time)}px`,"--gx-col-author":`${String(X.author)}px`,"--gx-col-hash":`${String(X.hash)}px`,"--gx-row-h":`${String(I)}px`}),[ye,I,X]),Je=h.trim()!=="",Xe=Je?f("history.noMatch"):e.emptyTitle??f("history.empty"),Re=Je?void 0:e.emptyDescription;return(0,P.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:Ye,children:[(0,P.jsxs)("header",{className:"gx-pane-head",children:[(0,P.jsx)("span",{children:f("history.title")}),(0,P.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,P.jsx)("span",{className:"gx-spacer"}),(0,P.jsx)("input",{className:"gx-filter",type:"search",value:h,spellCheck:!1,placeholder:f("history.search"),"aria-label":f("history.search"),"data-testid":"gx-history-search",onChange:R=>v(R.currentTarget.value)})]}),t.length===0&&!(D&&!Je)?(0,P.jsxs)("div",{className:"gx-empty",children:[(0,P.jsx)("strong",{children:Xe}),Re===void 0?null:(0,P.jsx)("span",{children:Re}),e.onRetry===void 0?null:(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??f("action.retry")})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Xa,{widths:X,gutter:l,t:f,onPreview:Ue,onCommit:tt,onReset:nt}),(0,P.jsx)("div",{className:"gx-scroll",ref:E,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"bare",onScroll:Ve,onKeyDown:ge,children:(0,P.jsx)("div",{className:"gx-vlist",style:{height:p*I},children:te.rows.map(R=>{let K=R*I;if(R===0&&D&&M!==void 0)return(0,P.jsx)(Ua,{summary:M,laneCount:ye,rowHeight:I,top:K,selected:r===Se,cursor:F===0,t:f,onSelect:()=>{q(0),O?.()}},"uncommitted");let A=R-G,re=t[A];return re===void 0?null:(0,P.jsx)(ja,{commit:re,rowIndex:R,row:n[A],laneCount:ye,rowHeight:I,top:K,selected:re.hash===r,head:re.hash===o,cursor:R===F,onSelect:oe=>{q(R),a(oe)},onOpenMenu:B===void 0?void 0:(oe,we,Fe)=>{let Oe=ln(re);Oe!==void 0&&(q(R),B(Oe,{x:oe,y:we},Fe))},onOpenRefMenu:N===void 0?void 0:(oe,we,Fe,Oe)=>N(oe,{x:we,y:Fe},Oe)},re.hash)})})})]}),(0,P.jsxs)("footer",{className:"gx-loadbar",children:[(0,P.jsx)("span",{children:`${f("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,P.jsx)("span",{className:"gx-del",children:u}),d?(0,P.jsx)("span",{className:"gx-search-status",children:f("history.searching")}):null,(0,P.jsx)("span",{className:"gx-spacer"}),s?(0,P.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:c,onClick:Pe,children:f(c?"history.loading":"history.loadMore")}):(0,P.jsx)("span",{children:t.length===0?"":f("history.noMore")})]})]})}var We=require("react");var k=require("react/jsx-runtime"),Qa={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Za={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Ke={display:"flex",flexDirection:"column",gap:4,marginTop:10},dt={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},ut="var(--dsw-alias-label-error, crimson)",es={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},gn={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function bo(e){return e.slice(0,7)}function It(e,t){return t(`commit.action.error.${e}`)}function ts(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":e==="delete-tag"?"ref.action.deleteTag.title":e==="rename-branch"?"ref.action.renameBranch.title":e==="delete-branch"?"ref.action.deleteBranch.title":"commit.action.checkout.title")}function ns(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="delete-tag"?n(t?"ref.action.deleteTag.submitting":"ref.action.deleteTag.submit"):e.kind==="rename-branch"?n(t?"ref.action.renameBranch.submitting":"ref.action.renameBranch.submit"):e.kind==="delete-branch"?n(t?"ref.action.deleteBranch.submitting":"ref.action.deleteBranch.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function bn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,k.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,k.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,k.jsxs)("span",{children:[(0,k.jsx)("span",{style:{display:"block"},children:n}),(0,k.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function yo({value:e,checked:t,label:n,onPick:r}){return(0,k.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,k.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function xo({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:s,branch:c}){let u=(0,We.useRef)(null),d=(0,We.useRef)(s);d.current=s;let[h,f]=(0,We.useState)({left:t.x,top:t.y}),a=e.phase==="submitting",m=(0,We.useRef)(i);m.current=i,(0,We.useEffect)(()=>{let l=u.current;if(l===null)return;let H=8,I=Math.min(Math.max(t.x,H),Math.max(H,window.innerWidth-l.offsetWidth-H)),F=Math.min(Math.max(t.y,H),Math.max(H,window.innerHeight-l.offsetHeight-H));f({left:I,top:F})},[t.x,t.y]),(0,We.useEffect)(()=>{let l=I=>{a||I.target instanceof Node&&u.current?.contains(I.target)!==!0&&m.current()},H=I=>{I.key!=="Escape"||I.isComposing||a||(I.preventDefault(),I.stopPropagation(),m.current())};return document.addEventListener("pointerdown",l),document.addEventListener("keydown",H,!0),()=>{document.removeEventListener("pointerdown",l),document.removeEventListener("keydown",H,!0)}},[a]),(0,We.useEffect)(()=>()=>{d.current()?.focus({preventScroll:!0})},[]);let v=ts(e.kind,n),O=e.error??(e.issue===void 0?void 0:It(e.issue,n)),B=e.kind==="create-branch"&&e.checkout===!0,N=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,y=N>1&&e.mainline===void 0,E=e.resetMode??"soft",T=sn(e,c),ie=e.kind==="reset"&&c==null,J=cn(e,c),V=e.ref,Q=e.kind==="delete-tag"||e.kind==="delete-branch",se=l=>{l.preventDefault(),a||o()},X=(0,k.jsx)("div",{ref:u,className:"gx-commit-action",role:"dialog","aria-label":v,"data-testid":"gx-commit-action",style:{...Qa,...Za,...h},children:(0,k.jsxs)("form",{onSubmit:se,noValidate:!0,children:[(0,k.jsx)("strong",{style:{display:"block"},children:v}),(0,k.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${V===void 0?"":`${V.name} @ `}${e.target.hash} ${e.target.subject}`,children:V===void 0?`${bo(e.target.hash)} ${e.target.subject}`:`${V.name} @ ${bo(e.target.hash)}`}),e.kind==="checkout"?(0,k.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),N>1?(0,k.jsxs)("label",{style:Ke,children:[(0,k.jsx)("span",{children:n("commit.action.mainline")}),(0,k.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:dt,value:e.mainline===void 0?"":String(e.mainline),disabled:a,autoFocus:!0,onChange:l=>{let H=l.currentTarget.value;H!==""&&r({mainline:Number(H)})},children:[(0,k.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:N},(l,H)=>H+1).map(l=>(0,k.jsx)("option",{value:l,children:l},l))]}),y?(0,k.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:It("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,k.jsxs)("label",{style:{...Ke,flexDirection:"row",alignItems:"center",gap:6},children:[(0,k.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward!==!1,disabled:a,onChange:l=>r({noFastForward:l.currentTarget.checked}),autoFocus:!0}),(0,k.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,k.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),ie?(0,k.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,k.jsxs)("fieldset",{style:{...Ke,border:0,padding:0},children:[(0,k.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,k.jsx)(bn,{value:"soft",checked:E==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:a,onPick:l=>r({resetMode:l})}),(0,k.jsx)(bn,{value:"mixed",checked:E==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:a,onPick:l=>r({resetMode:l})}),(0,k.jsx)(bn,{value:"hard",checked:E==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:a,onPick:l=>r({resetMode:l})})]}),E==="hard"?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,k.jsxs)("label",{style:Ke,children:[(0,k.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,k.jsx)("input",{"data-testid":"gx-commit-action-name",style:dt,value:e.name,placeholder:c??"",spellCheck:!1,autoComplete:"off",disabled:a,onChange:l=>r({name:l.currentTarget.value}),autoFocus:!0})]})]}):null,T===null||e.name===""?null:(0,k.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:It(T,n)})]}):e.kind==="rename-branch"?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("ref.action.renameBranch.hint")}),(0,k.jsxs)("label",{style:Ke,children:[(0,k.jsx)("span",{children:n("ref.action.renameBranch.label")}),(0,k.jsx)("input",{"data-testid":"gx-commit-action-name",style:dt,value:e.name,placeholder:n("ref.action.renameBranch.placeholder"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:l=>r({name:l.currentTarget.value}),onFocus:l=>l.currentTarget.select(),autoFocus:!0})]})]}):e.kind==="delete-tag"?(0,k.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:ut},children:n("ref.action.deleteTag.hint")}):e.kind==="delete-branch"?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:ut},children:n("ref.action.deleteBranch.hint")}),J===null?null:(0,k.jsx)("div",{"data-testid":"gx-commit-action-ref-warning",style:{marginTop:8,color:ut},children:It(J,n)})]}):(0,k.jsxs)("label",{style:Ke,children:[(0,k.jsx)("span",{children:n("commit.action.name")}),(0,k.jsx)("input",{"data-testid":"gx-commit-action-name",style:dt,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:l=>r({name:l.currentTarget.value}),onFocus:l=>l.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)("label",{style:{...Ke,flexDirection:"row",alignItems:"center",gap:6},children:[(0,k.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:a,onChange:l=>r({checkout:l.currentTarget.checked})}),(0,k.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,k.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(B?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,k.jsxs)("fieldset",{style:{...Ke,border:0,padding:0},children:[(0,k.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,k.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,k.jsx)(yo,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:l=>r({tagKind:l})}),(0,k.jsx)(yo,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:l=>r({tagKind:l})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,k.jsxs)("label",{style:Ke,children:[(0,k.jsx)("span",{children:n("commit.action.message")}),(0,k.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...dt,minHeight:56,resize:"vertical"},value:e.message,disabled:a,onChange:l=>r({message:l.currentTarget.value})})]}):null,O===void 0?null:(0,k.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:O}),e.notice===void 0?null:(0,k.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,k.jsxs)("div",{style:es,children:[(0,k.jsx)("button",{type:"button",style:gn,"data-testid":"gx-commit-action-cancel",disabled:a,onClick:i,children:n("commit.action.cancel")}),(0,k.jsx)("button",{type:"submit",style:Q?{...gn,borderColor:ut,color:ut}:gn,"data-testid":"gx-commit-action-submit",disabled:a||T!==null||ie||y||J!==null,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:ns(e,a,n)})]})]})}),me=$e().createPortal;return me===void 0||typeof document>"u"?X:me(X,document.body)}var Ee=require("react");var et=require("react/jsx-runtime");function rs(e){return{id:e.id,label:e.label,...e.disabled===!0?{disabled:!0}:{}}}function xn({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=$e(),s=(0,Ee.useRef)(o);s.current=o,(0,Ee.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let c=(0,Ee.useCallback)(u=>{n(u),r()},[n,r]);if(i.Menu!==void 0){let u=i.Menu;return(0,et.jsx)(u,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(rs),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,et.jsx)(cs,{entries:e,anchor:t,onSelect:c,onClose:r})}var os={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},is={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},yn={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"},as={...yn,opacity:.45,cursor:"default"},ss={marginLeft:"auto",paddingLeft:12,color:"inherit",opacity:.9,fontSize:"0.92em",whiteSpace:"nowrap"};function cs({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Ee.useRef)(null),[i,s]=(0,Ee.useState)(null),[c,u]=(0,Ee.useState)({left:t.x,top:t.y});(0,Ee.useEffect)(()=>{let a=o.current;if(a===null)return;let m=8,v=a.offsetWidth,O=a.offsetHeight,B=Math.min(Math.max(t.x,m),Math.max(m,window.innerWidth-v-m)),N=Math.min(Math.max(t.y,m),Math.max(m,window.innerHeight-O-m));u({left:B,top:N})},[t.x,t.y]),(0,Ee.useEffect)(()=>{let a=v=>{v.target instanceof Node&&o.current?.contains(v.target)!==!0&&r()},m=v=>{v.key!=="Escape"||v.isComposing||(v.preventDefault(),v.stopPropagation(),r())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",m,!0),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",m,!0)}},[r]),(0,Ee.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus({preventScroll:!0})},[]);let d=a=>{let m=Array.from(o.current?.querySelectorAll('[role="menuitem"]:not([disabled])')??[]);if(m.length===0)return;let v=m.findIndex(B=>B===document.activeElement),O;a.key==="ArrowDown"?O=v<0?0:(v+1)%m.length:a.key==="ArrowUp"?O=v<0?m.length-1:(v-1+m.length)%m.length:a.key==="Home"?O=0:a.key==="End"&&(O=m.length-1),O!==void 0&&(a.preventDefault(),a.stopPropagation(),m[O]?.focus({preventScroll:!0}))},h=(0,et.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...os,...is,...c},onKeyDown:d,onContextMenu:a=>a.preventDefault(),children:e.map(a=>(0,et.jsxs)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":a.id,disabled:a.disabled===!0,title:a.reason,"aria-description":a.reason,style:a.disabled===!0?as:i===a.id?{...yn,background:"var(--gx-hover)"}:yn,onMouseEnter:()=>s(a.id),onMouseLeave:()=>s(m=>m===a.id?null:m),onClick:()=>n(a.id),children:[a.label,a.disabled===!0&&a.reason!==void 0?(0,et.jsx)("span",{style:ss,children:a.reason}):null]},a.id))}),f=$e().createPortal;return f===void 0||typeof document>"u"?h:f(h,document.body)}function vn(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function vo(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}function wo(e,t){return`dsh-${e}.sidebar-collapsed.${t}`}function ko(e,t,n){if(e==null)return!1;try{return e.getItem(wo(t,n))==="1"}catch{return!1}}function wn(e,t,n,r){if(e==null)return;let o=wo(t,n);try{r?e.setItem(o,"1"):e.removeItem(o)}catch{}}var kn="git-explorer.detailHeight";function Co(e){return Math.min(88,Math.max(6,e))}function Ft(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function Cn(e,t){let n=t>0?t:600;return Co(Math.round(e/n*1e3)/10)}function Ro(e,t){let n=t>0?t:600;return e/100*n}function So(e){if(e==null)return null;let t;try{t=e.getItem(kn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function To(e,t){let n=Math.round(Co(t)*10)/10;if(e!=null)try{e.setItem(kn,String(n))}catch{}return n}function Mo(e){if(e!=null)try{e.removeItem(kn)}catch{}}var ee=require("react");function mt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function Eo(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function Ao(e,t){let n=Eo(e);if(n!==""){for(let r of t)if(Eo(r.path)===n)return r.workspaceId}}function Po(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Ae=require("react/jsx-runtime"),Lo=320,ls="min(420px, 100vw - 32px)",No=5,Dt=8,ds=Object.freeze([]);function us(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:No,margin:Dt}):ms(t,n)}function ms(e,t){let[n,r]=(0,ee.useState)(void 0);return(0,ee.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),s=typeof window>"u"?void 0:window,c=Math.min(Lo,(s?.innerWidth??Lo)-Dt*2),u=Math.max(Dt,Math.min(i.left,(s?.innerWidth??c)-c-Dt));r({position:"fixed",left:u,top:i.bottom+No,width:c,maxWidth:ls})},[e,t]),n}function fs(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}hs(t,n,o,i)}function hs(e,t,n,r){(0,ee.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function ps(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function Ho(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function s({root:c}){let[u,d]=(0,ee.useState)(!1),[h,f]=(0,ee.useState)(""),[a,m]=(0,ee.useState)(-1),[v,O]=(0,ee.useState)(null),B=(0,ee.useRef)(null),N=(0,ee.useRef)(null),y=(0,ee.useRef)(null),E=(0,ee.useRef)(null),T=(0,ee.useRef)(null),ie=(0,ee.useRef)(!1),J=(0,ee.useId)(),V=$e(),Q=V.createPortal!==void 0,se=o===void 0?ds:o(),X=i!==void 0&&(n===void 0||n()),[,me]=(0,ee.useState)(0);(0,ee.useEffect)(()=>{if(!(X||r===void 0))return r(()=>me(w=>w+1))},[X,r]);let l=(0,ee.useMemo)(()=>Po(se,h),[se,h]),H=Ao(c,se),I=(0,ee.useCallback)(()=>{d(!1),f(""),O(null)},[]),F=(0,ee.useCallback)(()=>{ie.current=!0,I(),B.current?.focus({preventScroll:!0})},[I]),pe=(0,ee.useCallback)(()=>{ie.current=!0,I()},[I]);(0,ee.useLayoutEffect)(()=>{u&&E.current?.focus({preventScroll:!0})},[u]),(0,ee.useLayoutEffect)(()=>{if(u||!ie.current)return;ie.current=!1;let w=document.activeElement;(w===null||w===document.body||w===B.current||N.current?.contains(w)===!0)&&B.current?.focus({preventScroll:!0})},[u]),(0,ee.useEffect)(()=>{if(l.length===0){m(-1);return}let w=l.findIndex(q=>q.workspaceId===H);m(w===-1?0:w)},[l,H]),(0,ee.useEffect)(()=>{T.current?.scrollIntoView?.({block:"nearest"})},[a,l]),(0,ee.useEffect)(()=>{if(!u)return;let w=q=>{q.key!=="Escape"||q.isComposing||(q.preventDefault(),F())};return document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)},[u,F]);let M=us(V,u,B,y);fs(V,N,y,Q,u,pe);let D=()=>{if(u){I();return}d(!0)},G=w=>{if(w.workspaceId===H){F();return}if(i!==void 0){try{i(w.workspaceId)}catch{O(t("workspace.failed"));return}F()}},p=()=>{let w=a<0?void 0:l[a];w!==void 0&&G(w)},x=w=>{if(!(w.metaKey||w.ctrlKey||w.altKey)&&!w.nativeEvent.isComposing){if(w.key==="ArrowDown"||w.key==="ArrowUp"){w.preventDefault();let q=w.key==="ArrowDown"?1:-1;m(ne=>ps(l.length,ne,q));return}w.key==="Enter"&&(w.preventDefault(),p())}},z=(0,Ae.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:y,style:M??void 0,role:"listbox",id:J,"aria-label":t("workspace.title"),children:[(0,Ae.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:E,type:"text",value:h,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":J,onChange:w=>f(w.target.value),onKeyDown:x}),v===null?null:(0,Ae.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:v}),(0,Ae.jsx)("div",{className:"gx-workspace-list",children:l.length===0?(0,Ae.jsx)("div",{className:"gx-workspace-empty",role:"note",children:se.length===0?t("workspace.none"):t("workspace.empty")}):l.map((w,q)=>{let ne=w.workspaceId===H;return(0,Ae.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${w.workspaceId}`,"data-current":ne?"true":void 0,"data-active":q===a?"true":void 0,ref:q===a?T:void 0,role:"option","aria-selected":ne,title:w.path,onClick:()=>G(w),children:[(0,Ae.jsx)("span",{className:"gx-workspace-row-title",children:w.title}),(0,Ae.jsx)("span",{className:"gx-workspace-row-path",children:w.path})]},w.workspaceId)})})]});return X?(0,Ae.jsxs)("div",{className:"gx-workspace-switch",ref:N,children:[(0,Ae.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:B,title:c,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?J:void 0,onClick:D,children:mt(c)}),u?V.createPortal===void 0?z:V.createPortal(z,document.body):null]}):(0,Ae.jsx)("span",{className:"gx-repo",title:c,children:mt(c)})}return s}var L=require("react/jsx-runtime"),xs=250,zt={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function vs(e,t){if(e===void 0||typeof e.run!="function")return zt;let n=e.run,r=async u=>{try{let d=await n.call(e,u),h=Le(d);return h.ok?h.result.ok||h.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,s,c]=await Promise.all([r({sessionId:t,operation:"checkout",hash:it}),r({sessionId:t,operation:"cherry-pick",hash:it}),r({sessionId:t,operation:"merge",hash:it,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:it,mode:"soft"})]);return o===void 0&&i===void 0&&s===void 0&&c===void 0?zt:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:s===!0,canReset:c===!0}}function ws(e,t){return e===void 0?"idle":t?"loading":"no-service"}function Fo(e,t){let n=fr(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function ks(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var Cs={display:"flex",alignItems:"center",gap:8};function Rs(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Ss=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function Do(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Bt({title:e,description:t,actionLabel:n,onAction:r}){return(0,L.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,L.jsx)("strong",{children:e}),t===void 0?null:(0,L.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,L.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function Ts(e){let t=(0,g.useRef)(null),n=(0,g.useRef)(e);n.current=e;let r=(0,g.useRef)(void 0),o=(0,g.useRef)(null);if(o.current===null){let i=()=>n.current;o.current={axis:"x",direction:1,bounds:()=>({min:240,max:560}),measure:()=>{r.current=i().width;let s=t.current?.previousElementSibling,c=s instanceof HTMLElement?s.getBoundingClientRect().width:0;return c===0?i().width??240:c},value:()=>i().width,preview:s=>i().onWidth(s),commit:s=>{let c=i();c.onWidth(mo(c.storage,s)),r.current=void 0},restore:()=>{let s=r.current;i().onWidth(s===void 0?i().width:s),r.current=void 0},onReset:()=>{let s=i();fo(s.storage),s.onWidth(null),r.current=void 0},disabled:Ss,get label(){return i().t("pane.resize")},valuemin:240,valuemax:560}}return(0,g.useEffect)(()=>{let i=t.current,s=o.current;if(!(i===null||s===null))return ct(i,s)},[]),(0,L.jsx)("div",{ref:t,className:"gx-pane-handle",title:e.t("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle"})}function Ms(e){let t=(0,g.useRef)(null),n=(0,g.useRef)(e);n.current=e;let r=(0,g.useRef)(void 0),o=(0,g.useRef)(void 0),i=(0,g.useRef)(null);if(i.current===null){let s=()=>n.current,c=()=>t.current?.parentElement?.getBoundingClientRect().height||600,u=()=>{let d=c(),h=t.current?.nextElementSibling;return(h instanceof HTMLElement?h.getBoundingClientRect().height:0)||Ft(Ro(s().height??38,d),d)};i.current={axis:"y",direction:-1,bounds:()=>{let d=c();return{min:Ft(180,d),max:Ft(d,d)}},measure:()=>(r.current=s().height,o.current=c(),u()),value:()=>u(),preview:d=>s().onHeight(Cn(d,o.current??c())),commit:d=>{let h=s(),f=Cn(d,o.current??c());h.onHeight(To(h.storage,f)),r.current=void 0,o.current=void 0},restore:()=>{let d=r.current;s().onHeight(d===void 0?s().height:d),r.current=void 0,o.current=void 0},onReset:()=>{let d=s();Mo(d.storage),d.onHeight(null),r.current=void 0,o.current=void 0},limit:12,get label(){return s().t("detail.resize")}}}return(0,g.useEffect)(()=>{let s=t.current,c=i.current;if(!(s===null||c===null))return ct(s,c)},[]),(0,L.jsx)("div",{ref:t,className:"gx-row-handle",title:e.t("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle"})}function Bo(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:s,workspaces:c}=e,u=c===void 0?void 0:Ho({t:r,...c}),d=vo();function h(f){let a=f.sessionId??t.currentSessionId(),m=(0,g.useRef)(a);m.current=a;let v=(0,g.useMemo)(()=>d.forSession(a),[d,a]),B=(f.useInput??(()=>{}))(b=>b.phase),N=(0,g.useMemo)(()=>o(),[o]),[y]=(0,g.useState)(Xn),[E,T]=(0,g.useState)(()=>({kind:ws(a,N!==void 0)})),[ie,J]=(0,g.useState)(0),[V,Q]=(0,g.useState)([]),[se,X]=(0,g.useState)(!1),[me,l]=(0,g.useState)(!1),[H,I]=(0,g.useState)(void 0),[F,pe]=(0,g.useState)(()=>v.history.selected),[M,D]=(0,g.useState)(null),[G,p]=(0,g.useState)(null),[x,z]=(0,g.useState)(null),[w,q]=(0,g.useState)(zt),ne=(0,g.useRef)(null),[be,Pe]=(0,g.useState)(()=>v.history.search??""),[Ve,ge]=(0,g.useState)(!1),te=(0,g.useRef)(""),ye=(0,g.useRef)(0),Ue=(0,g.useRef)(void 0),tt=(0,g.useRef)(v.history.selected),nt=(0,g.useRef)(v.history.search!==void 0&&v.history.search!==""),Ye=(0,g.useRef)(void 0),[Je,Xe]=(0,g.useState)(!0),Re=(0,g.useMemo)(()=>Rs(),[]),[R,K]=(0,g.useState)(()=>uo(Re)),[A,re]=(0,g.useState)(!1),oe=(0,g.useRef)(null),we=(0,g.useRef)(!1),[Fe,Oe]=(0,g.useState)(()=>So(Re)),Me=(0,g.useCallback)(()=>J(b=>b+1),[]),Wt=()=>J(b=>b+1),Ne=(0,g.useCallback)(b=>{v.history.selected=b,pe(b)},[v]),ft=(0,g.useCallback)(b=>{Ue.current=b,Ne(b),Xe(!1)},[Ne]),Uo=(0,g.useCallback)(()=>{Xe(!1)},[]),Yo=(0,g.useCallback)((b,C,W)=>{Ne(b.hash),z(null),D({target:b,anchor:C,trigger:W,sessionId:a})},[Ne,a]),Jo=(0,g.useCallback)(()=>D(null),[]),Xo=(0,g.useCallback)((b,C,W)=>{D(null),z(null),p({target:b,anchor:C,trigger:W,sessionId:a})},[a]),Qo=(0,g.useCallback)(()=>p(null),[]),Zo=(0,g.useCallback)(()=>G!==null&&G.trigger.isConnected?G.trigger:ne.current?.querySelector('[data-testid="git-history-scroll"]')??null,[G]),Sn=(0,g.useCallback)((b,C,W)=>{let j=y;if(j===void 0||a===void 0||W!==a)return;let $=i?.(a)?.notify;j.switchTo(a,b).then(Z=>{if(!Z.switched){$?.("error",j.getSnapshot().error??r("branch.switchFailed"));return}Ne(C),Me(),j.load(a),Z.stash?.conflict===!0&&$?.("error",r("branch.stashConflict"))})},[y,a,i,Ne,Me,r]),ei=(0,g.useCallback)(b=>{let C=G;if(p(null),C===null)return;let W=ao(C.target,b);if(W!==void 0){Do(W);return}let j=io(b,C.target);if(j===void 0)return;let $=V.find(Z=>Z.refs.some(he=>he.kind===j.ref.kind&&he.name===j.ref.name));if($!==void 0){if(j.kind==="checkout-branch"){Sn(j.ref.name,$.hash,C.sessionId);return}z({state:j.kind==="checkout-tag"?Ur(j.ref,{hash:$.hash,subject:$.subject}):jr(j.kind,j.ref,{hash:$.hash,subject:$.subject}),anchor:C.anchor,trigger:C.trigger,sessionId:C.sessionId})}},[G,V,Sn]),ti=(0,g.useCallback)(()=>M!==null&&M.trigger.isConnected?M.trigger:ne.current?.querySelector('[data-testid="git-history-scroll"]')??null,[M]),ni=(0,g.useCallback)(b=>{let C=M;if(D(null),C===null)return;let W=no(C.target,b);if(W!==void 0){Do(W);return}let j=to(b);j!==void 0&&z({state:qr(j,C.target),anchor:C.anchor,trigger:C.trigger,sessionId:C.sessionId})},[M]),ri=(0,g.useCallback)(()=>x!==null&&x.trigger.isConnected?x.trigger:ne.current?.querySelector('[data-testid="git-history-scroll"]')??null,[x]),oi=(0,g.useCallback)(b=>{z(C=>C===null?null:{...C,state:Yr(C.state,b)})},[]),ii=(0,g.useCallback)(()=>z(null),[]);(0,g.useEffect)(()=>{if(a===void 0||f.openView===void 0)return;let b=t.views;if(b?.bind!==void 0)return b.bind(a,f.openView)},[a,f.openView,t]),(0,g.useEffect)(()=>{if(a===void 0){T({kind:"idle"});return}if(N===void 0){T({kind:"no-service"});return}let b=!0;return T({kind:"loading"}),I(void 0),ye.current+=1,te.current="",nt.current?nt.current=!1:Pe(""),ge(!1),Promise.resolve().then(()=>N.snapshot({sessionId:a})).then(C=>{if(!b)return;let W=Le(C);if(!W.ok){T({kind:"failed",message:W.message});return}let j=W.result;if(!j.ok){T({kind:"failed",message:j.error.message===""?j.error.code:j.error.message});return}let $=j.snapshot;T({kind:"ready",snapshot:$}),Q($.commits),X($.commits.length<$.counts.commits);let Z=Ue.current;Ue.current=void 0;let he=tt.current;tt.current=void 0,pe(xe=>{if(Z!==void 0)return Z;let qe=at($.status).length>0;return he!==void 0?he===Se?qe?he:$.commits[0]?.hash:he:xe===Se?qe?xe:$.commits[0]?.hash:xe!==void 0&&$.commits.some(ve=>ve.hash===xe)?xe:$.commits[0]?.hash})}).catch(C=>{b&&T({kind:"failed",message:Ie(C)})}),()=>{b=!1}},[a,N,ie]),(0,g.useEffect)(()=>{F!==void 0&&(v.history.selected=F)},[v,F]),(0,g.useEffect)(()=>{be===""?delete v.history.search:v.history.search=be},[v,be]),(0,g.useEffect)(()=>{let b=f.viewRequest;if(b==null||b.view!==Te)return;let C=`${b.view}:${b.focus}`;Ye.current!==C&&(Ye.current=C,Fo(b.focus,{select:ft,complete:()=>f.completeViewRequest?.()}))},[f.viewRequest,f.completeViewRequest,ft]),(0,g.useEffect)(()=>{let b=t.viewFocus;if(b===void 0||a===void 0)return;let C=()=>{let W=b.take(Te);W!==void 0&&Fo(W,{select:ft})};return C(),b.subscribe(C)},[t,a,ft]);let ai=(0,g.useMemo)(()=>gr(V),[V]),fe=E.kind==="ready"?E.snapshot:void 0,Qe=fe?.root??"";(0,g.useEffect)(()=>{if(fe!==void 0&&oe.current!==Qe){if(oe.current=Qe,we.current){wn(Re,Te,Qe,A);return}re(ko(Re,Te,Qe))}},[fe,Qe,Re,A]);let Tn=(0,g.useCallback)(()=>{we.current=!0;let b=!A;E.kind==="ready"&&wn(Re,Te,Qe,b),re(b)},[E.kind,Re,A,Qe]),ht=(0,g.useMemo)(()=>fe===void 0?[]:at(fe.status),[fe]),Ot=(0,g.useMemo)(()=>{let b=new Map;for(let C of fe?.stats??[])b.set(C.path,{additions:C.additions,deletions:C.deletions});return b},[fe]),pt=(0,g.useMemo)(()=>{let b=new Map;for(let C of fe?.branches??[]){let W=b.get(C.hash);W===void 0?b.set(C.hash,[{kind:C.kind,name:C.name,head:C.head}]):W.push({kind:C.kind,name:C.name,head:C.head})}return b},[fe]);(0,g.useEffect)(()=>{if(a===void 0||N===void 0||E.kind!=="ready")return;let b=be.trim();if(b===te.current)return;let C=a,W=ye.current+1;if(ye.current=W,I(void 0),l(!1),b===""){te.current="",ge(!1);let $=E.snapshot.commits;Q($),X($.length<E.snapshot.counts.commits),pe(Z=>Z===Se||Z!==void 0&&$.some(he=>he.hash===Z)?Z:$[0]?.hash);return}ge(!0);let j=setTimeout(()=>{te.current=b,Promise.resolve().then(()=>N.query(vn(a,b,0))).then($=>{if(ye.current!==W||m.current!==C)return;let Z=Le($);if(!Z.ok){I(Z.message);return}let he=Z.result;if(!he.ok){I(he.error.message===""?he.error.code:he.error.message);return}let xe=he.page,qe=pt;Q(xe.commits.map(ve=>({...ve,refs:qe.get(ve.hash)??[]}))),X(xe.hasMore),pe(ve=>ve===Se||ve!==void 0&&xe.commits.some(de=>de.hash===ve)?ve:xe.commits[0]?.hash)}).catch($=>{ye.current===W&&I(Ie($))}).finally(()=>{ye.current===W&&ge(!1)})},xs);return()=>{clearTimeout(j)}},[be,a,N,E.kind,pt]);let si=(0,g.useCallback)(()=>{if(a===void 0||N===void 0||!se||me)return;let b=a,C=te.current,W=ye.current;l(!0),I(void 0),Promise.resolve().then(()=>N.query(vn(a,C,V.length))).then(j=>{if(m.current!==b||ye.current!==W)return;let $=Le(j);if(!$.ok){I($.message);return}let Z=$.result;if(!Z.ok){I(Z.error.message===""?Z.error.code:Z.error.message);return}let he=Z.page;Q(xe=>{let qe=new Set(xe.map(de=>de.hash)),ve=he.commits.filter(de=>!qe.has(de.hash)).map(de=>({...de,refs:pt.get(de.hash)??[]}));return ve.length===0?xe:[...xe,...ve]}),X(he.hasMore)}).catch(j=>I(Ie(j))).finally(()=>l(!1))},[a,N,se,me,V.length,pt]),ci=(0,g.useMemo)(()=>{let b=t.views??{open:(C,W)=>t.openView?.(C,W)??!1};return Tt({views:b,sessionId:a??""})},[t,a]),Mn=(b,C=1)=>{a!==void 0&&ci(b,C)},li=(0,g.useMemo)(()=>{let b={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(C,W)=>t.openViewOrSwitch?.(C,W)??{opened:!1,focused:!1}}};return dr({seam:b,sessionId:a??""})},[t,a]),di=(b,C=1)=>{a!==void 0&&F!==void 0&&li(F,b,C)},En=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let C={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return ur({seam:C,sessionId:a??""})},[t,a]),An=(0,g.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let C={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return mr({seam:C,sessionId:a??""})},[t,a]),ui=b=>{let C=f.inputActions;if(a===void 0||C===void 0)return"failed";let W=i?.(a),j=Tr({captureSpan:()=>{let $=C.captureInsertion?.();return $===void 0?void 0:{start:$.start,end:$.end,draftRev:$.draftRev}},insertReference:($,Z)=>W?.insertReference?.($,Z)??!1,insertText:($,Z)=>C.insertText?.($,Z)??!1,canInsertReference:s?.()===!0},b);return j!=="failed"?W?.focus?.():W?.notify?.("error",r("reference.failed")),j};(0,g.useEffect)(()=>{if(a===void 0||N===void 0){q(zt);return}let b=!0;return vs(N,a).then(C=>{b&&q(C)}),()=>{b=!1}},[a,N]);let mi=(0,g.useCallback)(()=>{let b=x;if(b===null||a===void 0)return;if(b.sessionId!==a){z(de=>de===null?null:{...de,state:Lt(de.state,r("commit.action.error.sessionChanged"))});return}let C=Jr(b.state,a,fe?.head?.hash??void 0,fe?.head?.branch??null);z({...b,state:C.state});let W=C.request;if(W===void 0)return;let j=N;if(j===void 0||typeof j.run!="function"){z(de=>de===null?null:{...de,state:Lt(de.state,r("commit.action.error.noService"))});return}let $=j.run,Z=de=>{z(He=>He===null?null:{...He,state:Lt(He.state,de)})},he=de=>{z(He=>He===null?null:{...He,state:Xr(He.state,de)})},xe=de=>{Ne(de),Me(),y?.bump(),y?.load(a)},qe=W.operation==="checkout"||W.operation==="checkout-tag"||W.operation==="cherry-pick"||W.operation==="revert"||W.operation==="merge"||W.operation==="rebase"||W.operation==="reset",ve=b.state.target.hash;Promise.resolve().then(()=>$.call(j,W)).then(de=>{let He=Le(de);if(!He.ok){Z(He.message);return}let Be=He.result;if(!Be.ok){Z(Qr(Be)??Be.error.code),Be.repository==="unknown"&&xe(ve);return}if(Be.outcome==="noop"){he(r("commit.action.noop"));return}let gi=qe?Be.headAfter??ve:ve;if(xe(gi),Be.outcome==="conflict"){let Ln=r("commit.action.conflict"),Nn=Be.conflictedPaths.join(", ");he(Nn===""?Ln:`${Ln}: ${Nn}`);return}if(Be.outcome==="empty"){he(r("commit.action.empty"));return}let _t=Zr(Be);if(_t===void 0){z(null);return}let Pn=r("commit.action.stashConflict");Z(_t===""?Pn:`${Pn} ${_t}`)}).catch(de=>Z(Ie(de)))},[x,a,N,r,Me,y,Ne,fe]);(0,g.useEffect)(()=>ks(y,Me),[y,Me]);let De=fe?.head,gt=ht.reduce((b,C)=>b+C.files.length,0),bt=(0,g.useMemo)(()=>gt===0?void 0:{groups:ht,stats:Ot,fileCount:gt},[gt,ht,Ot]),fi=(0,g.useMemo)(()=>{if(F===void 0)return;let b=V.find(C=>C.hash===F);return b===void 0?void 0:b.refs.map(C=>C.name)},[V,F]),hi=(0,g.useMemo)(()=>eo(M?.target,r,{canRun:w.canRun,canCheckout:w.canCheckout,canReplay:w.canReplay,canIntegrate:w.canIntegrate,canReset:w.canReset}),[M,r,w]),pi=(0,g.useMemo)(()=>oo(G?.target,r,{canRun:w.canRun}),[G,r,w]);return(0,L.jsxs)("section",{ref:ne,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":E.kind,"data-session":a??"","data-testid":"git-explorer-view",children:[(0,L.jsxs)("header",{className:"gx-head",children:[(0,L.jsxs)("div",{className:"gx-head-main",children:[(0,L.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,L.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,L.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,L.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,L.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,L.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),fe===void 0?(0,L.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,L.jsx)("span",{className:"gx-repo",title:fe.root,children:mt(fe.root)}):(0,L.jsx)(u,{root:fe.root}),De?.branch===null||De?.branch===void 0?null:(0,L.jsx)("span",{className:"gx-branch",children:De.branch}),De?.detached===!0?(0,L.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,De?.ahead!==void 0&&De.ahead>0?(0,L.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(De.ahead)}`}):null,De?.behind!==void 0&&De.behind>0?(0,L.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(De.behind)}`}):null]}),(0,L.jsxs)("div",{className:"gx-head-meta",style:Cs,children:[fe===void 0?null:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("span",{children:[r("head.changes")," ",(0,L.jsx)("b",{children:gt})]}),(0,L.jsxs)("span",{children:[r("head.commits")," ",(0,L.jsx)("b",{children:fe.counts.commits})]}),(0,L.jsxs)("span",{children:[r("head.branches")," ",(0,L.jsx)("b",{children:fe.counts.branches})]})]}),(0,L.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:E.kind==="loading",onClick:Me,children:"\u21BB"})]})]}),a===void 0?(0,L.jsx)(Bt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):E.kind==="no-service"?(0,L.jsx)(Bt,{title:r("state.noService.title"),description:r("state.noService.description")}):E.kind==="loading"?(0,L.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):E.kind==="failed"?(0,L.jsx)(Bt,{title:r("state.failed.title"),description:E.message,actionLabel:r("action.retry"),onAction:Me}):E.kind==="ready"&&!E.snapshot.isRepository?(0,L.jsx)(Bt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Me}):E.kind==="ready"?(0,L.jsxs)("div",{className:"gx-body","data-sidebar":A?"collapsed":"open",style:R===null?void 0:{"--gx-left-col":`${R}px`},children:[A?(0,L.jsx)("div",{className:"gx-sidebar-rail","data-testid":"gx-sidebar-rail",children:(0,L.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-expand",title:r("sidebar.expand"),"aria-label":r("sidebar.expand"),"aria-expanded":"false",onClick:Tn,children:"\xBB"})}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Wr,{groups:ht,stats:Ot,t:r,onOpen:Mn,claimFocus:Je,onFocusClaimed:Uo,memory:v.changes,actions:(0,L.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-collapse",title:r("sidebar.collapse"),"aria-label":r("sidebar.collapse"),"aria-expanded":"true",onClick:Tn,children:"\xAB"})}),(0,L.jsx)(Ts,{width:R,storage:Re,t:r,onWidth:K})]}),(0,L.jsxs)("div",{className:"gx-col",style:Fe===null?void 0:{"--gx-detail-h":`${String(Fe)}%`},children:[(0,L.jsx)(go,{commits:V,graph:ai,selectedHash:F,headHash:E.snapshot.head?.hash??null,total:E.snapshot.counts.commits,hasMore:se,loadingMore:me,loadError:H,searching:Ve,search:be,t:r,onSelect:Ne,onLoadMore:si,onSearch:Pe,workingTree:bt,onSelectUncommitted:()=>Ne(Se),onCommitMenu:Yo,onRefMenu:Xo,memory:v.history,...E.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Me,retryLabel:r("action.retry")}:{}}),(0,L.jsx)(Ms,{height:Fe,storage:Re,t:r,onHeight:Oe}),F===Se&&bt!==void 0?(0,L.jsx)($r,{groups:bt.groups,stats:bt.stats,t:r,onOpen:Mn}):(0,L.jsx)(_r,{sessionId:a,hash:F,remote:N,t:r,onSelect:Ne,onOpenFile:di,...En===void 0?{}:{onCompareToHead:En},...An===void 0?{}:{onReviewCommit:An},refs:fi,...f.inputActions===void 0?{}:{inputActions:f.inputActions},...B===void 0?{}:{phase:B},sourceAvailable:s?.()===!0,onReference:ui})]})]}):null,M===null?null:(0,L.jsx)(xn,{entries:hi,anchor:M.anchor,onSelect:ni,onClose:Jo,returnFocus:ti}),G===null?null:(0,L.jsx)(xn,{entries:pi,anchor:G.anchor,onSelect:ei,onClose:Qo,returnFocus:Zo}),x===null?null:(0,L.jsx)(xo,{state:x.state,anchor:x.anchor,branch:fe?.head?.branch??null,t:r,onEdit:oi,onSubmit:mi,onClose:ii,returnFocus:ri})]})}return h}var Go=["slots","locale","workbench","remote"];function zo(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function Wo(e){return()=>{try{let n=e.remote?.gitExplorer;if(zo(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(zo(n))return n}catch{}let t=Oo(e);return t===void 0?void 0:Yn(t)}}function Oo(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${Kn}/${r}`,o,i)}function _o(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,s=o.focus,c=o.notify;return{...typeof i=="function"?{insertReference:(u,d)=>i.call(o,u,d)}:{},...typeof s=="function"?{focus:()=>s.call(o)}:{},...typeof c=="function"?{notify:(u,d)=>c.call(o,u,d)}:{}}}}function $o(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>Ps(e),watch:Ko(e),list:t,startSession:n}}function Ko(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function Ps(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Gt;function Vo(e){let t=e.locale.bind(ot);Gt?.();let n=e.locale.register(ot,{zh:Hn,en:In});Gt=n;let r=kr(typeof document>"u"?void 0:document),o=On(e),i=Wo(e),s=_o(e),c=Ar(e,()=>Er(e.workbench)),u=ir({store:Jn(i),t});e.slots.inject(jt,()=>e.slots.register({name:jt,id:$n,order:30,locale:ot},u));let d=e.workbench;if(d!=null){let h=$o(e),f=Bo({workbench:d,version:d.version,t,remote:i,reference:s,referenceSourceAvailable:()=>c.available,workspaces:h});e.slots.inject(qt,()=>e.slots.register({name:qt,id:Te,order:110,label:()=>t("tab.label"),locale:ot},f))}return()=>{r(),o(),c.dispose(),n(),Gt===n&&(Gt=void 0)}}var qo={groupChanges:at,formatCommitDetail:St,createJump:Tt,computeWindow:Mt},jo={name:"dsh-git-explorer",inject:Go,apply:Vo,__test:qo},Ls=jo;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
