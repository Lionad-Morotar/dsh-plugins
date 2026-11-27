/**
 * The SQL session bar under the REPL editor.
 *
 * Two layers live side by side here and are deliberately not merged (ticket
 * 09's terminology calibration): the *session defaults* are the eight
 * whitelisted GUCs this panel persists, and the *SQL session runtime* is what
 * the pinned connection currently reports. The panel edits the first, displays
 * the second, and says which is which: a saved default is not in effect until a
 * session opens with it, and a console `SET` changes the runtime without ever
 * touching the saved map.
 *
 * The row set is the whitelist itself. That is the panel's half of "neither the
 * panel nor the console can turn off the read-only guard": there is no row for
 * `default_transaction_read_only`, and the save endpoint refuses one if a
 * client smuggles it in anyway.
 */
import { useCallback, useEffect, useState } from "react";

import {
  SESSION_GUC_WHITELIST,
  type GucMap,
  type SessionConfigResponse,
  type SqlSessionGetResponse,
  type StorageTier,
} from "../../shared.ts";
import type { PgConsoleApi } from "../api.ts";
import type { Translate } from "../copy.ts";
import { codeOf, draftFromGucs, gucsFromDraft, messageOf, sessionStateKey } from "./model.ts";

/** A short line under the table: what the last action did. */
interface Note {
  readonly kind: "ok" | "error";
  readonly text: string;
}

/** Props the REPL hands the bar. */
export interface SessionBarProps {
  readonly api: PgConsoleApi;
  /** The bound DSH session; opening a SQL session needs it. */
  readonly sessionId?: string;
  /** The bound connection entry, or null when the chat session has none. */
  readonly entryId: string | null;
  /** The SQL session id the REPL last saw in an execution response. */
  readonly sessionHint?: string;
  readonly t: Translate;
}

/** The storage tier badge sentence. */
function storageSentence(tier: StorageTier, t: Translate): string {
  if (tier === "domain") return t("pg-console.storageDomain");
  if (tier === "data") return t("pg-console.storageData");
  return t("pg-console.storageMemory");
}

/** Build a session view out of an open answer, before the first GET lands. */
function sessionFromOpen(
  entryId: string,
  answer: Extract<Awaited<ReturnType<PgConsoleApi["openSqlSession"]>>, { ok: true }>,
): SqlSessionGetResponse {
  return {
    ok: true,
    entryId,
    state: answer.degraded !== undefined ? "degraded" : answer.transaction.status === "T" ? "in-transaction" : "idle",
    gucs: answer.gucs,
    transaction: answer.transaction,
    ...(answer.backendPid === undefined ? {} : { backendPid: answer.backendPid }),
    ...(answer.degraded === undefined ? {} : { degraded: answer.degraded }),
  };
}

/**
 * The session bar.
 * @param props - api, bound session/entry, the REPL's session hint and copy.
 * @returns the panel.
 */
export function SessionBar({ api, sessionId, entryId, sessionHint, t }: SessionBarProps) {
  const [config, setConfig] = useState<SessionConfigResponse | undefined>(undefined);
  const [draft, setDraft] = useState<Record<string, string>>(() => draftFromGucs({}));
  const [session, setSession] = useState<SqlSessionGetResponse | undefined>(undefined);
  const [opened, setOpened] = useState<string | undefined>(undefined);
  const [closedHint, setClosedHint] = useState<string | undefined>(undefined);
  const [note, setNote] = useState<Note | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [tick, setTick] = useState(0);

  const hinted = sessionHint !== undefined && sessionHint !== closedHint ? sessionHint : undefined;
  const effectiveId = opened ?? hinted;

  // The saved map belongs to the entry, so a binding change resets the whole bar.
  useEffect(() => {
    let live = true;
    setSession(undefined);
    setOpened(undefined);
    setClosedHint(undefined);
    setNote(undefined);
    setConfig(undefined);
    setDraft(draftFromGucs({}));
    if (entryId === null) return () => {
      live = false;
    };
    void api
      .sessionConfig(entryId)
      .then(answer => {
        if (!live) return;
        if (!answer.ok) {
          setNote({ kind: "error", text: t("pg-console.sessionLoadFailed", { message: messageOf(answer) }) });
          return;
        }
        setConfig(answer);
        setDraft(draftFromGucs(answer.gucs));
      })
      .catch((error: unknown) => {
        if (live) setNote({ kind: "error", text: t("pg-console.sessionLoadFailed", { message: error instanceof Error ? error.message : String(error) }) });
      });
    return () => {
      live = false;
    };
  }, [api, entryId]);

  // Read the live state whenever a session id is known, changed or refreshed.
  useEffect(() => {
    let live = true;
    if (entryId === null || effectiveId === undefined) {
      setSession(undefined);
      return () => {
        live = false;
      };
    }
    void api
      .sqlSession(effectiveId)
      .then(answer => {
        if (!live) return;
        if (!answer.ok) {
          if (codeOf(answer) === "sql-session-not-found") {
            setSession(undefined);
            setClosedHint(effectiveId);
            setOpened(current => (current === effectiveId ? undefined : current));
          } else {
            setNote({ kind: "error", text: t("pg-console.sessionLoadFailed", { message: messageOf(answer) }) });
          }
          return;
        }
        setSession(answer);
      })
      .catch((error: unknown) => {
        if (live) setNote({ kind: "error", text: t("pg-console.sessionLoadFailed", { message: error instanceof Error ? error.message : String(error) }) });
      });
    return () => {
      live = false;
    };
  }, [api, effectiveId, entryId, tick]);

  const open = useCallback(async () => {
    if (entryId === null || sessionId === undefined || busy) return;
    setBusy(true);
    setNote(undefined);
    try {
      const answer = await api.openSqlSession({ entryId, sessionId });
      if (!answer.ok) {
        setNote({ kind: "error", text: t("pg-console.sessionOpenFailed", { message: messageOf(answer) }) });
        return;
      }
      setOpened(answer.sqlSessionId);
      setClosedHint(undefined);
      setSession(sessionFromOpen(entryId, answer));
    } catch (error) {
      setNote({ kind: "error", text: t("pg-console.sessionOpenFailed", { message: error instanceof Error ? error.message : String(error) }) });
    } finally {
      setBusy(false);
    }
  }, [api, busy, entryId, sessionId, t]);

  const save = useCallback(
    async (map: Record<string, string>) => {
      if (entryId === null || busy) return;
      setBusy(true);
      setNote(undefined);
      try {
        const answer = await api.saveSessionConfig(entryId, map);
        if (!answer.ok) {
          setNote({ kind: "error", text: t("pg-console.sessionSaveFailed", { message: messageOf(answer) }) });
          return;
        }
        setConfig({ ok: true, gucs: map, storage: answer.storage });
        setDraft(draftFromGucs(map));
        const failed = answer.applied.filter(entry => !entry.ok);
        const applied = answer.applied.length - failed.length;
        const details = failed
          .map(entry => `${entry.sqlSessionId.slice(0, 8)} ${entry.failedGuc?.name ?? "?"} (${entry.failedGuc?.message ?? ""})`)
          .join("; ");
        const text =
          answer.applied.length === 0
            ? t("pg-console.sessionSavedNoSessions")
            : failed.length === 0
              ? t("pg-console.sessionAppliedLine", { ok: applied, failed: 0 })
              : t("pg-console.sessionApplyFailedMany", { ok: applied, failed: failed.length, details });
        setNote({ kind: failed.length === 0 ? "ok" : "error", text });
        setTick(current => current + 1);
      } catch (error) {
        setNote({ kind: "error", text: t("pg-console.sessionSaveFailed", { message: error instanceof Error ? error.message : String(error) }) });
      } finally {
        setBusy(false);
      }
    },
    [api, busy, entryId, t],
  );

  const close = useCallback(async () => {
    if (effectiveId === undefined || busy) return;
    setBusy(true);
    setNote(undefined);
    try {
      // Closing is idempotent and always answers `{ok:true}`; only transport
      // failures can land in the catch.
      await api.closeSqlSession(effectiveId);
      setSession(undefined);
      setOpened(undefined);
      setClosedHint(effectiveId);
      setNote({ kind: "ok", text: t("pg-console.sessionClosedNote") });
    } catch (error) {
      setNote({ kind: "error", text: t("pg-console.sessionSaveFailed", { message: error instanceof Error ? error.message : String(error) }) });
    } finally {
      setBusy(false);
    }
  }, [api, busy, effectiveId, t]);

  const stateLabel = session === undefined ? t("pg-console.sessionStateUnknown") : t(sessionStateKey(session.state));
  const failedGuc = session?.degraded?.failedGuc;

  return (
    <section
      className="pgc-session"
      data-pgc-panel="session"
      data-pgc-session-state={session?.state ?? "none"}
      {...(effectiveId === undefined ? {} : { "data-pgc-session-id": effectiveId })}
    >
      <header className="pgc-session-head">
        <div className="pgc-session-title">
          <h3 className="pgc-session-name">{t("pg-console.sessionTitle")}</h3>
          <span className="pgc-session-state" data-pgc-session-state-label={session?.state ?? "none"}>
            {stateLabel}
          </span>
          {session?.backendPid === undefined ? null : (
            <span className="pgc-session-pid" data-pgc-session-pid={String(session.backendPid)}>
              {t("pg-console.sessionBackend", { pid: session.backendPid })}
            </span>
          )}
          {session?.gucsStale === true ? (
            <span className="pgc-session-stale" data-pgc-session-stale="">
              {t("pg-console.sessionStale")}
            </span>
          ) : null}
          {config === undefined ? null : (
            <span className="pgc-session-storage" data-pgc-session-storage={config.storage}>
              {t("pg-console.sessionStorage", { tier: storageSentence(config.storage, t) })}
            </span>
          )}
        </div>
        <div className="pgc-session-actions">
          <button
            type="button"
            className="pgc-button"
            data-pgc-action="session-open"
            disabled={entryId === null || sessionId === undefined || busy}
            onClick={() => void open()}
          >
            {t("pg-console.sessionOpen")}
          </button>
          <button
            type="button"
            className="pgc-button"
            data-pgc-action="session-refresh"
            disabled={effectiveId === undefined || busy}
            onClick={() => setTick(current => current + 1)}
          >
            {t("pg-console.sessionRefresh")}
          </button>
          <button
            type="button"
            className="pgc-button"
            data-pgc-action="session-close"
            disabled={effectiveId === undefined || busy}
            onClick={() => void close()}
          >
            {t("pg-console.sessionClose")}
          </button>
        </div>
      </header>

      {entryId === null ? <p className="pgc-diagnostic" data-pgc-session-no-entry="">{t("pg-console.sessionNoEntry")}</p> : null}

      {failedGuc === undefined ? null : (
        <p className="pgc-session-degraded" data-pgc-session-degraded={failedGuc.name} role="alert">
          {t("pg-console.sessionDegradedBanner", { name: failedGuc.name, message: failedGuc.message })}
        </p>
      )}

      <table className="pgc-session-grid">
        <thead>
          <tr>
            <th scope="col">{t("pg-console.sessionGucName")}</th>
            <th scope="col">{t("pg-console.sessionGucCurrent")}</th>
            <th scope="col">{t("pg-console.sessionGucDefault")}</th>
          </tr>
        </thead>
        <tbody>
          {SESSION_GUC_WHITELIST.map(name => {
            const current = session?.gucs[name];
            return (
              <tr key={name} data-pgc-guc={name}>
                <td>
                  <code>{name}</code>
                </td>
                <td className="pgc-session-current" data-pgc-guc-current={name}>
                  {current === undefined ? t("pg-console.sessionNoLiveValue") : current}
                </td>
                <td>
                  <input
                    className="pgc-session-input"
                    data-pgc-guc-input={name}
                    aria-label={name}
                    value={draft[name] ?? ""}
                    spellCheck={false}
                    onChange={event => setDraft(previous => ({ ...previous, [name]: event.target.value }))}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <footer className="pgc-session-footer">
        <button
          type="button"
          className="pgc-button"
          data-pgc-action="session-save"
          disabled={entryId === null || busy}
          onClick={() => void save(gucsFromDraft(draft))}
        >
          {t("pg-console.sessionSave")}
        </button>
        <button
          type="button"
          className="pgc-button"
          data-pgc-action="session-clear"
          disabled={entryId === null || busy}
          onClick={() => {
            setDraft(draftFromGucs({}));
            void save({});
          }}
        >
          {t("pg-console.sessionClear")}
        </button>
        {note === undefined ? null : (
          <span className="pgc-session-note" data-pgc-session-note={note.kind}>
            {note.text}
          </span>
        )}
        <p className="pgc-session-hint">{t("pg-console.sessionConsoleNote")}</p>
      </footer>
    </section>
  );
}

/** The saved map a draft currently represents, exported for the component test. */
export function draftMap(draft: Record<string, string>): GucMap {
  return gucsFromDraft(draft);
}
