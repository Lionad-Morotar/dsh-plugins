# dsh-bash-guard

给 bash 工具挂一层按作用域的允许/拒绝表：命中规则就拒绝，并把「该找谁」写进模型看到的错误里。

## 为什么需要

一个只负责转发的会话（run-24h-bot 的 Router）拿的是 `standard` 预设加 `full-access`，于是它直接改了手机熄屏超时、在日历里建了一个每日事件、还写了几十行脚本扫三小时微信。它的协议文件写着「只做路由」，但工具面允许它做任何事。

提示词不是权限。靠协议约束住的是一个愿意遵守的模型，靠工具约束住的才是这个会话。

## 判定口径

三条，都写在 `src/rules.ts` 与 `src/index.ts` 里，各有单测：

1. **拒绝优先，逐段比对。** 命令先按 `&&`、`||`、`;`、`|`、换行拆成真正会执行的片段，任一命中拒绝规则即整条挡下。`cd /tmp && adb shell settings put …` 这种链式写法不会被前缀匹配放过。
2. **允许规则对整条命令做 glob 匹配。** 作用域一旦声明了允许清单（`defaultAllow: false`），没命中的一律拒绝；否则只挡显式拒绝规则。
3. **派生子会话跟着父作用域走，判据是会话谱系。** 沿会话头里的 `parentSession` 一路向上，链上任何一环命中作用域就算命中。

   这一条换过两次判据，值得记下来。最初用宿主 `subagents.rootOf()` 折算树根，逻辑是「被约束会话派出的 worker 同受约束」。261127 证明这个维度是错的：被约束会话只要新开一个可续期子代理，那个子代理在 `rootOf` 里就是它自己这棵树的根，匹配直接落空，于是它自己不再碰 bash，改让子代理去跑 `osascript`。`parentSession` 由宿主在创建时写死，描述的是「谁派出了谁」，不依赖树的形状，中间套几层都躲不掉。

`!` 开头是拒绝规则，`#` 开头是注释。拒绝规则在允许规则之后仍会生效，所以可以写「放行 `npm *`，但拒绝 `!npm publish*`」。

## 规则文件是运行时 SOT

默认 `~/.dsh/bash-guard/rules.json`，可在 profile 的 Loader 行里用 `rulesFile` 改。改完即生效：插件按 mtime 缓存，下一次工具调用就重读，不需要重启宿主。

```json
{
  "version": 1,
  "defaultAllow": true,
  "scopes": [
    {
      "id": "router",
      "sessionFile": "~/.flow-workflow/run-24h-bot/run/261107/wechat-attention/router-session.txt",
      "includeDescendants": true,
      "defaultAllow": false,
      "rules": [
        "node scripts/router-attention-gate.mjs*",
        "curl * http://127.0.0.1:*/wakeup/api*",
        "!osascript*",
        "!adb*"
      ]
    }
  ]
}
```

`sessionFile` 指向一个只有一行会话 id 的纯文本文件。用指针文件而不是写死 id，是因为这类会话会被看护脚本重建，而指针每次投递都会被重读；规则跟着指针走，重建后不用改规则。

指针文件缺失、规则文件坏掉、JSON 形状不对时，该作用域整体跳过并且不抛异常——宁可少拦一层，也不要把正常会话全锁死。

## 拦截时模型看到什么

```
Error: bash 被拒绝：命中拒绝规则 "adb*"（被挡下的片段：adb shell settings put …）。
这类动作不在本会话的职责范围内，需要做就通知编排者，由它派发给对应的 worker。
```

错误里必须带上出路。只写「被拒绝」会换来模型换个写法再试一次。

## 边界

- 只拦 bash。`read`、`grep`、`send_message`、`subagent` 一律不动：读协议、发消息、派 worker 是被约束会话的合法动作。
- 不做路径沙箱，也不做审批。这一层回答的是「这个会话能不能跑这条命令」，不是「这条命令安不安全」。
- 拦不住不经过 bash 的等价动作（宿主的 `write` / `edit` 工具）。要连写文件一起管，得给这两个工具也挂同一条 guard。

## 安装

profile 侧两条：依赖用 `link:` 指向本仓工作树，Loader 行写进 `cordis.patch.yml`。装完重启宿主。

## 开发

```sh
node scripts/build.mjs   # 产出 lib/index.js
npx vitest run           # 35 个用例：规则匹配 + 作用域解析
npx tsc -p tsconfig.json # 类型检查
```
