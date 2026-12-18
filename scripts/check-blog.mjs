import { readFileSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { parseDocument } from 'yaml';

/** 文章主题只能从 src/topics.json 里选，避免分类重新变散。 */
const topicIds = JSON.parse(readFileSync(new URL('../src/topics.json', import.meta.url), 'utf8')).map((topic) => topic.id);

export function checkBlogMarkdown(source) {
  const errors = [];
  const content = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const frontmatter = content.match(/^---[ \t]*\n[\s\S]*?\n---[ \t]*(?:\n|$)/);
  if (!frontmatter) return [{ line: 1, message: 'missing YAML frontmatter' }];
  const meta = parseDocument(frontmatter[0].replace(/^---[ \t]*\n/, '').replace(/\n---[ \t]*\n?$/, ''));
  if (meta.errors.length) {
    return meta.errors.map((error) => ({ line: (error.linePos?.[0]?.line ?? 1) + 1, message: error.message }));
  }
  const lines = frontmatter[0].split('\n');
  const lineOf = (key) => { const i = lines.findIndex((value) => value.startsWith(key + ':')); return i < 0 ? 1 : i + 1; };
  const topic = meta.get('topic');
  if (!topicIds.includes(topic)) {
    errors.push({ line: lineOf('topic'), message: `topic 只能选一个：${topicIds.join(' / ')}（见 src/topics.json）` });
  }
  if (meta.has('tags')) {
    errors.push({ line: lineOf('tags'), message: '文章不再使用 tags，请改用 topic' });
  }
  const published = meta.get('draft') === false;
  if (published) {
    const summary = String(meta.get('description') ?? '').trim();
    if (!summary || /(?:(?<!参|给|授|赠)与|以及|并且|或者|、|，|：)[。！？]?$/.test(summary)) {
      const line = frontmatter[0].split('\n').findIndex((value) => value.startsWith('description:'));
      errors.push({ line: line < 0 ? 1 : line + 1, message: '发布前请补全文章摘要' });
    }
  }
  const start = frontmatter[0].split('\n').length;
  let fence;
  let heading = 1;
  let comment = false;
  for (const [offset, line] of content.slice(frontmatter[0].length).split('\n').entries()) {
    const at = start + offset;
    const block = line.match(/^ {0,3}([`]{3,}|~{3,})(.*)$/);
    if (fence && block?.[1][0] === fence[0] && block[1].length >= fence.length && !block[2].trim()) {
      fence = undefined;
      continue;
    }
    if (fence) continue;
    if (published && (comment || /\{\/\*|<!--/.test(line)) &&
        /再考虑发布|审核时请核对|人工审核[：:]|发布前重新确定日期|待人工审核|人工核对原始材料/.test(line)) {
      errors.push({ line: at, message: '文章仍含待审核备注，请核对来源和结论，未完成时保留草稿状态' });
    }
    if (comment) {
      if (line.includes('*/}') || line.includes('-->')) comment = false;
      continue;
    }
    if (/^\s*(?:\{\/\*|<!--)/.test(line)) {
      comment = !(line.includes('*/}') || line.includes('-->'));
      continue;
    }
    if (block) {
      fence = block[1];
      if (!block[2].trim()) errors.push({ line: at, message: 'fenced code block needs a language (use text for plain output)' });
      continue;
    }
    const h = line.match(/^ {0,3}(#{1,6})(?:\s|$)/);
    if (!h) continue;
    const level = h[1].length;
    if (level < 2 || level > 4 || level > heading + 1) {
      errors.push({ line: at, message: 'use H2–H4 headings in sequence without skipping levels' });
    }
    heading = level;
  }
  return errors;
}

async function main() {
  const dir = new URL('../src/content/blog/', import.meta.url);
  const paths = (await readdir(dir, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile() && /\.mdx?$/.test(entry.name))
    .map((entry) => pathToFileURL(entry.parentPath + '/' + entry.name));
  let count = 0;
  for (const url of paths) {
    for (const { line, message } of checkBlogMarkdown(await readFile(url, 'utf8'))) {
      console.error(decodeURIComponent(url.pathname.slice(dir.pathname.length)) + ':' + line + ': ' + message);
      count++;
    }
  }
  if (count) process.exitCode = 1;
  else console.log('Blog Markdown: ' + paths.length + ' articles passed.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
