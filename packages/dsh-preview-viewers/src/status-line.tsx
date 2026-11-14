/**
 * The line a surface paints while its bytes or its decode are in flight.
 *
 * Shared so the live-region props cannot drift between families: `status` with
 * a polite live setting is announced once the reader is idle, which is the right
 * weight for a wait. A failure is not this line; it keeps `role=alert` on its
 * own container, and the two are never nested, so a reader hears each once.
 * @param props - the already translated message.
 * @returns the status paragraph.
 */
export function StatusLine(props: { readonly children: string }): React.ReactElement {
  return (
    <p className="preview-more-status" role="status" aria-live="polite">
      {props.children}
    </p>
  );
}
