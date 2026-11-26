/**
 * Host half.
 *
 * Four contributions. The `sessionCompaction` projection unit counts how often
 * this session's context was compressed; that figure cannot be derived from
 * anything the shell publishes — occupancy says how full the context is, never
 * how often it was rebuilt — so it is folded host-side over the session log and
 * shipped to the browser as a wire view. The `/better/api/skill-profile` route
 * answers one skill's parameter profile, because the hint it needs is dropped by
 * the host's own frontmatter parser and has to be re-read from SKILL.md. The
 * third is model-facing rather than browser-facing: `set_reasoning_effort` lets
 * the model read and change this session's reasoning effort, which is the only
 * way it can act on a level it was never told about. The fourth opens and
 * closes input source rounds on the composer's behalf, which only the host
 * process may do: the composer's menu lands the machine on a latin layout for
 * its duration, and the host remembers what the user was on and puts it back
 * when the menu closes (or when a sweep notices the round outlived its limit).
 * Everything else this package does stays in `dsh.client`.
 *
 * All four seams are reached through soft probes rather than a plugin-level
 * `inject`: on a host without the projection seam, the web server or the tool
 * registry the whole browser half (the picker search, the focus chord, the
 * attachment clipboard) must still mount, and a hard dependency would leave the
 * fiber pending instead. The tool probe is the one that matters most in
 * practice, because a headless composition has no `llm` and would otherwise take
 * the rest of the plugin down with it.
 */
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { promisify } from "node:util";

import { sessionCompactionProjection } from "./compaction.ts";
import { createSetEffortTool, type EffortLlmFace } from "./host/reasoning-effort.ts";
import {
  registerImagePathRoute,
  type AttachmentHostFace,
} from "./host/image-path-route.ts";
import { registerImeRoute } from "./host/ime-route.ts";
import { SERVICE_POLL_MS, SERVICE_WAIT_MS, whenService } from "./host/service-probe.ts";
import {
  createInputMethodRound,
  IME_TOGGLE_TIMEOUT_MS,
  type ImeRunner,
} from "./host/ime-switch.ts";
import { registerSkillProfileRoutes, type WebServerFace } from "./host/skill-profile-routes.ts";
import { readFrontmatterArgumentHint, readFrontmatterFields } from "./skill-profile.ts";
import type { SkillFrontmatter } from "./skill-profile.ts";
import { sessionSkillUsageProjection } from "./skill-usage.ts";

/** Loader row name; must match the id in `cordis.patch.yml`. */
export const name = "dsh-better";

/** Services the host half reads; none directly — the registry is probed. */
export const inject: string[] = [];

/** One registered projection unit, narrowed to what this half calls. */
interface ProjectionRegistryLike {
  register(definition: typeof sessionCompactionProjection | typeof sessionSkillUsageProjection): () => void;
}

/** The scope the `sessionProjections` soft probe hands back. */
interface ProjectionScopeLike {
  readonly sessionProjections: ProjectionRegistryLike;
  effect(callback: () => () => void, label?: string): void;
}

/** The host context this half needs. */
interface HostContextLike {
  effect(callback: () => () => void, label?: string): void;
  inject?<T>(dependencies: readonly string[], callback: (scope: T) => void): () => void;
  get?(name: string): unknown;
  logger?: { warn?(message: unknown): void };
}

/**
 * Install one surface, keeping a failure local to that surface.
 *
 * `apply` is a single fiber, so an uncaught throw inside it does not degrade one
 * feature — it marks the whole plugin failed and every other surface goes with it.
 * The host's own contract makes that reachable: registering a route that already
 * exists throws on purpose, and a reload can leave the previous generation's route
 * behind. Losing the compaction count to a duplicate IME route would be an absurd
 * trade, so each surface reports its own failure and the rest keep working.
 * @param ctx - host context, for the warning sink.
 * @param label - which surface failed, in the host's own words.
 * @param install - the registration to attempt.
 */
function installSurface(ctx: HostContextLike, label: string, install: () => void): void {
  try {
    install();
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    ctx.logger?.warn?.(`dsh-better: ${label} did not install: ${detail}`);
  }
}

/** Structural slice of the `tools` registry this half calls. */
interface ToolsFaceLike {
  register(definition: ReturnType<typeof createSetEffortTool>): () => void;
}

/** The scope the `tools` + `llm` soft probe hands back. */
interface EffortScopeLike {
  readonly tools: ToolsFaceLike;
  readonly llm: EffortLlmFace;
}

/**
 * Register this package's projection units.
 *
 * Both units ride the same registry, and each registration is wrapped in its own
 * `effect` on this plugin's fiber, so unloading the plugin takes both keys back
 * out of every snapshot instead of leaving values no one maintains.
 *
 * The registry hands back a callable disposer carrying promise members, which is
 * exactly what `effect` wants: the unit enters the live drive synchronously and
 * the same value releases it on teardown.
 * @param ctx - host context owning the effect lifetime.
 * @param registry - the projection registry.
 */
function registerProjection(ctx: HostContextLike, registry: ProjectionRegistryLike): void {
  installSurface(ctx, "sessionCompaction projection", () => {
    ctx.effect(
      () => registry.register(sessionCompactionProjection),
      "dsh-better: sessionCompaction projection",
    );
  });
  installSurface(ctx, "skillUsage projection", () => {
    ctx.effect(
      () => registry.register(sessionSkillUsageProjection),
      "dsh-better: skillUsage projection",
    );
  });
}

/**
 * Register the model-facing `set_reasoning_effort` tool.
 *
 * A host missing either service is left untouched rather than told about it: a
 * headless composition has no `llm`, and throwing would take the projections and
 * the whole browser half down with a tool that host could never have run.
 *
 * The wait is the same bounded `ctx.get` poll the projections and the routes use,
 * and not a nested `ctx.inject`: a tool that silently never registers is
 * indistinguishable from a model that never asks for it, which is the worst
 * failure shape available here.
 * @param ctx - host context.
 */
export function registerReasoningEffortTool(ctx: HostContextLike): void {
  const mount = (scope: EffortScopeLike): void => {
    ctx.effect(
      () => scope.tools.register(createSetEffortTool({ llm: scope.llm })),
      "dsh-better: set_reasoning_effort tool",
    );
  };

  if (typeof ctx.get !== "function") {
    // Hosts whose cordis predates `ctx.get` still have the nested-fiber form.
    ctx.inject?.<EffortScopeLike>(["tools", "llm"], mount);
    return;
  }

  ctx.effect(
    () =>
      whenService<EffortScopeLike>(() => {
        const tools = readService(ctx, "tools") as ToolsFaceLike | undefined;
        const llm = readService(ctx, "llm") as EffortLlmFace | undefined;
        if (tools === undefined || tools === null || llm === undefined || llm === null) return undefined;
        return { tools, llm };
      }, mount),
    "dsh-better: tools/llm wait",
  );
}

/**
 * Register the projection when the host has the seam.
 *
 * The registry is reached through `ctx.get` and a bounded wait rather than a
 * nested `ctx.inject` fiber. Both spellings are optional access, but only one of
 * them is the host's documented shape, and the nested fiber can stay pending
 * without ever running its body — silently, since nothing awaits it. When that
 * happens the count this package exists to show is simply never folded, and the
 * persisted projection checkpoint drops its row on the next write, so the
 * reading disappears for the whole session with no error anywhere.
 * @param ctx - host context.
 */
export function apply(ctx: HostContextLike): void {
  if (typeof ctx.get === "function") {
    ctx.effect(
      () =>
        whenService<ProjectionRegistryLike>(
          () => readService(ctx, "sessionProjections") as ProjectionRegistryLike | undefined,
          registry => registerProjection(ctx, registry),
        ),
      "dsh-better: sessionProjections wait",
    );
  } else {
    ctx.inject?.<ProjectionScopeLike>(["sessionProjections"], scope =>
      registerProjection(ctx, scope.sessionProjections),
    );
  }
  registerSkillProfile(ctx);
  registerImagePath(ctx);
  registerImeRound(ctx);
  registerReasoningEffortTool(ctx);
}

/**
 * What one skill's profile is built from, before `skillProfileOf` shapes it.
 *
 * `assists` is carried here rather than re-derived downstream: the frontmatter
 * scan already normalized it, and parsing it a second time would be a second
 * opinion about the same declaration.
 */
interface SkillProfileInputs {
  name: string;
  description?: string;
  path?: string;
  argumentHint?: string;
  metadata?: unknown;
  assists?: SkillFrontmatter["assists"];
}

/** Structural slice of the `skills` service this half calls. */
interface SkillsFace {  get(
    name: string,
    options?: { readonly cwd?: string },
  ): Promise<{
    readonly name: string;
    readonly description?: string;
    readonly path?: string;
    readonly metadata?: unknown;
  } | undefined>;
  /** Summaries carry `path` and `description` without loading bodies. */
  list(options?: { readonly cwd?: string }): Promise<readonly SkillSummaryLike[]>;
}

/** The subset of a skill summary this package reads. */
interface SkillSummaryLike {
  readonly name: string;
  readonly description?: string;
  readonly path?: string;
}

/** Structural slice of the `sessions` store (live session objects). */
interface SessionsFace {
  get(id: string): { readonly header?: { readonly cwd?: string } } | undefined;
}

/** Structural slice of `sessionPersistence`, read for sessions no longer live. */
interface SessionPersistenceFace {
  stat(id: string): Promise<{ readonly header?: { readonly cwd?: string } } | undefined>;
}

/** Read one service from the host context, tolerating a host without `get`. */
function readService(ctx: HostContextLike, name: string): unknown {
  return ctx.get?.(name);
}

/**
 * How often to re-read `webServer` while it is still absent, and how long to keep
 * trying.
 *
 * The desktop web app provides the server well inside the first second, so 250ms
 * is frequent enough to feel immediate without busy-looping a fiber. The 15s cap
 * is the stop condition for a host that never grows one at all (headless): the
 * same numbers `dsh-arch` arrived at for the same seam.
 */
export const WEB_SERVER_POLL_MS = SERVICE_POLL_MS;
export const WEB_SERVER_WAIT_MS = SERVICE_WAIT_MS;

/** What a `webServer` read may answer; the poll treats null as absent. */
export type WebServerProbeRead = WebServerFace | null | undefined;

/**
 * Call `mount` once `read` answers a web server, waiting a bounded time for it.
 *
 * A thin name for {@link whenService}: every seam in this package waits the same
 * way, and the route probes read better spelled with what they are waiting for.
 * @param read - reads the service from the calling scope.
 * @param mount - installs the route; called at most once.
 * @returns a disposer that stops the wait, safe to call after a successful mount.
 */
export function whenWebServer(
  read: () => WebServerProbeRead,
  mount: (webServer: WebServerFace) => void,
): () => void {
  return whenService(read, mount);
}

/**
 * Resolve a session's workspace directory.
 *
 * The live store is consulted first and persistence second, because a session
 * that is still open is the common case and its header is already in memory. A
 * closed session still renders, so persistence is worth the extra read; when
 * neither knows a cwd the caller falls back to the host's default.
 * @param ctx - host context.
 * @param sessionId - session to resolve.
 * @returns the cwd, or undefined when unknown.
 */
async function resolveSessionCwd(ctx: HostContextLike, sessionId: string): Promise<string | undefined> {
  const sessions = readService(ctx, "sessions") as SessionsFace | undefined;
  const live = sessions?.get(sessionId)?.header?.cwd;
  if (typeof live === "string" && live !== "") return live;
  const persistence = readService(ctx, "sessionPersistence") as SessionPersistenceFace | undefined;
  try {
    const persisted = (await persistence?.stat(sessionId))?.header?.cwd;
    if (typeof persisted === "string" && persisted !== "") return persisted;
  } catch {
    // Persistence may be mid-restart; an absent cwd is not an error here.
  }
  return undefined;
}

/**
 * Load one skill's profile inputs.
 *
 * `argument-hint` is a top-level frontmatter key, and the host's skill parser
 * keeps only `name`, `description`, `whenToUse` and the `metadata:` block, so no
 * skill API can return it. The file is therefore read a second time here. A read
 * that fails (skill removed between discovery and request, unreadable path) is
 * not an error: the profile simply carries no hint and the panel degrades to
 * showing the skill's name.
 * @param ctx - host context.
 * @param name - skill name.
 * @param cwd - session workspace, or undefined for the host default.
 * @returns the profile inputs, or undefined when the skill is unknown.
 */
async function loadSkillProfile(
  ctx: HostContextLike,
  name: string,
  cwd: string | undefined,
): Promise<SkillProfileInputs | undefined> {
  const skills = readService(ctx, "skills") as SkillsFace | undefined;
  if (skills === undefined) return undefined;

  // `list` rather than `get`: the summaries already carry `path` and
  // `description`, and — unlike a scoped `get` — a scope-less `list` reads the
  // global layer, which is where installed skills live. `get` needs the calling
  // agent's scope (`presets.serviceFor(agent, 'skills')`), and a plugin's root
  // context is not an agent, so the scoped registry is not reachable from here.
  const options = cwd === undefined ? undefined : { cwd };
  const summaries = await skills.list(options);
  const summary = summaries.find(entry => entry.name === name);
  if (summary === undefined) return undefined;

  const path = typeof summary.path === "string" && summary.path !== "" ? summary.path : undefined;
  let frontmatter: SkillFrontmatter = {};
  if (path !== undefined) {
    try {
      frontmatter = readFrontmatterFields(await readFile(path, "utf8"));
    } catch {
      frontmatter = {};
    }
  }

  const profile: SkillProfileInputs = { name: summary.name };
  if (typeof summary.description === "string" && summary.description !== "") {
    profile.description = summary.description;
  }
  if (path !== undefined) profile.path = path;
  if (frontmatter.argumentHint !== undefined) profile.argumentHint = frontmatter.argumentHint;
  if (frontmatter.metadata !== undefined) profile.metadata = frontmatter.metadata;
  if (frontmatter.assists !== undefined) profile.assists = frontmatter.assists;
  return profile;
}

/**
 * Build a profile by reading one SKILL.md at a path the client supplied.
 *
 * The host's registry is not usable for the user's own skills: a plugin's root
 * context has no agent scope, and a scope-less `list` sees only the bundled
 * skills. The client does hold the full catalogue (through `remote.skills`,
 * which the host serves with the right scope), and its summaries carry `path`,
 * so the file is read directly here instead of being looked up again.
 *
 * The name is re-checked against the frontmatter rather than trusted: the path
 * arrives from the browser, and a mismatched pair would label one skill's
 * parameters with another skill's name.
 * @param name - the skill the client asked for.
 * @param path - absolute SKILL.md path from the client's catalogue.
 * @returns the profile, or undefined when the file is unreadable or is another skill.
 */
async function readSkillProfileAt(
  name: string,
  path: string,
): Promise<SkillProfileInputs | undefined> {
  if (typeof path !== "string" || path === "") return undefined;
  let source: string;
  try {
    source = await readFile(path, "utf8");
  } catch {
    return undefined;
  }
  const frontmatter = readFrontmatterFields(source);
  // The path arrives from the browser; a mismatched pair would label one skill's
  // parameters with another skill's name, so the file has to confirm it.
  if (frontmatter.name !== undefined && frontmatter.name !== name) return undefined;
  const profile: SkillProfileInputs = {
    name,
    path,
  };
  if (frontmatter.argumentHint !== undefined) profile.argumentHint = frontmatter.argumentHint;
  if (frontmatter.metadata !== undefined) profile.metadata = frontmatter.metadata;
  if (frontmatter.assists !== undefined) profile.assists = frontmatter.assists;
  return profile;
}

/**
 * Read one workflow catalogue file.
 *
 * A missing file is the normal case for two of the three layers, so it resolves
 * undefined instead of throwing: the route treats an absent layer and an
 * unreadable one the same way, and only the merged result is ever reported.
 * @param path - absolute path of one `index.md`.
 * @returns the file's text, or undefined when it cannot be read.
 */
async function readCatalogText(path: string): Promise<string | undefined> {
  try {
    return await readFile(path, "utf8");
  } catch {
    return undefined;
  }
}

/**
 * Mount the skill-profile route once the host has a web server.
 *
 * A one-shot `ctx.get("webServer")` during `apply` misses the desktop
 * composition: this row activates before `@deepseek-ai/dsh-web-app` provides the
 * server, so the probe reads undefined and the route would never be registered.
 * That is not a cosmetic loss — the route is the panel's entire data plane, so
 * without it the panel can only show a skill's name and path.
 *
 * `ctx.inject` does not close the gap either. It re-checks the scope that
 * provided the service, and a loader row's scope does not inherit the root's
 * isolation table, so its own `ctx.get` never observes a service the root
 * provides (verified against cordis 4). `dsh-arch` reached the same conclusion
 * and polls its own scope; this follows it.
 *
 * The wait is bounded on purpose. A host that never grows a web server (headless)
 * must stop looking and stay alive, which is the same degraded outcome as a
 * one-shot miss: the projections and every client feature keep working.
 * @param ctx - host context.
 */
function registerSkillProfile(ctx: HostContextLike): void {
  const mount = (webServer: WebServerFace): void => {
    installSurface(ctx, "skill profile route", () => {
      ctx.effect(
        () =>
          registerSkillProfileRoutes(webServer, {
            loadSkill: (name, cwd) => loadSkillProfile(ctx, name, cwd),
            readSkillAt: (name, path) => readSkillProfileAt(name, path),
            resolveCwd: sessionId => resolveSessionCwd(ctx, sessionId),
            homeDir: () => homedir(),
            readCatalogText,
          }),
        "dsh-better: skill profile route",
      );
    });
  };

  // The poll rides this plugin's fiber, so unloading the plugin stops it even
  // while it is still waiting for a server that will never arrive.
  ctx.effect(
    () => whenWebServer(() => readService(ctx, "webServer") as WebServerProbeRead, mount),
    "dsh-better: webServer wait",
  );
}

/**
 * Mount the image-path route once the host has a web server.
 *
 * The browser half needs it for one decision: a message image has bytes and a
 * digest, never a path, so right-click → 引用路径 has to ask the host which
 * stored object those bytes are. It uses the same bounded `webServer` wait as
 * the skill route and for the same composition reason; a headless host simply
 * never grows the route and loses only that row.
 * @param ctx - host context.
 */
function registerImagePath(ctx: HostContextLike): void {
  const mount = (webServer: WebServerFace): void => {
    installSurface(ctx, "image path route", () => {
      ctx.effect(
        () =>
          registerImagePathRoute(webServer, {
            attachments: () => readService(ctx, "attachments") as AttachmentHostFace | undefined,
          }),
        "dsh-better: image path route",
      );
    });
  };

  ctx.effect(
    () => whenWebServer(() => readService(ctx, "webServer") as WebServerProbeRead, mount),
    "dsh-better: webServer wait for image path",
  );
}

/** Promisified at module scope so each request does not re-wrap the callback. */
const execFileAsync = promisify(execFile);

/** The one runner the ime route uses: real, time-boxed osascript processes. */
const imeRunner: ImeRunner = async (command, args) => {
  try {
    const { stdout } = await execFileAsync(command, args, {
      encoding: "utf8",
      timeout: IME_TOGGLE_TIMEOUT_MS,
    });
    return { ok: true, stdout };
  } catch {
    // Non-zero exit, a missing binary and the timeout all reject; each is the
    // same "command did not run" answer, which begin renders as 503 and end
    // leaves to the sweep to retry.
    return { ok: false, stdout: "" };
  }
};

/**
 * Mount the ime route once the host has a web server.
 *
 * The composer opens a round when its trigger menu opens and closes it when
 * the menu closes; the host half owns the one process that may read and
 * restore the system input source. A 1s sweep runs beside the route so a page
 * that opened a round and never closed it (crash, navigation, dropped
 * request) cannot keep the user off their own input method forever: once the
 * round has held past its limit the sweep restores silently. `unref` keeps
 * the timer from holding the host process open on its own, and the effect's
 * disposer stops the sweep and closes the round when the plugin unloads.
 *
 * Same bounded `webServer` wait as the sibling routes: the route arrives with
 * the server or not at all, and a host without one loses just this row.
 * @param ctx - host context.
 */
function registerImeRound(ctx: HostContextLike): void {
  const mount = (webServer: WebServerFace): void => {
    installSurface(ctx, "ime round route", () => {
      ctx.effect(() => {
        const round = createInputMethodRound(imeRunner, process.platform);
        const disposeRoute = registerImeRoute(webServer, { round });
        const sweep = setInterval(() => void round.sweep(), 1000);
        sweep.unref();
        return () => {
          clearInterval(sweep);
          disposeRoute();
          void round.end();
        };
      }, "dsh-better: ime round route");
    });
  };

  ctx.effect(
    () => whenWebServer(() => readService(ctx, "webServer") as WebServerProbeRead, mount),
    "dsh-better: webServer wait for ime round",
  );
}
