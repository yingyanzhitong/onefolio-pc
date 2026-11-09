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

默认通过账号会话访问后端；本地模式使用文件选择器和 IndexedDB。桌面版通过 Rust 读写本地文件，使用系统 WebKit，不包含 Electron 或 Node.js 运行时。开发调试请后台或最小化运行。

## 已迁移内容

- 保留原版主页、作品、套餐、档期、选片交付、客户、前台大屏入口及相关编辑界面。
- 作品图片选择、预览、本地导入、保存、编辑和本地排序；刷新后仍可读取图片。
- 客户和套餐本地编辑；选片项目创建、底片本地导入与项目记录。
- Rust 文件/文件夹选择、递归扫描、图片信息、缩略图、短边缩放、目标大小压缩、图片复制、文本及图片保存。
- 本地图片工具支持按最长边导出 JPEG、质量设置、PNG 水印。同名输出自动使用新文件名，不覆盖已有文件。
- 选片“项目文件夹”中的文件名匹配和复制/移动由 Rust 实现，RAW 文件按原字节处理。
- 自定义窗口的最小化、缩放、关闭、拖动，以及本地工作区 JSON 导入/导出。

应用菜单 **工作区 → 本地工作区…**（macOS 快捷键 **⌘⇧L**；其他平台 **Ctrl+Shift+L**）可管理数据、使用图片工具和查看当前模式。

## 后端边界

默认联网模式通过 `src/adapters/server.ts` 将恢复客户端的接口映射到 `/v1/desktop/*`。后端位于同级 `../onefolio/backend`，复用密码账号、Bearer会话、D1、上传预占和COS签名表单。作品、套餐、主页和布局与小程序共用数据；客户、档期、选片、预设等按租户逐行存入 `desktop_records`，并发冲突返回409。

Tauri安装包及Vite开发代理当前默认使用公网IP测试地址 `http://43.142.59.122`。地址优先使用“工作区”中保存的配置，其次使用构建变量 `VITE_API_BASE_URL`，最后使用默认地址。开发代理可通过 `ONEFOLIO_API_TARGET` 调整。

2026-11-06当前安装的软件已保存该IP地址并重新构建，在后台重启。公网健康检查200、Tauri跨域预检204、未登录资料请求401，后端版本0.4.16。HTTP会明文传输账号凭证，仅用于临时测试。域名完成备案并启用HTTPS后，可在工作区切回 `https://api.one-folio.cloud`。

登录支持主账号手机号和密码，以及微信扫码确认。客户储值是线下收款记账，按分核算并保存流水；充值不会发起微信或支付宝扣款。短信、子账号权限、在线支付、分享二维码及客户远程选片入口尚未接入，明确返回不可用。

“工作区”中可以切换本地模式。本地数据使用 `src/local/api.ts`，元数据额外备份到桌面应用数据目录，媒体保存在 `media/`，缩略图保存在缓存目录。联网模式的业务编辑写入后端。现有本地数据保留，可切回本地模式继续使用。

本地工作区JSON包含数据和媒体引用，不包含图片二进制。跨机器迁移需要另外处理媒体。跨应用原生拖出图片尚未接入，使用本地导出操作。导入图片支持JPEG/PNG/WebP/GIF/BMP/TIFF，RAW按原字节匹配复制/移动。导出JPEG应用EXIF方向，不完整保留原始EXIF。视频播放取决于系统WebKit解码支持。

联网验收使用隔离HTTP服务和真实D1 SQL，媒体留在本机模拟COS。原版1.2.8未修改渲染器和OneFolio访问同一个后端，配对截图、真实控件操作和数据库结果见 [后端接入验收报告](reports/backend-fidelity/index.html)。该报告不代表原站生产服务、真实支付或生产COS部署验证。

复验命令如下。先在 `../onefolio/backend` 执行 `npm test` 生成后端构建，再在本目录启动 `npm run dev -- --port 1430`。

```sh
FOLIO_TEST_URL=http://127.0.0.1:1430 npm run test:backend:flows
FOLIO_TEST_URL=http://127.0.0.1:1430 npm run test:backend:fidelity
npm run report:backend
```

## 微信扫码登录

登录页点击“微信扫码登录”，同意协议后生成5分钟有效的小程序码。微信扫一扫进入现有小程序，在手机上点击确认即可登录电脑，无需输入额外确认码。PC沿用原有会话保存与工作区启动流程。手机已登录时复用当前账号，未登录时调用已有微信登录接口。

后端需先应用 `0007_desktop_wechat_login.sql` 并部署新版API，小程序需发布包含 `pages/desktop-login/index` 的对应版本。沿用服务端 `WECHAT_APP_ID`、`WECHAT_APP_SECRET` 和 `WECHAT_CODE_ENV`，后者可取 `develop`、`trial`、`release`，默认正式版。PC和小程序需连接同一后端，真机需要可访问的HTTPS业务域名。

2026-11-06后端0.4.15已部署至腾讯云两个API容器，0006与0007迁移已应用，136项回归及部署后的真实微信取码、跨实例确认、同一账号会话领取、取消和过期检查通过。Tauri跨域预检经Nginx返回204。PC三组HTTP/D1流程和手机确认页三项模拟器交互已通过，模拟器使用模拟请求响应并回放请求核对。客户端当前默认服务地址为 `http://43.142.59.122`，本机SSH隧道8788可通过工作区手动配置用于联调。小程序确认页上传、手机可访问的HTTPS地址和真实扫码验收待完成。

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

`reports/ui-smoke.json` 和 `reports/screenshots/` 记录作品导入保存重载、客户和套餐新增、选片底片导入、工作区导出与 1280/1442 桌面视口检查。Rust 测试验证图片尺寸/压缩、水印、同名保护、匹配文件原字节保留、路径检查和工作区写入。

已打包应用还支持 `--smoke-test`：窗口保持隐藏，通过真实 WebView → Tauri IPC 验证图片信息、资源协议、缩略图、压缩和 1442×900 → 480×630 → 1442×900 窗口切换，并写出缓存目录内的 `smoke-test-result.json` 后退出。

## 自动构建与应用内更新

GitHub Actions的“构建与发布片刻留光”工作流构建Mac Apple Silicon、Mac Intel和Windows x64。手动运行工作流可取得构建产物，推送与软件版本一致的`vX.Y.Z`标签会发布GitHub Release并同步Gitee。发布前同步`package.json`、`src-tauri/Cargo.toml`和中文`CHANGELOG.md`中的版本。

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
