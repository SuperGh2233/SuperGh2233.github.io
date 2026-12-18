import { copyFile, mkdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const legacyScreenshots = [
  'haocli-terminal.jpg',
  'offerpilot-live-login.jpg',
  'paper-ingest-workbench.jpg',
  'ragent-chat.jpg',
  'schedx-cover.jpg',
  'studybloom-live-login.jpg',
];

export default defineConfig({
  site: 'https://supergh2233.github.io',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap(),
    {
      name: 'legacy-screenshot-links',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const media = new URL('project-media/', dir);
          await mkdir(media, { recursive: true });
          await Promise.all(legacyScreenshots.map((filename) => copyFile(
            new URL('./src/assets/projects/' + filename, import.meta.url),
            new URL(filename, media),
          )));
        },
      },
    },
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      // 输出 color: light-dark(...)，跟随页面 color-scheme 切换
      defaultColor: 'light-dark()',
    },
  },
});
