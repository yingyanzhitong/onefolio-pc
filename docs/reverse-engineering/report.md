# toshow.dmg 技术栈静态分析

分析日期：2026-11-03。样本：`/Users/bigo/Downloads/toshow.dmg`。

**结论：图秀主页是基于 Electron + Vue 3 + Vite + Element Plus 的桌面客户端。**

应用版本 1.2.8，Bundle ID `com.toshow.pcclient`，当前样本架构 arm64。本次以只读方式挂载 DMG，解包 ASAR 与业务 ZIP，检查应用元数据、依赖清单和编译代码；未启动应用，也未访问其服务端。

## 技术栈及证据

| 层级 | 技术 | 证据与可信度 |
| --- | --- | --- |
| 桌面运行时 | Electron 29.4.6 | 内置 `Electron Framework.framework` 的 Info.plist 明确标注 29.4.6；主程序动态链接该框架。已确认。 |
| 界面框架 | Vue 3.5.40 | 业务 JS 中保留 `@vue/shared v3.5.40` 等许可证注释及 Vue 组件编译结果。已确认。 |
| 前端构建 | Vite | 配置包含 `VITE_DEV_SERVER_URL`，业务 JS 包含 `__vite__mapDeps`，HTML 加载模块化哈希资源。已确认使用 Vite 构建；具体版本未保留。 |
| UI 组件库 | Element Plus 2.14.3 | 业务 JS 的 `Element Plus v2.14.3` 注释与包内依赖版本一致。已确认。 |
| 状态管理 | Pinia 2.3.1 | JS 中有 Pinia 版本注释；依赖包含 `pinia-plugin-persistedstate`。已确认。 |
| 路由 | Vue Router 4.6.4 | JS 版本注释与包内依赖版本一致。已确认。 |
| 样式工具 | Tailwind CSS 3.4.19、Sass 1.102.0 | 包内依赖存在；仅凭依赖无法判断各自具体使用范围。 |
| 图片处理 | Sharp 0.33.5 / libvips | 根依赖声明 Sharp 版本，主进程直接调用 `sharp()`、`resize()`、`webp()`、`jpeg()` 和 `withMetadata()`。已确认使用 Sharp；版本来自依赖声明。 |
| 网络请求 | Axios 1.18.1 | 包内依赖版本；应用还使用 Node HTTP/HTTPS 与 Electron net。 |
| 对象存储 SDK | 腾讯云 COS，cos-js-sdk-v5 1.10.1 | 安装包包含 COS SDK，说明客户端集成此 SDK；未通过网络验证实际生产请求。 |
| 更新 | electron-updater 6.8.9 + 自定义业务包更新器 | 主进程导入 electron-updater，同时有 BusinessUpdater、ZIP 解压、SHA-256、原子替换与备份回滚实现。已确认代码路径存在。 |
| 其他依赖 | vue-cropper、vue-draggable-plus、html-to-image、qrcode、xlsx、EXIF 库 | 来自根 package.json，分别涉及图片裁剪、拖拽、页面转图片、二维码、表格和图片元信息。依赖存在不代表每条路径都已运行验证。 |

版本区别：根 `package.json` 中的 `^2.13.3` 等是允许范围；上述 Element Plus、Pinia、Vue Router 等采用包内实际版本或编译注释，而非直接把版本范围当成安装版本。

## 应用如何组织

1. Electron 主进程：`dist-electron/main/index.js`，负责创建无边框窗口、文件操作、图片处理、下载和更新。
2. 预加载桥接：`dist-electron/preload/index.mjs` 使用 `contextBridge.exposeInMainWorld("ipcRenderer", ...)`，让 Vue 界面通过 IPC 调用桌面功能。
3. Vue 页面：`dist/index.html` 与 `dist/assets/*`，在 Electron BrowserWindow 内加载本地 HTML。
4. 独立业务包：`Resources/business/business_v1.2.8.zip`；主进程优先加载 BusinessUpdater 管理的页面，必要时使用 ASAR 内的页面。
5. 业务更新代码实现了下载、SHA-256 校验、备份、解压、原子安装与回滚，支持更新业务页面资源。静态分析未实际执行更新流程。

这套结构属于 Web 技术开发界面、Electron/Node.js 提供桌面能力的方案。图片缩略图与压缩由主进程调用 Sharp 完成。

## 证据文件

- `package.json`：从 ASAR 提取的应用根清单。
- `app-info.json`、`electron-info.json`：应用与 Electron 框架元数据。
- `frontend-evidence.txt`：编译资源中的框架标识与依赖实际版本。
- `main-evidence.txt`：主进程关键代码片段，附原始文件行号。
- `preload.mjs`：IPC 桥接代码。

初次分析使用 macOS hdiutil/plutil/otool、Python ASAR 解包和代码静态检查；用户补充官方仓库后，已使用 REA 6.8.0 进行以下复核。无法仅凭此客户端判断服务端框架，也无法确认是否基于某个特定开源模板。

样本 SHA-256：`af7d7bf3e342701eac9e1d8f125002f5b3ef313332194c15696be7ca504af118`。


## REA 6.8.0 复核（2026-11-03）

来源：[morluto/rea 官方仓库](https://github.com/morluto/rea)。使用官方 npm 包 `rea-agents@6.8.0`，一次性缓存中的 Node.js v24.22.2 运行 CLI。未执行 setup，未修改 Codex MCP 配置，也未启动目标应用。

实际执行了三项分析：

1. `inspect-desktop-application`：扫描挂载 DMG 中的原始 `.app`，检查 557 个条目，17 个文件头探测，发现 Electron 候选。REA 此项将结果标为推断；前文框架元数据与动态链接证据进一步确认 Electron。
2. `analyze-javascript-application`：以已解包 ASAR 目录为目标，选定主进程和 preload 两个源码文件。二者均解析成功；静态发现 4 处 BrowserWindow 构造、1 个 contextBridge 暴露 API、24 个桥接成员、90 次 IPC 操作、72 个字面量通道。16 个渲染侧发送位置中 15 个能在静态图内配对。这些是语法位置/关系数量，不代表运行时窗口数或调用次数。
3. `analyze-javascript-application`：对独立业务包的 `index.html` 与入口 JS 进行静态分析，入口解析成功。框架精确版本仍以包内元数据及前文保留的编译注释为依据，不把 REA 的通用图分析描述成框架版本检测。

主进程图保留了 Electron、Sharp、electron-updater 等导入引用，以及 `compress-image`、`business:start-update`、`business:rollback` 等 IPC 通道；preload 的 contextBridge 暴露 `ipcRenderer`。这与前文“Vue 页面 → preload/IPC → Electron 主进程 → 本地图片处理及业务更新”的架构一致。

覆盖限制：主进程分析只选定 2 个源码文件，另外 9118 个相关文件未做源码解析；前端分析选定 2 个文件，另外 66 个相关文件未解析。前端入口语义图触及每文件默认 20000 个语义节点及未知记录上限。REA 的应用图和语义图均明确报告 partial；本次不据此证明未分析功能不存在，也不宣称完成全量运行时分析。主进程 `package.json` 不在源码选择内，因此外部模块解析状态可为 unresolved；引用存在与包依赖版本由不同证据支持。

REA 原始产物：

- `rea-desktop.summary.json` / `rea-desktop.evidence.json`：桌面识别摘要与完整证据。
- `rea-main.summary.json` / `rea-main.evidence.json`：主进程与预加载脚本摘要及完整证据。
- `rea-renderer.summary.json` / `rea-renderer.evidence.json`：前端入口摘要及完整证据。
- `rea-key-findings.json`：从原始 REA 图提取的关键导入、IPC、桥接及窗口观察，保留源码位置。
- `rea-*.log`：各项分析的进度日志。

完整 Evidence JSON 保存在本地，文件较大；日常阅读可先看 summary 和关键发现。
