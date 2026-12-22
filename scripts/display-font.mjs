/**
 * 标题字体流水线。
 *
 * 仓库里存一份 GB2312 范围的朱雀仿宋（约 2.4 MB）。开发时直接用它，写新标题不会缺字；
 * 生产构建时收集站内会用仿宋显示的文字，只保留这些字。
 * 首页和各页标题用到的字放在 core，只在正文小标题和引用里出现的字放在 body，
 * 浏览器按 unicode-range 决定要不要下载第二个文件。
 *
 * 裁剪失败时退回完整字库并给出警告，不让自动发布的文章卡在字体上。
 */
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = new URL('../', import.meta.url);
const source = new URL('src/assets/fonts/zhuque-fangsong-gb2312.woff2', root);
const FAMILY = 'Zhuque Fangsong Site';

/** 拉丁字母、数字由 Barlow 负责，这里只管汉字和中文标点。 */
const cjk = (text) => new Set(text.match(/[‘’“”—…\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/g) ?? []);

const withoutComments = (code) => code
  .replace(/\{\/\*[\s\S]*?\*\/\}|<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s*\/\/.*$/gm, '');

async function filesIn(dir, pattern) {
  const entries = await readdir(new URL(dir, root), { recursive: true, withFileTypes: true });
  return entries.filter((entry) => entry.isFile() && pattern.test(entry.name)).map((entry) => entry.parentPath + '/' + entry.name);
}

/** 返回 { core, body } 两组字。草稿不会出现在生产构建里，跳过。 */
export async function collectGlyphs() {
  let core = '';
  let body = '';
  for (const path of await filesIn('src/', /\.(astro|json)$/)) core += withoutComments(await readFile(path, 'utf8'));
  for (const path of await filesIn('src/content/', /\.mdx?$/)) {
    const text = await readFile(path, 'utf8');
    const [, yaml = '', content = ''] = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/) ?? [];
    const meta = parse(yaml) ?? {};
    if (path.includes('/blog/') && meta.draft !== false) continue;
    core += [meta.title, meta.heading, meta.homeNote].filter(Boolean).join('');
    body += (withoutComments(content).match(/^(?:##? |> ).*$/gm) ?? []).join('');
  }
  const first = cjk(core);
  return { core: [...first].sort().join(''), body: [...cjk(body)].filter((char) => !first.has(char)).sort().join('') };
}

const range = (chars) => [...chars].map((char) => 'U+' + char.codePointAt(0).toString(16)).join(',');
const face = (file, chars) => `@font-face{font-family:'${FAMILY}';src:url('./${file}') format('woff2');font-display:swap;font-weight:400;`
  + (chars ? `unicode-range:${range(chars)};` : '') + '}';

export default function displayFont() {
  return {
    name: 'display-font',
    hooks: {
      'astro:config:setup': async ({ command, config, updateConfig, logger }) => {
        // 开发和构建各用一个目录，开着开发服务器时也可以构建
        const out = new URL(`.astro/display-font/${command === 'build' ? 'build' : 'dev'}/`, config.root);
        await mkdir(out, { recursive: true });
        let css = '';
        if (command === 'build') {
          try {
            const { default: subset } = await import('subset-font');
            const [font, glyphs] = [await readFile(source), await collectGlyphs()];
            for (const [name, chars] of Object.entries(glyphs)) {
              const data = await subset(font, chars || ' ', { targetFormat: 'woff2' });
              await writeFile(new URL(name + '.woff2', out), data);
              css += face(name + '.woff2', chars || ' ');
              logger.info(`${name}: ${chars.length} 字，${Math.round(data.length / 1024)} KB`);
            }
          } catch (error) {
            css = '';
            logger.warn('标题字体裁剪失败，改用完整字库：' + error);
          }
        }
        if (!css) {
          await copyFile(source, new URL('core.woff2', out));
          css = face('core.woff2');
        }
        await writeFile(new URL('index.css', out), css);
        updateConfig({ vite: { resolve: { alias: { '@display-font': fileURLToPath(out).replace(/\/$/, '') } } } });
      },
    },
  };
}
