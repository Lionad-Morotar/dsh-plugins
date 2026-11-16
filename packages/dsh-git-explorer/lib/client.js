window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Yt=Object.defineProperty;var Ti=Object.getOwnPropertyDescriptor;var Mi=Object.getOwnPropertyNames;var Ei=Object.prototype.hasOwnProperty;var Ai=(e,t)=>{for(var n in t)Yt(e,n,{get:t[n],enumerable:!0})},Pi=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Mi(t))!Ei.call(e,o)&&o!==n&&Yt(e,o,{get:()=>t[o],enumerable:!(r=Ti(t,o))||r.enumerable});return e};var Hi=e=>Pi(Yt({},"__esModule",{value:!0}),e);var As={};Ai(As,{__test:()=>Jo,apply:()=>Uo,boot:()=>ar,clientPlugin:()=>Xo,createReferenceResolver:()=>qo,createRemoteResolver:()=>Ko,createRpcCall:()=>$o,createWorkspaceSwitch:()=>Vo,createWorkspaceWatch:()=>jo,default:()=>Es,inject:()=>zo});module.exports=Hi(As);var On={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.divergePrefix":"\u76F8\u5BF9","branch.divergeBehind":"\u843D\u540E","branch.divergeAhead":"\u9886\u5148","branch.divergeCommit":"\u4E2A\u63D0\u4EA4","branch.divergeChanges":"\u6539\u52A8","branch.divergeLine":"\u884C","branch.divergeSync":"\u5DF2\u540C\u6B65","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","branch.switchFailed":"\u5207\u6362\u5206\u652F\u5931\u8D25","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","sidebar.collapse":"\u6536\u8D77\u53D8\u66F4\u680F","sidebar.expand":"\u5C55\u5F00\u53D8\u66F4\u680F","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","ref.menu.checkoutTag":"\u68C0\u51FA\u6B64\u6807\u7B7E","ref.menu.deleteTag":"\u5220\u9664\u6807\u7B7E\u2026","ref.menu.copyTag":"\u590D\u5236\u6807\u7B7E\u540D","ref.menu.checkoutBranch":"\u68C0\u51FA\u6B64\u5206\u652F","ref.menu.renameBranch":"\u91CD\u547D\u540D\u5206\u652F\u2026","ref.menu.deleteBranch":"\u5220\u9664\u5206\u652F\u2026","ref.menu.copyBranch":"\u590D\u5236\u5206\u652F\u540D","ref.menu.copyRemote":"\u590D\u5236\u8FDC\u7A0B\u5206\u652F\u540D","ref.menu.disabled.nextSlice":"\u5BBF\u4E3B\u80FD\u529B\u5C1A\u672A\u786E\u8BA4","ref.menu.disabled.currentBranch":"\u5DF2\u7ECF\u5728\u5F53\u524D\u5206\u652F","ref.menu.disabled.noHost":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","ref.menu.disabled.deleteCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","commit.action.error.branchCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.error.refMissing":"\u627E\u4E0D\u5230\u8981\u64CD\u4F5C\u7684\u5F15\u7528\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5","ref.action.deleteTag.title":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.hint":"\u5220\u9664\u540E\u8FD9\u4E2A\u6807\u7B7E\u540D\u5728\u672C\u4ED3\u5E93\u5C31\u4E0D\u5B58\u5728\u4E86\uFF1B\u5DF2\u7ECF\u63A8\u9001\u5230\u8FDC\u7AEF\u7684\u6807\u7B7E\u4E0D\u53D7\u5F71\u54CD\uFF0C\u9700\u8981\u53E6\u884C\u5220\u9664\u3002","ref.action.deleteTag.submit":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.submitting":"\u5220\u9664\u4E2D\u2026","ref.action.renameBranch.title":"\u91CD\u547D\u540D\u5206\u652F","ref.action.renameBranch.hint":"\u53EA\u6539\u672C\u5730\u5206\u652F\u540D\uFF0C\u63D0\u4EA4\u4E0E\u5DE5\u4F5C\u533A\u90FD\u4E0D\u52A8\u3002","ref.action.renameBranch.label":"\u65B0\u540D\u79F0","ref.action.renameBranch.placeholder":"\u4F8B\u5982 feat/login","ref.action.renameBranch.submit":"\u91CD\u547D\u540D","ref.action.renameBranch.submitting":"\u91CD\u547D\u540D\u4E2D\u2026","ref.action.deleteBranch.title":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.hint":"\u53EA\u5220\u6389\u5206\u652F\u540D\u3002\u5206\u652F\u4E0A\u6709\u8FD8\u6CA1\u5E76\u5165\u5F53\u524D\u5206\u652F\u6216\u4E0A\u6E38\u7684\u63D0\u4EA4\u65F6\uFF0CGit \u4F1A\u62D2\u7EDD\u5220\u9664\uFF1B\u5DF2\u5E76\u5165\u7684\u63D0\u4EA4\u4ECD\u80FD\u4ECE\u522B\u7684\u5206\u652F\u627E\u56DE\u3002","ref.action.deleteBranch.submit":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.submitting":"\u5220\u9664\u4E2D\u2026","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},_n={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.divergePrefix":"vs","branch.divergeBehind":"behind","branch.divergeAhead":"ahead","branch.divergeCommit":"commits","branch.divergeChanges":"diff","branch.divergeLine":"lines","branch.divergeSync":"up to date","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","branch.switchFailed":"Could not switch branch","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","sidebar.collapse":"Collapse the changes column","sidebar.expand":"Expand the changes column","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","ref.menu.checkoutTag":"Check out this tag","ref.menu.deleteTag":"Delete tag\u2026","ref.menu.copyTag":"Copy tag name","ref.menu.checkoutBranch":"Check out this branch","ref.menu.renameBranch":"Rename branch\u2026","ref.menu.deleteBranch":"Delete branch\u2026","ref.menu.copyBranch":"Copy branch name","ref.menu.copyRemote":"Copy remote branch name","ref.menu.disabled.nextSlice":"Host capability not confirmed yet","ref.menu.disabled.currentBranch":"Already on this branch","ref.menu.disabled.noHost":"This host does not support write actions","ref.menu.disabled.deleteCurrent":"Cannot delete the branch that is checked out","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","commit.action.error.branchCurrent":"Cannot delete the branch that is checked out","commit.action.error.refMissing":"That ref could not be found; refresh and try again","ref.action.deleteTag.title":"Delete tag","ref.action.deleteTag.hint":"The tag name disappears from this repository. Tags already pushed to a remote are not touched; delete those separately.","ref.action.deleteTag.submit":"Delete tag","ref.action.deleteTag.submitting":"Deleting\u2026","ref.action.renameBranch.title":"Rename branch","ref.action.renameBranch.hint":"Changes the local branch name only; commits and the working tree stay as they are.","ref.action.renameBranch.label":"New name","ref.action.renameBranch.placeholder":"e.g. feat/login","ref.action.renameBranch.submit":"Rename","ref.action.renameBranch.submitting":"Renaming\u2026","ref.action.deleteBranch.title":"Delete branch","ref.action.deleteBranch.hint":"Removes the branch name only. Git refuses a branch with commits that are not merged into the current branch or its upstream; merged commits stay reachable from elsewhere.","ref.action.deleteBranch.submit":"Delete branch","ref.action.deleteBranch.submitting":"Deleting\u2026","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var qn=require("react"),Vn=14,Li="--dsh-content-font-size",zn=Vn;function Ii(e,t){return Math.max(e,Math.round(e*t/Vn))}function Ni(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function jn(){return typeof document>"u"||document.body===null?zn:Ni(document.body.style.getPropertyValue(Li),zn)}var Qt=jn(),Zt=new Set;function Kn(){return Qt}function Di(e){return Zt.add(e),()=>{Zt.delete(e)}}function Fi(e){if(e!==Qt){Qt=e;for(let t of[...Zt])t()}}function $n(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function Bi(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function Wi(e){try{let t=e.get?.("theme");if($n(t))return t}catch{}try{let t=e.theme;if($n(t))return t}catch{}}function Un(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let s=Wi(i);if(s===void 0)return;let l=()=>{try{let g=Bi(s.getTheme());Fi(g??jn())}catch{}};l();let h=i.on?.("theme/change",l);if(typeof h!="function")return;let m=h;return n=m,m});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function Jn(e){let t=(0,qn.useSyncExternalStore)(Di,Kn,Kn);return Ii(e,t)}var en="conversation.view",Te="git-explorer";var tn="conversation.session.header.actions",Xn="git-branch";var lt="git-explorer",Yn="gitExplorer";var q=require("react");var Qn=Object.freeze([]);function Zn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:Qn}));let r=[];return e.forEach((o,i)=>{let s=Gi(o.name,n);s!==void 0&&r.push({match:{branch:o,ranges:Oi(s)},order:i,run:_i(s)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function nn(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&rn(n.branch))return t}return-1}function er(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return nn(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&rn(o.branch))return r}return t}function tr(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!rn(n.branch)))return n.branch}function rn(e){return e.worktreePath===void 0}function Gi(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),s=-1;for(let l=r;l<e.length;l+=1)if(e.charAt(l).toLowerCase()===i){s=l;break}if(s===-1)return;n.push(s),r=s+1}return n}function Oi(e){let t=e[0];if(t===void 0)return Qn;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let s=e[i];if(s!==void 0){if(s===o){o=s+1;continue}n.push([r,o]),r=s,o=s+1}}return n.push([r,o]),n}function _i(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function nr(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var dt="0".repeat(40);function Ne(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ge(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var St="service-unavailable",zi=Object.freeze({status:"idle",revision:0,sessionId:null}),on;function Ki(e){let t=zi,n=-1,r=0,o=new Set,i=m=>{t=m;for(let g of[...o])g()},s=m=>t.sessionId===m&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(m){return o.add(m),()=>{o.delete(m)}},getSnapshot:()=>t,load:async m=>{if(s(m))return;let g=e(),y=++r,a=t.revision,f=t.sessionId===m;i({status:"loading",...f&&t.list!==void 0?{list:t.list}:{},revision:a,sessionId:m});let x=()=>y!==r||t.revision!==a;if(typeof g?.branches!="function"){if(x())return;i({status:"error",error:St,revision:a,sessionId:m});return}try{let F=await g.branches({sessionId:m});if(x())return;let N=Ne(F);if(!N.ok){i({status:"error",error:N.message,revision:a,sessionId:m});return}if(N.result.ok===!1){i({status:"error",error:N.result.error.message,revision:a,sessionId:m});return}n=a,i({status:"ready",list:N.result.list,revision:a,sessionId:m})}catch(F){if(x())return;i({status:"error",error:Ge(F),revision:a,sessionId:m})}},switchTo:async(m,g)=>{let y=()=>t.sessionId!==m,a=e();if(typeof a?.switchBranch!="function")return y()||i({...t,error:St}),{switched:!1};try{let f=await a.switchBranch({sessionId:m,name:g}),x=Ne(f),F=x.ok?x.result.ok===!1?x.result.error.message:void 0:x.message;if(F!==void 0)return y()||i({...t,error:F}),{switched:!1};if(y())return{switched:!0};let N=x.ok&&x.result.ok===!0?x.result:void 0,I=N===void 0?g:N.branch,k=t.list;return i({status:k===void 0?t.status:"ready",...k===void 0?{}:{list:{...k,detached:!1,headHash:null,branches:k.branches.map(E=>({...E,current:E.name===I}))}},revision:t.revision+1,sessionId:m}),N===void 0||N.stash===void 0?{switched:!0}:{switched:!0,stash:N.stash}}catch(f){return y()||i({...t,error:Ge(f)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function $i(e){return on=Ki(e),on}var rr=$i;function or(){return on}var Je=require("react"),qi=Object.freeze({}),Tt=null,an;function ar(e){Tt=e}function Xe(){if(an!=null)return an;if(Tt===null)return qi;let e=ir(Tt,"@deepseek-ai/dsh-client-ui-primitives"),t=ir(Tt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,s=t?.createPortal,l=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof s=="function"?{createPortal:s}:{},...typeof l=="function"?{Menu:l}:{}}}function ir(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var sr={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},cr=e=>(0,Je.createElement)("svg",{...sr,className:e.className},(0,Je.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,Je.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,Je.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,Je.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,Je.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),lr=e=>(0,Je.createElement)("svg",{...sr,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,Je.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var U=require("react/jsx-runtime"),dr=320,Vi="min(420px, 100vw - 32px)",ur=5,Mt=8;function ji(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:ur,margin:Mt})??void 0:Ui(t,n)}function Ui(e,t){let[n,r]=(0,q.useState)(void 0);return(0,q.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),l=Math.min(dr,Math.max(160,window.innerWidth-Mt*2)),h=Math.min(Math.max(s.right-l,Mt),window.innerWidth-l-Mt);r({left:h,top:s.bottom+ur,width:l})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function Ji(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Xi(t,n,o,i)}function Xi(e,t,n,r){(0,q.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function Yi(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,l]=o;s>r&&n.push((0,U.jsx)("span",{children:e.slice(r,s)},`plain-${i}`)),n.push((0,U.jsx)("span",{className:"gx-branch-match",children:e.slice(s,l)},`hit-${i}`)),r=l}),r<e.length&&n.push((0,U.jsx)("span",{children:e.slice(r)},"tail")),n}function Qi(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function Zi(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function mr({store:e,t}){function n({sessionId:r}){let o=(0,q.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,s]=(0,q.useState)(!1),[l,h]=(0,q.useState)(""),[m,g]=(0,q.useState)(-1),[y,a]=(0,q.useState)(null),[f,x]=(0,q.useState)(null),F=(0,q.useRef)(r);F.current=r;let N=(0,q.useRef)(null),I=(0,q.useRef)(null),k=(0,q.useRef)(null),E=(0,q.useRef)(null),A=(0,q.useRef)(null),ie=(0,q.useRef)(!1),Q=(0,q.useId)(),$=(0,q.useId)(),Z=Xe(),ae=Z.createPortal!==void 0,_=Z.IconBranch??cr,pe=Z.IconChevron??lr,d=o.list,H=d===void 0?void 0:Qi(d.root),L=(0,q.useMemo)(()=>Zn(d?.branches??[],l),[d,l]),V=(0,q.useCallback)(()=>{s(!1),h(""),x(null)},[]),z=(0,q.useCallback)(()=>{ie.current=!0,V(),I.current?.focus({preventScroll:!0})},[V]),T=(0,q.useCallback)(()=>{ie.current=!0,V()},[V]);(0,q.useEffect)(()=>{V(),a(null),r!==void 0&&e.load(r)},[e,r,V]),(0,q.useLayoutEffect)(()=>{i&&E.current?.focus({preventScroll:!0})},[i]),(0,q.useLayoutEffect)(()=>{if(i||!ie.current)return;ie.current=!1;let O=document.activeElement;(O===null||O===document.body||O===I.current||N.current?.contains(O)===!0)&&I.current?.focus({preventScroll:!0})},[i]),(0,q.useEffect)(()=>{g(nn(L))},[L]),(0,q.useEffect)(()=>{A.current?.scrollIntoView?.({block:"nearest"})},[m,L]),(0,q.useEffect)(()=>{if(!i)return;let O=ve=>{ve.key!=="Escape"||ve.isComposing||(ve.preventDefault(),z())};return document.addEventListener("keydown",O),()=>document.removeEventListener("keydown",O)},[i,z]);let W=ji(Z,i,I,k);Ji(Z,N,k,ae,i,T);let G=()=>{if(i){V();return}s(!0),r!==void 0&&e.load(r)},K=()=>{r!==void 0&&e.load(r)},j=async O=>{if(y!==null||O.worktreePath!==void 0)return;if(O.current){z();return}if(r===void 0)return;a(O.name);let ve=await e.switchTo(r,O.name);if(F.current===r&&(a(null),!!ve.switched)){if(e.load(r),ve.stash?.conflict===!0){x(ve.stash);return}z()}},ee=()=>{let O=tr(L,m);O!==void 0&&j(O)},S=O=>{if(!(O.metaKey||O.ctrlKey||O.altKey)&&!O.nativeEvent.isComposing){if(O.key==="ArrowDown"||O.key==="ArrowUp"){O.preventDefault();let ve=O.key==="ArrowDown"?1:-1;g(ge=>er(L,ge,ve));return}O.key==="Enter"&&(O.preventDefault(),ee())}};if(r===void 0)return null;let ue=d?.branches.find(O=>O.current)?.name,se=d===void 0?t("branch.loading"):d.detached?d.headHash??t("head.detached"):ue??t("branch.unborn");if(!i&&d?.isRepository!==!0)return null;let ye=`${t("head.detached")} ${d?.headHash??""}`.trim(),Oe=d?.detached===!0?ye:se,De=d?.isRepository===!0?d.worktree:void 0,xe=De===void 0?void 0:Zi(De,t),je=t("branch.worktreeSep"),Le=xe===void 0?Oe:xe.description,_e=xe===void 0||De?.dirty!==!0?`${t("branch.title")}: ${Oe}`:`${t("branch.title")}: ${Oe}${je}${xe.description}`,tt=o.error===St?t("state.noService.title"):o.error,nt=(0,U.jsxs)("div",{ref:k,id:$,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:dr,maxWidth:Vi,...W},children:[f?.conflict===!0?(0,U.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,U.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),f.message===void 0||f.message===""?null:(0,U.jsx)("span",{className:"gx-branch-warning-detail",children:f.message})]}):null,d===void 0||H===void 0?null:(0,U.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:d.root,children:[(0,U.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,U.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,U.jsx)("span",{className:"gx-branch-scope-parent",children:H.parent}),(0,U.jsx)("span",{className:"gx-branch-scope-name",children:H.name})]})]}),(0,U.jsx)("input",{ref:E,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:l,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":d===void 0?void 0:Q,"aria-activedescendant":m>=0&&d!==void 0?`${Q}-option-${m}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:O=>h(O.target.value),onKeyDown:S}),tt!==void 0?(0,U.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,U.jsx)("span",{className:"gx-branch-error-text",children:tt}),(0,U.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:K,children:t("action.retry")})]}):null,o.status==="loading"&&d===void 0?(0,U.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,d!==void 0?(0,U.jsxs)("div",{className:"gx-branch-list",id:Q,role:"listbox","aria-label":t("branch.title"),children:[d.branches.length===0?(0,U.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,d.branches.length>0&&L.length===0?(0,U.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,L.map((O,ve)=>{let ge=O.branch,ne=ve===m;return(0,U.jsxs)("button",{ref:ne?A:void 0,type:"button",role:"option",id:`${Q}-option-${ve}`,"aria-selected":ne,"data-active":ne?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${ge.name}`,"data-current":ge.current?"true":void 0,"aria-current":ge.current?"true":void 0,title:ge.worktreePath===void 0?ge.name:`${ge.name} ${t("branch.worktree")}: ${ge.worktreePath}`,disabled:y!==null||ge.worktreePath!==void 0,onClick:()=>{j(ge)},children:[(0,U.jsx)("span",{className:"gx-branch-row-name",children:Yi(ge.name,O.ranges)}),ge.worktreePath===void 0?null:(0,U.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),ge.current?(0,U.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},ge.name)})]}):null]});return(0,U.jsxs)("div",{className:"gx-branch-action",ref:N,children:[(0,U.jsxs)("button",{ref:I,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":_e,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?$:void 0,title:Le,onClick:G,children:[(0,U.jsx)(_,{className:"gx-branch-icon"}),(0,U.jsx)("span",{className:"gx-branch-name",title:Oe,children:se}),xe===void 0||De?.dirty!==!0?null:(0,U.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:xe.dot?t("branch.worktreeDirty"):void 0,children:[xe.additions>0?(0,U.jsxs)("span",{className:"gx-branch-add",children:["+",xe.additions]}):null,xe.deletions>0?(0,U.jsxs)("span",{className:"gx-branch-del",children:["\u2212",xe.deletions]}):null,xe.dot?(0,U.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,U.jsx)(pe,{className:"gx-branch-chevron"})]}),i?Z.createPortal===void 0?nt:Z.createPortal(nt,document.body):null]})}return n}function hr(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function Et(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function At(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function Pt(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function fr(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var ea={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function ot(e){return ea[e]}var pr={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function ta(e,t){return(pr[e]??0)>=(pr[t]??0)?e:t}function gr(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function sn(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function na(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:ta(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let s=i[0];if(s==="1"){let l=i.slice(2),h=l.slice(0,2),m=sn(l,7);m!==""&&r({path:m,status:gr(h),staged:h[0]!==".",isDirectory:!1})}else if(s==="2"){let l=i.slice(2),h=l.slice(0,2),m=sn(l,8),g=t[o+1]??"";m!==""&&g!==""&&(o+=1,r({path:m,status:gr(h),staged:h[0]!==".",isDirectory:!1,origPath:g}))}else if(s==="u"){let l=i.slice(2),h=sn(l,9);h!==""&&r({path:h,status:"conflicted",staged:!1,isDirectory:!1})}else if(s==="?"){let l=i.slice(2);if(l==="")continue;let h=l.endsWith("/");r({path:h?l.slice(0,-1):l,status:"untracked",staged:!1,isDirectory:h})}}return[...n.values()]}function ra(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function cn(e){let t=new Map;for(let n of e){let r=ra(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function ut(e){return cn(na(e))}function ln(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let s=Math.floor(i/7);if(s<5)return`${s}w`;let l=Math.floor(i/30);return l<12?`${l}mo`:`${Math.floor(i/365)}y`}function Lt(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:ln(e.time,t)}}function It({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function Ht(e,t,n,r){if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.(n,r);let o=e.openViewOrSwitch(n,r);if(o.focused)return e.viewFocus?.take?.(n),!0;if(o.opened)return!0;e.viewFocus?.take?.(n)}return e.views?.open(t,n,r)===!0||e.openView?.(n,r)===!0}function dn(e){let t=typeof e=="string"?e.trim().toLowerCase():"";return t===""?void 0:t}function oa(e,t,n=1){let r=dn(e);if(r===void 0||typeof t!="string")return;let o=t.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(o==="")return;let i=Number.isFinite(n)&&n>0?Math.floor(n):1;return{reviewFocus:`commit:${r}:${o}`,fsFocus:`git:${r}:${String(i)}:${o}`}}function br({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=oa(n,r,o);i!==void 0&&(Ht(e,t,"review-map",i.reviewFocus)||Ht(e,t,"fs-explorer",i.fsFocus)||e.viewFocus?.request?.("fs-explorer",i.fsFocus))}}function yr({seam:e,sessionId:t}){return n=>{let r=dn(n);if(r===void 0)return;let o=`compare:${r}:HEAD`;Ht(e,t,"pr-explorer",o)||e.viewFocus?.request?.("pr-explorer",o)}}function xr({seam:e,sessionId:t}){return n=>{let r=dn(n);if(r===void 0||!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;Ht(e,t,"review-map",o)||e.viewFocus?.request?.("review-map",o)}}var ia=/^commit:([0-9a-f]{4,64})$/iu;function vr(e){if(e===void 0)return;let t=ia.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var wr=24;function Nt(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),s=Math.max(0,e.length-i-o*2),l=Math.floor(Math.max(0,t.scrollTop)/n)-o,h=Math.min(Math.max(l,0),s),m=Math.min(e.length,h+i+o*2);return{rows:e.slice(h,m),startIndex:h,endIndex:m}}function kr(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return hr({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function Cr(e){let t=[],n=[],r=[],o=0,i=[],s=()=>r.length===0?o++:(r.sort((g,y)=>g-y),r.shift()??o++),l=m=>{m!==null&&!r.includes(m)&&r.push(m)},h=()=>{let m=t.indexOf(null);return m>=0?m:(t.push(null),n.push(null),t.length-1)};for(let m of e){let g=[...t],y=[...n],a=g.indexOf(m.hash),f=a>=0;f||(a=h());let x=f?n[a]??null:null;x===null&&(x=s(),n[a]=x);for(let k=0;k<g.length;k+=1)k!==a&&g[k]===m.hash&&(l(n[k]??null),t[k]=null,n[k]=null);let F=m.parents[0];F===void 0?(l(n[a]??null),t[a]=null,n[a]=null):(t[a]=F,n[a]=x);let N=[];for(let k=1;k<m.parents.length;k+=1){let E=m.parents[k];if(E===void 0)continue;let A=t.indexOf(E);A<0&&(A=h(),t[A]=E),n[A]===null&&(n[A]=s()),N.push(A)}let I=[];for(let k=0;k<g.length;k+=1){let E=g[k];if(E===null)continue;let A=y[k]??x;E===m.hash?I.push({kind:"into",from:k,to:a,color:A}):I.push({kind:"pass",from:k,to:k,color:A})}F!==void 0&&I.push({kind:"out",from:a,to:a,color:n[a]??x});for(let k of N)I.push({kind:"out",from:a,to:k,color:n[k]??x});for(i.push({lane:a,color:x,merge:m.parents.length>=2,segments:I});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function Rr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function $e(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function Sr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function Tr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function Mr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),s=e.right+r;s>i&&(s=e.left-t.width-r,s<o&&(s=Math.min(i,Math.max(o,e.left))));let l=Math.max(o,n.height-t.height-o),h=e.bottom+r,m=e.top-t.height-r,g;return h<=l?g=Math.max(o,h):m>=o?g=m:g=Math.min(l,Math.max(o,e.top)),{left:s,top:g}}var Er="dsh-git-explorer-styles",aa=`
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
`;function Ar(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${Er}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=Er,n.textContent=aa,e.head.appendChild(n),()=>{n.remove()}}var Pr="lionad.git",sa="@",un=60;function ca(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=un)return t;let n=t.slice(0,un),r=n.lastIndexOf(" ");return`${(r>un*.75?n.slice(0,r):n).trimEnd()}\u2026`}function la(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function Hr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function da(e,t,n){return{hash:e.hash,subject:ca(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:la(e.time),short:t}}function Lr(e,t,n=[]){let r=da(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:Hr(r),ref:JSON.stringify(r)}}function ua(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:Hr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function ma(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function Ir(e,t){let n={source:Pr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function Nr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function Dr(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,s=i?.request,l=i?.take,h=t.openViewOrSwitch,m=t.currentSessionId;return{openView:typeof r=="function"?(g,y,a)=>r.call(n,g,y,a)===!0:typeof o=="function"?(g,y,a)=>o.call(t,y,a):void 0,requestFocus:typeof s=="function"?(g,y)=>{s.call(i,g,y)}:void 0,takeFocus:typeof l=="function"?g=>{l.call(i,g)}:void 0,openViewOrSwitch:typeof h=="function"?(g,y)=>h.call(t,g,y):void 0,currentSessionId:typeof m=="function"?()=>m.call(t):void 0}}function ha(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function fa(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function pa(e,t,n){let r=fa(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Te,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Te,i),e.openViewOrSwitch?.(Te)?.opened===!0?!0:(e.takeFocus?.(Te),!1)):e.openViewOrSwitch?.(Te,i)?.focused===!0}function ga(e=()=>({})){return{trigger:sa,name:Pr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:ma,async serialize(t){return ua(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=ha(t)??o.currentSessionId?.();return pa(o,i,r)}catch{return!1}}}}function ba(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function Fr(e,t){let n=ga(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],s=>{s.effect(()=>(r=s.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let s=e.get?.("inputTriggers");if(ba(s))return r=s.registerSource(n),i}catch{}return i}var p=require("react");var le=require("react");function Br(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(s=>s.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var te=require("react/jsx-runtime");function et(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function ya(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function xa(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function va(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function wa({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,te.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,te.jsxs)(te.Fragment,{children:[(0,te.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,te.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function Wr({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:s,actions:l}){let h=(0,le.useRef)(null),m=(0,le.useRef)(null),[g,y]=(0,le.useState)(()=>s?.query??""),a=(0,le.useMemo)(()=>Br(e,g),[e,g]),f=(0,le.useMemo)(()=>ya(a),[a]),x=(0,le.useMemo)(()=>f.map(et),[f]),F=e.reduce((d,H)=>d+H.files.length,0),N=(0,le.useMemo)(()=>a.reduce((d,H)=>d+H.files.length,0),[a]),I=g.trim()!=="",[k,E]=(0,le.useState)(()=>s?.cursor),A=(0,le.useMemo)(()=>k===void 0?-1:x.indexOf(k),[k,x]),ie=(0,le.useCallback)(d=>{s!==void 0&&(d===void 0?delete s.cursor:s.cursor=d),E(d)},[s]),Q=(0,le.useRef)(0);(0,le.useEffect)(()=>{A>=0&&(Q.current=A)},[A]);let $=(0,le.useRef)(f);$.current=f;let Z=(0,le.useRef)(!1);(0,le.useEffect)(()=>{if(!o||Z.current)return;if(Z.current=!0,i(),A>=0){va(m.current,A);return}xa(h.current);let d=$.current.find(H=>H.kind==="file");d!==void 0&&ie(et(d))},[o,A,i]);let ae=(0,le.useRef)(s?.scrollTop);(0,le.useEffect)(()=>{let d=m.current,H=ae.current;d===null||H===void 0||(ae.current=void 0,d.scrollTop=H)},[]),(0,le.useEffect)(()=>{if(k===void 0||A>=0||f.length===0)return;let d=f[Math.min(Q.current,f.length-1)];d!==void 0&&ie(et(d))},[A,k,f]);let _=(0,le.useCallback)(d=>{let H=x[d];H!==void 0&&(ie(H),m.current?.focus({preventScroll:!0}))},[x]);(0,le.useEffect)(()=>{if(A<0)return;m.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[A,k]);let pe=(0,le.useCallback)(d=>{let H=At({key:d.key,composing:d.nativeEvent.isComposing,alt:d.altKey,ctrl:d.ctrlKey,meta:d.metaKey,shift:d.shiftKey});if(H===null)return;if(d.preventDefault(),H==="activate"){let W=A<0?void 0:f[A];W?.kind==="file"&&!W.file.isDirectory&&r(W.file.path,1);return}let L=m.current?.clientHeight??480,z=m.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,T=Pt(A<0?void 0:A,H,f.length,Et(L,z));T!==void 0&&_(T)},[A,_,r,f]);return(0,te.jsxs)("section",{ref:h,className:"gx-pane","data-testid":"git-changes",children:[(0,te.jsxs)("header",{className:"gx-pane-head",children:[(0,te.jsx)("span",{children:n("changes.title")}),(0,te.jsx)("span",{className:"gx-count",children:I?`${String(N)} / ${String(F)}`:F}),(0,te.jsx)("span",{className:"gx-spacer"}),(0,te.jsx)("input",{className:"gx-filter",type:"search",value:g,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:d=>{let H=d.currentTarget.value;s!==void 0&&(H===""?delete s.query:s.query=H),y(H)}}),l===void 0?null:(0,te.jsx)("span",{className:"gx-pane-actions",children:l})]}),(0,te.jsx)("div",{className:"gx-scroll",ref:m,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:pe,onScroll:d=>{s!==void 0&&(s.scrollTop=d.currentTarget.scrollTop)},children:F===0?(0,te.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,te.jsx)("strong",{children:n("changes.empty")})}):f.length===0?(0,te.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,te.jsx)("strong",{children:n("changes.noMatch")})}):f.map(d=>d.kind==="group"?(0,te.jsxs)("div",{className:"gx-group-head","data-cursor":et(d)===k?"true":"false",children:[(0,te.jsx)("span",{className:"gx-group-dir",children:d.dir===""?n("changes.root"):d.dir}),(0,te.jsx)("span",{className:"gx-count",children:d.count})]},et(d)):(0,te.jsxs)("button",{type:"button",className:"gx-file","data-status":d.file.status,"data-directory":d.file.isDirectory?"true":"false","data-renamed":d.file.origPath===void 0?"false":"true","data-cursor":et(d)===k?"true":"false","data-testid":"git-change-file",title:d.file.isDirectory?`${n(`status.${d.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${d.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{ie(et(d)),m.current?.focus({preventScroll:!0}),d.file.isDirectory||r(d.file.path,1)},children:[(0,te.jsx)("span",{className:"gx-badge","data-status":d.file.status,children:ot(d.file.status)}),(0,te.jsxs)("span",{className:"gx-file-name",children:[$e(d.file.path),d.file.origPath===void 0?null:(0,te.jsx)("span",{className:"gx-file-orig",children:$e(d.file.origPath)})]}),(0,te.jsx)("span",{className:"gx-file-stats",children:(0,te.jsx)(wa,{stat:t.get(d.file.path)})})]},et(d)))})]})}var re=require("react"),Gr=require("react-dom");var R=require("react/jsx-runtime"),ka=200,Ca=40,Ra=24,Sa=7;function Ta({additions:e,deletions:t}){return e===null&&t===null?(0,R.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,R.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Ma(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function Ea({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,R.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,R.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,R.jsx)("strong",{children:t("preview.unavailable")}),(0,R.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,R.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,R.jsx)("strong",{children:t("preview.unavailable")}),(0,R.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,R.jsxs)(R.Fragment,{children:[r.text===""?(0,R.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,R.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,R.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,R.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function Aa({preview:e,hash:t,t:n}){let r=(0,re.useRef)(null),o=(0,re.useRef)(null),[i,s]=(0,re.useState)(null),[l,h]=(0,re.useState)(!1);return(0,re.useLayoutEffect)(()=>{let m=r.current;if(m===null)return;let g=m.getBoundingClientRect();s(Mr(e.anchor,{width:g.width,height:g.height},{width:window.innerWidth,height:window.innerHeight}));let y=o.current;h(y!==null&&y.scrollHeight>y.clientHeight+1)},[e]),typeof document>"u"?null:(0,Gr.createPortal)((0,R.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":l?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,R.jsxs)("div",{className:"gx-preview-head",children:[(0,R.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:ot(e.file.status)}),(0,R.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:$e(e.file.path)}),(0,R.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,Sa)} \xB7 ${n("preview.revision")}`})]}),(0,R.jsx)("div",{className:"gx-preview-body",children:(0,R.jsx)(Ea,{preview:e,t:n,textRef:o})})]}),document.body)}function Or({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:s,onReviewCommit:l,refs:h,inputActions:m,phase:g,sourceAvailable:y,onReference:a}){let[f,x]=(0,re.useState)({kind:"idle"}),[F,N]=(0,re.useState)(0),I=(0,re.useRef)(new Map),k=(0,re.useRef)(!1),[E,A]=(0,re.useState)({kind:"idle"}),ie=(0,re.useRef)(Tr(Ra)),Q=(0,re.useRef)(void 0),$=(0,re.useRef)(void 0),Z=(0,re.useRef)(void 0),ae=(0,re.useRef)(null),_=(0,re.useCallback)(()=>{Q.current=void 0,$.current!==void 0&&(window.clearTimeout($.current),$.current=void 0),Z.current?.abort(),Z.current=void 0,A(T=>T.kind==="idle"?T:{kind:"idle"})},[]),pe=(0,re.useCallback)((T,W)=>{if(_(),t===void 0)return;let G=W.getBoundingClientRect(),K={left:G.left,top:G.top,right:G.right,bottom:G.bottom},j=Sr(t,T.path);Q.current=j,$.current=window.setTimeout(()=>{if($.current=void 0,Q.current!==j)return;let ee=ie.current.get(j);if(ee!==void 0){A({kind:"ready",file:T,anchor:K,page:ee});return}if(e===void 0||n===void 0||typeof n.show!="function"){A({kind:"unavailable",file:T,anchor:K,message:r("preview.noService")});return}let S=new AbortController;Z.current=S,A({kind:"loading",file:T,anchor:K}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:T.path,offset:1,limit:Ca},S.signal)).then(ue=>{if(S.signal.aborted||Q.current!==j)return;let se=Ne(ue);if(!se.ok){A({kind:"unavailable",file:T,anchor:K,message:se.message});return}let ye=se.result;if(!ye.ok){A({kind:"unavailable",file:T,anchor:K,message:Ma(ye.error.code,ye.error.message,r)});return}ie.current.set(j,ye.page),A({kind:"ready",file:T,anchor:K,page:ye.page})}).catch(ue=>{S.signal.aborted||Q.current!==j||A({kind:"unavailable",file:T,anchor:K,message:Ge(ue)})}).finally(()=>{Z.current===S&&(Z.current=void 0)})},ka)},[_,t,n,e,r]);(0,re.useEffect)(()=>{if(t===void 0){x({kind:"idle"});return}let T=I.current.get(t);if(T!==void 0){x({kind:"ready",detail:T});return}if(n===void 0||e===void 0){x({kind:"failed",message:r("state.noService.description")});return}let W=!0;return x({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(G=>{if(!W)return;let K=Ne(G);if(!K.ok){x({kind:"failed",message:K.message});return}let j=K.result;j.ok?(I.current.set(t,j.detail),x({kind:"ready",detail:j.detail})):x({kind:"failed",message:j.error.message===""?j.error.code:j.error.message})}).catch(G=>{W&&x({kind:"failed",message:Ge(G)})}),()=>{W=!1}},[t,n,e,F,r]),(0,re.useEffect)(()=>{if(E.kind==="idle")return;let T=W=>{W.key==="Escape"&&_()};return document.addEventListener("keydown",T),()=>document.removeEventListener("keydown",T)},[E.kind,_]),(0,re.useEffect)(()=>{let T=ae.current;if(T===null)return;let W=()=>_();return T.addEventListener("scroll",W,{passive:!0}),()=>T.removeEventListener("scroll",W)},[_]),(0,re.useEffect)(()=>{_()},[t,F,e,n,_]),(0,re.useEffect)(()=>()=>{Q.current=void 0,$.current!==void 0&&window.clearTimeout($.current),Z.current?.abort()},[]);let d=Lt(f.kind==="ready"?f.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),H=Nr({sessionId:e,hasComposer:m!==void 0&&typeof m.captureInsertion=="function",phase:g,sourceAvailable:y===!0}),L=H.enabled&&f.kind==="ready"&&a!==void 0,V=H.enabled?f.kind==="ready"?void 0:r("detail.empty"):r(H.reasonKey),z=()=>{if(!(!L||k.current||f.kind!=="ready"||a===void 0)){k.current=!0;try{a(Lr(f.detail,d.shortHash,h??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{k.current=!1}}};return(0,R.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,R.jsxs)("header",{className:"gx-detail-head",children:[(0,R.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,R.jsx)("span",{className:"gx-hash",children:d.shortHash}),(0,R.jsx)("span",{className:"gx-spacer",style:{flex:1}}),s===void 0||t===void 0?null:(0,R.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>s(t),children:r("compare.action")}),l===void 0||t===void 0?null:(0,R.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>l(t),children:r("review.action")}),(0,R.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!L,"aria-disabled":!L,title:V??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:z,children:r("reference.action")})]}),(0,R.jsx)("div",{className:"gx-detail-body",ref:ae,children:f.kind==="idle"?(0,R.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):f.kind==="loading"?(0,R.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):f.kind==="failed"?(0,R.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,R.jsx)("strong",{children:r("detail.failed")}),(0,R.jsx)("span",{children:f.message}),(0,R.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>N(T=>T+1),children:r("action.retry")})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("div",{className:"gx-detail-subject",children:f.detail.subject}),(0,R.jsxs)("div",{className:"gx-detail-meta",children:[(0,R.jsx)("span",{className:"gx-author",children:f.detail.author}),(0,R.jsx)("span",{children:d.relative}),(0,R.jsx)("span",{title:new Date(f.detail.time*1e3).toLocaleString(),children:new Date(f.detail.time*1e3).toLocaleDateString()})]}),(0,R.jsxs)("div",{className:"gx-parents",children:[(0,R.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),f.detail.parents.length===0?(0,R.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):f.detail.parents.map(T=>(0,R.jsx)("button",{type:"button",className:"gx-parent",title:T,onClick:()=>o(T),children:T.slice(0,7)},T))]}),f.detail.body===""?null:(0,R.jsx)("pre",{className:"gx-body-text",children:f.detail.body}),(0,R.jsxs)("div",{className:"gx-detail-files",children:[(0,R.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(f.detail.files.length)}`}),f.detail.files.length===0?(0,R.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):cn(f.detail.files).map(T=>(0,R.jsxs)("div",{className:"gx-detail-group",children:[(0,R.jsx)("div",{className:"gx-detail-dir",children:T.dir===""?r("changes.root"):T.dir}),T.files.map(W=>(0,R.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:W.path,onClick:()=>i?.(W.path),onMouseEnter:G=>pe(W,G.currentTarget),onMouseLeave:_,children:[(0,R.jsx)("span",{className:"gx-badge","data-status":W.status,children:ot(W.status)}),(0,R.jsxs)("span",{className:"gx-file-name",children:[$e(W.path),W.origPath===void 0?null:(0,R.jsx)("span",{className:"gx-file-orig",children:$e(W.origPath)})]}),(0,R.jsx)("span",{className:"gx-file-stats",children:(0,R.jsx)(Ta,{additions:W.additions,deletions:W.deletions})})]},W.path))]},T.dir===""?".":T.dir))]})]})}),E.kind==="idle"?null:(0,R.jsx)(Aa,{preview:E,hash:t??"",t:r})]})}var oe=require("react/jsx-runtime");function Pa(e,t){let n=0,r=0,o=0;for(let i of e)for(let s of i.files){let l=t.get(s.path);l!==void 0&&(n+=l.additions??0,r+=l.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function _r({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((s,l)=>s+l.files.length,0),i=Pa(e,t);return(0,oe.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,oe.jsxs)("header",{className:"gx-detail-head",children:[(0,oe.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,oe.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,oe.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,oe.jsxs)("span",{className:"gx-detail-stats",children:[(0,oe.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,oe.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,oe.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,oe.jsxs)("div",{className:"gx-detail-group",children:[(0,oe.jsxs)("div",{className:"gx-group-head",children:[(0,oe.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,oe.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(l=>(0,oe.jsxs)("button",{type:"button",className:"gx-file","data-status":l.status,"data-directory":l.isDirectory?"true":"false","data-testid":"git-change-file",title:l.isDirectory?`${n(`status.${l.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${l.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{l.isDirectory||r(l.path,1)},children:[(0,oe.jsx)("span",{className:"gx-badge","data-status":l.status,children:ot(l.status)}),(0,oe.jsxs)("span",{className:"gx-file-name",children:[$e(l.path),l.origPath===void 0?null:(0,oe.jsx)("span",{className:"gx-file-orig",children:$e(l.origPath)})]}),(0,oe.jsx)("span",{className:"gx-file-stats",children:(0,oe.jsx)(Ha,{stat:t.get(l.path)})})]},l.path))]},s.dir))})]})}function Ha({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,oe.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,oe.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var J=require("react");function La(e){return e==="delete-tag"||e==="rename-branch"||e==="delete-branch"}var Ia=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function ct(e){return Ia.test(e)}function Kr(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function $r(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!0}:{},...e==="reset"?{resetMode:"soft"}:{}}}function qr(e,t,n){return{kind:e,target:n,ref:t,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Vr(e,t){return{kind:"checkout",target:t,ref:e,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function jr(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function Na(e,t,n,r){if(!ct(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return e.ref!==void 0&&e.ref.kind==="tag"?{ok:!0,request:{sessionId:t,operation:"checkout-tag",name:e.ref.name}}:{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return Ba(e,t,n);if(e.kind==="cherry-pick")return zr(e,"cherry-pick",t);if(e.kind==="revert")return zr(e,"revert",t);if(e.kind==="reset")return Da(e,t,n,r);if(La(e.kind))return Fa(e,t,n,r);let o=Kr(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function Da(e,t,n,r){let o=n!==void 0&&ct(n)?{expectedHead:n}:{},i=e.resetMode??"soft",s=mn(e,r);return s!==null?{ok:!1,issue:s}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function mn(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function Fa(e,t,n,r){let o=e.ref;if(o===void 0)return{ok:!1,issue:"refMissing"};let i=hn(e,r);if(i!==null)return{ok:!1,issue:i};let s=n!==void 0&&ct(n)?{expectedHead:n}:{};if(e.kind==="delete-tag")return{ok:!0,request:{sessionId:t,operation:"delete-tag",hash:e.target.hash,name:o.name,...s}};if(e.kind==="delete-branch")return{ok:!0,request:{sessionId:t,operation:"delete-branch",hash:e.target.hash,name:o.name,...s}};let l=Kr(e.name);return l!==null?{ok:!1,issue:l}:{ok:!0,request:{sessionId:t,operation:"rename-branch",hash:e.target.hash,from:o.name,name:e.name,...s}}}function hn(e,t){if(e.kind!=="delete-branch")return null;let n=e.ref;return n===void 0?"refMissing":t==null||t===""?null:n.name===t?"branchCurrent":null}function Ba(e,t,n){let r=n!==void 0&&ct(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward!==!1,...r}}}function zr(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function Ur(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=Na(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function Dt(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function Jr(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function Xr(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function Yr(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var Se="uncommitted",Ft={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},Ce={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"},Re={checkoutTag:"ref.checkoutTag",deleteTag:"ref.deleteTag",copyTag:"ref.copyTag",checkoutBranch:"ref.checkoutBranch",renameBranch:"ref.renameBranch",deleteBranch:"ref.deleteBranch",copyBranch:"ref.copyBranch",copyRemote:"ref.copyRemote"};function fn(e){if(!(e===void 0||e.hash===Se))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function Qr(e,t,n={}){if(e===void 0)return[];let r=[{id:Ft.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Ft.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!ct(e.hash),s=i?t("commit.menu.disabled.hash"):void 0,l=(h,m,g="create")=>({id:h,label:m,group:g,...i?{disabled:!0,reason:s}:{}});return o.push(l(Ce.addTag,t("commit.menu.addTag"))),o.push(l(Ce.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(l(Ce.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(l(Ce.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(l(Ce.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(l(Ce.merge,t("commit.menu.merge"),"integrate")),o.push(l(Ce.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(l(Ce.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function Zr(e){if(e===Ce.checkout)return"checkout";if(e===Ce.addTag)return"add-tag";if(e===Ce.createBranch)return"create-branch";if(e===Ce.cherryPick)return"cherry-pick";if(e===Ce.revert)return"revert";if(e===Ce.merge)return"merge";if(e===Ce.rebase)return"rebase";if(e===Ce.reset)return"reset"}function eo(e,t){if(t===Ft.copyHash)return e.hash;if(t===Ft.copySubject)return e.subject}function to(e){if(!(e===void 0||e.name===""))return{kind:e.kind,name:e.name,current:e.kind==="branch"&&e.head}}function no(e,t,n={}){if(e===void 0)return[];let r=()=>n.canRun===!0?{}:{disabled:!0,reason:n.canRun===!1?t("ref.menu.disabled.noHost"):t("ref.menu.disabled.nextSlice")};switch(e.kind){case"tag":return[{id:Re.checkoutTag,label:t("ref.menu.checkoutTag"),group:"ref",...r()},{id:Re.deleteTag,label:t("ref.menu.deleteTag"),group:"ref",...r()},{id:Re.copyTag,label:t("ref.menu.copyTag"),group:"copy"}];case"branch":return[{id:Re.checkoutBranch,label:t("ref.menu.checkoutBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.currentBranch")}:r()},{id:Re.renameBranch,label:t("ref.menu.renameBranch"),group:"ref",...r()},{id:Re.deleteBranch,label:t("ref.menu.deleteBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.deleteCurrent")}:r()},{id:Re.copyBranch,label:t("ref.menu.copyBranch"),group:"copy"}];case"remote":return[{id:Re.copyRemote,label:t("ref.menu.copyRemote"),group:"copy"}]}}function Wa(e){if(e===Re.deleteTag)return"delete-tag";if(e===Re.renameBranch)return"rename-branch";if(e===Re.deleteBranch)return"delete-branch"}function Ga(e,t){let n=Wa(e);if(n!==void 0&&t.kind!=="remote"&&n==="delete-tag"==(t.kind==="tag"))return{kind:n,ref:{kind:t.kind,name:t.name}}}function ro(e,t){return e===Re.checkoutTag?t.kind==="tag"?{kind:"checkout-tag",ref:{kind:"tag",name:t.name}}:void 0:e===Re.checkoutBranch?t.kind==="branch"&&t.current!==!0?{kind:"checkout-branch",ref:{kind:"branch",name:t.name}}:void 0:Ga(e,t)}function oo(e,t){switch(e.kind){case"tag":return t===Re.copyTag?e.name:void 0;case"branch":return t===Re.copyBranch?e.name:void 0;case"remote":return t===Re.copyRemote?e.name:void 0}}function io(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var mt=require("react/jsx-runtime");function ao(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function so({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=h=>h*o+o/2,s=n/2,l=e.segments.map((h,m)=>{let g=i(h.from),y=i(h.to),a=h.kind==="pass"?`M ${String(g)} 0 L ${String(y)} ${String(n)}`:h.kind==="into"?`M ${String(g)} 0 C ${String(g)} ${String(n*.55)}, ${String(y)} ${String(n*.45)}, ${String(y)} ${String(s)}`:`M ${String(g)} ${String(s)} C ${String(g)} ${String(n*.55)}, ${String(y)} ${String(n*.45)}, ${String(y)} ${String(n)}`;return(0,mt.jsx)("path",{d:a,fill:"none",stroke:ao(h.color),strokeWidth:1.4,strokeLinecap:"round"},`${h.kind}-${String(h.from)}-${String(h.to)}-${String(m)}`)});return(0,mt.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[l,(0,mt.jsx)("circle",{cx:i(e.lane),cy:s,r:e.merge?4:3.2,fill:ao(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var pn="git-explorer.leftColumnWidth";function gn(e){return Math.min(560,Math.max(240,e))}function lo(e){if(e==null)return null;let t;try{t=e.getItem(pn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function Bt(e,t){let n=Math.round(gn(t));if(e!=null)try{e.setItem(pn,String(n))}catch{}return n}function uo(e){if(e!=null)try{e.removeItem(pn)}catch{}}function ht(e,t){return Math.round(e)===Math.round(t)}var co=16;function mo(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-co};case"ArrowRight":return{kind:"nudge",delta:co};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var ft=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],yn="git-explorer.historyColumns",ho=16,qe={time:84,author:96,hash:68};function fo(e){return ft.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function xn(e,t){let n=fo(e);return Math.min(n.max,Math.max(n.min,t))}function bn(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=fo(t);return n<r.min||n>r.max?null:n}function Oa(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function vn(e){if(e==null)return qe;let t;try{t=e.getItem(yn)}catch{return qe}if(t===null)return qe;let n=Oa(t);return n===null?qe:{time:bn(n,"time")??qe.time,author:bn(n,"author")??qe.author,hash:bn(n,"hash")??qe.hash}}function _a(e,t){if(e==null)return;let n={};for(let r of ft){let o=t[r.id];o!==qe[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(yn):e.setItem(yn,JSON.stringify(n))}catch{}}function Wt(e,t,n){let r=Math.round(xn(t,n)),o={...vn(e),[t]:r};return _a(e,o),o}function po(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-ho};case"ArrowRight":return{kind:"nudge",delta:ho};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function go(e,t){return ht(e,t)}var M=require("react/jsx-runtime");var za=12;function Ka(e,t,n,r){if(e===void 0)return;if(e===Se)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function wn(e){return Math.min(116,Math.max(36,e*12))}function $a(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function bo(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function qa(e,t){if(!(e.target instanceof Element))return;let n=e.target.closest("[data-ref-kind]");if(n===null)return;let r=n.dataset.refKind,o=n.dataset.refName;return t.find(i=>i.kind===r&&i.name===o)}function Va({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:s,head:l,cursor:h,onSelect:m,onOpenMenu:g,onOpenRefMenu:y}){return(0,M.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":s?"true":"false","data-head":l?"true":"false","data-cursor":h?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>m(e.hash),onContextMenu:a=>{let f=qa(a,e.refs),x=f===void 0?void 0:to(f);if(x!==void 0&&y!==void 0){a.preventDefault(),a.stopPropagation(),y(x,a.clientX,a.clientY,a.currentTarget);return}g!==void 0&&(a.preventDefault(),a.stopPropagation(),g(a.clientX,a.clientY,a.currentTarget))},onKeyDown:a=>{if(g===void 0||!bo(a))return;a.preventDefault(),a.stopPropagation();let f=a.currentTarget.getBoundingClientRect();g(f.left,f.bottom,a.currentTarget)},children:[n===void 0?(0,M.jsx)("span",{className:"gx-graph",style:{width:wn(r)}}):(0,M.jsx)(so,{row:n,laneCount:r,height:o}),(0,M.jsxs)("span",{className:"gx-subject",children:[(0,M.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(a=>(0,M.jsxs)("span",{className:"gx-ref","data-kind":a.kind,"data-ref-kind":a.kind,"data-ref-name":a.name,children:[(0,M.jsx)("span",{className:"gx-ref-name",children:io(a.name)}),(0,M.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:a.name})]},`${a.kind}:${a.name}`))}),(0,M.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,M.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:ln(e.time)}),(0,M.jsx)("span",{className:"gx-author",children:e.author}),(0,M.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function ja({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:s,onSelect:l}){let h=wn(t),g=h/Math.max(1,t)/2,y=0,a=0,f=0;for(let x of e.groups)for(let F of x.files){let N=e.stats.get(F.path);N!==void 0&&(y+=N.additions??0,a+=N.deletions??0,f+=1)}return(0,M.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:s("uncommitted.hint"),onClick:l,children:[(0,M.jsx)("svg",{className:"gx-graph",width:h,height:n,viewBox:`0 0 ${String(h)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,M.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:g,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,M.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,M.jsx)("span",{className:"gx-subject-text",children:`${s("uncommitted.label")} (${String(e.fileCount)})`})}),(0,M.jsx)("span",{className:"gx-time",children:f===0?null:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("span",{className:"gx-add",children:`+${String(y)}`})," ",(0,M.jsx)("span",{className:"gx-del",children:`-${String(a)}`})]})}),(0,M.jsx)("span",{className:"gx-author"}),(0,M.jsx)("span",{className:"gx-hash"})]})}var Ua=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function Ja({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:s,onReset:l}){let h=m=>ft.find(g=>g.id===m);return(0,M.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:Ua.map(m=>{let g=m.id==="graph"||m.id==="subject"?void 0:h(m.id);return(0,M.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${m.id}`,children:[(0,M.jsx)("span",{className:"gx-colhead-label",children:n(m.key)}),g===void 0?null:(0,M.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(m.key)}`,"aria-valuemin":g.min,"aria-valuemax":g.max,"aria-valuenow":e[g.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${g.id}`,onPointerDown:y=>r(g.id,y),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:y=>s(g.id,y),onDoubleClick:()=>l(g.id)})]},m.id)})})}function yo(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:s,loadingMore:l,loadError:h,searching:m,search:g,t:y,onSelect:a,onLoadMore:f,onSearch:x,onSelectUncommitted:F,onCommitMenu:N,onRefMenu:I,memory:k}=e,E=(0,J.useRef)(null),[A,ie]=(0,J.useState)(0),[Q,$]=(0,J.useState)(0),Z=(0,J.useRef)(!1),[ae]=(0,J.useState)(()=>e.columnStorage===void 0?$a():e.columnStorage),[_,pe]=(0,J.useState)(()=>vn(ae)),[d,H]=(0,J.useState)(0),L=Jn(wr),V=(0,J.useRef)(null),[z,T]=(0,J.useState)(void 0),W=e.workingTree,G=W!==void 0&&W.fileCount>0,K=G?1:0,j=t.length+K,ee=r===void 0?-1:r===Se?G?0:-1:t.findIndex(b=>b.hash===r)+(G?1:0),S=z===void 0?void 0:z<K?Se:t[z-K]?.hash,ue=(0,J.useRef)(void 0),se=(0,J.useCallback)(b=>{if(k!==void 0){let w=b===void 0?void 0:b<K?Se:t[b-K]?.hash;w===void 0?delete k.cursor:k.cursor=w}T(b)},[k,t,K]),ye=(0,J.useRef)(k?.cursor),Oe=(0,J.useRef)(k?.scrollTop);(0,J.useEffect)(()=>{if(ye.current===void 0)return;if(z!==void 0){ye.current=void 0;return}let b=Ka(ye.current,t,G,K);b!==void 0&&(ye.current=void 0,se(b))},[t,z,G,K]),(0,J.useEffect)(()=>{let b=E.current,w=Oe.current;b===null||w===void 0||(Oe.current=void 0,b.scrollTop=w,ie(b.scrollTop))},[]),(0,J.useEffect)(()=>{let b=E.current;if(b===null)return;let w=()=>{$(b.clientHeight),H(Math.max(0,b.offsetWidth-b.clientWidth))};if(w(),typeof ResizeObserver>"u")return;let de=new ResizeObserver(w);return de.observe(b),()=>de.disconnect()},[t.length]),(0,J.useEffect)(()=>{l||(Z.current=!1)},[l]);let De=(0,J.useCallback)(()=>{!s||l||Z.current||(Z.current=!0,f())},[s,l,f]),xe=b=>{let w=b.currentTarget;ie(w.scrollTop),k!==void 0&&(k.scrollTop=w.scrollTop),w.scrollTop+w.clientHeight>=w.scrollHeight-160&&De()};(0,J.useEffect)(()=>{let b=S;if(b===void 0)return;let w=b===Se?G?0:-1:t.findIndex(de=>de.hash===b)+K;w!==z&&w>=0?se(w):w<0&&se(void 0)},[t,z,S,G,K]),(0,J.useEffect)(()=>{let b=ue.current!==r;ue.current=r,!(!b||z===void 0||r===void 0)&&ee>=0&&ee!==z&&se(ee)},[r,t,z,ee]),(0,J.useEffect)(()=>{if(z===void 0)return;let b=E.current;if(b===null)return;let w=kr({scrollTop:b.scrollTop,viewport:b.clientHeight===0?480:b.clientHeight,rowHeight:L,index:z,rowCount:j});w!==b.scrollTop&&(b.scrollTop=w,ie(w),k!==void 0&&(k.scrollTop=w))},[z,j,L,k]),(0,J.useEffect)(()=>{if(z===void 0)return;let b=z-K;b<0||!fr(b,t.length,za)||De()},[z,t.length,De,K]);let je=(0,J.useCallback)(b=>{if(N!==void 0&&bo(b)){let be=z??(ee>=0?ee:void 0);if(be===void 0||be<K)return;let Ee=t[be-K];if(Ee===void 0)return;let Ie=fn(Ee);if(Ie===void 0)return;b.preventDefault(),se(be);let Ue=E.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(be)}"]`),Ae=Ue?.getBoundingClientRect();N(Ie,{x:Ae?.left??0,y:Ae?.bottom??0},Ue??b.currentTarget);return}let w=At({key:b.key,composing:b.nativeEvent.isComposing,alt:b.altKey,ctrl:b.ctrlKey,meta:b.metaKey,shift:b.shiftKey});if(w===null)return;b.preventDefault();let de=z??(ee>=0?ee:void 0),me=Pt(de,w,j,Et(Q===0?480:Q,L));if(me===void 0)return;if(se(me),me===0&&G){F?.();return}let Me=t[me-K];Me!==void 0&&a(Me.hash)},[t,z,G,Q,N,a,F,j,L,K,ee]),Le=Nt(Array.from({length:j},(b,w)=>w),{scrollTop:A,height:Q===0?480:Q,rowHeight:L}),_e=Math.max(1,Rr(n)),tt=(0,J.useCallback)((b,w)=>{if(!(w.button!==0||V.current!==null)){w.preventDefault(),w.stopPropagation();try{w.currentTarget.setPointerCapture(w.pointerId)}catch{return}V.current={pointerId:w.pointerId,startX:w.clientX,baseWidth:_[b],restWidth:_[b],id:b},document.body.classList.add("gx-col-resizing")}},[_]),nt=(0,J.useCallback)(b=>{let w=V.current;if(w===null||w.pointerId!==b.pointerId)return;let de=xn(w.id,w.baseWidth+b.clientX-w.startX);pe(me=>({...me,[w.id]:de}))},[]),O=(0,J.useCallback)(b=>{let w=V.current;if(w===null||w.pointerId!==b.pointerId)return;V.current=null,document.body.classList.remove("gx-col-resizing");try{b.currentTarget.releasePointerCapture(b.pointerId)}catch{}let de=w.baseWidth+b.clientX-w.startX;if(go(de,w.baseWidth)){pe(me=>({...me,[w.id]:w.restWidth}));return}pe(Wt(ae,w.id,de))},[ae]),ve=(0,J.useCallback)(b=>{pe(Wt(ae,b,qe[b]))},[ae]),ge=(0,J.useCallback)((b,w)=>{if(w.nativeEvent.isComposing)return;let de=po(w.key,w.altKey||w.ctrlKey||w.metaKey||w.shiftKey);if(de===null)return;if(w.preventDefault(),w.stopPropagation(),de.kind==="reset"){ve(b);return}let me=ft.find(be=>be.id===b);if(me===void 0)return;let Me=de.kind==="nudge"?_[b]+de.delta:de.kind==="min"?me.min:me.max;pe(Wt(ae,b,Me))},[ve,ae,_]),ne=(0,J.useMemo)(()=>({"--gx-col-graph":`${String(wn(_e))}px`,"--gx-col-time":`${String(_.time)}px`,"--gx-col-author":`${String(_.author)}px`,"--gx-col-hash":`${String(_.hash)}px`,"--gx-row-h":`${String(L)}px`}),[_e,L,_]),Fe=g.trim()!=="",Qe=Fe?y("history.noMatch"):e.emptyTitle??y("history.empty"),st=Fe?void 0:e.emptyDescription;return(0,M.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:ne,children:[(0,M.jsxs)("header",{className:"gx-pane-head",children:[(0,M.jsx)("span",{children:y("history.title")}),(0,M.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,M.jsx)("span",{className:"gx-spacer"}),(0,M.jsx)("input",{className:"gx-filter",type:"search",value:g,spellCheck:!1,placeholder:y("history.search"),"aria-label":y("history.search"),"data-testid":"gx-history-search",onChange:b=>x(b.currentTarget.value)})]}),t.length===0&&!(G&&!Fe)?(0,M.jsxs)("div",{className:"gx-empty",children:[(0,M.jsx)("strong",{children:Qe}),st===void 0?null:(0,M.jsx)("span",{children:st}),e.onRetry===void 0?null:(0,M.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??y("action.retry")})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Ja,{widths:_,gutter:d,t:y,onPointerDown:tt,onPointerMove:nt,onPointerEnd:O,onKeyDown:ge,onReset:ve}),(0,M.jsx)("div",{className:"gx-scroll",ref:E,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:xe,onKeyDown:je,children:(0,M.jsx)("div",{className:"gx-vlist",style:{height:j*L},children:Le.rows.map(b=>{let w=b*L;if(b===0&&G&&W!==void 0)return(0,M.jsx)(ja,{summary:W,laneCount:_e,rowHeight:L,top:w,selected:r===Se,cursor:z===0,t:y,onSelect:()=>{se(0),F?.()}},"uncommitted");let de=b-K,me=t[de];return me===void 0?null:(0,M.jsx)(Va,{commit:me,rowIndex:b,row:n[de],laneCount:_e,rowHeight:L,top:w,selected:me.hash===r,head:me.hash===o,cursor:b===z,onSelect:Me=>{se(b),a(Me)},onOpenMenu:N===void 0?void 0:(Me,be,Ee)=>{let Ie=fn(me);Ie!==void 0&&(se(b),N(Ie,{x:Me,y:be},Ee))},onOpenRefMenu:I===void 0?void 0:(Me,be,Ee,Ie)=>I(Me,{x:be,y:Ee},Ie)},me.hash)})})})]}),(0,M.jsxs)("footer",{className:"gx-loadbar",children:[(0,M.jsx)("span",{children:`${y("history.loaded")} ${String(t.length)}`}),h===void 0?null:(0,M.jsx)("span",{className:"gx-del",children:h}),m?(0,M.jsx)("span",{className:"gx-search-status",children:y("history.searching")}):null,(0,M.jsx)("span",{className:"gx-spacer"}),s?(0,M.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:l,onClick:De,children:y(l?"history.loading":"history.loadMore")}):(0,M.jsx)("span",{children:t.length===0?"":y("history.noMore")})]})]})}var Ve=require("react");var v=require("react/jsx-runtime"),Xa={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Ya={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Ye={display:"flex",flexDirection:"column",gap:4,marginTop:10},pt={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},gt="var(--dsw-alias-label-error, crimson)",Qa={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},kn={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function xo(e){return e.slice(0,7)}function Gt(e,t){return t(`commit.action.error.${e}`)}function Za(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":e==="delete-tag"?"ref.action.deleteTag.title":e==="rename-branch"?"ref.action.renameBranch.title":e==="delete-branch"?"ref.action.deleteBranch.title":"commit.action.checkout.title")}function es(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="delete-tag"?n(t?"ref.action.deleteTag.submitting":"ref.action.deleteTag.submit"):e.kind==="rename-branch"?n(t?"ref.action.renameBranch.submitting":"ref.action.renameBranch.submit"):e.kind==="delete-branch"?n(t?"ref.action.deleteBranch.submitting":"ref.action.deleteBranch.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function Cn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,v.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,v.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,v.jsxs)("span",{children:[(0,v.jsx)("span",{style:{display:"block"},children:n}),(0,v.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function vo({value:e,checked:t,label:n,onPick:r}){return(0,v.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,v.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function wo({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:s,branch:l}){let h=(0,Ve.useRef)(null),m=(0,Ve.useRef)(s);m.current=s;let[g,y]=(0,Ve.useState)({left:t.x,top:t.y}),a=e.phase==="submitting",f=(0,Ve.useRef)(i);f.current=i,(0,Ve.useEffect)(()=>{let d=h.current;if(d===null)return;let H=8,L=Math.min(Math.max(t.x,H),Math.max(H,window.innerWidth-d.offsetWidth-H)),V=Math.min(Math.max(t.y,H),Math.max(H,window.innerHeight-d.offsetHeight-H));y({left:L,top:V})},[t.x,t.y]),(0,Ve.useEffect)(()=>{let d=L=>{a||L.target instanceof Node&&h.current?.contains(L.target)!==!0&&f.current()},H=L=>{L.key!=="Escape"||L.isComposing||a||(L.preventDefault(),L.stopPropagation(),f.current())};return document.addEventListener("pointerdown",d),document.addEventListener("keydown",H,!0),()=>{document.removeEventListener("pointerdown",d),document.removeEventListener("keydown",H,!0)}},[a]),(0,Ve.useEffect)(()=>()=>{m.current()?.focus({preventScroll:!0})},[]);let x=Za(e.kind,n),F=e.error??(e.issue===void 0?void 0:Gt(e.issue,n)),N=e.kind==="create-branch"&&e.checkout===!0,I=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,k=I>1&&e.mainline===void 0,E=e.resetMode??"soft",A=mn(e,l),ie=e.kind==="reset"&&l==null,Q=hn(e,l),$=e.ref,Z=e.kind==="delete-tag"||e.kind==="delete-branch",ae=d=>{d.preventDefault(),a||o()},_=(0,v.jsx)("div",{ref:h,className:"gx-commit-action",role:"dialog","aria-label":x,"data-testid":"gx-commit-action",style:{...Xa,...Ya,...g},children:(0,v.jsxs)("form",{onSubmit:ae,noValidate:!0,children:[(0,v.jsx)("strong",{style:{display:"block"},children:x}),(0,v.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${$===void 0?"":`${$.name} @ `}${e.target.hash} ${e.target.subject}`,children:$===void 0?`${xo(e.target.hash)} ${e.target.subject}`:`${$.name} @ ${xo(e.target.hash)}`}),e.kind==="checkout"?(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),I>1?(0,v.jsxs)("label",{style:Ye,children:[(0,v.jsx)("span",{children:n("commit.action.mainline")}),(0,v.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:pt,value:e.mainline===void 0?"":String(e.mainline),disabled:a,autoFocus:!0,onChange:d=>{let H=d.currentTarget.value;H!==""&&r({mainline:Number(H)})},children:[(0,v.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:I},(d,H)=>H+1).map(d=>(0,v.jsx)("option",{value:d,children:d},d))]}),k?(0,v.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:Gt("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,v.jsxs)("label",{style:{...Ye,flexDirection:"row",alignItems:"center",gap:6},children:[(0,v.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward!==!1,disabled:a,onChange:d=>r({noFastForward:d.currentTarget.checked}),autoFocus:!0}),(0,v.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),ie?(0,v.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,v.jsxs)("fieldset",{style:{...Ye,border:0,padding:0},children:[(0,v.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,v.jsx)(Cn,{value:"soft",checked:E==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:a,onPick:d=>r({resetMode:d})}),(0,v.jsx)(Cn,{value:"mixed",checked:E==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:a,onPick:d=>r({resetMode:d})}),(0,v.jsx)(Cn,{value:"hard",checked:E==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:a,onPick:d=>r({resetMode:d})})]}),E==="hard"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,v.jsxs)("label",{style:Ye,children:[(0,v.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,v.jsx)("input",{"data-testid":"gx-commit-action-name",style:pt,value:e.name,placeholder:l??"",spellCheck:!1,autoComplete:"off",disabled:a,onChange:d=>r({name:d.currentTarget.value}),autoFocus:!0})]})]}):null,A===null||e.name===""?null:(0,v.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:Gt(A,n)})]}):e.kind==="rename-branch"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("ref.action.renameBranch.hint")}),(0,v.jsxs)("label",{style:Ye,children:[(0,v.jsx)("span",{children:n("ref.action.renameBranch.label")}),(0,v.jsx)("input",{"data-testid":"gx-commit-action-name",style:pt,value:e.name,placeholder:n("ref.action.renameBranch.placeholder"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:d=>r({name:d.currentTarget.value}),onFocus:d=>d.currentTarget.select(),autoFocus:!0})]})]}):e.kind==="delete-tag"?(0,v.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:gt},children:n("ref.action.deleteTag.hint")}):e.kind==="delete-branch"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:gt},children:n("ref.action.deleteBranch.hint")}),Q===null?null:(0,v.jsx)("div",{"data-testid":"gx-commit-action-ref-warning",style:{marginTop:8,color:gt},children:Gt(Q,n)})]}):(0,v.jsxs)("label",{style:Ye,children:[(0,v.jsx)("span",{children:n("commit.action.name")}),(0,v.jsx)("input",{"data-testid":"gx-commit-action-name",style:pt,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:d=>r({name:d.currentTarget.value}),onFocus:d=>d.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{style:{...Ye,flexDirection:"row",alignItems:"center",gap:6},children:[(0,v.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:a,onChange:d=>r({checkout:d.currentTarget.checked})}),(0,v.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,v.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(N?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,v.jsxs)("fieldset",{style:{...Ye,border:0,padding:0},children:[(0,v.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,v.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,v.jsx)(vo,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:d=>r({tagKind:d})}),(0,v.jsx)(vo,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:d=>r({tagKind:d})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,v.jsxs)("label",{style:Ye,children:[(0,v.jsx)("span",{children:n("commit.action.message")}),(0,v.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...pt,minHeight:56,resize:"vertical"},value:e.message,disabled:a,onChange:d=>r({message:d.currentTarget.value})})]}):null,F===void 0?null:(0,v.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:F}),e.notice===void 0?null:(0,v.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,v.jsxs)("div",{style:Qa,children:[(0,v.jsx)("button",{type:"button",style:kn,"data-testid":"gx-commit-action-cancel",disabled:a,onClick:i,children:n("commit.action.cancel")}),(0,v.jsx)("button",{type:"submit",style:Z?{...kn,borderColor:gt,color:gt}:kn,"data-testid":"gx-commit-action-submit",disabled:a||A!==null||ie||k||Q!==null,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:es(e,a,n)})]})]})}),pe=Xe().createPortal;return pe===void 0||typeof document>"u"?_:pe(_,document.body)}var Pe=require("react");var it=require("react/jsx-runtime");function ts(e){return{id:e.id,label:e.label,...e.disabled===!0?{disabled:!0}:{}}}function Sn({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=Xe(),s=(0,Pe.useRef)(o);s.current=o,(0,Pe.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let l=(0,Pe.useCallback)(h=>{n(h),r()},[n,r]);if(i.Menu!==void 0){let h=i.Menu;return(0,it.jsx)(h,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(ts),onSelect:l,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,it.jsx)(as,{entries:e,anchor:t,onSelect:l,onClose:r})}var ns={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},rs={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Rn={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"},os={...Rn,opacity:.45,cursor:"default"},is={marginLeft:"auto",paddingLeft:12,color:"inherit",opacity:.9,fontSize:"0.92em",whiteSpace:"nowrap"};function as({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Pe.useRef)(null),[i,s]=(0,Pe.useState)(null),[l,h]=(0,Pe.useState)({left:t.x,top:t.y});(0,Pe.useEffect)(()=>{let a=o.current;if(a===null)return;let f=8,x=a.offsetWidth,F=a.offsetHeight,N=Math.min(Math.max(t.x,f),Math.max(f,window.innerWidth-x-f)),I=Math.min(Math.max(t.y,f),Math.max(f,window.innerHeight-F-f));h({left:N,top:I})},[t.x,t.y]),(0,Pe.useEffect)(()=>{let a=x=>{x.target instanceof Node&&o.current?.contains(x.target)!==!0&&r()},f=x=>{x.key!=="Escape"||x.isComposing||(x.preventDefault(),x.stopPropagation(),r())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",f,!0),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",f,!0)}},[r]),(0,Pe.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus({preventScroll:!0})},[]);let m=a=>{let f=Array.from(o.current?.querySelectorAll('[role="menuitem"]:not([disabled])')??[]);if(f.length===0)return;let x=f.findIndex(N=>N===document.activeElement),F;a.key==="ArrowDown"?F=x<0?0:(x+1)%f.length:a.key==="ArrowUp"?F=x<0?f.length-1:(x-1+f.length)%f.length:a.key==="Home"?F=0:a.key==="End"&&(F=f.length-1),F!==void 0&&(a.preventDefault(),a.stopPropagation(),f[F]?.focus({preventScroll:!0}))},g=(0,it.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...ns,...rs,...l},onKeyDown:m,onContextMenu:a=>a.preventDefault(),children:e.map(a=>(0,it.jsxs)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":a.id,disabled:a.disabled===!0,title:a.reason,"aria-description":a.reason,style:a.disabled===!0?os:i===a.id?{...Rn,background:"var(--gx-hover)"}:Rn,onMouseEnter:()=>s(a.id),onMouseLeave:()=>s(f=>f===a.id?null:f),onClick:()=>n(a.id),children:[a.label,a.disabled===!0&&a.reason!==void 0?(0,it.jsx)("span",{style:is,children:a.reason}):null]},a.id))}),y=Xe().createPortal;return y===void 0||typeof document>"u"?g:y(g,document.body)}function Tn(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function ko(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}function Co(e,t){return`dsh-${e}.sidebar-collapsed.${t}`}function Ro(e,t,n){if(e==null)return!1;try{return e.getItem(Co(t,n))==="1"}catch{return!1}}function Mn(e,t,n,r){if(e==null)return;let o=Co(t,n);try{r?e.setItem(o,"1"):e.removeItem(o)}catch{}}var En="git-explorer.detailHeight";function So(e){return Math.min(88,Math.max(6,e))}function at(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function bt(e,t){let n=t>0?t:600;return So(Math.round(e/n*1e3)/10)}function To(e,t){let n=t>0?t:600;return e/100*n}function Mo(e){if(e==null)return null;let t;try{t=e.getItem(En)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Ot(e,t){let n=Math.round(So(t)*10)/10;if(e!=null)try{e.setItem(En,String(n))}catch{}return n}function Eo(e){if(e!=null)try{e.removeItem(En)}catch{}}function Ao(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var Y=require("react");function yt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function Po(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function Ho(e,t){let n=Po(e);if(n!==""){for(let r of t)if(Po(r.path)===n)return r.workspaceId}}function Lo(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var He=require("react/jsx-runtime"),Io=320,ss="min(420px, 100vw - 32px)",No=5,_t=8,cs=Object.freeze([]);function ls(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:No,margin:_t}):ds(t,n)}function ds(e,t){let[n,r]=(0,Y.useState)(void 0);return(0,Y.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),s=typeof window>"u"?void 0:window,l=Math.min(Io,(s?.innerWidth??Io)-_t*2),h=Math.max(_t,Math.min(i.left,(s?.innerWidth??l)-l-_t));r({position:"fixed",left:h,top:i.bottom+No,width:l,maxWidth:ss})},[e,t]),n}function us(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}ms(t,n,o,i)}function ms(e,t,n,r){(0,Y.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function hs(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function Do(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function s({root:l}){let[h,m]=(0,Y.useState)(!1),[g,y]=(0,Y.useState)(""),[a,f]=(0,Y.useState)(-1),[x,F]=(0,Y.useState)(null),N=(0,Y.useRef)(null),I=(0,Y.useRef)(null),k=(0,Y.useRef)(null),E=(0,Y.useRef)(null),A=(0,Y.useRef)(null),ie=(0,Y.useRef)(!1),Q=(0,Y.useId)(),$=Xe(),Z=$.createPortal!==void 0,ae=o===void 0?cs:o(),_=i!==void 0&&(n===void 0||n()),[,pe]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{if(!(_||r===void 0))return r(()=>pe(S=>S+1))},[_,r]);let d=(0,Y.useMemo)(()=>Lo(ae,g),[ae,g]),H=Ho(l,ae),L=(0,Y.useCallback)(()=>{m(!1),y(""),F(null)},[]),V=(0,Y.useCallback)(()=>{ie.current=!0,L(),N.current?.focus({preventScroll:!0})},[L]),z=(0,Y.useCallback)(()=>{ie.current=!0,L()},[L]);(0,Y.useLayoutEffect)(()=>{h&&E.current?.focus({preventScroll:!0})},[h]),(0,Y.useLayoutEffect)(()=>{if(h||!ie.current)return;ie.current=!1;let S=document.activeElement;(S===null||S===document.body||S===N.current||I.current?.contains(S)===!0)&&N.current?.focus({preventScroll:!0})},[h]),(0,Y.useEffect)(()=>{if(d.length===0){f(-1);return}let S=d.findIndex(ue=>ue.workspaceId===H);f(S===-1?0:S)},[d,H]),(0,Y.useEffect)(()=>{A.current?.scrollIntoView?.({block:"nearest"})},[a,d]),(0,Y.useEffect)(()=>{if(!h)return;let S=ue=>{ue.key!=="Escape"||ue.isComposing||(ue.preventDefault(),V())};return document.addEventListener("keydown",S),()=>document.removeEventListener("keydown",S)},[h,V]);let T=ls($,h,N,k);us($,I,k,Z,h,z);let W=()=>{if(h){L();return}m(!0)},G=S=>{if(S.workspaceId===H){V();return}if(i!==void 0){try{i(S.workspaceId)}catch{F(t("workspace.failed"));return}V()}},K=()=>{let S=a<0?void 0:d[a];S!==void 0&&G(S)},j=S=>{if(!(S.metaKey||S.ctrlKey||S.altKey)&&!S.nativeEvent.isComposing){if(S.key==="ArrowDown"||S.key==="ArrowUp"){S.preventDefault();let ue=S.key==="ArrowDown"?1:-1;f(se=>hs(d.length,se,ue));return}S.key==="Enter"&&(S.preventDefault(),K())}},ee=(0,He.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:k,style:T??void 0,role:"listbox",id:Q,"aria-label":t("workspace.title"),children:[(0,He.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:E,type:"text",value:g,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":Q,onChange:S=>y(S.target.value),onKeyDown:j}),x===null?null:(0,He.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:x}),(0,He.jsx)("div",{className:"gx-workspace-list",children:d.length===0?(0,He.jsx)("div",{className:"gx-workspace-empty",role:"note",children:ae.length===0?t("workspace.none"):t("workspace.empty")}):d.map((S,ue)=>{let se=S.workspaceId===H;return(0,He.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${S.workspaceId}`,"data-current":se?"true":void 0,"data-active":ue===a?"true":void 0,ref:ue===a?A:void 0,role:"option","aria-selected":se,title:S.path,onClick:()=>G(S),children:[(0,He.jsx)("span",{className:"gx-workspace-row-title",children:S.title}),(0,He.jsx)("span",{className:"gx-workspace-row-path",children:S.path})]},S.workspaceId)})})]});return _?(0,He.jsxs)("div",{className:"gx-workspace-switch",ref:I,children:[(0,He.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:N,title:l,"aria-haspopup":"listbox","aria-expanded":h,"aria-controls":h?Q:void 0,onClick:W,children:yt(l)}),h?$.createPortal===void 0?ee:$.createPortal(ee,document.body):null]}):(0,He.jsx)("span",{className:"gx-repo",title:l,children:yt(l)})}return s}var P=require("react/jsx-runtime"),ys=250,Kt={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function xs(e,t){if(e===void 0||typeof e.run!="function")return Kt;let n=e.run,r=async h=>{try{let m=await n.call(e,h),g=Ne(m);return g.ok?g.result.ok||g.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,s,l]=await Promise.all([r({sessionId:t,operation:"checkout",hash:dt}),r({sessionId:t,operation:"cherry-pick",hash:dt}),r({sessionId:t,operation:"merge",hash:dt,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:dt,mode:"soft"})]);return o===void 0&&i===void 0&&s===void 0&&l===void 0?Kt:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:s===!0,canReset:l===!0}}function vs(e,t){return e===void 0?"idle":t?"loading":"no-service"}function Wo(e,t){let n=vr(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function ws(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var ks={display:"flex",alignItems:"center",gap:8};function Cs(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Rs=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function Go(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function zt({title:e,description:t,actionLabel:n,onAction:r}){return(0,P.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,P.jsx)("strong",{children:e}),t===void 0?null:(0,P.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function Oo(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:s,workspaces:l}=e,h=l===void 0?void 0:Do({t:r,...l}),m=ko();function g(y){let a=y.sessionId??t.currentSessionId(),f=(0,p.useRef)(a);f.current=a;let x=(0,p.useMemo)(()=>m.forSession(a),[m,a]),N=(y.useInput??(()=>{}))(c=>c.phase),I=(0,p.useMemo)(()=>o(),[o]),[k]=(0,p.useState)(or),[E,A]=(0,p.useState)(()=>({kind:vs(a,I!==void 0)})),[ie,Q]=(0,p.useState)(0),[$,Z]=(0,p.useState)([]),[ae,_]=(0,p.useState)(!1),[pe,d]=(0,p.useState)(!1),[H,L]=(0,p.useState)(void 0),[V,z]=(0,p.useState)(()=>x.history.selected),[T,W]=(0,p.useState)(null),[G,K]=(0,p.useState)(null),[j,ee]=(0,p.useState)(null),[S,ue]=(0,p.useState)(Kt),se=(0,p.useRef)(null),[ye,Oe]=(0,p.useState)(()=>x.history.search??""),[De,xe]=(0,p.useState)(!1),je=(0,p.useRef)(""),Le=(0,p.useRef)(0),_e=(0,p.useRef)(void 0),tt=(0,p.useRef)(x.history.selected),nt=(0,p.useRef)(x.history.search!==void 0&&x.history.search!==""),O=(0,p.useRef)(void 0),[ve,ge]=(0,p.useState)(!0),ne=(0,p.useMemo)(()=>Cs(),[]),[Fe,Qe]=(0,p.useState)(()=>lo(ne)),st=(0,p.useRef)(null),b=(0,p.useRef)(null),[w,de]=(0,p.useState)(!1),me=(0,p.useRef)(null),Me=(0,p.useRef)(!1),[be,Ee]=(0,p.useState)(()=>Mo(ne)),Ie=(0,p.useRef)(null),Ue=(0,p.useRef)(null),Ae=(0,p.useCallback)(()=>Q(c=>c+1),[]),Ps=()=>Q(c=>c+1),Be=(0,p.useCallback)(c=>{x.history.selected=c,z(c)},[x]),xt=(0,p.useCallback)(c=>{_e.current=c,Be(c),ge(!1)},[Be]),Yo=(0,p.useCallback)(()=>{ge(!1)},[]),Qo=(0,p.useCallback)((c,u,C)=>{Be(c.hash),ee(null),W({target:c,anchor:u,trigger:C,sessionId:a})},[Be,a]),Zo=(0,p.useCallback)(()=>W(null),[]),ei=(0,p.useCallback)((c,u,C)=>{W(null),ee(null),K({target:c,anchor:u,trigger:C,sessionId:a})},[a]),ti=(0,p.useCallback)(()=>K(null),[]),ni=(0,p.useCallback)(()=>G!==null&&G.trigger.isConnected?G.trigger:se.current?.querySelector('[data-testid="git-history-scroll"]')??null,[G]),Pn=(0,p.useCallback)((c,u,C)=>{let B=k;if(B===void 0||a===void 0||C!==a)return;let D=i?.(a)?.notify;B.switchTo(a,c).then(X=>{if(!X.switched){D?.("error",B.getSnapshot().error??r("branch.switchFailed"));return}Be(u),Ae(),B.load(a),X.stash?.conflict===!0&&D?.("error",r("branch.stashConflict"))})},[k,a,i,Be,Ae,r]),ri=(0,p.useCallback)(c=>{let u=G;if(K(null),u===null)return;let C=oo(u.target,c);if(C!==void 0){Go(C);return}let B=ro(c,u.target);if(B===void 0)return;let D=$.find(X=>X.refs.some(fe=>fe.kind===B.ref.kind&&fe.name===B.ref.name));if(D!==void 0){if(B.kind==="checkout-branch"){Pn(B.ref.name,D.hash,u.sessionId);return}ee({state:B.kind==="checkout-tag"?Vr(B.ref,{hash:D.hash,subject:D.subject}):qr(B.kind,B.ref,{hash:D.hash,subject:D.subject}),anchor:u.anchor,trigger:u.trigger,sessionId:u.sessionId})}},[G,$,Pn]),oi=(0,p.useCallback)(()=>T!==null&&T.trigger.isConnected?T.trigger:se.current?.querySelector('[data-testid="git-history-scroll"]')??null,[T]),ii=(0,p.useCallback)(c=>{let u=T;if(W(null),u===null)return;let C=eo(u.target,c);if(C!==void 0){Go(C);return}let B=Zr(c);B!==void 0&&ee({state:$r(B,u.target),anchor:u.anchor,trigger:u.trigger,sessionId:u.sessionId})},[T]),ai=(0,p.useCallback)(()=>j!==null&&j.trigger.isConnected?j.trigger:se.current?.querySelector('[data-testid="git-history-scroll"]')??null,[j]),si=(0,p.useCallback)(c=>{ee(u=>u===null?null:{...u,state:jr(u.state,c)})},[]),ci=(0,p.useCallback)(()=>ee(null),[]),li=(0,p.useCallback)(c=>{if(c.button!==0||b.current!==null||Rs())return;let u=st.current?.previousElementSibling;if(u instanceof HTMLElement){try{c.currentTarget.setPointerCapture(c.pointerId)}catch{return}b.current={pointerId:c.pointerId,startX:c.clientX,baseWidth:u.getBoundingClientRect().width,restWidth:Fe},document.body.classList.add("gx-pane-resizing")}},[Fe]),di=(0,p.useCallback)(c=>{let u=b.current;u===null||u.pointerId!==c.pointerId||Qe(gn(u.baseWidth+c.clientX-u.startX))},[]),qt=(0,p.useCallback)(c=>{let u=b.current;if(u===null||u.pointerId!==c.pointerId)return;b.current=null,document.body.classList.remove("gx-pane-resizing");try{c.currentTarget.releasePointerCapture(c.pointerId)}catch{}let C=u.baseWidth+c.clientX-u.startX;if(ht(C,u.baseWidth)){Qe(u.restWidth);return}Qe(Bt(ne,C))},[ne]),Vt=(0,p.useCallback)(()=>{uo(ne),Qe(null)},[ne]),ui=(0,p.useCallback)(c=>{if(c.nativeEvent.isComposing)return;let u=mo(c.key,c.altKey||c.ctrlKey||c.metaKey||c.shiftKey);if(u===null)return;if(c.preventDefault(),c.stopPropagation(),u.kind==="reset"){Vt();return}if(u.kind==="min"||u.kind==="max"){let D=u.kind==="min"?240:560;Qe(Bt(ne,D));return}let C=st.current?.previousElementSibling,B=C instanceof HTMLElement?C.getBoundingClientRect().width:Fe??240;Qe(Bt(ne,B+u.delta))},[ne,Vt,Fe]),Hn=(0,p.useCallback)(()=>{let c=Ie.current?.parentElement;return c instanceof HTMLElement?c.getBoundingClientRect().height:0},[]),vt=(0,p.useCallback)(()=>Hn()||600,[Hn]),Ln=(0,p.useCallback)(()=>{let c=vt();return at(To(be===null?38:be,c),c)},[vt,be]),mi=(0,p.useCallback)(c=>{if(c.button!==0||Ue.current!==null)return;let u=Ie.current?.parentElement;if(!(u instanceof HTMLElement))return;let C=Ie.current?.nextElementSibling;if(C instanceof HTMLElement){try{c.currentTarget.setPointerCapture(c.pointerId)}catch{return}Ue.current={pointerId:c.pointerId,startY:c.clientY,baseHeight:C.getBoundingClientRect().height,columnHeight:u.getBoundingClientRect().height||600,restHeight:be},document.body.classList.add("gx-row-resizing")}},[be]),hi=(0,p.useCallback)(c=>{let u=Ue.current;if(u===null||u.pointerId!==c.pointerId)return;let C=at(u.baseHeight-(c.clientY-u.startY),u.columnHeight);Ee(bt(C,u.columnHeight))},[]),jt=(0,p.useCallback)(c=>{let u=Ue.current;if(u===null||u.pointerId!==c.pointerId)return;Ue.current=null,document.body.classList.remove("gx-row-resizing");try{c.currentTarget.releasePointerCapture(c.pointerId)}catch{}let C=at(u.baseHeight-(c.clientY-u.startY),u.columnHeight);if(ht(C,u.baseHeight)){Ee(u.restHeight);return}Ee(Ot(ne,bt(C,u.columnHeight)))},[ne]),Ut=(0,p.useCallback)(()=>{Eo(ne),Ee(null)},[ne]),fi=(0,p.useCallback)(c=>{if(c.nativeEvent.isComposing)return;let u=Ao(c.key,c.altKey||c.ctrlKey||c.metaKey||c.shiftKey);if(u===null)return;if(c.preventDefault(),c.stopPropagation(),u.kind==="reset"){Ut();return}let C=vt();if(u.kind==="min"||u.kind==="max"){let D=u.kind==="min"?at(180,C):at(C,C);Ee(Ot(ne,bt(D,C)));return}let B=at(Ln()+u.delta,C);Ee(Ot(ne,bt(B,C)))},[vt,Ln,ne,Ut]);(0,p.useEffect)(()=>()=>{b.current!==null&&document.body.classList.remove("gx-pane-resizing"),Ue.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,p.useEffect)(()=>{if(a===void 0||y.openView===void 0)return;let c=t.views;if(c?.bind!==void 0)return c.bind(a,y.openView)},[a,y.openView,t]),(0,p.useEffect)(()=>{if(a===void 0){A({kind:"idle"});return}if(I===void 0){A({kind:"no-service"});return}let c=!0;return A({kind:"loading"}),L(void 0),Le.current+=1,je.current="",nt.current?nt.current=!1:Oe(""),xe(!1),Promise.resolve().then(()=>I.snapshot({sessionId:a})).then(u=>{if(!c)return;let C=Ne(u);if(!C.ok){A({kind:"failed",message:C.message});return}let B=C.result;if(!B.ok){A({kind:"failed",message:B.error.message===""?B.error.code:B.error.message});return}let D=B.snapshot;A({kind:"ready",snapshot:D}),Z(D.commits),_(D.commits.length<D.counts.commits);let X=_e.current;_e.current=void 0;let fe=tt.current;tt.current=void 0,z(we=>{if(X!==void 0)return X;let Ze=ut(D.status).length>0;return fe!==void 0?fe===Se?Ze?fe:D.commits[0]?.hash:fe:we===Se?Ze?we:D.commits[0]?.hash:we!==void 0&&D.commits.some(ke=>ke.hash===we)?we:D.commits[0]?.hash})}).catch(u=>{c&&A({kind:"failed",message:Ge(u)})}),()=>{c=!1}},[a,I,ie]),(0,p.useEffect)(()=>{V!==void 0&&(x.history.selected=V)},[x,V]),(0,p.useEffect)(()=>{ye===""?delete x.history.search:x.history.search=ye},[x,ye]),(0,p.useEffect)(()=>{let c=y.viewRequest;if(c==null||c.view!==Te)return;let u=`${c.view}:${c.focus}`;O.current!==u&&(O.current=u,Wo(c.focus,{select:xt,complete:()=>y.completeViewRequest?.()}))},[y.viewRequest,y.completeViewRequest,xt]),(0,p.useEffect)(()=>{let c=t.viewFocus;if(c===void 0||a===void 0)return;let u=()=>{let C=c.take(Te);C!==void 0&&Wo(C,{select:xt})};return u(),c.subscribe(u)},[t,a,xt]);let pi=(0,p.useMemo)(()=>Cr($),[$]),he=E.kind==="ready"?E.snapshot:void 0,rt=he?.root??"";(0,p.useEffect)(()=>{if(he!==void 0&&me.current!==rt){if(me.current=rt,Me.current){Mn(ne,Te,rt,w);return}de(Ro(ne,Te,rt))}},[he,rt,ne,w]);let In=(0,p.useCallback)(()=>{Me.current=!0;let c=!w;E.kind==="ready"&&Mn(ne,Te,rt,c),de(c)},[E.kind,ne,w,rt]),wt=(0,p.useMemo)(()=>he===void 0?[]:ut(he.status),[he]),Jt=(0,p.useMemo)(()=>{let c=new Map;for(let u of he?.stats??[])c.set(u.path,{additions:u.additions,deletions:u.deletions});return c},[he]),kt=(0,p.useMemo)(()=>{let c=new Map;for(let u of he?.branches??[]){let C=c.get(u.hash);C===void 0?c.set(u.hash,[{kind:u.kind,name:u.name,head:u.head}]):C.push({kind:u.kind,name:u.name,head:u.head})}return c},[he]);(0,p.useEffect)(()=>{if(a===void 0||I===void 0||E.kind!=="ready")return;let c=ye.trim();if(c===je.current)return;let u=a,C=Le.current+1;if(Le.current=C,L(void 0),d(!1),c===""){je.current="",xe(!1);let D=E.snapshot.commits;Z(D),_(D.length<E.snapshot.counts.commits),z(X=>X===Se||X!==void 0&&D.some(fe=>fe.hash===X)?X:D[0]?.hash);return}xe(!0);let B=setTimeout(()=>{je.current=c,Promise.resolve().then(()=>I.query(Tn(a,c,0))).then(D=>{if(Le.current!==C||f.current!==u)return;let X=Ne(D);if(!X.ok){L(X.message);return}let fe=X.result;if(!fe.ok){L(fe.error.message===""?fe.error.code:fe.error.message);return}let we=fe.page,Ze=kt;Z(we.commits.map(ke=>({...ke,refs:Ze.get(ke.hash)??[]}))),_(we.hasMore),z(ke=>ke===Se||ke!==void 0&&we.commits.some(ce=>ce.hash===ke)?ke:we.commits[0]?.hash)}).catch(D=>{Le.current===C&&L(Ge(D))}).finally(()=>{Le.current===C&&xe(!1)})},ys);return()=>{clearTimeout(B)}},[ye,a,I,E.kind,kt]);let gi=(0,p.useCallback)(()=>{if(a===void 0||I===void 0||!ae||pe)return;let c=a,u=je.current,C=Le.current;d(!0),L(void 0),Promise.resolve().then(()=>I.query(Tn(a,u,$.length))).then(B=>{if(f.current!==c||Le.current!==C)return;let D=Ne(B);if(!D.ok){L(D.message);return}let X=D.result;if(!X.ok){L(X.error.message===""?X.error.code:X.error.message);return}let fe=X.page;Z(we=>{let Ze=new Set(we.map(ce=>ce.hash)),ke=fe.commits.filter(ce=>!Ze.has(ce.hash)).map(ce=>({...ce,refs:kt.get(ce.hash)??[]}));return ke.length===0?we:[...we,...ke]}),_(fe.hasMore)}).catch(B=>L(Ge(B))).finally(()=>d(!1))},[a,I,ae,pe,$.length,kt]),bi=(0,p.useMemo)(()=>{let c=t.views??{open:(u,C)=>t.openView?.(u,C)??!1};return It({views:c,sessionId:a??""})},[t,a]),Nn=(c,u=1)=>{a!==void 0&&bi(c,u)},yi=(0,p.useMemo)(()=>{let c={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(u,C)=>t.openViewOrSwitch?.(u,C)??{opened:!1,focused:!1}}};return br({seam:c,sessionId:a??""})},[t,a]),xi=(c,u=1)=>{a!==void 0&&V!==void 0&&yi(V,c,u)},Dn=(0,p.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let u={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return yr({seam:u,sessionId:a??""})},[t,a]),Fn=(0,p.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let u={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return xr({seam:u,sessionId:a??""})},[t,a]),vi=c=>{let u=y.inputActions;if(a===void 0||u===void 0)return"failed";let C=i?.(a),B=Ir({captureSpan:()=>{let D=u.captureInsertion?.();return D===void 0?void 0:{start:D.start,end:D.end,draftRev:D.draftRev}},insertReference:(D,X)=>C?.insertReference?.(D,X)??!1,insertText:(D,X)=>u.insertText?.(D,X)??!1,canInsertReference:s?.()===!0},c);return B!=="failed"?C?.focus?.():C?.notify?.("error",r("reference.failed")),B};(0,p.useEffect)(()=>{if(a===void 0||I===void 0){ue(Kt);return}let c=!0;return xs(I,a).then(u=>{c&&ue(u)}),()=>{c=!1}},[a,I]);let wi=(0,p.useCallback)(()=>{let c=j;if(c===null||a===void 0)return;if(c.sessionId!==a){ee(ce=>ce===null?null:{...ce,state:Dt(ce.state,r("commit.action.error.sessionChanged"))});return}let u=Ur(c.state,a,he?.head?.hash??void 0,he?.head?.branch??null);ee({...c,state:u.state});let C=u.request;if(C===void 0)return;let B=I;if(B===void 0||typeof B.run!="function"){ee(ce=>ce===null?null:{...ce,state:Dt(ce.state,r("commit.action.error.noService"))});return}let D=B.run,X=ce=>{ee(We=>We===null?null:{...We,state:Dt(We.state,ce)})},fe=ce=>{ee(We=>We===null?null:{...We,state:Jr(We.state,ce)})},we=ce=>{Be(ce),Ae(),k?.bump(),k?.load(a)},Ze=C.operation==="checkout"||C.operation==="checkout-tag"||C.operation==="cherry-pick"||C.operation==="revert"||C.operation==="merge"||C.operation==="rebase"||C.operation==="reset",ke=c.state.target.hash;Promise.resolve().then(()=>D.call(B,C)).then(ce=>{let We=Ne(ce);if(!We.ok){X(We.message);return}let Ke=We.result;if(!Ke.ok){X(Xr(Ke)??Ke.error.code),Ke.repository==="unknown"&&we(ke);return}if(Ke.outcome==="noop"){fe(r("commit.action.noop"));return}let Si=Ze?Ke.headAfter??ke:ke;if(we(Si),Ke.outcome==="conflict"){let Wn=r("commit.action.conflict"),Gn=Ke.conflictedPaths.join(", ");fe(Gn===""?Wn:`${Wn}: ${Gn}`);return}if(Ke.outcome==="empty"){fe(r("commit.action.empty"));return}let Xt=Yr(Ke);if(Xt===void 0){ee(null);return}let Bn=r("commit.action.stashConflict");X(Xt===""?Bn:`${Bn} ${Xt}`)}).catch(ce=>X(Ge(ce)))},[j,a,I,r,Ae,k,Be,he]);(0,p.useEffect)(()=>ws(k,Ae),[k,Ae]);let ze=he?.head,Ct=wt.reduce((c,u)=>c+u.files.length,0),Rt=(0,p.useMemo)(()=>Ct===0?void 0:{groups:wt,stats:Jt,fileCount:Ct},[Ct,wt,Jt]),ki=(0,p.useMemo)(()=>{if(V===void 0)return;let c=$.find(u=>u.hash===V);return c===void 0?void 0:c.refs.map(u=>u.name)},[$,V]),Ci=(0,p.useMemo)(()=>Qr(T?.target,r,{canRun:S.canRun,canCheckout:S.canCheckout,canReplay:S.canReplay,canIntegrate:S.canIntegrate,canReset:S.canReset}),[T,r,S]),Ri=(0,p.useMemo)(()=>no(G?.target,r,{canRun:S.canRun}),[G,r,S]);return(0,P.jsxs)("section",{ref:se,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":E.kind,"data-session":a??"","data-testid":"git-explorer-view",children:[(0,P.jsxs)("header",{className:"gx-head",children:[(0,P.jsxs)("div",{className:"gx-head-main",children:[(0,P.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,P.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,P.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,P.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,P.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,P.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),he===void 0?(0,P.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):h===void 0?(0,P.jsx)("span",{className:"gx-repo",title:he.root,children:yt(he.root)}):(0,P.jsx)(h,{root:he.root}),ze?.branch===null||ze?.branch===void 0?null:(0,P.jsx)("span",{className:"gx-branch",children:ze.branch}),ze?.detached===!0?(0,P.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,ze?.ahead!==void 0&&ze.ahead>0?(0,P.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(ze.ahead)}`}):null,ze?.behind!==void 0&&ze.behind>0?(0,P.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(ze.behind)}`}):null]}),(0,P.jsxs)("div",{className:"gx-head-meta",style:ks,children:[he===void 0?null:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)("span",{children:[r("head.changes")," ",(0,P.jsx)("b",{children:Ct})]}),(0,P.jsxs)("span",{children:[r("head.commits")," ",(0,P.jsx)("b",{children:he.counts.commits})]}),(0,P.jsxs)("span",{children:[r("head.branches")," ",(0,P.jsx)("b",{children:he.counts.branches})]})]}),(0,P.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:E.kind==="loading",onClick:Ae,children:"\u21BB"})]})]}),a===void 0?(0,P.jsx)(zt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):E.kind==="no-service"?(0,P.jsx)(zt,{title:r("state.noService.title"),description:r("state.noService.description")}):E.kind==="loading"?(0,P.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):E.kind==="failed"?(0,P.jsx)(zt,{title:r("state.failed.title"),description:E.message,actionLabel:r("action.retry"),onAction:Ae}):E.kind==="ready"&&!E.snapshot.isRepository?(0,P.jsx)(zt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Ae}):E.kind==="ready"?(0,P.jsxs)("div",{className:"gx-body","data-sidebar":w?"collapsed":"open",style:Fe===null?void 0:{"--gx-left-col":`${Fe}px`},children:[w?(0,P.jsx)("div",{className:"gx-sidebar-rail","data-testid":"gx-sidebar-rail",children:(0,P.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-expand",title:r("sidebar.expand"),"aria-label":r("sidebar.expand"),"aria-expanded":"false",onClick:In,children:"\xBB"})}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Wr,{groups:wt,stats:Jt,t:r,onOpen:Nn,claimFocus:ve,onFocusClaimed:Yo,memory:x.changes,actions:(0,P.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-collapse",title:r("sidebar.collapse"),"aria-label":r("sidebar.collapse"),"aria-expanded":"true",onClick:In,children:"\xAB"})}),(0,P.jsx)("div",{ref:st,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":Fe??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:li,onPointerMove:di,onPointerUp:qt,onPointerCancel:qt,onLostPointerCapture:qt,onKeyDown:ui,onDoubleClick:Vt})]}),(0,P.jsxs)("div",{className:"gx-col",style:be===null?void 0:{"--gx-detail-h":`${String(be)}%`},children:[(0,P.jsx)(yo,{commits:$,graph:pi,selectedHash:V,headHash:E.snapshot.head?.hash??null,total:E.snapshot.counts.commits,hasMore:ae,loadingMore:pe,loadError:H,searching:De,search:ye,t:r,onSelect:Be,onLoadMore:gi,onSearch:Oe,workingTree:Rt,onSelectUncommitted:()=>Be(Se),onCommitMenu:Qo,onRefMenu:ei,memory:x.history,...E.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Ae,retryLabel:r("action.retry")}:{}}),(0,P.jsx)("div",{ref:Ie,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":be??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:mi,onPointerMove:hi,onPointerUp:jt,onPointerCancel:jt,onLostPointerCapture:jt,onKeyDown:fi,onDoubleClick:Ut}),V===Se&&Rt!==void 0?(0,P.jsx)(_r,{groups:Rt.groups,stats:Rt.stats,t:r,onOpen:Nn}):(0,P.jsx)(Or,{sessionId:a,hash:V,remote:I,t:r,onSelect:Be,onOpenFile:xi,...Dn===void 0?{}:{onCompareToHead:Dn},...Fn===void 0?{}:{onReviewCommit:Fn},refs:ki,...y.inputActions===void 0?{}:{inputActions:y.inputActions},...N===void 0?{}:{phase:N},sourceAvailable:s?.()===!0,onReference:vi})]})]}):null,T===null?null:(0,P.jsx)(Sn,{entries:Ci,anchor:T.anchor,onSelect:ii,onClose:Zo,returnFocus:oi}),G===null?null:(0,P.jsx)(Sn,{entries:Ri,anchor:G.anchor,onSelect:ri,onClose:ti,returnFocus:ni}),j===null?null:(0,P.jsx)(wo,{state:j.state,anchor:j.anchor,branch:he?.head?.branch??null,t:r,onEdit:si,onSubmit:wi,onClose:ci,returnFocus:ai})]})}return g}var zo=["slots","locale","workbench","remote"];function _o(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function Ko(e){return()=>{try{let n=e.remote?.gitExplorer;if(_o(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(_o(n))return n}catch{}let t=$o(e);return t===void 0?void 0:nr(t)}}function $o(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${Yn}/${r}`,o,i)}function qo(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let h=n.scope(t);if(h===void 0)return;o=r.input.for(h)}catch{return}if(o==null)return;let i=o.insertReference,s=o.focus,l=o.notify;return{...typeof i=="function"?{insertReference:(h,m)=>i.call(o,h,m)}:{},...typeof s=="function"?{focus:()=>s.call(o)}:{},...typeof l=="function"?{notify:(h,m)=>l.call(o,h,m)}:{}}}}function Vo(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>Ms(e),watch:jo(e),list:t,startSession:n}}function jo(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function Ms(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var $t;function Uo(e){let t=e.locale.bind(lt);$t?.();let n=e.locale.register(lt,{zh:On,en:_n});$t=n;let r=Ar(typeof document>"u"?void 0:document),o=Un(e),i=Ko(e),s=qo(e),l=Fr(e,()=>Dr(e.workbench)),h=mr({store:rr(i),t});e.slots.inject(tn,()=>e.slots.register({name:tn,id:Xn,order:30,locale:lt},h));let m=e.workbench;if(m!=null){let g=Vo(e),y=Oo({workbench:m,version:m.version,t,remote:i,reference:s,referenceSourceAvailable:()=>l.available,workspaces:g});e.slots.inject(en,()=>e.slots.register({name:en,id:Te,order:110,label:()=>t("tab.label"),locale:lt},y))}return()=>{r(),o(),l.dispose(),n(),$t===n&&($t=void 0)}}var Jo={groupChanges:ut,formatCommitDetail:Lt,createJump:It,computeWindow:Nt},Xo={name:"dsh-git-explorer",inject:zo,apply:Uo,__test:Jo},Es=Xo;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
