---
version: "3.1"
name: "郭昊 · AI 应用开发与 Agent 工程"
description: "中文个人作品集和技术博客。默认深色，近黑底配冰青强调；首屏用粒子变形介绍方向，终端回放、项目截图和对照图解释工程细节。"
colors:
  page: "#fbfcfc"
  page-dark: "#05070a"
  surface: "#ffffff"
  surface-dark: "#0b0f13"
  surface-soft: "#f0f4f5"
  surface-soft-dark: "#11171c"
  ink: "#0a1215"
  ink-dark: "#edf3f5"
  body: "#34434a"
  body-dark: "#b3c0c6"
  muted: "#5a6a71"
  muted-dark: "#84939a"
  line: "#e0e6e8"
  line-dark: "#182128"
  accent: "#0a7480"
  accent-dark: "#7fdbe4"
  button-bg: "#0a1215"
  button-bg-dark: "#edf3f5"
  panel: "#070b0e"
typography:
  sans: "Geist Variable, PingFang SC, Hiragino Sans GB, Microsoft YaHei, system-ui, sans-serif"
  mono: "Geist Mono Variable, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
  hero: "clamp(48px, 5.3vw, 74px) / 1.15, weight 730"
  page-heading: "clamp(36px, 4.8vw, 58px) / 1.15, weight 700"
rounded:
  md: 10px
  lg: 16px
  button: 8px
spacing:
  content-width: 1160px
  prose-width: 760px
  reading-width: 740px
  section: "clamp(48px, 5vw, 76px)"
---

# 作品集视觉规范

首页要让第一次来的读者看出郭昊做什么、做过什么、怎样验证。招聘方可以直接查看简历，工程师可以从一个结果进入实验记录和源码。技术文章以连续阅读为主。

## 色彩与文字

以 `src/styles/global.css` 的自定义属性为准。默认深色：近黑底、冰青强调；浅色为暖白底、深青强调。正文用 `--body` 或 `--ink-soft`，日期与补充说明用 `--muted`。交互、当前章节和重点数字用 `--accent`。主按钮用与底色反差最大的实色（深色主题浅底深字，浅色主题深底白字），悬停转为强调色并带轻微辉光。

- `BaseLayout.astro` 加载本站托管的 Geist 和 Geist Mono，中文优先使用系统字体。标题使用无衬线体，字号随屏宽变化，长标题优先在词组间换行。
- 正文 16–17px，行高 1.85–1.95。代码、序号和数据用等宽字体。正文链接保留下划线。
- 深色终端用 `--panel`，青色表示工具信息，绿、黄配合文字解释执行结果。粒子动画只用于首页首屏（`ParticleHero` + `src/scripts/particles.ts`），离开视口即停，系统开启减少动态效果时只画静态形状。图形装饰对读屏软件隐藏。
- 总宽 1160px，项目正文最多 760px，文章正文最多 740px。大卡片圆角 16px，内容块 10px，按钮 8px。区块之间用间距和细线分隔。

## 页面与组件

| 位置 | 布局和交互 |
| --- | --- |
| 导航 | 顶部固定四个入口。左侧品牌，右侧主题和 GitHub。当前页有下划线，顶部细线显示阅读进度。 |
| 首页 | 首屏 `ParticleHero`：左侧姓名、方向和入口，右侧粒子在五个形状间变形，右下角说明对应项目。首屏约占视口六成（500–620px），1440×900 下首屏同时露出经历速览和“01 代表项目”标题；窄屏粒子留白与 `particles.ts` 的 `cy` 共用 `min(52vw, 240px)`。下方依次为经历速览、`WorkStage`（01 代表项目：标签切换、关键数字进入视口时计数、角框截图，下列其他项目）、`HaoTerminal` 写入权限回放（02）、`NotesSection`（03 工程笔记：粒子书插图 + 推荐文章，右侧列表按主题筛选，跳过自动发布的资料摘读）。区块标题统一为“编号 + 标题 + 右侧链接”。 |
| 项目展示 | 首页用 `FeaturedProject` 排成带分隔线的项目小记，先读项目名和具体经历，评估数据作为小号文字链接。项目列表页用 `ProjectCard` 和 `ProjectVisual` 展示界面、演示或步骤。描述和操作链接分开。 |
| 项目详情 | `ProjectShowcase` 共用首屏、速览、正文和资料结构。左侧 `IndexRail` 跟随阅读位置。用 `CaseReplay` 分步回放，用 `Comparison` 对齐数值。百分比从 0 到 100，其他对照组共用最大值。 |
| 文章列表与标签页 | 左侧按标签筛选，右侧按年份列文章。标题、摘要和日期优先，整行可点。 |
| 文章 | 宽屏左侧同类文章，中间正文，右侧章节目录。`CodeBlock` 标注语言，保留缩进并提供复制。宽表或长代码在区块内滚动。 |
| 流程图 | `Mermaid` 在构建时生成 SVG，图注说明用途。弹窗先显示全图，点图定位放大，支持适宽、滚动、缩放和 Esc 关闭。 |
| 简历 | 经历和项目按章节分栏，提供下载。打印保留正式站点链接，检查一页 A4、中文可搜索、未公开私人信息。 |
| 404 与页脚 | 提供回到首页和阅读文章的入口。页脚只保留求职方向、常用链接和联系方式入口。 |

## 屏幕和动效

- 桌面导航高 68px。宽度不超过 900px 时，首页和目录改为单列。宽度不超过 760px 时，导航高 60px，项目图文上下排列，左右各留 18px。窄屏保留姓名和四个主入口。
- 阅读页低于 1180px 收起左侧导航，低于 960px 收起右侧目录。目录用原生 `details`，手机选择章节后收起。旧链接和手写锚点都要避开吸顶导航。
- 主题默认深色，可切换到浅色并记住选择，首屏加载前应用本地偏好。键盘焦点始终可见，交互不依赖悬停。
- 动效限于短暂入场、回放和选中反馈。尊重系统减少动态效果的设置。关闭脚本时仍可浏览正文、流程图及全部步骤，不显示无法工作的控件。

## 内容与验收

项目数字附样本量、口径和证据入口。区分真实测试、历史截图、预设模型回复和模拟业务数据。不得展示个人密钥、客户原文和内部路径。

变更样式后运行 `npm run check` 和 `npm run build`。检查 320px、390px、平板和桌面宽度，覆盖深浅色、折叠目录、键盘、减少动态效果、打印和禁用脚本的阅读路径。首页有明显变动时，同步检查 README 截图和 1200 × 630 分享图。记录尚未实测的设备和状态。
