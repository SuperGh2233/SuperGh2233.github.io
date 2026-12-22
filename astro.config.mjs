import { copyFile, mkdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import displayFont from './scripts/display-font.mjs';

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
    displayFont(),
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
    // 代码颜色用 --astro-code-* 变量，和页面其余颜色一起定义在 src/styles/global.css
    shikiConfig: { theme: 'css-variables' },
  },
});
