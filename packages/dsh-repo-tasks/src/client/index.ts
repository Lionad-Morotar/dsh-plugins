/**
 * Client half of dsh-repo-tasks.
 *
 * Slice 1 ships only the package skeleton: the header action UI lands in a
 * later slice. The ModuleLoader still evaluates this entry on page boot, so
 * the module must stay side-effect free and cheap to parse; that constraint is
 * why the placeholder exports nothing it does not need.
 */

/**
 * Mount the client half.
 *
 * Deliberately empty until the header action cell exists. The loader calls
 * `boot` when present and falls back to the default export; exporting neither
 * yet is valid for a skeleton row.
 */
export function apply(): void {}

/**
 * Header cell coordinates. The slot is the per-session conversation header
 * action row, where the shipped occupants (agent team, subagent catalog, job
 * watch) already live; the id pins this cell's seat in that row.
 */
export function describe(): { name: string; slot: string; id: string } {
  return { name: "dsh-repo-tasks", slot: "conversation.session.header.actions", id: "repo-tasks" };
}
