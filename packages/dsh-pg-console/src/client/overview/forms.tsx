/**
 * The overview's editing surfaces: the two forms and the two inline panels.
 *
 * They are controlled components with no state of their own — the overview owns
 * every draft, so a reload, a cancel or a failed save can never leave a second
 * copy of the form behind. `useId` keeps the label associations unique when both
 * forms are open on the same page.
 */
import { useId } from "react";

import type { EnvCandidateWire, SslMode } from "../../shared.ts";
import type { Translate } from "../copy.ts";
import type { EntryFormState, InstanceFormState } from "./model.ts";

export interface InstanceEditorProps {
  readonly form: InstanceFormState;
  readonly titleKey: "pg-console.formTitleCreateInstance" | "pg-console.formTitleEditInstance";
  readonly onChange: (form: InstanceFormState) => void;
  readonly onSubmit: () => void;
  readonly onCancel: () => void;
  readonly t: Translate;
}

/**
 * The instance form.
 *
 * The password input is never prefilled: an edit form that showed a stored
 * password would have to receive it from the host first, which is exactly what
 * the registry read refuses to do. Its placeholder says what an empty field
 * means instead.
 * @param props - the draft and the handlers.
 */
export function InstanceEditor({ form, titleKey, onChange, onSubmit, onCancel, t }: InstanceEditorProps) {
  const id = useId();
  const field = (name: string): string => `${id}-${name}`;
  const editing = form.id !== undefined;

  return (
    <form
      className="pgc-panel pgc-form"
      data-pgc-form="instance"
      onSubmit={event => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <h2 className="pgc-panel-title">{t(titleKey)}</h2>
      <div className="pgc-form-grid">
        <label htmlFor={field("label")}>{t("pg-console.formLabel")}</label>
        <input
          id={field("label")}
          data-pgc-field="label"
          value={form.label}
          onChange={event => onChange({ ...form, label: event.target.value })}
        />
        <label htmlFor={field("host")}>{t("pg-console.formHost")}</label>
        <input
          id={field("host")}
          data-pgc-field="host"
          value={form.host}
          onChange={event => onChange({ ...form, host: event.target.value })}
        />
        <label htmlFor={field("port")}>{t("pg-console.formPort")}</label>
        <input
          id={field("port")}
          data-pgc-field="port"
          inputMode="numeric"
          value={form.port}
          onChange={event => onChange({ ...form, port: event.target.value })}
        />
        <label htmlFor={field("user")}>{t("pg-console.formUser")}</label>
        <input
          id={field("user")}
          data-pgc-field="user"
          value={form.user}
          onChange={event => onChange({ ...form, user: event.target.value })}
        />
        <label htmlFor={field("ssl")}>{t("pg-console.formSsl")}</label>
        <select
          id={field("ssl")}
          data-pgc-field="ssl"
          value={form.ssl}
          onChange={event => onChange({ ...form, ssl: event.target.value as SslMode })}
        >
          <option value="disable">disable</option>
          <option value="prefer">prefer</option>
          <option value="require">require</option>
        </select>
        <span className="pgc-form-label">{t("pg-console.formCredentialKind")}</span>
        <span className="pgc-form-radios">
          <label>
            <input
              type="radio"
              name={field("credential")}
              data-pgc-field="credential-inline"
              checked={form.credentialKind === "inline"}
              onChange={() => onChange({ ...form, credentialKind: "inline" })}
            />
            {t("pg-console.formCredentialInline")}
          </label>
          <label>
            <input
              type="radio"
              name={field("credential")}
              data-pgc-field="credential-env"
              checked={form.credentialKind === "env"}
              onChange={() => onChange({ ...form, credentialKind: "env" })}
            />
            {t("pg-console.formCredentialEnv")}
          </label>
        </span>
        {form.credentialKind === "inline" ? (
          <>
            <label htmlFor={field("password")}>{t("pg-console.formPassword")}</label>
            <input
              id={field("password")}
              data-pgc-field="password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              placeholder={editing ? t("pg-console.formPasswordKeep") : ""}
              onChange={event => onChange({ ...form, password: event.target.value })}
            />
          </>
        ) : (
          <>
            <label htmlFor={field("envFile")}>{t("pg-console.formEnvFile")}</label>
            <input
              id={field("envFile")}
              data-pgc-field="env-file"
              value={form.envFile}
              onChange={event => onChange({ ...form, envFile: event.target.value })}
            />
            <label htmlFor={field("envKey")}>{t("pg-console.formEnvKey")}</label>
            <input
              id={field("envKey")}
              data-pgc-field="env-key"
              value={form.envKey}
              onChange={event => onChange({ ...form, envKey: event.target.value })}
            />
          </>
        )}
      </div>
      <div className="pgc-form-actions">
        <button type="submit" className="pgc-button" data-pgc-action="submit-instance">
          {t("pg-console.save")}
        </button>
        <button type="button" className="pgc-button" data-pgc-action="cancel-form" onClick={onCancel}>
          {t("pg-console.cancel")}
        </button>
      </div>
    </form>
  );
}

export interface EntryEditorProps {
  readonly form: EntryFormState;
  readonly titleKey: "pg-console.formTitleCreateEntry" | "pg-console.formTitleEditEntry";
  readonly onChange: (form: EntryFormState) => void;
  readonly onSubmit: () => void;
  readonly onCancel: () => void;
  readonly t: Translate;
}

/** The entry form: one database on an instance. */
export function EntryEditor({ form, titleKey, onChange, onSubmit, onCancel, t }: EntryEditorProps) {
  const id = useId();
  const field = (name: string): string => `${id}-${name}`;

  return (
    <form
      className="pgc-panel pgc-form"
      data-pgc-form="entry"
      onSubmit={event => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <h2 className="pgc-panel-title">{t(titleKey)}</h2>
      <div className="pgc-form-grid">
        <label htmlFor={field("database")}>{t("pg-console.formDatabase")}</label>
        <input
          id={field("database")}
          data-pgc-field="database"
          value={form.database}
          onChange={event => onChange({ ...form, database: event.target.value })}
        />
        <label htmlFor={field("label")}>{t("pg-console.formEntryLabel")}</label>
        <input
          id={field("label")}
          data-pgc-field="entry-label"
          value={form.label}
          onChange={event => onChange({ ...form, label: event.target.value })}
        />
        <label htmlFor={field("searchPath")}>{t("pg-console.formSearchPath")}</label>
        <input
          id={field("searchPath")}
          data-pgc-field="search-path"
          value={form.searchPath}
          onChange={event => onChange({ ...form, searchPath: event.target.value })}
        />
        <span className="pgc-form-label">{t("pg-console.formReadOnly")}</span>
        <label className="pgc-form-check">
          <input
            type="checkbox"
            data-pgc-field="read-only"
            checked={form.readOnly}
            onChange={event => onChange({ ...form, readOnly: event.target.checked })}
          />
          {t("pg-console.readOnly")}
        </label>
      </div>
      <div className="pgc-form-actions">
        <button type="submit" className="pgc-button" data-pgc-action="submit-entry">
          {t("pg-console.save")}
        </button>
        <button type="button" className="pgc-button" data-pgc-action="cancel-form" onClick={onCancel}>
          {t("pg-console.cancel")}
        </button>
      </div>
    </form>
  );
}

export interface ConfirmPanelProps {
  readonly message: string;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
  readonly t: Translate;
}

/** The inline delete confirmation. */
export function ConfirmPanel({ message, onConfirm, onCancel, t }: ConfirmPanelProps) {
  return (
    <section className="pgc-panel pgc-confirm" data-pgc-confirm="" role="alertdialog" aria-label={t("pg-console.confirmDelete")}>
      <p className="pgc-panel-body">{message}</p>
      <div className="pgc-form-actions">
        <button type="button" className="pgc-button pgc-danger" data-pgc-action="confirm-delete" onClick={onConfirm}>
          {t("pg-console.confirmDelete")}
        </button>
        <button type="button" className="pgc-button" data-pgc-action="cancel-delete" onClick={onCancel}>
          {t("pg-console.cancel")}
        </button>
      </div>
    </section>
  );
}

export interface CandidatesPanelProps {
  readonly file: string;
  readonly items: readonly EnvCandidateWire[];
  readonly error?: string;
  readonly onUse: (candidate: EnvCandidateWire) => void;
  readonly onCancel: () => void;
  readonly t: Translate;
}

/**
 * The env-candidate list.
 *
 * A candidate is one line: where it came from, where it points, and a button
 * that turns it into a prefilled instance form. The password is never part of
 * the line — only whether one exists.
 */
export function CandidatesPanel({ file, items, error, onUse, onCancel, t }: CandidatesPanelProps) {
  return (
    <section className="pgc-panel pgc-candidates" data-pgc-candidates="">
      <h2 className="pgc-panel-title">{t("pg-console.candidatesTitle")}</h2>
      <p className="pgc-diagnostic pgc-candidate-file">{file}</p>
      {error === undefined ? null : (
        <p className="pgc-error" data-pgc-failure="">
          {error}
        </p>
      )}
      <ul className="pgc-candidate-list">
        {items.map(candidate => (
          <li key={candidate.key} className="pgc-candidate" data-pgc-candidate="" data-key={candidate.key}>
            <code className="pgc-candidate-key">{candidate.key}</code>
            {candidate.parseError === undefined ? (
              <span className="pgc-candidate-target">
                {candidate.host}:{String(candidate.port)}/{candidate.database} · {candidate.user} ·{" "}
                {candidate.hasPassword ? t("pg-console.credentialInline") : t("pg-console.credentialInlineEmpty")}
              </span>
            ) : (
              <span className="pgc-error">{t("pg-console.candidateParseError", { reason: candidate.parseError })}</span>
            )}
            <button
              type="button"
              className="pgc-button"
              data-pgc-action="use-candidate"
              disabled={candidate.parseError !== undefined}
              onClick={() => onUse(candidate)}
            >
              {t("pg-console.candidateUse")}
            </button>
          </li>
        ))}
      </ul>
      <div className="pgc-form-actions">
        <button type="button" className="pgc-button" data-pgc-action="cancel-candidates" onClick={onCancel}>
          {t("pg-console.cancel")}
        </button>
      </div>
    </section>
  );
}
