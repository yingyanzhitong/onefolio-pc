# 一帧 · OneFolio

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Tauri 2 + Rust；保留图秀原版 Vue 3 客户端界面。参考用户指定的照片配对助手仓库的 Tauri 原生能力组织方式。

## Product Purpose

将 toshow.dmg 内的图秀主页客户端迁移到 Tauri，以原版页面、交互和状态为一比一复刻依据；验收门槛见 docs/FIDELITY-ACCEPTANCE.md。

## Capabilities and Constraints

- 用户确认：一比一复刻原版，自行建立目标和可核查验收标准。
- 仅重构客户端；后端暂缓，云端功能使用可辨认的本地数据模式。
- 实现图片导入、预览、文件选择、文件操作、图片处理、窗口管理和本地保存。
- 不连接原应用生产服务；不实现真实支付、短信、云端发布和账号认证。
- 调试后台运行，不抢占桌面。
- 不提交或推送 Git。

## Evidence on Hand

原始 /Users/bigo/Downloads/toshow.dmg；REA 6.8.0 静态分析及解包资源位于 /Users/bigo/Downloads/toshow-analysis-20261103。

## Brand Commitments

软件中文名称：一帧。英文名称：OneFolio（用户指定），One 呼应“一”，Folio 表达作品集。
