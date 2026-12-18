import assert from 'node:assert/strict';
import test from 'node:test';
import { checkBlogMarkdown } from './check-blog.mjs';

const doc = (body) => '---\ntitle: Sample\ntopic: agent-runtime\n---\n' + body;

test('accepts H2–H4, ignores code samples, comments and nested list content', () => {
  assert.deepEqual(checkBlogMarkdown(doc('Intro\n\n## One\n### Two\n#### Three\n```markdown\n# Not a heading\n```\n{/*\n# Not a title\n*/}\n## New section\n~~~text\nline\n~~~~\n')), []);
});
test('reports a top-level or skipped heading and an untyped fence with locations', () => {
  assert.deepEqual(checkBlogMarkdown(doc('# Bad\n## One\n#### Skip\n```\ntext\n```')), [
    { line: 5, message: 'use H2–H4 headings in sequence without skipping levels' },
    { line: 7, message: 'use H2–H4 headings in sequence without skipping levels' },
    { line: 8, message: 'fenced code block needs a language (use text for plain output)' },
  ]);
});
test('recognizes YAML frontmatter on CRLF input and flags a missing header', () => {
  assert.deepEqual(checkBlogMarkdown(doc('## Heading').replaceAll('\n', '\r\n')), []);
  assert.equal(checkBlogMarkdown('## Heading')[0].message, 'missing YAML frontmatter');
});

const article = (summary, body, draft = false) =>
  `---\ntitle: Sample\ntopic: agent-runtime\ndescription: ${summary}\ndraft: ${draft}\n---\n${body}`;

test('published summaries cannot end in an unfinished conjunction', () => {
  assert.deepEqual(checkBlogMarkdown(article('"从来源、证据边界与。"', '正文')).map(e => e.line), [4]);
  assert.deepEqual(checkBlogMarkdown(article('>-\n  协调缓存驻留与。', '正文')).map(e => e.line), [4]);
  assert.deepEqual(checkBlogMarkdown(article('这个步骤需要人工参与。', '正文')), []);
});
test('review reminders are allowed in drafts or code examples only', () => {
  const reminder = '{/* 人工核对原始材料，补充个人实验记录后再考虑发布。 */}';
  assert.deepEqual(checkBlogMarkdown(article('未写完与。', reminder, true)), []);
  assert.deepEqual(checkBlogMarkdown(article('完整。', reminder)).map(e => e.line), [7]);
  assert.deepEqual(checkBlogMarkdown(article('完整。', '<!--\n待人工审核\n-->')).map(e => e.line), [8]);
  assert.deepEqual(checkBlogMarkdown(article('完整。', '~~~mdx\n' + reminder + '\n~~~')), []);
});
test('every post needs exactly one known topic and no free-form tags', () => {
  const post = (meta) => `---\ntitle: Sample\n${meta}\n---\n正文`;
  assert.deepEqual(checkBlogMarkdown(post('topic: llm-engineering')), []);
  assert.deepEqual(checkBlogMarkdown(post('draft: true')).map(e => e.line), [1]);
  assert.match(checkBlogMarkdown(post('topic: AI'))[0].message, /agent-runtime/);
  assert.deepEqual(checkBlogMarkdown(post('topic: agent-runtime\ntags: ["AI"]')).map(e => [e.line, e.message]),
    [[4, '文章不再使用 tags，请改用 topic']]);
});
