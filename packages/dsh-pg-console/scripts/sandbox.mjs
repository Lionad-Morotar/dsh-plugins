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
create extension if not exists pg_stat_statements;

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

-- The performance suite needs real statistics and a login that cannot read
-- other roles' texts. The fixture is small enough to plan deterministically but
-- large enough that ANALYZE records real timings; the second schema holds a
-- same-named table so copying search_path onto the dedicated connection is
-- observable (the plan must scan ten rows, not five hundred).
create table perf_fixture (id integer primary key, flag boolean not null, note text);
insert into perf_fixture
  select g, g % 2 = 0, 'note ' || g from generate_series(1, 500) as g;
analyze perf_fixture;

create schema perf_schema;
create table perf_schema.perf_fixture (id integer primary key, flag boolean not null, note text);
insert into perf_schema.perf_fixture
  select g, g % 2 = 0, 'shadow ' || g from generate_series(1, 10) as g;
analyze perf_schema.perf_fixture;

create role sandbox_limited login password '${password}' nosuperuser;
grant connect on database sandbox to sandbox_limited;
grant usage on schema public to sandbox_limited;
grant select on perf_fixture to sandbox_limited;
grant usage on schema perf_schema to sandbox_limited;
grant select on perf_schema.perf_fixture to sandbox_limited;
grant select on pg_stat_statements to sandbox_limited;

-- Write-path corpus (ticket 10 / 08 S10): every row-identity shape the gateway
-- resolves, the column families the serializer casts, non-deferrable foreign
-- keys, and a view. The restricted role gets SELECT only (42501 corpus).
create table write_composite (
  id uuid not null,
  tenant text not null,
  qty integer not null default 0,
  note text,
  mood sandbox_mood,
  tags text[],
  meta jsonb,
  embedding vector(4),
  blob bytea,
  seen_at timestamptz,
  primary key (id, tenant)
);
create table write_alt (
  code text not null,
  label text,
  constraint write_alt_code unique (code)
);
create table write_bare (note text);
create table write_partial (code text, flag boolean);
create unique index write_partial_code on write_partial (code) where flag;
create table write_nullable (code text unique, note text);
create table write_identity (
  id bigint generated always as identity primary key,
  note text
);
create table write_generated (
  id integer primary key,
  parts integer not null,
  total integer generated always as (parts * 2) stored
);
create table write_defaults (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  note text not null default 'seed'
);
create table write_parent (id integer primary key, label text not null);
create table write_child (
  id integer primary key,
  parent_id integer references write_parent(id),
  note text
);
create view write_view as select id, label from write_parent;

insert into write_composite (id, tenant, qty, note, mood, tags, meta, embedding, blob, seen_at)
values ('11111111-1111-1111-1111-111111111111', 'acme', 1, 'seed', 'calm',
        '{a,b}', '{"n":1}', '[1,2,3,4]', '\\x00ff', '2026-01-01T00:00:00Z');
insert into write_alt (code, label) values ('alt-1', 'one');
insert into write_parent (id, label) values (1, 'parent');
insert into write_child (id, parent_id, note) values (10, 1, 'child');

-- Reset after the setup work so the statistics the suite reads are the fixture
-- queries, then run them a few times each to make calls > 1 observable.
select pg_stat_statements_reset();
select count(*) from perf_fixture;
select count(*) from perf_fixture;
select count(*) from perf_fixture where flag;
select count(*) from perf_fixture where flag;
select count(*) from perf_fixture where flag;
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

/**
 * Wait until the server answers, or fail with the last container log lines.
 *
 * Two consecutive answers are required: the image's entrypoint runs a temporary
 * server while it initialises the cluster and stops it again, so a single
 * success can land in that window and the next `psql` meets "the database system
 * is shutting down".
 */
function waitReady(deadlineMs = 60_000) {
  const startedAt = Date.now();
  let streak = 0;
  while (Date.now() - startedAt < deadlineMs) {
    const probe = spawnSync("docker", ["exec", container, "pg_isready", "-U", "sandbox", "-d", "sandbox"], {
      encoding: "utf8",
    });
    streak = probe.status === 0 ? streak + 1 : 0;
    if (streak >= 2) return;
    spawnSync("sleep", ["2"]);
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
