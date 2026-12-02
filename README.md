# 郭昊 · 技术博客与项目

基于 Astro、TypeScript 与 MDX 的个人技术博客和项目作品集，支持浅色 / 深色主题，部署目标为 GitHub Pages。

## 本地开发

使用 `.nvmrc` 指定的 Node.js 版本。执行 `npm install` 安装依赖，然后执行 `npm run dev` 启动开发服务器。

默认访问地址为 http://localhost:4321。

## 生产构建

执行 `npm run check` 做类型检查，`npm run build` 生成静态站点，再执行 `npm run preview` 本地预览。CI 会在构建前运行类型检查。

构建产物位于 dist/。

## 内容维护

访问 [内容管理后台](https://supergh2233.github.io/admin/) 编辑个人简介、项目列表和技术文章。保存会向 `main` 提交内容，由 GitHub Actions 构建并发布。

- 个人简介和首页介绍保存在 `src/profile.json`。
- 项目案例位于 `src/content/projects/`，每个项目一个 MDX 文件，文件名即 URL（`/projects/<文件名>/`）。frontmatter 承载卡片、案例速览和页头信息，字段定义见 `src/content.config.ts`；`order` 控制排序，`featured` / `spotlight` 控制首页展示。正文中可用 `<Mermaid>`、`<FeatureGrid>`、`<TagList>` 组件。
- 项目封面截图放在 `src/assets/projects/`，在 frontmatter 的 `visual.src` 中用相对路径引用（如 `../../assets/projects/demo.jpg`），构建时自动生成 WebP 与多种尺寸。交互演示 HTML 和正文中直接链接的图片仍放在 `public/project-media/`。
- 技术文章位于 `src/content/blog/`，可复制 `templates/blog-post.mdx` 开始写。新建文章默认是草稿：草稿在 `npm run dev` 中可见（带“草稿”标记），生产构建和 RSS 中不出现。草稿源文件随仓库公开。`relatedProject` 填项目文件名，写错时构建会报错。
- 文章结构、示例命令和发布前检查见[技术博客写作规范](docs/blog-writing-guide.md)。
- 正文支持 Markdown，包含 Astro 组件的 MDX 文章请用源码模式编辑。

后台用 Sveltia CMS，入口和字段配置位于 `public/admin/`。Token 登录使用仅授权本博客仓库、具有 **Contents: Read and write** 权限的 GitHub fine-grained PAT。令牌只在管理页的登录框输入。接入 GitHub App 一键登录后，在配置中填写 Sveltia CMS Authenticator 的 Worker 地址并启用 OAuth。

## GitHub Pages 部署

仓库地址：https://github.com/SuperGh2233/SuperGh2233.github.io

站点地址：https://supergh2233.github.io

GitHub Actions 部署工作流位于 `.github/workflows/deploy.yml`，使用 `.nvmrc` 中的 Node.js 版本、`npm ci`、`npm run check` 和 `npm run build` 构建静态站点，再通过 GitHub Pages Artifact 部署 `dist/`。

首次部署前，在 GitHub 仓库 Settings → Pages → Build and deployment 中，将 Source 设置为 GitHub Actions。配置完成后，推送到 `main` 分支会自动触发构建与部署；也可以在 Actions 页面手动运行 `Deploy to GitHub Pages`。

## 技术说明

- Astro：静态站点生成与页面路由
- TypeScript：类型支持
- 原生 CSS：颜色变量集中在 `src/styles/global.css` 顶部，用 `light-dark()` 同时定义浅色和深色
- MDX：可组合组件的技术文章
- Mermaid：流程图与架构图
- @astrojs/sitemap：自动生成站点地图
- @astrojs/rss：文章 RSS 订阅（`/rss.xml`）

项目内容只展示已知的个人经历与项目事实；企业实践经过概括，不包含内部代码、客户信息或业务数据。
