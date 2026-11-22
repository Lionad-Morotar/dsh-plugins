# 发布产物与投稿台账

投稿的材料来自发布事实，投稿的结果进台账。这一份管两头：发布侧要能给出哪些可安装产物，台账侧要能回答每个面现在到了哪一步。

## 发布三件套

- npm 包：多数目录的默认可安装坐标，也是 hub 判断「能否进 DSH 插件中心」的事实
- GitHub Release 的 `.tgz`：npm 未就绪或新包被扫描时的临时安装通道
- 自建 format-1 索引：没有中央目录时，用户手动添加索引源的那条路

三件不是必须同时存在。没有 Release 时，tag 加 npm 仍然成立；没有自建索引时，只影响「Discover 里能不能搜到」。

## npm

- 新包发布后可能先出现 `0.0.0-stage` 占位（`"stub": true`），`dist-tags.latest` 几分钟后才翻到真版本
- 看到 `latest` 还是 stub 时不要重发，先跑 `npm view <name> versions --json` 确认真版本是否已经在列
- 发布源要显式写 `registry.npmjs.org`，全局镜像配置会把 tarball 发到错的地方而读取仍然成功

## GitHub Release

- 有 `.tgz` 时，安装命令直接用 release 资产 URL，不依赖 npm
- 发布说明与 tag 是两件事：tag 推了不等于 Release 建了；台账要分开记
- Release 资产不替代 npm 事实，投稿时仍要写 npm 包名或明确的 git 坐标

## 自建 format-1 索引

- 顶层 `format: 1`，`plugins[]` 里每个条目带 `name`、`title`、`description`、`icon`、`versions[]`
- 每个版本至少写 `version` 与 `source`；npm 源写 `{ "type": "npm" }`，git 源写 pin 住的 commit
- `publishTimestamp` 写该版本真实发布时间（Unix 秒），每次发版新增一条，不覆盖旧版本
- `icon` 相对索引 URL 解析，所以图标文件要与 `index.json` 同级或在其子目录；索引必须走 https，http 索引可被中途替换
- 发布前用官方 `@deepseek-ai/dsh-plugin-market-index` 的 `parseMarketIndex` 校验，不要只 `JSON.parse` 一遍：

```sh
node --input-type=module -e "
import { readFileSync } from 'node:fs'
import { parseMarketIndex } from '@deepseek-ai/dsh-plugin-market-index'
parseMarketIndex(JSON.parse(readFileSync('market/index.json', 'utf8')), 'https://example.com/index.json')
"
```

- 索引是生成物时，改包元数据后重跑生成脚本，不手改产物

## 包身份一致性

下面五处必须同名，改一处要一起改，否则客户端半加载不到：

- `package.json` 的 `name`
- `cordis.patch.yml` 里 Loader 行的 `name`
- 客户端 ModuleLoader 的 `id`
- 样式标签的 `STYLE_KEY`
- `data-plugin` 属性

`engines.dsh` 写实际验证过的范围；没在新宿主上跑过就不要放宽。

## 干净 profile 验证

宣布发布前，在一个一次性 profile 里装一遍，确认插件能挂载、设置页或入口真的出现。用 `link:` 的本地工作树验证不算，安装态读的是发布物。

## 台账

每条一个面，六列：

| 列 | 写什么 |
| --- | --- |
| channel | 目录或渠道名，带 owner/repo 或站点域名 |
| mechanism | topic 抓取 / PR / issue 表单 / 自动核实 / 自建索引 |
| action | 已做的动作，带 PR 或 issue 号；没有动作写「等抓取」 |
| status | 见下方状态词 |
| evidence | 详情页 URL、数据产物路径或 PR 状态，能给可复算命令就给 |
| verifiedAt | 最后一次核验日期 |

状态词只用一个，不合并：

- `planned` 计划中，尚未提交
- `submitted` 已提交，尚无合并或收录证据
- `merged` PR 或 issue 已合并
- `ingested` 数据产物已包含，站点可能还没刷新
- `live` 详情页返回 200，对外可以声明收录
- `blocked` 被硬性要求挡住，写明缺哪一条
- `stale` 超过 14 天未核，保留旧证据但不再当作现状

台账纪律：

- 「topic 已挂」不是状态，只是事实；topic 型渠道在详情页 200 之前最多写 `submitted`
- 「CI 绿」不是「已合并」，「已合并」不是「已上线」；三层分开记，证据分开写
- 同一个包搬仓或改名后，旧条目要标 `stale` 或删除，不能让两条同时有效
- 每次发版后重跑一遍台账；超过 14 天未核的条目标 `stale`，不要继续引用旧结论

## 反模式

- 把源头、独立入口、长尾目录压成一张「社区目录」表，结果漏掉不会自动出现的那批
- 按「我投过的」记，而不是按「市场全貌」记，最后回答不了「还有哪些面没投」
- 把 `planned` 写成 `submitted`，把 `submitted` 写成 `live`
- 只记动作不记证据，过两周没人知道那条 PR 到底合没合
- 把自建索引的校验写成 `JSON.parse` 成功，格式错一个字段仍然会被客户端拒绝
