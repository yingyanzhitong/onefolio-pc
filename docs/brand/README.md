# OneFolio 摄影工作流图标

当前暂定 A「相聚成光」：三片冰蓝、暖杏和象牙白的光影交叠，在炭黑圆角底座上汇聚出明亮中心，表达相聚与共同记忆。使用用户本轮提供的图片作为母版。

- 来源：用户选定并提供的「相聚成光」图片；原候选由内置 imagegen 生成，原始提示词见 `folio-options-prompts.md` 的 A 章节。本次直接导入和导出尺寸，没有重新生成。
- 透明母版：`../../assets/brand/folio-gathered-light.png`，SHA-256 `be08cdf83b18791ce2aadef9a5ee9f75ce141f99a23975e4a2558515e0542757`。
- 应用图标：`../../src-tauri/icons/folio-gathered-light.png`（1024px）、`folio-gathered-light.icns`（16–1024px）。
- 网页与品牌图标：`../../public/brand/folio-gathered-light-32.png`、`folio-gathered-light-128.png`。
- 客户端侧栏品牌、网页 favicon 和 macOS 安装包使用新图标。工作室头像属于工作区数据，保持原值。

使用 macOS `sips` 导出等比例 PNG，`iconutil -c icns src-tauri/icons/folio-gathered-light.iconset -o src-tauri/icons/folio-gathered-light.icns` 生成 ICNS，保留透明通道。

此前的人像选片图标、F 版本、照片光圈和各风格候选保留于 `assets/brand/`，便于追溯。
