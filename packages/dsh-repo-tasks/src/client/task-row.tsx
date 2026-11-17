/**
 * One roster row of the repo-tasks list: state dot, label, status detail,
 * ticking duration, the two-press stop affordance on running rows, and the
 * embedded terminal panel when the row is expanded. Split out of the action
 * component so the component owns popover mechanics and the row owns its own
 * rendering; both follow the jobs header list row shape.
 */
import { useMemo, type ReactElement } from "react";
import {
  IconChevronDownOutlineRegular,
  IconPinFillRegular,
  IconPinOutlineRegular,
  IconStopFillRegular,
  StateDot,
  TerminalBlock,
  type StateDotState,
  type TerminalBlockLabels,
} from "@deepseek-ai/dsh-client-ui-primitives";
import type { TranslateNS } from "@deepseek-ai/dsh-client-ui-slots";

import type { RepoTask, TaskStatus } from "../shared.ts";
import { NS } from "./locales.ts";
import { highlightSegments } from "./search.ts";
import { classes as css } from "./styles.ts";

/** Keyboard-reachable controls follow document order inside the panel. */
const FOCUSABLE = 'button:not(:disabled), input:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])';

/** How long an armed stop waits for its confirming press before disarming. */
export const KILL_ARM_MS = 3_000;

/** How long a failed stop keeps its hint before the button resets. */
export const KILL_FAILED_MS = 4_000;

/** Two-press stop affordance state, one per row key. */
export type KillState = "idle" | "armed" | "pending" | "failed";

/** Present on running rows: the stop button state and its press handler. */
export interface KillFace {
  state: KillState;
  onPress: () => void;
}

/** Whether the row is still live: its duration ticks and its stop exists. */
export function isLive(task: RepoTask): boolean {
  return task.status === "running" || task.status === "stopping";
}

/** Status marker semantics: stopping shares the attention color (ended on request). */
export function dotState(status: TaskStatus): StateDotState {
  switch (status) {
    case "running":
      return "ongoing";
    case "stopping":
      return "warning";
    case "finished":
      return "done";
    case "failed":
      return "error";
  }
}

export function statusLabel(status: TaskStatus, t: TranslateNS<typeof NS>): string {
  switch (status) {
    case "running":
      return t("status.running");
    case "stopping":
      return t("status.stopping");
    case "finished":
      return t("status.finished");
    case "failed":
      return t("status.failed");
  }
}

/**
 * Elapsed time in at most two adjacent units. Hours is the widest unit; a
 * header task that outlives an hour is already exceptional, and growing a
 * day/month vocabulary no producer reaches would buy nothing.
 */
export function formatDuration(elapsedMs: number, t: TranslateNS<typeof NS>): string {
  const total = Math.max(0, Math.floor(elapsedMs / 1_000));
  const seconds = total % 60;
  const minutes = Math.floor(total / 60) % 60;
  const hours = Math.floor(total / 3_600);
  if (hours > 0) return t("duration.hours", { hours, minutes });
  if (minutes > 0) return t("duration.minutes", { minutes, seconds });
  return t("duration.seconds", { seconds });
}

/** Localized display copy for the embedded terminal panel. */
export function terminalLabels(t: TranslateNS<typeof NS>): TerminalBlockLabels {
  return {
    commandLine: (line) => t("terminal.commandLine", { n: line }),
    signal: (signal) => t("terminal.signal", { signal }),
    exitCode: (code) => t("terminal.exitCode", { code }),
    noExitCode: t("terminal.noExitCode"),
    running: t("terminal.running"),
    failed: t("terminal.failed"),
    done: t("terminal.done"),
    copy: t("terminal.copy"),
    copied: t("terminal.copied"),
    noOutput: t("terminal.noOutput"),
    collapseAria: t("terminal.collapseAria"),
    collapse: t("terminal.collapse"),
    expandAria: (hidden) => t("terminal.expandAria", { n: hidden }),
    expand: (hidden) => t("terminal.expand", { n: hidden }),
  };
}

/** The row label: workspace-relative package path plus script name. */
export function labelOf(task: RepoTask): string {
  return task.pkgPath === "." ? task.script : `${task.pkgPath}: ${task.script}`;
}


/**
 * Render text with every query match wrapped in a highlight mark. With no
 * query (or no match) it renders the plain text, so callers can wrap labels
 * unconditionally without branching on search state.
 */
export function Highlight({ text, query }: { text: string; query: string }): ReactElement {
  const segments = highlightSegments(text, query);
  return (
    <>
      {segments.map((segment, index) =>
        segment.hit
          ? <mark key={index} className={css.hit}>{segment.text}</mark>
          : <span key={index}>{segment.text}</span>,
      )}
    </>
  );
}

/** Live rows first in start order, then settled rows newest-first. */
export function orderedTasks(tasks: readonly RepoTask[]): RepoTask[] {
  return [...tasks].sort((left, right) => {
    const liveLeft = isLive(left);
    if (liveLeft !== isLive(right)) return liveLeft ? -1 : 1;
    if (liveLeft) return left.startedAt - right.startedAt;
    const finished = (right.finishedAt ?? right.startedAt) - (left.finishedAt ?? left.startedAt);
    return finished !== 0 ? finished : left.startedAt - right.startedAt;
  });
}

/**
 * One roster row plus, when expanded, its live output panel. The copy button
 * copies the command, not the output, and the panel scrolls inside a fixed
 * height instead of folding its middle lines.
 */
export function TaskItem({ task, expanded, now, output, onToggle, kill, t }: {
  task: RepoTask;
  expanded: boolean;
  /** Clock sample live rows derive their running duration from. */
  now: number;
  /** Accumulated output text for this task, polled by the parent. */
  output: string | undefined;
  onToggle: () => void;
  kill?: KillFace;
  t: TranslateNS<typeof NS>;
}): ReactElement {
  const live = isLive(task);
  const labels = useMemo(() => terminalLabels(t), [t]);
  const label = labelOf(task);
  const elapsed = live ? now - task.startedAt : (task.finishedAt ?? task.startedAt) - task.startedAt;
  const duration = formatDuration(elapsed, t);
  const status = statusLabel(task.status, t);
  const detail = task.exitCode !== null ? `${status} · ${t("detail.exitCode", { code: task.exitCode })}` : status;
  const killTitle =
    kill === undefined
      ? undefined
      : kill.state === "armed"
        ? t("kill.confirm")
        : kill.state === "failed"
          ? t("kill.failed")
          : t("row.stop", { label });
  const durationCell = (
    <span
      className={css.duration}
      title={t(live ? "duration.title.live" : "duration.title.done", { duration })}
    >
      {duration}
    </span>
  );
  return (
    <li className={css.item}>
      <div className={live ? `${css.rowLine} ${css.rowLineLive}` : css.rowLine}>
        <button
          type="button"
          className={live ? css.row : `${css.row} ${css.rowSettled}`}
          aria-expanded={expanded}
          aria-label={t(expanded ? "output.collapseAria" : "output.expandAria", { label })}
          onClick={onToggle}
        >
          <StateDot state={dotState(task.status)} className={css.rowDot} />
          <span className={css.main}>
            <span className={css.primary}>
              <span className={css.label} title={label}>{label}</span>
            </span>
            <span className={css.secondary}>
              {task.pkgPath !== "." ? <span className={css.kind}>{task.pkgPath}</span> : null}
              <span className={css.status} title={detail}>{detail}</span>
              {durationCell}
            </span>
          </span>
          <span className={css.chevronBox}>
            <IconChevronDownOutlineRegular
              size={12}
              className={expanded ? `${css.chevron} ${css.chevronOpen}` : css.chevron}
            />
          </span>
        </button>
        {kill !== undefined ? (
          <button
            type="button"
            className={
              kill.state === "armed"
                ? `${css.stop} ${css.stopArmed}`
                : kill.state === "failed"
                  ? `${css.stop} ${css.stopFailed}`
                  : css.stop
            }
            data-kill-state={kill.state}
            disabled={kill.state === "pending"}
            aria-label={killTitle}
            title={killTitle}
            onClick={kill.onPress}
          >
            <IconStopFillRegular size={10} />
            {/* The armed press must be legible without hover: the button
                widens into a labeled confirm pill instead of a tint only. */}
            {kill.state === "armed" ? <span className={css.stopLabel}>{t("kill.confirm")}</span> : null}
          </button>
        ) : null}
      </div>
      {expanded ? (
        <div className={css.panel}>
          <TerminalBlock
            command={task.command}
            output={output ?? ""}
            running={live}
            copyText={task.command}
            // The row above the panel already carries the state dot.
            runStateDot={false}
            // The panel scrolls its output (a stylesheet height cap) instead
            // of collapsing the middle.
            maxLines={Number.POSITIVE_INFINITY}
            labels={labels}
          />
        </div>
      ) : null}
    </li>
  );
}

/** Re-exported so the action file shares one FOCUSABLE definition. */
export { FOCUSABLE };

/**
 * One runnable script row: script name, one-line command preview, and either
 * a start button or, when the same script already has a live task, that
 * task's state dot with its ticking duration. The whole row is inert (no
 * toggle), so it renders as a static row body.
 */
export function ScriptItem({ pkgPath, script, command, running, now, onStart, t, query = "", pin, pathBadge, stale = false }: {
  pkgPath: string;
  script: string;
  command: string;
  /** The live task already running this exact script, when one exists. */
  running: RepoTask | undefined;
  now: number;
  onStart: () => void;
  t: TranslateNS<typeof NS>;
  /** Active search query; matches in name/command are highlighted. */
  query?: string;
  /** Pin affordance; omitted where pinning does not apply. */
  pin?: { pinned: boolean; onToggle: () => void };
  /** Package path badge for rows shown out of tree context (pinned section). */
  pathBadge?: string;
  /** A pinned script the package no longer declares: start is disabled. */
  stale?: boolean;
}): ReactElement {
  const label = pkgPath === "." ? script : `${pkgPath}: ${script}`;
  const pinTitle = pin === undefined ? undefined : t(pin.pinned ? "pin.unpinAria" : "pin.pinAria", { label });
  return (
    <li className={css.item}>
      <div className={css.rowLine}>
        <div className={`${css.row} ${css.rowStatic}`}>
          <span className={css.main}>
            <span className={css.primary}>
              {pathBadge !== undefined ? <span className={css.kind} title={pathBadge}>{pathBadge}</span> : null}
              <span className={css.label} title={label}><Highlight text={script} query={query} /></span>
            </span>
            <span className={css.secondary}>
              <span className={css.command} title={command}><Highlight text={command} query={query} /></span>
              {stale ? <span className={css.kind}>{t("pin.stale")}</span> : null}
            </span>
          </span>
          {pin !== undefined ? (
            <button
              type="button"
              className={pin.pinned ? `${css.pin} ${css.pinActive}` : css.pin}
              aria-label={pinTitle}
              title={pinTitle}
              aria-pressed={pin.pinned}
              onClick={pin.onToggle}
            >
              {pin.pinned ? <IconPinFillRegular size={11} /> : <IconPinOutlineRegular size={11} />}
            </button>
          ) : null}
          {running !== undefined ? (
            <>
              <StateDot state="ongoing" className={css.rowDot} />
              <span
                className={css.duration}
                title={t("duration.title.live", { duration: formatDuration(now - running.startedAt, t) })}
              >
                {formatDuration(now - running.startedAt, t)}
              </span>
            </>
          ) : (
            <button
              type="button"
              className={css.start}
              aria-label={`${t("row.start")} ${label}`}
              disabled={stale}
              onClick={onStart}
            >
              {t("row.start")}
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
