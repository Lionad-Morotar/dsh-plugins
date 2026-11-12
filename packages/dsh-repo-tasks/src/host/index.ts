/**
 * Host half of dsh-repo-tasks.
 *
 * Slice 1 ships only the package skeleton: the task-process ledger and the
 * API routes land in a later slice, so apply is a no-op. The registration
 * coordinates are already final because the client half and PAGES.md index
 * against them.
 */

/**
 * Loader row name; must match the id in `cordis.patch.yml`.
 */
export const name = "dsh-repo-tasks";

/**
 * Mount the host half.
 *
 * Deliberately empty until the task ledger exists; keeping the export now is
 * what makes the skeleton loadable, and an empty apply is the difference
 * between "row pending" and "row mounted" in Cordis.
 */
export function apply(): void {}

/**
 * Registration coordinates, useful to host-side diagnostics.
 */
export function describe(): { name: string; slot: string; id: string } {
  return { name, slot: "conversation.session.header.actions", id: "repo-tasks" };
}
