import assert from 'node:assert/strict';
import test from 'node:test';
import { checkBlogMarkdown } from './check-blog.mjs';

const doc = (body) => '---\ntitle: Sample\n---\n' + body;

test('accepts H2–H4, ignores code samples, comments and nested list content', () => {
  assert.deepEqual(checkBlogMarkdown(doc('Intro\n\n## One\n### Two\n#### Three\n```markdown\n# Not a heading\n```\n{/*\n# Not a title\n*/}\n## New section\n~~~text\nline\n~~~~\n')), []);
});
test('reports a top-level or skipped heading and an untyped fence with locations', () => {
  assert.deepEqual(checkBlogMarkdown(doc('# Bad\n## One\n#### Skip\n```\ntext\n```')), [
    { line: 4, message: 'use H2–H4 headings in sequence without skipping levels' },
    { line: 6, message: 'use H2–H4 headings in sequence without skipping levels' },
    { line: 7, message: 'fenced code block needs a language (use text for plain output)' },
  ]);
});
test('recognizes YAML frontmatter on CRLF input and flags a missing header', () => {
  assert.deepEqual(checkBlogMarkdown(doc('## Heading').replaceAll('\n', '\r\n')), []);
  assert.equal(checkBlogMarkdown('## Heading')[0].message, 'missing YAML frontmatter');
});
