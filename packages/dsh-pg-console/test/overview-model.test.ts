/**
 * The overview's product rules as pure functions.
 *
 * These are the assertions that would otherwise be buried in clicks: a
 * credential is described and never carried, an edit form may omit the password
 * to keep it, and a binding answer names its source. The component suite then
 * only has to prove the wiring.
 */
import { describe, expect, it } from "vitest";

import type { RegistryResponse, WireInstance } from "../src/shared.ts";
import { bindCopy } from "../src/client/copy.ts";
import {
  bindingSentence,
  credentialSentence,
  describeDomainError,
  emptyEntryForm,
  emptyInstanceForm,
  entryFormOf,
  entryRequestOf,
  groupRegistry,
  instanceFormOf,
  instanceFormFromCandidate,
  instanceRequestOf,
  isDomainError,
} from "../src/client/overview/model.ts";

const t = bindCopy("zh");

const inlineInstance: WireInstance = {
  id: "i1",
  label: "local",
  host: "127.0.0.1",
  port: 15432,
  user: "appuser",
  ssl: "prefer",
  credential: { kind: "inline", hasPassword: true },
};

const envInstance: WireInstance = {
  id: "i2",
  label: "env",
  host: "db.example.com",
  port: 5432,
  user: "u",
  ssl: "require",
  credential: { kind: "env", file: "/tmp/app.env", key: "DATABASE_URL", hasPassword: true },
};

const registry: RegistryResponse = {
  ok: true,
  storage: "data",
  instances: [inlineInstance, envInstance],
  entries: [
    { id: "e1", instanceId: "i1", database: "appdb", readOnly: true },
    { id: "e2", instanceId: "i1", database: "agent_obs", readOnly: false, label: "obs" },
    { id: "orphan", instanceId: "missing", database: "ghost", readOnly: false },
  ],
  bindings: [],
};

describe("groupRegistry", () => {
  it("groups entries under their instance and drops orphans", () => {
    const groups = groupRegistry(registry);
    expect(groups).toHaveLength(2);
    expect(groups[0]?.entries.map(entry => entry.database)).toEqual(["appdb", "agent_obs"]);
    expect(groups[1]?.entries).toEqual([]);
  });
});

describe("instance forms", () => {
  it("starts blank with the default port and an inline credential", () => {
    expect(emptyInstanceForm()).toMatchObject({ port: "5432", ssl: "prefer", credentialKind: "inline", envKey: "DATABASE_URL" });
  });

  it("never fills the password from a stored instance", () => {
    const form = instanceFormOf(inlineInstance);
    expect(form.password).toBe("");
    expect(instanceFormOf(envInstance)).toMatchObject({ credentialKind: "env", envFile: "/tmp/app.env", envKey: "DATABASE_URL" });
  });

  it("omits the credential when editing with a blank password, and sends it when typed", () => {
    const keep = instanceRequestOf(instanceFormOf(inlineInstance));
    expect(typeof keep).not.toBe("string");
    if (typeof keep !== "string") expect(keep.credential).toBeUndefined();

    const replace = instanceRequestOf({ ...instanceFormOf(inlineInstance), password: "new" });
    if (typeof replace !== "string") expect(replace.credential).toEqual({ kind: "inline", password: "new" });
  });

  it("requires a credential for a new instance, and validates the fields", () => {
    const created = instanceRequestOf({ ...emptyInstanceForm(), label: "x", host: "h", user: "u" });
    if (typeof created !== "string") expect(created.credential).toEqual({ kind: "inline", password: "" });

    expect(instanceRequestOf(emptyInstanceForm())).toBe("pg-console.formMissingLabel");
    expect(instanceRequestOf({ ...emptyInstanceForm(), label: "x" })).toBe("pg-console.formMissingHost");
    expect(instanceRequestOf({ ...emptyInstanceForm(), label: "x", host: "h" })).toBe("pg-console.formMissingUser");
    expect(instanceRequestOf({ ...emptyInstanceForm(), label: "x", host: "h", user: "u", port: "0" })).toBe("pg-console.formBadPort");
    expect(instanceRequestOf({ ...emptyInstanceForm(), label: "x", host: "h", user: "u", credentialKind: "env" })).toBe(
      "pg-console.formMissingEnvFile",
    );
  });

  it("turns an env candidate into a prefilled env form with the database to create", () => {
    const form = instanceFormFromCandidate(
      { key: "DATABASE_URL", host: "127.0.0.1", port: 15432, database: "appdb", user: "appuser", hasPassword: true },
      "/tmp/app.env",
    );
    expect(form).toMatchObject({
      label: "DATABASE_URL",
      host: "127.0.0.1",
      user: "appuser",
      credentialKind: "env",
      envFile: "/tmp/app.env",
      envKey: "DATABASE_URL",
      pendingDatabase: "appdb",
    });
    const request = instanceRequestOf(form);
    if (typeof request !== "string") expect(request.credential).toEqual({ kind: "env", file: "/tmp/app.env", key: "DATABASE_URL" });
  });
});

describe("entry forms", () => {
  it("requires a database and keeps optional fields sparse", () => {
    expect(entryRequestOf(emptyEntryForm("i1"))).toBe("pg-console.formMissingDatabase");
    const request = entryRequestOf({ ...emptyEntryForm("i1"), database: "appdb" });
    if (typeof request !== "string") {
      expect(request).toEqual({ instanceId: "i1", database: "appdb", readOnly: false });
    }
    const stored = entryFormOf({ id: "e1", instanceId: "i1", database: "appdb", readOnly: true, label: "obs", searchPath: "public" });
    const edited = entryRequestOf(stored);
    if (typeof edited !== "string") {
      expect(edited).toEqual({ id: "e1", instanceId: "i1", database: "appdb", label: "obs", readOnly: true, searchPath: "public" });
    }
  });
});

describe("sentences", () => {
  it("describes a credential without ever carrying one", () => {
    expect(credentialSentence(inlineInstance, t)).toContain("密码已保存");
    expect(credentialSentence({ ...inlineInstance, credential: { kind: "inline", hasPassword: false } }, t)).toContain("无密码");
    expect(credentialSentence(envInstance, t)).toContain("DATABASE_URL");
  });

  it("names the binding source", () => {
    expect(bindingSentence(undefined, t)).toContain("正在解析");
    expect(bindingSentence({ ok: true, entryId: null, source: "none", workspacePath: null, reason: "no-session" }, t)).toContain("未知");
    expect(bindingSentence({ ok: true, entryId: null, source: "none", workspacePath: "/w" }, t)).toContain("没有绑定");
    expect(bindingSentence({ ok: true, entryId: "e1", source: "workspace", workspacePath: "/w" }, t)).toContain("工作区默认");
    expect(bindingSentence({ ok: true, entryId: "e1", source: "override", workspacePath: "/w" }, t)).toContain("会话覆盖");
  });

  it("puts the SQLSTATE in front of a credential rejection", () => {
    expect(describeDomainError({ kind: "pg", sqlState: "28P01", message: "password authentication failed" }, t)).toContain("28P01");
    expect(describeDomainError({ kind: "gateway", code: "env-file-not-found", message: "gone" }, t)).toContain("gone");
    expect(describeDomainError({ kind: "gateway", code: "connect-failed", message: "ECONNREFUSED" }, t)).toContain("ECONNREFUSED");
  });

  it("recognises the domain envelope", () => {
    expect(isDomainError({ ok: false, error: { kind: "gateway", code: "connect-failed", message: "x" } })).toBe(true);
    expect(isDomainError({ ok: true })).toBe(false);
  });
});
