# 郭昊 · Personal Portfolio

基于 Astro、TypeScript、Tailwind CSS 与 MDX 的个人技术主页，部署目标为 GitHub Pages。

## 本地开发

执行 npm install 安装依赖，然后执行 npm run dev 启动开发服务器。

默认访问地址为 http://localhost:4321。

## 生产构建

执行 npm run build 生成静态站点，再执行 npm run preview 本地预览。

构建产物位于 dist/。

## 内容维护

- 首页：src/pages/index.astro
- 项目：src/pages/projects/index.astro
- 关于：src/pages/about.astro
- 博客文章：src/content/blog/*.mdx
- 文章模板默认设置为 draft: true，改为 false 后才会公开。
- 代码块使用 Astro 默认语法高亮；文章可导入 src/components/Mermaid.astro 插入 Mermaid 图表。

## GitHub Pages 部署

仓库地址：https://github.com/SuperGh2233/SuperGh2233.github.io

站点地址：https://supergh2233.github.io

GitHub Actions 部署工作流位于 `.github/workflows/deploy.yml`，使用 Node.js 22、`npm ci` 和 `npm run build` 构建静态站点，再通过 GitHub Pages Artifact 部署 `dist/`。

首次部署前，在 GitHub 仓库 Settings → Pages → Build and deployment 中，将 Source 设置为 GitHub Actions。配置完成后，推送到 `main` 分支会自动触发构建与部署；也可以在 Actions 页面手动运行 `Deploy to GitHub Pages`。

## 技术说明

- Astro：静态站点生成与页面路由
- TypeScript：类型支持
- Tailwind CSS v4：样式工具
- MDX：可组合组件的技术文章
- Mermaid：流程图与架构图
- @astrojs/sitemap：自动生成站点地图

项目内容只展示已知的个人经历与项目事实；企业实践经过概括，不包含内部代码、客户信息或业务数据。
