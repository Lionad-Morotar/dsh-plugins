/**
 * `repoTasks` namespace dictionaries.
 *
 * zh is the key-set source of truth; en is key-identical. The copy mirrors the
 * jobs header list where the surface is the same (durations, terminal block,
 * two-press stop), and names the two repo-task sections (live roster vs
 * runnable scripts) in their own words.
 */

/** Dictionary namespace owned by this plugin. */
export const NS = "repoTasks";

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  "count.loading": "仓库任务",
  "count.total.one": "{count} 个仓库任务",
  "count.total.other": "{count} 个仓库任务",
  "count.runningSuffix": "（{count} 运行中）",
  "list.aria": "仓库任务",
  "section.live": "进行中",
  "section.available": "可启动",
  "section.settledCount": "已结束 {count}",
  "section.clear": "清空",
  "empty.noWorkspace": "该会话没有关联工作区",
  "empty.noScripts": "这个工作区没有可启动的脚本",
  "row.start": "启动",
  "row.stop": "停止任务 {label}",
  "row.expandAria": "展开 {label} 的输出",
  "row.collapseAria": "收起 {label} 的输出",
  "kill.confirm": "再次点击确认停止",
  "kill.failed": "停止失败",
  "status.running": "运行中",
  "status.stopping": "正在停止",
  "status.finished": "已完成",
  "status.failed": "已失败",
  "detail.exitCode": "退出码 {code}",
  "duration.seconds": "{seconds}秒",
  "duration.minutes": "{minutes}分{seconds}秒",
  "duration.hours": "{hours}小时{minutes}分",
  "duration.title.live": "已运行 {duration}",
  "duration.title.done": "耗时 {duration}",
  "output.expandAria": "展开 {label} 的输出",
  "output.collapseAria": "收起 {label} 的输出",
  "terminal.commandLine": "命令第 {n} 行",
  "terminal.signal": "信号 {signal}",
  "terminal.exitCode": "退出码 {code}",
  "terminal.noExitCode": "未正常退出",
  "terminal.running": "运行中",
  "terminal.failed": "已失败",
  "terminal.done": "已完成",
  "terminal.copy": "复制",
  "terminal.copied": "已复制",
  "terminal.noOutput": "（无输出）",
  "terminal.collapse": "收起",
  "terminal.collapseAria": "收起输出",
  "terminal.expand": "展开其余 {n} 行",
  "terminal.expandAria": "展开被折叠的 {n} 行输出",
} as const;

/** English dictionary, key-identical to the Chinese source of truth. */
export const en: Record<RepoTasksKey, string> = {
  "count.loading": "Repo tasks",
  "count.total.one": "{count} repo task",
  "count.total.other": "{count} repo tasks",
  "count.runningSuffix": " ({count} running)",
  "list.aria": "Repo tasks",
  "section.live": "Running",
  "section.available": "Runnable",
  "section.settledCount": "Finished {count}",
  "section.clear": "Clear",
  "empty.noWorkspace": "This session has no associated workspace",
  "empty.noScripts": "This workspace has no runnable scripts",
  "row.start": "Start",
  "row.stop": "Stop task {label}",
  "row.expandAria": "Show output of {label}",
  "row.collapseAria": "Hide output of {label}",
  "kill.confirm": "Click again to confirm",
  "kill.failed": "Stop failed",
  "status.running": "running",
  "status.stopping": "stopping",
  "status.finished": "finished",
  "status.failed": "failed",
  "detail.exitCode": "exit {code}",
  "duration.seconds": "{seconds}s",
  "duration.minutes": "{minutes}m {seconds}s",
  "duration.hours": "{hours}h {minutes}m",
  "duration.title.live": "Running for {duration}",
  "duration.title.done": "Took {duration}",
  "output.expandAria": "Show output of {label}",
  "output.collapseAria": "Hide output of {label}",
  "terminal.commandLine": "Command line {n}",
  "terminal.signal": "signal {signal}",
  "terminal.exitCode": "exit {code}",
  "terminal.noExitCode": "no exit code",
  "terminal.running": "running",
  "terminal.failed": "failed",
  "terminal.done": "done",
  "terminal.copy": "Copy",
  "terminal.copied": "Copied",
  "terminal.noOutput": "(no output)",
  "terminal.collapse": "Collapse",
  "terminal.collapseAria": "Collapse output",
  "terminal.expand": "Show {n} more lines",
  "terminal.expandAria": "Expand {n} collapsed output lines",
};

/** Key domain of the `repoTasks` namespace (zh is the source of truth). */
export type RepoTasksKey = keyof typeof zh;
