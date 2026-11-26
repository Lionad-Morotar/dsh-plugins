# dsh-time-reminder

模型给自己承诺的时间预算：说好一轮花多久，超了就会读回自己写的那句提醒。

## 解决的问题

长任务会失速：该收尾了还在打磨细节，该交接了还在自己写。写死在系统提示里的「效率要求」管不住这种情况，因为「多久算久」是按任务定的，而只有模型在开工那一刻知道自己打算花多久。

本包把这件事拆成两半：模型用工具立一个预算，宿主在预算花光后把它的原话注入回上下文。预算是一次工具调用的记录，折叠成 `timeReminder` 投影，跨 Turn 有效；重启、恢复与 fork 都从会话日志重建，不另存一份状态。

## 三个工具

| 工具 | 做什么 | 典型调用时机 |
| --- | --- | --- |
| `set_time_reminder` | 立一个预算：`time` 是秒数，`tip` 是超时后要读回的原话。返回的 id 就是这次调用的 `callId`，取消时用它。预算跨 Turn 存活，直到取消。 | 开始处理一个请求、决定自己打算花多久时；尤其是发现这件事该交出去的时候。 |
| `list_time_reminders` | 列出在役预算：秒数、原话、起算时刻。 | 不确定自己立过什么，或者取消前先确认 id 时。 |
| `cancel_time_reminder` | 按 id 解除一条预算。 | 活提前干完、转交给别人，或者预算不再有意义时。 |

宿主不会替模型调用这三个工具，工具描述里写的是「开始处理请求时承诺预算」这条指引。实际调用率取决于模型是否认出「这个任务会拖」这件事。

## 超时注入

每次准备模型请求时（`agent/pre-step`）检查一次：当前 Turn 的工作时间超过某条预算，就把该预算的原话作为一条 user 消息追加到这次请求。文案形态固定：

```
<system-reminder>
Time budget reminder you set yourself: this turn has run 5m 5s against the 5m 0s you committed to. Nothing is blocked and no work was stopped; this note exists so you can decide for yourself.
Your note to yourself: 收尾，把剩下的部分交接出去
</system-reminder>
```

多条预算同时到期时合成一条注记：预算取其中最小的那个（最先被越过的承诺），tip 按立下的顺序逐行排在 `Your note to yourself:` 下面。

这段文字是非强制声明，不是系统指令：它不改变权限、不打断工具、不结束 Turn，也不给模型增加任何义务。宿主侧同样没有强制逻辑，注入之后这一步照常跑完；模型读完可以继续原计划，也可以自己决定收尾。

安全性：tip 里出现的 `</system-reminder` 会被转义成 `<\/system-reminder`，只转义这一处结束标签，不做整段 HTML 转义，模型写下的原话其余部分逐字保留。

去重靠注入消息自己记账：消息的 `source.kind` 是 `time-reminder`，`source.reminderIds` 列出这次覆盖的提醒 id；投影把它们并进 `fired`，所以同一轮里同一条预算不会重复注入。

## 计时口径

- 只算当前 Turn：`turn/start` 起算，`turn/end` 把 `fired` 与等待账一起清零。预算本身跨 Turn 保留，每个新 Turn 从零开始重新累计。
- 扣除问人等待：`ask_user_question` 从 `tool/call` 到关闭它的 `tool/result` 的前台等待不计入工作时间；提问还悬着时按「此刻减提问时刻」实时扣，回答后转为已结算的 `waitMs`。凌晨问、下午答的一轮不会因此把预算花在一个没在工作的下午上。
- 墙钟倒退时夹到 0。
- 判定发生在步与步之间，靠的是 pre-step 钩子而不是定时器：一轮如果在预算内直接结束，不会有任何提示；只有超时且还要继续请求模型时才读得到。
- 注入消息的 `source.form` 是 `notice`，客户端按「系统注记」而不是「用户发言」渲染。

## 配置

配置写在 Loader row 的 `config` 上，两项都可省略。

| 字段 | 默认 | 取值 | 说明 |
| --- | --- | --- | --- |
| `maxReminders` | `20` | 正整数 | 同时最多保留多少条在役预算。超出后挤掉最老的一条：等得最久的那条最不可能是读者此刻的关注点。`0` 或非整数会让插件加载失败，因为「每次都回答已立」而实际被折叠丢掉是唯一无法被调用方察觉的失败。 |
| `retrigger` | `"turn"` | `"turn"` / `"step"` | `turn` 在一轮里只注入一次；`step` 每一步都注入，是更强的提醒，代价是重复一句已经被忽略过的话。非法值让插件加载失败，避免拼写错误悄悄退回默认。 |

## 已知限制

- 调用率取决于模型：预算全靠模型自己想起来立、想起来取消。一个没意识到「这个任务会拖」的模型不会调用 `set_time_reminder`，此时本包完全不生效。
- notice 不取代历史消息：注入的是一段新的系统注记，它不删除、不压缩、也不重排任何既有上下文。模型仍然看到全部历史，也不会因为这条注记被强制改变行为。
- 只按一轮计时：跨 Turn 的「整件事花了多久」不在本包口径里。
- `fired` 每轮清空：同一条预算在新一轮会重新获得注入资格，前提是新一轮的工作时间又超过了它。
- 时长只写到分钟与秒，超过一小时读作更多分钟（`132m 7s`），不引入小时单位。

## 安装

profile 的 `package.json` 加依赖并登记 bundle：

```json
{
  "dependencies": { "dsh-time-reminder": "link:/path/to/packages/dsh-time-reminder" },
  "dsh": { "profile": { "bundles": ["...", "dsh-time-reminder"] } }
}
```

或手工在 profile 的 `cordis.patch.yml` 末尾按本包 `cordis.patch.yml` 里的同一条 insert 加入。安装态读 `lib/`，改码后要重新构建并重启宿主。

## 验证

```bash
pnpm --filter dsh-time-reminder run build
pnpm --filter dsh-time-reminder run test
pnpm --filter dsh-time-reminder run typecheck
```

`lib/` 是提交在仓库里的构建产物：安装态不跑构建。`test/bundle.test.ts` 会先跑一次构建、再动态 import `lib/index.js`，断言 Loader row 需要的 `name`、`inject` 与 `apply` 都在产物里。
