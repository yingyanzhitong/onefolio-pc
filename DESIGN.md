---
name: "一帧 · OneFolio"
description: "沿用图秀原版深色业务界面的本地桌面客户端"
colors:
  primary: "#0067ff"
  canvas: "#121212"
  sidebar: "#1b1b1c"
  panel: "#232323"
  card: "#202023"
  control: "#343436"
  action: "#303030"
  secondary-button: "#2c2c2c"
  border: "#323232"
  button-border: "#494949"
  text: "#ffffff"
  text-regular: "#ffffffd9"
  text-muted: "#999999"
  placeholder: "#ffffff40"
  focus: "#76abff"
typography:
  body:
    fontFamily: "ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\""
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\""
    fontSize: "12px"
    fontWeight: 400
  local-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif"
    fontSize: "20px"
    fontWeight: 600
  local-body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif"
    fontSize: "14px"
    lineHeight: 1.6
rounded:
  control: "4px"
  local-control: "6px"
  navigation: "8px"
  local-panel: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  local-panel: "28px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    typography: "{typography.body}"
    padding: "8px 15px"
    height: "32px"
  button-secondary:
    backgroundColor: "{colors.secondary-button}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "8px 15px"
    height: "32px"
  input:
    backgroundColor: "{colors.control}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    height: "32px"
  navigation-active:
    backgroundColor: "{colors.action}"
    textColor: "{colors.text}"
    rounded: "{rounded.navigation}"
    height: "40px"
  local-panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.local-panel}"
    typography: "{typography.local-body}"
    padding: "{spacing.local-panel}"
    width: "min(760px, calc(100vw - 64px))"
---

# Design System: 一帧 · OneFolio

## Overview

**Creative North Star: "图秀原版还原"**

以用户确认的“尽量还原图秀原版”为视觉依据。当前界面沿用恢复的 Vue 与 Element Plus 资源：固定左侧业务导航、顶部工具栏、深色内容区、紧凑表单与图片卡片。摄影作品和客户操作是画面的主体，界面沿用原版密度，不增加新的品牌视觉。

本地工作区是迁移中新增的辅助入口，沿用深色分层与蓝色主操作，使用系统无衬线字。此文档记录当前落地规则，未建立新的风格选择；原版未修改渲染器与 OneFolio 使用固定合成数据进行同引擎截图对照；不声称完成真实原站账号或 WKWebView 跨引擎像素比对。

**Key Characteristics:**
- 原版深色业务界面与固定侧栏。
- 蓝色标记主要创建、确认及导出操作。
- 以图片、表格和表单组织信息，保持业务密度。
- 新增本地工具遵循现有色层，明确显示本地模式。

## Colors

颜色从恢复的业务样式和本地工具样式提取；frontmatter 为精确值。sidecar 的色阶条为面板展示合成色阶，不是新增的页面用色。Element Plus 自带的浅色默认变量不代表当前业务页面的主视觉。

### Primary

- **图秀操作蓝**（`primary`）：主要用于新建、确认、选中边界与本地导出。
- **浅蓝焦点**（`focus`）：新增按钮和输入的键盘焦点轮廓。

### Neutral

- **内容墨黑**（`canvas`）：作品等主内容区域。
- **侧栏炭黑**（`sidebar`）：常驻左侧导航。
- **浮层深灰**（`panel`）：顶部栏及本地工作区面板。
- **卡片深灰**（`card`）：图片容器、上传占位与业务卡片。
- **控件灰**（`control`）、**操作灰**（`action`）、**次按钮灰**（`secondary-button`）：表单、次操作与导航选中背景。
- **分隔灰**（`border`）、**按钮边界灰**（`button-border`）：细边框与分隔，不承担装饰性强调。
- **正文白**（`text`）、**常规白**（`text-regular`）、**说明灰**（`text-muted`）、**占位白**（`placeholder`）：遵循原版文本层级。占位色只用于占位，不用于说明正文。

**The Original Identity Rule.** 扩展界面沿用图秀原版颜色、业务字号、导航层级与交互组件，不替换为新的品牌风格。

## Typography

**Body Font:** 原版基础层使用系统无衬线；Element Plus 的既有组件字体栈为 Helvetica Neue、Helvetica、PingFang SC、Hiragino Sans GB、Microsoft YaHei、Arial、sans-serif。保持组件原有继承关系。

**Character:** 使用紧凑、清晰的业务字号。系统字体承担操作界面职责，不引入展示字体。

### Hierarchy

- **正文**：使用 `body`，用于导航、筛选项、表单与业务内容。
- **辅助标签**：使用 `label`，用于说明、状态与次要信息；既有业务资源另含局部小字号，不将其提升为新增正文规范。
- **本地面板标题**：使用 `local-title`；本地分组标题为中等加粗（15px、600）。
- **本地面板正文**：使用 `local-body`；缩略图文件名为局部紧凑标签（11px），仅限该组件。
- 原版另有页面标题与弹窗标题（18–20px），按原组件保留；不建立营销展示字级。

## Layout

桌面采用固定侧栏与可伸缩主区。侧栏为原版宽度（208px），内侧留白（24px）；顶部栏高度（56px）。一级、二级导航行高（40px），行间留白（8px）；子项通过缩进表达层级。主内容延续原版工具栏、筛选、图片卡片或表格的密度，不设置新的居中营销容器。

间距沿用 frontmatter 的常见步长；局部既有组件的非标准值保持原样。工作区面板居中、内部滚动，最高为视口高度减（96px）；面板分组以（24px）间距和细分隔线组织。图片工具按可用宽度自动排列，列最小宽度（90px）、间隔（12px），图片预览高度（84px），使用 contain 保持完整内容。

当前验收视口为（1442×900）与（1280×800）。窗口宽度小于等于（1399px）时，移除主区原版（1192px）的最小宽度限制，保持主操作可见。此补丁不等于移动端重设计，也不改变侧栏结构。

**The Action Reachability Rule.** 保持侧栏结构；缩窄桌面窗口时优先释放主内容的最小宽度，使顶部主操作可达。

## Elevation & Depth

主要依靠深色明度层次、细边框与图片内容建立层级。保留原版 Element Plus 弹层的阴影机制；新增本地面板以半透明黑色遮罩（65%）强调模态关系，不给常驻卡片增加悬浮装饰。本地通知采用柔和阴影，精确值记录在 sidecar。

**The Tonal Layers Rule.** 常驻界面用深色明度差与细边界区分层级；遮罩和阴影用于浮层及通知。

## Shapes

应用品牌图标独立于业务控件：当前暂定 A「相聚成光」，以冰蓝、暖杏和象牙白的三片光影交叠，在炭黑底座上汇成明亮中心，表达相聚与共同记忆。采用用户提供的选定母版；资产与来源见 `docs/brand/README.md`，业务页面结构保持原版。

遵循原版矩形控件与轻圆角：常规控件使用 `control`，选中导航使用 `navigation`。新增本地按钮使用 `local-control`，本地面板使用 `local-panel`，不把模态面板圆角推广到全部业务卡片。缩略图保持裁切边界；全图预览采用完整适配，封面可继续沿用原版 cover 方式。

## Components

### Buttons

主操作使用图秀操作蓝、白字及原版控件圆角。常规 Element Plus 按钮高度与内边距见 `button-primary`；部分业务按钮沿用自身宽度和较大高度（40px）。取消操作使用灰色填充与细边界。原版主色被业务样式固定，不额外设计新的蓝色悬浮渐变。

本地工具按钮内边距（7px 12px），默认背景为操作灰，悬浮变为更亮深灰；禁用时降低透明度（0.5）。按钮与输入的键盘焦点采用（2px）浅蓝轮廓、外偏移（3px）。

### Cards / Containers

作品以图片为主，标题和浏览操作置于卡片底部；沿用当前原版卡片比例与边框，不变成统一的大留白面板。图片工具的缩略图网格使用 contain，文件名超出时单行省略。新增工作区面板保留分组标题、分隔线和滚动能力。

### Inputs / Fields

原版表单与选择器使用控件灰填充、白色输入文字与低强调占位色。常规高度（32px），圆角遵循 `input`；原版组件拥有自己的尺寸变体。部分表单采用操作灰填充与细边框，hover/focus-within 转操作蓝；不强行覆盖所有页面差异。新增本地数值输入沿用黑色底、细灰边与小圆角。

### Navigation

固定深色左栏，白色业务名称及原版图标。选中项以操作灰圆角背景表达，不额外增加彩色轨道或卡片化菜单。子项通过缩进、折叠展开和行高保持原版层次。本地模式标签保留辅助说明身份；本地工作区通过系统菜单“工作区 → 本地工作区…”和 ⌘⇧L / Ctrl+Shift+L 打开，不在业务页面常驻浮动按钮。

### Motion

保留 Element Plus 的短状态过渡：按钮（0.1s），常规过渡（0.3s）及快速过渡（0.2s）；不新增入场编排。减少动态效果偏好生效时，现有补丁将动画与过渡压到近乎即时，并关闭平滑滚动。

## Do's and Don'ts

### Do:

- **Do** 沿用原版 Vue 与 Element Plus 组件的业务密度及蓝色主操作。
- **Do** 在 1442×900 和 1280×800 桌面视口检查主操作是否可见，并在图片实际加载后采集证据。
- **Do** 为新增按钮和输入保留键盘焦点轮廓，并遵循减少动态效果偏好。
- **Do** 用本地工作区入口承载新增文件工具，保留原版业务导航。

### Don't:

- **Don't** 在还原任务中引入新的展示字体、品牌配色或替代效果图。
- **Don't** 把窄窗口主按钮裁切、未加载图片的截图当作布局或图片规范。
- **Don't** 用成功态视觉暗示尚未接入的账号、支付或在线发布已经完成。

未规范化的漂移：既有资源中的局部低对比占位色、较小字号及页面间控件差异仅作现状记录，不提升为新增表面的通用规则。本次未重设计这些既有材料。窄窗口裁切与缩略图截图时序已修复。当前配对覆盖和差异阈值以 docs/FIDELITY-ACCEPTANCE.md 及 reports/fidelity/comparison.json 为准，不扩展为未验证的线上业务结论。

依据：`PRODUCT.md`、`docs/UI-DIRECTION.md`、`README.md`；`public/renderer/assets/index-BpL7mE_8.css`、`index-ftzi46Or.css`、`newWorks-DM8T8HD8.css` 及主界面模块；`src/shell.css`。截图证据见 `reports/screenshots/` 中的作品重载、客户、套餐、选片、档期、主页、本地工具与 1280 桌面视口记录。
