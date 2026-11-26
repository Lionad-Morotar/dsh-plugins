/**
 * Host half.
 *
 * The console's gateway (pool, registry, execution engine) arrives with the
 * following slices. Until then this half is a mountable plugin object with no
 * services and no routes, which is exactly what makes the client's
 * gateway-unavailable state the honest first frame: the probe asks for
 * `/pg-console/api/health` and the host answers 404.
 *
 * It is still exported as a real plugin (`{name, inject, apply}`) rather than
 * left empty, because the Loader mounts both halves by package name and a host
 * half with no shape at all fails the mount instead of staying quiet.
 */
import type { Context } from "@deepseek-ai/cordis";

import { PACKAGE_NAME } from "./shared.ts";

export { PACKAGE_NAME };

/** Loader row name; matches `package.json#name` and the patch row id. */
export const name = PACKAGE_NAME;

/** No host service is needed yet. */
export const inject: string[] = [];

/**
 * Mount the host half.
 *
 * Intentionally empty: nothing to register until the gateway slice lands. The
 * parameter is kept so the signature already matches the shape the Loader calls
 * and later slices do not have to change the export.
 * @param _ctx - the Cordis context the Loader passes in.
 */
export function apply(_ctx: Context): void {}

export default { name, inject, apply };
