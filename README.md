# 郭昊 · AI 应用开发与 Agent 工程

河南大学计算机技术硕士在读，2027 届。实习期间，我参与开发的投标检索和企业文献入库系统已投入使用。个人项目里，我用 Java 写了一个终端编码助手 Hao CLI。

[作品集](https://supergh2233.github.io/) · [公开简历 PDF](public/guo-hao-resume.pdf) · [全部项目](https://supergh2233.github.io/projects/) · [技术博客](https://supergh2233.github.io/blog/) · [GitHub 主页](https://github.com/SuperGh2233)

## 先看三个项目

| 项目 | 我解决的问题 | 验证入口 |
| --- | --- | --- |
| [投标材料智能检索与辅助生成系统](https://supergh2233.github.io/projects/enterprise-rag/) · 实习 | 负责需求调研、方案设计与核心开发。312 条标注用例中，混合召回的 Recall@10 为 83.6%，精排后 Top-1 命中率从 54.8% 提升到 76.9%。 | [模拟检索](https://supergh2233.github.io/projects/enterprise-rag/#demo) · [离线评估](https://supergh2233.github.io/projects/enterprise-rag/#retrieval-evaluation) |
| [企业文献智能入库系统](https://supergh2233.github.io/projects/paper-ingest/) · 实习 | 将 Dify 基础入库和人工标注流程重构为 LangChain + FastAPI 服务。用 5,000 篇人工核验论文做对照，人工复核率降至约 10%。 | [模型切换](https://supergh2233.github.io/blog/llm-structured-output-model-switch/) · [历史链接迁移](https://supergh2233.github.io/projects/paper-ingest/#link-migration) |
| [Hao CLI](https://supergh2233.github.io/projects/hao-cli/) · 独立开发 | 在终端里查代码、改文件、跑命令的编码助手，用 Java 从头写。五种入口共用一个执行循环，工具调用走同一条检查流程。12 道构造修复题里，调整历史清理时机后通过数从 8 升到 11，与简单截断持平。 | [压缩实验](https://supergh2233.github.io/projects/hao-cli/#context-evidence) · [测试回放](https://supergh2233.github.io/projects/hao-cli/#demo) · [源码](https://github.com/SuperGh2233/Haocli) |

## 工程笔记

- [同样通过 4 道题，为什么输入 Token 差了 12%？](https://supergh2233.github.io/blog/haocli-context-ablation/) 拆开 5 道任务的请求记录，解释小样本实验的局限。
- [Agent 写入超时后，怎样判断该不该重试？](https://supergh2233.github.io/blog/agent-write-timeout/) 通过故障注入验证数据库写入行为。
- [吞吐涨了，为什么这次调度策略仍然要被拒绝？](https://supergh2233.github.io/blog/schedx-canary-verdict/) 一起检查成功响应、延迟和后台进度。

[![作品集首页预览](docs/portfolio-preview.jpg)](https://supergh2233.github.io/)

## 站点开发

本站使用 Astro、TypeScript 和 MDX，默认跟随系统深浅色，也可以手动切换，部署在 GitHub Pages。使用 Node.js 22.12 或更高版本。

```bash
npm ci
npm run dev
```

默认开发地址为 [localhost:4321](http://localhost:4321)。

<details>
<summary>构建、维护与部署</summary>

## 检查与生产构建

执行 `npm run check`，依次运行：

1. `scripts/check-blog.test.mjs`：文章检查脚本自身的测试；
2. `scripts/check-blog.mjs`：检查 `src/content/blog/` 下文章的 frontmatter、Markdown 结构，以及公开文章的摘要残句和待审核备注；
3. `astro check`：类型检查。

然后执行 `npm run build` 生成静态站点，`npm run preview` 本地预览。构建产物位于 `dist/`。CI 会在构建前运行同样的 `npm run check`。

## 内容维护

- 首页按项目的 `order` 排序，`spotlight` 指定首屏项目，`featured` 展示其他代表作。首屏选中 Hao CLI 时，`home/CheckBoard.astro` 回放两种写入权限下的 SDK 测试。模型回复按测试预设，页面不执行命令。代表项目下方的数据图由 `home/CaseStory.astro` 选用，数字和来源写在 `src/lib/figures.ts`，与案例页一起核对。精选文章在 `src/pages/index.astro` 按文件名指定，只展示已发布内容。
- 首页的 `homeNote` 讲项目中的具体经历，留空时显示 `description`。简历仍使用 `description`。用 `metric` 配置小记下方的评估链接。填写 `label`、`value`、`context` 和 `anchor`，例如 `#retrieval-evaluation`。正文保留同名锚点，写清样本、计算方法和局限。多组同口径数据可用 `Comparison.astro` 对照。
- `src/pages/about.astro` 同时提供网页版简历和 A4 打印样式。简历的项目名称、介绍和结果直接读取对应项目的 `title`、`description` 和 `proof`。更新简历后，导出无页眉页脚的单页 PDF，检查项目链接指向正式站点，替换 `public/guo-hao-resume.pdf`。请勿加入私人联系方式或内部材料。
- 项目回放组件为 `src/components/CaseReplay.astro`。对应的按钮文案和跳转地址由 `src/lib/projects.ts` 中的 `projectDemo` 管理。使用真实测试结果、实拍界面或明确标注的模拟数据。相关实验只对注明的版本和环境负责。
- 更新首页后，检查 `docs/portfolio-preview.jpg` 和 `public/og-default.png`。前者用于仓库预览，后者是 1200 × 630 的默认分享图。单独设置项目截图时，分享卡片会读取截图的替代文字。

维护者可访问 [内容管理后台](https://supergh2233.github.io/admin/) 编辑个人简介、项目列表和技术文章。保存会向 `main` 提交内容，由 GitHub Actions 构建并发布。另有自动化流程会直接向 `main` 提交技术文章，提交后同样触发构建与发布。

- 个人简介和首页介绍保存在 `src/profile.json`。
- 项目案例位于 `src/content/projects/`，每个项目一个 MDX 文件，文件名即 URL（`/projects/<文件名>/`）。frontmatter 承载卡片、案例速览和页头信息，字段定义见 `src/content.config.ts`；`order` 控制排序，`featured` / `spotlight` 控制首页展示。正文中可用 `<Mermaid>`、`<FeatureGrid>`、`<TagList>` 组件。
- 项目封面截图放在 `src/assets/projects/`，在 frontmatter 的 `visual.src` 中用相对路径引用（如 `../../assets/projects/demo.jpg`），构建时自动生成 WebP 与多种尺寸。交互演示 HTML 和正文中直接链接的图片仍放在 `public/project-media/`。
- 通过后台上传的图片保存在 `public/uploads/`，页面中以 `/uploads/...` 引用。
- 技术文章位于 `src/content/blog/`，可复制 `templates/blog-post.mdx` 开始写。新建文章默认是草稿：草稿在 `npm run dev` 中可见（带“草稿”标记），生产构建和 RSS 中不出现。草稿源文件随仓库公开。`relatedProject` 填项目文件名，写错时构建会报错。
- 文章结构、示例命令和发布前检查见[技术博客写作规范](docs/blog-writing-guide.md)。
- 正文支持 Markdown，包含 Astro 组件的 MDX 文章请用源码模式编辑。

后台用 Sveltia CMS，入口和字段配置位于 `public/admin/`（`index.html`、`config.json`）。目前只启用 Token 登录：使用仅授权本博客仓库、具有 **Contents: Read and write** 权限的 GitHub fine-grained PAT，令牌只在管理页的登录框输入。如需改为 GitHub 一键登录，需要先部署 Sveltia CMS Authenticator，再在 `config.json` 的 `backend` 中填写其 Worker 地址并启用 OAuth。

## 协作与设计规范

- [AGENTS.md](AGENTS.md)：写稿、改页面时的协作规则（`CLAUDE.md`、`HAO.md` 引用同一份规则）。
- [DESIGN.md](DESIGN.md)：视觉规范，改页面时参考。
- [技术博客写作规范](docs/blog-writing-guide.md)：文章体例与发布前检查。

## GitHub Pages 部署

仓库地址：https://github.com/SuperGh2233/SuperGh2233.github.io

GitHub Actions 部署工作流位于 `.github/workflows/deploy.yml`，使用 `.nvmrc` 中的 Node.js 版本、`npm ci`、`npm run check` 和 `npm run build` 构建静态站点，再通过 GitHub Pages Artifact 部署 `dist/`。

首次部署前，在 GitHub 仓库 Settings → Pages → Build and deployment 中，将 Source 设置为 GitHub Actions。配置完成后，推送到 `main` 分支会自动触发构建与部署；也可以在 Actions 页面手动运行 `Deploy to GitHub Pages`。

## 技术说明

- Astro：静态站点生成与页面路由
- TypeScript：类型支持
- 原生 CSS：颜色变量集中在 `src/styles/global.css` 顶部，用 `light-dark()` 同时定义浅色和深色，代码高亮也用这组变量
- 标题字体用[朱雀仿宋](https://github.com/TrionesType/zhuque)（SIL OFL 1.1，许可证在 `src/assets/fonts/`）。`scripts/display-font.mjs` 在构建时只保留站内标题用到的字，新标题直接写即可。拉丁字母和数字用 Barlow，代码用 Geist Mono
- MDX：可组合组件的技术文章
- `beautiful-mermaid` 在构建时将 Mermaid 流程图渲染为 SVG。新增图表后检查节点、连线、深浅色和放大视图。
- @astrojs/sitemap：自动生成站点地图
- @astrojs/rss：文章 RSS 订阅（`/rss.xml`）

项目内容只展示已知的个人经历与项目事实；企业实践使用脱敏流程与汇总指标，不包含内部代码、客户信息或原始业务数据。

</details>
