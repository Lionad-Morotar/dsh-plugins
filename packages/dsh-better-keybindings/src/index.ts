// Host half of dsh-better-keybindings. The Loader mounts both halves by
// package name; navigation and shortcut registration stay in the optional
// client service scope so the host half remains a no-op.
export const name = "dsh-better-keybindings";
export const inject: string[] = [];

export function apply(): void {}
