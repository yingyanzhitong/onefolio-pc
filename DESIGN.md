---
name: "片刻留光管理后台"
description: "Vue 3 与 Element Plus 统一的摄影业务后台，支持亮色和暗色"
colors:
  primary: "#2563eb"
  primary-hover: "#1d4ed8"
  white: "#ffffff"
  light-canvas: "#f5f7fa"
  light-border: "#dcdfe6"
  light-text: "#303133"
  light-muted: "#606266"
  canvas: "#141414"
  sidebar: "#1d1e1f"
  panel: "#1d1e1f"
  control: "#262727"
  border: "#414243"
  text: "#e5eaf3"
  text-muted: "#a3a6ad"
  focus: "#79bbff"
  mask-dark: "rgb(0 0 0 / 56%)"
  mask-light: "rgb(15 23 42 / 35%)"
  photo-overlay: "rgb(0 0 0 / 65%)"
typography:
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "12px"
    fontWeight: 400
  compact:
    fontSize: "13px"
    fontWeight: 400
  heading:
    fontSize: "18px"
    fontWeight: 500
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  control: "4px"
  navigation: "4px"
  panel: "4px"
  popover: "4px"
  small: "4px"
  round-button: "16px"
  dialog: "8px"
  menu: "6px"
  login: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  form-row: "20px"
  page: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    typography: "{typography.body}"
    padding: "8px 15px"
    height: "32px"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "8px 15px"
    height: "32px"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    height: "32px"
  navigation-active:
    backgroundColor: "#18222c"
    textColor: "#79bbff"
    rounded: "{rounded.navigation}"
    height: "40px"
  dialog:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "24px"
---

# 片刻留光界面规范

2026-11-14 更新。主界面采用 Vue 3 与 Element Plus，网页端和桌面端共用业务组件。

## 组件入口

- `src/ui/element-system.ts` 复用渲染器现有 Vue 运行时和 Element Plus 组件，提供公共返回按钮、弹窗、确认框、消息提示、导航与配置切换。主页配置按页签语义使用同一组 Element Plus 按钮，支持方向键、Home/End 和循环切换。
- `src/ui/element-system.css` 管理公共组件尺寸、布局、边框、状态和浮层样式。
- `src/ui/element-message-box.css` 从现有运行时提取原生 MessageBox 基础样式，随应用启动加载；确认框不依赖先访问主页。
- `src/ui/page-layout.css` 管理业务页面的分栏、工具栏、表格、表单和上传区域；通过路由语义标记限定影响范围。
- `src/theme.css` 保存应用色层及图片卡片、日历等业务主题规则。新控件颜色使用语义变量。
- `ElConfigProvider` 统一默认尺寸和按钮文字配置。公共布局采用 `ElContainer`、`ElAside`、`ElHeader` 和 `ElMain`。

## 布局与尺寸

桌面侧栏宽 224px，顶部工具栏高 64px，页面外边距及弹窗内边距为 24px，列表面板内边距为 20px。表单行间距为 20px，按钮之间通常相距 12px。

常规按钮、输入框和选择器高 32px。显式小尺寸为 24px，大尺寸为 40px。控件圆角为 4px，弹窗圆角为 8px。导航行高 40px，子导航保持缩进和展开状态。

作品编辑区保留表单、图片工作区与手机预览的分栏。图片工作区与预览各自滚动，预览内的分类栏、状态栏固定在顶部。

## 颜色与主题

| 用途 | 亮色 | 暗色 |
| --- | --- | --- |
| 页面背景 | #f5f7fa | #141414 |
| 侧栏 | #ffffff | #1d1e1f |
| 面板与输入框 | #ffffff | #1d1e1f |
| 边界 | #dcdfe6 | #414243 |
| 正文 | #303133 | #e5eaf3 |
| 辅助文字 | #606266 | #a3a6ad |
| 主操作 | #2563eb | #2563eb |
| 选中背景 | #ecf5ff | #18222c |
| 选中文字 | #1d4ed8 | #79bbff |

右上角通过低强调的 `ElButtonGroup` 选择跟随系统、亮色或暗色，外层高 32px，设置保存到本地。选中导航采用浅强调色，创建、保存与确认操作使用蓝底白字。普通按钮、文字按钮和禁用按钮分别使用 Element Plus 对应状态。

输入框只保留外层边界，聚焦时显示主色边界。浮层跟随当前主题，遮罩和阴影用于建立模态层级。照片、小程序页面预览与二维码按其内容显示。

## 文字和图标

正文与表单使用 14px 系统字体，辅助说明使用 12px，弹窗标题使用 16px、600 字重。图标常规尺寸为 16px，返回按钮采用 Element Plus 的 ArrowLeft。主导航复用同一运行时内的 Element Plus 图标，统一 16px 尺寸；照片内容及原有业务状态标识保留。

品牌标识采用现有图标，右侧显示“片刻留光”。

## 弹窗与交互

公共业务弹窗采用 `ElDialog`，确认操作采用 `ElMessageBox`，消息提示采用 `ElMessage`。确认框宽 420px，并受视口边距约束。账号菜单宽 160px，采用 6px 圆角、36px 菜单行与 Element Plus 矢量图标，定位在账号卡片下方。上传视频菜单采用 `ElDropdown`，宽 192px，与账号菜单共用背景、阴影、圆角和行间距。菜单使用链接与摄像机图标，在空间不足时向上展开并保持左对齐。登录协议、存储扩容和版本更新共用弹窗入口。表单与操作区域使用统一间距，底部按钮排在内容之后。

弹窗保持键盘焦点约束、Esc 关闭和关闭后的焦点恢复。关闭回调继续执行原有业务检查。作品离开页面时保留未保存确认，上传、保存与更新期间的禁用状态由业务状态驱动。

## 登录与响应式

登录页保留品牌介绍和微信扫码区域，在窄窗口中改为纵向布局。登录刷新与协议入口使用 Element Plus 按钮，扫码状态与错误重试持续可见。

桌面业务页面以 1280px 和 1442px 验证工具栏和弹窗，登录页额外覆盖 320px 至 1920px。尊重 `prefers-reduced-motion`，主题切换时短暂关闭过渡。


## 全站页面布局约定

- 列表页：24px 页面内边距，筛选项和操作项分组，12px 控件间距，组间 16–24px。工具栏允许换行，主操作保持可见。表格默认横向分隔线，表头为浅填充；分页右对齐。
- 配置页：资料摘要、配置切换与内容区分组。常规配置内容最大宽度 760px，长内容在内容区内滚动。首页内容模块可以点击，也支持 Enter/空格键。
- 作品编辑：左侧资料表单 280px，中间图片工作区弹性伸缩，右侧手机预览 280px；1200px 以下依次收至 260px / 弹性 / 270px。保存与排序紧邻图片区。空状态提供明确标题、文件和文件夹按钮、格式和大小说明，不放大缩略图上传占位图。
- 上传预览：使用公共 ElDialog 的标题与关闭按钮，图片区域和 240px 状态区域分栏；上传方式和执行按钮固定在状态区内。关闭继续取消缩略图任务，RAW 转换与压缩逻辑不受布局影响。
- 档期设置：保留日历入口与配置分组，星期用 Element Plus 按钮显示可切换状态；子页面头部只保留一个返回按钮并显示路径。
- 品牌与社交资料：输入使用 ElInput，操作使用 ElButton，布局采用清晰的标签、32px 控件和分组间隔。带金额单位的输入使用原生输入组边框，不能只剩下划线。
- 弹窗：短表单按内容高度展示，长表单限制内容高度并滚动；操作区右对齐，以浅边界分隔。关闭、取消与保存继续使用原有回调。
- 网页版本更新页说明桌面更新入口，桌面客户端保留原有更新流程。

## 验证方式与范围

`npm run test:page-layout` 使用隔离的本地数据，在 1100、1280 和 1442px 验证主要页面、32px 操作控件、弹窗边界、取消与 Esc、未保存保护、档期星期键盘操作及保存。它禁止访问正式服务。

全站视觉巡检另覆盖登录、主页五个配置页、作品、套餐、档期及设置/订单、选片及编辑、客户及详情、存储、版本页和管理五个路由，以及上传、账号、资料、设置等二级浮层。亮色和暗色分别检查；照片与小程序内容预览保持业务展示样式。测试中的账号、模板和资源余额为合成样本，不代表正式数据或接口验收。

图标尺寸独立于文字字号：常规图标 16px，上传空状态主图标 32px。旧渲染器中的 `text-[20px]` / `text-[18px]` 只作为匹配既有节点的选择器，最终以本规范实际字号为准。

## 在线选片的原版基线

在线选片按用户要求先复刻 1.2.8 暗色版，再适配亮色。该模块的尺寸与颜色以未修改的原包为依据，由 `src/ui/selection-reference.css` 限定到选片编辑器和带 `selection-dialog` 标记的弹窗，优先于上面的公共布局约定。

选片编辑器顶部高 60px，左侧文件夹宽 210px，右侧项目栏宽 220px；项目栏使用 24px 文本页签。快速分片弹窗宽 1032px，文件名、文件夹和选项三栏分别宽 316px、316px、306px。项目设置宽 668px，内容左右内边距 80px，页签与表单保持原版位置。上传预览保留原版 983×645px 面板和 258px 选项栏，自带关闭入口，外层 ElDialog 提供遮罩和焦点约束。

暗色使用原版的 #121212 页面、#17181a 内容、#282828 选项区域和 #303030 输入背景。亮色保持相同布局，以白色内容、#f5f7fa 文件区域、#f0f2f5 选项区域及 #303133 正文区分层次；小号链接使用 #175dc8。照片内的标签与备注继续保留白字遮罩。原版深色文件路径字色过暗，当前版本保留可读文字，不复制该低对比度问题。

`scripts/fidelity/compare-selection-visual.ts` 校验原包完整性，使用相同合成数据拍摄原版暗色、当前暗色和当前亮色。关键弹窗、三栏和表单行测量偏差须不超过 1px；亮色分片表单文字对比度须不低于 4.5:1。原版上传预览的 `thumb://` 图片协议依赖 Electron，浏览器对照只验证该面板的布局；当前预览另外验证真实文件选择与图片加载。

选片上传的空状态复用作品上传入口，提供 32px 的照片/文件夹按钮，使用主题变量绘制图标、背景和虚线边界。

上传任务为公共 `ElDialog + ElTable` 组件，作品和选片共用。弹窗宽 960px、内容内边距 24px，包含标题、右上关闭按钮和底部关闭操作。顶部放置任务分类及数量，主要操作为“全部重试”，导出记录和清除失败为次要操作。文件名、大小、状态和操作独立列；失败原因在文件名下直接显示。表格采用分隔线，文件行最小高 64px，单元格上下内边距 12px，工具栏按钮高 32px、间距 8px。支持单张重试、批量重试、错误 TXT 导出、Esc 关闭；关闭列表继续后台上传。对应样式在 `src/ui/upload-queue.css`，不套用原版暗色弹窗的布局覆盖。

底片与精修图片工具栏高 32px，下方间距 16px；排序组取消额外底部外边距，与全选操作垂直居中。缩略图及上传入口为 128×128px，图片间距 16px，分页填充按 144px 列宽计算，保持懒加载数量与网格一致。

每张待上传图片在卡片底部显示进度条及状态，采用照片遮罩的深底白字，保持亮暗色一致的可读性。本地图片处理使用不确定进度，排队显示“等待上传”，传输显示实际百分比，后端确认显示“确认中 99%”。完成后收起遮罩，处理或传输失败进入失败列表，不停留在占位状态。上传自动更新项目状态，不再弹出仅包含“知道了”的状态提示。浏览器必须的目录授权不属于应用弹窗，不通过页面样式或脚本屏蔽。

## 2026-11-14：操作型后台精修

依据 Element Plus 官方设计、导航、表单文档和开源后台案例，保持现有 Vue 运行时及业务流程。具体来源与取舍见 [本轮设计审查](docs/element-plus-design-review.md)。32px 控件、40px 导航和 20/24px 间距是本项目的标准密度选择，不声称是官方强制尺寸。

- 主色正常态使用 #2563eb，悬停使用 #1d4ed8，白色按钮文字对比度均达到 4.5:1。亮色辅助文字与占位色使用 #6b7280。
- 筛选区、内容区和分页位于同一列表面板，面板只保留细边界；缩略图工作区独立滚动。客户表格跟随内容高度，取消旧版按窗口计算的固定高度，避免分页和操作被裁切。
- 主页资料作为摘要呈现。五个配置页签与内容面板等宽连接，选中项使用下划线；上传方式等即时选项继续保留分段按钮。
- 主导航行高 40px、项间距 4px，子路由保持所属导航选中。保留权限校验，配置页签支持单一 Tab 停靠点和方向键切换。
- 管理页以 18px 页面标题、16px 分组标题和紧凑的标签／数值行组织数据；不将每项计数包装成大数字卡片。
- 登录页保留品牌和扫码流程，移除重复大 Logo 与营销句；品牌标题 32px，后台说明 20px，其余使用既有 12/13/14/16/18px 字阶。
- 在线选片继续保留原版三栏与上传行为；字体和主操作颜色统一到公共规范。本轮不继续把历史原版像素偏差作为新视觉的验收门槛。
