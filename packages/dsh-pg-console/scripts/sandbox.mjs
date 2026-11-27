/**
 * The write-acceptance sandbox.
 *
 * The reference database is read-only by contract, so every test that needs
 * DDL (a materialized view, a procedure, a trigger, two objects sharing a name)
 * runs against a throwaway `pgvector/pgvector:pg16` container instead. The
 * recipe is the one the decision ticket probed on this machine: a random host
 * port, a labelled container, a readiness poll, one seed script fed through
 * `docker exec -i`, then the sandbox vitest suite. Cleanup is owned by this
 * process (`trap`-equivalent) so a failing test cannot leave a container that
 * keeps restarting against a deleted bind mount.
 *
 * Usage: `pnpm --filter dsh-pg-console run test:sandbox`
 * The label doubles as the orphan sweep key:
 *   docker ps -aq --filter label=dsh-pg-console.sandbox
 */
import { execFileSync, spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";

const slice = process.argv[2] ?? "s3";
const container = `dsh-pg-sandbox-${slice}`;
const label = `dsh-pg-console.sandbox=${slice}`;
const password = randomBytes(12).toString("hex");

/**
 * Seed the corpus this slice's acceptance needs.
 *
 * `ai86` has no materialized view, no procedure and no user trigger, and its
 * constraint names happen not to collide across tables, so the sandbox creates
 * one of each — plus two pairs of same-name constraints/triggers, which is the
 * corpus the `ambiguous-object` branch exists for.
 */
const SEED_SQL = `
create extension if not exists vector;

create table sandbox_parent (
  id integer primary key,
  label text not null
);
create table sandbox_child (
  id integer primary key,
  parent_id integer references sandbox_parent(id),
  note text
);

create materialized view sandbox_rollup as
  select parent_id, count(*) as children from sandbox_child group by parent_id;

create procedure sandbox_proc(x integer)
  language sql
  as $$ select x $$;

create function sandbox_over(integer) returns integer
  language sql
  as $$ select $1 $$;
create function sandbox_over(text) returns text
  language sql
  as $$ select $1 $$;

create aggregate sandbox_sum(integer) (sfunc = int4pl, stype = integer);

create function sandbox_touch() returns trigger language plpgsql as $$
begin
  return new;
end;
$$;

create trigger same_trigger before update on sandbox_parent
  for each row execute function sandbox_touch();
create trigger same_trigger before update on sandbox_child
  for each row execute function sandbox_touch();

alter table sandbox_parent add constraint same_check check (id > 0);
alter table sandbox_child add constraint same_check check (id > 0);

create sequence sandbox_seq as bigint start with 5 increment by 2;

create type sandbox_mood as enum ('calm', 'busy');
create type sandbox_pair as (x integer, y integer);

-- The session-default suites need a second schema for the two search_path
-- values and roles that the login role is a member of (the sandbox user is the
-- cluster superuser, so pg_has_role answers true for any existing role).
-- seed_items is the unqualified table a configured search_path resolves;
-- sandbox_limited is the restricted identity the SET ROLE leg uses.
create schema if not exists drizzle;
create table drizzle.marker (id integer primary key);
create table drizzle.seed_items (
  id integer primary key,
  label text not null
);
insert into drizzle.seed_items (id, label) values (1, 'alpha'), (2, 'beta');
create role sandbox_role;
create role sandbox_limited nologin;
grant usage on schema public, drizzle to sandbox_limited;
grant select on all tables in schema public, drizzle to sandbox_limited;
`;

function docker(args, options = {}) {
  return execFileSync("docker", args, { encoding: "utf8", ...options });
}

function cleanup() {
  try {
    execFileSync("docker", ["rm", "-f", container], { stdio: "ignore" });
  } catch {
    // Already gone is the normal case on the second run.
  }
}

/** Wait until the server answers, or fail with the last container log lines. */
function waitReady(deadlineMs = 60_000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < deadlineMs) {
    const probe = spawnSync("docker", ["exec", container, "pg_isready", "-U", "sandbox", "-d", "sandbox"], {
      encoding: "utf8",
    });
    if (probe.status === 0) return;
    spawnSync("sleep", ["1"]);
  }
  const logs = (() => {
    try {
      return docker(["logs", "--tail", "20", container]);
    } catch {
      return "(no container logs)";
    }
  })();
  throw new Error(`sandbox did not become ready in ${String(deadlineMs)}ms\n${logs}`);
}

/** Resolve the host port Docker assigned to the container's 5432. */
function hostPort() {
  const mapping = docker(["port", container, "5432/tcp"]).trim().split("\n")[0] ?? "";
  const port = mapping.slice(mapping.lastIndexOf(":") + 1);
  if (!/^[0-9]+$/u.test(port)) throw new Error(`could not parse the sandbox port from "${mapping}"`);
  return port;
}

cleanup();
docker([
  "run",
  "-d",
  "--name",
  container,
  "--label",
  label,
  "-e",
  "POSTGRES_USER=sandbox",
  "-e",
  `POSTGRES_PASSWORD=${password}`,
  "-e",
  "POSTGRES_DB=sandbox",
  "-p",
  "127.0.0.1::5432",
  "pgvector/pgvector:pg16",
  "postgres",
  "-c",
  "shared_preload_libraries=pg_stat_statements",
]);

let exitCode = 1;
try {
  waitReady();
  const seeded = spawnSync(
    "docker",
    ["exec", "-i", container, "psql", "-U", "sandbox", "-d", "sandbox", "-v", "ON_ERROR_STOP=1", "-f", "-"],
    { input: SEED_SQL, encoding: "utf8" },
  );
  if (seeded.status !== 0) {
    throw new Error(`seeding failed:\n${seeded.stderr ?? ""}`);
  }

  const url = `postgresql://sandbox:${password}@127.0.0.1:${hostPort()}/sandbox`;
  const result = spawnSync("pnpm", ["exec", "vitest", "run", "--config", "vitest.sandbox.config.ts"], {
    stdio: "inherit",
    env: { ...process.env, PG_CONSOLE_SANDBOX_URL: url, NODE_OPTIONS: "" },
  });
  exitCode = result.status ?? 1;
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.stack ?? error.message : String(error)}\n`);
} finally {
  cleanup();
}

process.exit(exitCode);
