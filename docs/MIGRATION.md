# 客户端迁移说明

## 架构

原版 Vue 页面 → 本地 API / IPC 适配 → localStorage / IndexedDB / Tauri invoke → Rust 文件与图片模块。

原版页面 CSS 与组件结构作为视觉依据；未重新设计业务界面。主要改动记录在 `reverse-engineering/migration-patches.json`，包括业务请求函数、COS 构造器、媒体 URL、自定义协议和本地模式文案。窄桌面视口通过 shell.css 修正原版固定最小内容宽度，保证主操作可见。

REA 的完整 3 份原始 Evidence 存在下载目录 `toshow-analysis-20261103/rea-*.evidence.json`。项目保留关键清单和恢复结果，不把数百 MB 图数据打入应用。

## 原生契约

| 原版调用 | Tauri 实现 |
| --- | --- |
| open-file-dialog / open-folder-dialog / open-watermark-dialog | Rust 原生选择器，记录用户选择的文件权限 |
| get-image-info | image_info，桥接返回 Uint8Array |
| generate-thumbnail | create_thumbnail，授权缓存资源协议 |
| compress-image | 原版第三参是短边尺寸，不是 MB；转换为 fixedWidth/quality |
| compress-image-to-size | targetMb 压缩并检查结果大小 |
| compress-buffer-image | 字节输入的短边图片处理 |
| saveImage / save-txt-file / copyImageToClipboard | 原生保存/剪贴板 |
| open-folder / copy-or-move-files | 文件夹选择、同名保护、原字节复制或移动 |
| window-* / setWindowSize | Tauri 窗口 API |
| business:* / check-update | 本地版本查询，更新服务未配置 |

目录扫描不跟随子符号链接；读取和处理仅接受用户选择的文件/目录与应用自身数据目录。输出采用独占新建文件，避免覆盖现有文件。移动仅在复制完整并同步成功后删除原文件；测试只操作临时样本。

## 本地 API

接口沿用原页面的参数与返回形状，适配器深拷贝 JSON 参数，隔离 Vue 响应式 Proxy。分页保留 items/records/total。选片 add 返回数字 ID；作品 add 返回含 id 的对象。status=0 表示全部。媒体按稳定引用保存，浏览器预览在渲染时解析为 blob URL，避免重载丢图。

未知接口和未接入的在线能力明确返回错误，不用通用空对象伪造成功。需要新接后端时替换本地数据端口，并为原生容器显式配置自己的服务来源；当前不保留原站访问权限。

## 证据范围

自动化检查覆盖主要页面及客户端本地链路，不能据此声称完整复现所有线上业务。已完成未修改原版渲染器与 OneFolio 的离线合成数据配对评分，详见 reports/fidelity/index.html；主视口与登录按 0.5% 像素差、1px 控件几何阈值验收，1280px 单列兼容检查。没有真实原站账号，不将该评分称作线上业务或跨引擎像素一致。保留原版编译资源和 CSS 是还原依据；恢复出的 SFC 仅用于阅读，不保证独立可编译。
