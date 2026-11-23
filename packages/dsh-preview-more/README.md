# dsh-preview-more

<img src="./icon.svg" width="72" height="72" alt="dsh-preview-more icon" align="right" />

DeepSeek Harness 右侧栏的文件预览补全：把宿主内置预览管不了的那些格式接进来。

宿主内置预览已覆盖 Markdown、代码、PDF、HTML、表格、Office 文档与常见图片。本插件补它明确渲染不了的格式：3D 模型、CAD 图纸、高位深图片。

## 这个插件补什么

宿主 `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` 的内置渲染面已经很好，所以这里只补它渲染不了的部分：

| 格式 | 宿主内置行为 | 这里 |
| --- | --- | --- |
| `.glb` `.gltf`（含 Draco 压缩） | 无法预览，只有「打开」 | 3D 视口，轨道操作（画布聚焦后方向键旋转、`+`/`-` 缩放）、线框、网格与三角面统计 |
| `.obj` `.stl` `.3mf` | 无法预览 | 同一个 3D 视口 |
| `.tif` `.tiff` | 列为不可预览的二进制，只有下载入口 | 位图渲染，多页文件可翻页 |
| `.avif` | 未列入内置图片扩展名 | 位图渲染 |
| `.dxf` | 列为不可预览的二进制，只有下载入口 | CAD 视口，图层配色、图层计数、适应窗口 |

以下格式刻意不接管：docx、pdf、png、svg、xlsx 等宿主渲染得更好，重复注册只会遮住更好的实现。

这条界线现在写在共享格式目录里，而不是本包的代码里：`PREVIEW_FORMATS` 的每条带一个 `claims` 声明，
本包只注册声明了 `sidebar` 的家族。图片与 PDF 只声明了 `workbench`，因为工作台是文件主面、要自己出图，
而侧栏里宿主的实现更好（图片有共享缩放视口，PDF 有可选文本层）。本包仍为这两个家族构建 chunk，
chunk 表描述的是「能画什么」，`claims` 描述的是「该在哪画」。

## 安装

profile 依赖方式：

```bash
dsh plugin --profile desktop add dsh-preview-more
```

或在本仓库内以本地链接安装：

```bash
dsh plugin --profile desktop add link:<repo>/packages/dsh-preview-more
```

Loader row 由包内 `cordis.patch.yml` 注入，不需要手工改 profile 配置。

## 两种宿主形态

预览器同时注册到两个面上，因为在装了 `dsh-better-sidebar` 的环境里只有第二个面会真的挂载：

- 原生面：`ctx.documentPreviews.register` 加键控槽位 `sidebar.right.tab.document`，未改装宿主的文档标签走这里。
- `dsh-better-sidebar` 面：该插件在 extension 频段抢先声明了所有文件地址，原生正文不会挂载，所以同一个渲染器也注册为它的文件查看器（`fetchStrategy: 'custom'`）。没装这个插件时这条注册静默跳过。

## 符号链接

宿主的 `workspaceFiles.readBytes` 对末端是符号链接的路径一律拒绝（`workspace-file/not-regular-file`，`details.kind` 为 `symlink`），即使链接指向工作区内的普通文件。工作区里用链接给模型、图纸和贴图换一个位置是常见做法，直接报读取失败等于把文件藏起来。

本包的宿主半因此多了一个只读端点 `previewMoreAddress/locate`：按会话 cwd 解析请求路径，`resolve` 跟随链接拿到真实目标，`stat` 判目标种类，`lstat` 判路径本身是不是链接；「链接目标是什么」的换算交给共享包 `dsh-fs-address` 的 `targetKindOf`，本包不另写一份。客户端读取器只在收到链接拒绝时才调用它，并且只在目标是普通文件时按真实路径重读一次；断链、目录目标与宿主没有该端点时抛出的仍是原始拒绝，跟随失败不会覆盖它。

边界是端点的一半：解析出的目标必须通过后端 `fs.contains` 的包含判定，证明它落在会话工作区内。越界、或缺 `contains` 因而无法证明时，端点返回 `outside-workspace` 并附上目标的地址与种类，客户端不发起第二次读，侧栏说明这条链接指向工作区外。宿主的字节读取对工作区外绝对路径是放行的，所以这道判定只能由跟随方来做。

侧栏因此读到的是工作区内链接背后的真实文件：同一工作区的模型、图纸与高位深图片照常渲染，而不是只报一句链接不可读。

跟随后的读取仍走同一个 `workspaceFiles.readBytes`，工作区授权口径不变。

## 实现约定

- 渲染器本身不在这里：格式目录、三个引擎与三个 React 面都在共享源码包 `dsh-preview-viewers`（`packages/dsh-preview-viewers`），本包的 `src/client/chunks/*.tsx` 只是 re-export 它的 chunk 源码，构建期由 esbuild 内联进本包的产物。抽出去的理由是同一套渲染器还要服务工作台的文件面，而两个消费者各留一份格式目录迟早会对「谁接管哪个后缀」产生分歧。
- 引擎按需加载，一个渲染器一个 chunk，体积按 gzip 计（构建会在超预算时失败）：入口 `lib/client.js` 约 3KB；3D 引擎 three.js 在 `lib/client.scene3d.js` 约 265KB；TIFF 解码器 utif 在 `lib/client.raster.js` 约 30KB；CAD 渲染器（dxf-viewer 含自带的 three）在 `lib/client.cad.js` 约 340KB。三者都只在真的打开对应文件时下载。
- 格式目录是唯一的事实源：共享包的 `src/formats.ts` 决定谁接管哪些后缀、归哪个渲染器、chunk 叫什么名，本包的注册循环与 better-sidebar 适配器都从它派生，新增格式只动那个文件（构建会校验目录里的每个 family 都有对应 chunk）。
- 一个 chunk 只产出一个文件：chunk 由带版本号的路由整体下发，运行期再分裂出的子文件没有可访问的地址，所以 chunk 内部的 import 一律静态。
- Draco 解码器内联进 chunk，不走网络。three 的 `DRACOLoader` 用 `new URL(..., import.meta.url)` 找解码器，而插件 chunk 由带版本号的路由提供，没有可解析的文件布局，所以构建期把 `draco_wasm_wrapper.js` 与 `draco_decoder.wasm` 嵌进虚拟模块，再通过 `_loadLibrary` 从内存回给加载器。内联逻辑在共享包的 `build/draco-plugin.mjs`，解码器按本包解析到的 three 版本读取，保证与打包进来的加载器同版。
- 字节一律经 `ctx.remote.workspaceFiles.readBytes` 读取，沿用会话授权，不绕开权限面；符号链接先经本包宿主端点问出真实目标，目标落在会话工作区内才按真实路径走同一个读取通道，越界时只报拒绝。
- 分离式 `.gltf`（buffer 与纹理是同级文件）的外部资源也走同一个读取器，按文档声明的相对 uri 预读后经 URL 修饰器从内存回给加载器。加载器自己解析相对 uri 会落到站点根，插件里那是个 404。
- `dxf-viewer` 只接受 URL 并自己发起请求，所以字节被包成 blob URL 传入，解析落定即刻释放；整条链路仍然零外部网络。

## 开发

```bash
pnpm --filter dsh-preview-more build      # 产出 lib/，产物入库
pnpm --filter dsh-preview-more check:lib  # 校验 lib/ 与 src/ 同步
pnpm --filter dsh-preview-more test       # 先跑 check:lib 再跑用例
pnpm --filter dsh-preview-more typecheck
```

`lib/` 是提交进仓库的构建产物，profile 安装态不跑构建，所以改源码后必须重跑 build。产物落后于源码不是「稍后补」的小事：profile 装的就是 `lib/`，陈旧的 `lib/` 会让插件在宿主里激活失败，而单插件激活失败会连带整个 Web 端启动中断。`check:lib` 把这件事变成可自动判定的门，`test` 已经前置调用它。

## 第三方组件

`lib/` 里打包了五个第三方库：three.js（MIT）、utif（MIT）、dxf-viewer（MPL-2.0）、Google Draco（Apache-2.0）、pdf.js（Apache-2.0）。完整许可文本与源码地址见 [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)。本包自身是 MIT。

## 边界

- 原生文档标签的正文路径来自宿主的 `file` 资源提供者，它自己也用 `workspaceFiles.stat`，对符号链接同样拒绝。那一面拿不到 `absolutePath` 时正文不会发起读取；本片的跟随读取器服务的是 better-sidebar 面与任何直接调用 `readFile` 的路径。要连原生面一起修，需要宿主把正文路径的解析也走跟随。
- Draco 的 wasm 解码器需要宿主支持 WebAssembly；当前桌面端与浏览器都具备，缺失时抛命名错误而不是静默降级。
- KTX2 压缩纹理解码尚未接入，带 KTX2 贴图的模型会缺贴图。
- STEP / IGES / DWG / HEIC 属于后续版本：前两者要 OCCT 的 wasm（LGPL，约 7.6MB），DWG 只有 GPL-3.0 实现，HEIC 要 libheif（LGPL-3）。
