/**
 * Session-header repo-tasks action.
 *
 * Icon choice: `IconPlayOutlineRegular` from the primitives kit. The jobs
 * list uses the layers glyph because it lists background tasks; this control
 * starts runnable workspace scripts, so the play glyph separates the two
 * semantics (run vs. monitor). The recommended circle/rocket variants do not
 * exist in the installed primitives, and play is the closest exported match.
 *
 * Interaction contract mirrors the jobs header list: non-touch hover opens
 * after 150ms and closes 120ms after leaving both trigger and portal, click
 * pins and focuses the search input (hover-open keeps focus where it was),
 * ArrowDown opens and focuses the search input, Escape and outside pointer
 * dismiss, Tab bridges the portaled list back to the trigger, the 460px
 * container breakpoint hides the count, and a running row's stop is a
 * two-press affordance with a 3-second confirm window.
 */
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactElement } from "react";
import { createPortal } from "react-dom";
import {
  IconChevronDownOutlineRegular,
  IconCloseOutlineRegular,
  IconPlayOutlineRegular,
  IconSearchOutlineRegular,
  MenuSurface,
  StateDot,
  Tooltip,
  useDismissOnOutsidePointer,
} from "@deepseek-ai/dsh-client-ui-primitives";
// No `import type {} from the host conversation client`: the SlotMap
// augmentation ships in the host's d.ts, which skipLibCheck keeps out of
// this program, so pulling it resolves PropsRuntime to never. Owner props
// are hand-written instead, same self-sufficient discipline as the
// testboard/arch/fs-explorer entries.
import type { TranslateNS } from "@deepseek-ai/dsh-client-ui-slots";

import type { OutputResponse, RepoTask, RosterResponse, ScriptsResponse } from "../shared.ts";
import type { RepoTasksApi } from "./api.ts";
import { NS } from "./locales.ts";
import { classes as css, ensureActionStyles, SCOPE_ATTRIBUTE } from "./styles.ts";
import {
  FOCUSABLE,
  Highlight,
  KILL_ARM_MS,
  KILL_FAILED_MS,
  ScriptItem,
  TaskItem,
  isLive,
  orderedTasks,
  type KillState,
} from "./task-row.tsx";
import { triggerLabel } from "./trigger-label.ts";
import {
  buildPackageTree,
  filterLocalScripts,
  nodeLabel,
  readCollapsed,
  splitLocalPackage,
  writeCollapsed,
  type FlatPackage,
  type PackageNode,
} from "./tree.ts";
import { countScripts, filterTree, normalizeQuery } from "./search.ts";
import { isPinned, readPinned, togglePin, writePinned, type PinnedRef } from "./pinned.ts";

/** Registration-side business face for the repo-tasks action. */
export interface RepoTasksInjected {
  /** The five host routes as one fetch face. */
  api: RepoTasksApi;
}

/** Owner props the host passes to a `conversation.session.header.actions` entry. */
export interface RepoTasksActionProps {
  /** The bound session's id; the header actions slot is session-scoped. */
  readonly sessionId?: string;
  /** The namespace translator the slot registry binds from `locale: NS`. */
  readonly t: TranslateNS<typeof NS>;
  /** The injected data face (five host routes behind one api object). */
  readonly api: RepoTasksApi;
}

/** Roster poll cadence while the page is visible, popover open or closed. */
const ROSTER_POLL_MS = 2_000;

/** Output poll cadence while a row's panel is expanded. */
const OUTPUT_POLL_MS = 2_000;

/** Stable empty list so a workspace without tasks keeps one array identity. */
const NO_TASKS: readonly RepoTask[] = [];

/** Stable empty list so the tree memo does not re-run before scripts land. */
const NO_PACKAGES: readonly FlatPackage[] = [];

/**
 * The synthetic package path the host uses for local tasks. Rows in the local
 * section start through this coordinate, but it is never rendered as a badge:
 * the section header already says where they come from.
 */
const LOCAL_PKG_PATH = ".dsh";

/** One expanded task's accumulated output and its byte cursor. */
interface OutputBuffer {
  text: string;
  cursor: number;
}

/** Read one task's poll cursor without forcing the poll effect to re-arm. */
function cursorOf(outputs: ReadonlyMap<string, OutputBuffer>, taskId: string): number {
  return outputs.get(taskId)?.cursor ?? 0;
}

type MenuMode = "closed" | "hover" | "pinned";

/**
 * Session-header entry point for this session's repo tasks. The trigger reads
 * the workspace's runnable-script total with a running suffix, and the roster
 * poll runs from mount (not from open) so a session switch refreshes the
 * count without a hover. Opening the popover re-fetches the script snapshot;
 * live tasks lead the list, settled tasks fold under their count with a
 * client-side clear, and each workspace package group lists its scripts with
 * a command preview and a start button that a running task replaces.
 * @param props - runtime slot currency, the namespace translator, the api face.
 * @returns the trigger and its portaled popover list, or null without a session.
 */
export function RepoTasksAction({ sessionId, api, t }: RepoTasksActionProps): ReactElement | null {
  const activityId = useId();
  const [scripts, setScripts] = useState<ScriptsResponse | undefined>(undefined);
  const [tasks, setTasks] = useState<readonly RepoTask[]>(NO_TASKS);
  const [workspace, setWorkspace] = useState<string | undefined>(undefined);
  const [outputs, setOutputs] = useState<ReadonlyMap<string, OutputBuffer>>(() => new Map());
  // The poll closure reads the cursor through this mirror so the effect does
  // not re-arm on every appended chunk; assignment is idempotent per render.
  const outputsRef = useRef(outputs);
  outputsRef.current = outputs;
  // Output polls for the expanded row must stay strictly serial: a slow
  // answer (longer than the 2s interval) would otherwise be re-issued with
  // the same cursor and appended twice. The flag lives at component level
  // so the interval and the immediate call share one guard, and each effect
  // re-arm resets it: the previous arm's in-flight answer is cancelled by
  // the cleanup and can never land, so it must not keep future arms waiting.
  const outputInflightRef = useRef(false);
  const [menuState, setMenuState] = useState<{ sessionId: string | undefined; mode: MenuMode }>({ sessionId, mode: "closed" });
  const hoverOpenTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  if (menuState.sessionId !== sessionId) setMenuState({ sessionId, mode: "closed" });
  const [expandedKey, setExpandedKey] = useState<string | undefined>(undefined);
  const [now, setNow] = useState(() => Date.now());
  // Settled-section fold: an explicit user toggle wins; before one, the tail
  // folds only while live work exists (a settled-only list opens expanded).
  const [settledOpen, setSettledOpen] = useState<boolean | undefined>(undefined);
  // Rows the user cleared from the settled tail (client-side hide only; the
  // registry keeps its records and a later settlement reappears normally).
  const [clearedKeys, setClearedKeys] = useState<ReadonlySet<string>>(() => new Set());
  // Tree fold state, remembered per workspace in localStorage; re-read when
  // the resolved workspace changes so two repos never share one memory.
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(() => new Set());
  // Live search query over the runnable tree; cleared on close and on session
  // switch so a reopened panel starts from the full list.
  const [query, setQuery] = useState("");
  // Pinned script coordinates, remembered per workspace like the fold state.
  const [pinned, setPinned] = useState<readonly PinnedRef[]>([]);
  // One stop affordance advances at a time: arming a row disarms any other.
  const [killPhase, setKillPhase] = useState<{ key: string; state: Exclude<KillState, "idle"> } | undefined>(undefined);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const open = menuState.mode !== "closed";
  const liveRows = useMemo(() => orderedTasks(tasks).filter(isLive), [tasks]);
  const settledRows = useMemo(
    () => orderedTasks(tasks).filter((task) => !isLive(task) && !clearedKeys.has(task.id)),
    [tasks, clearedKeys],
  );
  const settledExpanded = settledOpen ?? liveRows.length === 0;
  const totalScripts = useMemo(
    () => (scripts !== undefined && scripts.ok
      ? scripts.packages.reduce((sum, pkg) => sum + pkg.scripts.length, 0)
      : undefined),
    [scripts],
  );
  const countLabel = triggerLabel(totalScripts, liveRows.length, t);

  // The stylesheet is owned by this plugin and installed at apply time; the
  // call here only guards stories that mount the component without apply.
  useEffect(() => { ensureActionStyles(); }, []);

  const cancelHover = useCallback((): void => {
    clearTimeout(hoverOpenTimer.current);
    clearTimeout(hoverCloseTimer.current);
    hoverOpenTimer.current = undefined;
    hoverCloseTimer.current = undefined;
  }, []);

  const changeOpen = useCallback((next: boolean): void => {
    cancelHover();
    if (next) setNow(Date.now());
    else setQuery("");
    setMenuState({ sessionId, mode: next ? "pinned" : "closed" });
  }, [cancelHover, sessionId]);

  // CSS owns the compact breakpoint; read its result only for pointer gestures.
  const allowsHoverOpen = (): boolean =>
    countRef.current !== null && getComputedStyle(countRef.current).display !== "none";

  const hoverEnter = (event: PointerEvent<HTMLElement>): void => {
    if (event.pointerType === "touch") return;
    cancelHover();
    if (open || !allowsHoverOpen()) return;
    hoverOpenTimer.current = setTimeout(() => {
      hoverOpenTimer.current = undefined;
      if (!allowsHoverOpen()) return;
      setNow(Date.now());
      setMenuState({ sessionId, mode: "hover" });
    }, 150);
  };

  const hoverLeave = (event: PointerEvent<HTMLElement>): void => {
    if (event.pointerType === "touch") return;
    cancelHover();
    if (!open || menuState.mode === "pinned") return;
    hoverCloseTimer.current = setTimeout(() => {
      hoverCloseTimer.current = undefined;
      setMenuState({ sessionId, mode: "closed" });
    }, 120);
  };

  // Timers belong to this mounted session and cannot survive a disappearing trigger.
  useEffect(() => cancelHover, [cancelHover, sessionId]);

  // Every data slot is scoped to one session: switching conversations must not
  // flash the previous session's roster or workspaces while the first answers
  // land. The popover itself closes through the render-phase menuState reset.
  useEffect(() => {
    setScripts(undefined);
    setTasks(NO_TASKS);
    setWorkspace(undefined);
    setOutputs(new Map());
    setExpandedKey(undefined);
    setClearedKeys(new Set());
    setKillPhase(undefined);
    setQuery("");
  }, [sessionId]);

  useEffect(() => {
    setCollapsed(workspace === undefined ? new Set() : readCollapsed(workspace));
    setPinned(workspace === undefined ? [] : readPinned(workspace));
  }, [workspace]);

  const anchorName = `--dsh-repo-tasks-${useId().replaceAll(":", "")}`;
  useDismissOnOutsidePointer(rootRef, open, changeOpen, menuRef);
  // Hover does not move focus; Escape must also work from the rest of the page.
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: globalThis.KeyboardEvent): void => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      changeOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    return () => { document.removeEventListener("keydown", dismiss); };
  }, [open, changeOpen]);

  // Runnable scripts: fetched on mount and again on every open, so a popover
  // opened long after mount does not list stale package scripts. The effect
  // runs on mount (open closed) and re-runs on each open transition. Without
  // a session there is no workspace to enumerate, so the fetch stays out.
  useEffect(() => {
    if (sessionId === undefined) return;
    let cancelled = false;
    void api.scripts(sessionId).then((answer) => {
      if (cancelled || answer === undefined) return;
      setScripts(answer);
      if (answer.ok) setWorkspace(answer.workspace);
    });
    return () => { cancelled = true; };
  }, [open, sessionId, api]);

  // Roster poll runs from mount, open or closed: the closed trigger's running
  // suffix must stay live, and a session switch must refresh without a hover.
  // One immediate read, then every 2s while the page is visible; unmount or a
  // workspace change releases the interval.
  useEffect(() => {
    if (workspace === undefined) return;
    let cancelled = false;
    const poll = async (): Promise<void> => {
      if (document.visibilityState !== "visible") return;
      const answer: RosterResponse | undefined = await api.roster(workspace);
      if (cancelled || answer === undefined || !answer.ok) return;
      setTasks(answer.tasks);
      setWorkspace(answer.workspace);
    };
    void poll();
    const timer = setInterval(() => { void poll(); }, ROSTER_POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [workspace, api]);

  // The clock only runs while an open list is showing something that moves.
  useEffect(() => {
    if (!open || liveRows.length === 0) return;
    setNow(Date.now());
    const timer = setInterval(() => { setNow(Date.now()) }, 1_000);
    return () => { clearInterval(timer) };
  }, [open, liveRows.length]);

  // Output follows visibility: the expanded row's panel polls its log slice
  // and stops on collapse, unmount, or popover close.
  const expandedTask =
    expandedKey !== undefined ? tasks.find((task) => task.id === expandedKey) : undefined;
  useEffect(() => {
    if (!open || expandedTask === undefined || workspace === undefined) return;
    const taskId = expandedTask.id;
    let cancelled = false;
    outputInflightRef.current = false;
    const poll = async (): Promise<void> => {
      if (outputInflightRef.current) return;
      outputInflightRef.current = true;
      try {
        const answer: OutputResponse | undefined = await api.output(workspace, taskId, cursorOf(outputsRef.current, taskId));
        if (cancelled || answer === undefined || !answer.ok) return;
        // logBytes 是「已读到位置」：截断时停在 chunk 尾，读完时是文件
        // 总大小。cursor 只认它，所以空 slice 加不变读数即「无新增」，
        // 有 chunk 时也只追加一次。
        setOutputs((current) => {
          const previous = current.get(taskId);
          const next = new Map(current);
          next.set(taskId, { text: (previous?.text ?? "") + answer.chunk, cursor: answer.logBytes });
          return next;
        });
      } finally {
        outputInflightRef.current = false;
      }
    };
    void poll();
    const timer = setInterval(() => { void poll(); }, OUTPUT_POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [open, expandedTask, workspace, api]);

  // An expanded row that left the list (cleared or reaped) folds its panel.
  useEffect(() => {
    if (expandedKey !== undefined && !tasks.some((task) => task.id === expandedKey)) {
      setExpandedKey(undefined);
    }
  }, [tasks, expandedKey]);

  // An armed stop disarms on a timer, and a failed one clears its hint; the
  // pending phase instead waits for the roster to flip the row's status.
  useEffect(() => {
    if (killPhase === undefined || killPhase.state === "pending") return;
    const timer = setTimeout(
      () => { setKillPhase(undefined); },
      killPhase.state === "armed" ? KILL_ARM_MS : KILL_FAILED_MS,
    );
    return () => { clearTimeout(timer) };
  }, [killPhase]);

  // A phase whose row stopped being killable has no button to describe any more.
  useEffect(() => {
    if (killPhase !== undefined
      && !tasks.some((task) => task.id === killPhase.key && task.status === "running")) {
      setKillPhase(undefined);
    }
  }, [tasks, killPhase]);

  const pressStart = (pkgPath: string, script: string): void => {
    if (workspace === undefined) return;
    void api.start({ workspace, pkgPath, script }).then(async (answer) => {
      if (answer?.ok !== true) return;
      const roster = await api.roster(workspace);
      if (roster?.ok === true) setTasks(roster.tasks);
    });
  };

  const pressKill = (task: RepoTask): void => {
    const key = task.id;
    if (killPhase?.key !== key || killPhase.state !== "armed") {
      setKillPhase({ key, state: "armed" });
      return;
    }
    if (workspace === undefined) return;
    setKillPhase({ key, state: "pending" });
    void api.stop({ workspace, taskId: key }).then((answer) => {
      // An admitted stop stays pending: the roster poll flips the row to
      // `stopping`, which removes the button and clears the phase through
      // the killable-set effect above.
      setKillPhase((current) =>
        current?.key === key && answer?.ok !== true ? { key, state: "failed" } : current);
    });
  };

  const clearSettled = (): void => {
    setClearedKeys((current) => {
      const next = new Set(current);
      for (const task of settledRows) next.add(task.id);
      return next;
    });
    if (expandedKey !== undefined && settledRows.some((task) => task.id === expandedKey)) {
      setExpandedKey(undefined);
    }
  };

  // The portaled list sits at the end of the document, so Tab is bridged to
  // keep the in-place order: the trigger leads into the list, and leaving
  // either end of the list returns to the trigger's position in the page.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const trigger = triggerRef.current;
    if (event.key === "Escape") {
      // The search input consumes Esc to clear a non-empty query first.
      if (event.defaultPrevented) return;
      event.preventDefault();
      changeOpen(false);
      trigger?.focus();
      return;
    }
    if (!open) return;
    const menu = menuRef.current;
    if (event.key !== "Tab" || trigger === null || menu === null) return;
    const focusable = [...menu.querySelectorAll<HTMLElement>(FOCUSABLE)];
    if (event.target === trigger) {
      if (event.shiftKey) return;
      event.preventDefault();
      focusable[0]?.focus();
    } else if (event.shiftKey ? event.target === focusable[0] : event.target === focusable.at(-1)) {
      if (event.shiftKey) event.preventDefault();
      trigger.focus();
    }
  };

  const workspaceKnown = workspace !== undefined;
  const scriptPackages = scripts !== undefined && scripts.ok ? scripts.packages : NO_PACKAGES;
  // The synthetic local package is rendered as its own section, not as a tree
  // branch: it belongs to no directory, and its `.dsh` path would show up as a
  // package the user never created.
  const { local: localPackage, packages: treePackages } = useMemo(
    () => splitLocalPackage(scriptPackages),
    [scriptPackages],
  );
  const localTasks = scripts !== undefined && scripts.ok ? scripts.localTasks : undefined;
  const liveByScript = useMemo(() => {
    const map = new Map<string, RepoTask>();
    for (const task of liveRows) map.set(`${task.pkgPath}\n${task.script}`, task);
    return map;
  }, [liveRows]);
  const liveByPkg = useMemo(() => {
    const map = new Map<string, number>();
    for (const task of liveRows) map.set(task.pkgPath, (map.get(task.pkgPath) ?? 0) + 1);
    return map;
  }, [liveRows]);
  const packageTree = useMemo(() => buildPackageTree(treePackages), [treePackages]);
  const searching = normalizeQuery(query) !== "";
  const filteredTree = useMemo(() => filterTree(packageTree, query), [packageTree, query]);
  const visibleLocalScripts = useMemo(() => filterLocalScripts(localPackage, query), [localPackage, query]);
  const matchCount = useMemo(
    () => countScripts(filteredTree) + visibleLocalScripts.length,
    [filteredTree, visibleLocalScripts],
  );
  // A local section exists whenever the file has usable tasks or a reason it
  // could not be used. Both cases own a header, so the empty state below must
  // not also claim the workspace has nothing to run.
  const hasLocalSection = localTasks?.state === "invalid" || visibleLocalScripts.length > 0;
  const scriptByPath = useMemo(() => {
    const map = new Map<string, FlatPackage>();
    for (const pkg of scriptPackages) map.set(pkg.pkgPath, pkg);
    return map;
  }, [scriptPackages]);
  // Pinned rows re-resolve against the live enumeration; a removed script
  // stays visible as stale (start disabled) until the user unpins it.
  const pinnedRows = useMemo(() => {
    const q = normalizeQuery(query);
    return pinned
      .map((ref) => {
        const entry = scriptByPath.get(ref.pkgPath)?.scripts.find((s) => s.script === ref.script);
        return { ref, entry };
      })
      .filter(({ ref, entry }) => {
        if (q === "") return true;
        return ref.pkgPath.toLowerCase().includes(q)
          || ref.script.toLowerCase().includes(q)
          || (entry !== undefined && entry.command.toLowerCase().includes(q));
      });
  }, [pinned, scriptByPath, query]);

  // The header-actions slot is session-scoped, so a mounted entry always
  // carries a sessionId; the prop stays optional only because hand-written
  // structural props cannot assert host behaviour. Rendering null beats
  // firing session routes with an undefined key.
  if (sessionId === undefined) return null;

  const scriptKey = (pkgPath: string, script: string): string => `${pkgPath}\n${script}`;

  const taskItem = (task: RepoTask) => (
    <TaskItem
      key={task.id}
      task={task}
      expanded={expandedKey === task.id}
      now={now}
      output={outputs.get(task.id)?.text}
      onToggle={() => {
        setExpandedKey((current) => (current === task.id ? undefined : task.id));
      }}
      {...task.status === "running"
        ? { kill: { state: killPhase?.key === task.id ? killPhase.state : "idle" as const, onPress: () => { pressKill(task) } } }
        : {}}
      t={t}
    />
  );

  const toggleNode = (pkgPath: string): void => {
    if (workspace === undefined) return;
    const next = new Set(collapsed);
    if (next.has(pkgPath)) next.delete(pkgPath);
    else next.add(pkgPath);
    setCollapsed(next);
    writeCollapsed(workspace, next);
  };

  const pressPin = (ref: PinnedRef): void => {
    if (workspace === undefined) return;
    const next = togglePin(pinned, ref);
    setPinned(next);
    writePinned(workspace, next);
  };

  const runningIn = (node: PackageNode): number =>
    (liveByPkg.get(node.pkgPath) ?? 0) + node.children.reduce((sum, child) => sum + runningIn(child), 0);

  const scriptItem = (pkgPath: string, entry: { script: string; command: string }, pathBadge?: string) => (
    <ScriptItem
      key={scriptKey(pkgPath, entry.script)}
      pkgPath={pkgPath}
      script={entry.script}
      command={entry.command}
      running={liveByScript.get(scriptKey(pkgPath, entry.script))}
      now={now}
      onStart={() => { pressStart(pkgPath, entry.script); }}
      t={t}
      query={query}
      pathBadge={pathBadge}
      pin={{ pinned: isPinned(pinned, { pkgPath, script: entry.script }), onToggle: () => { pressPin({ pkgPath, script: entry.script }); } }}
    />
  );

  // The runnable section is a repo/submodule/subpackage tree: each node folds
  // its scripts and nested packages together, and the fold state persists per
  // workspace. The root node carries the workspace directory name.
  const renderPackageNode = (node: PackageNode): ReactElement => {
    // Searching force-expands every branch so matches are never hidden by a
    // remembered fold; the fold state itself is left untouched.
    const folded = searching ? false : collapsed.has(node.pkgPath);
    const label = nodeLabel(node, workspace ?? "");
    const running = runningIn(node);
    return (
      <li key={`tree:${node.pkgPath}`} className={css.treeNode}>
        <button
          type="button"
          className={css.treeHeader}
          aria-expanded={!folded}
          aria-label={t("tree.toggleAria", { label })}
          title={node.pkgPath}
          onClick={() => { toggleNode(node.pkgPath); }}
        >
          <IconChevronDownOutlineRegular
            size={12}
            className={folded ? css.sectionChevron : `${css.sectionChevron} ${css.sectionChevronOpen}`}
          />
          <span className={css.treeLabel}><Highlight text={label} query={query} /></span>
          {node.kind === "submodule" ? <span className={css.treeBadge}>{t("tree.submodule")}</span> : null}
          {running > 0 ? <span className={css.treeRunning}>{t("tree.running", { count: running })}</span> : null}
        </button>
        {!folded ? (
          <ul className={css.treeChildren}>
            {node.scripts.map((entry) => scriptItem(node.pkgPath, entry))}
            {node.children.map(renderPackageNode)}
          </ul>
        ) : null}
      </li>
    );
  };

  return (
    <div ref={rootRef} data-repo-tasks style={{ anchorName }} onKeyDown={onKeyDown}>
      <Tooltip label={countLabel} disabled={open} delayMs={500} portal side="bottom">
        <button
          ref={triggerRef}
          type="button"
          className={css.trigger}
          aria-expanded={open}
          aria-label={countLabel}
          aria-describedby={liveRows.length > 0 ? activityId : undefined}
          onPointerEnter={hoverEnter}
          onPointerLeave={hoverLeave}
          onClick={() => {
            const willOpen = !open || (allowsHoverOpen() && menuState.mode !== "pinned");
            changeOpen(willOpen);
            // Click-open lands focus in the search box so typing filters
            // immediately. Hover-open deliberately does not steal focus, and
            // clicks inside the surface must keep focus on the row control
            // they hit, so only this trigger path focuses.
            if (willOpen) queueMicrotask(() => { searchRef.current?.focus(); });
          }}
          onKeyDown={(event) => {
            if (event.key !== "ArrowDown") return;
            event.preventDefault();
            changeOpen(true);
            queueMicrotask(() => { menuRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus() });
          }}
        >
          <span className={css.activitySlot} aria-hidden>
            <IconPlayOutlineRegular size={14} className={liveRows.length > 0 ? css.compactIcon : undefined} />
            {liveRows.length > 0 && <StateDot state="ongoing" className={css.textModeActivity} />}
          </span>
          <span ref={countRef} className={css.count}>{countLabel}</span>
        </button>
      </Tooltip>
      {liveRows.length > 0 && <span id={activityId} hidden>{t("section.live")}</span>}
      {open
        ? createPortal(
          <MenuSurface
            ref={menuRef}
            className={css.menu}
            // The portal breaks the ancestor chain to the wrapper that owns
            // the scope attribute, and every stylesheet rule is scoped under
            // that attribute, so the portaled surface must carry it itself or
            // no popover rule (.menu positioning/size/shadow included) would
            // ever match it.
            {...{ [SCOPE_ATTRIBUTE]: "" }}
            style={{ positionAnchor: anchorName }}
            onPointerEnter={hoverEnter}
            onPointerLeave={hoverLeave}
            onPointerDownCapture={() => { changeOpen(true) }}
            onFocusCapture={() => { changeOpen(true) }}
          >
            {!workspaceKnown ? (
              <div className={css.empty}>{t("empty.noWorkspace")}</div>
            ) : (
              <>
                <div className={css.searchRow}>
                  <IconSearchOutlineRegular size={12} className={css.searchIcon} />
                  <input
                    ref={searchRef}
                    className={css.searchInput}
                    type="text"
                    value={query}
                    placeholder={t("search.placeholder")}
                    aria-label={t("search.placeholder")}
                    onChange={(event) => { setQuery(event.target.value); }}
                    onKeyDown={(event) => {
                      // Esc clears a non-empty query first; a second Esc (or an
                      // empty query) falls through to close the popover.
                      if (event.key === "Escape" && query !== "") {
                        event.preventDefault();
                        event.stopPropagation();
                        setQuery("");
                      }
                    }}
                  />
                  {searching ? <span className={css.searchCount}>{t("search.count", { count: matchCount })}</span> : null}
                  {query !== "" ? (
                    <button
                      type="button"
                      className={css.searchClear}
                      aria-label={t("search.clearAria")}
                      title={t("search.clearAria")}
                      onClick={() => { setQuery(""); }}
                    >
                      <IconCloseOutlineRegular size={10} />
                    </button>
                  ) : null}
                </div>
                <ul className={css.menuBody} aria-label={t("list.aria")}>
                {liveRows.length > 0 ? (
                  <li className={css.sectionHeader} aria-hidden="true">{t("section.live")}</li>
                ) : null}
                {liveRows.map(taskItem)}
                {settledRows.length > 0 ? (
                  <li className={css.sectionHeader}>
                    <button
                      type="button"
                      className={css.sectionToggle}
                      aria-expanded={settledExpanded}
                      onClick={() => { setSettledOpen(!settledExpanded) }}
                    >
                      <IconChevronDownOutlineRegular
                        size={12}
                        className={settledExpanded ? `${css.sectionChevron} ${css.sectionChevronOpen}` : css.sectionChevron}
                      />
                      {t("section.settledCount", { count: settledRows.length })}
                    </button>
                    <button type="button" className={css.sectionClear} onClick={clearSettled}>
                      {t("section.clear")}
                    </button>
                  </li>
                ) : null}
                {settledExpanded ? settledRows.map(taskItem) : null}
                {hasLocalSection ? (
                  <li className={css.sectionHeader} aria-hidden="true">{t("local.section")}</li>
                ) : null}
                {localTasks?.state === "invalid" ? (
                  <li className={css.localError}>
                    <span>{t("local.errorHint")}</span>
                    {localTasks.message !== undefined ? `: ${localTasks.message}` : null}
                  </li>
                ) : null}
                {visibleLocalScripts.map((entry) => scriptItem(LOCAL_PKG_PATH, entry, undefined))}
                {pinnedRows.length > 0 ? (
                  <li className={css.sectionHeader} aria-hidden="true">{t("pin.section")}</li>
                ) : null}
                {pinnedRows.map(({ ref, entry }) =>
                  entry !== undefined
                    ? scriptItem(ref.pkgPath, entry, ref.pkgPath === "." ? undefined : ref.pkgPath)
                    : (
                      <ScriptItem
                        key={scriptKey(ref.pkgPath, ref.script)}
                        pkgPath={ref.pkgPath}
                        script={ref.script}
                        command=""
                        running={undefined}
                        now={now}
                        onStart={() => {}}
                        t={t}
                        query={query}
                        stale
                        pathBadge={ref.pkgPath === "." ? undefined : ref.pkgPath}
                        pin={{ pinned: true, onToggle: () => { pressPin(ref); } }}
                      />
                    ),
                )}
                {filteredTree !== undefined ? (
                  <li className={css.sectionHeader} aria-hidden="true">{t("section.available")}</li>
                ) : null}
                {filteredTree !== undefined ? renderPackageNode(filteredTree) : null}
                {searching && filteredTree === undefined && pinnedRows.length === 0 && liveRows.length === 0 && settledRows.length === 0 && !hasLocalSection ? (
                  <li className={css.empty}>{t("search.empty")}</li>
                ) : null}
                {!searching && scriptPackages.length === 0 && pinned.length === 0 && liveRows.length === 0 && settledRows.length === 0 && !hasLocalSection ? (
                  <li className={css.empty}>{t("empty.noScripts")}</li>
                ) : null}
                </ul>
              </>
            )}
          </MenuSurface>,
          document.body,
        )
        : null}
    </div>
  );
}
