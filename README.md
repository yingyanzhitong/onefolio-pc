# 片刻留光

从 `toshow.dmg`（图秀主页 1.2.8，arm64）恢复客户端代码，并迁移为 **Tauri 2 + Rust**。以原版客户端一比一还原为目标，采用原始渲染资源与逐状态配对验收，PC业务接口接入同级 `onefolio/backend`。

软件名统一为 **片刻留光**。应用和登录页采用用户提供的透明圆角原图，网页图标采用对应的方形原图。

## 运行与打包

需要 Node.js 20.19+、Rust 和 Xcode Command Line Tools。

```sh
npm install
npm run dev                 # 浏览器预览：http://127.0.0.1:1420
npm run tauri -- dev         # Tauri 桌面开发
npm run build:mac            # macOS arm64 应用及 DMG
```

首次开发或构建前，安装共享图片核心的 WASM 工具链。

```sh
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --version 0.2.130 --locked
```

`npm run dev` 和 `npm run build` 会先编译 `crates/image-core`，生成的 WASM 和绑定文件由 Vite 打包。桌面与网站共用图片解码、EXIF 方向修正、缩略图、短边缩放、目标大小压缩和水印算法。网站在单个 Web Worker 中排队处理图片，逐张读取输入，通过可转移缓冲区返回结果。

网站构建产物在 `dist/`，可使用 `npm run preview` 本地预览。生产环境需提供 HTTPS、`/api` 后端反向代理、`.wasm` 的 `application/wasm` 类型，并在 CSP 的 `script-src` 中允许 `'wasm-unsafe-eval'`、`worker-src` 中允许 `'self'`、`connect-src` 中允许 `'self' blob: data:`。本地验证使用 Vite 开发或预览服务。图片处理在浏览器本地执行，业务上传沿用已有后端流程。

服务器网页使用 `npm run deploy:web` 上传至现有腾讯云服务器，通过 CloudBase HTTPS 入口访问。脚本运行前端单测与发布回归，使用 `/releases/<发布编号>/` 构建独立资源路径，上传并核对全部文件 SHA-256 后，原子切换 `current` 入口。服务器目录为 `/opt/onefolio/web/content`，保留 `current` 与 `previous` 两代成功产物，下一次成功发布后才清理更早版本。失败的入口健康检查会恢复旧入口，并保留原有资源。HTML 使用 `no-store`，独立资源使用长期缓存，缺失静态文件返回 404。

`npm run test:web-deployment` 使用隔离 Docker Nginx 验证三代保留、并发发布、静态文件类型、缓存与切换期间的 800 次读取。主页与上传回归使用 `PG_TEST_CONFIG=<独立数据库连接文件> npm run test:web-publishing`，执行资料、导航、封面、品牌介绍、模板、布局和作品多图的界面保存与刷新。线上回归使用 `FOLIO_TEST_URL` 和 `FOLIO_WEB_SESSION_FILE` 指定独立测试账号，后者只存放在忽略目录的私有文件中。

腾讯 COS 桶已按 `deploy/cos-cors.xml` 允许当前网页来源的 GET、HEAD 与 POST，实际文件通过后端签名表单直传。增加新的网页域名时，需要同步配置对应来源。线上验收可使用 `YINGJI_BROWSER_ENGINE=webkit` 选择 WebKit。每张图片通过 XHR 回报上传进度，后端确认完成前最多显示 99%。已接入公开作品分享小程序码，生成失败时可重试。使用 `PG_TEST_CONFIG=<独立数据库连接文件> npx tsx scripts/test-upload-progress.ts` 验证限速多图上传、保存和二维码重试。

本地 COS 直传白名单包含 `http://127.0.0.1:1420`、`http://127.0.0.1:1432` 及这两个端口的 `localhost` 来源，不使用通配来源。更换调试端口时需同步 COS 配置，否则浏览器预检被拒绝，队列会显示“媒体上传连接中断”。`npx tsx scripts/test-selection-upload-states.ts` 使用隔离数据验证选片空状态、多文件失败队列、重试和关闭，不上传到真实 COS。

网页选择文件夹优先使用 `showDirectoryPicker({mode: 'read'})`，递归读取支持的图片，不再走目录上传输入框。不支持该接口时保留 `webkitdirectory`，浏览器可能继续显示目录上传确认；必要的目录访问授权由浏览器控制，应用不屏蔽。直接拖入文件夹或多选图片可使用其他添加路径。选片卡片和上传任务显示处理、排队、传输百分比和后端确认状态；处理中使用不确定进度，确认前最多 99%。`npx tsx scripts/test-selection-upload-progress.ts` 验证这些阶段和处理失败，目录授权句柄及网络传输使用隔离替身，图片字节读取及 WASM 压缩使用实际实现。

登录页标识为“片刻留光管理后台”，使用微信扫码确认。页面右上角提供“跟随系统／亮色／暗色”三个选项，首次访问默认跟随系统。选择保存在 `onefolio.theme`，刷新后及同源标签页同步生效，跟随系统时实时响应系统配色变化。侧栏顶部显示品牌图标和“片刻留光”。亮色业务样式由 `scripts/build-theme.mjs` 从原业务 CSS 生成，`predev` 和 `prebuild` 自动执行。

工作区面板、按钮、快捷键及桌面菜单已移除。选片中的原文件匹配、复制和移动使用用户授权的目录，需要支持 `showDirectoryPicker` 的浏览器。每个文件先完成写入，再执行移动操作的源文件删除；部分失败会单独列出。

启动预览后，可执行 `YINGJI_TEST_URL=http://127.0.0.1:4173 npm run test:web-images` 验证生产构建的 WASM、压缩、缩略图和授权目录操作。目录测试使用隔离的浏览器 OPFS 测试数据。

作品上传可选择常见相机 RAW 扩展名（ARW、DNG、CR2/CR3、NEF、RAF 等），具体相机编码支持以 LibRaw 解码结果为准。选片预览保留原文件名与 RAW 标识。RAW 由 `@colorhythm/libraw-wasm` 在独立 Worker 中显影为相机白平衡、sRGB、8 位全尺寸 PNG；“原图上传”上传此 PNG，“压缩上传”先生成 PNG，再交给已有 Rust/WASM 核心缩放并编码 JPEG。RAW 源文件不会改写或上传。输入和最终上传文件仍受 100 MB 限制，PNG 过大时提示切换压缩上传。解码任务排队执行，每个任务结束释放 LibRaw Worker，预览关闭时取消未完成的 RAW 预览。

启动预览后，可运行 `YINGJI_TEST_URL=http://127.0.0.1:4173 npm run test:raw-images -- /路径/照片.ARW /路径/照片.DNG`，使用独立本地浏览器上下文验证 RAW 预览、PNG/JPEG 字节、源文件不变、坏图隔离和取消恢复。加 `YINGJI_BROWSER_ENGINE=webkit` 可复验 WebKit。第三方声明和 LibRaw 许可证位于 `public/third-party/libraw/`。

桌面图片信息和压缩结果通过二进制返回，超过 512 KiB 时使用 Tauri Channel 分块传输，前端桥接仍返回图片元数据及 Uint8Array。

图片 Worker 空闲 30 秒后释放，重新处理时自动启动。坏图错误会隔离到当前任务，Worker 运行异常会重建。

性能和压力测试在 macOS、已安装 Chrome 的环境执行。先构建并启动 `npm run preview -- --port 1432`，另开终端运行以下命令。

```sh
npm run bench:web-images
FOLIO_TEST_URL=http://127.0.0.1:1432 npm run test:web-navigation
FOLIO_TEST_URL=http://127.0.0.1:1432 npm run test:wechat:ui
cargo build --manifest-path src-tauri/Cargo.toml --release --features tauri/custom-protocol --locked
npm run bench:tauri-images
```

基准语料由 `crates/image-core/examples/image_benchmark.rs` 按固定种子生成，覆盖多格式、24MP/48MP、宽幅、EXIF 方向及异常输入。对比记录原生核心、浏览器 Worker 和桌面真实 IPC 的耗时。压力测试包含 1000 次常规处理、512 请求入队、100 张 6MP、20 张 24MP、5 张 48MP、400 次混合错误请求、180 秒持续负载，以及实际页面的千文件导入导出。以上为工作区移除前的验收快照，结果和原始采样保存在 `reports/web-wasm-20261110/`。工作区千图导出及该入口的边界测试已随功能移除，当前回归使用扫码登录、页面返回和图片桥接测试。跨目标 JPEG 另做 SHA-256 与像素校验，具体阈值、统计对象和浏览器覆盖见该目录的验收报告。

默认通过账号会话访问后端；本地模式使用文件选择器和 IndexedDB。桌面版通过 Rust 读写本地文件，使用系统 WebKit，不包含 Electron 或 Node.js 运行时。开发调试请后台或最小化运行。

## 已迁移内容

- 保留原版主页、作品、套餐、档期、选片交付、客户及相关编辑界面。前台大屏入口已隐藏，旧地址跳转主页。
- 作品图片选择、预览、本地导入、保存、编辑和本地排序；刷新后仍可读取图片。
- 客户和套餐本地编辑；选片项目创建、底片本地导入与项目记录。
- Rust 文件/文件夹选择、递归扫描、图片信息、缩略图、短边缩放、目标大小压缩、图片复制、文本及图片保存。
- 本地图片工具支持按最长边导出 JPEG、质量设置、PNG 水印。同名输出自动使用新文件名，不覆盖已有文件。
- 选片“项目文件夹”中的文件名匹配和复制/移动由 Rust 实现，RAW 文件按原字节处理。
- 自定义窗口的最小化、缩放、关闭、拖动。

子页面左上角提供返回操作。作品编辑沿用未保存退出确认，直接打开详情时可返回对应列表。

## 后端边界

默认联网模式通过 `src/adapters/server.ts` 将恢复客户端的接口映射到 `/v1/desktop/*`。后端位于同级 `../onefolio/backend`，使用 PostgreSQL、Redis、Bearer会话、上传预占和COS签名表单。作品、套餐、主页和布局与小程序共用数据；客户、档期、选片等按租户存入对应领域表，并发冲突返回409。

网页入口为 `https://live-raven-d3g1uj3v29f48b29d-1319909213.ap-shanghai.app.tcloudbase.com/`。网页通过同源 `/api` 调用后端，原有 `/v1` 路径供小程序和桌面使用。CloudBase 的 `onefolio-relay` HTTP 云函数经私网入口 `10.0.0.14:8082` 访问服务器，网页由 `web:8080` 提供，接口由两个 API 实例提供。

Tauri 默认 API 和 Vite 开发代理目标为同一 CloudBase HTTPS 入口。地址优先使用本机保存的 `onefolio.apiBase`，其次使用 `VITE_API_BASE_URL`。旧默认 IP、`folio.xyyamsz.cn` 和 `api.one-folio.cloud` 配置自动映射到当前默认入口，自定义服务地址继续生效。开发代理可通过 `ONEFOLIO_API_TARGET` 调整。

网页发布执行 `npm run deploy:web`，通过 CloudBase 入口校验，保留当前和上一版资源。首次用浏览器访问默认测试域名时，CloudBase 会显示“页面访问提示”，点击“确定访问”后进入后台。

登录页只提供微信扫码确认，进入页面自动生成二维码。主账号和子账号先统一入口，子账号微信绑定及权限后续实现。客户储值是线下收款记账，按分核算并保存流水；充值不会发起微信或支付宝扣款。短信、子账号权限和在线支付尚未接入，明确返回不可用。

在线选片补齐电脑端管理、客户网页、小程序衔接、备注标记、幂等提交、重新选片与精修交付。网页 0.1.10 对应后端 1.1.23；选片接口已在线上，发布同时同步大项目请求的入口限制。范围、平台限制、性能与验收记录见 [在线选片迁移](docs/online-selection-migration.md)。

调试时可通过 `VITE_DATA_MODE=local` 使用本地模式。本地数据使用 `src/local/api.ts`，元数据额外备份到桌面应用数据目录，媒体保存在 `media/`，缩略图保存在缓存目录。联网模式的业务编辑写入后端。现有本地数据保留，可切回本地模式继续使用。

本地持久化数据包含页面信息和媒体引用，媒体文件独立保存。跨应用原生拖出图片尚未接入，使用本地导出操作。导入图片支持JPEG/PNG/WebP/GIF/BMP/TIFF，RAW按原字节匹配复制/移动。导出JPEG应用EXIF方向，不完整保留原始EXIF。视频播放取决于系统WebKit解码支持。

早期后端接入验收使用隔离HTTP服务和D1 SQL，媒体留在本机模拟COS。原版1.2.8未修改渲染器和OneFolio访问同一个后端，配对截图、真实控件操作和数据库结果见 [历史后端接入验收报告](reports/backend-fidelity/index.html)。该报告不代表原站生产服务、真实支付或生产COS部署验证；当前在线选片验收已使用 PostgreSQL / Redis。

复验命令如下。先在 `../onefolio/backend` 执行 `npm test` 生成后端构建，再在本目录启动 `npm run dev -- --port 1430`。

```sh
FOLIO_TEST_URL=http://127.0.0.1:1430 npm run test:backend:flows
FOLIO_TEST_URL=http://127.0.0.1:1430 npm run test:backend:fidelity
npm run report:backend
```

## 微信扫码登录

登录页进入即生成5分钟有效的小程序码，二维码下方提供用户条款和隐私政策。小程序保留协议确认。微信扫一扫进入现有小程序，在手机上点击确认即可登录电脑，无需输入额外确认码。PC沿用原有会话保存和主页启动流程。手机已登录时复用当前账号，未登录时调用已有微信登录接口。

后端需先应用 `0007_desktop_wechat_login.sql` 并部署新版API，小程序需发布包含 `pages/desktop-login/index` 的对应版本。沿用服务端 `WECHAT_APP_ID`、`WECHAT_APP_SECRET` 和 `WECHAT_CODE_ENV`，后者可取 `develop`、`trial`、`release`，默认正式版。PC和小程序需连接同一后端，真机需要可访问的HTTPS业务域名。

2026-11-06后端0.4.15已部署至腾讯云两个API容器，0006与0007迁移已应用，136项回归及部署后的真实微信取码、跨实例确认、同一账号会话领取、取消和过期检查通过。Tauri跨域预检经Nginx返回204。PC三组HTTP/D1流程和手机确认页三项模拟器交互已通过，模拟器使用模拟请求响应并回放请求核对。客户端当前默认服务地址为 `http://43.142.59.122`，本机SSH隧道8788可通过 `VITE_API_BASE_URL` 配置用于联调。小程序确认页上传、手机可访问的HTTPS地址和真实扫码验收待完成。

复验时先构建同级后端并启动PC开发服务，再执行 `FOLIO_TEST_URL=http://127.0.0.1:1430 npm run test:wechat`。测试结果保存在 `reports/wechat-login/verification.json`，手机与真实微信接口证据保存在同级OneFolio的 `evidence/wechat-desktop/2026-11-06/`。

## 代码与反编译结果

| 路径 | 内容 |
| --- | --- |
| `src/main.ts` | 本地模式启动和原版界面加载 |
| `src/adapters/native.ts` | Electron IPC 契约到 Tauri 的转换 |
| `src/local/` | 本地数据、媒体存储、离线上传适配 |
| `src-tauri/src/files.rs` | 文件权限、扫描、保存与匹配复制/移动 |
| `src-tauri/src/images.rs` | 图片处理、缩略图和批量导出 |
| `public/renderer/` | 保留原版页面行为的资源，JS 已格式化并做边界迁移 |
| `decompiled/renderer/` | Wakaru 恢复的 67 个可读 JS、48 个 Vue SFC 草稿及 source map |
| `decompiled/electron/` | 恢复的主进程和 preload 可读 JS |
| `docs/reverse-engineering/` | 原始清单、IPC 契约与迁移修改记录 |
| `reports/` | 自动化测试结果和逐页面截图 |
| `assets/brand/`、`docs/brand/` | OneFolio 摄影工作流图标原图、设计说明及生成提示词 |

反编译恢复的是编译后的程序结构，不是原始工程的完整源码。Vue SFC 是尽力恢复的对照草稿，未作为可直接编译的原始 `.vue` 工程使用。运行版保留恢复后的 JS 页面模块，Tauri 启动、数据适配和 Rust 原生能力为重新实现。

## 验证

```sh
npm test
cargo test --manifest-path src-tauri/Cargo.toml
# 先运行 npm run dev，再执行（本机 Chrome，无界面）
npm run test:ui
# 配对验收需先只读挂载原始 DMG，并运行 npm run preview -- --port 1421
npm run test:fidelity
npx tsx scripts/fidelity/flows.ts
npx tsx scripts/fidelity/inventory.ts
npx tsx scripts/fidelity/report.ts
```

`reports/ui-smoke.json` 和 `reports/screenshots/` 记录作品导入保存重载、客户和套餐新增、选片底片导入与 1280/1442 桌面视口检查。Rust 测试验证图片尺寸/压缩、水印、同名保护、匹配文件原字节保留、路径检查和工作区写入。

已打包应用还支持 `--smoke-test`：窗口保持隐藏，通过真实 WebView → Tauri IPC 验证图片信息、资源协议、缩略图、压缩和 1442×900 → 480×630 → 1442×900 窗口切换，并写出缓存目录内的 `smoke-test-result.json` 后退出。

## 自动构建与应用内更新

GitHub Actions的“构建与发布片刻留光”工作流构建Mac Apple Silicon、Mac Intel和Windows x64。手动运行工作流可取得构建产物，推送与软件版本一致的`vX.Y.Z`标签会发布GitHub Release并同步Gitee。发布前同步`package.json`、`src-tauri/Cargo.toml`和中文`CHANGELOG.md`中的版本。仅发布网页时使用 `web-vX.Y.Z` 标签，避免触发桌面安装包工作流。

发布镜像位于[片刻留光发布仓库](https://gitee.com/masongzhi1/onefolio-pc-releases)。Gitee初次初始化后开放产物下载，客户端读取`main`分支的`release/latest.json`。上传的安装包与更新包全部通过公开下载和SHA256核验后，发布任务才切换版本清单。

客户端每次启动检查Gitee版本。用户点击“立即更新”后下载签名更新包，Tauri校验并安装，随后自动重启。系统“更新→检查更新”菜单支持手动检查，下载失败后可以重试。Windows使用当前用户安装方式和被动安装界面。首次从0.1.0升级需要安装包含更新功能的新版安装包。

工作流使用三个GitHub Actions Secrets，分别为`TAURI_SIGNING_PRIVATE_KEY`、`TAURI_SIGNING_PRIVATE_KEY_PASSWORD`和`GITEE_ACCESS_TOKEN`。更新公钥随客户端发布，签名私钥保存在本机`~/.config/onefolio/updater/`和Actions Secrets中。后续版本沿用该签名密钥。

本地验证命令为`node --test tests/release-scripts.test.mjs`。运行开发服务器后，可用`FOLIO_TEST_URL=http://127.0.0.1:1432 node scripts/test-updater-ui.mjs`验证更新提示、下载进度、失败重试和安装重启的调用顺序。

## 参考与来源

- 样本：`/Users/bigo/Downloads/toshow.dmg`，SHA-256 `af7d7bf3e342701eac9e1d8f125002f5b3ef313332194c15696be7ca504af118`。
- [REA](https://github.com/morluto/rea) 6.8.0：静态应用图及 Electron 边界分析。当前 REA 的源码恢复适配器要求 Linux x64，本机改用其恢复引擎 [Wakaru](https://github.com/pionxzh/wakaru) 1.16.0，69 个文件恢复成功。
- [照片配对助手参考仓库](https://github.com/yingyanzhitong/build-raw-jpeg-matcher-mac-client)，借鉴Tauri文件处理、GitHub Actions构建和Gitee发布流程，片刻留光使用独立发布仓库与更新签名。

一比一验收目标见 [验收标准](docs/FIDELITY-ACCEPTANCE.md)，配对截图、像素差异和路由受限项见 [可交互验收报告](reports/fidelity/index.html)。固定合成数据不代表真实线上业务验证；1280px 窄窗扩展和已登记品牌/本地模式差异单独报告。

当前项目目录与 GitHub 私密仓库统一为 `onefolio-pc`：[yingyanzhitong/onefolio-pc](https://github.com/yingyanzhitong/onefolio-pc)。品牌更名检查见 `reports/branding/onefolio-rename.json`；既有 `reports/fidelity/` 截图属于更名前的布局验收证据。当前图标与本地数据标识继续沿用。

当前 macOS arm64 安装包：[一帧-OneFolio-0.1.0-macos-arm64.dmg](releases/一帧-OneFolio-0.1.0-macos-arm64.dmg)。
