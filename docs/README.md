# 文档索引

本目录收过程材料（方案、验证、证据、评审、思考）与少量对外材料。`AGENTS.md` 回答「项目现在是什么」，本文件回答「这些材料各自在讲哪一件事、哪些随仓分发」。

新增入库文档时在本文件登记一行，否则 `verify-docs-index` 会把它算成孤儿；本地材料不必登记。

## 入库文档

跟踪进版本库的 21 篇 Markdown 与它们的附图、测量脚本。按分区排列，组内按日期或字母序。

### 北极星

| 文档 | 主题 |
| --- | --- |
| [polaris.md](./polaris.md) | 北极星目标与达标口径：北极星循环照着它分解 epic |
| [polaris-blueprints/workbench.md](./polaris-blueprints/workbench.md) | Epic 蓝图：工作台三件套（修订 2） |
| [epic-reports/261029/workbench.md](./epic-reports/261029/workbench.md) | Epic 报告：工作台三件套的收口读数 |

### 雾区判决（spikes）

实现前先把不确定点压成判决，落在这里的是四条结论与它们的判决依据。

| 文档 | 主题 |
| --- | --- |
| [spikes/261029/composer-overlay.md](./spikes/261029/composer-overlay.md) | composer overlay 高度（F3） |
| [spikes/261029/cross-package-require.md](./spikes/261029/cross-package-require.md) | 跨包客户端 require（F1） |
| [spikes/261029/keymap-delivery.md](./spikes/261029/keymap-delivery.md) | Web 端按键投递（F4） |
| [spikes/261029/terminal-lifecycle.md](./spikes/261029/terminal-lifecycle.md) | 终端生命周期（F2） |

### 验证与证据

真机验收记录与截图证据：读的是「当时实测到了什么」，不是「设计应该怎样」。

| 文档 | 主题 |
| --- | --- |
| [verify/261028/better-effort-trigger.md](./verify/261028/better-effort-trigger.md) | dsh-better：推理等级与触发器入口 |
| [verify/261028/better-model-search.md](./verify/261028/better-model-search.md) | dsh-better：`/model` 按供应商搜索 |
| [verify/261028/preview-more-gui.md](./verify/261028/preview-more-gui.md) | dsh-preview-more 真实浏览器验收 |
| [verify/261029/more-config-host-chain.md](./verify/261029/more-config-host-chain.md) | dsh-more-config：宿主写链路 |
| [evidence/261031/session-activity/README.md](./evidence/261031/session-activity/README.md) | session-activity 视觉验收证据（含生成脚本与实测样式） |
| [qa/261111/highlight-catalog-slice2-evidence/README.md](./qa/261111/highlight-catalog-slice2-evidence/README.md) | 高亮扩面二刀：只读面证据 |
| [qa/261111/highlight-catalog-slice3-evidence/README.md](./qa/261111/highlight-catalog-slice3-evidence/README.md) | 高亮扩面三刀：编辑面证据与两处雾实测 |
| [qa/261112/mermaid-markdown-preview-evidence/README.md](./qa/261112/mermaid-markdown-preview-evidence/README.md) | Mermaid Markdown 预览证据 |
| [evidence/261127/pg-console-s1-evidence/README.md](./evidence/261127/pg-console-s1-evidence/README.md) | PG 控制台首帧：tab 注册、网关降级态、行渲染器与亮暗 token 桥 |
| [evidence/261127/pg-console-s2-evidence/README.md](./evidence/261127/pg-console-s2-evidence/README.md) | PG 控制台连接注册表：env 导入、探针与 9 库、绑定、级联与三种错误态 |
| [evidence/261127/pg-console-s3-evidence/README.md](./evidence/261127/pg-console-s3-evidence/README.md) | PG 控制台内省与 schema 文本面：九类树、scope 口径、全 kind DDL、指纹刷新与沙箱补种 |
| [evidence/261127/pg-console-s4-evidence/README.md](./evidence/261127/pg-console-s4-evidence/README.md) | PG 控制台执行引擎与 REPL：扁平行、精度与时区、42601 位置标记、JOIN 同名列、多语句回退与只读护栏 |
| [evidence/261127/pg-console-s7-evidence/README.md](./evidence/261127/pg-console-s7-evidence/README.md) | PG 控制台查询编辑器：真实目录的表/列补全、版本变化重配置、$n 参数执行；含 completion 列名全空缺陷的修复证据 |
| [evidence/261127/pg-console-s5-evidence/README.md](./evidence/261127/pg-console-s5-evidence/README.md) | PG 控制台多语句 / 游标 / 取消 / 大 cell：500 行分页续取、2.4 MB cell 截断、CancelRequest、T/E 态 25P02 与回滚、失败前部分结果 |
| [evidence/261127/pg-console-s6-evidence/README.md](./evidence/261127/pg-console-s6-evidence/README.md) | PG 控制台 SQL 会话与配置面板：8 项白名单默认、set_config/SET ROLE 两个 search_path 值、fail-closed、六形守卫、I/T/E 状态与连接池卫生 |
| [evidence/261127/pg-console-s12-evidence/README.md](./evidence/261127/pg-console-s12-evidence/README.md) | PG 控制台性能与执行计划：pg_stat_statements 宽表与服务端排序、treemap 节点与面积按时间/成本缩放、悬停乘循环数、受限角色 text-restricted、ANALYZE 回滚与 GUC 拷贝 |
| [evidence/261127/pg-console-s9-evidence/README.md](./evidence/261127/pg-console-s9-evidence/README.md) | PG 控制台数据网格：26 列宽表 sticky 横滚、空态 10 列、vector(1024)/bytea/text[]/enum/jsonb 查看器抽屉、截断 cell 取全值、data-read 分页；沙箱会话默认一致性 |
| [evidence/261127/pg-console-s8-evidence/README.md](./evidence/261127/pg-console-s8-evidence/README.md) | PG 控制台查询历史与持久化：结算写入与预算淘汰、50/页 keyset 分页、加载只填不跑、写批审计只读与参数条目不可加载、跨重启持久化 |
| [evidence/261127/pg-console-s11-evidence/README.md](./evidence/261127/pg-console-s11-evidence/README.md) | PG 控制台 schema 关系图：86/87 节点与 51 条 FK、webcola 懒分块与引擎标记、minimap 视口、table: focus 跳数据网格 |
| [evidence/261127/pg-console-s10-evidence/README.md](./evidence/261127/pg-console-s10-evidence/README.md) | PG 控制台写路径：暂存→审阅→一事务提交、原值守卫冲突、缺必填与跨暂存 FK 预校验、无行标识/只读条目无编辑入口；沙箱 11 例含 42501 与六形只读绕过 |
| [evidence/261127/pg-console-s13-evidence/README.md](./evidence/261127/pg-console-s13-evidence/README.md) | PG 控制台收尾基线：全量门禁读数、35 项浏览器扫掠、testboard 包组发现、窄屏前后对照、键盘与响应式继承、合并与回滚清单 |

### 评审与思考

| 文档 | 主题 |
| --- | --- |
| [review/261028/preview-more-external.md](./review/261028/preview-more-external.md) | dsh-preview-more 外部审查报告 |
| [review/261028/preview-more-external-round-2.md](./review/261028/preview-more-external-round-2.md) | dsh-preview-more 第二轮外部审查 |
| [thoughts/261122/testboard-go-runner.md](./thoughts/261122/testboard-go-runner.md) | dsh-testboard 兼容 Go 项目的可行性思考 |

## 分区约定

按用途分目录，目录名即口径；日期目录用 `YYMMDD`，一个任务一个目录。

| 分区 | 是否随仓分发 | 放什么 |
| --- | --- | --- |
| `polaris.md`、`polaris-blueprints/`、`epic-reports/` | 入库 | 北极星目标、epic 蓝图与收口报告 |
| `spikes/` | 入库 | 实现前的雾区判决：问题、候选、判决与依据 |
| `verify/`、`evidence/`、`qa/` | 入库 | 真机验收记录、截图与测量脚本 |
| `review/`、`thoughts/` | 入库 | 外部审查报告、跨轮评审与设计思考 |
| `plans/`、`tdd/`、`handoff/`、`share/` | 本地 | 施工计划、TDD 过程、会话交接、对外分享材料 |
| `research/`、`reviews/`、`reports/`、`debug/`、`advice/`、`decisions/`、`dissections/` | 本地 | 外部调研、日常评审、工作报告、调试过程、建议与决策台账、逐文件解剖 |

本地分区合计约 740 个文件，不参与构建与测试，也不登记进索引；它们由仓库或全局 `.gitignore` 覆盖，换机时不随仓走。`qa/` 与 `thoughts/` 里那几篇是规则加上之前先进了库，规则后加不影响已跟踪的文件，保留原样；新增文件按上表口径判断落点。
