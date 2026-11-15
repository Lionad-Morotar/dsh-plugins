window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var Vt=Object.defineProperty;var ai=Object.getOwnPropertyDescriptor;var si=Object.getOwnPropertyNames;var ci=Object.prototype.hasOwnProperty;var li=(e,t)=>{for(var n in t)Vt(e,n,{get:t[n],enumerable:!0})},di=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of si(t))!ci.call(e,o)&&o!==n&&Vt(e,o,{get:()=>t[o],enumerable:!(r=ai(t,o))||r.enumerable});return e};var ui=e=>di(Vt({},"__esModule",{value:!0}),e);var as={};li(as,{__test:()=>Ao,apply:()=>Lo,boot:()=>Xn,clientPlugin:()=>Io,createReferenceResolver:()=>Eo,createRemoteResolver:()=>To,createRpcCall:()=>Mo,createWorkspaceSwitch:()=>Po,createWorkspaceWatch:()=>Ho,default:()=>is,inject:()=>So});module.exports=ui(as);var Pn={"tab.label":"Git","view.title":"Git","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","ref.menu.checkoutTag":"\u68C0\u51FA\u6B64\u6807\u7B7E","ref.menu.deleteTag":"\u5220\u9664\u6807\u7B7E\u2026","ref.menu.copyTag":"\u590D\u5236\u6807\u7B7E\u540D","ref.menu.checkoutBranch":"\u68C0\u51FA\u6B64\u5206\u652F","ref.menu.renameBranch":"\u91CD\u547D\u540D\u5206\u652F\u2026","ref.menu.deleteBranch":"\u5220\u9664\u5206\u652F\u2026","ref.menu.copyBranch":"\u590D\u5236\u5206\u652F\u540D","ref.menu.copyRemote":"\u590D\u5236\u8FDC\u7A0B\u5206\u652F\u540D","ref.menu.disabled.nextSlice":"\u540E\u7EED\u5207\u7247\u5F00\u653E","ref.menu.disabled.currentBranch":"\u5DF2\u7ECF\u5728\u5F53\u524D\u5206\u652F","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u8BC4\u5BA1\u89C6\u56FE\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09"},Hn={"tab.label":"Git","view.title":"Git","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","ref.menu.checkoutTag":"Check out this tag","ref.menu.deleteTag":"Delete tag\u2026","ref.menu.copyTag":"Copy tag name","ref.menu.checkoutBranch":"Check out this branch","ref.menu.renameBranch":"Rename branch\u2026","ref.menu.deleteBranch":"Delete branch\u2026","ref.menu.copyBranch":"Copy branch name","ref.menu.copyRemote":"Copy remote branch name","ref.menu.disabled.nextSlice":"Available in a later slice","ref.menu.disabled.currentBranch":"Already on this branch","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in the review view","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)"};var Nn=require("react"),Dn=14,mi="--dsh-content-font-size",Ln=Dn;function pi(e,t){return Math.max(e,Math.round(e*t/Dn))}function hi(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function Fn(){return typeof document>"u"||document.body===null?Ln:hi(document.body.style.getPropertyValue(mi),Ln)}var qt=Fn(),jt=new Set;function An(){return qt}function fi(e){return jt.add(e),()=>{jt.delete(e)}}function gi(e){if(e!==qt){qt=e;for(let t of[...jt])t()}}function In(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function yi(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function xi(e){try{let t=e.get?.("theme");if(In(t))return t}catch{}try{let t=e.theme;if(In(t))return t}catch{}}function Wn(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let s=xi(i);if(s===void 0)return;let c=()=>{try{let p=yi(s.getTheme());gi(p??Fn())}catch{}};c();let u=i.on?.("theme/change",c);if(typeof u!="function")return;let m=u;return n=m,m});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function Gn(e){let t=(0,Nn.useSyncExternalStore)(fi,An,An);return pi(e,t)}var Ut="conversation.view",Ie="git-explorer";var Xt="conversation.session.header.actions",Bn="git-branch";var ot="git-explorer",On="gitExplorer";var K=require("react");var _n=Object.freeze([]);function zn(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:_n}));let r=[];return e.forEach((o,i)=>{let s=bi(o.name,n);s!==void 0&&r.push({match:{branch:o,ranges:vi(s)},order:i,run:wi(s)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function Jt(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&Yt(n.branch))return t}return-1}function $n(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return Jt(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&Yt(o.branch))return r}return t}function Kn(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!Yt(n.branch)))return n.branch}function Yt(e){return e.worktreePath===void 0}function bi(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),s=-1;for(let c=r;c<e.length;c+=1)if(e.charAt(c).toLowerCase()===i){s=c;break}if(s===-1)return;n.push(s),r=s+1}return n}function vi(e){let t=e[0];if(t===void 0)return _n;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let s=e[i];if(s!==void 0){if(s===o){o=s+1;continue}n.push([r,o]),r=s,o=s+1}}return n.push([r,o]),n}function wi(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Vn(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run")}}var it="0".repeat(40);function Pe(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function Ne(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var vt="service-unavailable",ki=Object.freeze({status:"idle",revision:0,sessionId:null}),Qt;function Ci(e){let t=ki,n=-1,r=0,o=new Set,i=m=>{t=m;for(let p of[...o])p()},s=m=>t.sessionId===m&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision;return{subscribe(m){return o.add(m),()=>{o.delete(m)}},getSnapshot:()=>t,load:async m=>{if(s(m))return;let p=e(),y=++r,a=t.revision,f=t.sessionId===m;i({status:"loading",...f&&t.list!==void 0?{list:t.list}:{},revision:a,sessionId:m});let b=()=>y!==r||t.revision!==a;if(typeof p?.branches!="function"){if(b())return;i({status:"error",error:vt,revision:a,sessionId:m});return}try{let F=await p.branches({sessionId:m});if(b())return;let N=Pe(F);if(!N.ok){i({status:"error",error:N.message,revision:a,sessionId:m});return}if(N.result.ok===!1){i({status:"error",error:N.result.error.message,revision:a,sessionId:m});return}n=a,i({status:"ready",list:N.result.list,revision:a,sessionId:m})}catch(F){if(b())return;i({status:"error",error:Ne(F),revision:a,sessionId:m})}},switchTo:async(m,p)=>{let y=()=>t.sessionId!==m,a=e();if(typeof a?.switchBranch!="function")return y()||i({...t,error:vt}),{switched:!1};try{let f=await a.switchBranch({sessionId:m,name:p}),b=Pe(f),F=b.ok?b.result.ok===!1?b.result.error.message:void 0:b.message;if(F!==void 0)return y()||i({...t,error:F}),{switched:!1};if(y())return{switched:!0};let N=b.ok&&b.result.ok===!0?b.result:void 0,H=N===void 0?p:N.branch,S=t.list;return i({status:S===void 0?t.status:"ready",...S===void 0?{}:{list:{...S,detached:!1,headHash:null,branches:S.branches.map(C=>({...C,current:C.name===H}))}},revision:t.revision+1,sessionId:m}),N===void 0||N.stash===void 0?{switched:!0}:{switched:!0,stash:N.stash}}catch(f){return y()||i({...t,error:Ne(f)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function Ri(e){return Qt=Ci(e),Qt}var qn=Ri;function jn(){return Qt}var Ve=require("react"),Si=Object.freeze({}),wt=null,Zt;function Xn(e){wt=e}function qe(){if(Zt!=null)return Zt;if(wt===null)return Si;let e=Un(wt,"@deepseek-ai/dsh-client-ui-primitives"),t=Un(wt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,s=t?.createPortal,c=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof s=="function"?{createPortal:s}:{},...typeof c=="function"?{Menu:c}:{}}}function Un(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var Jn={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},Yn=e=>(0,Ve.createElement)("svg",{...Jn,className:e.className},(0,Ve.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,Ve.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,Ve.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,Ve.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,Ve.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),Qn=e=>(0,Ve.createElement)("svg",{...Jn,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,Ve.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var q=require("react/jsx-runtime"),Zn=320,Ti="min(420px, 100vw - 32px)",er=5,kt=8;function Mi(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:er,margin:kt})??void 0:Ei(t,n)}function Ei(e,t){let[n,r]=(0,K.useState)(void 0);return(0,K.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let s=i.getBoundingClientRect(),c=Math.min(Zn,Math.max(160,window.innerWidth-kt*2)),u=Math.min(Math.max(s.right-c,kt),window.innerWidth-c-kt);r({left:u,top:s.bottom+er,width:c})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function Pi(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Hi(t,n,o,i)}function Hi(e,t,n,r){(0,K.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function Li(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[s,c]=o;s>r&&n.push((0,q.jsx)("span",{children:e.slice(r,s)},`plain-${i}`)),n.push((0,q.jsx)("span",{className:"gx-branch-match",children:e.slice(s,c)},`hit-${i}`)),r=c}),r<e.length&&n.push((0,q.jsx)("span",{children:e.slice(r)},"tail")),n}function Ai(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function Ii(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function tr({store:e,t}){function n({sessionId:r}){let o=(0,K.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,s]=(0,K.useState)(!1),[c,u]=(0,K.useState)(""),[m,p]=(0,K.useState)(-1),[y,a]=(0,K.useState)(null),[f,b]=(0,K.useState)(null),F=(0,K.useRef)(r);F.current=r;let N=(0,K.useRef)(null),H=(0,K.useRef)(null),S=(0,K.useRef)(null),C=(0,K.useRef)(null),D=(0,K.useRef)(null),le=(0,K.useRef)(!1),Z=(0,K.useId)(),X=(0,K.useId)(),Y=qe(),T=Y.createPortal!==void 0,I=Y.IconBranch??Yn,x=Y.IconChevron??Qn,M=o.list,be=M===void 0?void 0:Ai(M.root),W=(0,K.useMemo)(()=>zn(M?.branches??[],c),[M,c]),j=(0,K.useCallback)(()=>{s(!1),u(""),b(null)},[]),G=(0,K.useCallback)(()=>{le.current=!0,j(),H.current?.focus({preventScroll:!0})},[j]),E=(0,K.useCallback)(()=>{le.current=!0,j()},[j]);(0,K.useEffect)(()=>{j(),a(null),r!==void 0&&e.load(r)},[e,r,j]),(0,K.useLayoutEffect)(()=>{i&&C.current?.focus({preventScroll:!0})},[i]),(0,K.useLayoutEffect)(()=>{if(i||!le.current)return;le.current=!1;let O=document.activeElement;(O===null||O===document.body||O===H.current||N.current?.contains(O)===!0)&&H.current?.focus({preventScroll:!0})},[i]),(0,K.useEffect)(()=>{p(Jt(W))},[W]),(0,K.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[m,W]),(0,K.useEffect)(()=>{if(!i)return;let O=we=>{we.key!=="Escape"||we.isComposing||(we.preventDefault(),G())};return document.addEventListener("keydown",O),()=>document.removeEventListener("keydown",O)},[i,G]);let $=Mi(Y,i,H,S);Pi(Y,N,S,T,i,E);let B=()=>{if(i){j();return}s(!0),r!==void 0&&e.load(r)},_=()=>{r!==void 0&&e.load(r)},V=async O=>{if(y!==null||O.worktreePath!==void 0)return;if(O.current){G();return}if(r===void 0)return;a(O.name);let we=await e.switchTo(r,O.name);if(F.current===r&&(a(null),!!we.switched)){if(e.load(r),we.stash?.conflict===!0){b(we.stash);return}G()}},ee=()=>{let O=Kn(W,m);O!==void 0&&V(O)},P=O=>{if(!(O.metaKey||O.ctrlKey||O.altKey)&&!O.nativeEvent.isComposing){if(O.key==="ArrowDown"||O.key==="ArrowUp"){O.preventDefault();let we=O.key==="ArrowDown"?1:-1;p(he=>$n(W,he,we));return}O.key==="Enter"&&(O.preventDefault(),ee())}};if(r===void 0)return null;let ue=M?.branches.find(O=>O.current)?.name,ae=M===void 0?t("branch.loading"):M.detached?M.headHash??t("head.detached"):ue??t("branch.unborn");if(!i&&M?.isRepository!==!0)return null;let ge=`${t("head.detached")} ${M?.headHash??""}`.trim(),Fe=M?.detached===!0?ge:ae,He=M?.isRepository===!0?M.worktree:void 0,ve=He===void 0?void 0:Ii(He,t),ze=t("branch.worktreeSep"),Ee=ve===void 0?Fe:ve.description,We=ve===void 0||He?.dirty!==!0?`${t("branch.title")}: ${Fe}`:`${t("branch.title")}: ${Fe}${ze}${ve.description}`,Qe=o.error===vt?t("state.noService.title"):o.error,Ze=(0,q.jsxs)("div",{ref:S,id:X,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:Zn,maxWidth:Ti,...$},children:[f?.conflict===!0?(0,q.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,q.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),f.message===void 0||f.message===""?null:(0,q.jsx)("span",{className:"gx-branch-warning-detail",children:f.message})]}):null,M===void 0||be===void 0?null:(0,q.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:M.root,children:[(0,q.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,q.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,q.jsx)("span",{className:"gx-branch-scope-parent",children:be.parent}),(0,q.jsx)("span",{className:"gx-branch-scope-name",children:be.name})]})]}),(0,q.jsx)("input",{ref:C,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:c,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":M===void 0?void 0:Z,"aria-activedescendant":m>=0&&M!==void 0?`${Z}-option-${m}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:O=>u(O.target.value),onKeyDown:P}),Qe!==void 0?(0,q.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,q.jsx)("span",{className:"gx-branch-error-text",children:Qe}),(0,q.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:_,children:t("action.retry")})]}):null,o.status==="loading"&&M===void 0?(0,q.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,M!==void 0?(0,q.jsxs)("div",{className:"gx-branch-list",id:Z,role:"listbox","aria-label":t("branch.title"),children:[M.branches.length===0?(0,q.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,M.branches.length>0&&W.length===0?(0,q.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,W.map((O,we)=>{let he=O.branch,me=we===m;return(0,q.jsxs)("button",{ref:me?D:void 0,type:"button",role:"option",id:`${Z}-option-${we}`,"aria-selected":me,"data-active":me?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${he.name}`,"data-current":he.current?"true":void 0,"aria-current":he.current?"true":void 0,title:he.worktreePath===void 0?he.name:`${he.name} ${t("branch.worktree")}: ${he.worktreePath}`,disabled:y!==null||he.worktreePath!==void 0,onClick:()=>{V(he)},children:[(0,q.jsx)("span",{className:"gx-branch-row-name",children:Li(he.name,O.ranges)}),he.worktreePath===void 0?null:(0,q.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),he.current?(0,q.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},he.name)})]}):null]});return(0,q.jsxs)("div",{className:"gx-branch-action",ref:N,children:[(0,q.jsxs)("button",{ref:H,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":We,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?X:void 0,title:Ee,onClick:B,children:[(0,q.jsx)(I,{className:"gx-branch-icon"}),(0,q.jsx)("span",{className:"gx-branch-name",title:Fe,children:ae}),ve===void 0||He?.dirty!==!0?null:(0,q.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:ve.dot?t("branch.worktreeDirty"):void 0,children:[ve.additions>0?(0,q.jsxs)("span",{className:"gx-branch-add",children:["+",ve.additions]}):null,ve.deletions>0?(0,q.jsxs)("span",{className:"gx-branch-del",children:["\u2212",ve.deletions]}):null,ve.dot?(0,q.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}),(0,q.jsx)(x,{className:"gx-branch-chevron"})]}),i?Y.createPortal===void 0?Ze:Y.createPortal(Ze,document.body):null]})}return n}function nr(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function Ct(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function Rt(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function St(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function rr(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var Ni={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function et(e){return Ni[e]}var or={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function Di(e,t){return(or[e]??0)>=(or[t]??0)?e:t}function ir(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function en(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function Fi(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:Di(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let s=i[0];if(s==="1"){let c=i.slice(2),u=c.slice(0,2),m=en(c,7);m!==""&&r({path:m,status:ir(u),staged:u[0]!==".",isDirectory:!1})}else if(s==="2"){let c=i.slice(2),u=c.slice(0,2),m=en(c,8),p=t[o+1]??"";m!==""&&p!==""&&(o+=1,r({path:m,status:ir(u),staged:u[0]!==".",isDirectory:!1,origPath:p}))}else if(s==="u"){let c=i.slice(2),u=en(c,9);u!==""&&r({path:u,status:"conflicted",staged:!1,isDirectory:!1})}else if(s==="?"){let c=i.slice(2);if(c==="")continue;let u=c.endsWith("/");r({path:u?c.slice(0,-1):c,status:"untracked",staged:!1,isDirectory:u})}}return[...n.values()]}function Wi(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function tn(e){let t=new Map;for(let n of e){let r=Wi(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function at(e){return tn(Fi(e))}function nn(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let s=Math.floor(i/7);if(s<5)return`${s}w`;let c=Math.floor(i/30);return c<12?`${c}mo`:`${Math.floor(i/365)}y`}function Tt(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:nn(e.time,t)}}function Mt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function ar({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=typeof n=="string"?n.trim().toLowerCase():"";if(i===""||typeof r!="string")return;let s=r.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(s==="")return;let c=Number.isFinite(o)&&o>0?Math.floor(o):1,u=`git:${i}:${String(c)}:${s}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("fs-explorer",u);let m=e.openViewOrSwitch("fs-explorer",u);if(m.focused){e.viewFocus?.take?.("fs-explorer");return}if(m.opened)return;e.viewFocus?.take?.("fs-explorer")}e.views?.open(t,"fs-explorer",u)!==!0&&e.openView?.("fs-explorer",u)!==!0&&e.viewFocus?.request?.("fs-explorer",u)}}function sr({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(r==="")return;let o=`compare:${r}:HEAD`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("pr-explorer",o);let i=e.openViewOrSwitch("pr-explorer",o);if(i.focused){e.viewFocus?.take?.("pr-explorer");return}if(i.opened)return;e.viewFocus?.take?.("pr-explorer")}e.views?.open(t,"pr-explorer",o)!==!0&&e.openView?.("pr-explorer",o)!==!0&&e.viewFocus?.request?.("pr-explorer",o)}}function cr({seam:e,sessionId:t}){return n=>{let r=typeof n=="string"?n.trim().toLowerCase():"";if(!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.("review-map",o);let i=e.openViewOrSwitch("review-map",o);if(i.focused){e.viewFocus?.take?.("review-map");return}if(i.opened)return;e.viewFocus?.take?.("review-map")}e.views?.open(t,"review-map",o)!==!0&&e.openView?.("review-map",o)!==!0&&e.viewFocus?.request?.("review-map",o)}}var Gi=/^commit:([0-9a-f]{4,64})$/iu;function lr(e){if(e===void 0)return;let t=Gi.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var dr=24;function Et(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),s=Math.max(0,e.length-i-o*2),c=Math.floor(Math.max(0,t.scrollTop)/n)-o,u=Math.min(Math.max(c,0),s),m=Math.min(e.length,u+i+o*2);return{rows:e.slice(u,m),startIndex:u,endIndex:m}}function ur(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return nr({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function mr(e){let t=[],n=[],r=[],o=0,i=[],s=()=>r.length===0?o++:(r.sort((p,y)=>p-y),r.shift()??o++),c=m=>{m!==null&&!r.includes(m)&&r.push(m)},u=()=>{let m=t.indexOf(null);return m>=0?m:(t.push(null),n.push(null),t.length-1)};for(let m of e){let p=[...t],y=[...n],a=p.indexOf(m.hash),f=a>=0;f||(a=u());let b=f?n[a]??null:null;b===null&&(b=s(),n[a]=b);for(let S=0;S<p.length;S+=1)S!==a&&p[S]===m.hash&&(c(n[S]??null),t[S]=null,n[S]=null);let F=m.parents[0];F===void 0?(c(n[a]??null),t[a]=null,n[a]=null):(t[a]=F,n[a]=b);let N=[];for(let S=1;S<m.parents.length;S+=1){let C=m.parents[S];if(C===void 0)continue;let D=t.indexOf(C);D<0&&(D=u(),t[D]=C),n[D]===null&&(n[D]=s()),N.push(D)}let H=[];for(let S=0;S<p.length;S+=1){let C=p[S];if(C===null)continue;let D=y[S]??b;C===m.hash?H.push({kind:"into",from:S,to:a,color:D}):H.push({kind:"pass",from:S,to:S,color:D})}F!==void 0&&H.push({kind:"out",from:a,to:a,color:n[a]??b});for(let S of N)H.push({kind:"out",from:a,to:S,color:n[S]??b});for(i.push({lane:a,color:b,merge:m.parents.length>=2,segments:H});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function pr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function Be(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function hr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function fr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function gr(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),s=e.right+r;s>i&&(s=e.left-t.width-r,s<o&&(s=Math.min(i,Math.max(o,e.left))));let c=Math.max(o,n.height-t.height-o),u=e.bottom+r,m=e.top-t.height-r,p;return u<=c?p=Math.max(o,u):m>=o?p=m:p=Math.min(c,Math.max(o,e.top)),{left:s,top:p}}var yr="dsh-git-explorer-styles",Bi=`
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
`;function xr(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${yr}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=yr,n.textContent=Bi,e.head.appendChild(n),()=>{n.remove()}}var br="lionad.git",Oi="@",rn=60;function _i(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=rn)return t;let n=t.slice(0,rn),r=n.lastIndexOf(" ");return`${(r>rn*.75?n.slice(0,r):n).trimEnd()}\u2026`}function zi(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function vr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function $i(e,t,n){return{hash:e.hash,subject:_i(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:zi(e.time),short:t}}function wr(e,t,n=[]){let r=$i(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:vr(r),ref:JSON.stringify(r)}}function Ki(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:vr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function Vi(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function kr(e,t){let n={source:br,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function Cr(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function Rr(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,s=i?.request,c=i?.take,u=t.openViewOrSwitch,m=t.currentSessionId;return{openView:typeof r=="function"?(p,y,a)=>r.call(n,p,y,a)===!0:typeof o=="function"?(p,y,a)=>o.call(t,y,a):void 0,requestFocus:typeof s=="function"?(p,y)=>{s.call(i,p,y)}:void 0,takeFocus:typeof c=="function"?p=>{c.call(i,p)}:void 0,openViewOrSwitch:typeof u=="function"?(p,y)=>u.call(t,p,y):void 0,currentSessionId:typeof m=="function"?()=>m.call(t):void 0}}function qi(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function ji(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function Ui(e,t,n){let r=ji(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Ie,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Ie,i),e.openViewOrSwitch?.(Ie)?.opened===!0?!0:(e.takeFocus?.(Ie),!1)):e.openViewOrSwitch?.(Ie,i)?.focused===!0}function Xi(e=()=>({})){return{trigger:Oi,name:br,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:Vi,async serialize(t){return Ki(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=qi(t)??o.currentSessionId?.();return Ui(o,i,r)}catch{return!1}}}}function Ji(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function Sr(e,t){let n=Xi(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],s=>{s.effect(()=>(r=s.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let s=e.get?.("inputTriggers");if(Ji(s))return r=s.registerSource(n),i}catch{}return i}var h=require("react");var ce=require("react");function Tr(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(s=>s.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var te=require("react/jsx-runtime");function Je(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function Yi(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function Qi(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Zi(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function ea({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,te.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,te.jsxs)(te.Fragment,{children:[(0,te.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,te.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function Mr({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:s}){let c=(0,ce.useRef)(null),u=(0,ce.useRef)(null),[m,p]=(0,ce.useState)(()=>s?.query??""),y=(0,ce.useMemo)(()=>Tr(e,m),[e,m]),a=(0,ce.useMemo)(()=>Yi(y),[y]),f=(0,ce.useMemo)(()=>a.map(Je),[a]),b=e.reduce((x,M)=>x+M.files.length,0),F=(0,ce.useMemo)(()=>y.reduce((x,M)=>x+M.files.length,0),[y]),N=m.trim()!=="",[H,S]=(0,ce.useState)(()=>s?.cursor),C=(0,ce.useMemo)(()=>H===void 0?-1:f.indexOf(H),[H,f]),D=(0,ce.useCallback)(x=>{s!==void 0&&(x===void 0?delete s.cursor:s.cursor=x),S(x)},[s]),le=(0,ce.useRef)(0);(0,ce.useEffect)(()=>{C>=0&&(le.current=C)},[C]);let Z=(0,ce.useRef)(a);Z.current=a;let X=(0,ce.useRef)(!1);(0,ce.useEffect)(()=>{if(!o||X.current)return;if(X.current=!0,i(),C>=0){Zi(u.current,C);return}Qi(c.current);let x=Z.current.find(M=>M.kind==="file");x!==void 0&&D(Je(x))},[o,C,i]);let Y=(0,ce.useRef)(s?.scrollTop);(0,ce.useEffect)(()=>{let x=u.current,M=Y.current;x===null||M===void 0||(Y.current=void 0,x.scrollTop=M)},[]),(0,ce.useEffect)(()=>{if(H===void 0||C>=0||a.length===0)return;let x=a[Math.min(le.current,a.length-1)];x!==void 0&&D(Je(x))},[C,H,a]);let T=(0,ce.useCallback)(x=>{let M=f[x];M!==void 0&&(D(M),u.current?.focus({preventScroll:!0}))},[f]);(0,ce.useEffect)(()=>{if(C<0)return;u.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[C,H]);let I=(0,ce.useCallback)(x=>{let M=Rt({key:x.key,composing:x.nativeEvent.isComposing,alt:x.altKey,ctrl:x.ctrlKey,meta:x.metaKey,shift:x.shiftKey});if(M===null)return;if(x.preventDefault(),M==="activate"){let E=C<0?void 0:a[C];E?.kind==="file"&&!E.file.isDirectory&&r(E.file.path,1);return}let be=u.current?.clientHeight??480,j=u.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,G=St(C<0?void 0:C,M,a.length,Ct(be,j));G!==void 0&&T(G)},[C,T,r,a]);return(0,te.jsxs)("section",{ref:c,className:"gx-pane","data-testid":"git-changes",children:[(0,te.jsxs)("header",{className:"gx-pane-head",children:[(0,te.jsx)("span",{children:n("changes.title")}),(0,te.jsx)("span",{className:"gx-count",children:N?`${String(F)} / ${String(b)}`:b}),(0,te.jsx)("span",{className:"gx-spacer"}),(0,te.jsx)("input",{className:"gx-filter",type:"search",value:m,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:x=>{let M=x.currentTarget.value;s!==void 0&&(M===""?delete s.query:s.query=M),p(M)}})]}),(0,te.jsx)("div",{className:"gx-scroll",ref:u,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"own",onKeyDown:I,onScroll:x=>{s!==void 0&&(s.scrollTop=x.currentTarget.scrollTop)},children:b===0?(0,te.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,te.jsx)("strong",{children:n("changes.empty")})}):a.length===0?(0,te.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,te.jsx)("strong",{children:n("changes.noMatch")})}):a.map(x=>x.kind==="group"?(0,te.jsxs)("div",{className:"gx-group-head","data-cursor":Je(x)===H?"true":"false",children:[(0,te.jsx)("span",{className:"gx-group-dir",children:x.dir===""?n("changes.root"):x.dir}),(0,te.jsx)("span",{className:"gx-count",children:x.count})]},Je(x)):(0,te.jsxs)("button",{type:"button",className:"gx-file","data-status":x.file.status,"data-directory":x.file.isDirectory?"true":"false","data-renamed":x.file.origPath===void 0?"false":"true","data-cursor":Je(x)===H?"true":"false","data-testid":"git-change-file",title:x.file.isDirectory?`${n(`status.${x.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${x.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{D(Je(x)),u.current?.focus({preventScroll:!0}),x.file.isDirectory||r(x.file.path,1)},children:[(0,te.jsx)("span",{className:"gx-badge","data-status":x.file.status,children:et(x.file.status)}),(0,te.jsxs)("span",{className:"gx-file-name",children:[Be(x.file.path),x.file.origPath===void 0?null:(0,te.jsx)("span",{className:"gx-file-orig",children:Be(x.file.origPath)})]}),(0,te.jsx)("span",{className:"gx-file-stats",children:(0,te.jsx)(ea,{stat:t.get(x.file.path)})})]},Je(x)))})]})}var oe=require("react"),Er=require("react-dom");var k=require("react/jsx-runtime"),ta=200,na=40,ra=24,oa=7;function ia({additions:e,deletions:t}){return e===null&&t===null?(0,k.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,k.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function aa(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function sa({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,k.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,k.jsx)("strong",{children:t("preview.unavailable")}),(0,k.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,k.jsxs)(k.Fragment,{children:[r.text===""?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,k.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,k.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function ca({preview:e,hash:t,t:n}){let r=(0,oe.useRef)(null),o=(0,oe.useRef)(null),[i,s]=(0,oe.useState)(null),[c,u]=(0,oe.useState)(!1);return(0,oe.useLayoutEffect)(()=>{let m=r.current;if(m===null)return;let p=m.getBoundingClientRect();s(gr(e.anchor,{width:p.width,height:p.height},{width:window.innerWidth,height:window.innerHeight}));let y=o.current;u(y!==null&&y.scrollHeight>y.clientHeight+1)},[e]),typeof document>"u"?null:(0,Er.createPortal)((0,k.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":c?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,k.jsxs)("div",{className:"gx-preview-head",children:[(0,k.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:et(e.file.status)}),(0,k.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:Be(e.file.path)}),(0,k.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,oa)} \xB7 ${n("preview.revision")}`})]}),(0,k.jsx)("div",{className:"gx-preview-body",children:(0,k.jsx)(sa,{preview:e,t:n,textRef:o})})]}),document.body)}function Pr({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:s,onReviewCommit:c,refs:u,inputActions:m,phase:p,sourceAvailable:y,onReference:a}){let[f,b]=(0,oe.useState)({kind:"idle"}),[F,N]=(0,oe.useState)(0),H=(0,oe.useRef)(new Map),S=(0,oe.useRef)(!1),[C,D]=(0,oe.useState)({kind:"idle"}),le=(0,oe.useRef)(fr(ra)),Z=(0,oe.useRef)(void 0),X=(0,oe.useRef)(void 0),Y=(0,oe.useRef)(void 0),T=(0,oe.useRef)(null),I=(0,oe.useCallback)(()=>{Z.current=void 0,X.current!==void 0&&(window.clearTimeout(X.current),X.current=void 0),Y.current?.abort(),Y.current=void 0,D(E=>E.kind==="idle"?E:{kind:"idle"})},[]),x=(0,oe.useCallback)((E,$)=>{if(I(),t===void 0)return;let B=$.getBoundingClientRect(),_={left:B.left,top:B.top,right:B.right,bottom:B.bottom},V=hr(t,E.path);Z.current=V,X.current=window.setTimeout(()=>{if(X.current=void 0,Z.current!==V)return;let ee=le.current.get(V);if(ee!==void 0){D({kind:"ready",file:E,anchor:_,page:ee});return}if(e===void 0||n===void 0||typeof n.show!="function"){D({kind:"unavailable",file:E,anchor:_,message:r("preview.noService")});return}let P=new AbortController;Y.current=P,D({kind:"loading",file:E,anchor:_}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:E.path,offset:1,limit:na},P.signal)).then(ue=>{if(P.signal.aborted||Z.current!==V)return;let ae=Pe(ue);if(!ae.ok){D({kind:"unavailable",file:E,anchor:_,message:ae.message});return}let ge=ae.result;if(!ge.ok){D({kind:"unavailable",file:E,anchor:_,message:aa(ge.error.code,ge.error.message,r)});return}le.current.set(V,ge.page),D({kind:"ready",file:E,anchor:_,page:ge.page})}).catch(ue=>{P.signal.aborted||Z.current!==V||D({kind:"unavailable",file:E,anchor:_,message:Ne(ue)})}).finally(()=>{Y.current===P&&(Y.current=void 0)})},ta)},[I,t,n,e,r]);(0,oe.useEffect)(()=>{if(t===void 0){b({kind:"idle"});return}let E=H.current.get(t);if(E!==void 0){b({kind:"ready",detail:E});return}if(n===void 0||e===void 0){b({kind:"failed",message:r("state.noService.description")});return}let $=!0;return b({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(B=>{if(!$)return;let _=Pe(B);if(!_.ok){b({kind:"failed",message:_.message});return}let V=_.result;V.ok?(H.current.set(t,V.detail),b({kind:"ready",detail:V.detail})):b({kind:"failed",message:V.error.message===""?V.error.code:V.error.message})}).catch(B=>{$&&b({kind:"failed",message:Ne(B)})}),()=>{$=!1}},[t,n,e,F,r]),(0,oe.useEffect)(()=>{if(C.kind==="idle")return;let E=$=>{$.key==="Escape"&&I()};return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[C.kind,I]),(0,oe.useEffect)(()=>{let E=T.current;if(E===null)return;let $=()=>I();return E.addEventListener("scroll",$,{passive:!0}),()=>E.removeEventListener("scroll",$)},[I]),(0,oe.useEffect)(()=>{I()},[t,F,e,n,I]),(0,oe.useEffect)(()=>()=>{Z.current=void 0,X.current!==void 0&&window.clearTimeout(X.current),Y.current?.abort()},[]);let M=Tt(f.kind==="ready"?f.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),be=Cr({sessionId:e,hasComposer:m!==void 0&&typeof m.captureInsertion=="function",phase:p,sourceAvailable:y===!0}),W=be.enabled&&f.kind==="ready"&&a!==void 0,j=be.enabled?f.kind==="ready"?void 0:r("detail.empty"):r(be.reasonKey),G=()=>{if(!(!W||S.current||f.kind!=="ready"||a===void 0)){S.current=!0;try{a(wr(f.detail,M.shortHash,u??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{S.current=!1}}};return(0,k.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,k.jsxs)("header",{className:"gx-detail-head",children:[(0,k.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,k.jsx)("span",{className:"gx-hash",children:M.shortHash}),(0,k.jsx)("span",{className:"gx-spacer",style:{flex:1}}),s===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>s(t),children:r("compare.action")}),c===void 0||t===void 0?null:(0,k.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>c(t),children:r("review.action")}),(0,k.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!W,"aria-disabled":!W,title:j??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:G,children:r("reference.action")})]}),(0,k.jsx)("div",{className:"gx-detail-body",ref:T,children:f.kind==="idle"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):f.kind==="loading"?(0,k.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):f.kind==="failed"?(0,k.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,k.jsx)("strong",{children:r("detail.failed")}),(0,k.jsx)("span",{children:f.message}),(0,k.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>N(E=>E+1),children:r("action.retry")})]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("div",{className:"gx-detail-subject",children:f.detail.subject}),(0,k.jsxs)("div",{className:"gx-detail-meta",children:[(0,k.jsx)("span",{className:"gx-author",children:f.detail.author}),(0,k.jsx)("span",{children:M.relative}),(0,k.jsx)("span",{title:new Date(f.detail.time*1e3).toLocaleString(),children:new Date(f.detail.time*1e3).toLocaleDateString()})]}),(0,k.jsxs)("div",{className:"gx-parents",children:[(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),f.detail.parents.length===0?(0,k.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):f.detail.parents.map(E=>(0,k.jsx)("button",{type:"button",className:"gx-parent",title:E,onClick:()=>o(E),children:E.slice(0,7)},E))]}),f.detail.body===""?null:(0,k.jsx)("pre",{className:"gx-body-text",children:f.detail.body}),(0,k.jsxs)("div",{className:"gx-detail-files",children:[(0,k.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(f.detail.files.length)}`}),f.detail.files.length===0?(0,k.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):tn(f.detail.files).map(E=>(0,k.jsxs)("div",{className:"gx-detail-group",children:[(0,k.jsx)("div",{className:"gx-detail-dir",children:E.dir===""?r("changes.root"):E.dir}),E.files.map($=>(0,k.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:$.path,onClick:()=>i?.($.path),onMouseEnter:B=>x($,B.currentTarget),onMouseLeave:I,children:[(0,k.jsx)("span",{className:"gx-badge","data-status":$.status,children:et($.status)}),(0,k.jsxs)("span",{className:"gx-file-name",children:[Be($.path),$.origPath===void 0?null:(0,k.jsx)("span",{className:"gx-file-orig",children:Be($.origPath)})]}),(0,k.jsx)("span",{className:"gx-file-stats",children:(0,k.jsx)(ia,{additions:$.additions,deletions:$.deletions})})]},$.path))]},E.dir===""?".":E.dir))]})]})}),C.kind==="idle"?null:(0,k.jsx)(ca,{preview:C,hash:t??"",t:r})]})}var ie=require("react/jsx-runtime");function la(e,t){let n=0,r=0,o=0;for(let i of e)for(let s of i.files){let c=t.get(s.path);c!==void 0&&(n+=c.additions??0,r+=c.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function Hr({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((s,c)=>s+c.files.length,0),i=la(e,t);return(0,ie.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,ie.jsxs)("header",{className:"gx-detail-head",children:[(0,ie.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,ie.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,ie.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,ie.jsxs)("span",{className:"gx-detail-stats",children:[(0,ie.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,ie.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,ie.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(s=>(0,ie.jsxs)("div",{className:"gx-detail-group",children:[(0,ie.jsxs)("div",{className:"gx-group-head",children:[(0,ie.jsx)("span",{className:"gx-group-dir",children:s.dir===""?n("changes.root"):s.dir}),(0,ie.jsx)("span",{className:"gx-count",children:s.files.length})]}),s.files.map(c=>(0,ie.jsxs)("button",{type:"button",className:"gx-file","data-status":c.status,"data-directory":c.isDirectory?"true":"false","data-testid":"git-change-file",title:c.isDirectory?`${n(`status.${c.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${c.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{c.isDirectory||r(c.path,1)},children:[(0,ie.jsx)("span",{className:"gx-badge","data-status":c.status,children:et(c.status)}),(0,ie.jsxs)("span",{className:"gx-file-name",children:[Be(c.path),c.origPath===void 0?null:(0,ie.jsx)("span",{className:"gx-file-orig",children:Be(c.origPath)})]}),(0,ie.jsx)("span",{className:"gx-file-stats",children:(0,ie.jsx)(da,{stat:t.get(c.path)})})]},c.path))]},s.dir))})]})}function da({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,ie.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,ie.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var U=require("react");var ua=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function st(e){return ua.test(e)}function ma(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function Ar(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!0}:{},...e==="reset"?{resetMode:"soft"}:{}}}function Ir(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function pa(e,t,n,r){if(!st(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return fa(e,t,n);if(e.kind==="cherry-pick")return Lr(e,"cherry-pick",t);if(e.kind==="revert")return Lr(e,"revert",t);if(e.kind==="reset")return ha(e,t,n,r);let o=ma(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function ha(e,t,n,r){let o=n!==void 0&&st(n)?{expectedHead:n}:{},i=e.resetMode??"soft",s=on(e,r);return s!==null?{ok:!1,issue:s}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function on(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function fa(e,t,n){let r=n!==void 0&&st(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward!==!1,...r}}}function Lr(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function Nr(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=pa(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function Pt(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function Dr(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function Fr(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function Wr(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var Se="uncommitted",Ht={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},Re={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"},De={checkoutTag:"ref.checkoutTag",deleteTag:"ref.deleteTag",copyTag:"ref.copyTag",checkoutBranch:"ref.checkoutBranch",renameBranch:"ref.renameBranch",deleteBranch:"ref.deleteBranch",copyBranch:"ref.copyBranch",copyRemote:"ref.copyRemote"};function an(e){if(!(e===void 0||e.hash===Se))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function Gr(e,t,n={}){if(e===void 0)return[];let r=[{id:Ht.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:Ht.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!st(e.hash),s=i?t("commit.menu.disabled.hash"):void 0,c=(u,m,p="create")=>({id:u,label:m,group:p,...i?{disabled:!0,reason:s}:{}});return o.push(c(Re.addTag,t("commit.menu.addTag"))),o.push(c(Re.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(c(Re.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(c(Re.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(c(Re.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(c(Re.merge,t("commit.menu.merge"),"integrate")),o.push(c(Re.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(c(Re.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function Br(e){if(e===Re.checkout)return"checkout";if(e===Re.addTag)return"add-tag";if(e===Re.createBranch)return"create-branch";if(e===Re.cherryPick)return"cherry-pick";if(e===Re.revert)return"revert";if(e===Re.merge)return"merge";if(e===Re.rebase)return"rebase";if(e===Re.reset)return"reset"}function Or(e,t){if(t===Ht.copyHash)return e.hash;if(t===Ht.copySubject)return e.subject}function _r(e){if(!(e===void 0||e.name===""))return{kind:e.kind,name:e.name,current:e.kind==="branch"&&e.head}}function zr(e,t){if(e===void 0)return[];let n=()=>({disabled:!0,reason:t("ref.menu.disabled.nextSlice")});switch(e.kind){case"tag":return[{id:De.checkoutTag,label:t("ref.menu.checkoutTag"),group:"ref",...n()},{id:De.deleteTag,label:t("ref.menu.deleteTag"),group:"ref",...n()},{id:De.copyTag,label:t("ref.menu.copyTag"),group:"copy"}];case"branch":return[{id:De.checkoutBranch,label:t("ref.menu.checkoutBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.currentBranch")}:n()},{id:De.renameBranch,label:t("ref.menu.renameBranch"),group:"ref",...n()},{id:De.deleteBranch,label:t("ref.menu.deleteBranch"),group:"ref",...n()},{id:De.copyBranch,label:t("ref.menu.copyBranch"),group:"copy"}];case"remote":return[{id:De.copyRemote,label:t("ref.menu.copyRemote"),group:"copy"}]}}function $r(e,t){switch(e.kind){case"tag":return t===De.copyTag?e.name:void 0;case"branch":return t===De.copyBranch?e.name:void 0;case"remote":return t===De.copyRemote?e.name:void 0}}function Kr(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var ct=require("react/jsx-runtime");function Vr(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function qr({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=u=>u*o+o/2,s=n/2,c=e.segments.map((u,m)=>{let p=i(u.from),y=i(u.to),a=u.kind==="pass"?`M ${String(p)} 0 L ${String(y)} ${String(n)}`:u.kind==="into"?`M ${String(p)} 0 C ${String(p)} ${String(n*.55)}, ${String(y)} ${String(n*.45)}, ${String(y)} ${String(s)}`:`M ${String(p)} ${String(s)} C ${String(p)} ${String(n*.55)}, ${String(y)} ${String(n*.45)}, ${String(y)} ${String(n)}`;return(0,ct.jsx)("path",{d:a,fill:"none",stroke:Vr(u.color),strokeWidth:1.4,strokeLinecap:"round"},`${u.kind}-${String(u.from)}-${String(u.to)}-${String(m)}`)});return(0,ct.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[c,(0,ct.jsx)("circle",{cx:i(e.lane),cy:s,r:e.merge?4:3.2,fill:Vr(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var sn="git-explorer.leftColumnWidth";function cn(e){return Math.min(560,Math.max(240,e))}function Ur(e){if(e==null)return null;let t;try{t=e.getItem(sn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function Lt(e,t){let n=Math.round(cn(t));if(e!=null)try{e.setItem(sn,String(n))}catch{}return n}function Xr(e){if(e!=null)try{e.removeItem(sn)}catch{}}function lt(e,t){return Math.round(e)===Math.round(t)}var jr=16;function Jr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-jr};case"ArrowRight":return{kind:"nudge",delta:jr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var dt=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],dn="git-explorer.historyColumns",Yr=16,Oe={time:84,author:96,hash:68};function Qr(e){return dt.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function un(e,t){let n=Qr(e);return Math.min(n.max,Math.max(n.min,t))}function ln(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=Qr(t);return n<r.min||n>r.max?null:n}function ga(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function mn(e){if(e==null)return Oe;let t;try{t=e.getItem(dn)}catch{return Oe}if(t===null)return Oe;let n=ga(t);return n===null?Oe:{time:ln(n,"time")??Oe.time,author:ln(n,"author")??Oe.author,hash:ln(n,"hash")??Oe.hash}}function ya(e,t){if(e==null)return;let n={};for(let r of dt){let o=t[r.id];o!==Oe[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(dn):e.setItem(dn,JSON.stringify(n))}catch{}}function At(e,t,n){let r=Math.round(un(t,n)),o={...mn(e),[t]:r};return ya(e,o),o}function Zr(e,t){if(t)return null;switch(e){case"ArrowLeft":return{kind:"nudge",delta:-Yr};case"ArrowRight":return{kind:"nudge",delta:Yr};case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}function eo(e,t){return lt(e,t)}var L=require("react/jsx-runtime");var xa=12;function ba(e,t,n,r){if(e===void 0)return;if(e===Se)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function pn(e){return Math.min(116,Math.max(36,e*12))}function va(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function to(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function wa(e,t){if(!(e.target instanceof Element))return;let n=e.target.closest("[data-ref-kind]");if(n===null)return;let r=n.dataset.refKind,o=n.dataset.refName;return t.find(i=>i.kind===r&&i.name===o)}function ka({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:s,head:c,cursor:u,onSelect:m,onOpenMenu:p,onOpenRefMenu:y}){return(0,L.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":s?"true":"false","data-head":c?"true":"false","data-cursor":u?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>m(e.hash),onContextMenu:a=>{let f=wa(a,e.refs),b=f===void 0?void 0:_r(f);if(b!==void 0&&y!==void 0){a.preventDefault(),a.stopPropagation(),y(b,a.clientX,a.clientY,a.currentTarget);return}p!==void 0&&(a.preventDefault(),a.stopPropagation(),p(a.clientX,a.clientY,a.currentTarget))},onKeyDown:a=>{if(p===void 0||!to(a))return;a.preventDefault(),a.stopPropagation();let f=a.currentTarget.getBoundingClientRect();p(f.left,f.bottom,a.currentTarget)},children:[n===void 0?(0,L.jsx)("span",{className:"gx-graph",style:{width:pn(r)}}):(0,L.jsx)(qr,{row:n,laneCount:r,height:o}),(0,L.jsxs)("span",{className:"gx-subject",children:[(0,L.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(a=>(0,L.jsxs)("span",{className:"gx-ref","data-kind":a.kind,"data-ref-kind":a.kind,"data-ref-name":a.name,children:[(0,L.jsx)("span",{className:"gx-ref-name",children:Kr(a.name)}),(0,L.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:a.name})]},`${a.kind}:${a.name}`))}),(0,L.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,L.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:nn(e.time)}),(0,L.jsx)("span",{className:"gx-author",children:e.author}),(0,L.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function Ca({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:s,onSelect:c}){let u=pn(t),p=u/Math.max(1,t)/2,y=0,a=0,f=0;for(let b of e.groups)for(let F of b.files){let N=e.stats.get(F.path);N!==void 0&&(y+=N.additions??0,a+=N.deletions??0,f+=1)}return(0,L.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:s("uncommitted.hint"),onClick:c,children:[(0,L.jsx)("svg",{className:"gx-graph",width:u,height:n,viewBox:`0 0 ${String(u)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,L.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:p,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,L.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,L.jsx)("span",{className:"gx-subject-text",children:`${s("uncommitted.label")} (${String(e.fileCount)})`})}),(0,L.jsx)("span",{className:"gx-time",children:f===0?null:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("span",{className:"gx-add",children:`+${String(y)}`})," ",(0,L.jsx)("span",{className:"gx-del",children:`-${String(a)}`})]})}),(0,L.jsx)("span",{className:"gx-author"}),(0,L.jsx)("span",{className:"gx-hash"})]})}var Ra=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function Sa({widths:e,gutter:t,t:n,onPointerDown:r,onPointerMove:o,onPointerEnd:i,onKeyDown:s,onReset:c}){let u=m=>dt.find(p=>p.id===m);return(0,L.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:Ra.map(m=>{let p=m.id==="graph"||m.id==="subject"?void 0:u(m.id);return(0,L.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${m.id}`,children:[(0,L.jsx)("span",{className:"gx-colhead-label",children:n(m.key)}),p===void 0?null:(0,L.jsx)("span",{className:"gx-col-handle",role:"separator","aria-orientation":"vertical","aria-label":`${n("history.col.resize")}: ${n(m.key)}`,"aria-valuemin":p.min,"aria-valuemax":p.max,"aria-valuenow":e[p.id],title:n("history.col.resizeHint"),tabIndex:0,"data-testid":`gx-col-handle-${p.id}`,onPointerDown:y=>r(p.id,y),onPointerMove:o,onPointerUp:i,onPointerCancel:i,onLostPointerCapture:i,onKeyDown:y=>s(p.id,y),onDoubleClick:()=>c(p.id)})]},m.id)})})}function no(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:s,loadingMore:c,loadError:u,searching:m,search:p,t:y,onSelect:a,onLoadMore:f,onSearch:b,onSelectUncommitted:F,onCommitMenu:N,onRefMenu:H,memory:S}=e,C=(0,U.useRef)(null),[D,le]=(0,U.useState)(0),[Z,X]=(0,U.useState)(0),Y=(0,U.useRef)(!1),[T]=(0,U.useState)(()=>e.columnStorage===void 0?va():e.columnStorage),[I,x]=(0,U.useState)(()=>mn(T)),[M,be]=(0,U.useState)(0),W=Gn(dr),j=(0,U.useRef)(null),[G,E]=(0,U.useState)(void 0),$=e.workingTree,B=$!==void 0&&$.fileCount>0,_=B?1:0,V=t.length+_,ee=r===void 0?-1:r===Se?B?0:-1:t.findIndex(g=>g.hash===r)+(B?1:0),P=G===void 0?void 0:G<_?Se:t[G-_]?.hash,ue=(0,U.useRef)(void 0),ae=(0,U.useCallback)(g=>{if(S!==void 0){let v=g===void 0?void 0:g<_?Se:t[g-_]?.hash;v===void 0?delete S.cursor:S.cursor=v}E(g)},[S,t,_]),ge=(0,U.useRef)(S?.cursor),Fe=(0,U.useRef)(S?.scrollTop);(0,U.useEffect)(()=>{if(ge.current===void 0)return;if(G!==void 0){ge.current=void 0;return}let g=ba(ge.current,t,B,_);g!==void 0&&(ge.current=void 0,ae(g))},[t,G,B,_]),(0,U.useEffect)(()=>{let g=C.current,v=Fe.current;g===null||v===void 0||(Fe.current=void 0,g.scrollTop=v,le(g.scrollTop))},[]),(0,U.useEffect)(()=>{let g=C.current;if(g===null)return;let v=()=>{X(g.clientHeight),be(Math.max(0,g.offsetWidth-g.clientWidth))};if(v(),typeof ResizeObserver>"u")return;let ne=new ResizeObserver(v);return ne.observe(g),()=>ne.disconnect()},[t.length]),(0,U.useEffect)(()=>{c||(Y.current=!1)},[c]);let He=(0,U.useCallback)(()=>{!s||c||Y.current||(Y.current=!0,f())},[s,c,f]),ve=g=>{let v=g.currentTarget;le(v.scrollTop),S!==void 0&&(S.scrollTop=v.scrollTop),v.scrollTop+v.clientHeight>=v.scrollHeight-160&&He()};(0,U.useEffect)(()=>{let g=P;if(g===void 0)return;let v=g===Se?B?0:-1:t.findIndex(ne=>ne.hash===g)+_;v!==G&&v>=0?ae(v):v<0&&ae(void 0)},[t,G,P,B,_]),(0,U.useEffect)(()=>{let g=ue.current!==r;ue.current=r,!(!g||G===void 0||r===void 0)&&ee>=0&&ee!==G&&ae(ee)},[r,t,G,ee]),(0,U.useEffect)(()=>{if(G===void 0)return;let g=C.current;if(g===null)return;let v=ur({scrollTop:g.scrollTop,viewport:g.clientHeight===0?480:g.clientHeight,rowHeight:W,index:G,rowCount:V});v!==g.scrollTop&&(g.scrollTop=v,le(v),S!==void 0&&(S.scrollTop=v))},[G,V,W,S]),(0,U.useEffect)(()=>{if(G===void 0)return;let g=G-_;g<0||!rr(g,t.length,xa)||He()},[G,t.length,He,_]);let ze=(0,U.useCallback)(g=>{if(N!==void 0&&to(g)){let pe=G??(ee>=0?ee:void 0);if(pe===void 0||pe<_)return;let Ae=t[pe-_];if(Ae===void 0)return;let $e=an(Ae);if($e===void 0)return;g.preventDefault(),ae(pe);let pt=C.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(pe)}"]`),ht=pt?.getBoundingClientRect();N($e,{x:ht?.left??0,y:ht?.bottom??0},pt??g.currentTarget);return}let v=Rt({key:g.key,composing:g.nativeEvent.isComposing,alt:g.altKey,ctrl:g.ctrlKey,meta:g.metaKey,shift:g.shiftKey});if(v===null)return;g.preventDefault();let ne=G??(ee>=0?ee:void 0),de=St(ne,v,V,Ct(Z===0?480:Z,W));if(de===void 0)return;if(ae(de),de===0&&B){F?.();return}let ke=t[de-_];ke!==void 0&&a(ke.hash)},[t,G,B,Z,N,a,F,V,W,_,ee]),Ee=Et(Array.from({length:V},(g,v)=>v),{scrollTop:D,height:Z===0?480:Z,rowHeight:W}),We=Math.max(1,pr(n)),Qe=(0,U.useCallback)((g,v)=>{if(!(v.button!==0||j.current!==null)){v.preventDefault(),v.stopPropagation();try{v.currentTarget.setPointerCapture(v.pointerId)}catch{return}j.current={pointerId:v.pointerId,startX:v.clientX,baseWidth:I[g],restWidth:I[g],id:g},document.body.classList.add("gx-col-resizing")}},[I]),Ze=(0,U.useCallback)(g=>{let v=j.current;if(v===null||v.pointerId!==g.pointerId)return;let ne=un(v.id,v.baseWidth+g.clientX-v.startX);x(de=>({...de,[v.id]:ne}))},[]),O=(0,U.useCallback)(g=>{let v=j.current;if(v===null||v.pointerId!==g.pointerId)return;j.current=null,document.body.classList.remove("gx-col-resizing");try{g.currentTarget.releasePointerCapture(g.pointerId)}catch{}let ne=v.baseWidth+g.clientX-v.startX;if(eo(ne,v.baseWidth)){x(de=>({...de,[v.id]:v.restWidth}));return}x(At(T,v.id,ne))},[T]),we=(0,U.useCallback)(g=>{x(At(T,g,Oe[g]))},[T]),he=(0,U.useCallback)((g,v)=>{if(v.nativeEvent.isComposing)return;let ne=Zr(v.key,v.altKey||v.ctrlKey||v.metaKey||v.shiftKey);if(ne===null)return;if(v.preventDefault(),v.stopPropagation(),ne.kind==="reset"){we(g);return}let de=dt.find(pe=>pe.id===g);if(de===void 0)return;let ke=ne.kind==="nudge"?I[g]+ne.delta:ne.kind==="min"?de.min:de.max;x(At(T,g,ke))},[we,T,I]),me=(0,U.useMemo)(()=>({"--gx-col-graph":`${String(pn(We))}px`,"--gx-col-time":`${String(I.time)}px`,"--gx-col-author":`${String(I.author)}px`,"--gx-col-hash":`${String(I.hash)}px`,"--gx-row-h":`${String(W)}px`}),[We,W,I]),Le=p.trim()!=="",je=Le?y("history.noMatch"):e.emptyTitle??y("history.empty"),rt=Le?void 0:e.emptyDescription;return(0,L.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:me,children:[(0,L.jsxs)("header",{className:"gx-pane-head",children:[(0,L.jsx)("span",{children:y("history.title")}),(0,L.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,L.jsx)("span",{className:"gx-spacer"}),(0,L.jsx)("input",{className:"gx-filter",type:"search",value:p,spellCheck:!1,placeholder:y("history.search"),"aria-label":y("history.search"),"data-testid":"gx-history-search",onChange:g=>b(g.currentTarget.value)})]}),t.length===0&&!(B&&!Le)?(0,L.jsxs)("div",{className:"gx-empty",children:[(0,L.jsx)("strong",{children:je}),rt===void 0?null:(0,L.jsx)("span",{children:rt}),e.onRetry===void 0?null:(0,L.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??y("action.retry")})]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Sa,{widths:I,gutter:M,t:y,onPointerDown:Qe,onPointerMove:Ze,onPointerEnd:O,onKeyDown:he,onReset:we}),(0,L.jsx)("div",{className:"gx-scroll",ref:C,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"own",onScroll:ve,onKeyDown:ze,children:(0,L.jsx)("div",{className:"gx-vlist",style:{height:V*W},children:Ee.rows.map(g=>{let v=g*W;if(g===0&&B&&$!==void 0)return(0,L.jsx)(Ca,{summary:$,laneCount:We,rowHeight:W,top:v,selected:r===Se,cursor:G===0,t:y,onSelect:()=>{ae(0),F?.()}},"uncommitted");let ne=g-_,de=t[ne];return de===void 0?null:(0,L.jsx)(ka,{commit:de,rowIndex:g,row:n[ne],laneCount:We,rowHeight:W,top:v,selected:de.hash===r,head:de.hash===o,cursor:g===G,onSelect:ke=>{ae(g),a(ke)},onOpenMenu:N===void 0?void 0:(ke,pe,Ae)=>{let $e=an(de);$e!==void 0&&(ae(g),N($e,{x:ke,y:pe},Ae))},onOpenRefMenu:H===void 0?void 0:(ke,pe,Ae,$e)=>H(ke,{x:pe,y:Ae},$e)},de.hash)})})})]}),(0,L.jsxs)("footer",{className:"gx-loadbar",children:[(0,L.jsx)("span",{children:`${y("history.loaded")} ${String(t.length)}`}),u===void 0?null:(0,L.jsx)("span",{className:"gx-del",children:u}),m?(0,L.jsx)("span",{className:"gx-search-status",children:y("history.searching")}):null,(0,L.jsx)("span",{className:"gx-spacer"}),s?(0,L.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:c,onClick:He,children:y(c?"history.loading":"history.loadMore")}):(0,L.jsx)("span",{children:t.length===0?"":y("history.noMore")})]})]})}var _e=require("react");var w=require("react/jsx-runtime"),Ta={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Ma={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Ye={display:"flex",flexDirection:"column",gap:4,marginTop:10},It={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},Ea={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},ro={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function Pa(e){return e.slice(0,7)}function hn(e,t){return t(`commit.action.error.${e}`)}function Ha(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":"commit.action.checkout.title")}function La(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function fn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,w.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,w.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,w.jsxs)("span",{children:[(0,w.jsx)("span",{style:{display:"block"},children:n}),(0,w.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function oo({value:e,checked:t,label:n,onPick:r}){return(0,w.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,w.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function io({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:s,branch:c}){let u=(0,_e.useRef)(null),m=(0,_e.useRef)(s);m.current=s;let[p,y]=(0,_e.useState)({left:t.x,top:t.y}),a=e.phase==="submitting",f=(0,_e.useRef)(i);f.current=i,(0,_e.useEffect)(()=>{let T=u.current;if(T===null)return;let I=8,x=Math.min(Math.max(t.x,I),Math.max(I,window.innerWidth-T.offsetWidth-I)),M=Math.min(Math.max(t.y,I),Math.max(I,window.innerHeight-T.offsetHeight-I));y({left:x,top:M})},[t.x,t.y]),(0,_e.useEffect)(()=>{let T=x=>{a||x.target instanceof Node&&u.current?.contains(x.target)!==!0&&f.current()},I=x=>{x.key!=="Escape"||x.isComposing||a||(x.preventDefault(),x.stopPropagation(),f.current())};return document.addEventListener("pointerdown",T),document.addEventListener("keydown",I,!0),()=>{document.removeEventListener("pointerdown",T),document.removeEventListener("keydown",I,!0)}},[a]),(0,_e.useEffect)(()=>()=>{m.current()?.focus({preventScroll:!0})},[]);let b=Ha(e.kind,n),F=e.error??(e.issue===void 0?void 0:hn(e.issue,n)),N=e.kind==="create-branch"&&e.checkout===!0,H=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,S=H>1&&e.mainline===void 0,C=e.resetMode??"soft",D=on(e,c),le=e.kind==="reset"&&c==null,Z=T=>{T.preventDefault(),a||o()},X=(0,w.jsx)("div",{ref:u,className:"gx-commit-action",role:"dialog","aria-label":b,"data-testid":"gx-commit-action",style:{...Ta,...Ma,...p},children:(0,w.jsxs)("form",{onSubmit:Z,noValidate:!0,children:[(0,w.jsx)("strong",{style:{display:"block"},children:b}),(0,w.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${e.target.hash} ${e.target.subject}`,children:`${Pa(e.target.hash)} ${e.target.subject}`}),e.kind==="checkout"?(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),H>1?(0,w.jsxs)("label",{style:Ye,children:[(0,w.jsx)("span",{children:n("commit.action.mainline")}),(0,w.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:It,value:e.mainline===void 0?"":String(e.mainline),disabled:a,autoFocus:!0,onChange:T=>{let I=T.currentTarget.value;I!==""&&r({mainline:Number(I)})},children:[(0,w.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:H},(T,I)=>I+1).map(T=>(0,w.jsx)("option",{value:T,children:T},T))]}),S?(0,w.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:hn("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,w.jsxs)("label",{style:{...Ye,flexDirection:"row",alignItems:"center",gap:6},children:[(0,w.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward!==!1,disabled:a,onChange:T=>r({noFastForward:T.currentTarget.checked}),autoFocus:!0}),(0,w.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),le?(0,w.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,w.jsxs)("fieldset",{style:{...Ye,border:0,padding:0},children:[(0,w.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,w.jsx)(fn,{value:"soft",checked:C==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:a,onPick:T=>r({resetMode:T})}),(0,w.jsx)(fn,{value:"mixed",checked:C==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:a,onPick:T=>r({resetMode:T})}),(0,w.jsx)(fn,{value:"hard",checked:C==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:a,onPick:T=>r({resetMode:T})})]}),C==="hard"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,w.jsxs)("label",{style:Ye,children:[(0,w.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,w.jsx)("input",{"data-testid":"gx-commit-action-name",style:It,value:e.name,placeholder:c??"",spellCheck:!1,autoComplete:"off",disabled:a,onChange:T=>r({name:T.currentTarget.value}),autoFocus:!0})]})]}):null,D===null||e.name===""?null:(0,w.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:hn(D,n)})]}):(0,w.jsxs)("label",{style:Ye,children:[(0,w.jsx)("span",{children:n("commit.action.name")}),(0,w.jsx)("input",{"data-testid":"gx-commit-action-name",style:It,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:a,onChange:T=>r({name:T.currentTarget.value}),onFocus:T=>T.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("label",{style:{...Ye,flexDirection:"row",alignItems:"center",gap:6},children:[(0,w.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:a,onChange:T=>r({checkout:T.currentTarget.checked})}),(0,w.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,w.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(N?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,w.jsxs)("fieldset",{style:{...Ye,border:0,padding:0},children:[(0,w.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,w.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,w.jsx)(oo,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:T=>r({tagKind:T})}),(0,w.jsx)(oo,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:T=>r({tagKind:T})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,w.jsxs)("label",{style:Ye,children:[(0,w.jsx)("span",{children:n("commit.action.message")}),(0,w.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...It,minHeight:56,resize:"vertical"},value:e.message,disabled:a,onChange:T=>r({message:T.currentTarget.value})})]}):null,F===void 0?null:(0,w.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:F}),e.notice===void 0?null:(0,w.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,w.jsxs)("div",{style:Ea,children:[(0,w.jsx)("button",{type:"button",style:ro,"data-testid":"gx-commit-action-cancel",disabled:a,onClick:i,children:n("commit.action.cancel")}),(0,w.jsx)("button",{type:"submit",style:ro,"data-testid":"gx-commit-action-submit",disabled:a||D!==null||le||S,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:La(e,a,n)})]})]})}),Y=qe().createPortal;return Y===void 0||typeof document>"u"?X:Y(X,document.body)}var Te=require("react");var tt=require("react/jsx-runtime");function Aa(e){return{id:e.id,label:e.label,...e.disabled===!0?{disabled:!0}:{}}}function yn({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=qe(),s=(0,Te.useRef)(o);s.current=o,(0,Te.useEffect)(()=>()=>{s.current()?.focus({preventScroll:!0})},[]);let c=(0,Te.useCallback)(u=>{n(u),r()},[n,r]);if(i.Menu!==void 0){let u=i.Menu;return(0,tt.jsx)(u,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(Aa),onSelect:c,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>s.current(),listClassName:"gx-commit-menu-list"})}return(0,tt.jsx)(Wa,{entries:e,anchor:t,onSelect:c,onClose:r})}var Ia={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},Na={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},gn={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"},Da={...gn,opacity:.45,cursor:"default"},Fa={marginLeft:"auto",paddingLeft:12,color:"inherit",opacity:.9,fontSize:"0.92em",whiteSpace:"nowrap"};function Wa({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Te.useRef)(null),[i,s]=(0,Te.useState)(null),[c,u]=(0,Te.useState)({left:t.x,top:t.y});(0,Te.useEffect)(()=>{let a=o.current;if(a===null)return;let f=8,b=a.offsetWidth,F=a.offsetHeight,N=Math.min(Math.max(t.x,f),Math.max(f,window.innerWidth-b-f)),H=Math.min(Math.max(t.y,f),Math.max(f,window.innerHeight-F-f));u({left:N,top:H})},[t.x,t.y]),(0,Te.useEffect)(()=>{let a=b=>{b.target instanceof Node&&o.current?.contains(b.target)!==!0&&r()},f=b=>{b.key!=="Escape"||b.isComposing||(b.preventDefault(),b.stopPropagation(),r())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",f,!0),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",f,!0)}},[r]),(0,Te.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus({preventScroll:!0})},[]);let m=a=>{let f=Array.from(o.current?.querySelectorAll('[role="menuitem"]:not([disabled])')??[]);if(f.length===0)return;let b=f.findIndex(N=>N===document.activeElement),F;a.key==="ArrowDown"?F=b<0?0:(b+1)%f.length:a.key==="ArrowUp"?F=b<0?f.length-1:(b-1+f.length)%f.length:a.key==="Home"?F=0:a.key==="End"&&(F=f.length-1),F!==void 0&&(a.preventDefault(),a.stopPropagation(),f[F]?.focus({preventScroll:!0}))},p=(0,tt.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...Ia,...Na,...c},onKeyDown:m,onContextMenu:a=>a.preventDefault(),children:e.map(a=>(0,tt.jsxs)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":a.id,disabled:a.disabled===!0,title:a.reason,"aria-description":a.reason,style:a.disabled===!0?Da:i===a.id?{...gn,background:"var(--gx-hover)"}:gn,onMouseEnter:()=>s(a.id),onMouseLeave:()=>s(f=>f===a.id?null:f),onClick:()=>n(a.id),children:[a.label,a.disabled===!0&&a.reason!==void 0?(0,tt.jsx)("span",{style:Fa,children:a.reason}):null]},a.id))}),y=qe().createPortal;return y===void 0||typeof document>"u"?p:y(p,document.body)}function xn(e,t,n){let r=t.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(n)),limit:100,...r===""?{}:{search:r}}}function ao(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var bn="git-explorer.detailHeight";function so(e){return Math.min(88,Math.max(6,e))}function nt(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function ut(e,t){let n=t>0?t:600;return so(Math.round(e/n*1e3)/10)}function co(e,t){let n=t>0?t:600;return e/100*n}function lo(e){if(e==null)return null;let t;try{t=e.getItem(bn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function Nt(e,t){let n=Math.round(so(t)*10)/10;if(e!=null)try{e.setItem(bn,String(n))}catch{}return n}function uo(e){if(e!=null)try{e.removeItem(bn)}catch{}}function mo(e,t){if(t)return null;switch(e){case"ArrowUp":return{kind:"nudge",delta:16};case"ArrowDown":return{kind:"nudge",delta:-16};case"Home":return{kind:"max"};case"End":return{kind:"min"};case"Backspace":case"Delete":return{kind:"reset"};default:return null}}var J=require("react");function mt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function po(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function ho(e,t){let n=po(e);if(n!==""){for(let r of t)if(po(r.path)===n)return r.workspaceId}}function fo(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Me=require("react/jsx-runtime"),go=320,Ga="min(420px, 100vw - 32px)",yo=5,Dt=8,Ba=Object.freeze([]);function Oa(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:yo,margin:Dt}):_a(t,n)}function _a(e,t){let[n,r]=(0,J.useState)(void 0);return(0,J.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),s=typeof window>"u"?void 0:window,c=Math.min(go,(s?.innerWidth??go)-Dt*2),u=Math.max(Dt,Math.min(i.left,(s?.innerWidth??c)-c-Dt));r({position:"fixed",left:u,top:i.bottom+yo,width:c,maxWidth:Ga})},[e,t]),n}function za(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}$a(t,n,o,i)}function $a(e,t,n,r){(0,J.useEffect)(()=>{if(!n)return;let o=i=>{let s=i.target;s instanceof Node&&e.current?.contains(s)!==!0&&t.current?.contains(s)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function Ka(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function xo(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function s({root:c}){let[u,m]=(0,J.useState)(!1),[p,y]=(0,J.useState)(""),[a,f]=(0,J.useState)(-1),[b,F]=(0,J.useState)(null),N=(0,J.useRef)(null),H=(0,J.useRef)(null),S=(0,J.useRef)(null),C=(0,J.useRef)(null),D=(0,J.useRef)(null),le=(0,J.useRef)(!1),Z=(0,J.useId)(),X=qe(),Y=X.createPortal!==void 0,T=o===void 0?Ba:o(),I=i!==void 0&&(n===void 0||n()),[,x]=(0,J.useState)(0);(0,J.useEffect)(()=>{if(!(I||r===void 0))return r(()=>x(P=>P+1))},[I,r]);let M=(0,J.useMemo)(()=>fo(T,p),[T,p]),be=ho(c,T),W=(0,J.useCallback)(()=>{m(!1),y(""),F(null)},[]),j=(0,J.useCallback)(()=>{le.current=!0,W(),N.current?.focus({preventScroll:!0})},[W]),G=(0,J.useCallback)(()=>{le.current=!0,W()},[W]);(0,J.useLayoutEffect)(()=>{u&&C.current?.focus({preventScroll:!0})},[u]),(0,J.useLayoutEffect)(()=>{if(u||!le.current)return;le.current=!1;let P=document.activeElement;(P===null||P===document.body||P===N.current||H.current?.contains(P)===!0)&&N.current?.focus({preventScroll:!0})},[u]),(0,J.useEffect)(()=>{if(M.length===0){f(-1);return}let P=M.findIndex(ue=>ue.workspaceId===be);f(P===-1?0:P)},[M,be]),(0,J.useEffect)(()=>{D.current?.scrollIntoView?.({block:"nearest"})},[a,M]),(0,J.useEffect)(()=>{if(!u)return;let P=ue=>{ue.key!=="Escape"||ue.isComposing||(ue.preventDefault(),j())};return document.addEventListener("keydown",P),()=>document.removeEventListener("keydown",P)},[u,j]);let E=Oa(X,u,N,S);za(X,H,S,Y,u,G);let $=()=>{if(u){W();return}m(!0)},B=P=>{if(P.workspaceId===be){j();return}if(i!==void 0){try{i(P.workspaceId)}catch{F(t("workspace.failed"));return}j()}},_=()=>{let P=a<0?void 0:M[a];P!==void 0&&B(P)},V=P=>{if(!(P.metaKey||P.ctrlKey||P.altKey)&&!P.nativeEvent.isComposing){if(P.key==="ArrowDown"||P.key==="ArrowUp"){P.preventDefault();let ue=P.key==="ArrowDown"?1:-1;f(ae=>Ka(M.length,ae,ue));return}P.key==="Enter"&&(P.preventDefault(),_())}},ee=(0,Me.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:S,style:E??void 0,role:"listbox",id:Z,"aria-label":t("workspace.title"),children:[(0,Me.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:C,type:"text",value:p,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":Z,onChange:P=>y(P.target.value),onKeyDown:V}),b===null?null:(0,Me.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:b}),(0,Me.jsx)("div",{className:"gx-workspace-list",children:M.length===0?(0,Me.jsx)("div",{className:"gx-workspace-empty",role:"note",children:T.length===0?t("workspace.none"):t("workspace.empty")}):M.map((P,ue)=>{let ae=P.workspaceId===be;return(0,Me.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${P.workspaceId}`,"data-current":ae?"true":void 0,"data-active":ue===a?"true":void 0,ref:ue===a?D:void 0,role:"option","aria-selected":ae,title:P.path,onClick:()=>B(P),children:[(0,Me.jsx)("span",{className:"gx-workspace-row-title",children:P.title}),(0,Me.jsx)("span",{className:"gx-workspace-row-path",children:P.path})]},P.workspaceId)})})]});return I?(0,Me.jsxs)("div",{className:"gx-workspace-switch",ref:H,children:[(0,Me.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:N,title:c,"aria-haspopup":"listbox","aria-expanded":u,"aria-controls":u?Z:void 0,onClick:$,children:mt(c)}),u?X.createPortal===void 0?ee:X.createPortal(ee,document.body):null]}):(0,Me.jsx)("span",{className:"gx-repo",title:c,children:mt(c)})}return s}var A=require("react/jsx-runtime"),Xa=250,Wt={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function Ja(e,t){if(e===void 0||typeof e.run!="function")return Wt;let n=e.run,r=async u=>{try{let m=await n.call(e,u),p=Pe(m);return p.ok?p.result.ok||p.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,s,c]=await Promise.all([r({sessionId:t,operation:"checkout",hash:it}),r({sessionId:t,operation:"cherry-pick",hash:it}),r({sessionId:t,operation:"merge",hash:it,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:it,mode:"soft"})]);return o===void 0&&i===void 0&&s===void 0&&c===void 0?Wt:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:s===!0,canReset:c===!0}}function Ya(e,t){return e===void 0?"idle":t?"loading":"no-service"}function wo(e,t){let n=lr(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function Qa(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var Za={display:"flex",alignItems:"center",gap:8};function es(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var ts=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function ko(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Ft({title:e,description:t,actionLabel:n,onAction:r}){return(0,A.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,A.jsx)("strong",{children:e}),t===void 0?null:(0,A.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,A.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function Co(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:s,workspaces:c}=e,u=c===void 0?void 0:xo({t:r,...c}),m=ao();function p(y){let a=y.sessionId??t.currentSessionId(),f=(0,h.useRef)(a);f.current=a;let b=(0,h.useMemo)(()=>m.forSession(a),[m,a]),N=(y.useInput??(()=>{}))(l=>l.phase),H=(0,h.useMemo)(()=>o(),[o]),[S]=(0,h.useState)(jn),[C,D]=(0,h.useState)(()=>({kind:Ya(a,H!==void 0)})),[le,Z]=(0,h.useState)(0),[X,Y]=(0,h.useState)([]),[T,I]=(0,h.useState)(!1),[x,M]=(0,h.useState)(!1),[be,W]=(0,h.useState)(void 0),[j,G]=(0,h.useState)(()=>b.history.selected),[E,$]=(0,h.useState)(null),[B,_]=(0,h.useState)(null),[V,ee]=(0,h.useState)(null),[P,ue]=(0,h.useState)(Wt),ae=(0,h.useRef)(null),[ge,Fe]=(0,h.useState)(()=>b.history.search??""),[He,ve]=(0,h.useState)(!1),ze=(0,h.useRef)(""),Ee=(0,h.useRef)(0),We=(0,h.useRef)(void 0),Qe=(0,h.useRef)(b.history.selected),Ze=(0,h.useRef)(b.history.search!==void 0&&b.history.search!==""),O=(0,h.useRef)(void 0),[we,he]=(0,h.useState)(!0),me=(0,h.useMemo)(()=>es(),[]),[Le,je]=(0,h.useState)(()=>Ur(me)),rt=(0,h.useRef)(null),g=(0,h.useRef)(null),[v,ne]=(0,h.useState)(()=>lo(me)),de=(0,h.useRef)(null),ke=(0,h.useRef)(null),pe=(0,h.useCallback)(l=>{b.history.selected=l,G(l)},[b]),Ae=(0,h.useCallback)(l=>{We.current=l,pe(l),he(!1)},[pe]),$e=(0,h.useCallback)(()=>{he(!1)},[]),pt=(0,h.useCallback)((l,d,R)=>{pe(l.hash),ee(null),$({target:l,anchor:d,trigger:R,sessionId:a})},[pe,a]),ht=(0,h.useCallback)(()=>$(null),[]),No=(0,h.useCallback)((l,d,R)=>{$(null),ee(null),_({target:l,anchor:d,trigger:R})},[]),Do=(0,h.useCallback)(()=>_(null),[]),Fo=(0,h.useCallback)(()=>B!==null&&B.trigger.isConnected?B.trigger:ae.current?.querySelector('[data-testid="git-history-scroll"]')??null,[B]),Wo=(0,h.useCallback)(l=>{let d=B;if(_(null),d===null)return;let R=$r(d.target,l);R!==void 0&&ko(R)},[B]),Go=(0,h.useCallback)(()=>E!==null&&E.trigger.isConnected?E.trigger:ae.current?.querySelector('[data-testid="git-history-scroll"]')??null,[E]),Bo=(0,h.useCallback)(l=>{let d=E;if($(null),d===null)return;let R=Or(d.target,l);if(R!==void 0){ko(R);return}let se=Br(l);se!==void 0&&ee({state:Ar(se,d.target),anchor:d.anchor,trigger:d.trigger,sessionId:d.sessionId})},[E]),Oo=(0,h.useCallback)(()=>V!==null&&V.trigger.isConnected?V.trigger:ae.current?.querySelector('[data-testid="git-history-scroll"]')??null,[V]),_o=(0,h.useCallback)(l=>{ee(d=>d===null?null:{...d,state:Ir(d.state,l)})},[]),zo=(0,h.useCallback)(()=>ee(null),[]),$o=(0,h.useCallback)(l=>{if(l.button!==0||g.current!==null||ts())return;let d=rt.current?.previousElementSibling;if(d instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}g.current={pointerId:l.pointerId,startX:l.clientX,baseWidth:d.getBoundingClientRect().width,restWidth:Le},document.body.classList.add("gx-pane-resizing")}},[Le]),Ko=(0,h.useCallback)(l=>{let d=g.current;d===null||d.pointerId!==l.pointerId||je(cn(d.baseWidth+l.clientX-d.startX))},[]),Bt=(0,h.useCallback)(l=>{let d=g.current;if(d===null||d.pointerId!==l.pointerId)return;g.current=null,document.body.classList.remove("gx-pane-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let R=d.baseWidth+l.clientX-d.startX;if(lt(R,d.baseWidth)){je(d.restWidth);return}je(Lt(me,R))},[me]),Ot=(0,h.useCallback)(()=>{Xr(me),je(null)},[me]),Vo=(0,h.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let d=Jr(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(d===null)return;if(l.preventDefault(),l.stopPropagation(),d.kind==="reset"){Ot();return}if(d.kind==="min"||d.kind==="max"){let z=d.kind==="min"?240:560;je(Lt(me,z));return}let R=rt.current?.previousElementSibling,se=R instanceof HTMLElement?R.getBoundingClientRect().width:Le??240;je(Lt(me,se+d.delta))},[me,Ot,Le]),wn=(0,h.useCallback)(()=>{let l=de.current?.parentElement;return l instanceof HTMLElement?l.getBoundingClientRect().height:0},[]),ft=(0,h.useCallback)(()=>wn()||600,[wn]),kn=(0,h.useCallback)(()=>{let l=ft();return nt(co(v===null?38:v,l),l)},[ft,v]),qo=(0,h.useCallback)(l=>{if(l.button!==0||ke.current!==null)return;let d=de.current?.parentElement;if(!(d instanceof HTMLElement))return;let R=de.current?.nextElementSibling;if(R instanceof HTMLElement){try{l.currentTarget.setPointerCapture(l.pointerId)}catch{return}ke.current={pointerId:l.pointerId,startY:l.clientY,baseHeight:R.getBoundingClientRect().height,columnHeight:d.getBoundingClientRect().height||600,restHeight:v},document.body.classList.add("gx-row-resizing")}},[v]),jo=(0,h.useCallback)(l=>{let d=ke.current;if(d===null||d.pointerId!==l.pointerId)return;let R=nt(d.baseHeight-(l.clientY-d.startY),d.columnHeight);ne(ut(R,d.columnHeight))},[]),_t=(0,h.useCallback)(l=>{let d=ke.current;if(d===null||d.pointerId!==l.pointerId)return;ke.current=null,document.body.classList.remove("gx-row-resizing");try{l.currentTarget.releasePointerCapture(l.pointerId)}catch{}let R=nt(d.baseHeight-(l.clientY-d.startY),d.columnHeight);if(lt(R,d.baseHeight)){ne(d.restHeight);return}ne(Nt(me,ut(R,d.columnHeight)))},[me]),zt=(0,h.useCallback)(()=>{uo(me),ne(null)},[me]),Uo=(0,h.useCallback)(l=>{if(l.nativeEvent.isComposing)return;let d=mo(l.key,l.altKey||l.ctrlKey||l.metaKey||l.shiftKey);if(d===null)return;if(l.preventDefault(),l.stopPropagation(),d.kind==="reset"){zt();return}let R=ft();if(d.kind==="min"||d.kind==="max"){let z=d.kind==="min"?nt(180,R):nt(R,R);ne(Nt(me,ut(z,R)));return}let se=nt(kn()+d.delta,R);ne(Nt(me,ut(se,R)))},[ft,kn,me,zt]);(0,h.useEffect)(()=>()=>{g.current!==null&&document.body.classList.remove("gx-pane-resizing"),ke.current!==null&&document.body.classList.remove("gx-row-resizing")},[]),(0,h.useEffect)(()=>{if(a===void 0||y.openView===void 0)return;let l=t.views;if(l?.bind!==void 0)return l.bind(a,y.openView)},[a,y.openView,t]),(0,h.useEffect)(()=>{if(a===void 0){D({kind:"idle"});return}if(H===void 0){D({kind:"no-service"});return}let l=!0;return D({kind:"loading"}),W(void 0),Ee.current+=1,ze.current="",Ze.current?Ze.current=!1:Fe(""),ve(!1),Promise.resolve().then(()=>H.snapshot({sessionId:a})).then(d=>{if(!l)return;let R=Pe(d);if(!R.ok){D({kind:"failed",message:R.message});return}let se=R.result;if(!se.ok){D({kind:"failed",message:se.error.message===""?se.error.code:se.error.message});return}let z=se.snapshot;D({kind:"ready",snapshot:z}),Y(z.commits),I(z.commits.length<z.counts.commits);let re=We.current;We.current=void 0;let xe=Qe.current;Qe.current=void 0,G(Ce=>{if(re!==void 0)return re;let Xe=at(z.status).length>0;return xe!==void 0?xe===Se?Xe?xe:z.commits[0]?.hash:xe:Ce===Se?Xe?Ce:z.commits[0]?.hash:Ce!==void 0&&z.commits.some(Q=>Q.hash===Ce)?Ce:z.commits[0]?.hash})}).catch(d=>{l&&D({kind:"failed",message:Ne(d)})}),()=>{l=!1}},[a,H,le]),(0,h.useEffect)(()=>{j!==void 0&&(b.history.selected=j)},[b,j]),(0,h.useEffect)(()=>{ge===""?delete b.history.search:b.history.search=ge},[b,ge]),(0,h.useEffect)(()=>{let l=y.viewRequest;if(l==null||l.view!==Ie)return;let d=`${l.view}:${l.focus}`;O.current!==d&&(O.current=d,wo(l.focus,{select:Ae,complete:()=>y.completeViewRequest?.()}))},[y.viewRequest,y.completeViewRequest,Ae]),(0,h.useEffect)(()=>{let l=t.viewFocus;if(l===void 0||a===void 0)return;let d=()=>{let R=l.take(Ie);R!==void 0&&wo(R,{select:Ae})};return d(),l.subscribe(d)},[t,a,Ae]);let Xo=(0,h.useMemo)(()=>mr(X),[X]),ye=C.kind==="ready"?C.snapshot:void 0,gt=(0,h.useMemo)(()=>ye===void 0?[]:at(ye.status),[ye]),$t=(0,h.useMemo)(()=>{let l=new Map;for(let d of ye?.stats??[])l.set(d.path,{additions:d.additions,deletions:d.deletions});return l},[ye]),yt=(0,h.useMemo)(()=>{let l=new Map;for(let d of ye?.branches??[]){let R=l.get(d.hash);R===void 0?l.set(d.hash,[{kind:d.kind,name:d.name,head:d.head}]):R.push({kind:d.kind,name:d.name,head:d.head})}return l},[ye]);(0,h.useEffect)(()=>{if(a===void 0||H===void 0||C.kind!=="ready")return;let l=ge.trim();if(l===ze.current)return;let d=a,R=Ee.current+1;if(Ee.current=R,W(void 0),M(!1),l===""){ze.current="",ve(!1);let z=C.snapshot.commits;Y(z),I(z.length<C.snapshot.counts.commits),G(re=>re===Se||re!==void 0&&z.some(xe=>xe.hash===re)?re:z[0]?.hash);return}ve(!0);let se=setTimeout(()=>{ze.current=l,Promise.resolve().then(()=>H.query(xn(a,l,0))).then(z=>{if(Ee.current!==R||f.current!==d)return;let re=Pe(z);if(!re.ok){W(re.message);return}let xe=re.result;if(!xe.ok){W(xe.error.message===""?xe.error.code:xe.error.message);return}let Ce=xe.page,Xe=yt;Y(Ce.commits.map(Q=>({...Q,refs:Xe.get(Q.hash)??[]}))),I(Ce.hasMore),G(Q=>Q===Se||Q!==void 0&&Ce.commits.some(fe=>fe.hash===Q)?Q:Ce.commits[0]?.hash)}).catch(z=>{Ee.current===R&&W(Ne(z))}).finally(()=>{Ee.current===R&&ve(!1)})},Xa);return()=>{clearTimeout(se)}},[ge,a,H,C.kind,yt]);let Jo=(0,h.useCallback)(()=>{if(a===void 0||H===void 0||!T||x)return;let l=a,d=ze.current,R=Ee.current;M(!0),W(void 0),Promise.resolve().then(()=>H.query(xn(a,d,X.length))).then(se=>{if(f.current!==l||Ee.current!==R)return;let z=Pe(se);if(!z.ok){W(z.message);return}let re=z.result;if(!re.ok){W(re.error.message===""?re.error.code:re.error.message);return}let xe=re.page;Y(Ce=>{let Xe=new Set(Ce.map(fe=>fe.hash)),Q=xe.commits.filter(fe=>!Xe.has(fe.hash)).map(fe=>({...fe,refs:yt.get(fe.hash)??[]}));return Q.length===0?Ce:[...Ce,...Q]}),I(xe.hasMore)}).catch(se=>W(Ne(se))).finally(()=>M(!1))},[a,H,T,x,X.length,yt]),Yo=(0,h.useMemo)(()=>{let l=t.views??{open:(d,R)=>t.openView?.(d,R)??!1};return Mt({views:l,sessionId:a??""})},[t,a]),Cn=(l,d=1)=>{a!==void 0&&Yo(l,d)},Qo=(0,h.useMemo)(()=>{let l={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(d,R)=>t.openViewOrSwitch?.(d,R)??{opened:!1,focused:!1}}};return ar({seam:l,sessionId:a??""})},[t,a]),Zo=(l,d=1)=>{a!==void 0&&j!==void 0&&Qo(j,l,d)},Rn=(0,h.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return sr({seam:d,sessionId:a??""})},[t,a]),Sn=(0,h.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let d={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return cr({seam:d,sessionId:a??""})},[t,a]),ei=l=>{let d=y.inputActions;if(a===void 0||d===void 0)return"failed";let R=i?.(a),se=kr({captureSpan:()=>{let z=d.captureInsertion?.();return z===void 0?void 0:{start:z.start,end:z.end,draftRev:z.draftRev}},insertReference:(z,re)=>R?.insertReference?.(z,re)??!1,insertText:(z,re)=>d.insertText?.(z,re)??!1,canInsertReference:s?.()===!0},l);return se!=="failed"?R?.focus?.():R?.notify?.("error",r("reference.failed")),se},Ue=(0,h.useCallback)(()=>Z(l=>l+1),[]),ss=()=>Z(l=>l+1);(0,h.useEffect)(()=>{if(a===void 0||H===void 0){ue(Wt);return}let l=!0;return Ja(H,a).then(d=>{l&&ue(d)}),()=>{l=!1}},[a,H]);let ti=(0,h.useCallback)(()=>{let l=V;if(l===null||a===void 0)return;if(l.sessionId!==a){ee(Q=>Q===null?null:{...Q,state:Pt(Q.state,r("commit.action.error.sessionChanged"))});return}let d=Nr(l.state,a,ye?.head?.hash??void 0,ye?.head?.branch??null);ee({...l,state:d.state});let R=d.request;if(R===void 0)return;let se=H;if(se===void 0||typeof se.run!="function"){ee(Q=>Q===null?null:{...Q,state:Pt(Q.state,r("commit.action.error.noService"))});return}let z=se.run,re=Q=>{ee(fe=>fe===null?null:{...fe,state:Pt(fe.state,Q)})},xe=Q=>{ee(fe=>fe===null?null:{...fe,state:Dr(fe.state,Q)})},Ce=Q=>{pe(Q),Ue(),S?.bump(),S?.load(a)},Xe=R.operation==="checkout"||R.operation==="cherry-pick"||R.operation==="revert"||R.operation==="merge"||R.operation==="rebase"||R.operation==="reset";Promise.resolve().then(()=>z.call(se,R)).then(Q=>{let fe=Pe(Q);if(!fe.ok){re(fe.message);return}let Ke=fe.result;if(!Ke.ok){re(Fr(Ke)??Ke.error.code);return}if(Ke.outcome==="noop"){xe(r("commit.action.noop"));return}let ii=Xe?Ke.headAfter??R.hash:R.hash;if(Ce(ii),Ke.outcome==="conflict"){let Mn=r("commit.action.conflict"),En=Ke.conflictedPaths.join(", ");xe(En===""?Mn:`${Mn}: ${En}`);return}if(Ke.outcome==="empty"){xe(r("commit.action.empty"));return}let Kt=Wr(Ke);if(Kt===void 0){ee(null);return}let Tn=r("commit.action.stashConflict");re(Kt===""?Tn:`${Tn} ${Kt}`)}).catch(Q=>re(Ne(Q)))},[V,a,H,r,Ue,S,pe,ye]);(0,h.useEffect)(()=>Qa(S,Ue),[S,Ue]);let Ge=ye?.head,xt=gt.reduce((l,d)=>l+d.files.length,0),bt=(0,h.useMemo)(()=>xt===0?void 0:{groups:gt,stats:$t,fileCount:xt},[xt,gt,$t]),ni=(0,h.useMemo)(()=>{if(j===void 0)return;let l=X.find(d=>d.hash===j);return l===void 0?void 0:l.refs.map(d=>d.name)},[X,j]),ri=(0,h.useMemo)(()=>Gr(E?.target,r,{canRun:P.canRun,canCheckout:P.canCheckout,canReplay:P.canReplay,canIntegrate:P.canIntegrate,canReset:P.canReset}),[E,r,P]),oi=(0,h.useMemo)(()=>zr(B?.target,r),[B,r]);return(0,A.jsxs)("section",{ref:ae,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":C.kind,"data-session":a??"","data-testid":"git-explorer-view",children:[(0,A.jsxs)("header",{className:"gx-head",children:[(0,A.jsxs)("div",{className:"gx-head-main",children:[(0,A.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,A.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,A.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,A.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,A.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,A.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),ye===void 0?(0,A.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,A.jsx)("span",{className:"gx-repo",title:ye.root,children:mt(ye.root)}):(0,A.jsx)(u,{root:ye.root}),Ge?.branch===null||Ge?.branch===void 0?null:(0,A.jsx)("span",{className:"gx-branch",children:Ge.branch}),Ge?.detached===!0?(0,A.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,Ge?.ahead!==void 0&&Ge.ahead>0?(0,A.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String(Ge.ahead)}`}):null,Ge?.behind!==void 0&&Ge.behind>0?(0,A.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String(Ge.behind)}`}):null]}),(0,A.jsxs)("div",{className:"gx-head-meta",style:Za,children:[ye===void 0?null:(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("span",{children:[r("head.changes")," ",(0,A.jsx)("b",{children:xt})]}),(0,A.jsxs)("span",{children:[r("head.commits")," ",(0,A.jsx)("b",{children:ye.counts.commits})]}),(0,A.jsxs)("span",{children:[r("head.branches")," ",(0,A.jsx)("b",{children:ye.counts.branches})]})]}),(0,A.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:C.kind==="loading",onClick:Ue,children:"\u21BB"})]})]}),a===void 0?(0,A.jsx)(Ft,{title:r("state.noSession.title"),description:r("state.noSession.description")}):C.kind==="no-service"?(0,A.jsx)(Ft,{title:r("state.noService.title"),description:r("state.noService.description")}):C.kind==="loading"?(0,A.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):C.kind==="failed"?(0,A.jsx)(Ft,{title:r("state.failed.title"),description:C.message,actionLabel:r("action.retry"),onAction:Ue}):C.kind==="ready"&&!C.snapshot.isRepository?(0,A.jsx)(Ft,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:Ue}):C.kind==="ready"?(0,A.jsxs)("div",{className:"gx-body",style:Le===null?void 0:{"--gx-left-col":`${Le}px`},children:[(0,A.jsx)(Mr,{groups:gt,stats:$t,t:r,onOpen:Cn,claimFocus:we,onFocusClaimed:$e,memory:b.changes}),(0,A.jsx)("div",{ref:rt,className:"gx-pane-handle",role:"separator","aria-orientation":"vertical","aria-label":r("pane.resize"),"aria-valuemin":240,"aria-valuemax":560,"aria-valuenow":Le??void 0,title:r("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle",onPointerDown:$o,onPointerMove:Ko,onPointerUp:Bt,onPointerCancel:Bt,onLostPointerCapture:Bt,onKeyDown:Vo,onDoubleClick:Ot}),(0,A.jsxs)("div",{className:"gx-col",style:v===null?void 0:{"--gx-detail-h":`${String(v)}%`},children:[(0,A.jsx)(no,{commits:X,graph:Xo,selectedHash:j,headHash:C.snapshot.head?.hash??null,total:C.snapshot.counts.commits,hasMore:T,loadingMore:x,loadError:be,searching:He,search:ge,t:r,onSelect:pe,onLoadMore:Jo,onSearch:Fe,workingTree:bt,onSelectUncommitted:()=>pe(Se),onCommitMenu:pt,onRefMenu:No,memory:b.history,...C.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:Ue,retryLabel:r("action.retry")}:{}}),(0,A.jsx)("div",{ref:de,className:"gx-row-handle",role:"separator","aria-orientation":"horizontal","aria-label":r("detail.resize"),"aria-valuemin":6,"aria-valuemax":88,"aria-valuenow":v??void 0,title:r("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle",onPointerDown:qo,onPointerMove:jo,onPointerUp:_t,onPointerCancel:_t,onLostPointerCapture:_t,onKeyDown:Uo,onDoubleClick:zt}),j===Se&&bt!==void 0?(0,A.jsx)(Hr,{groups:bt.groups,stats:bt.stats,t:r,onOpen:Cn}):(0,A.jsx)(Pr,{sessionId:a,hash:j,remote:H,t:r,onSelect:pe,onOpenFile:Zo,...Rn===void 0?{}:{onCompareToHead:Rn},...Sn===void 0?{}:{onReviewCommit:Sn},refs:ni,...y.inputActions===void 0?{}:{inputActions:y.inputActions},...N===void 0?{}:{phase:N},sourceAvailable:s?.()===!0,onReference:ei})]})]}):null,E===null?null:(0,A.jsx)(yn,{entries:ri,anchor:E.anchor,onSelect:Bo,onClose:ht,returnFocus:Go}),B===null?null:(0,A.jsx)(yn,{entries:oi,anchor:B.anchor,onSelect:Wo,onClose:Do,returnFocus:Fo}),V===null?null:(0,A.jsx)(io,{state:V.state,anchor:V.anchor,branch:ye?.head?.branch??null,t:r,onEdit:_o,onSubmit:ti,onClose:zo,returnFocus:Oo})]})}return p}var So=["slots","locale","workbench","remote"];function Ro(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function To(e){return()=>{try{let n=e.remote?.gitExplorer;if(Ro(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(Ro(n))return n}catch{}let t=Mo(e);return t===void 0?void 0:Vn(t)}}function Mo(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${On}/${r}`,o,i)}function Eo(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let u=n.scope(t);if(u===void 0)return;o=r.input.for(u)}catch{return}if(o==null)return;let i=o.insertReference,s=o.focus,c=o.notify;return{...typeof i=="function"?{insertReference:(u,m)=>i.call(o,u,m)}:{},...typeof s=="function"?{focus:()=>s.call(o)}:{},...typeof c=="function"?{notify:(u,m)=>c.call(o,u,m)}:{}}}}function Po(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>os(e),watch:Ho(e),list:t,startSession:n}}function Ho(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function os(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Gt;function Lo(e){let t=e.locale.bind(ot);Gt?.();let n=e.locale.register(ot,{zh:Pn,en:Hn});Gt=n;let r=xr(typeof document>"u"?void 0:document),o=Wn(e),i=To(e),s=Eo(e),c=Sr(e,()=>Rr(e.workbench)),u=tr({store:qn(i),t});e.slots.inject(Xt,()=>e.slots.register({name:Xt,id:Bn,order:30,locale:ot},u));let m=e.workbench;if(m!=null){let p=Po(e),y=Co({workbench:m,version:m.version,t,remote:i,reference:s,referenceSourceAvailable:()=>c.available,workspaces:p});e.slots.inject(Ut,()=>e.slots.register({name:Ut,id:Ie,order:110,label:()=>t("tab.label"),locale:ot},y))}return()=>{r(),o(),c.dispose(),n(),Gt===n&&(Gt=void 0)}}var Ao={groupChanges:at,formatCommitDetail:Tt,createJump:Mt,computeWindow:Et},Io={name:"dsh-git-explorer",inject:So,apply:Lo,__test:Ao},is=Io;

    // Hand the loader's `require` to the module's `boot` export when the
    // package needs platform modules beyond the static externals.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
