/**
 * Browser-half entry.
 *
 * The build wraps this module's compiled text inside a ModuleLoader factory, so
 * the file only has to produce the plugin object the loader mounts. It is empty
 * in this slice: the trigger button, the shortcut and the panel all arrive with
 * the search slice, and each of them needs a slot or a service this row has not
 * declared yet.
 *
 * @module dsh-chat-search
 */

/** The object the loader factory returns; the shape mirrors the host half. */
export const clientPlugin = {
  name: "dsh-chat-search",

  /**
   * Services the plugin reads.
   *
   * Empty rather than omitted: Cordis hands out a guarded property for services
   * a plugin did not ask for, so the list is what makes a service legal to read
   * at all, not an ordering hint. It grows with the first real read.
   */
  inject: [] as string[],

  /** Nothing to mount yet; the returned disposer is the loader's contract. */
  apply(): () => void {
    return () => undefined;
  },
};

export default clientPlugin;
