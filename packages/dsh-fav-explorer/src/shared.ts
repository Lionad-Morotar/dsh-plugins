/* Validation preserves extension fields and raw resource paths; append never normalizes them. */
export interface FavoritesGroup {
  label: string;
  children: FavoritesNode[];
  [extension: string]: unknown;
}

export interface FavoritesLeaf {
  label: string;
  resourcePath: string;
  [extension: string]: unknown;
}

export type FavoritesNode = FavoritesGroup | FavoritesLeaf;
export type FavoritesDocument = FavoritesNode[];

export interface FlattenedFavorite {
  key: string;
  indexes: number[];
  index: number;
  label: string;
  resourcePath: string;
  groups: string[];
  node: FavoritesLeaf;
}

export interface AddFavoriteInput {
  group: string;
  label: string;
  resourcePath: string;
}

export interface ListFavoritesRequest {}

export interface ResolveFavoritePathRequest {
  resourcePath: string;
  cwd: string;
}

export type AddFavoriteRequest = AddFavoriteInput;

export interface FavoritesListResult {
  configPath: string;
  document: FavoritesDocument;
}

export interface AddFavoriteResult extends FavoritesListResult {
  item: FavoritesLeaf;
  added: boolean;
}

export const FAV_STORAGE_SERVICE = "favStorage";

export interface AppendFavoriteResult {
  document: FavoritesDocument;
  item: FavoritesLeaf;
  added: boolean;
}

export class FavoritesFormatError extends Error {
  override name = "FavoritesFormatError";
}

export class FavoriteInputError extends Error {
  override name = "FavoriteInputError";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasOwn(node: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(node, key);
}

function validateNode(value: unknown, path: string): void {
  if (!isRecord(value)) {
    throw new FavoritesFormatError(`dsh-fav-explorer: 收藏配置 ${path} 必须是组或收藏项对象`);
  }
  if (typeof value.label !== "string" || value.label.trim() === "") {
    throw new FavoritesFormatError(`dsh-fav-explorer: 收藏配置 ${path} 缺少非空 label`);
  }
  if (hasOwn(value, "children")) {
    if (!Array.isArray(value.children)) {
      throw new FavoritesFormatError(`dsh-fav-explorer: 收藏配置 ${path}.children 必须是数组`);
    }
    value.children.forEach((child, index) => validateNode(child, `${path}.children[${String(index)}]`));
    return;
  }
  if (typeof value.resourcePath !== "string" || value.resourcePath.trim() === "") {
    throw new FavoritesFormatError(`dsh-fav-explorer: 收藏配置 ${path} 缺少非空 resourcePath`);
  }
}

/** Validate without normalizing so every extension field and path survives a write. */
export function parseFavoritesDocument(value: unknown): FavoritesDocument {
  if (!Array.isArray(value)) {
    throw new FavoritesFormatError("dsh-fav-explorer: 收藏配置根节点必须是数组");
  }
  value.forEach((node, index) => validateNode(node, `$[${String(index)}]`));
  return value as FavoritesDocument;
}

export function isFavoritesGroup(node: FavoritesNode): node is FavoritesGroup {
  return hasOwn(node, "children");
}

/** Index paths are stable for a given document and remain useful as UI keys. */
export function flattenFavorites(document: FavoritesDocument): FlattenedFavorite[] {
  const rows: FlattenedFavorite[] = [];
  const visit = (nodes: FavoritesNode[], groups: string[], parents: number[]): void => {
    nodes.forEach((node, index) => {
      const indexes = [...parents, index];
      if (isFavoritesGroup(node)) {
        visit(node.children, [...groups, node.label], indexes);
        return;
      }
      rows.push({
        key: indexes.join("/"),
        indexes,
        index: rows.length,
        label: node.label,
        resourcePath: node.resourcePath,
        groups,
        node,
      });
    });
  };
  visit(document, [], []);
  return rows;
}

/** Groups and leaves may share a label; group traversal only selects a group. */
export function appendFavorite(document: FavoritesDocument, input: AddFavoriteInput): AppendFavoriteResult {
  const segments = input.group.split("/").map(segment => segment.trim());
  if (segments.some(segment => segment === "")) {
    throw new FavoriteInputError("dsh-fav-explorer: 组路径不能为空，且 / 两侧必须都有组名");
  }
  if (input.label.trim() === "") throw new FavoriteInputError("dsh-fav-explorer: 收藏名称不能为空");
  if (input.resourcePath.trim() === "") throw new FavoriteInputError("dsh-fav-explorer: 资源路径不能为空");

  const item: FavoritesLeaf = { label: input.label, resourcePath: input.resourcePath };
  let located = item;
  let added = true;
  const insert = (nodes: FavoritesNode[], depth: number): FavoritesNode[] => {
    if (depth === segments.length) {
      const existing = nodes.find(node =>
        !isFavoritesGroup(node) && node.label === input.label && node.resourcePath === input.resourcePath,
      );
      if (existing !== undefined && !isFavoritesGroup(existing)) {
        located = existing;
        added = false;
        return nodes;
      }
      return [...nodes, item];
    }
    const label = segments[depth];
    const groupIndex = nodes.findIndex(node => isFavoritesGroup(node) && node.label === label);
    if (groupIndex < 0) {
      if (nodes.some(node => !isFavoritesGroup(node) && node.label === label)) {
        throw new FavoriteInputError(`dsh-fav-explorer: 组路径 ${segments.slice(0, depth + 1).join("/")} 已被同名收藏项占用`);
      }
      return [...nodes, { label: label ?? "", children: insert([], depth + 1) }];
    }
    const group = nodes[groupIndex];
    if (group === undefined || !isFavoritesGroup(group)) throw new FavoriteInputError("dsh-fav-explorer: 目标组不可读");
    const children = insert(group.children, depth + 1);
    if (!added) return nodes;
    return nodes.map((node, index) => index === groupIndex ? { ...node, children } : node);
  };

  return { document: insert(document, 0), item: located, added };
}
