/**
 * Every string the panel says, in one place and in two languages.
 *
 * The host is bilingual, so the panel is too; but the copy is a plain lookup
 * rather than a locale bundle because nothing here is contributed to another
 * surface. A missing translation would be a runtime hole, so the table is typed
 * as a total `Copy` and both languages must fill every field.
 */

import type { ActionCategory } from "./catalog.ts";
import type { BuiltinPanelMode } from "./panel-state.ts";

export interface FooterHint {
  readonly move: string;
  readonly accept: string;
  readonly back: string;
  readonly close: string;
  /** Only shown where the arrows move through directories (navigate mode). */
  readonly tree?: string;
  /** Only shown where a file can be handed to the file workbench. */
  readonly reveal?: string;
  /** Only shown where a file can be opened as a tab of the right column. */
  readonly sidebar?: string;
  /** Only shown on a scope row in switch mode: the heavier confirm skips the list. */
  readonly first?: string;
}

export interface Copy {
  /** Dialog accessible name. */
  readonly title: string;
  readonly placeholder: Record<BuiltinPanelMode, string>;
  readonly empty: Record<BuiltinPanelMode, string>;
  readonly loading: string;
  readonly noResults: string;
  readonly failed: string;
  readonly directory: string;
  readonly groupBuiltin: string;
  readonly groupCommands: string;
  readonly groupShortcuts: string;
  readonly groupFilesystem: string;
  readonly groupCommits: string;
  readonly groupWorkspaces: string;
  readonly groupSessions: string;
  readonly allSessions: string;
  readonly allSessionsDetail: string;
  readonly ungrouped: string;
  /** The two fixed rows at the bottom of the switch mode's lists. */
  readonly newSession: string;
  readonly archivedSessions: string;
  /** Calendar-day bucket headers for the archive view. */
  readonly bucketToday: string;
  readonly bucketYesterday: string;
  readonly bucketWeek: string;
  readonly bucketMonth: string;
  readonly bucketOlder: string;
  /** Hint on an archived row: Enter restores and opens it. */
  readonly restoreHint: string;
  readonly sessionsCount: (count: number) => string;
  readonly running: string;
  readonly needsInput: string;
  readonly modeNames: Record<BuiltinPanelMode, string>;
  readonly modeDescriptions: Record<BuiltinPanelMode, string>;
  readonly footer: FooterHint;
  /** The actions a file or directory result row's context menu offers. */
  readonly rowMenu: {
    readonly title: string;
    readonly insertPath: string;
    readonly reveal: string;
    readonly sidebar: string;
    readonly copyPath: string;
    readonly enterDirectory: string;
  };
  readonly noticeRevealUnfocused: string;
  readonly noticeOpenedBySystem: string;
  readonly noticeOpenUnavailable: string;
  readonly noticePathUnavailable: string;
  readonly noticeSidebarUnavailable: string;
  readonly noticeSidebarOpenFailed: string;
  /** Said when a symlink was followed, naming the file that actually opened. */
  readonly noticeOpenedLink: (real: string) => string;
  /** The header badge's tooltip: where the file really lives, and the link used. */
  readonly linkTitle: (real: string, link?: string) => string;
  readonly noticeGitPanelMissing: string;
  readonly noticeNoSession: string;
  readonly noticeInsertFailed: string;
  /** The copy row's only failure: the browser refused or has no clipboard. */
  readonly noticeCopyFailed: string;
  readonly noticeExecuted: (name: string, text: string | undefined) => string;
  readonly noticeExecuteFailed: (name: string, text: string | undefined) => string;
  readonly noticeWorkspaceEmpty: string;
  readonly noticeClaimFailed: (keys: string) => string;
  /** The quit row's armed wording: what a second Enter will do, plainly. */
  readonly confirmQuit: string;
  /** Human age for a session's last update, given the elapsed milliseconds. */
  readonly age: (elapsed: number) => string;
  /** Category word prefixed to every catalogue row label. */
  readonly categoryNames: Readonly<Record<ActionCategory, string>>;
  /** Action text by catalogue id; the row label is `${category}：${action}`. */
  readonly actionLabels: Readonly<Record<string, string>>;
  /** Notices the catalogue actions surface when they land or fail. */
  readonly actions: {
    readonly needsCwd: string;
    readonly noSessionSurface: string;
    readonly seatUnavailable: string;
    readonly sessionBusy: string;
    readonly sessionIdCopied: string;
    readonly sessionIdCopyFailed: string;
    readonly sessionIdNoSession: string;
    readonly forked: (title: string) => string;
    readonly pinned: (pinned: boolean) => string;
    readonly restored: (title: string) => string;
    /** Restored on the host but the open hand-off failed. */
    readonly restoreOpenFailed: string;
    /** The unarchive write itself failed; the session stays archived. */
    readonly restoreFailed: (code: string | undefined) => string;
    readonly themeSwitched: (dark: boolean) => string;
    /** The host combination offers no `appExit`, so the quit cannot run. */
    readonly shutdownUnavailable: string;
    /** The host was asked to quit and did not confirm it. */
    readonly shutdownFailed: string;
    /** The browser refused the navigation, so the old bundle is still on screen. */
    readonly reloadFailed: string;
    readonly failed: (what: string, code: string | undefined) => string;
  };
}

const ZH: Copy = {
  title: "命令面板",
  placeholder: {
    navigate: "搜索文件，回车写入路径（> 切指令）",
    command: "搜索已注册的指令，回车执行",
    switch: "搜索工作区或会话（> 切指令）",
    recent: "搜索近期对话",
  },
  empty: {
    navigate: "没有可导航的文件",
    command: "没有可用的指令",
    switch: "还没有工作区",
    recent: "还没有对话",
  },
  loading: "读取中",
  noResults: "没有匹配的结果",
  failed: "读取失败",
  directory: "目录",
  groupBuiltin: "面板",
  groupCommands: "指令",
  groupShortcuts: "快捷键",
  groupFilesystem: "文件系统",
  groupCommits: "提交",
  groupWorkspaces: "工作区",
  groupSessions: "会话",
  allSessions: "全部会话",
  allSessionsDetail: "跨工作区搜索会话",
  ungrouped: "未分组",
  newSession: "新会话",
  archivedSessions: "已归档会话",
  bucketToday: "今天",
  bucketYesterday: "昨天",
  bucketWeek: "七天内",
  bucketMonth: "三十天内",
  bucketOlder: "更早",
  restoreHint: "↵ 恢复并打开",
  sessionsCount: count => `${count} 个会话`,
  running: "运行中",
  needsInput: "需要参数",
  modeNames: { navigate: "文件导航", command: "指令", switch: "切换", recent: "近期对话" },
  modeDescriptions: {
    navigate: "把文件的绝对路径写进输入框",
    command: "搜索并执行已注册的指令",
    switch: "先选工作区，再选会话",
    recent: "平铺近期对话，置顶优先",
  },
  footer: {
    move: "↑↓ 移动",
    accept: "↵ 确认",
    back: "esc 返回",
    close: "esc 关闭",
    tree: "←→ 上下层",
    reveal: "⌘↵ 文件面板",
    sidebar: "⇧↵ 侧边栏",
    first: "⌘↵ 首个会话",
  },
  rowMenu: {
    title: "行操作",
    insertPath: "插入路径到输入框",
    reveal: "打开文件面板",
    sidebar: "右侧栏预览",
    copyPath: "复制路径",
    enterDirectory: "进入目录",
  },
  noticeRevealUnfocused: "已切到文件面板；这个宿主没把定位能力交给插件，请手动打开该文件",
  noticeOpenedBySystem: "已用系统默认应用打开",
  noticeOpenUnavailable: "文件面板不可用，用系统默认应用打开也失败了",
  noticePathUnavailable: "路径不可用，无法打开",
  noticeSidebarUnavailable: "这个宿主没有可用的右侧栏，无法在侧边栏打开",
  noticeSidebarOpenFailed: "右侧栏没有能打开这个文件的类型",
  noticeOpenedLink: real => `已打开链接指向的文件：${real}`,
  linkTitle: (real, link) => (link === undefined ? `符号链接，真实路径 ${real}` : `${link} → 真实路径 ${real}`),
  noticeGitPanelMissing: "Git 面板未安装，无法查看提交详情",
  noticeNoSession: "当前没有打开的会话，无法写入输入框",
  noticeInsertFailed: "输入框正忙，稍后重试",
  noticeCopyFailed: "复制路径失败，剪贴板不可用",
  noticeExecuted: (name, text) => (text === undefined || text === "" ? `已执行 /${name}` : `/${name}：${text}`),
  noticeExecuteFailed: (name, text) => `/${name} 执行失败${text === undefined || text === "" ? "" : `：${text}`}`,
  noticeWorkspaceEmpty: "这个工作区还没有会话",
  noticeClaimFailed: keys => `快捷键 ${keys} 已被占用，可在设置 → 快捷键里改绑`,
  confirmQuit: "再按一次回车关闭 DSH：正在运行的任务会被打断，应用不会自动重新打开",
  categoryNames: { panel: "面板", workspace: "工作区", session: "会话", navigate: "导航", view: "视图" },
  actionLabels: {
    "panel.navigate": "文件导航",
    "panel.commands": "指令",
    "panel.switch": "切换",
    "panel.recent": "近期对话",
    "panel.reload": "重载页面",
    "app.quit": "关闭 DSH",
    "workspace.add": "打开新工作区",
    "session.newInWorkspace": "在当前工作区创建新会话",
    "session.newUngrouped": "创建未分组新会话",
    "session.copyId": "复制当前会话 Session ID",
    "session.rename": "重命名当前会话",
    "session.archive": "归档当前会话",
    "session.fork": "Fork 当前会话",
    "session.cancel": "中断当前回复",
    "session.pin": "置顶或取消置顶当前会话",
    "navigate.plugins": "打开插件页面",
    "navigate.settings": "打开设置",
    "navigate.shortcuts": "打开快捷键参考",
    "view.sidebar": "显示或隐藏侧栏",
    "view.files": "打开文件树",
    "view.terminal": "新建终端",
    "view.browser": "打开浏览器面板",
    "view.theme": "切换亮暗主题",
  },
  actions: {
    needsCwd: "当前会话没有工作目录，无法创建未分组会话",
    noSessionSurface: "右侧栏需要屏幕上有会话",
    seatUnavailable: "宿主的这个入口当前不可达",
    sessionBusy: "会话还在运行，先中断回复或稍后再归档",
    sessionIdCopied: "已复制当前会话 Session ID",
    sessionIdCopyFailed: "复制 Session ID 失败，请检查剪贴板权限",
    sessionIdNoSession: "当前没有打开的会话，无法复制 Session ID",
    forked: title => `已 Fork 到新会话「${title}」`,
    pinned: pinned => (pinned ? "已置顶当前会话" : "已取消置顶"),
    restored: title => `已恢复「${title}」`,
    restoreOpenFailed: "已恢复该会话，但打开失败；请从侧栏进入",
    restoreFailed: code => `恢复会话失败${code === undefined || code === "" ? "" : `：${code}`}`,
    themeSwitched: dark => (dark ? "已切到深色主题" : "已切到浅色主题"),
    shutdownUnavailable: "当前宿主组合没有关闭能力，无法退出 DSH",
    shutdownFailed: "退出请求没有得到宿主确认，DSH 仍在运行",
    reloadFailed: "页面重载没有生效，浏览器拒绝了这次导航",
    failed: (what, code) => `${what}失败${code === undefined || code === "" ? "" : `：${code}`}`,
  },
  age: elapsed => {
    const minutes = Math.floor(elapsed / 60_000);
    if (minutes < 1) return "刚刚";
    if (minutes < 60) return `${minutes} 分钟`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} 小时`;
    return `${Math.floor(hours / 24)} 天`;
  },
};

const EN: Copy = {
  title: "Command Panel",
  placeholder: {
    navigate: "Search files; Enter writes the path (> for commands)",
    command: "Search registered commands; Enter runs one",
    switch: "Search workspaces or sessions (> for commands)",
    recent: "Search recent sessions",
  },
  empty: {
    navigate: "No files to navigate",
    command: "No commands available",
    switch: "No workspaces yet",
    recent: "No sessions yet",
  },
  loading: "Loading",
  noResults: "No matching result",
  failed: "Read failed",
  directory: "dir",
  groupBuiltin: "Panel",
  groupCommands: "Commands",
  groupShortcuts: "Shortcuts",
  groupFilesystem: "Filesystem",
  groupCommits: "Commits",
  groupWorkspaces: "Workspaces",
  groupSessions: "Sessions",
  allSessions: "All sessions",
  allSessionsDetail: "Search sessions across workspaces",
  ungrouped: "Ungrouped",
  newSession: "New session",
  archivedSessions: "Archived sessions",
  bucketToday: "Today",
  bucketYesterday: "Yesterday",
  bucketWeek: "This week",
  bucketMonth: "This month",
  bucketOlder: "Earlier",
  restoreHint: "↵ restore",
  sessionsCount: count => `${count} session${count === 1 ? "" : "s"}`,
  running: "running",
  needsInput: "takes input",
  modeNames: { navigate: "Files", command: "Commands", switch: "Switch", recent: "Recent" },
  modeDescriptions: {
    navigate: "Insert a file's absolute path into the composer",
    command: "Search and run a registered command",
    switch: "Pick a workspace, then a session",
    recent: "A flat list of conversations by last use, pinned first",
  },
  footer: {
    move: "↑↓ move",
    accept: "↵ select",
    back: "esc back",
    close: "esc close",
    tree: "←→ up/down a level",
    reveal: "⌘↵ file panel",
    sidebar: "⇧↵ sidebar",
    first: "⌘↵ newest session",
  },
  rowMenu: {
    title: "Row actions",
    insertPath: "Insert path into the composer",
    reveal: "Open in the file panel",
    sidebar: "Preview in the right column",
    copyPath: "Copy path",
    enterDirectory: "Enter directory",
  },
  noticeRevealUnfocused: "Switched to the file panel; this host hands out no focus capability, so open the file there",
  noticeOpenedBySystem: "Opened with the system default application",
  noticeOpenUnavailable: "No file panel, and the system application failed to open it",
  noticePathUnavailable: "Path unavailable; cannot open it",
  noticeSidebarUnavailable: "This host has no right column, so the file cannot open in the sidebar",
  noticeSidebarOpenFailed: "No tab type in the right column opens this file",
  noticeOpenedLink: real => `Opened the file the link points at: ${real}`,
  linkTitle: (real, link) => (link === undefined ? `Symlink; real path ${real}` : `${link} → real path ${real}`),
  noticeGitPanelMissing: "The Git panel is not installed, so the commit cannot be shown",
  noticeNoSession: "No open session, so there is no composer to write to",
  noticeInsertFailed: "The composer is busy; try again",
  noticeCopyFailed: "Could not copy the path; the clipboard is unavailable",
  noticeExecuted: (name, text) => (text === undefined || text === "" ? `Ran /${name}` : `/${name}: ${text}`),
  noticeExecuteFailed: (name, text) => `/${name} failed${text === undefined || text === "" ? "" : `: ${text}`}`,
  noticeWorkspaceEmpty: "This workspace has no sessions yet",
  noticeClaimFailed: keys => `${keys} is taken; rebind it in Settings → Shortcuts`,
  confirmQuit: "Press Enter again to quit DSH: running tasks will be interrupted, and the app will not reopen",
  categoryNames: { panel: "Panel", workspace: "Workspace", session: "Session", navigate: "Go", view: "View" },
  actionLabels: {
    "panel.navigate": "Files",
    "panel.commands": "Commands",
    "panel.switch": "Switch",
    "panel.recent": "Recent",
    "panel.reload": "Reload this page",
    "app.quit": "Quit DSH",
    "workspace.add": "Open new workspace",
    "session.newInWorkspace": "New session in this workspace",
    "session.newUngrouped": "New ungrouped session",
    "session.copyId": "Copy current session ID",
    "session.rename": "Rename this session",
    "session.archive": "Archive this session",
    "session.fork": "Fork this session",
    "session.cancel": "Stop the current reply",
    "session.pin": "Pin or unpin this session",
    "navigate.plugins": "Open the Plugins page",
    "navigate.settings": "Open Settings",
    "navigate.shortcuts": "Open the keyboard reference",
    "view.sidebar": "Show or hide the sidebar",
    "view.files": "Open the file tree",
    "view.terminal": "New terminal",
    "view.browser": "Open the browser panel",
    "view.theme": "Toggle light and dark theme",
  },
  actions: {
    needsCwd: "This session has no working directory, so an ungrouped session cannot be created",
    noSessionSurface: "The right column needs a session on screen",
    seatUnavailable: "That host surface is not reachable right now",
    sessionBusy: "The session is still running; stop the reply or archive later",
    sessionIdCopied: "Copied the current session ID",
    sessionIdCopyFailed: "Could not copy the session ID; check clipboard permissions",
    sessionIdNoSession: "No session is open, so its ID cannot be copied",
    forked: title => `Forked into “${title}”`,
    pinned: pinned => (pinned ? "Pinned this session" : "Unpinned this session"),
    restored: title => `Restored “${title}”`,
    restoreOpenFailed: "The session was restored, but opening it failed; use the sidebar",
    restoreFailed: code => `Restore failed${code === undefined || code === "" ? "" : `: ${code}`}`,
    themeSwitched: dark => (dark ? "Switched to the dark theme" : "Switched to the light theme"),
    shutdownUnavailable: "This host combination has no shutdown capability, so DSH cannot be quit",
    shutdownFailed: "The quit request was not confirmed by the host; DSH is still running",
    reloadFailed: "The page did not reload; the browser refused the navigation",
    failed: (what, code) => `${what} failed${code === undefined || code === "" ? "" : `: ${code}`}`,
  },
  age: elapsed => {
    const minutes = Math.floor(elapsed / 60_000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    return `${Math.floor(hours / 24)}d`;
  },
};

/**
 * The copy table for one active locale.
 *
 * @param active - the host's active locale id (for example `zh-CN`).
 * @returns the Chinese table unless the locale is clearly English.
 */
export function copyFor(active: string): Copy {
  return active.toLowerCase().startsWith("en") ? EN : ZH;
}
