# dsh-fs-address

`dsh-fs-address` 是 DeepSeek Harness 文件地址判断的共享源码包：一个路径是链接还是文件、跟随后落在哪、跟不了时给读者什么动作，只在这里实现一次。内部源码包：无 `lib`、不挂 Loader、不发行，消费包以 workspace 依赖在构建期把源码打进自己的 chunk（与 `dsh-resize`、`dsh-text-highlight` 同类）。

包只做纯判断：不 import 任何 `node:` 内置模块、不做 IO、不读环境变量。`lstat`、`stat` 与链接目标解析由调用方完成，结果作为入参传进来；动作是数据，渲染、剪贴板与打开目录由消费包自己接线。

## 模块

包按职责拆成四个模块，入口 `index.ts` 全量 re-export：

- `kind.ts`：`EntryKind`、`FollowedKind`、`TargetKind`、`AddressFacts`、`targetKindOf(facts)`。把 lstat 与跟随 stat 两个事实折成读者视角的目标种类。
- `follow.ts`：`FollowInput`、`FollowOutcome`、`shouldFollow(kind, linked)`、`followOutcome(input)`。回答该不该跨过链接，并给出可读性、真实地址与目标描述键。
- `actions.ts`：`AddressActionId`、`AddressAction`、`addressActions(kind, address)`、`parentOf(address)`。按目标种类给出可行动作数据，并做唯一的字符串换算：求父目录。
- `copy.ts`：`ZH` / `EN` 两套字典，外加 `AddressCopy`、`TargetDescriptionKey`、`AddressActionLabelKey`、`AddressCopyKey`。
- `index.ts`：全量 re-export。

## 目标种类

调用方先 `lstat` 路径本身；只有结果是符号链接时才需要再 `stat` 一次跟随后的事实，失败传 `null`。

| lstat（`entry`） | 跟随 stat（`followed`） | `targetKindOf` |
| --- | --- | --- |
| `symlink` | `file` | `file` |
| `symlink` | `directory` | `directory` |
| `symlink` | `other` | `other` |
| `symlink` | `null` | `missing` |
| `file` / `directory` / `other` / `missing` | 不读取 | 与 `entry` 相同 |

断链归 `missing` 而不是单独的错误态：它和「路径本来就不存在」一样没有字节可读，恢复动作也相同（显示上级目录、复制目标路径）；分成两种空状态只会让每个消费面各写一遍。

非链接的 `lstat` 结果是唯一事实源。普通文件的 `stat` 即便失败也不能把刚被 lstat 看到的条目变成 `missing`，所以 `followed` 只对 `symlink` 生效。

## 跟随结论

`shouldFollow(kind, linked)` 只在「地址本身是链接且目标是普通文件」时为 `true`。目录、特殊文件与断链都不跨，但这不是错误分支：`followOutcome` 仍然返回目标种类、真实地址与描述键，面板据此解释这个链接指向什么，而不是报一个笼统的读取失败。

`FollowOutcome` 字段：

| 字段 | 含义 |
| --- | --- |
| `kind` | 目标种类 |
| `follow` | 本次是否跨过链接。普通文件为 `false`，但照样可读 |
| `readable` | 目标能否按文件字节读取，只有 `file` 为 `true` |
| `address` | 调用方解析出的真实绝对地址 |
| `descriptionKey` | 给读者的目标描述，取 `copy.ts` 的键 |

```ts
const outcome = followOutcome({ linked: true, address: "/real/docs", kind: "directory" });
// { kind: "directory", follow: false, readable: false,
//   address: "/real/docs", descriptionKey: "fsAddress.target.directory" }

const line = ZH[outcome.descriptionKey]; // "目录"
```

`follow` 与 `readable` 分开是因为它们回答不同问题：前者记录这次读取有没有跨链接，后者记录目标有没有字节可读。非链接的普通文件 `follow` 为 `false`、`readable` 为 `true`；链接到普通文件两者都为 `true`。

## 动作

`addressActions(kind, address)` 返回有序动作列表。动作是普通数据，只有 id、文案键与目标路径，没有回调；消费包自己接剪贴板、打开目录或调用文件管理器。

| 目标种类 | 动作（按顺序） |
| --- | --- |
| `file` | 空。可读文件直接打开，不需要解释面板 |
| `directory` | `open-directory`（打开目标目录）、`copy-path`（复制目标路径） |
| `missing` | `reveal-parent`（在文件管理器显示链接所在目录，`path` 已是父目录）、`copy-path`（复制链接自身的路径，`labelKey` 为 `copyLinkPath`） |
| `other` | `copy-path`。FIFO 这类特殊文件没有更有解释力的目录动作 |

任何种类都不提供「重试」：判断是纯函数，重试只会重复同一个输入；能改变结果的是读者在系统里补上目标或换一个地址。

```ts
const actions = addressActions("missing", "/real/docs/gone.md");
// [{ id: "reveal-parent", labelKey: "fsAddress.action.revealParent", path: "/real/docs" },
//  { id: "copy-path", labelKey: "fsAddress.action.copyLinkPath", path: "/real/docs/gone.md" }]
```

## 父目录

`parentOf(address)` 是包内自带的纯字符串换算，只服务 `reveal-parent` 动作：给一个绝对地址，回答它的父目录。

| 输入 | 输出 |
| --- | --- |
| `/a/b/c` | `/a/b` |
| `/a` | `/` |
| `a` | `.` |
| `C:\a\b` | `C:\a` |
| `C:\a` | `C:\` |

两种分隔符都算分隔符，因为地址可能在任一平台上写出。尾随分隔符先去掉；根（`/` 与 `C:\`）是它自己的父目录，与 `dirname` 在这两种根上的答案一致；没有分隔符的名字没有可指的父目录，返回 `.`。

这里刻意不用 `node:path`：本包会被浏览器侧打包，`node:path` 在那个环境里不存在。让共享纯函数只在宿主可用，消费包就只好各自再写一份。`test/purity.test.ts` 断言 `src/` 下每个模块都不 import `node:`。

## 文案

`ZH` 与 `EN` 是普通对象，形状由 `AddressCopy` 约束：少一个键或多一个键都过不了 typecheck。键名分两组：

- `fsAddress.target.*`：目标描述，按 `TargetKind` 各一条；
- `fsAddress.action.*`：动作文案，`openDirectory`、`revealParent`、`copyPath`、`copyLinkPath`。

字典本身不含语种注册逻辑，消费包按自己的 locale 服务注册这两份对象。

## 为什么不做端点

本包不做宿主端点，也不接受「统一到一个地址服务」的收法。判断的输入是调用方手里的文件系统事实（lstat 与跟随 stat），端点的输入是会话、cwd 与权限模型，两者不是同一层：一个共享端点会把「谁能读这个路径」的裁决权从宿主搬到本包，而各消费面的授权口径并不相同（文件面板有按工作区的 grant，右侧栏沿用会话授权）。本包只保证同一份事实在哪儿判都得到同一个答案，IO 与授权留在各自的宿主半。

## 消费方

- [`dsh-fs-explorer`](../dsh-fs-explorer/README.md)：宿主半的 `locate` 用 `targetKindOf` 与 `addressActions` 回答链接落点与恢复动作；客户端两个读取器用 `followOutcome` 判断该不该跨链接。
- [`dsh-preview-more`](../dsh-preview-more/README.md)：宿主半的 `previewMoreAddress/locate` 用 `targetKindOf` 换算链接目标种类。

两个包都在构建期把源码打进自己的 chunk，本包没有运行期依赖。

## 开发

```sh
pnpm --filter dsh-fs-address test
pnpm --filter dsh-fs-address typecheck
```

## 边界

- 不读文件系统：不 import 任何 `node:` 内置模块，不 stat、不 realpath、不读环境变量。所有文件系统事实由调用方作为入参传进来。
- 不解析链接：真实绝对地址由调用方解析后传入，本包只负责判断与描述。
- 不渲染：动作没有回调，本包不知道剪贴板、文件管理器或宿主路由长什么样。
- 不决定工作区口径：地址是否在工作区内、要不要转成相对拼写，由消费包自己拥有。
- 不做路径归一化：`address` 必须已经是绝对地址，其余地址原样保留；唯一的换算是 `reveal-parent` 的父目录，由 `parentOf` 从字符串算出。
