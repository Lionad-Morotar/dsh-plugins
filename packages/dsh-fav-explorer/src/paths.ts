/* Only current-user ~ needs host home; dot normalization never checks whether a path exists. */
import { FavoriteInputError } from "./shared.ts";

export interface AbsolutePathParts {
  readonly prefix: string;
  readonly rest: string;
  readonly separator: "/" | "\\";
}

const WINDOWS_ABSOLUTE = /^[A-Za-z]:[\\/]/;
const UNC_ABSOLUTE = /^(?:\\\\|\/\/)/;

/** Whether a spelling is already absolute on POSIX, a drive, or a UNC share. */
export function isAbsoluteFavoritePath(target: string): boolean {
  return target.startsWith("/") || WINDOWS_ABSOLUTE.test(target) || UNC_ABSOLUTE.test(target);
}

/** Only the current user's tilde expands; `~user` remains an ordinary relative name. */
export function isTildeFavoritePath(target: string): boolean {
  return target === "~" || target.startsWith("~/") || target.startsWith("~\\");
}

function separatorOf(target: string): "/" | "\\" {
  return target.includes("\\") && !target.includes("/") ? "\\" : "/";
}

function splitAbsolute(target: string): AbsolutePathParts | undefined {
  const drive = /^([A-Za-z]:)([\\/])([\s\S]*)$/.exec(target);
  if (drive !== null) {
    const prefix = drive[1];
    const separator = drive[2] === "\\" ? "\\" : "/";
    if (prefix === undefined || separator === undefined) return undefined;
    return { prefix: `${prefix}${separator}`, rest: drive[3] ?? "", separator };
  }
  if (UNC_ABSOLUTE.test(target)) {
    const match = /^(\\\\|\/\/)([^\\/]+)[\\/]+([^\\/]+)(?:[\\/]([\s\S]*))?$/.exec(target);
    if (match === null) return { prefix: target.slice(0, 2), rest: target.slice(2), separator: separatorOf(target) };
    const root = match[1];
    const server = match[2];
    const share = match[3];
    if (root === undefined || server === undefined || share === undefined) return undefined;
    const separator = separatorOf(target);
    return { prefix: `${root}${server}${separator}${share}`, rest: match[4] ?? "", separator };
  }
  if (target.startsWith("/")) return { prefix: "/", rest: target.replace(/^\/+/, ""), separator: "/" };
  return undefined;
}

function normalizeSegments(rest: string): string[] {
  const segments: string[] = [];
  for (const segment of rest.split(/[\\/]/)) {
    if (segment === "" || segment === ".") continue;
    if (segment === "..") {
      segments.pop();
      continue;
    }
    segments.push(segment);
  }
  return segments;
}

/** Normalize dot segments only: no realpath, existence check, case folding, or symlink resolution. */
export function normalizeFavoriteAbsolutePath(target: string): string {
  const parts = splitAbsolute(target);
  if (parts === undefined) throw new FavoriteInputError(`dsh-fav-explorer: 收藏路径不是绝对路径: ${target}`);
  const segments = normalizeSegments(parts.rest);
  const root = parts.prefix.endsWith(parts.separator) ? parts.prefix : `${parts.prefix}${parts.separator}`;
  const body = segments.join(parts.separator);
  const trailing = /[\\/]$/.test(target) && body !== "" ? parts.separator : "";
  return `${root}${body}${trailing}`;
}

function joinLiteral(base: string, target: string): string {
  const separator = separatorOf(base);
  return `${base.replace(/[\\/]+$/, "")}${separator}${target}`;
}

/** Resolve one raw favorite against host home and the current session cwd, without touching disk. */
export function resolveFavoritePath(
  request: { readonly resourcePath: string; readonly cwd: string },
  home: string,
): string {
  const raw = request.resourcePath;
  if (raw.trim() === "") throw new FavoriteInputError("dsh-fav-explorer: 收藏资源路径不能为空");
  if (isTildeFavoritePath(raw)) {
    if (home === "") throw new FavoriteInputError("dsh-fav-explorer: 宿主用户目录不可用，无法解析 ~ 收藏路径");
    return normalizeFavoriteAbsolutePath(raw === "~" ? home : joinLiteral(home, raw.slice(2)));
  }
  if (isAbsoluteFavoritePath(raw)) return normalizeFavoriteAbsolutePath(raw);
  if (request.cwd === "" || !isAbsoluteFavoritePath(request.cwd)) {
    throw new FavoriteInputError("dsh-fav-explorer: 当前会话工作目录不可用，无法解析相对收藏路径");
  }
  return normalizeFavoriteAbsolutePath(joinLiteral(request.cwd, raw));
}
