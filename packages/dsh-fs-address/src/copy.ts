export type TargetDescriptionKey =
  | "fsAddress.target.file"
  | "fsAddress.target.directory"
  | "fsAddress.target.missing"
  | "fsAddress.target.other";

export type AddressActionLabelKey =
  | "fsAddress.action.openDirectory"
  | "fsAddress.action.revealParent"
  | "fsAddress.action.copyPath"
  | "fsAddress.action.copyLinkPath";

export type AddressCopyKey = TargetDescriptionKey | AddressActionLabelKey;

/**
 * Both locales share this shape so a renamed or dropped key fails typecheck
 * instead of reaching a surface as an empty label.
 */
export interface AddressCopy {
  readonly "fsAddress.target.file": string;
  readonly "fsAddress.target.directory": string;
  readonly "fsAddress.target.missing": string;
  readonly "fsAddress.target.other": string;
  readonly "fsAddress.action.openDirectory": string;
  readonly "fsAddress.action.revealParent": string;
  readonly "fsAddress.action.copyPath": string;
  readonly "fsAddress.action.copyLinkPath": string;
}

export const ZH: AddressCopy = {
  "fsAddress.target.file": "文件",
  "fsAddress.target.directory": "目录",
  "fsAddress.target.missing": "链接目标不存在",
  "fsAddress.target.other": "特殊文件",
  "fsAddress.action.openDirectory": "打开目标目录",
  "fsAddress.action.revealParent": "在文件管理器显示链接所在目录",
  "fsAddress.action.copyPath": "复制目标路径",
  "fsAddress.action.copyLinkPath": "复制链接路径",
};

export const EN: AddressCopy = {
  "fsAddress.target.file": "File",
  "fsAddress.target.directory": "Folder",
  "fsAddress.target.missing": "Link target is missing",
  "fsAddress.target.other": "Special file",
  "fsAddress.action.openDirectory": "Open target folder",
  "fsAddress.action.revealParent": "Show the folder containing the link",
  "fsAddress.action.copyPath": "Copy target path",
  "fsAddress.action.copyLinkPath": "Copy link path",
};
