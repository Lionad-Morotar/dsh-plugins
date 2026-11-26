/**
 * The bounded wait for one optional host service.
 *
 * Every seam this package reaches for is optional by design: the desktop web app
 * provides `webServer` after this plugin's row activates, a headless composition
 * has no `llm` at all, and `sessionProjections` is owned by a core plugin whose
 * mount order is not this package's business. A one-shot read during `apply`
 * therefore sees `undefined` on exactly the hosts that do have the service, and
 * the registration is lost for the whole session.
 *
 * Two access shapes exist for a seam like this, and they are not interchangeable:
 *
 *   - `ctx.get(name)` is the host's documented optional access — it answers the
 *     service or `undefined`, and nothing else happens;
 *   - `ctx.inject(deps, callback)` starts a nested plugin fiber that waits for the
 *     dependencies. It is the heavier shape, and it is the one that can end up
 *     pending without ever running its body.
 *
 * This helper stays on `ctx.get`: it reads like the rest of the plugin's probes,
 * it never creates a fiber, and a service that appears late is picked up by the
 * poll instead. The first read is synchronous, so a host that already has the
 * service mounts in the same turn with no timer at all; a host that never grows
 * one is left exactly as it was after {@link SERVICE_WAIT_MS}.
 *
 * A throwing read is treated as "not yet": the scope may not be composed, and
 * giving up on the first exception would lose the registration for good.
 *
 * @module dsh-better/host/service-probe
 */

/** How often to re-read the service while it is still absent. */
export const SERVICE_POLL_MS = 250;

/** How long to keep trying before treating the host as one that has no such service. */
export const SERVICE_WAIT_MS = 15000;

/** Timer knobs, injectable so tests can run the same code without fake clocks. */
export interface ServiceProbeOptions {
  /** Poll interval in milliseconds. */
  readonly pollMs?: number
  /** Stop trying after this many milliseconds. */
  readonly waitMs?: number
  /** Clock used for the deadline; defaults to `Date.now`. */
  readonly now?: () => number
}

/**
 * Call `mount` once `read` answers the service, waiting a bounded time for it.
 *
 * `mount` runs at most once. `null` and `undefined` both mean "not there yet":
 * hosts differ on which one an absent optional service reads as, and a service
 * is never falsy in a way that matters here.
 * @param read - reads the service from the calling scope.
 * @param mount - installs whatever needs the service; called at most once.
 * @param options - poll interval, deadline and clock overrides.
 * @returns a disposer that stops the wait, safe to call after a successful mount.
 */
export function whenService<T>(
  read: () => T | null | undefined,
  mount: (value: T) => void,
  options: ServiceProbeOptions = {},
): () => void {
  const pollMs = options.pollMs ?? SERVICE_POLL_MS;
  const waitMs = options.waitMs ?? SERVICE_WAIT_MS;
  const now = options.now ?? Date.now;

  const attempt = (): T | undefined => {
    try {
      const value = read();
      return value === null ? undefined : value;
    } catch {
      return undefined;
    }
  };

  const present = attempt();
  if (present !== undefined) {
    mount(present);
    return () => undefined;
  }

  const startedAt = now();
  const timer = setInterval(() => {
    const value = attempt();
    if (value === undefined) {
      if (now() - startedAt >= waitMs) clearInterval(timer);
      return;
    }
    clearInterval(timer);
    mount(value);
  }, pollMs);

  return () => clearInterval(timer);
}
