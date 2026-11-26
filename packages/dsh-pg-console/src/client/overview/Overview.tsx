/**
 * The connection registry overview.
 *
 * Four product rules shape this component, all of them from ticket 04:
 *
 * - A credential is never displayed, only described. The browser has no code
 *   path that could render a stored password because the host never sends one.
 * - Discovery is explicit. Reading an env file is a button, and its candidates
 *   are shown before anything is saved.
 * - A binding is two-level: a workspace default that survives restarts, and a
 *   session override that is explicitly cleared and falls back.
 * - A delete is confirmed with the cascade it implies, and the result line
 *   reports what actually went.
 *
 * Every mutation re-reads the registry instead of patching a local copy: the
 * registry is small, and a client-side merge is a second source of truth that
 * would drift from the cascade counts.
 */
import { useCallback, useEffect, useState } from "react";

import type {
  BindingResolveResponse,
  DomainErrorResponse,
  EnvCandidateWire,
  RegistryResponse,
  WireEntry,
  WireInstance,
} from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { Translate } from "../copy.ts";
import { CandidatesPanel, ConfirmPanel, EntryEditor, InstanceEditor } from "./forms.tsx";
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
  type EntryFormState,
  type InstanceFormState,
} from "./model.ts";

/** What the overview needs from its owner. */
export interface OverviewProps {
  readonly api: PgConsoleApi;
  /** The bound DSH session; absent on hosts that do not pass one. */
  readonly sessionId?: string;
  readonly t: Translate;
}

interface ConfirmState {
  readonly kind: "instance" | "entry";
  readonly id: string;
  readonly message: string;
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/**
 * Render the registry.
 * @param props - the API face, the session id and the translator.
 */
export function Overview({ api, sessionId, t }: OverviewProps) {
  const [registry, setRegistry] = useState<RegistryResponse>();
  const [loadError, setLoadError] = useState<string>();
  const [notice, setNotice] = useState<string>();
  const [failure, setFailure] = useState<string>();

  const [instanceForm, setInstanceForm] = useState<InstanceFormState>();
  const [entryForm, setEntryForm] = useState<EntryFormState>();
  const [confirm, setConfirm] = useState<ConfirmState>();
  const [candidates, setCandidates] = useState<{ readonly file: string; readonly items: readonly EnvCandidateWire[] }>();
  const [envPanel, setEnvPanel] = useState(false);
  const [envFile, setEnvFile] = useState("");

  const [probeResults, setProbeResults] = useState<Record<string, string>>({});
  const [databaseResults, setDatabaseResults] = useState<Record<string, string>>({});
  const [binding, setBinding] = useState<BindingResolveResponse>();
  const [bindingEpoch, setBindingEpoch] = useState(0);

  const reload = useCallback(async (): Promise<void> => {
    try {
      setRegistry(await api.registry());
      setLoadError(undefined);
    } catch (error) {
      setLoadError(messageOf(error));
    }
  }, [api]);

  useEffect(() => {
    void reload();
  }, [reload]);

  useEffect(() => {
    if (sessionId === undefined || sessionId === "") {
      setBinding(undefined);
      return;
    }
    let live = true;
    api
      .resolveBinding(sessionId)
      .then(answer => {
        if (live) setBinding(answer);
      })
      .catch(() => {
        if (live) setBinding(undefined);
      });
    return () => {
      live = false;
    };
  }, [api, sessionId, bindingEpoch]);

  /** Run one call, folding protocol throws into the failure line. */
  const guard = async (operation: () => Promise<void>): Promise<void> => {
    setNotice(undefined);
    setFailure(undefined);
    try {
      await operation();
    } catch (error) {
      setFailure(messageOf(error));
    }
  };

  const report = (answer: DomainErrorResponse): void => {
    setFailure(describeDomainError(answer.error, t));
  };

  const submitInstance = async (): Promise<void> => {
    if (instanceForm === undefined) return;
    const request = instanceRequestOf(instanceForm);
    if (typeof request === "string") {
      setFailure(t(request));
      return;
    }
    const pendingDatabase = instanceForm.pendingDatabase;
    await guard(async () => {
      const answer = await api.saveInstance(request);
      if (isDomainError(answer)) {
        report(answer);
        return;
      }
      setInstanceForm(undefined);
      if (pendingDatabase !== undefined) {
        // An env file points at a database that already exists; the entry the
        // import creates starts read-only so a candidate can never make an
        // existing database writable by accident. Editing the entry is one
        // click away for a sandbox that really is writable.
        const entry = await api.saveEntry({ instanceId: answer.instance.id, database: pendingDatabase, readOnly: true });
        if (isDomainError(entry)) {
          report(entry);
          await reload();
          return;
        }
      }
      setNotice(t("pg-console.noticeInstanceSaved"));
      await reload();
    });
  };

  const submitEntry = async (): Promise<void> => {
    if (entryForm === undefined) return;
    const request = entryRequestOf(entryForm);
    if (typeof request === "string") {
      setFailure(t(request));
      return;
    }
    await guard(async () => {
      const answer = await api.saveEntry(request);
      if (isDomainError(answer)) {
        report(answer);
        return;
      }
      setEntryForm(undefined);
      setNotice(t("pg-console.noticeEntrySaved"));
      await reload();
    });
  };

  const removeInstance = async (id: string): Promise<void> => {
    await guard(async () => {
      const answer = await api.deleteInstance(id);
      if (isDomainError(answer)) {
        report(answer);
      } else {
        setNotice(
          t("pg-console.noticeDeleted", {
            history: answer.cascaded.history,
            sessionConfig: answer.cascaded.sessionConfig,
            executions: 0,
            sqlSessions: 0,
          }),
        );
      }
      setConfirm(undefined);
      await reload();
    });
  };

  const removeEntry = async (id: string): Promise<void> => {
    await guard(async () => {
      const answer = await api.deleteEntry(id);
      if (isDomainError(answer)) {
        report(answer);
      } else {
        setNotice(
          t("pg-console.noticeDeleted", {
            history: answer.cascaded.history,
            sessionConfig: answer.cascaded.sessionConfig,
            executions: answer.released.executions,
            sqlSessions: answer.released.sqlSessions,
          }),
        );
      }
      setConfirm(undefined);
      setBindingEpoch(epoch => epoch + 1);
      await reload();
    });
  };

  const probe = async (instance: WireInstance): Promise<void> => {
    await guard(async () => {
      const answer = await api.probe({ instanceId: instance.id });
      setProbeResults(results => ({
        ...results,
        [instance.id]: isDomainError(answer) ? describeDomainError(answer.error, t) : t("pg-console.probeOk", { version: answer.serverVersion }),
      }));
    });
  };

  const databases = async (instance: WireInstance): Promise<void> => {
    await guard(async () => {
      const answer = await api.databases(instance.id);
      setDatabaseResults(results => ({
        ...results,
        [instance.id]: isDomainError(answer)
          ? describeDomainError(answer.error, t)
          : t("pg-console.databasesLine", { count: answer.databases.length, db: answer.maintenanceDb }),
      }));
    });
  };

  const importEnv = async (): Promise<void> => {
    const file = envFile.trim();
    if (file === "") {
      setFailure(t("pg-console.formMissingEnvFile"));
      return;
    }
    await guard(async () => {
      const answer = await api.envCandidates(file);
      if (isDomainError(answer)) {
        report(answer);
        return;
      }
      setCandidates({ file, items: answer.candidates });
      setEnvPanel(false);
    });
  };

  const bindDefault = async (entry: WireEntry): Promise<void> => {
    if (sessionId === undefined) return;
    await guard(async () => {
      const answer = await api.setBinding(sessionId, entry.id);
      if (isDomainError(answer)) {
        report(answer);
        return;
      }
      setNotice(t("pg-console.noticeBound", { entryId: entry.database }));
      setBindingEpoch(epoch => epoch + 1);
    });
  };

  const useInSession = async (entry: WireEntry): Promise<void> => {
    if (sessionId === undefined) return;
    await guard(async () => {
      const answer = await api.setOverride(sessionId, entry.id);
      if (isDomainError(answer)) {
        report(answer);
        return;
      }
      setNotice(t("pg-console.noticeOverride", { entryId: entry.database }));
      setBindingEpoch(epoch => epoch + 1);
    });
  };

  const clearOverride = async (): Promise<void> => {
    if (sessionId === undefined) return;
    await guard(async () => {
      const answer = await api.setOverride(sessionId, null);
      if (isDomainError(answer)) {
        report(answer);
        return;
      }
      setNotice(t("pg-console.noticeOverrideCleared"));
      setBindingEpoch(epoch => epoch + 1);
    });
  };

  const groups = registry === undefined ? [] : groupRegistry(registry);
  const storageLabel =
    registry === undefined
      ? ""
      : t("pg-console.storage", {
          tier: t(
            registry.storage === "domain"
              ? "pg-console.storageDomain"
              : registry.storage === "data"
                ? "pg-console.storageData"
                : "pg-console.storageMemory",
          ),
        });

  return (
    <section className="pgc-overview" data-pgc-overview="">
      <header className="pgc-overview-bar">
        <span className="pgc-badge" data-pgc-storage={registry?.storage ?? "loading"}>
          {storageLabel}
        </span>
        <div className="pgc-row-actions">
          <button
            type="button"
            className="pgc-button"
            data-pgc-action="add-instance"
            onClick={() => {
              setInstanceForm(emptyInstanceForm());
              setEntryForm(undefined);
            }}
          >
            {t("pg-console.addInstance")}
          </button>
          <button type="button" className="pgc-button" data-pgc-action="import-env" onClick={() => setEnvPanel(open => !open)}>
            {t("pg-console.importEnv")}
          </button>
          <button type="button" className="pgc-button" data-pgc-action="refresh" onClick={() => void reload()}>
            {t("pg-console.refresh")}
          </button>
        </div>
      </header>

      {loadError === undefined ? null : (
        <p className="pgc-error" data-pgc-failure="" data-error-code="load">
          {t("pg-console.errorLoad", { message: loadError })}
        </p>
      )}
      {notice === undefined ? null : (
        <p className="pgc-notice" data-pgc-notice="">
          {notice}
        </p>
      )}
      {failure === undefined ? null : (
        <p className="pgc-error" data-pgc-failure="">
          {failure}
        </p>
      )}

      {envPanel ? (
        <form
          className="pgc-panel pgc-form"
          data-pgc-form="env"
          onSubmit={event => {
            event.preventDefault();
            void importEnv();
          }}
        >
          <label htmlFor="pgc-env-file">{t("pg-console.formEnvFile")}</label>
          <input id="pgc-env-file" data-pgc-field="env-import" value={envFile} onChange={event => setEnvFile(event.target.value)} />
          <div className="pgc-form-actions">
            <button type="submit" className="pgc-button" data-pgc-action="scan-env">
              {t("pg-console.importEnv")}
            </button>
          </div>
        </form>
      ) : null}

      {candidates === undefined ? null : (
        <CandidatesPanel
          file={candidates.file}
          items={candidates.items}
          onUse={candidate => {
            setInstanceForm(instanceFormFromCandidate(candidate, candidates.file));
            setCandidates(undefined);
          }}
          onCancel={() => setCandidates(undefined)}
          t={t}
        />
      )}

      {instanceForm === undefined ? null : (
        <InstanceEditor
          form={instanceForm}
          titleKey={instanceForm.id === undefined ? "pg-console.formTitleCreateInstance" : "pg-console.formTitleEditInstance"}
          onChange={setInstanceForm}
          onSubmit={() => void submitInstance()}
          onCancel={() => setInstanceForm(undefined)}
          t={t}
        />
      )}

      {entryForm === undefined ? null : (
        <EntryEditor
          form={entryForm}
          titleKey={entryForm.id === undefined ? "pg-console.formTitleCreateEntry" : "pg-console.formTitleEditEntry"}
          onChange={setEntryForm}
          onSubmit={() => void submitEntry()}
          onCancel={() => setEntryForm(undefined)}
          t={t}
        />
      )}

      {confirm === undefined ? null : (
        <ConfirmPanel message={confirm.message} onConfirm={() => void (confirm.kind === "instance" ? removeInstance(confirm.id) : removeEntry(confirm.id))} onCancel={() => setConfirm(undefined)} t={t} />
      )}

      <p className="pgc-binding" data-pgc-binding={binding?.source ?? "loading"}>
        {bindingSentence(binding, t)}
        {binding?.source === "override" ? (
          <button type="button" className="pgc-button pgc-inline-button" data-pgc-action="clear-override" onClick={() => void clearOverride()}>
            {t("pg-console.clearOverride")}
          </button>
        ) : null}
      </p>

      {groups.length === 0 && registry !== undefined ? <p className="pgc-empty">{t("pg-console.overviewEmpty")}</p> : null}

      {groups.map(({ instance, entries }) => (
        <article className="pgc-instance" data-pgc-instance="" data-instance-id={instance.id} key={instance.id}>
          <header className="pgc-instance-head">
            <div className="pgc-instance-title">
              <h3>{instance.label}</h3>
              <p className="pgc-meta">
                {instance.host}:{String(instance.port)} · {instance.user} · ssl {instance.ssl} · {credentialSentence(instance, t)}
              </p>
            </div>
            <div className="pgc-row-actions">
              <button type="button" className="pgc-button" data-pgc-action="probe" onClick={() => void probe(instance)}>
                {t("pg-console.testConnection")}
              </button>
              <button type="button" className="pgc-button" data-pgc-action="databases" onClick={() => void databases(instance)}>
                {t("pg-console.listDatabases")}
              </button>
              <button
                type="button"
                className="pgc-button"
                data-pgc-action="edit-instance"
                onClick={() => {
                  setInstanceForm(instanceFormOf(instance));
                  setEntryForm(undefined);
                }}
              >
                {t("pg-console.edit")}
              </button>
              <button
                type="button"
                className="pgc-button"
                data-pgc-action="delete-instance"
                onClick={() =>
                  setConfirm({
                    kind: "instance",
                    id: instance.id,
                    message: t("pg-console.confirmDeleteInstance", { label: instance.label, count: entries.length }),
                  })
                }
              >
                {t("pg-console.delete")}
              </button>
            </div>
          </header>

          {probeResults[instance.id] === undefined ? null : (
            <p className="pgc-probe" data-pgc-probe={instance.id}>
              {probeResults[instance.id]}
            </p>
          )}
          {databaseResults[instance.id] === undefined ? null : (
            <p className="pgc-databases" data-pgc-databases={instance.id}>
              {databaseResults[instance.id]}
            </p>
          )}

          <ul className="pgc-entries">
            {entries.map(entry => (
              <li className="pgc-entry" data-pgc-entry="" data-entry-id={entry.id} key={entry.id}>
                <span className="pgc-entry-db">{entry.database}</span>
                {entry.label === undefined ? null : <span className="pgc-entry-label">{entry.label}</span>}
                <span className="pgc-badge" data-pgc-readonly={String(entry.readOnly)}>
                  {entry.readOnly ? t("pg-console.readOnly") : t("pg-console.readWrite")}
                </span>
                <span className="pgc-row-actions">
                  <button
                    type="button"
                    className="pgc-button"
                    data-pgc-action="set-default"
                    disabled={sessionId === undefined}
                    onClick={() => void bindDefault(entry)}
                  >
                    {t("pg-console.setDefault")}
                  </button>
                  <button
                    type="button"
                    className="pgc-button"
                    data-pgc-action="use-session"
                    disabled={sessionId === undefined}
                    onClick={() => void useInSession(entry)}
                  >
                    {t("pg-console.useSession")}
                  </button>
                  <button
                    type="button"
                    className="pgc-button"
                    data-pgc-action="edit-entry"
                    onClick={() => {
                      setEntryForm(entryFormOf(entry));
                      setInstanceForm(undefined);
                    }}
                  >
                    {t("pg-console.edit")}
                  </button>
                  <button
                    type="button"
                    className="pgc-button"
                    data-pgc-action="delete-entry"
                    onClick={() =>
                      setConfirm({
                        kind: "entry",
                        id: entry.id,
                        message: t("pg-console.confirmDeleteEntry", { database: entry.database }),
                      })
                    }
                  >
                    {t("pg-console.delete")}
                  </button>
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="pgc-button"
            data-pgc-action="add-entry"
            onClick={() => {
              setEntryForm(emptyEntryForm(instance.id));
              setInstanceForm(undefined);
            }}
          >
            {t("pg-console.addEntry")}
          </button>
        </article>
      ))}
    </section>
  );
}
