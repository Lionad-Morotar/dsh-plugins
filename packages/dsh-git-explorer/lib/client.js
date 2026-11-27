window.__ModuleLoader__.load({
  id: "dsh-git-explorer",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var an=Object.defineProperty;var ha=Object.getOwnPropertyDescriptor;var ga=Object.getOwnPropertyNames;var ba=Object.prototype.hasOwnProperty;var xa=(e,t)=>{for(var n in t)an(e,n,{get:t[n],enumerable:!0})},ya=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of ga(t))!ba.call(e,o)&&o!==n&&an(e,o,{get:()=>t[o],enumerable:!(r=ha(t,o))||r.enumerable});return e};var va=e=>ya(an({},"__esModule",{value:!0}),e);var Zc={};xa(Zc,{__test:()=>Ii,apply:()=>Li,boot:()=>Yc,clientPlugin:()=>Hi,createCompareStrings:()=>Si,createReferenceResolver:()=>Ai,createRemoteResolver:()=>Mi,createRpcCall:()=>Ei,createWorkspaceSwitch:()=>Pi,createWorkspaceWatch:()=>Ni,default:()=>Xc,inject:()=>Ti});module.exports=va(Zc);var or={"compare.tabTitle":"\u5206\u652F\u5BF9\u6BD4","compare.repoFallback":"\u672A\u77E5\u4ED3\u5E93","compare.baseLabel":"base","compare.headLabel":"head","compare.swap":"\u4EA4\u6362","compare.refresh":"\u91CD\u65B0\u8BFB\u53D6","compare.tabCommits":"\u63D0\u4EA4","compare.tabFiles":"\u6587\u4EF6","compare.collapseSidebar":"\u6536\u8D77\u6E05\u5355","compare.expandSidebar":"\u5C55\u5F00\u6E05\u5355","compare.ahead":"\u9886\u5148 {count}","compare.behind":"\u843D\u540E {count}","compare.filesCount":"{count} \u6587\u4EF6","compare.commitsTruncated":"\u63D0\u4EA4\u5217\u8868\u5DF2\u622A\u65AD","compare.markBinary":"\u4E8C\u8FDB\u5236","compare.markUnknown":"\u672A\u77E5","compare.statusAdded":"\u65B0\u589E","compare.statusModified":"\u4FEE\u6539","compare.statusDeleted":"\u5220\u9664","compare.statusRenamed":"\u91CD\u547D\u540D","compare.statusCopied":"\u590D\u5236","compare.statusTypeChanged":"\u7C7B\u578B\u53D8\u66F4","compare.statusUnknown":"\u672A\u77E5","compare.loading":"\u52A0\u8F7D\u4E2D","compare.empty":"\u9009\u62E9\u4F1A\u8BDD\u540E\u52A0\u8F7D\u5BF9\u6BD4","compare.emptyHint":"\u5BF9\u6BD4\u89C6\u56FE\u4F1A\u5728\u8FD9\u91CC\u6309\u533A\u95F4\u94FA\u5F00\u4E24\u4E2A\u7AEF\u70B9\u4E4B\u95F4\u7684\u6539\u52A8\u3002","compare.noDifference":"\u4E24\u4E2A ref \u4E4B\u95F4\u6CA1\u6709\u5DEE\u5F02","compare.detailEmpty":"\u9009\u62E9\u5DE6\u4FA7\u4E00\u884C\u67E5\u770B\u8BE6\u60C5","compare.detailTruncated":"\u5DF2\u622A\u65AD","compare.detailBinary":"\u4E8C\u8FDB\u5236\u6587\u4EF6 {size}","compare.detailUnknownSize":"\u672A\u77E5\u5927\u5C0F","compare.commitHash":"\u63D0\u4EA4","compare.commitAuthor":"\u4F5C\u8005","compare.commitDate":"\u65E5\u671F","compare.commitSubject":"\u6807\u9898","compare.commitRefs":"\u5F15\u7528","compare.commitFiles":"\u6539\u52A8 {count} \u4E2A\u6587\u4EF6","compare.commitRoot":"\u521D\u59CB\u63D0\u4EA4\u6CA1\u6709\u7236\u63D0\u4EA4\uFF0C\u65E0\u6CD5\u663E\u793A\u5DEE\u5F02","compare.commitEmpty":"\u8FD9\u4E2A\u63D0\u4EA4\u6CA1\u6709\u6539\u52A8","compare.openInFiles":"\u5728\u6587\u4EF6\u9762\u677F\u6253\u5F00","compare.openInGit":"\u5728 Git \u9762\u677F\u6253\u5F00","compare.exit":"\u8FD4\u56DE\u5386\u53F2","compare.errorNotARepo":"\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u662F git \u4ED3\u5E93","compare.errorInvalidRef":"\u8BE5 ref \u4E0D\u5B58\u5728","compare.errorNoMergeBase":"\u4E24\u4E2A ref \u6CA1\u6709\u5171\u540C\u7956\u5148","compare.errorNoSession":"\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A","compare.errorTooLarge":"\u5185\u5BB9\u592A\u5927\uFF0C\u65E0\u6CD5\u5B8C\u6574\u8BFB\u53D6","compare.errorUnreadable":"\u8BFB\u53D6\u5931\u8D25","compare.errorBadRequest":"\u65E0\u6CD5\u8BFB\u53D6\u8BE5\u533A\u95F4","compare.errorUnknown":"\u8BFB\u53D6\u5BF9\u6BD4\u65F6\u51FA\u9519"},ir={"compare.tabTitle":"Branch Compare","compare.repoFallback":"Unknown repository","compare.baseLabel":"base","compare.headLabel":"head","compare.swap":"Swap","compare.refresh":"Refresh","compare.tabCommits":"Commits","compare.tabFiles":"Files","compare.collapseSidebar":"Collapse the list","compare.expandSidebar":"Expand the list","compare.ahead":"{count} ahead","compare.behind":"{count} behind","compare.filesCount":"{count} files","compare.commitsTruncated":"The commit list was truncated","compare.markBinary":"binary","compare.markUnknown":"unknown","compare.statusAdded":"added","compare.statusModified":"modified","compare.statusDeleted":"deleted","compare.statusRenamed":"renamed","compare.statusCopied":"copied","compare.statusTypeChanged":"type changed","compare.statusUnknown":"unknown","compare.loading":"Loading","compare.empty":"Select a session to load the comparison","compare.emptyHint":"The comparison view lays the changes between the two ends out here.","compare.noDifference":"These two refs have no difference","compare.detailEmpty":"Pick a row on the left to see its detail","compare.detailTruncated":"Truncated","compare.detailBinary":"Binary file, {size}","compare.detailUnknownSize":"size unknown","compare.commitHash":"Commit","compare.commitAuthor":"Author","compare.commitDate":"Date","compare.commitSubject":"Subject","compare.commitRefs":"Refs","compare.commitFiles":"{count} changed files","compare.commitRoot":"This is the root commit; there is no parent to diff against","compare.commitEmpty":"This commit changed no files","compare.openInFiles":"Open in the file panel","compare.openInGit":"Open in the Git panel","compare.exit":"Back to history","compare.errorNotARepo":"This directory is not a git repository","compare.errorInvalidRef":"That ref does not exist","compare.errorNoMergeBase":"These two refs share no commit","compare.errorNoSession":"This session has no workspace","compare.errorTooLarge":"The content is too large to read in full","compare.errorUnreadable":"The read failed","compare.errorBadRequest":"That range cannot be read","compare.errorUnknown":"Something went wrong reading the comparison"};var ar={"tab.label":"Git","view.title":"Git","mode.label":"\u9762\u677F\u6A21\u5F0F","mode.history":"\u5386\u53F2","mode.compare":"\u5BF9\u6BD4","mode.loadFailed":"\u5BF9\u6BD4\u9762\u52A0\u8F7D\u5931\u8D25","head.refresh":"\u5237\u65B0","head.changes":"\u53D8\u66F4","head.commits":"\u63D0\u4EA4","head.branches":"\u5206\u652F","head.detached":"\u6E38\u79BB HEAD","head.ahead":"\u9886\u5148","head.behind":"\u843D\u540E","workspace.title":"\u5207\u6362\u5DE5\u4F5C\u533A","workspace.search":"\u641C\u7D22\u5DE5\u4F5C\u533A","workspace.empty":"\u6CA1\u6709\u5339\u914D\u7684\u5DE5\u4F5C\u533A","workspace.none":"\u8FD8\u6CA1\u6709\u6CE8\u518C\u5DE5\u4F5C\u533A","workspace.failed":"\u5207\u6362\u5DE5\u4F5C\u533A\u5931\u8D25","state.noSession.title":"\u8BF7\u5148\u9009\u62E9\u4F1A\u8BDD","state.noSession.description":"\u9009\u62E9\u4F1A\u8BDD\u540E\uFF0CGit \u9762\u677F\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002","state.noService.title":"Git \u670D\u52A1\u4E0D\u53EF\u7528","state.noService.description":"\u5BBF\u4E3B\u6CA1\u6709\u6302\u8F7D gitExplorer \u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 dsh-git-explorer \u7684 host \u534A\u5DF2\u52A0\u8F7D\u3002","state.loading":"\u6B63\u5728\u8BFB\u53D6\u4ED3\u5E93\u2026","state.failed.title":"\u8BFB\u53D6\u4ED3\u5E93\u5931\u8D25","state.notRepository.title":"\u5F53\u524D\u76EE\u5F55\u4E0D\u662F Git \u4ED3\u5E93","state.notRepository.description":"\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u521D\u59CB\u5316\u4ED3\u5E93\u540E\uFF0C\u70B9\u51FB\u91CD\u8BD5\u3002","state.emptyRepository.title":"\u7A7A\u4ED3\u5E93","state.emptyRepository.description":"\u4ED3\u5E93\u91CC\u8FD8\u6CA1\u6709\u63D0\u4EA4\uFF0C\u6682\u5B58\u6587\u4EF6\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","action.retry":"\u91CD\u8BD5","branch.title":"\u5207\u6362\u5206\u652F","branch.loading":"\u52A0\u8F7D\u4E2D","branch.empty":"\u8FD8\u6CA1\u6709\u672C\u5730\u5206\u652F","branch.unborn":"\u7A7A\u4ED3\u5E93","branch.current":"\u5F53\u524D","branch.worktree":"\u5DF2\u5728\u5176\u4ED6\u5DE5\u4F5C\u6811\u68C0\u51FA","branch.taken":"\u5176\u4ED6\u5DE5\u4F5C\u6811","branch.search":"\u641C\u7D22\u5206\u652F","branch.scope":"\u5207\u6362\u4F5C\u7528\u4E8E","branch.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","branch.worktreePrefix":"\u5DE5\u4F5C\u533A","branch.worktreeSep":"\uFF0C","branch.worktreeClean":"\u5DE5\u4F5C\u533A\u5E72\u51C0","branch.worktreeDirty":"\u5DE5\u4F5C\u533A\u6709\u672A\u63D0\u4EA4\u6539\u52A8","branch.worktreeFile":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeFiles":"\u4E2A\u6587\u4EF6\u53D8\u66F4","branch.worktreeUntracked":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.worktreeUntrackedFiles":"\u4E2A\u672A\u8DDF\u8E2A\u6587\u4EF6","branch.divergePrefix":"\u76F8\u5BF9","branch.divergeBehind":"\u843D\u540E","branch.divergeAhead":"\u9886\u5148","branch.divergeCommit":"\u4E2A\u63D0\u4EA4","branch.divergeChanges":"\u6539\u52A8","branch.divergeLine":"\u884C","branch.divergeSync":"\u5DF2\u540C\u6B65","branch.stashConflict":"\u6539\u52A8\u5DF2\u4FDD\u5B58\u5728 stash\uFF0C\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","branch.switchFailed":"\u5207\u6362\u5206\u652F\u5931\u8D25","pane.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5DE6\u680F\u5BBD\u5EA6","pane.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5BBD\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","sidebar.collapse":"\u6536\u8D77\u53D8\u66F4\u680F","sidebar.expand":"\u5C55\u5F00\u53D8\u66F4\u680F","detail.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u63D0\u4EA4\u8BE6\u60C5\u9AD8\u5EA6","detail.resizeHint":"\u62D6\u62FD\u6216 \u2191/\u2193 \u8C03\u6574\u9AD8\u5EA6\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","changes.title":"\u53D8\u66F4","changes.empty":"\u5DE5\u4F5C\u533A\u5E72\u51C0","changes.root":"\u6839\u76EE\u5F55","changes.jump":"\u5728\u6587\u4EF6\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00","changes.directory":"\u76EE\u5F55","changes.staged":"\u5DF2\u6682\u5B58","changes.filter":"\u8FC7\u6EE4\u6587\u4EF6","changes.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6","status.added":"\u65B0\u589E","status.modified":"\u4FEE\u6539","status.deleted":"\u5220\u9664","status.renamed":"\u91CD\u547D\u540D","status.copied":"\u590D\u5236","status.typechange":"\u7C7B\u578B\u53D8\u66F4","status.untracked":"\u672A\u8DDF\u8E2A","status.conflicted":"\u51B2\u7A81","history.title":"\u5386\u53F2","history.empty":"\u8FD8\u6CA1\u6709\u63D0\u4EA4","history.loading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u2026","history.loadMore":"\u52A0\u8F7D\u66F4\u591A","history.noMore":"\u5DF2\u5230\u672B\u5C3E","history.loaded":"\u5DF2\u52A0\u8F7D","history.total":"\u5171","history.detailLoading":"\u6B63\u5728\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u2026","history.search":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F","history.searchHint":"\u641C\u7D22\u63D0\u4EA4\u4FE1\u606F\uFF1B\u8F93\u5165 branch:<\u5206\u652F> \u53EF\u53EA\u9884\u89C8\u8BE5\u5206\u652F","history.scope.all":"\u6240\u6709\u5206\u652F","history.scope.title":"\u9884\u89C8\u8303\u56F4","history.scope.triggerAll":"\u9884\u89C8\u6240\u6709\u5206\u652F","history.scope.hint":"\u53EA\u5207\u6362\u5386\u53F2\u5217\u8868\uFF0C\u4E0D\u6539\u52A8\u5DE5\u4F5C\u533A","history.scope.local":"\u672C\u5730\u5206\u652F","history.scope.remote":"\u8FDC\u7AEF\u5206\u652F","history.scope.tags":"\u6807\u7B7E","history.scope.search":"\u7B5B\u9009\u5206\u652F\u6216\u6807\u7B7E","history.scope.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u5206\u652F","history.scope.empty":"\u8FD8\u6CA1\u6709\u5206\u652F","history.scope.current":"\u5F53\u524D","history.searching":"\u6B63\u5728\u641C\u7D22\u2026","history.noMatch":"\u6CA1\u6709\u5339\u914D\u7684\u63D0\u4EA4","history.col.graph":"\u56FE\u8868","history.col.subject":"\u63CF\u8FF0","history.col.time":"\u65E5\u671F","history.col.author":"\u4F5C\u8005","history.col.hash":"\u63D0\u4EA4","history.col.resize":"\u62D6\u62FD\u6216\u65B9\u5411\u952E\u8C03\u6574\u5217\u5BBD","history.col.resizeHint":"\u62D6\u62FD\u6216 \u2190/\u2192 \u8C03\u6574\u5217\u5BBD\uFF0C\u53CC\u51FB\u6216 Delete \u6062\u590D\u9ED8\u8BA4","commit.menu.copyHash":"\u590D\u5236\u63D0\u4EA4\u54C8\u5E0C","commit.menu.copySubject":"\u590D\u5236\u63D0\u4EA4\u63CF\u8FF0","commit.menu.checkout":"\u68C0\u51FA\u6B64\u63D0\u4EA4","commit.menu.addTag":"\u65B0\u5EFA\u6807\u7B7E","commit.menu.createBranch":"\u65B0\u5EFA\u5206\u652F","commit.menu.cherryPick":"\u62E3\u9009\u6B64\u63D0\u4EA4","commit.menu.revert":"\u56DE\u9000\u6B64\u63D0\u4EA4","commit.menu.merge":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.menu.rebase":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.menu.reset":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.menu.disabled.hash":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","ref.menu.checkoutTag":"\u68C0\u51FA\u6B64\u6807\u7B7E","ref.menu.deleteTag":"\u5220\u9664\u6807\u7B7E\u2026","ref.menu.copyTag":"\u590D\u5236\u6807\u7B7E\u540D","ref.menu.checkoutBranch":"\u68C0\u51FA\u6B64\u5206\u652F","ref.menu.renameBranch":"\u91CD\u547D\u540D\u5206\u652F\u2026","ref.menu.deleteBranch":"\u5220\u9664\u5206\u652F\u2026","ref.menu.copyBranch":"\u590D\u5236\u5206\u652F\u540D","ref.menu.copyRemote":"\u590D\u5236\u8FDC\u7A0B\u5206\u652F\u540D","ref.menu.disabled.nextSlice":"\u5BBF\u4E3B\u80FD\u529B\u5C1A\u672A\u786E\u8BA4","ref.menu.disabled.currentBranch":"\u5DF2\u7ECF\u5728\u5F53\u524D\u5206\u652F","ref.menu.disabled.noHost":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","ref.menu.disabled.deleteCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.addTag.title":"\u65B0\u5EFA\u6807\u7B7E","commit.action.createBranch.title":"\u65B0\u5EFA\u5206\u652F","commit.action.createBranch.hint":"\u53EA\u521B\u5EFA\u5F15\u7528\uFF0C\u4E0D\u4F1A\u5207\u6362\u5F53\u524D\u5DE5\u4F5C\u533A","commit.action.createBranch.checkout":"\u540C\u65F6\u68C0\u51FA","commit.action.createBranch.checkoutHint":"\u521B\u5EFA\u5206\u652F\u540E\u7ACB\u5373\u5207\u6362\u8FC7\u53BB\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.createBranch.submitCheckedOut":"\u65B0\u5EFA\u5E76\u68C0\u51FA","commit.action.checkout.title":"\u68C0\u51FA\u63D0\u4EA4","commit.action.checkout.hint":"\u8FDB\u5165\u6E38\u79BB HEAD\uFF0C\u4E0D\u521B\u5EFA\u5206\u652F\uFF1B\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u5148\u81EA\u52A8\u6682\u5B58\uFF0C\u68C0\u51FA\u540E\u6062\u590D","commit.action.checkout.submit":"\u68C0\u51FA","commit.action.checkout.submitting":"\u68C0\u51FA\u4E2D\u2026","commit.action.cherryPick.title":"\u62E3\u9009\u63D0\u4EA4","commit.action.cherryPick.hint":"\u628A\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u5E94\u7528\u4E3A\u5F53\u524D\u5206\u652F\u7684\u65B0\u63D0\u4EA4\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.cherryPick.submit":"\u62E3\u9009","commit.action.cherryPick.submitting":"\u62E3\u9009\u4E2D\u2026","commit.action.revert.title":"\u56DE\u9000\u63D0\u4EA4","commit.action.revert.hint":"\u751F\u6210\u4E00\u4E2A\u53CD\u5411\u63D0\u4EA4\u6765\u62B5\u6D88\u6B64\u63D0\u4EA4\u7684\u6539\u52A8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.revert.submit":"\u56DE\u9000","commit.action.revert.submitting":"\u56DE\u9000\u4E2D\u2026","commit.action.merge.title":"\u5408\u5165\u5F53\u524D\u5206\u652F","commit.action.merge.hint":"\u628A\u6B64\u63D0\u4EA4\u5408\u5165\u5F53\u524D\u5206\u652F\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.merge.noFastForward":"\u5373\u4F7F\u53EF\u4EE5\u5FEB\u8FDB\u4E5F\u751F\u6210\u5408\u5E76\u63D0\u4EA4\uFF08--no-ff\uFF09","commit.action.merge.submit":"\u5408\u5165","commit.action.merge.submitting":"\u5408\u5165\u4E2D\u2026","commit.action.rebase.title":"\u53D8\u57FA\u5F53\u524D\u5206\u652F\u5230\u6B64\u63D0\u4EA4","commit.action.rebase.hint":"\u4F1A\u6539\u5199\u5F53\u524D\u5206\u652F\u5386\u53F2\uFF1A\u672C\u5206\u652F\u7684\u63D0\u4EA4\u4F1A\u9010\u4E2A\u91CD\u653E\u5230\u6B64\u63D0\u4EA4\u4E4B\u4E0A\uFF0C\u54C8\u5E0C\u5168\u90E8\u6539\u53D8\u3002\u5DE5\u4F5C\u533A\u5FC5\u987B\u5E72\u51C0\uFF0C\u4E14\u4E0D\u80FD\u6709\u672A\u5B8C\u6210\u7684\u5408\u5E76\u3001\u53D8\u57FA\u3001\u62E3\u9009\u6216\u56DE\u9000\u3002","commit.action.rebase.submit":"\u53D8\u57FA","commit.action.rebase.submitting":"\u53D8\u57FA\u4E2D\u2026","commit.action.reset.title":"\u5C06\u5F53\u524D\u5206\u652F\u91CD\u7F6E\u5230\u6B64\u63D0\u4EA4","commit.action.reset.hint":"\u628A\u5F53\u524D\u5206\u652F\u6307\u5411\u8FD9\u4E2A\u63D0\u4EA4\u3002\u4E0D\u81EA\u52A8\u6682\u5B58\uFF0C\u4E5F\u4E0D\u6E05\u7406\u5DE5\u4F5C\u533A\uFF1B\u6E38\u79BB HEAD \u4E0A\u4E0D\u53EF\u7528\u3002","commit.action.reset.mode":"\u6A21\u5F0F","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF1B\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u539F\u6837\u4FDD\u7559\uFF0C\u539F\u6765\u7684\u6539\u52A8\u4ECD\u7559\u5728\u6682\u5B58\u533A\u3002","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD \u79FB\u5230\u76EE\u6807\u63D0\u4EA4\uFF0C\u7D22\u5F15\u91CD\u7F6E\u4E3A\u76EE\u6807\u7684\u6811\uFF1B\u5DE5\u4F5C\u533A\u6587\u4EF6\u4E0D\u52A8\uFF0C\u539F\u6539\u52A8\u53D8\u56DE\u672A\u6682\u5B58\u3002","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD\u3001\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u90FD\u6362\u6210\u76EE\u6807\u7684\u6811\uFF0C\u672A\u63D0\u4EA4\u7684\u6539\u52A8\u4F1A\u88AB\u4E22\u5F03\uFF1B\u76EE\u6807\u6811\u91CC\u5DF2\u6210\u53D7\u8DDF\u8E2A\u6587\u4EF6\u7684\u540C\u540D\u672A\u8DDF\u8E2A\u6587\u4EF6\u4E5F\u4F1A\u88AB\u8986\u76D6\u3002","commit.action.reset.detached":"\u6E38\u79BB HEAD \u4E0A\u6CA1\u6709\u53EF\u79FB\u52A8\u7684\u5206\u652F\uFF0C\u8BF7\u5148\u68C0\u51FA\u672C\u5730\u5206\u652F\u3002","commit.action.reset.branchLabel":"\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u786E\u8BA4","commit.action.reset.branchHint":"Hard \u4F1A\u4E22\u5F03\u7D22\u5F15\u4E0E\u5DE5\u4F5C\u533A\u7684\u6539\u52A8\uFF0C\u8BF7\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u540E\u624D\u4F1A\u6267\u884C\u3002","commit.action.reset.submit":"\u91CD\u7F6E","commit.action.reset.submitting":"\u91CD\u7F6E\u4E2D\u2026","commit.action.noop":"\u5F53\u524D\u5206\u652F\u5DF2\u7ECF\u5305\u542B\u8FD9\u4E2A\u63D0\u4EA4\uFF0CHEAD \u6CA1\u6709\u53D8\u5316","commit.action.mainline":"\u4E3B\u7EBF\u7236","commit.action.mainlinePlaceholder":"\u8BF7\u9009\u62E9\u4E3B\u7EBF\u7236","commit.action.conflict":"\u52A8\u4F5C\u505C\u5728\u51B2\u7A81\uFF0C\u5DE5\u4F5C\u533A\u4FDD\u7559\u4E86\u672A\u5408\u5E76\u6587\u4EF6\uFF0C\u8BF7\u89E3\u51B3\u540E\u81EA\u884C\u7EE7\u7EED\u6216\u4E2D\u6B62","commit.action.empty":"\u6CA1\u6709\u53EF\u63D0\u4EA4\u7684\u6539\u52A8\uFF0C\u8FD9\u4E2A\u63D0\u4EA4\u5DF2\u8DF3\u8FC7","commit.action.stashConflict":"\u52A8\u4F5C\u5DF2\u5B8C\u6210\uFF0C\u4F46\u6539\u52A8\u4ECD\u7559\u5728 stash\uFF1A\u6062\u590D\u65F6\u53D1\u751F\u51B2\u7A81","commit.action.name":"\u540D\u79F0","commit.action.namePlaceholder.tag":"\u4F8B\u5982 v1.0.0","commit.action.namePlaceholder.branch":"\u4F8B\u5982 feat/login","commit.action.tagKind":"\u7C7B\u578B","commit.action.lightweight":"\u8F7B\u91CF","commit.action.annotated":"\u9644\u6CE8","commit.action.message":"\u8BF4\u660E","commit.action.submit":"\u521B\u5EFA","commit.action.submitting":"\u521B\u5EFA\u4E2D\u2026","commit.action.cancel":"\u53D6\u6D88","commit.action.error.hashIncomplete":"\u63D0\u4EA4\u54C8\u5E0C\u4E0D\u5B8C\u6574","commit.action.error.nameRequired":"\u8BF7\u586B\u5199\u540D\u79F0","commit.action.error.nameShape":"\u540D\u79F0\u4E0D\u80FD\u542B\u7A7A\u683C\u3001\u4E0D\u80FD\u4EE5 - \u5F00\u5934\uFF0C\u4E5F\u4E0D\u80FD\u662F\u54C8\u5E0C\u6216\u4FEE\u8BA2\u8868\u8FBE\u5F0F","commit.action.error.nameRefs":"\u540D\u79F0\u4E0D\u80FD\u4EE5 refs/ \u5F00\u5934","commit.action.error.messageRequired":"\u9644\u6CE8\u6807\u7B7E\u9700\u8981\u586B\u5199\u8BF4\u660E","commit.action.error.mainlineRequired":"\u5FC5\u987B\u5148\u9009\u62E9\u4E3B\u7EBF\u7236\u624D\u80FD\u91CD\u653E\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4","commit.action.error.mainlineRange":"\u4E3B\u7EBF\u7236\u5FC5\u987B\u662F\u8FD9\u4E2A\u5408\u5E76\u63D0\u4EA4\u771F\u5B9E\u5B58\u5728\u7684\u7236","commit.action.error.branchConfirm":"Hard \u9700\u8981\u8F93\u5165\u5F53\u524D\u5206\u652F\u540D\u624D\u80FD\u6267\u884C","commit.action.error.branchMismatch":"\u8F93\u5165\u7684\u540D\u79F0\u4E0E\u5F53\u524D\u5206\u652F\u4E0D\u4E00\u81F4","commit.action.error.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5199\u64CD\u4F5C","commit.action.error.sessionChanged":"\u4F1A\u8BDD\u5DF2\u5207\u6362\uFF0C\u8FD9\u6B21\u64CD\u4F5C\u5DF2\u53D6\u6D88\uFF1B\u8BF7\u5728\u65B0\u4F1A\u8BDD\u91CC\u91CD\u65B0\u6253\u5F00\u83DC\u5355","commit.action.error.branchCurrent":"\u4E0D\u80FD\u5220\u9664\u6B63\u5728\u68C0\u51FA\u7684\u5206\u652F","commit.action.error.refMissing":"\u627E\u4E0D\u5230\u8981\u64CD\u4F5C\u7684\u5F15\u7528\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5","ref.action.deleteTag.title":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.hint":"\u5220\u9664\u540E\u8FD9\u4E2A\u6807\u7B7E\u540D\u5728\u672C\u4ED3\u5E93\u5C31\u4E0D\u5B58\u5728\u4E86\uFF1B\u5DF2\u7ECF\u63A8\u9001\u5230\u8FDC\u7AEF\u7684\u6807\u7B7E\u4E0D\u53D7\u5F71\u54CD\uFF0C\u9700\u8981\u53E6\u884C\u5220\u9664\u3002","ref.action.deleteTag.submit":"\u5220\u9664\u6807\u7B7E","ref.action.deleteTag.submitting":"\u5220\u9664\u4E2D\u2026","ref.action.renameBranch.title":"\u91CD\u547D\u540D\u5206\u652F","ref.action.renameBranch.hint":"\u53EA\u6539\u672C\u5730\u5206\u652F\u540D\uFF0C\u63D0\u4EA4\u4E0E\u5DE5\u4F5C\u533A\u90FD\u4E0D\u52A8\u3002","ref.action.renameBranch.label":"\u65B0\u540D\u79F0","ref.action.renameBranch.placeholder":"\u4F8B\u5982 feat/login","ref.action.renameBranch.submit":"\u91CD\u547D\u540D","ref.action.renameBranch.submitting":"\u91CD\u547D\u540D\u4E2D\u2026","ref.action.deleteBranch.title":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.hint":"\u53EA\u5220\u6389\u5206\u652F\u540D\u3002\u5206\u652F\u4E0A\u6709\u8FD8\u6CA1\u5E76\u5165\u5F53\u524D\u5206\u652F\u6216\u4E0A\u6E38\u7684\u63D0\u4EA4\u65F6\uFF0CGit \u4F1A\u62D2\u7EDD\u5220\u9664\uFF1B\u5DF2\u5E76\u5165\u7684\u63D0\u4EA4\u4ECD\u80FD\u4ECE\u522B\u7684\u5206\u652F\u627E\u56DE\u3002","ref.action.deleteBranch.submit":"\u5220\u9664\u5206\u652F","ref.action.deleteBranch.submitting":"\u5220\u9664\u4E2D\u2026","uncommitted.title":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.label":"\u672A\u63D0\u4EA4\u7684\u53D8\u66F4","uncommitted.hint":"\u67E5\u770B\u5DE5\u4F5C\u533A\u53D8\u66F4","uncommitted.files":"\u4E2A\u6587\u4EF6","detail.title":"\u63D0\u4EA4\u8BE6\u60C5","detail.parents":"\u7236\u63D0\u4EA4","detail.noParents":"\u6839\u63D0\u4EA4","detail.files":"\u53D8\u66F4\u6587\u4EF6","detail.noFiles":"\u6CA1\u6709\u6587\u4EF6\u53D8\u66F4","detail.body":"\u63D0\u4EA4\u8BF4\u660E","detail.failed":"\u8BFB\u53D6\u63D0\u4EA4\u8BE6\u60C5\u5931\u8D25","detail.empty":"\u9009\u62E9\u4E00\u4E2A\u63D0\u4EA4\u67E5\u770B\u8BE6\u60C5","compare.action":"\u4E0E HEAD \u5BF9\u6BD4","compare.hint":"\u5728\u672C\u9762\u677F\u91CC\u5BF9\u6BD4\u8FD9\u4E2A\u63D0\u4EA4\u4E0E HEAD","review.action":"\u8BC4\u5BA1","review.hint":"\u8BC4\u5BA1\u6B64\u63D0\u4EA4\u7684\u6539\u52A8","reference.action":"\u5F15\u7528","reference.hint":"\u628A\u8FD9\u4E2A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","reference.disabled.noSession":"\u6CA1\u6709\u53EF\u5199\u5165\u7684\u4F1A\u8BDD","reference.disabled.noComposer":"\u5F53\u524D\u5BBF\u4E3B\u6CA1\u6709\u53EF\u5199\u5165\u7684\u8F93\u5165\u6846","reference.disabled.busy":"\u8F93\u5165\u6846\u6B63\u5728\u53D1\u9001\uFF0C\u7A0D\u540E\u518D\u8BD5","reference.disabled.noSource":"\u5F15\u7528\u6765\u6E90\u672A\u6CE8\u518C\uFF0C\u63D2\u5165\u540E\u65E0\u6CD5\u53D1\u9001","reference.failed":"\u65E0\u6CD5\u628A\u63D0\u4EA4\u63D2\u5165\u8F93\u5165\u6846","preview.revision":"\u8BE5\u63D0\u4EA4\u65F6\u7684\u7248\u672C","preview.loading":"\u6B63\u5728\u8BFB\u53D6\u8BE5\u63D0\u4EA4\u7684\u7248\u672C\u2026","preview.unavailable":"\u9884\u89C8\u4E0D\u53EF\u7528","preview.noService":"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u6587\u4EF6\u9884\u89C8","preview.binary":"\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.submodule":"\u5B50\u6A21\u5757\uFF0C\u6682\u4E0D\u652F\u6301\u9884\u89C8","preview.tooLarge":"\u6587\u4EF6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u9884\u89C8","preview.notFound":"\u8BE5\u63D0\u4EA4\u4E2D\u627E\u4E0D\u5230\u6B64\u6587\u4EF6","preview.deleted":"\u8BE5\u63D0\u4EA4\u5220\u9664\u4E86\u6B64\u6587\u4EF6\uFF0C\u663E\u793A\u7B2C\u4E00\u7236\u7248\u672C","preview.truncated":"\u5DF2\u622A\u65AD\uFF0C\u4EC5\u663E\u793A\u524D 40 \u884C","preview.empty":"\uFF08\u7A7A\u6587\u4EF6\uFF09",...or},sr={"tab.label":"Git","view.title":"Git","mode.label":"Panel mode","mode.history":"History","mode.compare":"Compare","mode.loadFailed":"The comparison surface failed to load","head.refresh":"Refresh","head.changes":"Changes","head.commits":"Commits","head.branches":"Branches","head.detached":"detached HEAD","head.ahead":"ahead","head.behind":"behind","workspace.title":"Switch workspace","workspace.search":"Search workspaces","workspace.empty":"No matching workspace","workspace.none":"No workspace registered yet","workspace.failed":"Could not switch workspace","state.noSession.title":"Select a conversation first","state.noSession.description":"The Git panel opens here once a conversation is selected.","state.noService.title":"Git service unavailable","state.noService.description":"The host did not mount the gitExplorer service. Check that the dsh-git-explorer host half is loaded.","state.loading":"Reading repository\u2026","state.failed.title":"Could not read the repository","state.notRepository.title":"This directory is not a Git repository","state.notRepository.description":"Initialize a repository in the session working directory, then retry.","state.emptyRepository.title":"Empty repository","state.emptyRepository.description":"There are no commits yet. Staged files will show up here.","action.retry":"Retry","branch.title":"Switch branch","branch.loading":"Loading","branch.empty":"No local branches","branch.unborn":"Empty repository","branch.current":"current","branch.worktree":"Checked out in another worktree","branch.taken":"Other worktree","branch.search":"Search branches","branch.scope":"Switch applies to","branch.noMatch":"No matching branch","branch.worktreePrefix":"Working tree","branch.worktreeSep":", ","branch.worktreeClean":"Working tree clean","branch.worktreeDirty":"Uncommitted changes in the working tree","branch.worktreeFile":"file changed","branch.worktreeFiles":"files changed","branch.worktreeUntracked":"untracked file","branch.worktreeUntrackedFiles":"untracked files","branch.divergePrefix":"vs","branch.divergeBehind":"behind","branch.divergeAhead":"ahead","branch.divergeCommit":"commits","branch.divergeChanges":"diff","branch.divergeLine":"lines","branch.divergeSync":"up to date","branch.stashConflict":"Changes are kept in the stash; applying them back hit a conflict","branch.switchFailed":"Could not switch branch","pane.resize":"Drag or use arrow keys to resize the left column","pane.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","sidebar.collapse":"Collapse the changes column","sidebar.expand":"Expand the changes column","detail.resize":"Drag or use arrow keys to resize the commit detail","detail.resizeHint":"Drag or \u2191/\u2193 to resize; double-click or Delete to reset","changes.title":"Changes","changes.empty":"Working tree clean","changes.root":"root","changes.jump":"Open in file explorer","changes.directory":"Directory","changes.staged":"Staged","changes.filter":"Filter files","changes.noMatch":"No matching file","status.added":"Added","status.modified":"Modified","status.deleted":"Deleted","status.renamed":"Renamed","status.copied":"Copied","status.typechange":"Type changed","status.untracked":"Untracked","status.conflicted":"Conflicted","history.title":"History","history.empty":"No commits yet","history.loading":"Loading commits\u2026","history.loadMore":"Load more","history.noMore":"End of history","history.loaded":"Loaded","history.total":"of","history.detailLoading":"Loading commit\u2026","history.search":"Search commit messages","history.searchHint":"Search commit messages; type branch:<name> to preview one branch","history.scope.all":"All branches","history.scope.title":"Preview scope","history.scope.triggerAll":"Preview every branch","history.scope.hint":"Switches this list only; the worktree is left alone","history.scope.local":"Local branches","history.scope.remote":"Remote branches","history.scope.tags":"Tags","history.scope.search":"Filter branches and tags","history.scope.noMatch":"No matching branch","history.scope.empty":"No branches yet","history.scope.current":"current","history.searching":"Searching\u2026","history.noMatch":"No matching commit","history.col.graph":"Graph","history.col.subject":"Subject","history.col.time":"Date","history.col.author":"Author","history.col.hash":"Commit","history.col.resize":"Drag or use arrow keys to resize the column","history.col.resizeHint":"Drag or \u2190/\u2192 to resize; double-click or Delete to reset","commit.menu.copyHash":"Copy commit hash","commit.menu.copySubject":"Copy commit subject","commit.menu.checkout":"Check out this commit","commit.menu.addTag":"New tag","commit.menu.createBranch":"New branch","commit.menu.cherryPick":"Cherry-pick this commit","commit.menu.revert":"Revert this commit","commit.menu.merge":"Merge into current branch","commit.menu.rebase":"Rebase current branch on this commit","commit.menu.reset":"Reset current branch to this commit","commit.menu.disabled.hash":"Incomplete commit hash","ref.menu.checkoutTag":"Check out this tag","ref.menu.deleteTag":"Delete tag\u2026","ref.menu.copyTag":"Copy tag name","ref.menu.checkoutBranch":"Check out this branch","ref.menu.renameBranch":"Rename branch\u2026","ref.menu.deleteBranch":"Delete branch\u2026","ref.menu.copyBranch":"Copy branch name","ref.menu.copyRemote":"Copy remote branch name","ref.menu.disabled.nextSlice":"Host capability not confirmed yet","ref.menu.disabled.currentBranch":"Already on this branch","ref.menu.disabled.noHost":"This host does not support write actions","ref.menu.disabled.deleteCurrent":"Cannot delete the branch that is checked out","commit.action.addTag.title":"New tag","commit.action.createBranch.title":"New branch","commit.action.createBranch.hint":"Creates the ref only; the working tree stays where it is","commit.action.createBranch.checkout":"Check out too","commit.action.createBranch.checkoutHint":"Switches to the new branch right away; uncommitted changes are stashed and restored","commit.action.createBranch.submitCheckedOut":"Create and check out","commit.action.checkout.title":"Check out commit","commit.action.checkout.hint":"Detaches HEAD without creating a branch; uncommitted changes are stashed and restored","commit.action.checkout.submit":"Check out","commit.action.checkout.submitting":"Checking out\u2026","commit.action.cherryPick.title":"Cherry-pick commit","commit.action.cherryPick.hint":"Applies this commit's change as a new commit on the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.cherryPick.submit":"Cherry-pick","commit.action.cherryPick.submitting":"Cherry-picking\u2026","commit.action.revert.title":"Revert commit","commit.action.revert.hint":"Creates an inverse commit that cancels this commit's change. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.revert.submit":"Revert","commit.action.revert.submitting":"Reverting\u2026","commit.action.merge.title":"Merge into current branch","commit.action.merge.hint":"Merges this commit into the current branch. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.merge.noFastForward":"Create a merge commit even when a fast-forward is possible (--no-ff)","commit.action.merge.submit":"Merge","commit.action.merge.submitting":"Merging\u2026","commit.action.rebase.title":"Rebase current branch on this commit","commit.action.rebase.hint":"Rewrites the current branch's history: its commits are replayed on top of this one and every hash changes. The worktree must be clean, with no unfinished merge, rebase, cherry-pick or revert.","commit.action.rebase.submit":"Rebase","commit.action.rebase.submitting":"Rebasing\u2026","commit.action.reset.title":"Reset current branch to this commit","commit.action.reset.hint":"Points the current branch at this commit. Nothing is stashed and the worktree is not cleaned; unavailable on a detached HEAD.","commit.action.reset.mode":"Mode","commit.action.reset.soft":"Soft","commit.action.reset.softHint":"HEAD moves to the target; the index and the worktree stay as they are, so the earlier changes remain staged.","commit.action.reset.mixed":"Mixed","commit.action.reset.mixedHint":"HEAD moves and the index is reset to the target tree; worktree files stay untouched and the earlier changes become unstaged.","commit.action.reset.hard":"Hard","commit.action.reset.hardHint":"HEAD, the index and the worktree all become the target tree; uncommitted work is discarded, and an untracked file that the target tree tracks is overwritten.","commit.action.reset.detached":"A detached HEAD has no branch to move; check out a local branch first.","commit.action.reset.branchLabel":"Type the current branch name to confirm","commit.action.reset.branchHint":"Hard discards the index and worktree changes; it runs only after the current branch name is typed in.","commit.action.reset.submit":"Reset","commit.action.reset.submitting":"Resetting\u2026","commit.action.noop":"The current branch already contains this commit; HEAD did not move","commit.action.mainline":"Mainline parent","commit.action.mainlinePlaceholder":"Choose the mainline parent","commit.action.conflict":"Stopped on a conflict; the unmerged files stay in the working tree. Resolve them and continue or abort yourself","commit.action.empty":"Nothing to commit; this commit was skipped","commit.action.stashConflict":"The action ran, but the changes stayed in the stash: applying them back hit a conflict","commit.action.name":"Name","commit.action.namePlaceholder.tag":"e.g. v1.0.0","commit.action.namePlaceholder.branch":"e.g. feat/login","commit.action.tagKind":"Kind","commit.action.lightweight":"Lightweight","commit.action.annotated":"Annotated","commit.action.message":"Message","commit.action.submit":"Create","commit.action.submitting":"Creating\u2026","commit.action.cancel":"Cancel","commit.action.error.hashIncomplete":"The commit hash is incomplete","commit.action.error.nameRequired":"Enter a name","commit.action.error.nameShape":"A name cannot contain spaces, start with a dash, or be a hash or revision","commit.action.error.nameRefs":"A name cannot start with refs/","commit.action.error.messageRequired":"An annotated tag needs a message","commit.action.error.mainlineRequired":"Choose a mainline parent before replaying this merge commit","commit.action.error.mainlineRange":"The mainline parent must be a real parent of this merge commit","commit.action.error.branchConfirm":"A hard reset needs the current branch name typed in","commit.action.error.branchMismatch":"The typed name does not match the current branch","commit.action.error.noService":"This host does not support write actions","commit.action.error.sessionChanged":"The conversation changed, so this action was cancelled; reopen the menu in the new one","commit.action.error.branchCurrent":"Cannot delete the branch that is checked out","commit.action.error.refMissing":"That ref could not be found; refresh and try again","ref.action.deleteTag.title":"Delete tag","ref.action.deleteTag.hint":"The tag name disappears from this repository. Tags already pushed to a remote are not touched; delete those separately.","ref.action.deleteTag.submit":"Delete tag","ref.action.deleteTag.submitting":"Deleting\u2026","ref.action.renameBranch.title":"Rename branch","ref.action.renameBranch.hint":"Changes the local branch name only; commits and the working tree stay as they are.","ref.action.renameBranch.label":"New name","ref.action.renameBranch.placeholder":"e.g. feat/login","ref.action.renameBranch.submit":"Rename","ref.action.renameBranch.submitting":"Renaming\u2026","ref.action.deleteBranch.title":"Delete branch","ref.action.deleteBranch.hint":"Removes the branch name only. Git refuses a branch with commits that are not merged into the current branch or its upstream; merged commits stay reachable from elsewhere.","ref.action.deleteBranch.submit":"Delete branch","ref.action.deleteBranch.submitting":"Deleting\u2026","uncommitted.title":"Uncommitted Changes","uncommitted.label":"Uncommitted changes","uncommitted.hint":"View working tree changes","uncommitted.files":"files","detail.title":"Commit","detail.parents":"Parents","detail.noParents":"Root commit","detail.files":"Changed files","detail.noFiles":"No file changes","detail.body":"Message","detail.failed":"Could not load the commit","detail.empty":"Select a commit to see its detail","compare.action":"Compare to HEAD","compare.hint":"Compare this commit against HEAD in this panel","review.action":"Review","review.hint":"Review this commit's changes","reference.action":"Reference","reference.hint":"Insert this commit into the composer","reference.disabled.noSession":"No session to insert into","reference.disabled.noComposer":"This host has no composer to insert into","reference.disabled.busy":"The composer is sending; try again in a moment","reference.disabled.noSource":"The reference source is not registered, so the chip could not be sent","reference.failed":"Could not insert the commit into the composer","preview.revision":"version at this commit","preview.loading":"Reading this commit's version\u2026","preview.unavailable":"Preview unavailable","preview.noService":"This host does not provide file previews","preview.binary":"Binary file, no preview","preview.submodule":"Submodule, no preview","preview.tooLarge":"File too large to preview","preview.notFound":"File not found in this commit","preview.deleted":"This commit deleted the file; showing the first parent","preview.truncated":"Truncated to the first 40 lines","preview.empty":"(empty file)",...ir};var ur=require("react"),mr=14,wa="--dsh-content-font-size",cr=mr;function ka(e,t){return Math.max(e,Math.round(e*t/mr))}function Ca(e,t){if(e===void 0)return t;let n=Number.parseFloat(e);return Number.isFinite(n)&&n>0?n:t}function pr(){return typeof document>"u"||document.body===null?cr:Ca(document.body.style.getPropertyValue(wa),cr)}var sn=pr(),cn=new Set;function lr(){return sn}function Ra(e){return cn.add(e),()=>{cn.delete(e)}}function Sa(e){if(e!==sn){sn=e;for(let t of[...cn])t()}}function dr(e){return e!==null&&typeof e=="object"&&typeof e.getTheme=="function"}function Ta(e){if(e===null||typeof e!="object")return;let t=e.fontSizes;if(t===null||typeof t!="object")return;let n=t.text;return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function Ma(e){try{let t=e.get?.("theme");if(dr(t))return t}catch{}try{let t=e.theme;if(dr(t))return t}catch{}}function fr(e){let t=e.inject;if(typeof t!="function")return()=>{};let n,r;try{let o=t.call(e,["theme"],i=>{let a=Ma(i);if(a===void 0)return;let s=()=>{try{let g=Ta(a.getTheme());Sa(g??pr())}catch{}};s();let m=i.on?.("theme/change",s);if(typeof m!="function")return;let u=m;return n=u,u});if(o!==void 0&&typeof o.dispose=="function"){let i=o.dispose.bind(o);r=()=>{i()}}}catch{}return()=>{n?.(),r?.()}}function hr(e){let t=(0,ur.useSyncExternalStore)(Ra,lr,lr);return ka(e,t)}var ln="conversation.view",Ae="git-explorer";var dn="conversation.session.header.actions",gr="git-branch";var pt="git-explorer",Ea=/^[A-Za-z0-9][A-Za-z0-9._/-]*$/u;function br(e){return Ea.test(e)&&!e.includes("..")}var xr="gitExplorer";var U=require("react");var yr=Object.freeze([]);function vr(e,t){let n=t.trim();if(n==="")return e.map(o=>({branch:o,ranges:yr}));let r=[];return e.forEach((o,i)=>{let a=Aa(o.name,n);a!==void 0&&r.push({match:{branch:o,ranges:Pa(a)},order:i,run:Na(a)})}),r.sort((o,i)=>i.run-o.run||o.order-i.order),r.map(o=>o.match)}function un(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(n!==void 0&&mn(n.branch))return t}return-1}function wr(e,t,n){if(e.length===0)return-1;if(n===0)return t;if(t<0)return un(e);for(let r=t+n;r>=0&&r<e.length;r+=n){let o=e[r];if(o!==void 0&&mn(o.branch))return r}return t}function kr(e,t){if(t<0)return;let n=e[t];if(!(n===void 0||!mn(n.branch)))return n.branch}function mn(e){return e.worktreePath===void 0}function Aa(e,t){let n=[],r=0;for(let o=0;o<t.length;o+=1){let i=t.charAt(o).toLowerCase(),a=-1;for(let s=r;s<e.length;s+=1)if(e.charAt(s).toLowerCase()===i){a=s;break}if(a===-1)return;n.push(a),r=a+1}return n}function Pa(e){let t=e[0];if(t===void 0)return yr;let n=[],r=t,o=t+1;for(let i=1;i<e.length;i+=1){let a=e[i];if(a!==void 0){if(a===o){o=a+1;continue}n.push([r,o]),r=a,o=a+1}}return n.push([r,o]),n}function Na(e){let t=0,n=0,r=-2;for(let o of e)n=o===r+1?n+1:1,r=o,n>t&&(t=n);return t}function Cr(e){let t=n=>(r,o)=>e(n,{args:{request:r}},o);return{snapshot:t("snapshot"),query:t("query"),commit:t("commit"),branches:t("branches"),switchBranch:t("switchBranch"),show:t("show"),run:t("run"),refs:t("refs"),compare:t("compare"),compareDiff:t("compareDiff")}}var ft="0".repeat(40);function Pe(e){if(e===null||typeof e!="object")return{ok:!1,message:"malformed remote response"};let t=e;if(t.ok!==!0){let r=t.error;return{ok:!1,message:typeof r?.message=="string"&&r.message!==""?r.message:typeof r?.code=="string"?r.code:"request failed"}}let n=t.value;return n!==null&&typeof n=="object"&&typeof n.ok=="boolean"?{ok:!0,result:n}:{ok:!0,result:t}}function De(e){if(e instanceof Error)return e.message;if(typeof e=="string")return e;if(e!==null&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message!=="")return t.message;if(typeof t.code=="string")return t.code}return"unknown error"}var Pt="service-unavailable",La=Object.freeze({status:"idle",revision:0,sessionId:null}),pn;function Ia(e){let t=La,n=-1,r=0,o=new Set,i=u=>{t=u;for(let g of[...o])g()},a=u=>t.sessionId===u&&t.status==="ready"&&t.error===void 0&&t.list!==void 0&&n===t.revision,s=async(u,g)=>{if(!g&&a(u))return;let y=e(),c=++r,l=t.revision,S=t.sessionId===u;i({status:"loading",...S&&t.list!==void 0?{list:t.list}:{},revision:l,sessionId:u});let E=()=>c!==r||t.revision!==l,F=S&&t.list!==void 0?{list:t.list}:{};if(typeof y?.branches!="function"){if(E())return;i({status:"error",error:Pt,revision:l,sessionId:u,...F});return}try{let D=await y.branches({sessionId:u});if(E())return;let b=Pe(D);if(!b.ok){i({status:"error",error:b.message,revision:l,sessionId:u,...F});return}if(b.result.ok===!1){i({status:"error",error:b.result.error.message,revision:l,sessionId:u,...F});return}n=l,i({status:"ready",list:b.result.list,revision:l,sessionId:u})}catch(D){if(E())return;i({status:"error",error:De(D),revision:l,sessionId:u,...F})}};return{subscribe(u){return o.add(u),()=>{o.delete(u)}},getSnapshot:()=>t,load:u=>s(u,!1),refresh:u=>s(u,!0),switchTo:async(u,g)=>{let y=()=>t.sessionId!==u,c=e();if(typeof c?.switchBranch!="function")return y()||i({...t,error:Pt}),{switched:!1};try{let l=await c.switchBranch({sessionId:u,name:g}),S=Pe(l),E=S.ok?S.result.ok===!1?S.result.error.message:void 0:S.message;if(E!==void 0)return y()||i({...t,error:E}),{switched:!1};if(y())return{switched:!0};let F=S.ok&&S.result.ok===!0?S.result:void 0,D=F===void 0?g:F.branch,b=t.list;return i({status:b===void 0?t.status:"ready",...b===void 0?{}:{list:{...b,detached:!1,headHash:null,branches:b.branches.map(G=>({...G,current:G.name===D}))}},revision:t.revision+1,sessionId:u}),F===void 0||F.stash===void 0?{switched:!0}:{switched:!0,stash:F.stash}}catch(l){return y()||i({...t,error:De(l)}),{switched:!1}}},bump(){i({...t,revision:t.revision+1})}}}function Ha(e){return pn=Ia(e),pn}var Rr=Ha;function Sr(){return pn}var Qe=require("react"),Fa=Object.freeze({}),Nt=null,fn;function Mr(e){Nt=e}function et(){if(fn!=null)return fn;if(Nt===null)return Fa;let e=Tr(Nt,"@deepseek-ai/dsh-client-ui-primitives"),t=Tr(Nt,"react-dom"),n=e?.IconBranchOutlineRegular,r=e?.IconChevronDownOutlineRegular,o=e?.useAnchoredPosition,i=e?.useDismissOnOutsidePointer,a=t?.createPortal,s=e?.Menu;return{...typeof n=="function"?{IconBranch:n}:{},...typeof r=="function"?{IconChevron:r}:{},...typeof o=="function"?{useAnchoredPosition:o}:{},...typeof i=="function"?{useDismissOnOutsidePointer:i}:{},...typeof a=="function"?{createPortal:a}:{},...typeof s=="function"?{Menu:s}:{}}}function Tr(e,t){try{let n=e(t);return n===null||typeof n!="object"&&typeof n!="function"?void 0:n}catch{return}}var Er={width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,focusable:!1},Ar=e=>(0,Qe.createElement)("svg",{...Er,className:e.className},(0,Qe.createElement)("circle",{key:"root",cx:4.5,cy:3.6,r:1.6}),(0,Qe.createElement)("circle",{key:"tip",cx:11.5,cy:6.2,r:1.6}),(0,Qe.createElement)("circle",{key:"base",cx:4.5,cy:12.4,r:1.6}),(0,Qe.createElement)("path",{key:"trunk",d:"M4.5 5.2v5.6"}),(0,Qe.createElement)("path",{key:"fork",d:"M11.5 7.8c0 2.4-2.6 2.4-5.4 3"})),Pr=e=>(0,Qe.createElement)("svg",{...Er,width:12,height:12,viewBox:"0 0 12 12",className:e.className},(0,Qe.createElement)("path",{key:"chevron",d:"M3 4.75 6 7.75l3-3"}));var z=require("react/jsx-runtime"),Nr=320,Da="min(420px, 100vw - 32px)",Lr=5,Lt=8;function Ga(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,side:"bottom",align:"end",gap:Lr,margin:Lt})??void 0:Ba(t,n)}function Ba(e,t){let[n,r]=(0,U.useState)(void 0);return(0,U.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let a=i.getBoundingClientRect(),s=Math.min(Nr,Math.max(160,window.innerWidth-Lt*2)),m=Math.min(Math.max(a.right-s,Lt),window.innerWidth-s-Lt);r({left:m,top:a.bottom+Lr,width:s})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function za(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Wa(t,n,o,i)}function Wa(e,t,n,r){(0,U.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[n,r,e,t])}function Oa(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[a,s]=o;a>r&&n.push((0,z.jsx)("span",{children:e.slice(r,a)},`plain-${i}`)),n.push((0,z.jsx)("span",{className:"gx-branch-match",children:e.slice(a,s)},`hit-${i}`)),r=s}),r<e.length&&n.push((0,z.jsx)("span",{children:e.slice(r)},"tail")),n}function _a(e){let t=Math.max(e.lastIndexOf("/"),e.lastIndexOf("\\"));return t<0?{parent:"",name:e}:{parent:e.slice(0,t+1),name:e.slice(t+1)}}function $a(e,t){if(!e.dirty)return{additions:0,deletions:0,dot:!1,description:t("branch.worktreeClean")};let n=[];e.additions>0&&n.push(`+${e.additions}`),e.deletions>0&&n.push(`\u2212${e.deletions}`);let r=[];if(e.trackedFiles>0){let i=e.trackedFiles===1?t("branch.worktreeFile"):t("branch.worktreeFiles");r.push(`${e.trackedFiles} ${i}`)}if(e.untrackedFiles>0){let i=e.untrackedFiles===1?t("branch.worktreeUntracked"):t("branch.worktreeUntrackedFiles");r.push(`${e.untrackedFiles} ${i}`)}let o=n.length===0?t("branch.worktreeDirty"):`${t("branch.worktreePrefix")} ${n.join(" ")}`;return{additions:e.additions,deletions:e.deletions,dot:n.length===0,description:[o,...r].join(t("branch.worktreeSep"))}}function Ka(e,t){let n=[];e.behind>0&&n.push(`${t("branch.divergeBehind")} ${e.behind} ${t("branch.divergeCommit")}`),e.ahead>0&&n.push(`${t("branch.divergeAhead")} ${e.ahead} ${t("branch.divergeCommit")}`);let r=e.changes;if(r!==void 0&&(r.additions>0||r.deletions>0)){let i=[];r.additions>0&&i.push(`+${r.additions}`),r.deletions>0&&i.push(`\u2212${r.deletions}`),n.push(`${t("branch.divergeChanges")} ${i.join(" ")} ${t("branch.divergeLine")}`)}let o=`${t("branch.divergePrefix")} ${e.upstream}`;return{behind:e.behind,ahead:e.ahead,...r===void 0?{}:{changes:r},description:n.length===0?`${o} ${t("branch.divergeSync")}`:`${o} ${n.join(t("branch.worktreeSep"))}`}}function Ir({store:e,t}){function n({sessionId:r}){let o=(0,U.useSyncExternalStore)(e.subscribe,e.getSnapshot),[i,a]=(0,U.useState)(!1),[s,m]=(0,U.useState)(""),[u,g]=(0,U.useState)(-1),[y,c]=(0,U.useState)(null),[l,S]=(0,U.useState)(null),E=(0,U.useRef)(r);E.current=r;let F=(0,U.useRef)(null),D=(0,U.useRef)(null),b=(0,U.useRef)(null),G=(0,U.useRef)(null),v=(0,U.useRef)(null),K=(0,U.useRef)(!1),te=(0,U.useId)(),V=(0,U.useId)(),W=et(),ue=W.createPortal!==void 0,Q=W.IconBranch??Ar,H=W.IconChevron??Pr,d=o.list,M=d===void 0?void 0:_a(d.root),O=(0,U.useMemo)(()=>vr(d?.branches??[],s),[d,s]),Y=(0,U.useCallback)(()=>{a(!1),m(""),S(null)},[]),j=(0,U.useCallback)(()=>{K.current=!0,Y(),D.current?.focus({preventScroll:!0})},[Y]),T=(0,U.useCallback)(()=>{K.current=!0,Y()},[Y]);(0,U.useEffect)(()=>{Y(),c(null),r!==void 0&&e.load(r)},[e,r,Y]),(0,U.useEffect)(()=>{if(r===void 0)return;let p=0,L=()=>{let Z=Date.now();Z-p<1e4||(p=Z,e.refresh(r))};return window.addEventListener("focus",L),()=>{window.removeEventListener("focus",L)}},[e,r]),(0,U.useLayoutEffect)(()=>{i&&G.current?.focus({preventScroll:!0})},[i]),(0,U.useLayoutEffect)(()=>{if(i||!K.current)return;K.current=!1;let p=document.activeElement;(p===null||p===document.body||p===D.current||F.current?.contains(p)===!0)&&D.current?.focus({preventScroll:!0})},[i]),(0,U.useEffect)(()=>{g(un(O))},[O]),(0,U.useEffect)(()=>{v.current?.scrollIntoView?.({block:"nearest"})},[u,O]),(0,U.useEffect)(()=>{if(!i)return;let p=L=>{L.key!=="Escape"||L.isComposing||(L.preventDefault(),j())};return document.addEventListener("keydown",p),()=>document.removeEventListener("keydown",p)},[i,j]);let _=Ga(W,i,D,b);za(W,F,b,ue,i,T);let ce=()=>{if(i){Y();return}a(!0),r!==void 0&&e.refresh(r)},x=()=>{r!==void 0&&e.load(r)},w=async p=>{if(y!==null||p.worktreePath!==void 0)return;if(p.current){j();return}if(r===void 0)return;c(p.name);let L=await e.switchTo(r,p.name);if(E.current===r&&(c(null),!!L.switched)){if(e.load(r),L.stash?.conflict===!0){S(L.stash);return}j()}},$=()=>{let p=kr(O,u);p!==void 0&&w(p)},C=p=>{if(!(p.metaKey||p.ctrlKey||p.altKey)&&!p.nativeEvent.isComposing){if(p.key==="ArrowDown"||p.key==="ArrowUp"){p.preventDefault();let L=p.key==="ArrowDown"?1:-1;g(Z=>wr(O,Z,L));return}p.key==="Enter"&&(p.preventDefault(),$())}};if(r===void 0)return null;let ne=d?.branches.find(p=>p.current)?.name,me=d===void 0?t("branch.loading"):d.detached?d.headHash??t("head.detached"):ne??t("branch.unborn");if(!i&&d?.isRepository!==!0)return null;let ae=`${t("head.detached")} ${d?.headHash??""}`.trim(),Ee=d?.detached===!0?ae:me,ve=d?.isRepository===!0?d.worktree:void 0,xe=ve===void 0?void 0:$a(ve,t),X=d?.diverge===void 0?void 0:Ka(d.diverge,t),we=t("branch.worktreeSep"),Ie=xe===void 0&&X===void 0?Ee:[X?.description,xe?.description].filter(p=>p!==void 0).join(we),Ue=X===void 0?void 0:X.description,nt=ve?.dirty===!0?xe?.description:void 0,ke=[Ue,nt].filter(p=>p!==void 0),Ye=ke.length===0?`${t("branch.title")}: ${Ee}`:`${t("branch.title")}: ${Ee}${we}${ke.join(we)}`,Ce=xe!==void 0&&ve?.dirty===!0,Ge=X?.changes!==void 0&&(X.changes.additions>0||X.changes.deletions>0),ct=o.error===Pt?t("state.noService.title"):o.error,We=(0,z.jsxs)("div",{ref:b,id:V,className:"gx-branch-panel","data-testid":"gx-branch-panel",role:"dialog","aria-label":t("branch.title"),style:{width:Nr,maxWidth:Da,..._},children:[l?.conflict===!0?(0,z.jsxs)("div",{className:"gx-branch-warning","data-testid":"gx-branch-stash-warning",role:"alert",children:[(0,z.jsx)("span",{className:"gx-branch-warning-text",children:t("branch.stashConflict")}),l.message===void 0||l.message===""?null:(0,z.jsx)("span",{className:"gx-branch-warning-detail",children:l.message})]}):null,d===void 0||M===void 0?null:(0,z.jsxs)("div",{className:"gx-branch-scope","data-testid":"gx-branch-scope",title:d.root,children:[(0,z.jsx)("span",{className:"gx-branch-scope-label",children:t("branch.scope")}),(0,z.jsxs)("span",{className:"gx-branch-scope-path",children:[(0,z.jsx)("span",{className:"gx-branch-scope-parent",children:M.parent}),(0,z.jsx)("span",{className:"gx-branch-scope-name",children:M.name})]})]}),(0,z.jsx)("input",{ref:G,type:"text",className:"gx-branch-search","data-testid":"gx-branch-search",value:s,placeholder:t("branch.search"),"aria-label":t("branch.search"),role:"combobox","aria-haspopup":"listbox","aria-expanded":"true","aria-autocomplete":"list","aria-controls":d===void 0?void 0:te,"aria-activedescendant":u>=0&&d!==void 0?`${te}-option-${u}`:void 0,autoComplete:"off",autoFocus:!0,spellCheck:!1,onChange:p=>m(p.target.value),onKeyDown:C}),ct!==void 0?(0,z.jsxs)("div",{className:"gx-branch-error","data-testid":"gx-branch-error",role:"alert",children:[(0,z.jsx)("span",{className:"gx-branch-error-text",children:ct}),(0,z.jsx)("button",{type:"button",className:"gx-branch-retry",onClick:x,children:t("action.retry")})]}):null,o.status==="loading"&&d===void 0?(0,z.jsx)("div",{className:"gx-branch-hint",children:t("branch.loading")}):null,d!==void 0?(0,z.jsxs)("div",{className:"gx-branch-list",id:te,role:"listbox","aria-label":t("branch.title"),children:[d.branches.length===0?(0,z.jsx)("div",{className:"gx-branch-hint",children:t("branch.empty")}):null,d.branches.length>0&&O.length===0?(0,z.jsx)("div",{className:"gx-branch-nomatch","data-testid":"gx-branch-no-match",children:t("branch.noMatch")}):null,O.map((p,L)=>{let Z=p.branch,fe=L===u;return(0,z.jsxs)("button",{ref:fe?v:void 0,type:"button",role:"option",id:`${te}-option-${L}`,"aria-selected":fe,"data-active":fe?"true":void 0,className:"gx-branch-row","data-testid":`gx-branch-row-${Z.name}`,"data-current":Z.current?"true":void 0,"aria-current":Z.current?"true":void 0,title:Z.worktreePath===void 0?Z.name:`${Z.name} ${t("branch.worktree")}: ${Z.worktreePath}`,disabled:y!==null||Z.worktreePath!==void 0,onClick:()=>{w(Z)},children:[(0,z.jsx)("span",{className:"gx-branch-row-name",children:Oa(Z.name,p.ranges)}),Z.worktreePath===void 0?null:(0,z.jsx)("span",{className:"gx-branch-taken","data-testid":"gx-branch-row-taken",children:t("branch.taken")}),Z.current?(0,z.jsx)("span",{className:"gx-branch-tag",children:t("branch.current")}):null]},Z.name)})]}):null]});return(0,z.jsxs)("div",{className:"gx-branch-action",ref:F,children:[(0,z.jsxs)("button",{ref:D,type:"button",className:"gx-branch-trigger","data-testid":"gx-branch-trigger","aria-label":Ye,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?V:void 0,title:Ie,onClick:ce,children:[(0,z.jsx)(Q,{className:"gx-branch-icon"}),(0,z.jsx)("span",{className:"gx-branch-name",title:Ee,children:me}),X===void 0||X.behind===0&&X.ahead===0?null:(0,z.jsxs)("span",{className:"gx-branch-diverge","data-testid":"gx-branch-diverge","aria-hidden":"true",title:X.description,children:[(0,z.jsx)("span",{className:"gx-branch-paren",children:"\uFF08"}),X.behind>0?(0,z.jsxs)("span",{className:"gx-branch-behind",children:["\u2193",X.behind]}):null,X.behind>0&&X.ahead>0?" ":null,X.ahead>0?(0,z.jsxs)("span",{className:"gx-branch-ahead",children:["\u2191",X.ahead]}):null,(0,z.jsx)("span",{className:"gx-branch-paren",children:"\uFF09"})]}),Ge&&X?.changes!==void 0?(0,z.jsxs)("span",{className:"gx-branch-delta","data-testid":"gx-branch-delta","aria-hidden":"true",title:X.description,children:[X.changes.additions>0?(0,z.jsxs)("span",{className:"gx-branch-add",children:["+",X.changes.additions]}):null,X.changes.deletions>0?(0,z.jsxs)("span",{className:"gx-branch-del",children:["\u2212",X.changes.deletions]}):null]}):null,Ge&&Ce?(0,z.jsx)("span",{className:"gx-branch-sep","aria-hidden":"true",children:"\xB7"}):null,Ce&&xe!==void 0?(0,z.jsxs)("span",{className:"gx-branch-dirty","data-testid":"gx-branch-dirty","aria-hidden":"true",title:xe.dot?t("branch.worktreeDirty"):void 0,children:[xe.additions>0?(0,z.jsxs)("span",{className:"gx-branch-add",children:["+",xe.additions]}):null,xe.deletions>0?(0,z.jsxs)("span",{className:"gx-branch-del",children:["\u2212",xe.deletions]}):null,xe.dot?(0,z.jsx)("span",{className:"gx-branch-dot",children:"\u2022"}):null]}):null,(0,z.jsx)(H,{className:"gx-branch-chevron"})]}),i?W.createPortal===void 0?We:W.createPortal(We,document.body):null]})}return n}function Hr(e){let t=Math.max(0,e.scrollTop),n=Math.max(0,e.viewport),r=Math.max(0,e.height),o=Math.max(0,e.top);return o<t?o:o+r>t+n?Math.max(0,o+r-n):t}function It(e,t){let n=t>0?t:1;return Math.max(1,Math.floor(Math.max(0,e)/2/n))}function Ht(e){if(e.composing||e.alt||e.ctrl||e.meta||e.shift)return null;switch(e.key){case"ArrowDown":return"down";case"ArrowUp":return"up";case"Home":return"first";case"End":return"last";case"PageDown":return"pageDown";case"PageUp":return"pageUp";case"Enter":return"activate";default:return null}}function Ft(e,t,n,r=10){if(n<=0)return;let o=n-1,i=Math.max(1,Math.floor(r));switch(t){case"down":return e===void 0?0:Math.min(e+1,o);case"up":return e===void 0?o:Math.max(e-1,0);case"first":return 0;case"last":return o;case"pageDown":return Math.min(e===void 0?i:e+i,o);case"pageUp":return Math.max(e===void 0?o-i:e-i,0);default:return e===void 0?0:Math.min(Math.max(e,0),o)}}function Fr(e,t,n){return e===void 0||t<=0?!1:e>=t-Math.max(1,Math.trunc(n))}var qa={added:"A",modified:"M",deleted:"D",renamed:"R",copied:"C",typechange:"T",untracked:"U",conflicted:"!"};function at(e){return qa[e]}var Dr={modified:1,typechange:2,deleted:3,added:4,copied:5,renamed:6,untracked:7,conflicted:8};function Va(e,t){return(Dr[e]??0)>=(Dr[t]??0)?e:t}function Gr(e){if(e==="??")return"untracked";let t=e[0]??".",n=e[1]??".";return t==="U"||n==="U"?"conflicted":t==="R"||n==="R"?"renamed":t==="C"||n==="C"?"copied":t==="A"||n==="A"?"added":t==="D"||n==="D"?"deleted":t==="T"||n==="T"?"typechange":"modified"}function hn(e,t){let n=0;for(let r=0;r<t;r+=1){let o=e.indexOf(" ",n);if(o<0)return"";n=o+1}return e.slice(n)}function ja(e){let t=e.split("\0"),n=new Map,r=o=>{let i=n.get(o.path);if(i===void 0){n.set(o.path,o);return}n.set(o.path,{...i,status:Va(i.status,o.status),staged:i.staged||o.staged,isDirectory:i.isDirectory||o.isDirectory,...i.origPath===void 0&&o.origPath===void 0?{}:{origPath:i.origPath??o.origPath}})};for(let o=0;o<t.length;o+=1){let i=t[o];if(i===void 0||i===""||i.startsWith("#"))continue;let a=i[0];if(a==="1"){let s=i.slice(2),m=s.slice(0,2),u=hn(s,7);u!==""&&r({path:u,status:Gr(m),staged:m[0]!==".",isDirectory:!1})}else if(a==="2"){let s=i.slice(2),m=s.slice(0,2),u=hn(s,8),g=t[o+1]??"";u!==""&&g!==""&&(o+=1,r({path:u,status:Gr(m),staged:m[0]!==".",isDirectory:!1,origPath:g}))}else if(a==="u"){let s=i.slice(2),m=hn(s,9);m!==""&&r({path:m,status:"conflicted",staged:!1,isDirectory:!1})}else if(a==="?"){let s=i.slice(2);if(s==="")continue;let m=s.endsWith("/");r({path:m?s.slice(0,-1):s,status:"untracked",staged:!1,isDirectory:m})}}return[...n.values()]}function Ua(e){let t=e.lastIndexOf("/");return t<0?"":e.slice(0,t)}function bn(e){let t=new Map;for(let n of e){let r=Ua(n.path),o=t.get(r);o===void 0?t.set(r,[n]):o.push(n)}return[...t.entries()].sort(([n],[r])=>n===""?-1:r===""?1:n.localeCompare(r)).map(([n,r])=>({dir:n,files:[...r].sort((o,i)=>o.path.localeCompare(i.path))}))}function ht(e){return bn(ja(e))}function xn(e,t=Date.now()){let n=Math.max(0,Math.floor(t/1e3)-Math.trunc(e));if(n<60)return"now";let r=Math.floor(n/60);if(r<60)return`${r}m`;let o=Math.floor(r/60);if(o<24)return`${o}h`;let i=Math.floor(o/24);if(i<7)return`${i}d`;let a=Math.floor(i/7);if(a<5)return`${a}w`;let s=Math.floor(i/30);return s<12?`${s}mo`:`${Math.floor(i/365)}y`}function Dt(e,t=Date.now()){return{shortHash:e.hash.slice(0,7),author:e.author,subject:e.subject,relative:xn(e.time,t)}}function Gt({views:e,sessionId:t}){return(n,r=1)=>{if(n==="")return;let o=n.replace(/^\.\//u,"").replace(/\\/gu,"/"),i=Number.isFinite(r)&&r>0?Math.floor(r):1;e.open(t,"fs-explorer",`path:${o}:${i}`)}}function gn(e,t,n,r){if(e.openViewOrSwitch!==void 0){e.viewFocus?.request?.(n,r);let o=e.openViewOrSwitch(n,r);if(o.focused)return e.viewFocus?.take?.(n),!0;if(o.opened)return!0;e.viewFocus?.take?.(n)}return e.views?.open(t,n,r)===!0||e.openView?.(n,r)===!0}function Br(e){let t=typeof e=="string"?e.trim().toLowerCase():"";return t===""?void 0:t}function Ya(e,t,n=1){let r=Br(e);if(r===void 0||typeof t!="string")return;let o=t.trim().replace(/\\/gu,"/").replace(/^(?:\.\/)+/u,"");if(o==="")return;let i=Number.isFinite(n)&&n>0?Math.floor(n):1;return{reviewFocus:`commit:${r}:${o}`,fsFocus:`git:${r}:${String(i)}:${o}`}}function zr({seam:e,sessionId:t}){return(n,r,o=1)=>{let i=Ya(n,r,o);i!==void 0&&(gn(e,t,"review-map",i.reviewFocus)||gn(e,t,"fs-explorer",i.fsFocus)||e.viewFocus?.request?.("fs-explorer",i.fsFocus))}}function Wr({seam:e,sessionId:t}){return n=>{let r=Br(n);if(r===void 0||!/^[0-9a-f]{4,64}$/u.test(r))return;let o=`commit:${r}`;gn(e,t,"review-map",o)||e.viewFocus?.request?.("review-map",o)}}var Ja=/^commit:([0-9a-f]{4,64})$/iu;function Or(e){if(e===void 0)return;let t=Ja.exec(e);return t===null?void 0:{hash:(t[1]??"").toLowerCase()}}var _r=24;function Bt(e,t){let n=Math.max(1,t.rowHeight||1),r=Math.max(0,t.height||0),o=Math.max(0,Math.trunc(t.overscan??6)),i=Math.max(1,Math.ceil(r/n)),a=Math.max(0,e.length-i-o*2),s=Math.floor(Math.max(0,t.scrollTop)/n)-o,m=Math.min(Math.max(s,0),a),u=Math.min(e.length,m+i+o*2);return{rows:e.slice(m,u),startIndex:m,endIndex:u}}function $r(e){let t=Math.max(1,e.rowHeight||1),n=Math.max(0,Math.trunc(e.rowCount)-1),r=Math.min(Math.max(0,Math.trunc(e.index)),n);return Hr({scrollTop:e.scrollTop,viewport:e.viewport,top:r*t,height:t})}function Kr(e){let t=[],n=[],r=[],o=0,i=[],a=()=>r.length===0?o++:(r.sort((g,y)=>g-y),r.shift()??o++),s=u=>{u!==null&&!r.includes(u)&&r.push(u)},m=()=>{let u=t.indexOf(null);return u>=0?u:(t.push(null),n.push(null),t.length-1)};for(let u of e){let g=[...t],y=[...n],c=g.indexOf(u.hash),l=c>=0;l||(c=m());let S=l?n[c]??null:null;S===null&&(S=a(),n[c]=S);for(let b=0;b<g.length;b+=1)b!==c&&g[b]===u.hash&&(s(n[b]??null),t[b]=null,n[b]=null);let E=u.parents[0];E===void 0?(s(n[c]??null),t[c]=null,n[c]=null):(t[c]=E,n[c]=S);let F=[];for(let b=1;b<u.parents.length;b+=1){let G=u.parents[b];if(G===void 0)continue;let v=t.indexOf(G);v<0&&(v=m(),t[v]=G),n[v]===null&&(n[v]=a()),F.push(v)}let D=[];for(let b=0;b<g.length;b+=1){let G=g[b];if(G===null)continue;let v=y[b]??S;G===u.hash?D.push({kind:"into",from:b,to:c,color:v}):D.push({kind:"pass",from:b,to:b,color:v})}E!==void 0&&D.push({kind:"out",from:c,to:c,color:n[c]??S});for(let b of F)D.push({kind:"out",from:c,to:b,color:n[b]??S});for(i.push({lane:c,color:S,merge:u.parents.length>=2,segments:D});t.length>0&&t[t.length-1]===null;)t.pop(),n.pop()}return i}function qr(e){let t=0;for(let n of e)t=Math.max(t,n.lane,n.segments.reduce((r,o)=>Math.max(r,o.from,o.to),0));return t+1}function qe(e){let t=e.lastIndexOf("/");return t<0?e:e.slice(t+1)}function Vr(e,t){return`${e.trim().toLowerCase()}\0${t}`}function jr(e){let t=Math.max(1,Math.trunc(e)),n=new Map;return{get(r){let o=n.get(r);if(o!==void 0)return n.delete(r),n.set(r,o),o},set(r,o){if(n.delete(r),n.set(r,o),n.size>t){let i=n.keys().next();i.done||n.delete(i.value)}},get size(){return n.size}}}function Ur(e,t,n,r=10,o=8){let i=Math.max(o,n.width-t.width-o),a=e.right+r;a>i&&(a=e.left-t.width-r,a<o&&(a=Math.min(i,Math.max(o,e.left))));let s=Math.max(o,n.height-t.height-o),m=e.bottom+r,u=e.top-t.height-r,g;return m<=s?g=Math.max(o,m):u>=o?g=u:g=Math.min(s,Math.max(o,e.top)),{left:a,top:g}}var Yr="dsh-git-explorer-styles",Xa=`
/* The token block is shared with the hover card because the card portals out of
   .gx-root and would otherwise lose the theme variables with it. */
.gx-root, .gx-preview, .gx-workspace-panel, .gx-scope-panel {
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
/* A header label is a word, not an elastic track. A CJK title's min-content
   width is a single character, so a header that runs short of room folds \u300C\u53D8\u66F4\u300D
   into two lines and shifts every row under it. Labels keep their width; the
   elastic part of a header is the spacer, and in the history header the filter
   bar, which has a floor of its own. */
.gx-pane-head > span { flex: none; white-space: nowrap; }
.gx-pane-head > span.gx-spacer { flex: 1 1 auto; }
/* The same rule for every other structural row in the panel: the header's
   counters, the footer's reading, the detail head and its meta line, the group
   count. A row that runs out of room must take the width from whatever can
   ellipsize, never fold a two-character label onto a second line. CJK text's
   min-content width is one character, so that fold is always available and
   always wrong here. The elastic members are excluded by name. */
.gx-head-meta > span,
.gx-loadbar > span:not(.gx-spacer),
.gx-detail-head > span:not(.gx-spacer),
.gx-detail-meta > span,
.gx-group-head .gx-count {
  flex: none;
  white-space: nowrap;
}
/* The load error is the one footer member that may be long: it ellipsizes
   instead of pushing the reading off the row. The child combinator keeps this
   specific enough to beat the blanket rule above. */
.gx-loadbar > span.gx-del { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
/* Buttons carry words, not tracks. */
.gx-btn, .gx-linkbtn, .gx-refbtn { white-space: nowrap; }
/* The scope and the search are one control: the bar draws the chrome and the
   two children only draw their own contents, so the pair reads as "this list,
   narrowed to this branch, containing these words" instead of two filters. */
.gx-filterbar {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 0 1 auto;
  min-width: 0;
  max-width: 420px;
  height: calc(var(--gx-fs) * 1.4286);
  padding: 0 4px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 5px;
  background: color-mix(in srgb, currentColor 7%, transparent);
}
.gx-filterbar:hover { background: color-mix(in srgb, currentColor 11%, transparent); }
.gx-filterbar:focus-within { border-color: var(--gx-accent); background: transparent; }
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
/* Inside the history's filter bar the chrome belongs to the bar, so the field
   stops drawing its own box and becomes the elastic part: it is what grows with
   a wide header and gives way first on a narrow one. */
.gx-filterbar .gx-filter {
  flex: 1 1 auto;
  min-width: 72px;
  width: 172px;
  height: 100%;
  padding: 0 4px;
  border-radius: 4px;
  background: transparent;
}
.gx-filterbar .gx-filter:hover,
.gx-filterbar .gx-filter:focus { border-color: transparent; background: transparent; }
/* The preview-scope trigger reads as a prefix on the filter bar, not as a second
   toolbar: it borrows the bar's chrome and only paints its own text weight. */
.gx-scope { position: relative; display: inline-flex; align-items: center; flex: 0 1 auto; min-width: 0; }
.gx-scope-trigger {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  min-width: 0;
  max-width: 190px;
  height: 100%;
  padding: 0 2px;
  border: 0;
  border-radius: 4px;
  background: 0 0;
  color: var(--gx-text-3);
  font: inherit;
  font-weight: 400;
  cursor: pointer;
}
.gx-scope-trigger:hover,
.gx-scope-trigger:focus-visible,
.gx-scope-trigger[aria-expanded="true"] { color: var(--gx-text); }
.gx-scope-trigger:focus-visible { outline: 2px solid var(--gx-accent); outline-offset: -2px; }
/* A scoped list is a narrowed one: the name carries the accent the rows do. */
.gx-scope-trigger[data-scoped="true"] { color: var(--gx-accent); }
.gx-scope-glyph, .gx-scope-chevron { flex: none; display: block; }
.gx-scope-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* A hairline between the two halves: without it "develop \u641C\u7D22" reads as one
   run of text once the scope is set. */
.gx-filterbar .gx-scope::after {
  content: "";
  flex: none;
  align-self: center;
  width: 1px;
  height: calc(var(--gx-fs) * 0.8571);
  margin: 0 2px;
  background: currentColor;
  opacity: .18;
}
.gx-scope-panel {
  position: fixed;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 320px;
  max-width: min(420px, 100vw - 32px);
  padding: 4px;
  box-sizing: border-box;
  overflow: hidden;
  border-radius: var(--dsw-radius-lg, 10px);
  /* A popup is opaque: a frosted fill only reads as glass while the surface
     behind it is opaque, and a skin may publish the layer-2 token with alpha. */
  background: var(--gx-panel-2);
  background: color-mix(in srgb, var(--gx-panel-2) 100%, transparent);
  border: 1px solid var(--gx-border);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 32px rgb(0 0 0 / 24%));
  color: var(--gx-text);
  font-family: var(--gx-font);
  font-size: calc(var(--gx-fs) * 0.7857);
}
.gx-scope-search {
  flex: none;
  height: calc(var(--gx-fs) * 1.7143);
  padding: 0 8px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 6px;
  background: color-mix(in srgb, currentColor 7%, transparent);
  color: var(--gx-text);
  font: inherit;
  font-weight: 400;
}
.gx-scope-search:focus { border-color: var(--gx-accent); background: transparent; outline: none; }
.gx-scope-search::placeholder { color: var(--gx-caption); }
.gx-scope-list { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.gx-scope-band { display: flex; flex-direction: column; gap: 1px; padding: 2px 0; }
.gx-scope-band-label {
  padding: 2px 8px;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7143);
  font-weight: 600;
  letter-spacing: .02em;
  text-transform: uppercase;
}
.gx-scope-row {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 4px 8px;
  border: 0;
  border-radius: 6px;
  background: 0 0;
  color: var(--gx-text-2);
  font: inherit;
  font-weight: 400;
  text-align: left;
  cursor: pointer;
}
.gx-scope-row[data-active="true"] { background: var(--gx-hover); color: var(--gx-text); }
.gx-scope-row[data-selected="true"] { color: var(--gx-accent); }
.gx-scope-row-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-scope-tag {
  flex: none;
  padding: 0 5px;
  border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  border-radius: 999px;
  color: var(--gx-caption);
  font-size: calc(var(--gx-fs) * 0.7143);
}
.gx-scope-check { flex: none; color: var(--gx-accent); }
.gx-scope-hint, .gx-scope-nomatch { padding: 8px; color: var(--gx-caption); font-weight: 400; }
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
  /* One hue per chip, set by the tone table below; the tag rows tint their fill
     from it too, so the text, the outline and the fill cannot disagree. */
  --gx-ref-tone: var(--gx-accent);
  border: 1px solid color-mix(in srgb, var(--gx-ref-tone) 35%, transparent);
  border-radius: 999px;
  color: var(--gx-ref-tone);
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
/* Fixed hues per family, so a row carrying main, feat/x and v1.2.3 reads by
   colour before any of the names is parsed. Both "other" rows fall back to the
   accent: a name no convention claims gets no hue of its own. */
.gx-ref[data-tone="trunk"] { --gx-ref-tone: var(--dsw-alias-brand-primary, currentColor); }
.gx-ref[data-tone="develop"] { --gx-ref-tone: var(--dsw-alias-state-business-primary, currentColor); }
.gx-ref[data-tone="feature"] { --gx-ref-tone: var(--dsw-alias-state-success-primary, currentColor); }
.gx-ref[data-tone="fix"] { --gx-ref-tone: var(--dsw-alias-state-error-primary, currentColor); }
.gx-ref[data-tone="release"] { --gx-ref-tone: var(--dsw-alias-state-warn-primary, currentColor); }
.gx-ref[data-tone="docs"] { --gx-ref-tone: var(--dsw-alias-label-tertiary, currentColor); }
.gx-ref[data-tone="chore"] { --gx-ref-tone: color-mix(in oklab, var(--dsw-alias-state-business-primary, currentColor) 55%, var(--dsw-alias-state-success-primary, currentColor)); }
.gx-ref[data-tone="other"] { --gx-ref-tone: var(--dsw-alias-brand-primary, currentColor); }
/* Tags stay filled capsules: a version is a claim about the name, and the fill
   is what separates it from the branches beside it once the hues multiply. */
.gx-ref[data-tone="tag-release"] { --gx-ref-tone: var(--dsw-alias-state-warn-primary, currentColor); background: color-mix(in srgb, var(--gx-ref-tone) 10%, transparent); }
.gx-ref[data-tone="tag-package"] { --gx-ref-tone: var(--dsw-alias-state-business-primary, currentColor); background: color-mix(in srgb, var(--gx-ref-tone) 10%, transparent); }
.gx-ref[data-tone="tag-prerelease"] { --gx-ref-tone: color-mix(in oklab, var(--dsw-alias-state-warn-primary, currentColor) 55%, var(--dsw-alias-state-error-primary, currentColor)); background: color-mix(in srgb, var(--gx-ref-tone) 10%, transparent); }
.gx-ref[data-tone="tag-other"] { --gx-ref-tone: var(--dsw-alias-label-tertiary, currentColor); background: color-mix(in srgb, var(--gx-ref-tone) 10%, transparent); }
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


/* Mode switch: two buttons in the header's meta row, the selected one carrying
   the same emphasis the history tabs use. */
.gx-mode { display: flex; gap: 2px; }
.gx-mode .gx-btn[aria-selected="true"] {
  color: var(--gx-text);
  background: var(--dsw-alias-bg-layer-3, color-mix(in srgb, currentColor 8%, transparent));
  border-color: var(--dsw-alias-border-l3, color-mix(in srgb, currentColor 18%, transparent));
}

/* The comparison surface owns its own skin, so this container only hands it a
   definite box: the surface's stylesheet sizes itself to a full-height parent. */
.gx-compare {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.gx-compare-note {
  margin: 24px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--gx-text-2);
  font-size: var(--gx-fs);
}
.gx-compare-reason { color: var(--dsw-alias-label-caption, var(--gx-text-3)); font-family: var(--gx-mono); font-size: var(--gx-fs-code); }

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
  /* Compare mode stacks on this same breakpoint, but its rule lives in the
     chunk's sheet: that sheet's scoped selectors outrank a bare class rule here
     regardless of order, so the stacking has to be declared where it can win. */
  /* The author column leaves the row and the header together: dropping it from
     one template only would shift every later label off its cells. */
  .gx-author, .gx-colhead-author { display: none; }
  .gx-row, .gx-colhead {
    grid-template-columns: var(--gx-col-graph, 16px) minmax(140px, 1fr) var(--gx-col-time, 84px) var(--gx-col-hash, 68px);
  }
}
`;function Jr(e){if(e===void 0)return()=>{};if(e.querySelector(`style[data-dsh-style="${Yr}"]`)!==null)return()=>{};let n=e.createElement("style");return n.dataset.dshStyle=Yr,n.textContent=Xa,e.head.appendChild(n),()=>{n.remove()}}var Xr="lionad.git",Za="@",yn=60;function Qa(e){let t=e.replace(/\s+/gu," ").trim();if(t.length<=yn)return t;let n=t.slice(0,yn),r=n.lastIndexOf(" ");return`${(r>yn*.75?n.slice(0,r):n).trimEnd()}\u2026`}function es(e){if(!Number.isFinite(e))return"";let t=new Date(e*1e3);if(Number.isNaN(t.getTime()))return"";let n=r=>String(r).padStart(2,"0");return`${String(t.getFullYear())}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function Zr(e){let n=[e.subject===""?`[git commit ${e.hash}]`:`[git commit ${e.hash}] ${e.subject}`],r=e.refs.filter(o=>o.trim()!=="").join(", ");return r!==""&&n.push(r),e.author!==""&&n.push(e.author),e.date!==""&&n.push(e.date),n.join(" \xB7 ")}function ts(e,t,n){return{hash:e.hash,subject:Qa(e.subject),refs:n.filter(r=>r.trim()!==""),author:e.author,date:es(e.time),short:t}}function Qr(e,t,n=[]){let r=ts(e,t,n);return{kind:"git.commit",id:e.hash,label:r.subject===""?t:`${t} ${r.subject}`,clipboardText:`[git commit ${t}]`,modelText:Zr(r),ref:JSON.stringify(r)}}function ns(e){let t;try{t=JSON.parse(e)}catch{return`[git commit ${e}]`}if(t===null||typeof t!="object")return`[git commit ${e}]`;let n=t;return typeof n.hash!="string"||n.hash===""?`[git commit ${e}]`:Zr({hash:n.hash,subject:typeof n.subject=="string"?n.subject:"",refs:Array.isArray(n.refs)?n.refs.filter(r=>typeof r=="string"):[],author:typeof n.author=="string"?n.author:"",date:typeof n.date=="string"?n.date:"",short:typeof n.short=="string"?n.short:""})}function rs(e){try{let t=JSON.parse(e);if(typeof t.short=="string"&&t.short!=="")return`[git commit ${t.short}]`}catch{}return`[git commit ${e}]`}function eo(e,t){let n={source:Xr,ref:t.ref,label:t.label,clipboardText:t.clipboardText,appearance:"session"};if(e.canInsertReference){let o=e.captureSpan();if(o!==void 0){if(e.insertReference(n,o))return"reference";let i=e.captureSpan();if(i!==void 0&&e.insertReference(n,i))return"reference"}}let r=e.captureSpan();return r===void 0?"failed":e.insertText(t.clipboardText,r)?"text":"failed"}function to(e){return e.sessionId===void 0?{enabled:!1,reasonKey:"reference.disabled.noSession"}:e.hasComposer?e.sourceAvailable?e.phase!==void 0&&e.phase!=="plain"?{enabled:!1,reasonKey:"reference.disabled.busy"}:{enabled:!0}:{enabled:!1,reasonKey:"reference.disabled.noSource"}:{enabled:!1,reasonKey:"reference.disabled.noComposer"}}function no(e){if(e===null||typeof e!="object")return{};let t=e,n=t.views,r=n?.open,o=t.openView,i=t.viewFocus,a=i?.request,s=i?.take,m=t.openViewOrSwitch,u=t.currentSessionId;return{openView:typeof r=="function"?(g,y,c)=>r.call(n,g,y,c)===!0:typeof o=="function"?(g,y,c)=>o.call(t,y,c):void 0,requestFocus:typeof a=="function"?(g,y)=>{a.call(i,g,y)}:void 0,takeFocus:typeof s=="function"?g=>{s.call(i,g)}:void 0,openViewOrSwitch:typeof m=="function"?(g,y)=>m.call(t,g,y):void 0,currentSessionId:typeof u=="function"?()=>u.call(t):void 0}}function os(e){if(e===null||typeof e!="object")return;let t=e;if(typeof t.id=="string"&&t.id!=="")return t.id;if(typeof t.sessionId=="string"&&t.sessionId!=="")return t.sessionId}function is(e){let t;try{t=JSON.parse(e)}catch{return}if(t===null||typeof t!="object")return;let n=t.hash;if(typeof n!="string")return;let r=n.trim().toLowerCase();return/^[0-9a-f]{4,64}$/u.test(r)?r:void 0}function as(e,t,n){let r=is(n);if(r===void 0||t===void 0||t==="")return!1;let o=e.currentSessionId?.();if(o!==void 0&&o!==t)return!1;let i=`commit:${r}`;return e.openView?.(t,Ae,i)===!0?!0:e.requestFocus!==void 0?(e.requestFocus(Ae,i),e.openViewOrSwitch?.(Ae)?.opened===!0?!0:(e.takeFocus?.(Ae),!1)):e.openViewOrSwitch?.(Ae,i)?.focused===!0}function ss(e=()=>({})){return{trigger:Za,name:Xr,showGroupTitle:!1,async candidates(){return[]},onPick(){},codec:{clipboardText:rs,async serialize(t){return ns(t)}},openReference(t,n){let r=n!==null&&typeof n=="object"?n.ref:void 0;if(typeof r!="string")return!1;try{let o=e(),i=os(t)??o.currentSessionId?.();return as(o,i,r)}catch{return!1}}}}function cs(e){return e===null||typeof e!="object"?!1:typeof e.registerSource=="function"}function ro(e,t){let n=ss(t),r,o=()=>{r?.(),r=void 0},i={get available(){return r!==void 0},dispose:o};if(typeof e.inject=="function")try{return e.inject(["inputTriggers"],a=>{a.effect(()=>(r=a.inputTriggers.registerSource(n),o),"dsh-git-explorer: commit reference source")}),i}catch{}try{let a=e.get?.("inputTriggers");if(cs(a))return r=a.registerSource(n),i}catch{}return i}var h=require("react");function oo(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let n=Math.abs(e);if(n===0)return 0;let r=n<=t?n/t/(1+n/t):1/(1+t/n),o=t*r;return(!Number.isFinite(o)||o>=t)&&(o=ls(t)),e<0?-o:o}function io(e){switch(e){case"pane":return 16;case"column":return 8;case"height":return 12}}function ls(e){let t=e*(1-Number.EPSILON);return t<e?t:e>Number.MIN_VALUE?e-Number.MIN_VALUE:0}var ds={value:0,elastic:0,overdraft:0};function so(e){let t=null;return{move(n){if(t!==null)return{...ds};let r=ao(n,e.bounds),o=n-r;return{value:r,overdraft:o,elastic:oo(o,e.limit??16)}},finish(n){return t!==null||(t=us(n,e.base)?{kind:"restore"}:{kind:"commit",value:ao(n,e.bounds)}),t},cancel(){return t!==null||(t={kind:"cancel"}),t}}}function us(e,t){return Math.round(e)===Math.round(t)}function ao(e,t){return Math.min(Math.max(e,t.min),t.max)}function co(e,t,n){if(t)return null;switch(e){case"Home":return{kind:"min"};case"End":return{kind:"max"};case"Backspace":case"Delete":return{kind:"reset"};case"ArrowLeft":return n==="x"?{kind:"nudge",delta:-16}:null;case"ArrowRight":return n==="x"?{kind:"nudge",delta:16}:null;case"ArrowUp":return n==="y"?{kind:"nudge",delta:-16}:null;case"ArrowDown":return n==="y"?{kind:"nudge",delta:16}:null;default:return null}}var vn="data-dsh-resize-handle",ms=`
[data-dsh-resize-handle]{--dsh-resize-elastic:0px;}
[data-dsh-resize-handle][data-dsh-resize-axis="x"]{transform:translate3d(var(--dsh-resize-elastic),0,0);}
[data-dsh-resize-handle][data-dsh-resize-axis="y"]{transform:translate3d(0,var(--dsh-resize-elastic),0);}
@media (prefers-reduced-motion: reduce){[data-dsh-resize-handle]{transform:none !important;}}
@media print{[data-dsh-resize-handle]{transform:none !important;}}
`,zt=Symbol.for("dsh-resize.style-references");function lo(e){let t=e.head.querySelector("style[data-dsh-resize-style]");t===null&&(t=e.createElement("style"),t.setAttribute("data-dsh-resize-style",""),t.textContent=ms,e.head.append(t));let n=t;n[zt]=(n[zt]??0)+1;let r=!1;return()=>{if(r)return;r=!0;let o=(n[zt]??1)-1;n[zt]=o,o===0&&n.remove()}}var Ot=new WeakMap,wn="--dsh-resize-elastic",ps="(prefers-reduced-motion: reduce)",fs=220;function gt(e){let t=e.pointerId;return typeof t=="number"?t:null}function uo(e,t){return Math.min(Math.max(e,t.min),t.max)}function kn(e,t){return t==="x"?e.clientX:e.clientY}function Wt(e,t,n=16){if(e!==null&&typeof e.requestAnimationFrame=="function"){let o=e.requestAnimationFrame(t);return{cancel:()=>{typeof e.cancelAnimationFrame=="function"&&e.cancelAnimationFrame(o)}}}let r=setTimeout(()=>t(po(e)),n);return{cancel:()=>clearTimeout(r)}}function po(e){return e!==null&&typeof e.performance?.now=="function"?e.performance.now():Date.now()}function hs(e,t){let n=Ot.get(e);n===void 0&&(n={total:0,x:0,y:0},Ot.set(e,n)),n.total+=1,n[t]+=1,e.body?.classList.add("dsh-resize-dragging",`dsh-resize-${t}`)}function mo(e,t){let n=Ot.get(e);if(n===void 0)return;n.total=Math.max(0,n.total-1),n[t]=Math.max(0,n[t]-1);let r=e.body;n.total===0&&r?.classList.remove("dsh-resize-dragging"),n[t]===0&&r?.classList.remove(`dsh-resize-${t}`),n.total===0&&Ot.delete(e)}function bt(e,t){let n=e.ownerDocument,r=n.defaultView,o=lo(n),i=null,a=null,s=null,m=null,u=null,g=0,y=!1;e.setAttribute(vn,""),e.setAttribute("data-dsh-resize-axis",t.axis),e.setAttribute("role","separator"),e.setAttribute("aria-orientation",t.axis==="x"?"vertical":"horizontal"),e.setAttribute("aria-label",t.label),b();function c(){if(r===null||typeof r.matchMedia!="function")return!1;try{return r.matchMedia(ps).matches}catch{return!1}}function l(x){let w=c()?0:x;if(g=w,t.onElastic!==void 0){t.onElastic(w);return}e.style.setProperty(wn,`${w}px`)}function S(){m?.cancel(),m=null,g=0,t.onElastic?.(0),e.style.setProperty(wn,"0px")}function E(){m?.cancel(),m=null,(g!==0||e.style.getPropertyValue(wn)!=="")&&l(0)}function F(){let x=g;if(x===0||c()){l(0);return}m?.cancel();let w=po(r),$,C=ne=>{if(m!==$)return;let me=Math.min(1,Math.max(0,(ne-w)/fs));if(me>=1){m=null,l(0);return}l(x*(1-me)**3),$=Wt(r,C),m=$};$=Wt(r,C),m=$}function D(){let x=t.bounds();return{min:t.valuemin??x.min,max:t.valuemax??x.max}}function b(){let x=D();e.setAttribute("aria-valuemin",String(x.min)),e.setAttribute("aria-valuemax",String(x.max)),v(void 0,x)}function G(){y||u!==null||(u=Wt(r,()=>{u=null,y||b()},0))}function v(x,w=D()){let $=x===void 0?i?.previewValue??t.value():x;e.setAttribute("aria-valuenow",String(uo($??t.measure(),w)))}function K(x,w){return x.base+x.direction*(w-x.startPosition)}function te(x,w){let $=K(x,w),C=x.session.move($);x.previewValue=C.value,v(C.value),t.preview(C.value),l(C.elastic*x.direction)}function V(){s?.cancel(),s=null,a=null}function W(){let x=i,w=a;a=null,!(x===null||w===null)&&te(x,w)}function ue(x){if(typeof e.releasePointerCapture=="function")try{e.releasePointerCapture(x.pointerId)}catch{}}function Q(x){let w=i;if(w===null||gt(x)!==w.pointerId)return;V();let $=kn(x,w.axis);te(w,$);let C=w.session.finish(K(w,$));i=null,mo(n,w.axis),ue(w),C.kind==="commit"?(t.commit(C.value),v(C.value)):(t.restore(w.rest),v()),G(),F()}function H(x){let w=i;w!==null&&(V(),i=null,w.session.cancel(),mo(n,w.axis),ue(w),t.restore(w.rest),v(),G(),x&&F())}function d(x){if(y||x.button!==0||i!==null||t.disabled?.()===!0)return;let w=gt(x);if(w===null||(x.preventDefault(),typeof e.setPointerCapture!="function"))return;try{e.setPointerCapture(w)}catch{return}E();let $=t.measure(),C=t.value(),ne=t.bounds(),me=$===0?C??ne.min:$;i={pointerId:w,startPosition:kn(x,t.axis),base:me,direction:t.direction??1,axis:t.axis,previewValue:null,rest:C,session:so({base:me,rest:C,bounds:ne,limit:t.limit??io("pane")})},hs(n,t.axis)}function M(x){let w=i;if(w===null||gt(x)!==w.pointerId||(a=kn(x,w.axis),s!==null))return;let $;$=Wt(r,()=>{s===$&&(s=null,W())}),s=$}function O(x){Q(x)}function Y(x){let w=i;w===null||gt(x)!==w.pointerId||H(!0)}function j(x){let w=i;w===null||gt(x)!==w.pointerId||H(!0)}function T(x){y||i===null||x.key!=="Escape"||(x.preventDefault(),x.stopPropagation(),H(!0))}function _(x){if(y||x.isComposing||x.keyCode===229||i!==null)return;let w=x.altKey||x.ctrlKey||x.metaKey||x.shiftKey,$=co(x.key,w,t.axis);if($===null)return;if(x.preventDefault(),x.stopPropagation(),$.kind==="reset"){t.onReset?.(),v(),G();return}let C=t.bounds(),ne=t.direction??1,me=$.kind==="min"?ne===1?C.min:C.max:$.kind==="max"?ne===1?C.max:C.min:uo(t.measure()+$.delta*ne,C);t.commit(me),v(me),G()}function ce(){y||(t.onReset?.(),v(),G())}return e.addEventListener("pointerenter",b),e.addEventListener("focus",b),e.addEventListener("pointerdown",d),e.addEventListener("pointermove",M),e.addEventListener("pointerup",O),e.addEventListener("pointercancel",Y),e.addEventListener("lostpointercapture",j),e.addEventListener("keydown",_),e.addEventListener("dblclick",ce),r?.addEventListener("keydown",T,!0),r?.addEventListener("resize",b),()=>{y||(y=!0,e.removeEventListener("pointerenter",b),e.removeEventListener("focus",b),e.removeEventListener("pointerdown",d),e.removeEventListener("pointermove",M),e.removeEventListener("pointerup",O),e.removeEventListener("pointercancel",Y),e.removeEventListener("lostpointercapture",j),e.removeEventListener("keydown",_),e.removeEventListener("dblclick",ce),r?.removeEventListener("keydown",T,!0),r?.removeEventListener("resize",b),u?.cancel(),u=null,V(),i!==null&&H(!1),E(),S(),e.removeAttribute(vn),e.removeAttribute("data-dsh-resize-axis"),o())}}var pe=require("react");function fo(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.files.filter(a=>a.path.toLowerCase().includes(n));i.length>0&&r.push({dir:o.dir,files:i})}return r}var oe=require("react/jsx-runtime");function rt(e){return e.kind==="group"?`group:${e.dir}`:`file:${e.file.path}`}function gs(e){let t=[];for(let n of e){t.push({kind:"group",dir:n.dir,count:n.files.length});for(let r of n.files)t.push({kind:"file",file:r})}return t}function bs(e){if(e===null)return;let t=e.ownerDocument;if(e.contains(t.activeElement))return;let n=e.querySelector('button.gx-file[data-directory="false"]');n!==null&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function xs(e,t){if(e===null||t<0)return;let n=e.querySelectorAll(".gx-file, .gx-group-head")[t];n!==void 0&&(n.tagName==="BUTTON"?n.focus({preventScroll:!0}):e.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function ys({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,oe.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,oe.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}function ho({groups:e,stats:t,t:n,onOpen:r,claimFocus:o,onFocusClaimed:i,memory:a,actions:s}){let m=(0,pe.useRef)(null),u=(0,pe.useRef)(null),[g,y]=(0,pe.useState)(()=>a?.query??""),c=(0,pe.useMemo)(()=>fo(e,g),[e,g]),l=(0,pe.useMemo)(()=>gs(c),[c]),S=(0,pe.useMemo)(()=>l.map(rt),[l]),E=e.reduce((d,M)=>d+M.files.length,0),F=(0,pe.useMemo)(()=>c.reduce((d,M)=>d+M.files.length,0),[c]),D=g.trim()!=="",[b,G]=(0,pe.useState)(()=>a?.cursor),v=(0,pe.useMemo)(()=>b===void 0?-1:S.indexOf(b),[b,S]),K=(0,pe.useCallback)(d=>{a!==void 0&&(d===void 0?delete a.cursor:a.cursor=d),G(d)},[a]),te=(0,pe.useRef)(0);(0,pe.useEffect)(()=>{v>=0&&(te.current=v)},[v]);let V=(0,pe.useRef)(l);V.current=l;let W=(0,pe.useRef)(!1);(0,pe.useEffect)(()=>{if(!o||W.current)return;if(W.current=!0,i(),v>=0){xs(u.current,v);return}bs(m.current);let d=V.current.find(M=>M.kind==="file");d!==void 0&&K(rt(d))},[o,v,i]);let ue=(0,pe.useRef)(a?.scrollTop);(0,pe.useEffect)(()=>{let d=u.current,M=ue.current;d===null||M===void 0||(ue.current=void 0,d.scrollTop=M)},[]),(0,pe.useEffect)(()=>{if(b===void 0||v>=0||l.length===0)return;let d=l[Math.min(te.current,l.length-1)];d!==void 0&&K(rt(d))},[v,b,l]);let Q=(0,pe.useCallback)(d=>{let M=S[d];M!==void 0&&(K(M),u.current?.focus({preventScroll:!0}))},[S]);(0,pe.useEffect)(()=>{if(v<0)return;u.current?.querySelector('[data-cursor="true"]')?.scrollIntoView?.({block:"nearest"})},[v,b]);let H=(0,pe.useCallback)(d=>{let M=Ht({key:d.key,composing:d.nativeEvent.isComposing,alt:d.altKey,ctrl:d.ctrlKey,meta:d.metaKey,shift:d.shiftKey});if(M===null)return;if(d.preventDefault(),M==="activate"){let _=v<0?void 0:l[v];_?.kind==="file"&&!_.file.isDirectory&&r(_.file.path,1);return}let O=u.current?.clientHeight??480,j=u.current?.querySelector(".gx-file, .gx-group-head")?.getBoundingClientRect().height??26,T=Ft(v<0?void 0:v,M,l.length,It(O,j));T!==void 0&&Q(T)},[v,Q,r,l]);return(0,oe.jsxs)("section",{ref:m,className:"gx-pane","data-testid":"git-changes",children:[(0,oe.jsxs)("header",{className:"gx-pane-head",children:[(0,oe.jsx)("span",{children:n("changes.title")}),(0,oe.jsx)("span",{className:"gx-count",children:D?`${String(F)} / ${String(E)}`:E}),(0,oe.jsx)("span",{className:"gx-spacer"}),(0,oe.jsx)("input",{className:"gx-filter",type:"search",value:g,spellCheck:!1,placeholder:n("changes.filter"),"aria-label":n("changes.filter"),"data-testid":"gx-changes-filter",onChange:d=>{let M=d.currentTarget.value;a!==void 0&&(M===""?delete a.query:a.query=M),y(M)}}),s===void 0?null:(0,oe.jsx)("span",{className:"gx-pane-actions",children:s})]}),(0,oe.jsx)("div",{className:"gx-scroll",ref:u,tabIndex:0,"data-testid":"git-changes-scroll","data-page-keys":"bare",onKeyDown:H,onScroll:d=>{a!==void 0&&(a.scrollTop=d.currentTarget.scrollTop)},children:E===0?(0,oe.jsx)("div",{className:"gx-empty gx-empty-inline",children:(0,oe.jsx)("strong",{children:n("changes.empty")})}):l.length===0?(0,oe.jsx)("div",{className:"gx-empty gx-empty-inline","data-testid":"git-changes-no-match",children:(0,oe.jsx)("strong",{children:n("changes.noMatch")})}):l.map(d=>d.kind==="group"?(0,oe.jsxs)("div",{className:"gx-group-head","data-cursor":rt(d)===b?"true":"false",children:[(0,oe.jsx)("span",{className:"gx-group-dir",children:d.dir===""?n("changes.root"):d.dir}),(0,oe.jsx)("span",{className:"gx-count",children:d.count})]},rt(d)):(0,oe.jsxs)("button",{type:"button",className:"gx-file","data-status":d.file.status,"data-directory":d.file.isDirectory?"true":"false","data-renamed":d.file.origPath===void 0?"false":"true","data-cursor":rt(d)===b?"true":"false","data-testid":"git-change-file",title:d.file.isDirectory?`${n(`status.${d.file.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${d.file.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{K(rt(d)),u.current?.focus({preventScroll:!0}),d.file.isDirectory||r(d.file.path,1)},children:[(0,oe.jsx)("span",{className:"gx-badge","data-status":d.file.status,children:at(d.file.status)}),(0,oe.jsxs)("span",{className:"gx-file-name",children:[qe(d.file.path),d.file.origPath===void 0?null:(0,oe.jsx)("span",{className:"gx-file-orig",children:qe(d.file.origPath)})]}),(0,oe.jsx)("span",{className:"gx-file-stats",children:(0,oe.jsx)(ys,{stat:t.get(d.file.path)})})]},rt(d)))})]})}var le=require("react"),go=require("react-dom");var A=require("react/jsx-runtime"),vs=200,ws=40,ks=24,Cs=7;function Rs({additions:e,deletions:t}){return e===null&&t===null?(0,A.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("span",{className:"gx-add",children:`+${String(e??0)}`}),(0,A.jsx)("span",{className:"gx-del",children:`-${String(t??0)}`})]})}function Ss(e,t,n){return e==="too-large"?n("preview.tooLarge"):e==="not-found"?n("preview.notFound"):t===""?n("preview.unavailable"):t}function Ts({preview:e,t,textRef:n}){if(e.kind==="loading")return(0,A.jsx)("span",{className:"gx-preview-note",children:t("preview.loading")});if(e.kind==="unavailable")return(0,A.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,A.jsx)("strong",{children:t("preview.unavailable")}),(0,A.jsx)("span",{className:"gx-preview-note",children:e.message})]});let{page:r}=e;return r.kind==="binary"||r.kind==="submodule"?(0,A.jsxs)("div",{className:"gx-preview-unavailable",children:[(0,A.jsx)("strong",{children:t("preview.unavailable")}),(0,A.jsx)("span",{className:"gx-preview-note",children:r.kind==="binary"?t("preview.binary"):`${t("preview.submodule")} \xB7 ${r.revision.slice(0,12)}`})]}):(0,A.jsxs)(A.Fragment,{children:[r.text===""?(0,A.jsx)("span",{className:"gx-preview-note",children:t("preview.empty")}):(0,A.jsx)("pre",{ref:n,className:"gx-preview-text",children:r.text}),r.source==="first-parent"?(0,A.jsx)("span",{className:"gx-preview-note",children:t("preview.deleted")}):null,r.eof?null:(0,A.jsx)("span",{className:"gx-preview-note",children:t("preview.truncated")})]})}function Ms({preview:e,hash:t,t:n}){let r=(0,le.useRef)(null),o=(0,le.useRef)(null),[i,a]=(0,le.useState)(null),[s,m]=(0,le.useState)(!1);return(0,le.useLayoutEffect)(()=>{let u=r.current;if(u===null)return;let g=u.getBoundingClientRect();a(Ur(e.anchor,{width:g.width,height:g.height},{width:window.innerWidth,height:window.innerHeight}));let y=o.current;m(y!==null&&y.scrollHeight>y.clientHeight+1)},[e]),typeof document>"u"?null:(0,go.createPortal)((0,A.jsxs)("div",{ref:r,className:"gx-preview","data-testid":"gx-preview-card","data-clipped":s?"true":"false",role:"tooltip",style:{position:"fixed",pointerEvents:"none",left:i?.left??0,top:i?.top??0,visibility:i===null?"hidden":"visible"},children:[(0,A.jsxs)("div",{className:"gx-preview-head",children:[(0,A.jsx)("span",{className:"gx-badge","data-status":e.file.status,title:n(`status.${e.file.status}`),children:at(e.file.status)}),(0,A.jsx)("span",{className:"gx-preview-name",title:e.file.path,children:qe(e.file.path)}),(0,A.jsx)("span",{className:"gx-preview-rev",children:`${t.slice(0,Cs)} \xB7 ${n("preview.revision")}`})]}),(0,A.jsx)("div",{className:"gx-preview-body",children:(0,A.jsx)(Ts,{preview:e,t:n,textRef:o})})]}),document.body)}function bo({sessionId:e,hash:t,remote:n,t:r,onSelect:o,onOpenFile:i,onCompareToHead:a,onReviewCommit:s,refs:m,inputActions:u,phase:g,sourceAvailable:y,onReference:c}){let[l,S]=(0,le.useState)({kind:"idle"}),[E,F]=(0,le.useState)(0),D=(0,le.useRef)(new Map),b=(0,le.useRef)(!1),[G,v]=(0,le.useState)({kind:"idle"}),K=(0,le.useRef)(jr(ks)),te=(0,le.useRef)(void 0),V=(0,le.useRef)(void 0),W=(0,le.useRef)(void 0),ue=(0,le.useRef)(null),Q=(0,le.useCallback)(()=>{te.current=void 0,V.current!==void 0&&(window.clearTimeout(V.current),V.current=void 0),W.current?.abort(),W.current=void 0,v(T=>T.kind==="idle"?T:{kind:"idle"})},[]),H=(0,le.useCallback)((T,_)=>{if(Q(),t===void 0)return;let ce=_.getBoundingClientRect(),x={left:ce.left,top:ce.top,right:ce.right,bottom:ce.bottom},w=Vr(t,T.path);te.current=w,V.current=window.setTimeout(()=>{if(V.current=void 0,te.current!==w)return;let $=K.current.get(w);if($!==void 0){v({kind:"ready",file:T,anchor:x,page:$});return}if(e===void 0||n===void 0||typeof n.show!="function"){v({kind:"unavailable",file:T,anchor:x,message:r("preview.noService")});return}let C=new AbortController;W.current=C,v({kind:"loading",file:T,anchor:x}),Promise.resolve().then(()=>n.show({sessionId:e,hash:t,path:T.path,offset:1,limit:ws},C.signal)).then(ne=>{if(C.signal.aborted||te.current!==w)return;let me=Pe(ne);if(!me.ok){v({kind:"unavailable",file:T,anchor:x,message:me.message});return}let ae=me.result;if(!ae.ok){v({kind:"unavailable",file:T,anchor:x,message:Ss(ae.error.code,ae.error.message,r)});return}K.current.set(w,ae.page),v({kind:"ready",file:T,anchor:x,page:ae.page})}).catch(ne=>{C.signal.aborted||te.current!==w||v({kind:"unavailable",file:T,anchor:x,message:De(ne)})}).finally(()=>{W.current===C&&(W.current=void 0)})},vs)},[Q,t,n,e,r]);(0,le.useEffect)(()=>{if(t===void 0){S({kind:"idle"});return}let T=D.current.get(t);if(T!==void 0){S({kind:"ready",detail:T});return}if(n===void 0||e===void 0){S({kind:"failed",message:r("state.noService.description")});return}let _=!0;return S({kind:"loading"}),Promise.resolve().then(()=>n.commit({sessionId:e,hash:t})).then(ce=>{if(!_)return;let x=Pe(ce);if(!x.ok){S({kind:"failed",message:x.message});return}let w=x.result;w.ok?(D.current.set(t,w.detail),S({kind:"ready",detail:w.detail})):S({kind:"failed",message:w.error.message===""?w.error.code:w.error.message})}).catch(ce=>{_&&S({kind:"failed",message:De(ce)})}),()=>{_=!1}},[t,n,e,E,r]),(0,le.useEffect)(()=>{if(G.kind==="idle")return;let T=_=>{_.key==="Escape"&&Q()};return document.addEventListener("keydown",T),()=>document.removeEventListener("keydown",T)},[G.kind,Q]),(0,le.useEffect)(()=>{let T=ue.current;if(T===null)return;let _=()=>Q();return T.addEventListener("scroll",_,{passive:!0}),()=>T.removeEventListener("scroll",_)},[Q]),(0,le.useEffect)(()=>{Q()},[t,E,e,n,Q]),(0,le.useEffect)(()=>()=>{te.current=void 0,V.current!==void 0&&window.clearTimeout(V.current),W.current?.abort()},[]);let d=Dt(l.kind==="ready"?l.detail:{hash:t??"",parents:[],author:"",time:Math.floor(Date.now()/1e3),subject:""}),M=to({sessionId:e,hasComposer:u!==void 0&&typeof u.captureInsertion=="function",phase:g,sourceAvailable:y===!0}),O=M.enabled&&l.kind==="ready"&&c!==void 0,Y=M.enabled?l.kind==="ready"?void 0:r("detail.empty"):r(M.reasonKey),j=()=>{if(!(!O||b.current||l.kind!=="ready"||c===void 0)){b.current=!0;try{c(Qr(l.detail,d.shortHash,m??[]))==="failed"&&window.console?.warn?.(`[dsh-git-explorer] ${r("reference.failed")}`)}finally{b.current=!1}}};return(0,A.jsxs)("section",{className:"gx-detail","data-testid":"git-detail",children:[(0,A.jsxs)("header",{className:"gx-detail-head",children:[(0,A.jsx)("span",{children:r("detail.title")}),t===void 0?null:(0,A.jsx)("span",{className:"gx-hash",children:d.shortHash}),(0,A.jsx)("span",{className:"gx-spacer",style:{flex:1}}),a===void 0||t===void 0?null:(0,A.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-compare-head",title:r("compare.hint"),onClick:()=>a(t),children:r("compare.action")}),s===void 0||t===void 0?null:(0,A.jsx)("button",{type:"button",className:"gx-refbtn","data-testid":"gx-review-commit",title:r("review.hint"),onClick:()=>s(t),children:r("review.action")}),(0,A.jsx)("button",{type:"button",className:"gx-refbtn",disabled:!O,"aria-disabled":!O,title:Y??r("reference.hint"),"data-testid":"gx-reference-commit",onClick:j,children:r("reference.action")})]}),(0,A.jsx)("div",{className:"gx-detail-body",ref:ue,children:l.kind==="idle"?(0,A.jsx)("div",{className:"gx-skeleton",children:r("detail.empty")}):l.kind==="loading"?(0,A.jsx)("div",{className:"gx-skeleton",children:r("history.detailLoading")}):l.kind==="failed"?(0,A.jsxs)("div",{className:"gx-empty gx-empty-inline",children:[(0,A.jsx)("strong",{children:r("detail.failed")}),(0,A.jsx)("span",{children:l.message}),(0,A.jsx)("button",{type:"button",className:"gx-btn",onClick:()=>F(T=>T+1),children:r("action.retry")})]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("div",{className:"gx-detail-subject",children:l.detail.subject}),(0,A.jsxs)("div",{className:"gx-detail-meta",children:[(0,A.jsx)("span",{className:"gx-author",children:l.detail.author}),(0,A.jsx)("span",{children:d.relative}),(0,A.jsx)("span",{title:new Date(l.detail.time*1e3).toLocaleString(),children:new Date(l.detail.time*1e3).toLocaleDateString()})]}),(0,A.jsxs)("div",{className:"gx-parents",children:[(0,A.jsx)("span",{className:"gx-parents-label",children:r("detail.parents")}),l.detail.parents.length===0?(0,A.jsx)("span",{className:"gx-parents-label",children:r("detail.noParents")}):l.detail.parents.map(T=>(0,A.jsx)("button",{type:"button",className:"gx-parent",title:T,onClick:()=>o(T),children:T.slice(0,7)},T))]}),l.detail.body===""?null:(0,A.jsx)("pre",{className:"gx-body-text",children:l.detail.body}),(0,A.jsxs)("div",{className:"gx-detail-files",children:[(0,A.jsx)("div",{className:"gx-detail-files-title",children:`${r("detail.files")} \xB7 ${String(l.detail.files.length)}`}),l.detail.files.length===0?(0,A.jsx)("div",{className:"gx-skeleton",children:r("detail.noFiles")}):bn(l.detail.files).map(T=>(0,A.jsxs)("div",{className:"gx-detail-group",children:[(0,A.jsx)("div",{className:"gx-detail-dir",children:T.dir===""?r("changes.root"):T.dir}),T.files.map(_=>(0,A.jsxs)("button",{type:"button",className:"gx-detail-file","data-testid":"gx-detail-file",title:_.path,onClick:()=>i?.(_.path),onMouseEnter:ce=>H(_,ce.currentTarget),onMouseLeave:Q,children:[(0,A.jsx)("span",{className:"gx-badge","data-status":_.status,children:at(_.status)}),(0,A.jsxs)("span",{className:"gx-file-name",children:[qe(_.path),_.origPath===void 0?null:(0,A.jsx)("span",{className:"gx-file-orig",children:qe(_.origPath)})]}),(0,A.jsx)("span",{className:"gx-file-stats",children:(0,A.jsx)(Rs,{additions:_.additions,deletions:_.deletions})})]},_.path))]},T.dir===""?".":T.dir))]})]})}),G.kind==="idle"?null:(0,A.jsx)(Ms,{preview:G,hash:t??"",t:r})]})}var de=require("react/jsx-runtime");function Es(e,t){let n=0,r=0,o=0;for(let i of e)for(let a of i.files){let s=t.get(a.path);s!==void 0&&(n+=s.additions??0,r+=s.deletions??0,o+=1)}return{additions:n,deletions:r,counted:o}}function xo({groups:e,stats:t,t:n,onOpen:r}){let o=e.reduce((a,s)=>a+s.files.length,0),i=Es(e,t);return(0,de.jsxs)("section",{className:"gx-detail","data-testid":"git-working-tree",children:[(0,de.jsxs)("header",{className:"gx-detail-head",children:[(0,de.jsx)("strong",{className:"gx-detail-subject",children:n("uncommitted.title")}),(0,de.jsx)("span",{className:"gx-count",children:`${String(o)} ${n("uncommitted.files")}`}),(0,de.jsx)("span",{className:"gx-spacer"}),i.counted===0?null:(0,de.jsxs)("span",{className:"gx-detail-stats",children:[(0,de.jsx)("span",{className:"gx-add",children:`+${String(i.additions)}`}),(0,de.jsx)("span",{className:"gx-del",children:`-${String(i.deletions)}`})]})]}),(0,de.jsx)("div",{className:"gx-detail-body","data-testid":"git-working-tree-body",children:e.map(a=>(0,de.jsxs)("div",{className:"gx-detail-group",children:[(0,de.jsxs)("div",{className:"gx-group-head",children:[(0,de.jsx)("span",{className:"gx-group-dir",children:a.dir===""?n("changes.root"):a.dir}),(0,de.jsx)("span",{className:"gx-count",children:a.files.length})]}),a.files.map(s=>(0,de.jsxs)("button",{type:"button",className:"gx-file","data-status":s.status,"data-directory":s.isDirectory?"true":"false","data-testid":"git-change-file",title:s.isDirectory?`${n(`status.${s.status}`)} \xB7 ${n("changes.directory")}`:`${n(`status.${s.status}`)} \xB7 ${n("changes.jump")}`,onClick:()=>{s.isDirectory||r(s.path,1)},children:[(0,de.jsx)("span",{className:"gx-badge","data-status":s.status,children:at(s.status)}),(0,de.jsxs)("span",{className:"gx-file-name",children:[qe(s.path),s.origPath===void 0?null:(0,de.jsx)("span",{className:"gx-file-orig",children:qe(s.origPath)})]}),(0,de.jsx)("span",{className:"gx-file-stats",children:(0,de.jsx)(As,{stat:t.get(s.path)})})]},s.path))]},a.dir))})]})}function As({stat:e}){return e===void 0?null:e.additions===null&&e.deletions===null?(0,de.jsx)("span",{className:"gx-stat-muted",children:"bin"}):(0,de.jsxs)(de.Fragment,{children:[(0,de.jsx)("span",{className:"gx-add",children:`+${String(e.additions??0)}`}),(0,de.jsx)("span",{className:"gx-del",children:`-${String(e.deletions??0)}`})]})}var J=require("react");function Ps(e){return e==="delete-tag"||e==="rename-branch"||e==="delete-branch"}var Ns=/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/iu;function ut(e){return Ns.test(e)}function vo(e){let t=e.trim();return t===""?"nameRequired":t!==e||e==="HEAD"||e.startsWith("-")?"nameShape":e.startsWith("refs/")?"nameRefs":/\s/u.test(e)||e.includes("..")||e.includes("@{")?"nameShape":null}function wo(e,t){return{kind:e,target:t,name:"",tagKind:"lightweight",message:"",phase:"editing",...e==="merge"?{noFastForward:!1}:{},...e==="reset"?{resetMode:"soft"}:{}}}function ko(e,t,n){return{kind:e,target:n,ref:t,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Co(e,t){return{kind:"checkout",target:t,ref:e,name:"",tagKind:"lightweight",message:"",phase:"editing"}}function Ro(e,t){return e.phase==="submitting"?e:{...e,...t,issue:void 0,error:void 0,notice:void 0}}function Ls(e,t,n,r){if(!ut(e.target.hash))return{ok:!1,issue:"hashIncomplete"};if(e.kind==="checkout")return e.ref!==void 0&&e.ref.kind==="tag"?{ok:!0,request:{sessionId:t,operation:"checkout-tag",name:e.ref.name}}:{ok:!0,request:{sessionId:t,operation:"checkout",hash:e.target.hash}};if(e.kind==="merge"||e.kind==="rebase")return Fs(e,t,n);if(e.kind==="cherry-pick")return yo(e,"cherry-pick",t);if(e.kind==="revert")return yo(e,"revert",t);if(e.kind==="reset")return Is(e,t,n,r);if(Ps(e.kind))return Hs(e,t,n,r);let o=vo(e.name);return o!==null?{ok:!1,issue:o}:e.kind==="add-tag"?e.tagKind==="annotated"&&e.message.trim()===""?{ok:!1,issue:"messageRequired"}:{ok:!0,request:{sessionId:t,operation:"add-tag",hash:e.target.hash,name:e.name,kind:e.tagKind,...e.tagKind==="annotated"?{message:e.message}:{}}}:{ok:!0,request:{sessionId:t,operation:"create-branch",hash:e.target.hash,name:e.name,checkout:e.checkout===!0}}}function Is(e,t,n,r){let o=n!==void 0&&ut(n)?{expectedHead:n}:{},i=e.resetMode??"soft",a=Cn(e,r);return a!==null?{ok:!1,issue:a}:i!=="hard"?{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,...o}}:{ok:!0,request:{sessionId:t,operation:"reset",hash:e.target.hash,mode:i,expectedBranch:r??"",...o}}}function Cn(e,t){return e.kind!=="reset"||(e.resetMode??"soft")!=="hard"?null:t==null||t===""||e.name===""?"branchConfirm":e.name!==t?"branchMismatch":null}function Hs(e,t,n,r){let o=e.ref;if(o===void 0)return{ok:!1,issue:"refMissing"};let i=Rn(e,r);if(i!==null)return{ok:!1,issue:i};let a=n!==void 0&&ut(n)?{expectedHead:n}:{};if(e.kind==="delete-tag")return{ok:!0,request:{sessionId:t,operation:"delete-tag",hash:e.target.hash,name:o.name,...a}};if(e.kind==="delete-branch")return{ok:!0,request:{sessionId:t,operation:"delete-branch",hash:e.target.hash,name:o.name,...a}};let s=vo(e.name);return s!==null?{ok:!1,issue:s}:{ok:!0,request:{sessionId:t,operation:"rename-branch",hash:e.target.hash,from:o.name,name:e.name,...a}}}function Rn(e,t){if(e.kind!=="delete-branch")return null;let n=e.ref;return n===void 0?"refMissing":t==null||t===""?null:n.name===t?"branchCurrent":null}function Fs(e,t,n){let r=n!==void 0&&ut(n)?{expectedHead:n}:{};return e.kind==="rebase"?{ok:!0,request:{sessionId:t,operation:"rebase",hash:e.target.hash,...r}}:{ok:!0,request:{sessionId:t,operation:"merge",hash:e.target.hash,noFastForward:e.noFastForward===!0,...r}}}function yo(e,t,n){let r=e.target.parents?.length??0;if(r<=1)return{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash}};let o=e.mainline;return o===void 0?{ok:!1,issue:"mainlineRequired"}:!Number.isInteger(o)||o<1||o>r?{ok:!1,issue:"mainlineRange"}:{ok:!0,request:{sessionId:n,operation:t,hash:e.target.hash,mainline:o}}}function So(e,t,n,r){if(e.phase!=="editing")return{state:e};let o=Ls(e,t,n,r);return o.ok?{state:{...e,phase:"submitting",issue:void 0,error:void 0},request:o.request}:{state:{...e,issue:o.issue,error:void 0}}}function _t(e,t){return{...e,phase:"editing",issue:void 0,error:t}}function To(e,t){return{...e,phase:"editing",issue:void 0,error:void 0,notice:t}}function Mo(e){if(!e.ok)return e.error.message===""?e.error.code:e.error.message}function Eo(e){if(!e.ok||e.outcome!=="partial")return;let t=e.conflictedPaths.join(", ");return t!==""?t:e.message===void 0?"":e.message}var Me="uncommitted",$t={copyHash:"commit.copy.hash",copySubject:"commit.copy.subject"},Se={checkout:"commit.action.checkout",addTag:"commit.action.addTag",createBranch:"commit.action.createBranch",cherryPick:"commit.action.cherryPick",revert:"commit.action.revert",merge:"commit.action.merge",rebase:"commit.action.rebase",reset:"commit.action.reset"},Te={checkoutTag:"ref.checkoutTag",deleteTag:"ref.deleteTag",copyTag:"ref.copyTag",checkoutBranch:"ref.checkoutBranch",renameBranch:"ref.renameBranch",deleteBranch:"ref.deleteBranch",copyBranch:"ref.copyBranch",copyRemote:"ref.copyRemote"};function Sn(e){if(!(e===void 0||e.hash===Me))return e.parents!==void 0&&e.parents.length>1?{hash:e.hash,subject:e.subject,parents:e.parents}:{hash:e.hash,subject:e.subject}}function Ao(e,t,n={}){if(e===void 0)return[];let r=[{id:$t.copyHash,label:t("commit.menu.copyHash"),group:"copy"},{id:$t.copySubject,label:t("commit.menu.copySubject"),group:"copy"}];if(n.canRun!==!0)return r;let o=[],i=!ut(e.hash),a=i?t("commit.menu.disabled.hash"):void 0,s=(m,u,g="create")=>({id:m,label:u,group:g,...i?{disabled:!0,reason:a}:{}});return o.push(s(Se.addTag,t("commit.menu.addTag"))),o.push(s(Se.createBranch,t("commit.menu.createBranch"))),n.canCheckout===!0&&o.push(s(Se.checkout,t("commit.menu.checkout"),"checkout")),n.canReplay===!0&&(o.push(s(Se.cherryPick,t("commit.menu.cherryPick"),"replay")),o.push(s(Se.revert,t("commit.menu.revert"),"replay"))),n.canIntegrate===!0&&(o.push(s(Se.merge,t("commit.menu.merge"),"integrate")),o.push(s(Se.rebase,t("commit.menu.rebase"),"integrate"))),n.canReset===!0&&o.push(s(Se.reset,t("commit.menu.reset"),"reset")),o.push(...r),o}function Po(e){if(e===Se.checkout)return"checkout";if(e===Se.addTag)return"add-tag";if(e===Se.createBranch)return"create-branch";if(e===Se.cherryPick)return"cherry-pick";if(e===Se.revert)return"revert";if(e===Se.merge)return"merge";if(e===Se.rebase)return"rebase";if(e===Se.reset)return"reset"}function No(e,t){if(t===$t.copyHash)return e.hash;if(t===$t.copySubject)return e.subject}function Lo(e){if(!(e===void 0||e.name===""))return{kind:e.kind,name:e.name,current:e.kind==="branch"&&e.head}}function Io(e,t,n={}){if(e===void 0)return[];let r=()=>n.canRun===!0?{}:{disabled:!0,reason:n.canRun===!1?t("ref.menu.disabled.noHost"):t("ref.menu.disabled.nextSlice")};switch(e.kind){case"tag":return[{id:Te.checkoutTag,label:t("ref.menu.checkoutTag"),group:"ref",...r()},{id:Te.deleteTag,label:t("ref.menu.deleteTag"),group:"ref",...r()},{id:Te.copyTag,label:t("ref.menu.copyTag"),group:"copy"}];case"branch":return[{id:Te.checkoutBranch,label:t("ref.menu.checkoutBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.currentBranch")}:r()},{id:Te.renameBranch,label:t("ref.menu.renameBranch"),group:"ref",...r()},{id:Te.deleteBranch,label:t("ref.menu.deleteBranch"),group:"ref",...e.current===!0?{disabled:!0,reason:t("ref.menu.disabled.deleteCurrent")}:r()},{id:Te.copyBranch,label:t("ref.menu.copyBranch"),group:"copy"}];case"remote":return[{id:Te.copyRemote,label:t("ref.menu.copyRemote"),group:"copy"}]}}function Ds(e){if(e===Te.deleteTag)return"delete-tag";if(e===Te.renameBranch)return"rename-branch";if(e===Te.deleteBranch)return"delete-branch"}function Gs(e,t){let n=Ds(e);if(n!==void 0&&t.kind!=="remote"&&n==="delete-tag"==(t.kind==="tag"))return{kind:n,ref:{kind:t.kind,name:t.name}}}function Ho(e,t){return e===Te.checkoutTag?t.kind==="tag"?{kind:"checkout-tag",ref:{kind:"tag",name:t.name}}:void 0:e===Te.checkoutBranch?t.kind==="branch"&&t.current!==!0?{kind:"checkout-branch",ref:{kind:"branch",name:t.name}}:void 0:Gs(e,t)}function Fo(e,t){switch(e.kind){case"tag":return t===Te.copyTag?e.name:void 0;case"branch":return t===Te.copyBranch?e.name:void 0;case"remote":return t===Te.copyRemote?e.name:void 0}}function Kt(e,t=40){if(e.length<=t)return e;let n=t-3,r=Math.ceil(n*.6),o=n-r;return`${e.slice(0,r)}...${e.slice(e.length-o)}`}var Bs={main:"trunk",master:"trunk",trunk:"trunk",prod:"trunk",production:"trunk",stable:"trunk",develop:"develop",development:"develop",dev:"develop",devel:"develop",next:"develop",staging:"develop",stage:"develop",preview:"develop",integration:"develop",nightly:"develop",feat:"feature",feature:"feature",features:"feature",fix:"fix",fixes:"fix",bugfix:"fix",bugfixes:"fix",hotfix:"fix",hotfixes:"fix",bug:"fix",bugs:"fix",release:"release",releases:"release",rel:"release",rc:"release",publish:"release",dist:"release",deploy:"release",docs:"docs",doc:"docs",documentation:"docs",readme:"docs",notes:"docs",chore:"chore",chores:"chore",build:"chore",ci:"chore",test:"chore",tests:"chore",testing:"chore",refactor:"chore",perf:"chore",style:"chore",lint:"chore",deps:"chore",dependabot:"chore",renovate:"chore"},Do=String.raw`(?:@[^/@\s]+/)?[^/@\s]+@`,Go=String.raw`(?:\+[0-9A-Za-z][0-9A-Za-z.-]*)?`,zs=new RegExp(String.raw`^(?:${Do})?v?\d+\.\d+\.\d+-[0-9A-Za-z][0-9A-Za-z.-]*${Go}$`,"u"),Ws=new RegExp(String.raw`^v?\d+\.\d+(?:\.\d+)?${Go}$`,"u"),Os=new RegExp(String.raw`^${Do}\d+\.\d+(?:\.\d+)?$`,"u");function _s(e){let t=e.indexOf("/");return t===-1?e:e.slice(t+1)}function $s(e){let t=e.indexOf("/"),n=(t===-1?e:e.slice(0,t)).toLowerCase();return Bs[n]??"other"}function Ks(e){return zs.test(e)?"tag-prerelease":Ws.test(e)?"tag-release":Os.test(e)?"tag-package":"tag-other"}function Bo(e,t){return e==="tag"?Ks(t):$s(e==="remote"?_s(t):t)}var se=require("react"),Wo=require("react-dom");var ie=require("react/jsx-runtime"),qs=320;var qt=5,xt=8,zo=200,Vs=26;function Tn(e,t){return e.name.localeCompare(t.name)}function js(e,t){let n=e.map(a=>({ref:a.name,kind:a.kind,name:a.name,head:a.head})),r=n.filter(a=>a.kind==="branch").sort(Tn),o=n.filter(a=>a.kind==="remote").sort(Tn),i=n.filter(a=>a.kind==="tag").sort(Tn);return[{label:"",rows:[{ref:void 0,kind:"all",name:t("history.scope.all"),head:!1}]},...r.length===0?[]:[{label:t("history.scope.local"),rows:r}],...o.length===0?[]:[{label:t("history.scope.remote"),rows:o}],...i.length===0?[]:[{label:t("history.scope.tags"),rows:i}]]}function Us(e,t){let n=t.trim().toLowerCase();if(n==="")return[...e];let r=[];for(let o of e){let i=o.rows.filter(a=>a.ref===void 0||a.name.toLowerCase().includes(n));i.length>0&&r.push({label:o.label,rows:i})}return r}function Ys(e){return e.flatMap(t=>[...t.rows])}function Js(e,t){let n=[],r=0;return t.forEach((o,i)=>{let[a,s]=o;a>r&&n.push((0,ie.jsx)("span",{children:e.slice(r,a)},`plain-${String(i)}`)),n.push((0,ie.jsx)("span",{className:"gx-branch-match",children:e.slice(a,s)},`hit-${String(i)}`)),r=s}),r<e.length&&n.push((0,ie.jsx)("span",{children:e.slice(r)},"tail")),n}function Xs(e,t){if(t==="")return[];let n=e.toLowerCase(),r=[],o=0;for(;;){let i=n.indexOf(t,o);if(i<0)break;r.push([i,i+t.length]),o=i+t.length}return r}function Zs(){return(0,ie.jsxs)("svg",{className:"gx-scope-glyph",width:"11",height:"11",viewBox:"0 0 12 12","aria-hidden":"true",focusable:"false",children:[(0,ie.jsx)("circle",{cx:"3",cy:"2.5",r:"1.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),(0,ie.jsx)("circle",{cx:"3",cy:"9.5",r:"1.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),(0,ie.jsx)("circle",{cx:"9",cy:"4.5",r:"1.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),(0,ie.jsx)("path",{d:"M3 4.1v3.8",stroke:"currentColor",strokeWidth:"1.1",fill:"none"}),(0,ie.jsx)("path",{d:"M9 6.1c0 2-2.2 1.6-4.6 2.4",stroke:"currentColor",strokeWidth:"1.1",fill:"none"})]})}function Qs(){return(0,ie.jsx)("svg",{className:"gx-scope-chevron",width:"8",height:"8",viewBox:"0 0 8 8","aria-hidden":"true",focusable:"false",children:(0,ie.jsx)("path",{d:"M1.5 3l2.5 2.5L6.5 3",fill:"none",stroke:"currentColor",strokeWidth:"1.2"})})}function ec(e,t){let[n,r]=(0,se.useState)(void 0);return(0,se.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=()=>{let i=t.current;if(i===null)return;let a=i.getBoundingClientRect(),s=Math.min(qs,Math.max(160,window.innerWidth-xt*2)),m=Math.min(Math.max(a.left,xt),window.innerWidth-s-xt),u=window.innerHeight-a.bottom-xt-qt,g=a.top-xt-qt;if(u<zo&&g>u){r({left:m,bottom:window.innerHeight-a.top+qt,width:s,maxHeight:g});return}r({left:m,top:a.bottom+qt,width:s,maxHeight:Math.max(zo,u)})};return o(),window.addEventListener("scroll",o,!0),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o,!0),window.removeEventListener("resize",o)}},[e,t]),n}function Oo({current:e,refs:t,t:n,onPick:r}){let[o,i]=(0,se.useState)(!1),[a,s]=(0,se.useState)(""),[m,u]=(0,se.useState)(0),g=(0,se.useRef)(null),y=(0,se.useRef)(null),c=(0,se.useRef)(null),l=(0,se.useRef)(null),S=(0,se.useRef)(null),E=(0,se.useId)(),F=(0,se.useId)(),D=(0,se.useMemo)(()=>Us(js(t,n),a),[t,a,n]),b=(0,se.useMemo)(()=>Ys(D),[D]),G=ec(o,y),v=(0,se.useCallback)(()=>{i(!1),s("")},[]),K=(0,se.useCallback)(H=>{v(),r(H.ref),y.current?.focus({preventScroll:!0})},[v,r]);(0,se.useEffect)(()=>{u(0)},[b]),(0,se.useEffect)(()=>{o||s("")},[o]),(0,se.useLayoutEffect)(()=>{o&&l.current?.focus({preventScroll:!0})},[o]),(0,se.useEffect)(()=>{S.current?.scrollIntoView?.({block:"nearest"})},[m,b]),(0,se.useEffect)(()=>{if(!o)return;let H=M=>{let O=M.target;O instanceof Node&&g.current?.contains(O)!==!0&&c.current?.contains(O)!==!0&&i(!1)},d=M=>{M.key!=="Escape"||M.isComposing||(M.preventDefault(),i(!1),y.current?.focus({preventScroll:!0}))};return document.addEventListener("pointerdown",H,!0),document.addEventListener("keydown",d),()=>{document.removeEventListener("pointerdown",H,!0),document.removeEventListener("keydown",d)}},[o]);let te=H=>{if(!(H.metaKey||H.ctrlKey||H.altKey)&&!H.nativeEvent.isComposing){if(H.key==="ArrowDown"||H.key==="ArrowUp"){if(H.preventDefault(),b.length===0)return;let d=H.key==="ArrowDown"?1:-1;u(M=>(M+d+b.length)%b.length);return}if(H.key==="Enter"){let d=b[m];if(d===void 0)return;H.preventDefault(),K(d)}}},V=e===void 0?n("history.scope.all"):Kt(e,Vs),W=e===void 0?n("history.scope.triggerAll"):`${n("history.scope.title")}: ${e}`,ue=a.trim().toLowerCase(),Q=(0,ie.jsxs)("div",{ref:c,id:F,className:"gx-scope-panel","data-testid":"gx-scope-panel",role:"dialog","aria-label":n("history.scope.title"),style:G,children:[(0,ie.jsx)("input",{ref:l,type:"text",className:"gx-scope-search","data-testid":"gx-scope-search",value:a,placeholder:n("history.scope.search"),"aria-label":n("history.scope.search"),autoComplete:"off",spellCheck:!1,onChange:H=>s(H.currentTarget.value),onKeyDown:te}),(0,ie.jsxs)("div",{className:"gx-scope-list",id:E,role:"listbox","aria-label":n("history.scope.title"),children:[t.length===0?(0,ie.jsx)("div",{className:"gx-scope-hint",children:n("history.scope.empty")}):null,b.length===0?(0,ie.jsx)("div",{className:"gx-scope-nomatch","data-testid":"gx-scope-no-match",children:n("history.scope.noMatch")}):null,D.map(H=>(0,ie.jsxs)("div",{className:"gx-scope-band",role:"group","aria-label":H.label===""?void 0:H.label,children:[H.label===""?null:(0,ie.jsx)("div",{className:"gx-scope-band-label",children:H.label}),H.rows.map(d=>{let M=b.indexOf(d),O=M===m,Y=d.ref===e;return(0,ie.jsxs)("button",{ref:O?S:void 0,type:"button",role:"option","aria-selected":Y,"data-active":O?"true":void 0,"data-selected":Y?"true":void 0,className:"gx-scope-row","data-testid":`gx-scope-row-${d.ref??"all"}`,title:d.ref??n("history.scope.hint"),onMouseEnter:()=>u(M),onClick:()=>K(d),children:[(0,ie.jsx)("span",{className:"gx-scope-row-name",children:Js(d.name,d.ref===void 0?[]:Xs(d.name,ue))}),d.head?(0,ie.jsx)("span",{className:"gx-scope-tag",children:n("history.scope.current")}):null,Y?(0,ie.jsx)("span",{className:"gx-scope-check","aria-hidden":"true",children:"\u2713"}):null]},d.ref??"all")})]},H.label===""?"all":H.label))]})]});return(0,ie.jsxs)("div",{className:"gx-scope",ref:g,"data-testid":"gx-scope",children:[(0,ie.jsxs)("button",{ref:y,type:"button",className:"gx-scope-trigger","data-testid":"gx-scope-trigger","data-scoped":e===void 0?"false":"true","aria-haspopup":"dialog","aria-expanded":o,"aria-controls":o?F:void 0,"aria-label":W,title:W,onClick:()=>{o?v():i(!0)},children:[(0,ie.jsx)(Zs,{}),(0,ie.jsx)("span",{className:"gx-scope-name","data-testid":"gx-scope-name",children:V}),(0,ie.jsx)(Qs,{})]}),o?tc(Q):null]})}function tc(e){return typeof document>"u"?e:(0,Wo.createPortal)(e,document.body)}var yt=require("react/jsx-runtime");function _o(e){return`var(--gx-lane-${String(Math.abs(e)%8)})`}function $o({row:e,laneCount:t,height:n}){let r=Math.min(116,Math.max(36,t*12)),o=r/Math.max(1,t),i=m=>m*o+o/2,a=n/2,s=e.segments.map((m,u)=>{let g=i(m.from),y=i(m.to),c=m.kind==="pass"?`M ${String(g)} 0 L ${String(y)} ${String(n)}`:m.kind==="into"?`M ${String(g)} 0 C ${String(g)} ${String(n*.55)}, ${String(y)} ${String(n*.45)}, ${String(y)} ${String(a)}`:`M ${String(g)} ${String(a)} C ${String(g)} ${String(n*.55)}, ${String(y)} ${String(n*.45)}, ${String(y)} ${String(n)}`;return(0,yt.jsx)("path",{d:c,fill:"none",stroke:_o(m.color),strokeWidth:1.4,strokeLinecap:"round"},`${m.kind}-${String(m.from)}-${String(m.to)}-${String(u)}`)});return(0,yt.jsxs)("svg",{className:"gx-graph",width:r,height:n,viewBox:`0 0 ${String(r)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:[s,(0,yt.jsx)("circle",{cx:i(e.lane),cy:a,r:e.merge?4:3.2,fill:_o(e.color),stroke:"var(--gx-panel)",strokeWidth:1})]})}var Mn="git-explorer.leftColumnWidth";function nc(e){return Math.min(560,Math.max(240,e))}function Ko(e){if(e==null)return null;let t;try{t=e.getItem(Mn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<240||n>560?null:n}function qo(e,t){let n=Math.round(nc(t));if(e!=null)try{e.setItem(Mn,String(n))}catch{}return n}function Vo(e){if(e!=null)try{e.removeItem(Mn)}catch{}}var Vt=[{id:"time",min:56,max:160,fallback:84},{id:"author",min:56,max:200,fallback:96},{id:"hash",min:48,max:120,fallback:68}],An="git-explorer.historyColumns";var Ve={time:84,author:96,hash:68};function jo(e){return Vt.find(n=>n.id===e)??{id:e,min:48,max:400,fallback:96}}function rc(e,t){let n=jo(e);return Math.min(n.max,Math.max(n.min,t))}function En(e,t){let n=e[t];if(typeof n!="number"||!Number.isFinite(n))return null;let r=jo(t);return n<r.min||n>r.max?null:n}function oc(e){let t;try{t=JSON.parse(e)}catch{return null}return typeof t!="object"||t===null||Array.isArray(t)?null:t}function Pn(e){if(e==null)return Ve;let t;try{t=e.getItem(An)}catch{return Ve}if(t===null)return Ve;let n=oc(t);return n===null?Ve:{time:En(n,"time")??Ve.time,author:En(n,"author")??Ve.author,hash:En(n,"hash")??Ve.hash}}function ic(e,t){if(e==null)return;let n={};for(let r of Vt){let o=t[r.id];o!==Ve[r.id]&&(n[r.id]=o)}try{Object.keys(n).length===0?e.removeItem(An):e.setItem(An,JSON.stringify(n))}catch{}}function Nn(e,t,n){let r=Math.round(rc(t,n)),o={...Pn(e),[t]:r};return ic(e,o),o}var N=require("react/jsx-runtime");var ac=12;function sc(e,t,n,r){if(e===void 0)return;if(e===Me)return n?0:void 0;let o=t.findIndex(i=>i.hash===e);return o<0?void 0:o+r}function Ln(e){return Math.min(116,Math.max(36,e*12))}function cc(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}function Uo(e){return e.nativeEvent.isComposing?!1:e.key==="ContextMenu"?!e.altKey&&!e.ctrlKey&&!e.metaKey:e.key==="F10"&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function lc(e,t){if(!(e.target instanceof Element))return;let n=e.target.closest("[data-ref-kind]");if(n===null)return;let r=n.dataset.refKind,o=n.dataset.refName;return t.find(i=>i.kind===r&&i.name===o)}function dc({commit:e,rowIndex:t,row:n,laneCount:r,rowHeight:o,top:i,selected:a,head:s,cursor:m,onSelect:u,onOpenMenu:g,onOpenRefMenu:y}){return(0,N.jsxs)("button",{type:"button",className:"gx-row",style:{top:i},"data-selected":a?"true":"false","data-head":s?"true":"false","data-cursor":m?"true":"false","data-row-index":String(t),"data-testid":"git-history-row",title:`${e.hash.slice(0,7)} ${e.subject}`,onClick:()=>u(e.hash),onContextMenu:c=>{let l=lc(c,e.refs),S=l===void 0?void 0:Lo(l);if(S!==void 0&&y!==void 0){c.preventDefault(),c.stopPropagation(),y(S,c.clientX,c.clientY,c.currentTarget);return}g!==void 0&&(c.preventDefault(),c.stopPropagation(),g(c.clientX,c.clientY,c.currentTarget))},onKeyDown:c=>{if(g===void 0||!Uo(c))return;c.preventDefault(),c.stopPropagation();let l=c.currentTarget.getBoundingClientRect();g(l.left,l.bottom,c.currentTarget)},children:[n===void 0?(0,N.jsx)("span",{className:"gx-graph",style:{width:Ln(r)}}):(0,N.jsx)($o,{row:n,laneCount:r,height:o}),(0,N.jsxs)("span",{className:"gx-subject",children:[(0,N.jsx)("span",{className:"gx-refs","data-testid":"git-history-refs",children:e.refs.map(c=>(0,N.jsxs)("span",{className:"gx-ref","data-kind":c.kind,"data-ref-kind":c.kind,"data-ref-name":c.name,"data-tone":Bo(c.kind,c.name),children:[(0,N.jsx)("span",{className:"gx-ref-name",children:Kt(c.name)}),(0,N.jsx)("span",{className:"gx-ref-tip",role:"tooltip",children:c.name})]},`${c.kind}:${c.name}`))}),(0,N.jsx)("span",{className:"gx-subject-text",children:e.subject})]}),(0,N.jsx)("span",{className:"gx-time",title:new Date(e.time*1e3).toLocaleString(),children:xn(e.time)}),(0,N.jsx)("span",{className:"gx-author",children:e.author}),(0,N.jsx)("span",{className:"gx-hash",children:e.hash.slice(0,7)})]})}function uc({summary:e,laneCount:t,rowHeight:n,top:r,selected:o,cursor:i,t:a,onSelect:s}){let m=Ln(t),g=m/Math.max(1,t)/2,y=0,c=0,l=0;for(let S of e.groups)for(let E of S.files){let F=e.stats.get(E.path);F!==void 0&&(y+=F.additions??0,c+=F.deletions??0,l+=1)}return(0,N.jsxs)("button",{type:"button",className:"gx-row gx-uncommitted",style:{top:r},"data-selected":o?"true":"false","data-cursor":i?"true":"false","data-testid":"git-uncommitted-row",title:a("uncommitted.hint"),onClick:s,children:[(0,N.jsx)("svg",{className:"gx-graph",width:m,height:n,viewBox:`0 0 ${String(m)} ${String(n)}`,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("circle",{"data-testid":"git-uncommitted-node",cx:g,cy:n/2,r:3.6,fill:"none",stroke:"var(--gx-accent)",strokeWidth:1.6,"aria-hidden":"true"})}),(0,N.jsx)("span",{className:"gx-subject gx-uncommitted-label",children:(0,N.jsx)("span",{className:"gx-subject-text",children:`${a("uncommitted.label")} (${String(e.fileCount)})`})}),(0,N.jsx)("span",{className:"gx-time",children:l===0?null:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("span",{className:"gx-add",children:`+${String(y)}`})," ",(0,N.jsx)("span",{className:"gx-del",children:`-${String(c)}`})]})}),(0,N.jsx)("span",{className:"gx-author"}),(0,N.jsx)("span",{className:"gx-hash"})]})}var mc=[{id:"graph",key:"history.col.graph"},{id:"subject",key:"history.col.subject"},{id:"time",key:"history.col.time"},{id:"author",key:"history.col.author"},{id:"hash",key:"history.col.hash"}];function pc({spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:a}){let s=(0,J.useRef)(null),m=(0,J.useRef)({spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:a});m.current={spec:e,width:t,label:n,hint:r,onPreview:o,onCommit:i,onReset:a};let u=(0,J.useRef)(void 0),g=(0,J.useRef)(null);if(g.current===null){let y=()=>m.current;g.current={axis:"x",direction:1,bounds:()=>({min:y().spec.min,max:y().spec.max}),measure:()=>(u.current=y().width,y().width),value:()=>y().width,preview:c=>{let l=y();l.onPreview(l.spec.id,c)},commit:c=>{let l=y();l.onCommit(l.spec.id,c),u.current=void 0},restore:c=>{let l=y();l.onPreview(l.spec.id,c??l.width),u.current=void 0},onReset:()=>{let c=y();c.onReset(c.spec.id),u.current=void 0},limit:8,get label(){return y().label},get valuemin(){return y().spec.min},get valuemax(){return y().spec.max}}}return(0,J.useEffect)(()=>{let y=s.current,c=g.current;if(!(y===null||c===null))return bt(y,c)},[]),(0,N.jsx)("span",{ref:s,className:"gx-col-handle",title:r,tabIndex:0,"data-testid":`gx-col-handle-${e.id}`})}function fc({widths:e,gutter:t,t:n,onPreview:r,onCommit:o,onReset:i}){let a=s=>Vt.find(m=>m.id===s);return(0,N.jsx)("div",{className:"gx-colhead","data-testid":"git-history-colhead",style:{paddingRight:t===0?void 0:t},children:mc.map(s=>{let m=s.id==="graph"||s.id==="subject"?void 0:a(s.id);return(0,N.jsxs)("span",{className:`gx-colhead-cell gx-colhead-${s.id}`,children:[(0,N.jsx)("span",{className:"gx-colhead-label",children:n(s.key)}),m===void 0?null:(0,N.jsx)(pc,{spec:m,width:e[m.id],label:`${n("history.col.resize")}: ${n(s.key)}`,hint:n("history.col.resizeHint"),onPreview:r,onCommit:o,onReset:i})]},s.id)})})}function Yo(e){let{commits:t,graph:n,selectedHash:r,headHash:o,total:i,hasMore:a,loadingMore:s,loadError:m,searching:u,search:g,scope:y,t:c,onSelect:l,onLoadMore:S,onSearch:E,onCommitScope:F,onSelectUncommitted:D,onCommitMenu:b,onRefMenu:G,memory:v}=e,K=(0,J.useRef)(null),[te,V]=(0,J.useState)(0),[W,ue]=(0,J.useState)(0),Q=(0,J.useRef)(!1),[H]=(0,J.useState)(()=>e.columnStorage===void 0?cc():e.columnStorage),[d,M]=(0,J.useState)(()=>Pn(H)),[O,Y]=(0,J.useState)(0),j=hr(_r),[T,_]=(0,J.useState)(void 0),ce=e.workingTree,x=ce!==void 0&&ce.fileCount>0,w=x?1:0,$=t.length+w,C=r===void 0?-1:r===Me?x?0:-1:t.findIndex(p=>p.hash===r)+(x?1:0),ne=T===void 0?void 0:T<w?Me:t[T-w]?.hash,me=(0,J.useRef)(void 0),ae=(0,J.useCallback)(p=>{if(v!==void 0){let L=p===void 0?void 0:p<w?Me:t[p-w]?.hash;L===void 0?delete v.cursor:v.cursor=L}_(p)},[v,t,w]),Ee=(0,J.useRef)(v?.cursor),ve=(0,J.useRef)(v?.scrollTop);(0,J.useEffect)(()=>{if(Ee.current===void 0)return;if(T!==void 0){Ee.current=void 0;return}let p=sc(Ee.current,t,x,w);p!==void 0&&(Ee.current=void 0,ae(p))},[t,T,x,w]),(0,J.useEffect)(()=>{let p=K.current,L=ve.current;p===null||L===void 0||(ve.current=void 0,p.scrollTop=L,V(p.scrollTop))},[]),(0,J.useEffect)(()=>{let p=K.current;if(p===null)return;let L=()=>{ue(p.clientHeight),Y(Math.max(0,p.offsetWidth-p.clientWidth))};if(L(),typeof ResizeObserver>"u")return;let Z=new ResizeObserver(L);return Z.observe(p),()=>Z.disconnect()},[t.length]),(0,J.useEffect)(()=>{s||(Q.current=!1)},[s]);let xe=(0,J.useCallback)(()=>{!a||s||Q.current||(Q.current=!0,S())},[a,s,S]),X=p=>{let L=p.currentTarget;V(L.scrollTop),v!==void 0&&(v.scrollTop=L.scrollTop),L.scrollTop+L.clientHeight>=L.scrollHeight-160&&xe()};(0,J.useEffect)(()=>{let p=ne;if(p===void 0)return;let L=p===Me?x?0:-1:t.findIndex(Z=>Z.hash===p)+w;L!==T&&L>=0?ae(L):L<0&&ae(void 0)},[t,T,ne,x,w]),(0,J.useEffect)(()=>{let p=me.current!==r;me.current=r,!(!p||T===void 0||r===void 0)&&C>=0&&C!==T&&ae(C)},[r,t,T,C]),(0,J.useEffect)(()=>{if(T===void 0)return;let p=K.current;if(p===null)return;let L=$r({scrollTop:p.scrollTop,viewport:p.clientHeight===0?480:p.clientHeight,rowHeight:j,index:T,rowCount:$});L!==p.scrollTop&&(p.scrollTop=L,V(L),v!==void 0&&(v.scrollTop=L))},[T,$,j,v]),(0,J.useEffect)(()=>{if(T===void 0)return;let p=T-w;p<0||!Fr(p,t.length,ac)||xe()},[T,t.length,xe,w]);let we=(0,J.useCallback)(p=>{if(b!==void 0&&Uo(p)){let Fe=T??(C>=0?C:void 0);if(Fe===void 0||Fe<w)return;let Je=t[Fe-w];if(Je===void 0)return;let Oe=Sn(Je);if(Oe===void 0)return;p.preventDefault(),ae(Fe);let St=K.current?.querySelector(`[data-testid="git-history-row"][data-row-index="${String(Fe)}"]`),mt=St?.getBoundingClientRect();b(Oe,{x:mt?.left??0,y:mt?.bottom??0},St??p.currentTarget);return}let L=Ht({key:p.key,composing:p.nativeEvent.isComposing,alt:p.altKey,ctrl:p.ctrlKey,meta:p.metaKey,shift:p.shiftKey});if(L===null)return;p.preventDefault();let Z=T??(C>=0?C:void 0),fe=Ft(Z,L,$,It(W===0?480:W,j));if(fe===void 0)return;if(ae(fe),fe===0&&x){D?.();return}let He=t[fe-w];He!==void 0&&l(He.hash)},[t,T,x,W,b,l,D,$,j,w,C]),Ie=Bt(Array.from({length:$},(p,L)=>L),{scrollTop:te,height:W===0?480:W,rowHeight:j}),Ue=Math.max(1,qr(n)),nt=(0,J.useCallback)((p,L)=>{M(Z=>({...Z,[p]:L}))},[]),ke=(0,J.useCallback)((p,L)=>{M(Nn(H,p,L))},[H]),Ye=(0,J.useCallback)(p=>{M(Nn(H,p,Ve[p]))},[H]),Ce=(0,J.useMemo)(()=>({"--gx-col-graph":`${String(Ln(Ue))}px`,"--gx-col-time":`${String(d.time)}px`,"--gx-col-author":`${String(d.author)}px`,"--gx-col-hash":`${String(d.hash)}px`,"--gx-row-h":`${String(j)}px`}),[Ue,j,d]),Ge=g.trim()!==""||y?.ref!==void 0,ct=Ge?c("history.noMatch"):e.emptyTitle??c("history.empty"),We=Ge?void 0:e.emptyDescription;return(0,N.jsxs)("section",{className:"gx-pane","data-testid":"git-history",style:Ce,children:[(0,N.jsxs)("header",{className:"gx-pane-head",children:[(0,N.jsx)("span",{children:c("history.title")}),(0,N.jsx)("span",{className:"gx-count",children:`${String(t.length)} / ${String(i)}`}),(0,N.jsx)("span",{className:"gx-spacer"}),(0,N.jsxs)("div",{className:"gx-filterbar",children:[y===void 0?null:(0,N.jsx)(Oo,{current:y.ref,refs:y.refs,t:c,onPick:y.onPick}),(0,N.jsx)("input",{className:"gx-filter",type:"search",value:g,spellCheck:!1,placeholder:c("history.search"),"aria-label":c("history.search"),title:c("history.searchHint"),"data-testid":"gx-history-search",onChange:p=>E(p.currentTarget.value),onKeyDown:p=>{p.key!=="Enter"||p.nativeEvent.isComposing||F!==void 0&&(p.preventDefault(),F())}})]})]}),t.length===0&&!(x&&!Ge)?(0,N.jsxs)("div",{className:"gx-empty",children:[(0,N.jsx)("strong",{children:ct}),We===void 0?null:(0,N.jsx)("span",{children:We}),e.onRetry===void 0?null:(0,N.jsx)("button",{type:"button",className:"gx-btn",onClick:e.onRetry,children:e.retryLabel??c("action.retry")})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(fc,{widths:d,gutter:O,t:c,onPreview:nt,onCommit:ke,onReset:Ye}),(0,N.jsx)("div",{className:"gx-scroll",ref:K,tabIndex:0,"data-testid":"git-history-scroll","data-page-keys":"bare",onScroll:X,onKeyDown:we,children:(0,N.jsx)("div",{className:"gx-vlist",style:{height:$*j},children:Ie.rows.map(p=>{let L=p*j;if(p===0&&x&&ce!==void 0)return(0,N.jsx)(uc,{summary:ce,laneCount:Ue,rowHeight:j,top:L,selected:r===Me,cursor:T===0,t:c,onSelect:()=>{ae(0),D?.()}},"uncommitted");let Z=p-w,fe=t[Z];return fe===void 0?null:(0,N.jsx)(dc,{commit:fe,rowIndex:p,row:n[Z],laneCount:Ue,rowHeight:j,top:L,selected:fe.hash===r,head:fe.hash===o,cursor:p===T,onSelect:He=>{ae(p),l(He)},onOpenMenu:b===void 0?void 0:(He,Fe,Je)=>{let Oe=Sn(fe);Oe!==void 0&&(ae(p),b(Oe,{x:He,y:Fe},Je))},onOpenRefMenu:G===void 0?void 0:(He,Fe,Je,Oe)=>G(He,{x:Fe,y:Je},Oe)},fe.hash)})})})]}),(0,N.jsxs)("footer",{className:"gx-loadbar",children:[(0,N.jsx)("span",{children:`${c("history.loaded")} ${String(t.length)}`}),m===void 0?null:(0,N.jsx)("span",{className:"gx-del",children:m}),u?(0,N.jsx)("span",{className:"gx-search-status",children:c("history.searching")}):null,(0,N.jsx)("span",{className:"gx-spacer"}),a?(0,N.jsx)("button",{type:"button",className:"gx-linkbtn",disabled:s,onClick:xe,children:c(s?"history.loading":"history.loadMore")}):(0,N.jsx)("span",{children:t.length===0?"":c("history.noMore")})]})]})}var je=require("react");var R=require("react/jsx-runtime"),hc={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},gc={position:"fixed",zIndex:61,width:"min(320px, calc(100vw - 16px))",padding:12,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 12px 32px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},tt={display:"flex",flexDirection:"column",gap:4,marginTop:10},vt={width:"100%",boxSizing:"border-box",padding:"5px 8px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit"},wt="var(--dsw-alias-label-error, crimson)",bc={display:"flex",gap:8,marginTop:12,justifyContent:"flex-end"},In={padding:"4px 12px",border:"1px solid var(--gx-border)",borderRadius:5,background:"transparent",color:"inherit",font:"inherit",cursor:"pointer"};function Jo(e){return e.slice(0,7)}function jt(e,t){return t(`commit.action.error.${e}`)}function xc(e,t){return t(e==="add-tag"?"commit.action.addTag.title":e==="create-branch"?"commit.action.createBranch.title":e==="cherry-pick"?"commit.action.cherryPick.title":e==="revert"?"commit.action.revert.title":e==="merge"?"commit.action.merge.title":e==="rebase"?"commit.action.rebase.title":e==="reset"?"commit.action.reset.title":e==="delete-tag"?"ref.action.deleteTag.title":e==="rename-branch"?"ref.action.renameBranch.title":e==="delete-branch"?"ref.action.deleteBranch.title":"commit.action.checkout.title")}function yc(e,t,n){return e.kind==="checkout"?n(t?"commit.action.checkout.submitting":"commit.action.checkout.submit"):e.kind==="cherry-pick"?n(t?"commit.action.cherryPick.submitting":"commit.action.cherryPick.submit"):e.kind==="revert"?n(t?"commit.action.revert.submitting":"commit.action.revert.submit"):e.kind==="merge"?n(t?"commit.action.merge.submitting":"commit.action.merge.submit"):e.kind==="rebase"?n(t?"commit.action.rebase.submitting":"commit.action.rebase.submit"):e.kind==="reset"?n(t?"commit.action.reset.submitting":"commit.action.reset.submit"):e.kind==="delete-tag"?n(t?"ref.action.deleteTag.submitting":"ref.action.deleteTag.submit"):e.kind==="rename-branch"?n(t?"ref.action.renameBranch.submitting":"ref.action.renameBranch.submit"):e.kind==="delete-branch"?n(t?"ref.action.deleteBranch.submitting":"ref.action.deleteBranch.submit"):e.kind==="create-branch"&&e.checkout===!0?n("commit.action.createBranch.submitCheckedOut"):n(t?"commit.action.submitting":"commit.action.submit")}function Hn({value:e,checked:t,label:n,hint:r,disabled:o,onPick:i}){return(0,R.jsxs)("label",{style:{display:"flex",alignItems:"flex-start",gap:6,marginTop:6},children:[(0,R.jsx)("input",{type:"radio",name:"gx-commit-action-reset-mode",value:e,checked:t,disabled:o,onChange:()=>i(e),autoFocus:e==="soft","data-testid":`gx-commit-action-reset-${e}`}),(0,R.jsxs)("span",{children:[(0,R.jsx)("span",{style:{display:"block"},children:n}),(0,R.jsx)("span",{style:{display:"block",opacity:.7},children:r})]})]})}function Xo({value:e,checked:t,label:n,onPick:r}){return(0,R.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[(0,R.jsx)("input",{type:"radio",name:"gx-commit-action-tag-kind",value:e,checked:t,onChange:()=>r(e),"data-testid":`gx-commit-action-tag-kind-${e}`}),n]})}function Zo({state:e,anchor:t,t:n,onEdit:r,onSubmit:o,onClose:i,returnFocus:a,branch:s}){let m=(0,je.useRef)(null),u=(0,je.useRef)(a);u.current=a;let[g,y]=(0,je.useState)({left:t.x,top:t.y}),c=e.phase==="submitting",l=(0,je.useRef)(i);l.current=i,(0,je.useEffect)(()=>{let d=m.current;if(d===null)return;let M=8,O=Math.min(Math.max(t.x,M),Math.max(M,window.innerWidth-d.offsetWidth-M)),Y=Math.min(Math.max(t.y,M),Math.max(M,window.innerHeight-d.offsetHeight-M));y({left:O,top:Y})},[t.x,t.y]),(0,je.useEffect)(()=>{let d=O=>{c||O.target instanceof Node&&m.current?.contains(O.target)!==!0&&l.current()},M=O=>{O.key!=="Escape"||O.isComposing||c||(O.preventDefault(),O.stopPropagation(),l.current())};return document.addEventListener("pointerdown",d),document.addEventListener("keydown",M,!0),()=>{document.removeEventListener("pointerdown",d),document.removeEventListener("keydown",M,!0)}},[c]),(0,je.useEffect)(()=>()=>{u.current()?.focus({preventScroll:!0})},[]);let S=xc(e.kind,n),E=e.error??(e.issue===void 0?void 0:jt(e.issue,n)),F=e.kind==="create-branch"&&e.checkout===!0,D=e.kind==="cherry-pick"||e.kind==="revert"?e.target.parents?.length??0:0,b=D>1&&e.mainline===void 0,G=e.resetMode??"soft",v=Cn(e,s),K=e.kind==="reset"&&s==null,te=Rn(e,s),V=e.ref,W=e.kind==="delete-tag"||e.kind==="delete-branch",ue=d=>{d.preventDefault(),c||o()},Q=(0,R.jsx)("div",{ref:m,className:"gx-commit-action",role:"dialog","aria-label":S,"data-testid":"gx-commit-action",style:{...hc,...gc,...g},children:(0,R.jsxs)("form",{onSubmit:ue,noValidate:!0,children:[(0,R.jsx)("strong",{style:{display:"block"},children:S}),(0,R.jsx)("span",{style:{display:"block",marginTop:2,opacity:.7,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},title:`${V===void 0?"":`${V.name} @ `}${e.target.hash} ${e.target.subject}`,children:V===void 0?`${Jo(e.target.hash)} ${e.target.subject}`:`${V.name} @ ${Jo(e.target.hash)}`}),e.kind==="checkout"?(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.checkout.hint")}):e.kind==="cherry-pick"||e.kind==="revert"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:e.kind==="cherry-pick"?n("commit.action.cherryPick.hint"):n("commit.action.revert.hint")}),D>1?(0,R.jsxs)("label",{style:tt,children:[(0,R.jsx)("span",{children:n("commit.action.mainline")}),(0,R.jsxs)("select",{"data-testid":"gx-commit-action-mainline",style:vt,value:e.mainline===void 0?"":String(e.mainline),disabled:c,autoFocus:!0,onChange:d=>{let M=d.currentTarget.value;M!==""&&r({mainline:Number(M)})},children:[(0,R.jsx)("option",{value:"",disabled:!0,children:n("commit.action.mainlinePlaceholder")}),Array.from({length:D},(d,M)=>M+1).map(d=>(0,R.jsx)("option",{value:d,children:d},d))]}),b?(0,R.jsx)("span",{"data-testid":"gx-commit-action-mainline-hint",style:{opacity:.7},children:jt("mainlineRequired",n)}):null]}):null]}):e.kind==="merge"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.merge.hint")}),(0,R.jsxs)("label",{style:{...tt,flexDirection:"row",alignItems:"center",gap:6},children:[(0,R.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-no-ff",checked:e.noFastForward===!0,disabled:c,onChange:d=>r({noFastForward:d.currentTarget.checked}),autoFocus:!0}),(0,R.jsx)("span",{children:n("commit.action.merge.noFastForward")})]})]}):e.kind==="rebase"?(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.rebase.hint")}):e.kind==="reset"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.hint")}),K?(0,R.jsx)("p",{"data-testid":"gx-commit-action-reset-detached",style:{margin:"6px 0 0",opacity:.85},children:n("commit.action.reset.detached")}):null,(0,R.jsxs)("fieldset",{style:{...tt,border:0,padding:0},children:[(0,R.jsx)("legend",{style:{padding:0},children:n("commit.action.reset.mode")}),(0,R.jsx)(Hn,{value:"soft",checked:G==="soft",label:n("commit.action.reset.soft"),hint:n("commit.action.reset.softHint"),disabled:c,onPick:d=>r({resetMode:d})}),(0,R.jsx)(Hn,{value:"mixed",checked:G==="mixed",label:n("commit.action.reset.mixed"),hint:n("commit.action.reset.mixedHint"),disabled:c,onPick:d=>r({resetMode:d})}),(0,R.jsx)(Hn,{value:"hard",checked:G==="hard",label:n("commit.action.reset.hard"),hint:n("commit.action.reset.hardHint"),disabled:c,onPick:d=>r({resetMode:d})})]}),G==="hard"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("commit.action.reset.branchHint")}),(0,R.jsxs)("label",{style:tt,children:[(0,R.jsx)("span",{children:n("commit.action.reset.branchLabel")}),(0,R.jsx)("input",{"data-testid":"gx-commit-action-name",style:vt,value:e.name,placeholder:s??"",spellCheck:!1,autoComplete:"off",disabled:c,onChange:d=>r({name:d.currentTarget.value}),autoFocus:!0})]})]}):null,v===null||e.name===""?null:(0,R.jsx)("div",{"data-testid":"gx-commit-action-reset-warning",style:{marginTop:8,color:"var(--dsw-alias-label-warning, #a15c00)"},children:jt(v,n)})]}):e.kind==="rename-branch"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{style:{margin:"8px 0 0",opacity:.7},children:n("ref.action.renameBranch.hint")}),(0,R.jsxs)("label",{style:tt,children:[(0,R.jsx)("span",{children:n("ref.action.renameBranch.label")}),(0,R.jsx)("input",{"data-testid":"gx-commit-action-name",style:vt,value:e.name,placeholder:n("ref.action.renameBranch.placeholder"),spellCheck:!1,autoComplete:"off",disabled:c,onChange:d=>r({name:d.currentTarget.value}),onFocus:d=>d.currentTarget.select(),autoFocus:!0})]})]}):e.kind==="delete-tag"?(0,R.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:wt},children:n("ref.action.deleteTag.hint")}):e.kind==="delete-branch"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{"data-testid":"gx-commit-action-danger",style:{margin:"8px 0 0",color:wt},children:n("ref.action.deleteBranch.hint")}),te===null?null:(0,R.jsx)("div",{"data-testid":"gx-commit-action-ref-warning",style:{marginTop:8,color:wt},children:jt(te,n)})]}):(0,R.jsxs)("label",{style:tt,children:[(0,R.jsx)("span",{children:n("commit.action.name")}),(0,R.jsx)("input",{"data-testid":"gx-commit-action-name",style:vt,value:e.name,placeholder:e.kind==="add-tag"?n("commit.action.namePlaceholder.tag"):n("commit.action.namePlaceholder.branch"),spellCheck:!1,autoComplete:"off",disabled:c,onChange:d=>r({name:d.currentTarget.value}),onFocus:d=>d.currentTarget.select(),autoFocus:!0})]}),e.kind==="create-branch"?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)("label",{style:{...tt,flexDirection:"row",alignItems:"center",gap:6},children:[(0,R.jsx)("input",{type:"checkbox","data-testid":"gx-commit-action-checkout",checked:e.checkout===!0,disabled:c,onChange:d=>r({checkout:d.currentTarget.checked})}),(0,R.jsx)("span",{children:n("commit.action.createBranch.checkout")})]}),(0,R.jsx)("p",{style:{margin:"6px 0 0",opacity:.7},children:n(F?"commit.action.createBranch.checkoutHint":"commit.action.createBranch.hint")})]}):null,e.kind==="add-tag"?(0,R.jsxs)("fieldset",{style:{...tt,border:0,padding:0},children:[(0,R.jsx)("legend",{style:{padding:0},children:n("commit.action.tagKind")}),(0,R.jsxs)("div",{style:{display:"flex",gap:16},children:[(0,R.jsx)(Xo,{value:"lightweight",checked:e.tagKind==="lightweight",label:n("commit.action.lightweight"),onPick:d=>r({tagKind:d})}),(0,R.jsx)(Xo,{value:"annotated",checked:e.tagKind==="annotated",label:n("commit.action.annotated"),onPick:d=>r({tagKind:d})})]})]}):null,e.kind==="add-tag"&&e.tagKind==="annotated"?(0,R.jsxs)("label",{style:tt,children:[(0,R.jsx)("span",{children:n("commit.action.message")}),(0,R.jsx)("textarea",{"data-testid":"gx-commit-action-message",style:{...vt,minHeight:56,resize:"vertical"},value:e.message,disabled:c,onChange:d=>r({message:d.currentTarget.value})})]}):null,E===void 0?null:(0,R.jsx)("div",{role:"alert","data-testid":"gx-commit-action-error",style:{marginTop:10,color:"var(--dsw-alias-label-error, crimson)"},children:E}),e.notice===void 0?null:(0,R.jsx)("div",{role:"status","data-testid":"gx-commit-action-notice",style:{marginTop:10,opacity:.85},children:e.notice}),(0,R.jsxs)("div",{style:bc,children:[(0,R.jsx)("button",{type:"button",style:In,"data-testid":"gx-commit-action-cancel",disabled:c,onClick:i,children:n("commit.action.cancel")}),(0,R.jsx)("button",{type:"submit",style:W?{...In,borderColor:wt,color:wt}:In,"data-testid":"gx-commit-action-submit",disabled:c||v!==null||K||b||te!==null,autoFocus:e.kind==="checkout"||e.kind==="rebase",children:yc(e,c,n)})]})]})}),H=et().createPortal;return H===void 0||typeof document>"u"?Q:H(Q,document.body)}var Ne=require("react");var st=require("react/jsx-runtime");function vc(e){return{id:e.id,label:e.label,...e.disabled===!0?{disabled:!0}:{}}}function Dn({entries:e,anchor:t,onSelect:n,onClose:r,returnFocus:o}){let i=et(),a=(0,Ne.useRef)(o);a.current=o,(0,Ne.useEffect)(()=>()=>{a.current()?.focus({preventScroll:!0})},[]);let s=(0,Ne.useCallback)(m=>{n(m),r()},[n,r]);if(i.Menu!==void 0){let m=i.Menu;return(0,st.jsx)(m,{open:!0,contextual:!0,portal:!0,autoFocus:!0,anchor:null,items:e.map(vc),onSelect:s,onClose:r,anchorPoint:{x:t.x,y:t.y},getAnchorRect:()=>new DOMRect(t.x,t.y,0,0),returnFocus:()=>a.current(),listClassName:"gx-commit-menu-list"})}return(0,st.jsx)(Sc,{entries:e,anchor:t,onSelect:s,onClose:r})}var wc={"--gx-font":'-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',"--gx-fs":"var(--dsh-content-font-size, 14px)","--gx-text":"var(--dsw-alias-label-primary, inherit)","--gx-border":"var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 18%, transparent))","--gx-panel-2":"var(--dsw-alias-bg-layer-2, Canvas)","--gx-hover":"var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, currentColor 8%, transparent))"},kc={position:"fixed",zIndex:60,minWidth:208,maxWidth:"min(320px, calc(100vw - 16px))",padding:4,border:"1px solid var(--gx-border)",borderRadius:8,background:"rgb(from var(--gx-panel-2) r g b / 1)",color:"var(--gx-text)",boxShadow:"0 10px 28px color-mix(in srgb, var(--gx-text) 22%, transparent)",fontFamily:"var(--gx-font)",fontSize:"calc(var(--gx-fs) * 0.8571)",lineHeight:1.45},Fn={display:"flex",alignItems:"center",width:"100%",minHeight:26,padding:"0 10px",border:0,borderRadius:5,background:"transparent",color:"inherit",font:"inherit",textAlign:"left",cursor:"pointer"},Cc={...Fn,opacity:.45,cursor:"default"},Rc={marginLeft:"auto",paddingLeft:12,color:"inherit",opacity:.9,fontSize:"0.92em",whiteSpace:"nowrap"};function Sc({entries:e,anchor:t,onSelect:n,onClose:r}){let o=(0,Ne.useRef)(null),[i,a]=(0,Ne.useState)(null),[s,m]=(0,Ne.useState)({left:t.x,top:t.y});(0,Ne.useEffect)(()=>{let c=o.current;if(c===null)return;let l=8,S=c.offsetWidth,E=c.offsetHeight,F=Math.min(Math.max(t.x,l),Math.max(l,window.innerWidth-S-l)),D=Math.min(Math.max(t.y,l),Math.max(l,window.innerHeight-E-l));m({left:F,top:D})},[t.x,t.y]),(0,Ne.useEffect)(()=>{let c=S=>{S.target instanceof Node&&o.current?.contains(S.target)!==!0&&r()},l=S=>{S.key!=="Escape"||S.isComposing||(S.preventDefault(),S.stopPropagation(),r())};return document.addEventListener("pointerdown",c),document.addEventListener("keydown",l,!0),()=>{document.removeEventListener("pointerdown",c),document.removeEventListener("keydown",l,!0)}},[r]),(0,Ne.useEffect)(()=>{o.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus({preventScroll:!0})},[]);let u=c=>{let l=Array.from(o.current?.querySelectorAll('[role="menuitem"]:not([disabled])')??[]);if(l.length===0)return;let S=l.findIndex(F=>F===document.activeElement),E;c.key==="ArrowDown"?E=S<0?0:(S+1)%l.length:c.key==="ArrowUp"?E=S<0?l.length-1:(S-1+l.length)%l.length:c.key==="Home"?E=0:c.key==="End"&&(E=l.length-1),E!==void 0&&(c.preventDefault(),c.stopPropagation(),l[E]?.focus({preventScroll:!0}))},g=(0,st.jsx)("div",{ref:o,className:"gx-commit-menu",role:"menu","data-testid":"gx-commit-menu",style:{...wc,...kc,...s},onKeyDown:u,onContextMenu:c=>c.preventDefault(),children:e.map(c=>(0,st.jsxs)("button",{type:"button",role:"menuitem",className:"gx-commit-menu-item","data-testid":"gx-commit-menu-item","data-action":c.id,disabled:c.disabled===!0,title:c.reason,"aria-description":c.reason,style:c.disabled===!0?Cc:i===c.id?{...Fn,background:"var(--gx-hover)"}:Fn,onMouseEnter:()=>a(c.id),onMouseLeave:()=>a(l=>l===c.id?null:l),onClick:()=>n(c.id),children:[c.label,c.disabled===!0&&c.reason!==void 0?(0,st.jsx)("span",{style:Rc,children:c.reason}):null]},c.id))}),y=et().createPortal;return y===void 0||typeof document>"u"?g:y(g,document.body)}function Gn(e,t){return`${e?.trim()??""}\0${t.trim()}`}function Bn(e,t,n,r){let o=n.trim(),i=t?.trim();return{sessionId:e,skip:Math.max(0,Math.trunc(r)),limit:100,...o===""?{}:{search:o},...i===void 0||i===""?{}:{ref:i}}}var Tc=/(^|\s)(?:branch|ref):(\S+)/u;function kt(e){let t=Tc.exec(e),n=t?.[2];if(t===null||n===void 0||!br(n))return;let r=e.slice(0,t.index).trimEnd(),o=e.slice(t.index+t[0].length).trim();return{ref:n,search:[r,o].filter(i=>i!=="").join(" ")}}function Qo(e){return/\s$/u.test(e)&&kt(e)!==void 0}function ei(){let e=new Map;return{forSession(t){let n=t??"",r=e.get(n);if(r!==void 0)return r;let o={history:{},changes:{}};return e.set(n,o),o}}}var ti={chunk:"client.compare.js"},zn="dsh-git-explorer",ni=Object.freeze({chunk:ti.chunk,id:`${zn}/${ti.chunk}`}),ri=null,Ct=null;function oi(e){ri=e}function Ut(){if(Ct!==null)return Ct;let e=ri;if(e===null)return Promise.reject(new Error(`${zn}: the loader require was not handed over`));let t=e.async(`./${ni.chunk}`).then(n=>{let r=n;if(r===null||typeof r.createCompareSurface!="function")throw new Error(`${zn}: chunk ${ni.id} is missing createCompareSurface`);return r});return Ct=t,t.catch(()=>{Ct===t&&(Ct=null)}),t}var Wn={ok:!1,error:{code:"unreadable",message:"the git service is unavailable"}};async function On(e){let t;try{t=await e()}catch(r){return{ok:!1,error:{code:"unreadable",message:Mc(r)}}}let n=Pe(t);return n.ok?n.result:{ok:!1,error:{code:"unreadable",message:n.message}}}function Mc(e){return e instanceof Error&&e.message!==""?e.message:"the git service is unavailable"}function ii(e){return{async loadRefs(t){let n=e(),r=n?.refs;if(n===void 0||r===void 0)return Wn;let o={sessionId:t};return On(()=>r.call(n,o))},async loadCompare(t,n,r){let o=e(),i=o?.compare;if(o===void 0||i===void 0)return Wn;let a={sessionId:t,base:n,head:r};return On(()=>i.call(o,a))},async loadDiff(t,n,r,o){let i=e(),a=i?.compareDiff;if(i===void 0||a===void 0)return Wn;let s={sessionId:t,base:n,head:r,path:o};return On(()=>a.call(i,s))}}}var ai="compare:";function _n(e){if(e===void 0||!e.startsWith(ai))return;let t=e.slice(ai.length),n=t.indexOf(":");if(n<0)return;let r=t.slice(0,n),o=t.slice(n+1);if(!(r===""||o===""||o.includes(":")))return{base:r,head:o}}function si(e,t){return`dsh-${e}.sidebar-collapsed.${t}`}function ci(e,t,n){if(e==null)return!1;try{return e.getItem(si(t,n))==="1"}catch{return!1}}function $n(e,t,n,r){if(e==null)return;let o=si(t,n);try{r?e.setItem(o,"1"):e.removeItem(o)}catch{}}var Kn="git-explorer.detailHeight";function li(e){return Math.min(88,Math.max(6,e))}function Yt(e,t){let n=Math.max(180,t-120);return Math.min(n,Math.max(180,e))}function qn(e,t){let n=t>0?t:600;return li(Math.round(e/n*1e3)/10)}function di(e,t){let n=t>0?t:600;return e/100*n}function ui(e){if(e==null)return null;let t;try{t=e.getItem(Kn)}catch{return null}if(t===null)return null;let n=Number(t);return!Number.isFinite(n)||n<6||n>88?null:n}function mi(e,t){let n=Math.round(li(t)*10)/10;if(e!=null)try{e.setItem(Kn,String(n))}catch{}return n}function pi(e){if(e!=null)try{e.removeItem(Kn)}catch{}}var ee=require("react");function Rt(e){return e.split(/[\\/]/u).filter(Boolean).at(-1)??e}function fi(e){let t=e.length;for(;t>0;){let n=e.charAt(t-1);if(n!=="/"&&n!=="\\")break;t-=1}return e.slice(0,t)}function hi(e,t){let n=fi(e);if(n!==""){for(let r of t)if(fi(r.path)===n)return r.workspaceId}}function gi(e,t){let n=t.trim().toLowerCase();return n===""?e:e.filter(r=>r.title.toLowerCase().includes(n)||r.path.toLowerCase().includes(n))}var Le=require("react/jsx-runtime"),bi=320,Ec="min(420px, 100vw - 32px)",xi=5,Jt=8,Ac=Object.freeze([]);function Pc(e,t,n,r){return e.useAnchoredPosition!==void 0?e.useAnchoredPosition({open:t,anchorRef:n,panelRef:r,gap:xi,margin:Jt}):Nc(t,n)}function Nc(e,t){let[n,r]=(0,ee.useState)(void 0);return(0,ee.useLayoutEffect)(()=>{if(!e){r(void 0);return}let o=t.current;if(o===null)return;let i=o.getBoundingClientRect(),a=typeof window>"u"?void 0:window,s=Math.min(bi,(a?.innerWidth??bi)-Jt*2),m=Math.max(Jt,Math.min(i.left,(a?.innerWidth??s)-s-Jt));r({position:"fixed",left:m,top:i.bottom+xi,width:s,maxWidth:Ec})},[e,t]),n}function Lc(e,t,n,r,o,i){if(e.useDismissOnOutsidePointer!==void 0){e.useDismissOnOutsidePointer(t,o,i,r?n:void 0);return}Ic(t,n,o,i)}function Ic(e,t,n,r){(0,ee.useEffect)(()=>{if(!n)return;let o=i=>{let a=i.target;a instanceof Node&&e.current?.contains(a)!==!0&&t.current?.contains(a)!==!0&&r()};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[e,t,n,r])}function Hc(e,t,n){if(e===0)return-1;if(t<0)return 0;let r=t+n;return r<0?0:r>e-1?e-1:r}function yi(e){let{t,available:n,watch:r,list:o,startSession:i}=e;function a({root:s}){let[m,u]=(0,ee.useState)(!1),[g,y]=(0,ee.useState)(""),[c,l]=(0,ee.useState)(-1),[S,E]=(0,ee.useState)(null),F=(0,ee.useRef)(null),D=(0,ee.useRef)(null),b=(0,ee.useRef)(null),G=(0,ee.useRef)(null),v=(0,ee.useRef)(null),K=(0,ee.useRef)(!1),te=(0,ee.useId)(),V=et(),W=V.createPortal!==void 0,ue=o===void 0?Ac:o(),Q=i!==void 0&&(n===void 0||n()),[,H]=(0,ee.useState)(0);(0,ee.useEffect)(()=>{if(!(Q||r===void 0))return r(()=>H(C=>C+1))},[Q,r]);let d=(0,ee.useMemo)(()=>gi(ue,g),[ue,g]),M=hi(s,ue),O=(0,ee.useCallback)(()=>{u(!1),y(""),E(null)},[]),Y=(0,ee.useCallback)(()=>{K.current=!0,O(),F.current?.focus({preventScroll:!0})},[O]),j=(0,ee.useCallback)(()=>{K.current=!0,O()},[O]);(0,ee.useLayoutEffect)(()=>{m&&G.current?.focus({preventScroll:!0})},[m]),(0,ee.useLayoutEffect)(()=>{if(m||!K.current)return;K.current=!1;let C=document.activeElement;(C===null||C===document.body||C===F.current||D.current?.contains(C)===!0)&&F.current?.focus({preventScroll:!0})},[m]),(0,ee.useEffect)(()=>{if(d.length===0){l(-1);return}let C=d.findIndex(ne=>ne.workspaceId===M);l(C===-1?0:C)},[d,M]),(0,ee.useEffect)(()=>{v.current?.scrollIntoView?.({block:"nearest"})},[c,d]),(0,ee.useEffect)(()=>{if(!m)return;let C=ne=>{ne.key!=="Escape"||ne.isComposing||(ne.preventDefault(),Y())};return document.addEventListener("keydown",C),()=>document.removeEventListener("keydown",C)},[m,Y]);let T=Pc(V,m,F,b);Lc(V,D,b,W,m,j);let _=()=>{if(m){O();return}u(!0)},ce=C=>{if(C.workspaceId===M){Y();return}if(i!==void 0){try{i(C.workspaceId)}catch{E(t("workspace.failed"));return}Y()}},x=()=>{let C=c<0?void 0:d[c];C!==void 0&&ce(C)},w=C=>{if(!(C.metaKey||C.ctrlKey||C.altKey)&&!C.nativeEvent.isComposing){if(C.key==="ArrowDown"||C.key==="ArrowUp"){C.preventDefault();let ne=C.key==="ArrowDown"?1:-1;l(me=>Hc(d.length,me,ne));return}C.key==="Enter"&&(C.preventDefault(),x())}},$=(0,Le.jsxs)("div",{className:"gx-workspace-panel","data-testid":"gx-workspace-panel",ref:b,style:T??void 0,role:"listbox",id:te,"aria-label":t("workspace.title"),children:[(0,Le.jsx)("input",{className:"gx-workspace-search","data-testid":"gx-workspace-search",ref:G,type:"text",value:g,placeholder:t("workspace.search"),"aria-label":t("workspace.search"),"aria-controls":te,onChange:C=>y(C.target.value),onKeyDown:w}),S===null?null:(0,Le.jsx)("div",{className:"gx-workspace-failure",role:"alert",children:S}),(0,Le.jsx)("div",{className:"gx-workspace-list",children:d.length===0?(0,Le.jsx)("div",{className:"gx-workspace-empty",role:"note",children:ue.length===0?t("workspace.none"):t("workspace.empty")}):d.map((C,ne)=>{let me=C.workspaceId===M;return(0,Le.jsxs)("button",{type:"button",className:"gx-workspace-row","data-testid":`gx-workspace-row-${C.workspaceId}`,"data-current":me?"true":void 0,"data-active":ne===c?"true":void 0,ref:ne===c?v:void 0,role:"option","aria-selected":me,title:C.path,onClick:()=>ce(C),children:[(0,Le.jsx)("span",{className:"gx-workspace-row-title",children:C.title}),(0,Le.jsx)("span",{className:"gx-workspace-row-path",children:C.path})]},C.workspaceId)})})]});return Q?(0,Le.jsxs)("div",{className:"gx-workspace-switch",ref:D,children:[(0,Le.jsx)("button",{type:"button",className:"gx-repo gx-repo-switch","data-testid":"gx-workspace-switch",ref:F,title:s,"aria-haspopup":"listbox","aria-expanded":m,"aria-controls":m?te:void 0,onClick:_,children:Rt(s)}),m?V.createPortal===void 0?$:V.createPortal($,document.body):null]}):(0,Le.jsx)("span",{className:"gx-repo",title:s,children:Rt(s)})}return a}var P=require("react/jsx-runtime"),Bc=250,jn=Gn(void 0,""),Zt={canRun:!1,canCheckout:!1,canReplay:!1,canIntegrate:!1,canReset:!1};async function zc(e,t){if(e===void 0||typeof e.run!="function")return Zt;let n=e.run,r=async m=>{try{let u=await n.call(e,m),g=Pe(u);return g.ok?g.result.ok||g.result.error.code!=="not-implemented":void 0}catch{return}},[o,i,a,s]=await Promise.all([r({sessionId:t,operation:"checkout",hash:ft}),r({sessionId:t,operation:"cherry-pick",hash:ft}),r({sessionId:t,operation:"merge",hash:ft,noFastForward:!0}),r({sessionId:t,operation:"reset",hash:ft,mode:"soft"})]);return o===void 0&&i===void 0&&a===void 0&&s===void 0?Zt:{canRun:!0,canCheckout:o===!0,canReplay:i===!0,canIntegrate:a===!0,canReset:s===!0}}function Wc(e,t){return e===void 0?"idle":t?"loading":"no-service"}function wi(e,t){let n=Or(e);return n!==void 0&&t.select(n.hash),t.complete?.(),n!==void 0}function Oc(e,t){if(e===void 0)return()=>{};let n=e.getSnapshot().revision;return e.subscribe(()=>{let r=e.getSnapshot().revision;r!==n&&(n=r,t())})}var _c={display:"flex",alignItems:"center",gap:8};function $c(){if(typeof document>"u")return null;try{return document.defaultView?.localStorage??null}catch{return null}}var Kc=()=>typeof window>"u"||window.matchMedia("(max-width: 720px)").matches;async function ki(e){let t=typeof navigator>"u"?void 0:navigator.clipboard;if(t!==void 0&&typeof t.writeText=="function")try{return await t.writeText(e),!0}catch{}if(typeof document>"u"||typeof document.execCommand!="function")return!1;let n=document.createElement("textarea");n.value=e,n.setAttribute("readonly",""),n.style.position="fixed",n.style.top="-1000px",n.style.opacity="0",document.body.append(n);try{return n.select(),document.execCommand("copy")}catch{return!1}finally{n.remove()}}function Xt({title:e,description:t,actionLabel:n,onAction:r}){return(0,P.jsxs)("div",{className:"gx-empty",role:"note","data-testid":"git-state",children:[(0,P.jsx)("strong",{children:e}),t===void 0?null:(0,P.jsx)("span",{children:t}),n===void 0||r===void 0?null:(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:r,children:n})]})}function qc(e){let t=(0,h.useRef)(null),n=(0,h.useRef)(e);n.current=e;let r=(0,h.useRef)(void 0),o=(0,h.useRef)(null);if(o.current===null){let i=()=>n.current;o.current={axis:"x",direction:1,bounds:()=>({min:240,max:560}),measure:()=>{r.current=i().width;let a=t.current?.previousElementSibling,s=a instanceof HTMLElement?a.getBoundingClientRect().width:0;return s===0?i().width??240:s},value:()=>i().width,preview:a=>i().onWidth(a),commit:a=>{let s=i();s.onWidth(qo(s.storage,a)),r.current=void 0},restore:a=>{i().onWidth(a),r.current=void 0},onReset:()=>{let a=i();Vo(a.storage),a.onWidth(null),r.current=void 0},disabled:Kc,get label(){return i().t("pane.resize")},valuemin:240,valuemax:560}}return(0,h.useEffect)(()=>{let i=t.current,a=o.current;if(!(i===null||a===null))return bt(i,a)},[]),(0,P.jsx)("div",{ref:t,className:"gx-pane-handle",title:e.t("pane.resizeHint"),tabIndex:0,"data-testid":"gx-pane-handle"})}function Vc(e){let t=(0,h.useRef)(null),n=(0,h.useRef)(e);n.current=e;let r=(0,h.useRef)(void 0),o=(0,h.useRef)(void 0),i=(0,h.useRef)(null);if(i.current===null){let a=()=>n.current,s=()=>t.current?.parentElement?.getBoundingClientRect().height||600,m=()=>{let u=s(),g=t.current?.nextElementSibling;return(g instanceof HTMLElement?g.getBoundingClientRect().height:0)||Yt(di(a().height??38,u),u)};i.current={axis:"y",direction:-1,bounds:()=>{let u=s();return{min:Yt(180,u),max:Yt(u,u)}},measure:()=>(r.current=a().height,o.current=s(),m()),value:()=>m(),preview:u=>a().onHeight(qn(u,o.current??s())),commit:u=>{let g=a(),y=qn(u,o.current??s());g.onHeight(mi(g.storage,y)),r.current=void 0,o.current=void 0},restore:()=>{a().onHeight(r.current===void 0?a().height:r.current),r.current=void 0,o.current=void 0},onReset:()=>{let u=a();pi(u.storage),u.onHeight(null),r.current=void 0,o.current=void 0},limit:12,get label(){return a().t("detail.resize")}}}return(0,h.useEffect)(()=>{let a=t.current,s=i.current;if(!(a===null||s===null))return bt(a,s)},[]),(0,P.jsx)("div",{ref:t,className:"gx-row-handle",title:e.t("detail.resizeHint"),tabIndex:0,"data-testid":"gx-row-handle"})}function Ci(e){let{workbench:t,version:n,t:r,remote:o,reference:i,referenceSourceAvailable:a,workspaces:s,compare:m}=e,u=s===void 0?void 0:yi({t:r,...s}),g=ei();function y(c){let l=c.sessionId??t.currentSessionId(),S=(0,h.useRef)(l);S.current=l;let E=(0,h.useMemo)(()=>g.forSession(l),[g,l]),D=(c.useInput??(()=>{}))(f=>f.phase),b=(0,h.useMemo)(()=>o(),[o]),[G]=(0,h.useState)(Sr),[v,K]=(0,h.useState)(()=>({kind:Wc(l,b!==void 0)})),[te,V]=(0,h.useState)(0),[W,ue]=(0,h.useState)([]),[Q,H]=(0,h.useState)(!1),[d,M]=(0,h.useState)(!1),[O,Y]=(0,h.useState)(void 0),[j,T]=(0,h.useState)(()=>E.history.selected),[_,ce]=(0,h.useState)(()=>E.mode??"history"),[x,w]=(0,h.useState)(null),[$,C]=(0,h.useState)(0),[ne,me]=(0,h.useState)(void 0),[ae,Ee]=(0,h.useState)(null),[ve,xe]=(0,h.useState)(null),[X,we]=(0,h.useState)(null),[Ie,Ue]=(0,h.useState)(Zt),nt=(0,h.useRef)(null),[ke,Ye]=(0,h.useState)(()=>E.history.search??""),[Ce,Ge]=(0,h.useState)(()=>E.history.scope),[ct,We]=(0,h.useState)(!1),[p,L]=(0,h.useState)(void 0),Z=(0,h.useRef)(jn),fe=(0,h.useRef)(0),He=(0,h.useRef)(void 0),Fe=(0,h.useRef)(E.history.selected),Je=(0,h.useRef)(E.history.search!==void 0&&E.history.search!==""),Oe=(0,h.useRef)(void 0),[St,mt]=(0,h.useState)(!0),Xe=(0,h.useMemo)(()=>$c(),[]),[en,Fi]=(0,h.useState)(()=>Ko(Xe)),[lt,Un]=(0,h.useState)(!1),Yn=(0,h.useRef)(null),Jn=(0,h.useRef)(!1),[tn,Di]=(0,h.useState)(()=>ui(Xe)),Gi=(0,h.useMemo)(()=>E.compare??={},[E]),Bi=(0,h.useMemo)(()=>ii(o),[o]),_e=(0,h.useCallback)(()=>V(f=>f+1),[]),Qc=()=>V(f=>f+1),Be=(0,h.useCallback)(f=>{E.history.selected=f,T(f)},[E]),ot=(0,h.useCallback)(f=>{m!==void 0&&(me(f),ce("compare"))},[m]),Xn=(0,h.useCallback)(()=>ce("history"),[]),dt=(0,h.useCallback)(f=>{He.current=f,Be(f),mt(!1),Ge(void 0)},[Be]),zi=(0,h.useCallback)(()=>{mt(!1)},[]),Wi=(0,h.useCallback)((f,k,I)=>{Be(f.hash),we(null),Ee({target:f,anchor:k,trigger:I,sessionId:l})},[Be,l]),Oi=(0,h.useCallback)(()=>Ee(null),[]),_i=(0,h.useCallback)((f,k,I)=>{Ee(null),we(null),xe({target:f,anchor:k,trigger:I,sessionId:l})},[l]),$i=(0,h.useCallback)(()=>xe(null),[]),Ki=(0,h.useCallback)(()=>ve!==null&&ve.trigger.isConnected?ve.trigger:nt.current?.querySelector('[data-testid="git-history-scroll"]')??null,[ve]),Zn=(0,h.useCallback)((f,k,I)=>{let q=G;if(q===void 0||l===void 0||I!==l)return;let B=i?.(l)?.notify;q.switchTo(l,f).then(re=>{if(!re.switched){B?.("error",q.getSnapshot().error??r("branch.switchFailed"));return}Be(k),_e(),q.load(l),re.stash?.conflict===!0&&B?.("error",r("branch.stashConflict"))})},[G,l,i,Be,_e,r]),qi=(0,h.useCallback)(f=>{let k=ve;if(xe(null),k===null)return;let I=Fo(k.target,f);if(I!==void 0){ki(I);return}let q=Ho(f,k.target);if(q===void 0)return;let B=W.find(re=>re.refs.some(he=>he.kind===q.ref.kind&&he.name===q.ref.name));if(B!==void 0){if(q.kind==="checkout-branch"){Zn(q.ref.name,B.hash,k.sessionId);return}we({state:q.kind==="checkout-tag"?Co(q.ref,{hash:B.hash,subject:B.subject}):ko(q.kind,q.ref,{hash:B.hash,subject:B.subject}),anchor:k.anchor,trigger:k.trigger,sessionId:k.sessionId})}},[ve,W,Zn]),Vi=(0,h.useCallback)(()=>ae!==null&&ae.trigger.isConnected?ae.trigger:nt.current?.querySelector('[data-testid="git-history-scroll"]')??null,[ae]),ji=(0,h.useCallback)(f=>{let k=ae;if(Ee(null),k===null)return;let I=No(k.target,f);if(I!==void 0){ki(I);return}let q=Po(f);q!==void 0&&we({state:wo(q,k.target),anchor:k.anchor,trigger:k.trigger,sessionId:k.sessionId})},[ae]),Ui=(0,h.useCallback)(()=>X!==null&&X.trigger.isConnected?X.trigger:nt.current?.querySelector('[data-testid="git-history-scroll"]')??null,[X]),Yi=(0,h.useCallback)(f=>{we(k=>k===null?null:{...k,state:Ro(k.state,f)})},[]),Ji=(0,h.useCallback)(()=>we(null),[]);(0,h.useEffect)(()=>{if(l===void 0||c.openView===void 0)return;let f=t.views;if(f?.bind!==void 0)return f.bind(l,c.openView)},[l,c.openView,t]),(0,h.useEffect)(()=>{if(l===void 0){K({kind:"idle"});return}if(b===void 0){K({kind:"no-service"});return}let f=!0;return K({kind:"loading"}),Y(void 0),fe.current+=1,Z.current=jn,Je.current?Je.current=!1:Ye(""),We(!1),L(void 0),Promise.resolve().then(()=>b.snapshot({sessionId:l})).then(k=>{if(!f)return;let I=Pe(k);if(!I.ok){K({kind:"failed",message:I.message});return}let q=I.result;if(!q.ok){K({kind:"failed",message:q.error.message===""?q.error.code:q.error.message});return}let B=q.snapshot;K({kind:"ready",snapshot:B}),ue(B.commits),H(B.commits.length<B.counts.commits);let re=He.current;He.current=void 0;let he=Fe.current;Fe.current=void 0,T(Re=>{if(re!==void 0)return re;let Ze=ht(B.status).length>0;return he!==void 0?he===Me?Ze?he:B.commits[0]?.hash:he:Re===Me?Ze?Re:B.commits[0]?.hash:Re!==void 0&&B.commits.some(be=>be.hash===Re)?Re:B.commits[0]?.hash})}).catch(k=>{f&&K({kind:"failed",message:De(k)})}),()=>{f=!1}},[l,b,te]),(0,h.useEffect)(()=>{j!==void 0&&(E.history.selected=j)},[E,j]),(0,h.useEffect)(()=>{ke===""?delete E.history.search:E.history.search=ke},[E,ke]),(0,h.useEffect)(()=>{Ce===void 0?delete E.history.scope:E.history.scope=Ce},[E,Ce]),(0,h.useEffect)(()=>{let f=c.viewRequest;if(f==null||f.view!==Ae)return;let k=`${f.view}:${f.focus}`;if(Oe.current===k)return;Oe.current=k;let I=_n(f.focus);if(I!==void 0){ot(I),c.completeViewRequest?.();return}wi(f.focus,{select:dt,complete:()=>c.completeViewRequest?.()})},[c.viewRequest,c.completeViewRequest,dt,ot]),(0,h.useEffect)(()=>{let f=t.viewFocus;if(f===void 0||l===void 0)return;let k=()=>{let I=f.take(Ae);if(I===void 0)return;let q=_n(I);if(q!==void 0){ot(q);return}wi(I,{select:dt})};return k(),f.subscribe(k)},[t,l,dt,ot]),(0,h.useEffect)(()=>{if(_!=="compare"||m===void 0||x!==null&&x.kind==="ready")return;let f=!0;return w({kind:"loading"}),(m.load??Ut)().then(I=>{f&&w({kind:"ready",Surface:I.createCompareSurface()})},I=>{f&&w({kind:"failed",message:De(I)})}),()=>{f=!1}},[_,$,m]);let Xi=(0,h.useCallback)(()=>C(f=>f+1),[]);(0,h.useEffect)(()=>{E.mode=_},[E,_]);let Zi=(0,h.useMemo)(()=>Kr(W),[W]),ge=v.kind==="ready"?v.snapshot:void 0,it=ge?.root??"";(0,h.useEffect)(()=>{if(ge!==void 0&&Yn.current!==it){if(Yn.current=it,Jn.current){$n(Xe,Ae,it,lt);return}Un(ci(Xe,Ae,it))}},[ge,it,Xe,lt]);let Qn=(0,h.useCallback)(()=>{Jn.current=!0;let f=!lt;v.kind==="ready"&&$n(Xe,Ae,it,f),Un(f)},[v.kind,Xe,lt,it]),Tt=(0,h.useMemo)(()=>ge===void 0?[]:ht(ge.status),[ge]),nn=(0,h.useMemo)(()=>{let f=new Map;for(let k of ge?.stats??[])f.set(k.path,{additions:k.additions,deletions:k.deletions});return f},[ge]),Mt=(0,h.useMemo)(()=>{let f=new Map;for(let k of ge?.branches??[]){let I=f.get(k.hash);I===void 0?f.set(k.hash,[{kind:k.kind,name:k.name,head:k.head}]):I.push({kind:k.kind,name:k.name,head:k.head})}return f},[ge]);(0,h.useEffect)(()=>{if(l===void 0||b===void 0||v.kind!=="ready")return;let f=Gn(Ce,ke);if(f===Z.current)return;let k=l,I=fe.current+1;if(fe.current=I,Y(void 0),M(!1),Ce===void 0&&ke.trim()===""){Z.current=jn,We(!1),L(void 0);let B=v.snapshot.commits;ue(B),H(B.length<v.snapshot.counts.commits),T(re=>re===Me||re!==void 0&&B.some(he=>he.hash===re)?re:B[0]?.hash);return}We(!0);let q=setTimeout(()=>{Z.current=f,Promise.resolve().then(()=>b.query(Bn(l,Ce,ke,0))).then(B=>{if(fe.current!==I||S.current!==k)return;let re=Pe(B);if(!re.ok){Y(re.message);return}let he=re.result;if(!he.ok){Y(he.error.message===""?he.error.code:he.error.message);return}let Re=he.page,Ze=Mt;ue(Re.commits.map(be=>({...be,refs:Ze.get(be.hash)??[]}))),H(Re.hasMore),L(Re.total),T(be=>be===Me||be!==void 0&&Re.commits.some(ye=>ye.hash===be)?be:Re.commits[0]?.hash)}).catch(B=>{fe.current===I&&Y(De(B))}).finally(()=>{fe.current===I&&We(!1)})},Bc);return()=>{clearTimeout(q)}},[ke,Ce,l,b,v.kind,Mt]);let Qi=(0,h.useCallback)(f=>{Ge(f),Ye(k=>kt(k)?.search??k)},[]),ea=(0,h.useCallback)(f=>{if(Qo(f)){let k=kt(f);if(k!==void 0){Ge(k.ref),Ye(k.search);return}}Ye(f)},[]),ta=(0,h.useCallback)(()=>{let f=kt(ke);f!==void 0&&(Ge(f.ref),Ye(f.search))},[ke]),na=(0,h.useCallback)(()=>{if(l===void 0||b===void 0||!Q||d)return;let f=l,k=fe.current;M(!0),Y(void 0),Promise.resolve().then(()=>b.query(Bn(l,Ce,ke,W.length))).then(I=>{if(S.current!==f||fe.current!==k)return;let q=Pe(I);if(!q.ok){Y(q.message);return}let B=q.result;if(!B.ok){Y(B.error.message===""?B.error.code:B.error.message);return}let re=B.page;ue(he=>{let Re=new Set(he.map(be=>be.hash)),Ze=re.commits.filter(be=>!Re.has(be.hash)).map(be=>({...be,refs:Mt.get(be.hash)??[]}));return Ze.length===0?he:[...he,...Ze]}),H(re.hasMore)}).catch(I=>Y(De(I))).finally(()=>M(!1))},[l,b,Q,d,W.length,Mt]),ra=(0,h.useMemo)(()=>{let f=t.views??{open:(k,I)=>t.openView?.(k,I)??!1};return Gt({views:f,sessionId:l??""})},[t,l]),rn=(f,k=1)=>{l!==void 0&&ra(f,k)},oa=(0,h.useMemo)(()=>{let f={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:(k,I)=>t.openViewOrSwitch?.(k,I)??{opened:!1,focused:!1}}};return zr({seam:f,sessionId:l??""})},[t,l]),ia=(f,k=1)=>{l!==void 0&&j!==void 0&&oa(j,f,k)},aa=(0,h.useCallback)(f=>{ce("history"),dt(f)},[dt]),sa=(0,h.useCallback)(()=>me(void 0),[]),ca=(0,h.useCallback)(f=>{ot({base:f,head:"HEAD"})},[ot]),er=(0,h.useMemo)(()=>{if(!(t.openViewOrSwitch!==void 0||t.openView!==void 0||t.views!==void 0))return;let k={...t.views===void 0?{}:{views:t.views},...t.openView===void 0?{}:{openView:t.openView},...t.openViewOrSwitch===void 0?{}:{openViewOrSwitch:t.openViewOrSwitch},...t.viewFocus===void 0?{}:{viewFocus:t.viewFocus}};return Wr({seam:k,sessionId:l??""})},[t,l]),la=f=>{let k=c.inputActions;if(l===void 0||k===void 0)return"failed";let I=i?.(l),q=eo({captureSpan:()=>{let B=k.captureInsertion?.();return B===void 0?void 0:{start:B.start,end:B.end,draftRev:B.draftRev}},insertReference:(B,re)=>I?.insertReference?.(B,re)??!1,insertText:(B,re)=>k.insertText?.(B,re)??!1,canInsertReference:a?.()===!0},f);return q!=="failed"?I?.focus?.():I?.notify?.("error",r("reference.failed")),q};(0,h.useEffect)(()=>{if(l===void 0||b===void 0){Ue(Zt);return}let f=!0;return zc(b,l).then(k=>{f&&Ue(k)}),()=>{f=!1}},[l,b]);let da=(0,h.useCallback)(()=>{let f=X;if(f===null||l===void 0)return;if(f.sessionId!==l){we(ye=>ye===null?null:{...ye,state:_t(ye.state,r("commit.action.error.sessionChanged"))});return}let k=So(f.state,l,ge?.head?.hash??void 0,ge?.head?.branch??null);we({...f,state:k.state});let I=k.request;if(I===void 0)return;let q=b;if(q===void 0||typeof q.run!="function"){we(ye=>ye===null?null:{...ye,state:_t(ye.state,r("commit.action.error.noService"))});return}let B=q.run,re=ye=>{we(ze=>ze===null?null:{...ze,state:_t(ze.state,ye)})},he=ye=>{we(ze=>ze===null?null:{...ze,state:To(ze.state,ye)})},Re=ye=>{Be(ye),_e(),G?.bump(),G?.load(l)},Ze=I.operation==="checkout"||I.operation==="checkout-tag"||I.operation==="cherry-pick"||I.operation==="revert"||I.operation==="merge"||I.operation==="rebase"||I.operation==="reset",be=f.state.target.hash;Promise.resolve().then(()=>B.call(q,I)).then(ye=>{let ze=Pe(ye);if(!ze.ok){re(ze.message);return}let Ke=ze.result;if(!Ke.ok){re(Mo(Ke)??Ke.error.code),Ke.repository==="unknown"&&Re(be);return}if(Ke.outcome==="noop"){he(r("commit.action.noop"));return}let fa=Ze?Ke.headAfter??be:be;if(Re(fa),Ke.outcome==="conflict"){let nr=r("commit.action.conflict"),rr=Ke.conflictedPaths.join(", ");he(rr===""?nr:`${nr}: ${rr}`);return}if(Ke.outcome==="empty"){he(r("commit.action.empty"));return}let on=Eo(Ke);if(on===void 0){we(null);return}let tr=r("commit.action.stashConflict");re(on===""?tr:`${tr} ${on}`)}).catch(ye=>re(De(ye)))},[X,l,b,r,_e,G,Be,ge]);(0,h.useEffect)(()=>Oc(G,_e),[G,_e]);let $e=ge?.head,Et=Tt.reduce((f,k)=>f+k.files.length,0),At=(0,h.useMemo)(()=>Et===0?void 0:{groups:Tt,stats:nn,fileCount:Et},[Et,Tt,nn]),ua=(0,h.useMemo)(()=>{if(j===void 0)return;let f=W.find(k=>k.hash===j);return f===void 0?void 0:f.refs.map(k=>k.name)},[W,j]),ma=(0,h.useMemo)(()=>Ao(ae?.target,r,{canRun:Ie.canRun,canCheckout:Ie.canCheckout,canReplay:Ie.canReplay,canIntegrate:Ie.canIntegrate,canReset:Ie.canReset}),[ae,r,Ie]),pa=(0,h.useMemo)(()=>Io(ve?.target,r,{canRun:Ie.canRun}),[ve,r,Ie]);return(0,P.jsxs)("section",{ref:nt,className:"gx-root","data-workbench-view":"git-explorer","data-core-version":n,"data-conversation-composer-overlay":!0,"data-state":v.kind,"data-session":l??"","data-testid":"git-explorer-view",children:[(0,P.jsxs)("header",{className:"gx-head",children:[(0,P.jsxs)("div",{className:"gx-head-main",children:[(0,P.jsx)("span",{className:"gx-head-icon","aria-hidden":"true",children:(0,P.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",children:[(0,P.jsx)("circle",{cx:"4.5",cy:"3.5",r:"1.7"}),(0,P.jsx)("circle",{cx:"4.5",cy:"12.5",r:"1.7"}),(0,P.jsx)("circle",{cx:"11.5",cy:"7",r:"1.7"}),(0,P.jsx)("path",{d:"M4.5 5.2v5.6M6.2 3.9h2.3a3 3 0 0 1 3 3v.1",strokeLinecap:"round"})]})}),ge===void 0?(0,P.jsx)("span",{className:"gx-repo",title:r("view.title"),children:r("view.title")}):u===void 0?(0,P.jsx)("span",{className:"gx-repo",title:ge.root,children:Rt(ge.root)}):(0,P.jsx)(u,{root:ge.root}),$e?.branch===null||$e?.branch===void 0?null:(0,P.jsx)("span",{className:"gx-branch",children:$e.branch}),$e?.detached===!0?(0,P.jsx)("span",{className:"gx-chip",children:r("head.detached")}):null,$e?.ahead!==void 0&&$e.ahead>0?(0,P.jsx)("span",{className:"gx-chip",children:`${r("head.ahead")} ${String($e.ahead)}`}):null,$e?.behind!==void 0&&$e.behind>0?(0,P.jsx)("span",{className:"gx-chip",children:`${r("head.behind")} ${String($e.behind)}`}):null]}),(0,P.jsxs)("div",{className:"gx-head-meta",style:_c,children:[m===void 0?null:(0,P.jsxs)("div",{className:"gx-mode",role:"tablist","aria-label":r("mode.label"),children:[(0,P.jsx)("button",{type:"button",role:"tab",className:"gx-btn","data-testid":"gx-mode-history","aria-selected":_==="history",onClick:Xn,children:r("mode.history")}),(0,P.jsx)("button",{type:"button",role:"tab",className:"gx-btn","data-testid":"gx-mode-compare","aria-selected":_==="compare",onClick:()=>ot(),children:r("mode.compare")})]}),ge===void 0?null:(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)("span",{children:[r("head.changes")," ",(0,P.jsx)("b",{children:Et})]}),(0,P.jsxs)("span",{children:[r("head.commits")," ",(0,P.jsx)("b",{children:ge.counts.commits})]}),(0,P.jsxs)("span",{children:[r("head.branches")," ",(0,P.jsx)("b",{children:ge.counts.branches})]})]}),(0,P.jsx)("button",{type:"button",className:"gx-btn",title:r("head.refresh"),"aria-label":r("head.refresh"),disabled:v.kind==="loading",onClick:_e,children:"\u21BB"})]})]}),_==="compare"&&m!==void 0?(0,P.jsx)("div",{className:"gx-compare","data-testid":"gx-compare","data-state":x?.kind??"loading",children:x===null||x.kind==="loading"?(0,P.jsx)("p",{className:"gx-compare-note",children:r("compare.loading")}):x.kind==="failed"?(0,P.jsxs)("div",{className:"gx-compare-note","data-testid":"gx-compare-failed",children:[(0,P.jsx)("span",{children:r("mode.loadFailed")}),(0,P.jsx)("span",{className:"gx-compare-reason",children:x.message}),(0,P.jsx)("button",{type:"button",className:"gx-btn",onClick:Xi,children:r("action.retry")})]}):(0,P.jsx)(x.Surface,{sessionId:l??"",runtime:Bi,strings:m.strings,memory:Gi,...ne===void 0?{}:{initialPair:ne},onFocusConsumed:sa,onOpenInGit:aa,onOpenInFiles:rn,onExit:Xn})}):l===void 0?(0,P.jsx)(Xt,{title:r("state.noSession.title"),description:r("state.noSession.description")}):v.kind==="no-service"?(0,P.jsx)(Xt,{title:r("state.noService.title"),description:r("state.noService.description")}):v.kind==="loading"?(0,P.jsx)("div",{className:"gx-skeleton","data-testid":"git-loading",children:r("state.loading")}):v.kind==="failed"?(0,P.jsx)(Xt,{title:r("state.failed.title"),description:v.message,actionLabel:r("action.retry"),onAction:_e}):v.kind==="ready"&&!v.snapshot.isRepository?(0,P.jsx)(Xt,{title:r("state.notRepository.title"),description:r("state.notRepository.description"),actionLabel:r("action.retry"),onAction:_e}):v.kind==="ready"?(0,P.jsxs)("div",{className:"gx-body","data-sidebar":lt?"collapsed":"open",style:en===null?void 0:{"--gx-left-col":`${en}px`},children:[lt?(0,P.jsx)("div",{className:"gx-sidebar-rail","data-testid":"gx-sidebar-rail",children:(0,P.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-expand",title:r("sidebar.expand"),"aria-label":r("sidebar.expand"),"aria-expanded":"false",onClick:Qn,children:"\xBB"})}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(ho,{groups:Tt,stats:nn,t:r,onOpen:rn,claimFocus:St,onFocusClaimed:zi,memory:E.changes,actions:(0,P.jsx)("button",{type:"button",className:"gx-btn","data-testid":"gx-sidebar-collapse",title:r("sidebar.collapse"),"aria-label":r("sidebar.collapse"),"aria-expanded":"true",onClick:Qn,children:"\xAB"})}),(0,P.jsx)(qc,{width:en,storage:Xe,t:r,onWidth:Fi})]}),(0,P.jsxs)("div",{className:"gx-col",style:tn===null?void 0:{"--gx-detail-h":`${String(tn)}%`},children:[(0,P.jsx)(Yo,{commits:W,graph:Zi,selectedHash:j,headHash:v.snapshot.head?.hash??null,total:Ce===void 0?v.snapshot.counts.commits:p??W.length,hasMore:Q,loadingMore:d,loadError:O,searching:ct,search:ke,scope:{ref:Ce,refs:v.snapshot.branches,onPick:Qi},t:r,onSelect:Be,onLoadMore:na,onSearch:ea,onCommitScope:ta,workingTree:Ce===void 0?At:void 0,onSelectUncommitted:()=>Be(Me),onCommitMenu:Wi,onRefMenu:_i,memory:E.history,...v.snapshot.counts.commits===0?{emptyTitle:r("state.emptyRepository.title"),emptyDescription:r("state.emptyRepository.description"),onRetry:_e,retryLabel:r("action.retry")}:{}}),(0,P.jsx)(Vc,{height:tn,storage:Xe,t:r,onHeight:Di}),j===Me&&At!==void 0?(0,P.jsx)(xo,{groups:At.groups,stats:At.stats,t:r,onOpen:rn}):(0,P.jsx)(bo,{sessionId:l,hash:j,remote:b,t:r,onSelect:Be,onOpenFile:ia,onCompareToHead:ca,...er===void 0?{}:{onReviewCommit:er},refs:ua,...c.inputActions===void 0?{}:{inputActions:c.inputActions},...D===void 0?{}:{phase:D},sourceAvailable:a?.()===!0,onReference:la})]})]}):null,ae===null?null:(0,P.jsx)(Dn,{entries:ma,anchor:ae.anchor,onSelect:ji,onClose:Oi,returnFocus:Vi}),ve===null?null:(0,P.jsx)(Dn,{entries:pa,anchor:ve.anchor,onSelect:qi,onClose:$i,returnFocus:Ki}),X===null?null:(0,P.jsx)(Zo,{state:X.state,anchor:X.anchor,branch:ge?.head?.branch??null,t:r,onEdit:Yi,onSubmit:da,onClose:Ji,returnFocus:Ui})]})}return y}function Yc(e){Mr(e),oi(e)}function Si(e){return{title:e("compare.tabTitle"),repoFallback:e("compare.repoFallback"),baseLabel:e("compare.baseLabel"),headLabel:e("compare.headLabel"),swap:e("compare.swap"),refresh:e("compare.refresh"),tabCommits:e("compare.tabCommits"),tabFiles:e("compare.tabFiles"),collapseSidebar:e("compare.collapseSidebar"),expandSidebar:e("compare.expandSidebar"),ahead:e("compare.ahead"),behind:e("compare.behind"),filesCount:e("compare.filesCount"),commitsTruncated:e("compare.commitsTruncated"),markBinary:e("compare.markBinary"),markUnknown:e("compare.markUnknown"),statusAdded:e("compare.statusAdded"),statusModified:e("compare.statusModified"),statusDeleted:e("compare.statusDeleted"),statusRenamed:e("compare.statusRenamed"),statusCopied:e("compare.statusCopied"),statusTypeChanged:e("compare.statusTypeChanged"),statusUnknown:e("compare.statusUnknown"),loading:e("compare.loading"),empty:e("compare.empty"),emptyHint:e("compare.emptyHint"),noDifference:e("compare.noDifference"),detailEmpty:e("compare.detailEmpty"),detailTruncated:e("compare.detailTruncated"),detailBinary:e("compare.detailBinary"),detailUnknownSize:e("compare.detailUnknownSize"),commitHash:e("compare.commitHash"),commitAuthor:e("compare.commitAuthor"),commitDate:e("compare.commitDate"),commitSubject:e("compare.commitSubject"),commitRefs:e("compare.commitRefs"),commitFiles:e("compare.commitFiles"),commitRoot:e("compare.commitRoot"),commitEmpty:e("compare.commitEmpty"),openInFiles:e("compare.openInFiles"),openInGit:e("compare.openInGit"),exit:e("compare.exit"),resizeHint:e("pane.resizeHint"),errorNotARepo:e("compare.errorNotARepo"),errorInvalidRef:e("compare.errorInvalidRef"),errorNoMergeBase:e("compare.errorNoMergeBase"),errorNoSession:e("compare.errorNoSession"),errorTooLarge:e("compare.errorTooLarge"),errorUnreadable:e("compare.errorUnreadable"),errorBadRequest:e("compare.errorBadRequest"),errorUnknown:e("compare.errorUnknown")}}var Ti=["slots","locale","workbench","remote"];function Ri(e){if(e===null||typeof e!="object")return!1;let t=e;return typeof t.snapshot=="function"&&typeof t.query=="function"&&typeof t.commit=="function"}function Mi(e){return()=>{try{let n=e.remote?.gitExplorer;if(Ri(n))return n}catch{}try{let n=e.get?.("remote.gitExplorer");if(Ri(n))return n}catch{}let t=Ei(e);return t===void 0?void 0:Cr(t)}}function Ei(e){let n=e.get?.("connection")?.rpc;if(!(n===void 0||typeof n.call!="function"))return(r,o,i)=>n.call("/api",`${xr}/${r}`,o,i)}function Ai(e){return t=>{let n=e.get?.("sessions"),r=e.get?.("conversation");if(n?.scope===void 0||r?.input?.for===void 0)return;let o;try{let m=n.scope(t);if(m===void 0)return;o=r.input.for(m)}catch{return}if(o==null)return;let i=o.insertReference,a=o.focus,s=o.notify;return{...typeof i=="function"?{insertReference:(m,u)=>i.call(o,m,u)}:{},...typeof a=="function"?{focus:()=>a.call(o)}:{},...typeof s=="function"?{notify:(m,u)=>s.call(o,m,u)}:{}}}}function Pi(e){let t=()=>{try{let o=e.get?.("workspaces")?.list?.getSnapshot().items;return Array.isArray(o)?o:[]}catch{return[]}},n=r=>{let o=e.get?.("uiWorkspace");typeof o?.startSession=="function"&&o.startSession(r)};return{available:()=>Jc(e),watch:Ni(e),list:t,startSession:n}}function Ni(e){let t=e.inject;return typeof t!="function"?()=>()=>{}:n=>{try{let r=t.call(e,["workspaces","uiWorkspace"],()=>(n(),()=>{}));if(r===void 0||typeof r.dispose!="function")return()=>{};let o=r.dispose.bind(r);return()=>{o()}}catch{return()=>{}}}}function Jc(e){try{return typeof e.get?.("workspaces")?.list?.getSnapshot!="function"?!1:typeof e.get?.("uiWorkspace")?.startSession=="function"}catch{return!1}}var Qt;function Li(e){let t=e.locale.bind(pt);Qt?.();let n=e.locale.register(pt,{zh:ar,en:sr});Qt=n;let r=Jr(typeof document>"u"?void 0:document),o=fr(e),i=Mi(e),a=Ai(e),s=ro(e,()=>no(e.workbench)),m=Ir({store:Rr(i),t});e.slots.inject(dn,()=>e.slots.register({name:dn,id:gr,order:30,locale:pt},m));let u=e.workbench;if(u!=null){let g=Pi(e),y=Ci({workbench:u,version:u.version,t,remote:i,reference:a,referenceSourceAvailable:()=>s.available,workspaces:g,compare:{strings:Si(t),load:Ut}});e.slots.inject(ln,()=>e.slots.register({name:ln,id:Ae,order:110,label:()=>t("tab.label"),locale:pt},y))}return()=>{r(),o(),s.dispose(),n(),Qt===n&&(Qt=void 0)}}var Ii={groupChanges:ht,formatCommitDetail:Dt,createJump:Gt,computeWindow:Bt},Hi={name:"dsh-git-explorer",inject:Ti,apply:Li,__test:Ii},Xc=Hi;

    // Hand the loader's `require` to the module's `boot` export.
    if (typeof module.exports.boot === "function") module.exports.boot(require);
    return module.exports.default ?? module.exports;
  }
});
