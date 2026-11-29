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

/** 移除书写差异，并将 URL 保留字符转成可区分的文件名片段。 */
export function tagSlug(tag: string) {
  const slug = tag.trim().normalize().toLowerCase().replace(/[\s/]+/g, '-');
  if (slug === '.' || slug === '..') return slug.replaceAll('.', '~2e~');
  return slug.replace(/[^\p{L}\p{M}\p{N}_.-]/gu, (character) =>
    '~' + character.codePointAt(0)!.toString(16) + '~',
  );
}

export function tagHref(tag: string) {
  return '/blog/tags/' + encodeURIComponent(tagSlug(tag)) + '/';
}

export function postTags(post: Post) {
  const tags = new Map<string, string>();
  for (const rawTag of post.data.tags) {
    const label = rawTag.trim();
    const slug = tagSlug(label);
    if (slug && !tags.has(slug)) tags.set(slug, label);
  }
  return tags;
}

/** 同一标签的不同写法共用一个页面，每篇文章只计一次。 */
export function collectTags(posts: Post[]) {
  const tags = new Map<string, [string, number]>();
  for (const post of posts) {
    for (const [slug, label] of postTags(post)) {
      const entry = tags.get(slug);
      if (entry) entry[1]++;
      else tags.set(slug, [label, 1]);
    }
  }
  return [...tags.values()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'));
}
