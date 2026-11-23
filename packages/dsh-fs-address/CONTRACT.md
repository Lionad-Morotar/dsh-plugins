# dsh-fs-address 接入契约（草案 v0）

给消费包与第三方插件的接入契约。当前状态：草案，随实现演进，不承诺向后兼容除「稳定契约」一节列出的全部内容。

## 现在能用的两种方式

1. 构建期打包：把 `dsh-fs-address` 作为 workspace 依赖加进自己的包，构建工具（esbuild 等）把用到的模块打进自己的 chunk。本包没有运行期依赖、没有服务协商，版本跟着自己的包走。包的 exports 按模块给出（`kind.ts`、`follow.ts`、`actions.ts`、`copy.ts`、`index.ts`），只引需要的模块可以进一步省体积。
2. 照着契约自己实现：任何包都可以不依赖本包，只要它产出的判断、动作 id 与文案键与本包完全一致，界面行为就会被各消费面平等对待。契约形状：

   - 输入事实：`{ entry: "file" | "directory" | "symlink" | "other" | "missing", followed: "file" | "directory" | "other" | null }`。`entry` 来自 lstat，`followed` 来自跟随后 stat，失败为 `null`。
   - 目标种类：`"file" | "directory" | "missing" | "other"`。断链与路径本身不存在都归 `missing`，链接指向目录归 `directory`。
   - 跟随规则：只有「地址本身是链接且目标是普通文件」跨链接；其余不跨，但结论仍带目标种类、真实地址与描述键。
   - 可读性：只有 `file` 可按文件字节读取。
   - 动作：`{ id, labelKey, path }` 的普通数据，无回调。`id` 取 `"open-directory" | "reveal-parent" | "copy-path"`。
   - 文案键：`fsAddress.target.{file,directory,missing,other}` 与 `fsAddress.action.{openDirectory,revealParent,copyPath}`。

## 动作集合

| 目标种类 | 动作 id（按顺序） | `path` 口径 |
| --- | --- | --- |
| `file` | 无 | 不适用 |
| `directory` | `open-directory`、`copy-path` | 都是真实目标地址 |
| `missing` | `reveal-parent`、`copy-path` | 断链的 canonical 地址是链接自身，前者是它所在的目录，后者是链接路径；复制动作的 labelKey 为 `fsAddress.action.copyLinkPath` |
| `other` | `copy-path` | 真实目标地址 |

任何种类都不含「重试」动作。判断是纯函数，重试只会拿同一份事实再问一遍；能在系统里改变结果的是补上目标或换地址，不是刷新面板。

## 稳定契约

以下形状跨版本视为稳定，改它们等同破坏消费方：

- 类型名与字段：`EntryKind`、`FollowedKind`、`TargetKind`、`AddressFacts`、`FollowInput`、`FollowOutcome`、`AddressActionId`、`AddressAction`、`AddressCopy`；
- 目标种类判定：断链归 `missing`，链接指向目录归 `directory`，非链接只信 `entry`；
- 跟随判定：只有链接且目标为普通文件才跨；
- 可读性：只有 `file` 为可读；
- 动作 id 与顺序：`directory` 为 `open-directory`、`copy-path`；`missing` 为 `reveal-parent`、`copy-path`；`other` 只有 `copy-path`；
- 父目录换算：`parentOf(address)` 无分隔符返回 `.`，根返回自身，其余返回去掉最后一段的地址，两种分隔符都认；
- 文案键名：`fsAddress.target.*` 与 `fsAddress.action.*` 两组拼写，其中 `missing` 的复制动作使用 `fsAddress.action.copyLinkPath`；
- 中文与英文两份字典的键集一致。

## 明确不承诺

- 不做 IO：本包不 stat、不 realpath、不读环境变量，也不替调用方解析链接；真实绝对地址必须由调用方给出。
- 不接管渲染：动作没有回调，打开目录、显示文件管理器、写剪贴板都由消费包实现。
- 不注册 locale：`ZH` / `EN` 只是普通对象，注册到宿主 locale 服务是消费包的事。
- 不决定工作区口径：是否在工作区内、是否转成相对拼写、能否预览，全部留给消费包。
- 不做地址归一化：除 `parentOf` 求父目录外，本包不改写地址；调用方传入的必须是绝对地址。`parentOf` 是纯字符串换算（两种分隔符、尾随分隔符先去掉、根返回自身、无分隔符返回 `.`），不 import `node:path`，因为本包会被浏览器侧打包。
- 不保证跨版本不变的实现细节：除「稳定契约」一节列出的形状外，模块拆分、私有常量与实现方式都可能随版本调整。
