import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

/** 生产构建只包含已发布文章；本地开发时草稿也可见，便于预览。 */
export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !import.meta.env.PROD || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function postHref(post: Post) {
  return `/blog/${post.id}/`;
}

export function formatPostDate(date: Date) {
  return dateFormatter.format(date);
}

export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

/** 粗略估算阅读时长：中文约 400 字/分钟，英文约 200 词/分钟，代码块按词计。 */
export function readingMinutes(body = '') {
  const text = body
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~\-[\]()!|]/g, ' ');
  const cjk = text.match(/[㐀-鿿豈-﫿]/g)?.length ?? 0;
  const words = text.replace(/[㐀-鿿豈-﫿]/g, ' ').match(/[A-Za-z0-9]+/g)?.length ?? 0;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}

/** "Agent Harness" -> "agent-harness"；中文标签保持原样。 */
export function tagSlug(tag: string) {
  return tag.trim().toLowerCase().replace(/[\s/]+/g, '-');
}

export function tagHref(tag: string) {
  return `/blog/tags/${tagSlug(tag)}/`;
}

/** 按使用次数从多到少返回全部标签。 */
export function collectTags(posts: Post[]) {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'));
}
