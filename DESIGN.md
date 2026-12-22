---
version: "4.0"
name: "郭昊 · AI 应用开发与 Agent 工程"
description: "中文个人作品集和技术博客。全站围绕一件事：说法和事实对不对得上。仿宋写人说的话，黑体和 Barlow 写记录下来的事实。绿色表示核对过或可以点，朱色只标对不上的地方。默认跟随系统深浅色。"
colors:
  page: "#e6ede7"
  page-dark: "#121e18"
  surface: "#f1f5f1"
  surface-dark: "#192820"
  surface-soft: "#d9e3db"
  surface-soft-dark: "#1f3128"
  ink: "#12281f"
  ink-dark: "#e6eee7"
  body: "#2f463b"
  body-dark: "#b9c8be"
  muted: "#53685d"
  muted-dark: "#8ea196"
  line: "#c2cfc5"
  line-dark: "#2a3c32"
  line-strong: "#8ba193"
  line-strong-dark: "#4e6658"
  accent: "#0f6547"
  accent-dark: "#8fd4ad"
  gap: "#ad3813"
  gap-dark: "#ff9268"
  panel: "#16281f"
  panel-dark: "#1b3127"
typography:
  voice: "Barlow Site, Zhuque Fangsong Site, STFangsong, FangSong, Songti SC, serif"
  sans: "Barlow Site, PingFang SC, HarmonyOS Sans SC, MiSans, Microsoft YaHei, system-ui, sans-serif"
  mono: "Geist Mono Variable, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
  hero-name: "clamp(104px, 12.4vw, 184px) / 1, weight 400"
  page-heading: "clamp(52px, 8vw, 112px) / 1.1, weight 400"
  article-heading: "clamp(33px, 4.6vw, 60px) / 1.32, weight 400"
  section-heading: "clamp(36px, 4.2vw, 56px) / 1.2, weight 400"
  prose: "17px / 1.95"
rounded:
  plate: 6px
  control: 99px
spacing:
  content-width: 1200px
  prose-width: 720px
  figure-width: 880px
  ruler-width: 232px
  section: "clamp(80px, 9vw, 136px)"
---

# 作品集视觉规范

首页要让第一次来的读者看出郭昊做什么、做过什么、怎样验证。招聘方可以直接查看简历，工程师可以从一个结果进入实验记录和源码。技术文章以连续阅读为主。

## 说法和事实

这里的项目和文章反复在问同一个问题：系统说“完成了”，事实是不是这样。视觉也分成说法和事实两种声音。

- **字体**：仿宋写人说的话，例如姓名、标题、项目经历和引文。黑体和 Barlow 写记录下来的事实，例如正文、数字、状态和日期。等宽字体只给代码。
- **颜色**：绿色（`--accent`）表示核对过、可以点、正读到这里。朱色（`--gap`）只标说法和事实对不上，或要人核对的地方，例如首屏的“状态是已完成，文件却不存在”、草稿标记和“注意”提示框。朱色不做装饰，也不做普通强调。
- **线条**：实线是记录下来的事实，虚线是系统返回的说法。图里的线、点和刻度都对应真实数据或步骤，没有含义的图形不放。

## 色彩与文字

以 `src/styles/global.css` 顶部的自定义属性为准，用 `light-dark()` 同时定义浅色（青瓷）和深色（墨绿）。正文用 `--body`，标题用 `--ink`，日期与补充说明用 `--muted`。主按钮用 `--ink` 实底，悬停转为绿色。深绿底板 `--panel` 只给首屏核对图、案例回放和页脚，两种主题下都是深底浅字，配 `--panel-*` 颜色。

- 标题字体是朱雀仿宋，完整字库放在 `src/assets/fonts/`。`scripts/display-font.mjs` 在构建时只保留站内标题用到的字，开发时用完整字库，写新标题不用处理字体。裁剪失败会退回完整字库并给出警告。
- 仿宋只有一个字重，不加粗。需要粗体的小标题（三级标题、表头、按钮）用黑体。
- 标题用 `Phrases` 输出，先在句读处换行，再按词断行，不会把“为什么”拆到两行。规则在 `src/lib/phrases.ts`。MDX 里的二级标题自动套用。
- 正文 16–17px，行高 1.85–1.95。正文链接保留下划线。代码高亮的颜色也在 `global.css`，对应 Shiki 的 `css-variables` 主题。
- 总宽 1200px，正文最多 720px，流程图和要点卡片可以放宽到 880px。底板圆角 6px，按钮和筛选用胶囊形。不用投影和渐变色。区块之间靠留白分开，细线留给列表和表格。

## 页面与组件

| 位置 | 布局和交互 |
| --- | --- |
| 导航 | 吸顶。左侧标记和姓名，右侧项目、文章、简历三个入口，再接主题和 GitHub。标记是昊的 H，左短右长，悬停转 90° 成“工”。当前栏目有下划线。 |
| 首页首屏 | 左侧姓名、方向和两个按钮，右侧简介和三条经历。下方 `home/CheckBoard` 是写入权限测试回放：同一个写文件请求，切换两种权限，看返回的状态和磁盘上的文件对不对得上。1440×900 下首屏能看到完整的核对图。 |
| 代表项目 | `home/CaseStory` 依次是标题、一段具体经历（`homeNote`）、数据图和入口。主打项目占整行。三张数据图 `FigRequests`、`FigRecall`、`FigDots` 的数字集中在 `src/lib/figures.ts`，来源写在注释里。没有数据图的项目用 frontmatter 里的画面。 |
| 工程笔记 | `NotesSection` 先放一篇精选，下面的列表可按主题筛选，跳过自动发布的资料摘读。 |
| 项目列表 | `ProjectCard` 左文右图，`ProjectVisual` 放完整截图、演示或步骤图，不裁边。 |
| 项目详情 | `ProjectShowcase` 的标题区右侧是一张信息表，收着项目性质、类型、核心方向和技术栈。正文右侧是章节目录。`CaseReplay` 分步回放，`Comparison` 用同一刻度对照数值，最后一行是要看的那组，百分比从 0 到 100。 |
| 文章列表与主题页 | 顶部按主题切换，主题来自 `src/topics.json`，附篇数，没有已发布文章的主题不显示。文章按年份分组，每行是日期、标题和摘要、主题、阅读时长。 |
| 文章 | 右侧 `ReadingRuler` 是刻度目录：每节的长度按阅读时长画，一小格 15 秒，绿色标出读到的位置。`CodeBlock` 标注语言，保留缩进并提供复制。宽表和长代码在区块内滚动。 |
| 流程图 | `Mermaid` 在构建时生成 SVG，图注说明用途。弹窗先显示全图，点图定位放大，支持适宽、滚动、缩放和 Esc 关闭。 |
| 简历 | 经历、技能和竞赛按章节分栏，提供下载。打印时强制浅色，刚好一页 A4，保留正式站点链接，中文可搜索，不含未公开的私人信息。 |
| 404 与页脚 | 404 沿用核对图的画法。页脚只保留求职方向、联系方式和常用链接。 |

`src/lib/mdx.ts` 把 MDX 里的代码块、二级标题和表格换成站内组件，文章和项目案例共用。

## 屏幕和动效

- 导航高 68px，宽度不超过 760px 时为 60px。首页和项目列表在 900px 以下改为单列，首屏核对图在 760px 以下转成纵向。
- 目录在 1100px 以上固定在正文右侧，以下收成一个可展开的条目，选择章节后自动收起。旧链接和手写锚点都要避开吸顶导航。
- 主题默认跟随系统，手动切换后记住选择，首屏加载前应用。键盘焦点始终可见，交互不依赖悬停。
- 动效只用来说明过程：核对图先给出说法，再一段一段画出事实。其余限于短暂的悬停和选中反馈。尊重系统减少动态效果的设置。关闭脚本时仍可浏览正文、流程图及全部步骤，不显示无法工作的控件。

## 内容与验收

项目数字附样本量、口径和证据入口。区分真实测试、历史截图、预设模型回复和模拟业务数据。不得展示个人密钥、客户原文和内部路径。

变更样式后运行 `npm run check` 和 `npm run build`。检查 320px、390px、平板和桌面宽度，覆盖深浅色、折叠目录、键盘、减少动态效果、打印和禁用脚本的阅读路径。首页有明显变动时，同步检查 README 截图和 1200 × 630 分享图。记录尚未实测的设备和状态。
