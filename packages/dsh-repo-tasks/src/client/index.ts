/**
 * Client half of dsh-repo-tasks: one session-header action that lists the
 * workspace's runnable package scripts and tracks the tasks started from
 * them. All transport goes through the host's five repo-tasks routes behind
 * the api face; this plugin holds no transport state of its own.
 *
 * The context is typed structurally, same as the terminal dock's entry:
 * the loader hands a cordis context at runtime, and the client bundle only
 * needs these three seats to do its work. Host augmentation packages are
 * deliberately not imported for types either: third-party entry types stay
 * self-sufficient, same discipline as the testboard/arch/fs-explorer
 * entries, and the namespace declaration below needs no host d.ts merge.
 */
import { createRepoTasksApi } from "./api.ts";
import { en, NS, zh, type RepoTasksKey } from "./locales.ts";
import { RepoTasksAction, type RepoTasksInjected } from "./RepoTasksAction.tsx";
import { ensureActionStyles } from "./styles.ts";

declare module "@deepseek-ai/dsh-client-ui-slots" {
  interface LocaleNamespaceMap {
    /** Repo-task list copy. */
    "repoTasks": RepoTasksKey;
  }
}

export type { RepoTasksActionProps, RepoTasksInjected } from "./RepoTasksAction.tsx";

/** The slice of the client context this entry uses. */
export interface ClientContextLike {
  readonly slots: {
    inject(slot: string, factory: () => () => void): () => void;
    register(options: Record<string, unknown>, component: unknown): () => void;
  };
  readonly locale: {
    register(namespace: string, dictionaries: Record<string, Record<string, string>>): () => void;
  };
  effect(setup: () => void | (() => void), label?: string): void;
}

/** Required services: the slot registry and the dictionaries. */
export const inject = ["slots", "locale"];

/**
 * Client plugin body: install the action stylesheet, register the
 * dictionaries and the header action. The api face is built once per
 * registration and closes over nothing but the fetch binding.
 * @param ctx - the client context slice above.
 */
export function apply(ctx: ClientContextLike): void {
  ensureActionStyles();
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "repo-tasks: dictionaries");
  ctx.slots.inject(
    "conversation.session.header.actions",
    () => ctx.slots.register({
      name: "conversation.session.header.actions",
      id: "repo-tasks",
      // Repo tasks follow the job list in the header actions band.
      order: 30,
      locale: NS,
      inject: (): RepoTasksInjected => ({ api: createRepoTasksApi() }),
    }, RepoTasksAction),
  );
}
