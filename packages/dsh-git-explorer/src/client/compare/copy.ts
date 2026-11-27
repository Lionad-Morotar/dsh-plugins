/**
 * The comparison surface's strings, keyed by locale.
 *
 * Only chrome lives here. The surface renders a range comparison, and that data
 * is never translated; these keys are the labels, the two tab names, the reading
 * words, the seven status words and one sentence per error code.
 *
 * The keys carry the `compare.` prefix and are merged into this package's single
 * locale namespace rather than registered as a second one: the shell binds one
 * dictionary per plugin, and the panel's own chrome and this surface's chrome are
 * read through the same `t`. Both dictionaries must carry the same key set, which
 * `test/compare-entry-wiring.test.ts` asserts.
 *
 * Placeholders are `{name}` and are filled by `fill` in `model.ts`. A sentence
 * that needs a value keeps it in the template rather than concatenating in the
 * view, so a language that puts the value first can say so.
 */
export const COMPARE_ZH: Record<string, string> = {
  "compare.tabTitle": "分支对比",

  // Header
  "compare.repoFallback": "未知仓库",
  "compare.baseLabel": "base",
  "compare.headLabel": "head",
  "compare.swap": "交换",
  "compare.refresh": "重新读取",

  // Tabs
  "compare.tabCommits": "提交",
  "compare.tabFiles": "文件",
  "compare.collapseSidebar": "收起清单",
  "compare.expandSidebar": "展开清单",

  // Summary
  "compare.ahead": "领先 {count}",
  "compare.behind": "落后 {count}",
  "compare.filesCount": "{count} 文件",
  "compare.commitsTruncated": "提交列表已截断",

  // Churn labels, shown in place of line counts
  "compare.markBinary": "二进制",
  "compare.markUnknown": "未知",

  // Status words, for the row's accessible name
  "compare.statusAdded": "新增",
  "compare.statusModified": "修改",
  "compare.statusDeleted": "删除",
  "compare.statusRenamed": "重命名",
  "compare.statusCopied": "复制",
  "compare.statusTypeChanged": "类型变更",
  "compare.statusUnknown": "未知",

  // States
  "compare.loading": "加载中",
  "compare.empty": "选择会话后加载对比",
  "compare.emptyHint": "对比视图会在这里按区间铺开两个端点之间的改动。",
  "compare.noDifference": "两个 ref 之间没有差异",

  // Detail panel
  "compare.detailEmpty": "选择左侧一行查看详情",
  "compare.detailTruncated": "已截断",
  "compare.detailBinary": "二进制文件 {size}",
  "compare.detailUnknownSize": "未知大小",
  "compare.commitHash": "提交",
  "compare.commitAuthor": "作者",
  "compare.commitDate": "日期",
  "compare.commitSubject": "标题",
  "compare.commitRefs": "引用",
  "compare.commitFiles": "改动 {count} 个文件",
  "compare.commitRoot": "初始提交没有父提交，无法显示差异",
  "compare.commitEmpty": "这个提交没有改动",
  "compare.openInFiles": "在文件面板打开",
  "compare.openInGit": "在 Git 面板打开",
  "compare.exit": "返回历史",

  // One sentence per error code
  "compare.errorNotARepo": "这个目录不是 git 仓库",
  "compare.errorInvalidRef": "该 ref 不存在",
  "compare.errorNoMergeBase": "两个 ref 没有共同祖先",
  "compare.errorNoSession": "会话没有工作区",
  "compare.errorTooLarge": "内容太大，无法完整读取",
  "compare.errorUnreadable": "读取失败",
  "compare.errorBadRequest": "无法读取该区间",
  "compare.errorUnknown": "读取对比时出错",
};

export const COMPARE_EN: Record<string, string> = {
  "compare.tabTitle": "Branch Compare",

  // Header
  "compare.repoFallback": "Unknown repository",
  "compare.baseLabel": "base",
  "compare.headLabel": "head",
  "compare.swap": "Swap",
  "compare.refresh": "Refresh",

  // Tabs
  "compare.tabCommits": "Commits",
  "compare.tabFiles": "Files",
  "compare.collapseSidebar": "Collapse the list",
  "compare.expandSidebar": "Expand the list",

  // Summary
  "compare.ahead": "{count} ahead",
  "compare.behind": "{count} behind",
  "compare.filesCount": "{count} files",
  "compare.commitsTruncated": "The commit list was truncated",

  // Churn labels, shown in place of line counts
  "compare.markBinary": "binary",
  "compare.markUnknown": "unknown",

  // Status words, for the row's accessible name
  "compare.statusAdded": "added",
  "compare.statusModified": "modified",
  "compare.statusDeleted": "deleted",
  "compare.statusRenamed": "renamed",
  "compare.statusCopied": "copied",
  "compare.statusTypeChanged": "type changed",
  "compare.statusUnknown": "unknown",

  // States
  "compare.loading": "Loading",
  "compare.empty": "Select a session to load the comparison",
  "compare.emptyHint": "The comparison view lays the changes between the two ends out here.",
  "compare.noDifference": "These two refs have no difference",

  // Detail panel
  "compare.detailEmpty": "Pick a row on the left to see its detail",
  "compare.detailTruncated": "Truncated",
  "compare.detailBinary": "Binary file, {size}",
  "compare.detailUnknownSize": "size unknown",
  "compare.commitHash": "Commit",
  "compare.commitAuthor": "Author",
  "compare.commitDate": "Date",
  "compare.commitSubject": "Subject",
  "compare.commitRefs": "Refs",
  "compare.commitFiles": "{count} changed files",
  "compare.commitRoot": "This is the root commit; there is no parent to diff against",
  "compare.commitEmpty": "This commit changed no files",
  "compare.openInFiles": "Open in the file panel",
  "compare.openInGit": "Open in the Git panel",
  "compare.exit": "Back to history",

  // One sentence per error code
  "compare.errorNotARepo": "This directory is not a git repository",
  "compare.errorInvalidRef": "That ref does not exist",
  "compare.errorNoMergeBase": "These two refs share no commit",
  "compare.errorNoSession": "This session has no workspace",
  "compare.errorTooLarge": "The content is too large to read in full",
  "compare.errorUnreadable": "The read failed",
  "compare.errorBadRequest": "That range cannot be read",
  "compare.errorUnknown": "Something went wrong reading the comparison",
};
