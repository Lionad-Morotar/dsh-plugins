/**
 * Build the preview page and serve it on a loopback static server.
 *
 *   node scripts/serve-preview.mjs
 *
 * The page works from `file://` too, but a real origin is closer to how the tab
 * is served and lets the browser run it without file-access quirks. The port is
 * the worktree's unique one (`npx -y @lionad/port-key gitee-pr-review` → 5853),
 * bound to 127.0.0.1 so the preview is not exposed to the network.
 */
import { createServer } from "node:http";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(here, "..");
const outDir = join(packageRoot, "..", "..", "temp", "pr-review-preview");

/** The worktree's unique preview port; `--port` overrides it. */
const DEFAULT_PORT = 5853;

function readPort(argv) {
  const index = argv.indexOf("--port");
  const value = index === -1 ? undefined : Number(argv[index + 1]);
  return value === undefined || !Number.isInteger(value) ? DEFAULT_PORT : value;
}

// Build first, so the server always serves the current source.
const built = spawnSync(process.execPath, [join(here, "preview.mjs")], { stdio: "inherit" });
if (built.status !== 0) process.exit(built.status ?? 1);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

const server = createServer(async (req, res) => {
  const path = (req.url ?? "/").split("?")[0];
  const file = path === "/" ? "/index.html" : path;
  const extension = file.slice(file.lastIndexOf("."));
  try {
    const body = await readFile(join(outDir, file));
    res.writeHead(200, { "content-type": types[extension] ?? "application/octet-stream", "cache-control": "no-store" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("not found");
  }
});

const port = readPort(process.argv);
server.listen(port, "127.0.0.1", () => {
  process.stdout.write(`preview: http://127.0.0.1:${String(port)}/\n`);
});