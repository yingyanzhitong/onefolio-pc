---
name: "片刻留光管理后台"
description: "Vue 3 与 Element Plus 统一的摄影业务后台，支持亮色和暗色"
colors:
  primary: "#0067ff"
  primary-hover: "#0055d4"
  white: "#ffffff"
  light-canvas: "#f4f5f7"
  light-border: "#d8dde5"
  light-text: "#242936"
  light-muted: "#626d7d"
  canvas: "#121212"
  sidebar: "#1b1b1c"
  panel: "#232323"
  control: "#343436"
  border: "#494949"
  text: "#f5f5f5"
  text-muted: "#aaaaaa"
  focus: "#91baff"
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
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  control: "6px"
  navigation: "6px"
  panel: "12px"
  popover: "8px"
  small: "4px"
  round-button: "16px"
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
    backgroundColor: "#172b49"
    textColor: "#91baff"
    rounded: "{rounded.navigation}"
    height: "40px"
  dialog:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "24px"
---

# 片刻留光界面规范

2026-11-11 更新。主界面采用 Vue 3 与 Element Plus，网页端和桌面端共用业务组件。

## 组件入口

- `src/ui/element-system.ts` 复用渲染器现有 Vue 运行时和 Element Plus 组件，提供公共返回按钮、弹窗、确认框、消息提示、导航与配置切换。
- `src/ui/element-system.css` 管理公共组件尺寸、布局、边框、状态和浮层样式。
- `src/theme.css` 保存应用色层及图片卡片、日历等业务主题规则。新控件颜色使用语义变量。
- `ElConfigProvider` 统一默认尺寸和按钮文字配置。公共布局采用 `ElContainer`、`ElAside`、`ElHeader` 和 `ElMain`。

## 布局与尺寸

桌面侧栏宽 208px，顶部工具栏高 64px，页面和弹窗内边距均为 24px。表单行间距为 20px，按钮之间通常相距 12px。

常规按钮、输入框和选择器高 32px。显式小尺寸为 24px，大尺寸为 40px。控件圆角为 6px，弹窗圆角为 12px。导航行高 40px，子导航保持缩进和展开状态。

作品编辑区保留表单、图片工作区与手机预览的分栏。图片工作区与预览各自滚动，预览内的分类栏、状态栏固定在顶部。

## 颜色与主题

| 用途 | 亮色 | 暗色 |
| --- | --- | --- |
| 页面背景 | #f4f5f7 | #121212 |
| 侧栏 | #ffffff | #1b1b1c |
| 面板与输入框 | #ffffff | #232323 |
| 边界 | #d8dde5 | #494949 |
| 正文 | #242936 | #f5f5f5 |
| 辅助文字 | #626d7d | #aaaaaa |
| 主操作 | #0067ff | #0067ff |
| 选中背景 | #edf3fd | #172b49 |
| 选中文字 | #175dc8 | #91baff |

右上角通过 `ElButtonGroup` 手动选择亮色或暗色，设置保存到本地。选中导航采用浅强调色，创建、保存与确认操作使用蓝底白字。普通按钮、文字按钮和禁用按钮分别使用 Element Plus 对应状态。

输入框只保留外层边界，聚焦时显示主色边界。浮层跟随当前主题，遮罩和阴影用于建立模态层级。照片、小程序页面预览与二维码按其内容显示。

## 文字和图标

正文与表单使用 14px 系统字体，辅助说明使用 12px，弹窗标题使用 16px、600 字重。图标常规尺寸为 16px，返回按钮采用 Element Plus 的 ArrowLeft。原有业务图标按统一尺寸、间距和主题明度显示。

品牌标识采用现有图标，右侧显示“片刻留光”。

## 弹窗与交互

公共业务弹窗采用 `ElDialog`，确认操作采用 `ElMessageBox`，消息提示采用 `ElMessage`。确认框宽 420px，并受视口边距约束。账号菜单宽 160px，采用 10px 圆角、36px 菜单行与 Element Plus 矢量图标，定位在账号卡片下方。上传视频菜单采用 `ElDropdown`，宽 192px，与账号菜单共用背景、阴影、圆角和行间距。菜单使用链接与摄像机图标，在空间不足时向上展开并保持左对齐。登录协议、存储扩容和版本更新共用弹窗入口。表单与操作区域使用统一间距，底部按钮排在内容之后。

弹窗保持键盘焦点约束、Esc 关闭和关闭后的焦点恢复。关闭回调继续执行原有业务检查。作品离开页面时保留未保存确认，上传、保存与更新期间的禁用状态由业务状态驱动。

## 登录与响应式

登录页保留品牌介绍和微信扫码区域，在窄窗口中改为纵向布局。登录刷新与协议入口使用 Element Plus 按钮，扫码状态与错误重试持续可见。

桌面业务页面以 1280px 和 1442px 验证工具栏和弹窗，登录页额外覆盖 320px 至 1920px。尊重 `prefers-reduced-motion`，主题切换时短暂关闭过渡。
