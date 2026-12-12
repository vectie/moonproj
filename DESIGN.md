---
name: MoonProj
description: "公司桌面共用的 MoonDesk 控件、任务关系图与稿件工作区"
colors:
  accent: "#2854cb"
  accent-dark: "#1c46b5"
  accent-soft: "#eaf0ff"
  ink: "#202731"
  ink-soft: "#465266"
  ink-muted: "#5b687c"
  line: "#dce2ea"
  line-strong: "#bcc6d4"
  canvas: "#f3f6fa"
  surface: "#f6f8fb"
  surface-strong: "#edf1f7"
  paper: "white"
  warning: "#865012"
  warning-soft: "#fff5e1"
  success: "#116547"
  danger: "#ad3636"
typography:
  headline:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-.015em"
  title:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  detail:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.55
  control:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "PingFang SC", sans-serif'
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.45
  manuscript:
    fontFamily: 'Georgia, "Songti SC", serif'
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.8
rounded:
  badge: "5px"
  control: "6px"
  panel: "8px"
  job: "10px"
spacing:
  tight: "4px"
  compact: "6px"
  related: "8px"
  group: "12px"
  panel: "16px"
  column: "20px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "6px 12px"
  button-primary-hover:
    backgroundColor: "{colors.accent-dark}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "6px 12px"
  button-secondary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.accent-dark}"
  button-quiet:
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.control}"
    padding: "4px 10px"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0 12px"
  status:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "2px 6px"
  section:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel}"
  job:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.job}"
    padding: "16px 18px"
  member:
    textColor: "{colors.ink}"
    padding: "8px 10px"
  dock-current:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-dark}"
    rounded: "{rounded.panel}"
    padding: "4px 8px"
  practice-notice:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    rounded: "{rounded.control}"
    padding: "9px 12px"
---

# Design System: MoonProj

## Overview

**Creative North Star: "一张公司的工作桌"**

创始人从目标找到正在做事的人，打开任务就能看稿。浅灰桌面上，白色工具栏与 Dock 固定上下边界，切换应用只换中间的工作区。

沿用 MoonDesk 的紧凑控件和 MoonVis 图标。任务名、文件和正文占主要位置；蓝色指出当前选择，状态写在对应工作旁。

**Key Characteristics:**

- 一项工作一个窗口，随时能从 Dock 回到原稿。
- 关系图与 Agent 编队共用任务和人员，只改变排列方式。
- 真实业务在前，演练与样例单列。

## Colors

以 `frontend/opc_public/company_workspace.css` 末段的桌面变量为准；`styles.css` 提供基础控件。

### Primary

焦点蓝用于主要操作、插入点和焦点框；深钴蓝在悬停时加深按钮，也用作浅蓝选区上的文字。

### Secondary

赭褐配浅杏黄标明演练或需处理的问题；砖红提示失败，松绿标记成功。

### Neutral

冷灰桌面衬托纸白内容。霜灰底区分表头与正文，深霜灰底用于中性状态。文字从石墨黑到蓝灰墨、灰蓝注释逐级减弱。分隔线用雾灰，输入框和任务边界用更强的蓝灰轮廓。

**The Status Rule.** 用文字说明状态。圆点、轮廓和颜色只帮助扫读。

## Typography

系统无衬线字体配等宽数字，工具标题逐级收小（18 / 16 / 14px，600）。工作区正文（14px）与表格说明（13px）分开，状态标签（12px）贴近对象。稿件切换到 Georgia 与宋体，按段落阅读（17px，行高 1.8，最长 44em）。

## Layout

- 桌面占满窗口（100dvh），顶部工具栏（48px）、可滚动工作区和常驻 Dock（56px）独立分行。工具页居中（最宽 1200px），关系图稍宽（1220px），任务列自动排布（最小 280px，间隔 20px）。
- 工作窗口可平铺稿件与团队栏（≥980px，侧栏宽度 34vw，限制在 380–540px）。较窄时一次显示一个面板。
- 窄屏应用菜单由三列变两列（≤760px），隐藏快捷入口。更窄时（≤700px）工具栏换行，Dock 横向滚动。

## Elevation & Depth

**The Flat Desk Rule.** 普通分区用细线分隔；让浮层和可点击任务的悬停反馈带阴影。

应用菜单浮在工具栏下方。通知用不透明底，停在 Dock 上方。嵌套分区只留顶部分隔线。

## Shapes

状态短签（5px）、控件（6px）、分区（8px）、任务与应用菜单（10px）依次增大圆角。普通边界用单像素线，键盘焦点使用外移的蓝色实线（线宽与间距各 2px）。

## Components

- **操作与输入。** 主操作实蓝，次操作白底描边，工具栏轻按钮透明。标准按钮和单行输入框至少 32px 高；窄屏工具页按钮至少 36px。字段保留可见名称。
- **应用菜单。** 三组业务工具之后放「演练与样例」折叠入口。进入后保持提示可见，区分「会话演练」和「只读样例」。
- **工作关系图。** 重点目标居中，任务连线指向目标。其他目标收为单行。编队视图改用对齐的行，隐藏任务到目标的连线。
- **团队分支。** 专员相对负责人缩进（18px），用连续的蓝灰轮廓线（`line-strong`，1px）连接，在最后一位专员处收住。
- **Dock。** 图标与名称并排，当前项用浅蓝底和蓝色图标边框。切换时保留编辑器；暂停或减少动态效果后仍能看出选择与进展。

## Do's and Don'ts

- Do 用简洁中文命名控件，图标按钮提供可访问名称和提示，文件名与用户原文保持不变。
- Do 区分未接入、无记录、读取中和读取失败。失败时保留当前选择和可用的重试入口。
- Don't 让工具自建第二套导航，或让页面滚动带走 Dock。
- Don't 将演练显示成正式业务，也不要将交回、采纳修改、验收和对外交付合成一个状态。
