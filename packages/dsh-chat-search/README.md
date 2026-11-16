# dsh-chat-search

DeepSeek Harness 的对话内搜索：在当前会话里按正则检索，两层高亮标出全部命中与当前命中，用按钮或键盘逐处跳转；未加载的历史由宿主翻页补齐后照样能落到。

检索分两半跑。客户端在已渲染的转录上扫一遍，拿到能直接着色的 Range；同时向宿主半要一次全会话的扫描结果，拿到真实命中总数与未加载区里的命中位置。面板显示的是宿主那个数，客户端那个数只在两者不一致时用来解释差多少。

跳转不依赖宿主的 Turn 跳转实现（它挂在 Chat 组件的私有实例上，插件拿不到），而是按行锚点自己落地：先 `scrollIntoView` 居中，再逐层按容器中心校正 `scrollTop`，一帧后复核，没落住就重试，重试有上限。

## 安装

作为 profile 依赖安装，或把 Loader row 注入 profile：

```yaml
# cordis.patch.yml
- insert:
    - id: chat-search
      name: 'dsh-chat-search'
```

两个扫描预算可通过该 row 的 config 覆盖，缺省即用内置值：

```yaml
- insert:
    - id: chat-search
      name: 'dsh-chat-search'
      config:
        scanBudgetBytes: 33554432   # 单次扫描可走的文本字符数，缺省 32 MiB
        scanBudgetMs: 4000          # 单次扫描的墙钟上限，缺省 4000ms
```

非法值（负数、零、非数字）逐字段丢弃并回落到缺省，不会让整行加载失败。

## 行为

打开方式有两个：会话头 utilities 区的触发按钮，或 `⌘F` / `Ctrl+F`（六个 profile 都是 `primary+F`，可在「设置 → 通用 → 编辑快捷键」里改）。有对话框弹出时该键让给对话框。

面板挂在 body 上，锚在会话头下方右侧。控件是搜索输入、字面/正则、大小写、全字三个开关、上一条/下一条，以及计数与覆盖说明。输入防抖 150ms，每次新查询会取消上一次未完成的请求。`Enter` 下一条、`Shift+Enter` 上一条、`Esc` 关闭并清高亮。

计数显示「当前/总数」，总数取宿主口径（全会话）。客户端扫到的比宿主少时，旁边用一句话说明差量来自未加载的 Turn 或折叠的 process 行；扫描撞上预算时改显示「已扫描 X/Y MiB」。

高亮分两层：全部命中一层、当前命中一层，颜色由 `--dsh-chat-search-all` 与 `--dsh-chat-search-active` 两个自定义属性决定，样式表用宿主 token 与 `color-mix` 兜底。

## 为什么这么实现

高亮不用 `<mark>`。宿主靠稳定的 keyed 节点做滚动锚定与阅读位置恢复，往转录里插元素会打乱锚定并触发重排。CSS Custom Highlight API 是纯装饰层，只画在 Range 上，不动 DOM 树，这是选它的唯一理由。浏览器没有这套 API 时降级为只给当前命中画一个固定定位的矩形，因为给每个命中都画框会把大结果集的开销搬回 DOM。

检索放宿主半，一半是安全一半是能力。客户端永不编译用户输入的正则，跑飞或恶意的表达式最多只能耗掉宿主那次有界扫描，浏览器在收紧的 CSP 下照常工作。更硬的理由是结构性的：客户端只持有已加载的那一页历史，未加载区的命中与全会话总数只有读完整日志的宿主能给出。

面板 portal 到 body，因为会话头会裁切并淡出 utilities 之后的溢出，挂在头里的面板会被切边。面板本身用原生 DOM 构建，不引 React：这一片没有需要组件化的状态树，引 React 只会让客户端产物多一个平台依赖面。触发按钮例外，它必须是 React 组件，因为 utilities 是列表型 React 槽，交一个 DOM 节点实例会让 React 报错并让整块 header 渲染失败。

落地重试上限是 2 次。跟底态下宿主会把非读者移动的滚动拉回底部；程序化滚动首次落地会被判成读者移动，但流式输出期间宿主的跟随动画在飞时 `onScroll` 会直接 early-return，动画可能盖过刚做的滚动。所以要一帧后复核。上限则是因为要挡的那段动画可能比任何重试次数都久，无上限会对着它空转，而读者在等；落不住就如实报失败，由面板提示。

两个扫描预算并存，因为它们挡的不是同一件事。字符预算限制工作量，墙钟预算限制延迟：只有字符预算时，一个在少量短文本上回溯爆炸的正则能占满一个核却几乎不消耗字符额度；只有墙钟预算时，单条超大文本仍可能在两次检查之间吃光内存。检查点放在文本单元边界，因为单元要么整条扫完要么整条不扫，已扫描字符数才始终描述真正被搜过的文本。

## 已知边界

匹配基于渲染后的文本，不是原始 Markdown：链接的显示文本会被搜到，URL 本身不会。

折叠的 process 行（`[data-turn-process-hidden]`）不参与匹配，浏览器原生查找才能展开它们。

扫描有字符与墙钟双预算，超预算时计数不全，面板会显示「已扫描 X/Y」。

命中列表有上限（默认 1000，上限 5000），计数仍完整。

落点在视口底部附近且读者处于跟随态时，跟随保持，后续流式内容会继续下拉。

图片里的文字不搜。

替换或编辑命中文本、跨会话搜索、PR / Git / 文件视图内的内容搜索都不做。

## 开发

`lib/` 是提交入库的构建产物：宿主直接从装好的包里读 `exports`，不跑构建步骤。`node scripts/build.mjs` 是唯一写 `lib/` 的入口，esbuild 出两个产物，宿主半 ESM 不压缩（网关按函数参数名构建 descriptor，压缩会让调用变成 `gateway/arguments-invalid`），客户端半 CJS 包 ModuleLoader 工厂。React 与 `@deepseek-ai/*` 一律 external，由 loader 播种。

测试是 vitest 加手工 `new JSDOM()`，不用 vitest 的 jsdom 环境，这样客户端产物在测试里解析到的 `document` 与用例建的是同一个。仓内没有 linter。

worktree 里不要跑 `pnpm install`：那里的 `node_modules` 是指向主仓的只读软链，install 会反向改写主仓的 workspace 链接。一律直跑二进制：

```bash
node scripts/build.mjs
../../node_modules/.bin/vitest run
../../node_modules/.bin/tsc -p tsconfig.json
```
