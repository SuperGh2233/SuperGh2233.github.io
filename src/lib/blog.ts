import { getCollection, type CollectionEntry } from 'astro:content';
import topicList from '../topics.json';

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

/** 粗略估算阅读时长，单位分钟，未取整：中文约 400 字/分钟，英文约 200 词/分钟，代码块按词计。 */
function readingTime(body: string) {
  const text = body
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~\-[\]()!|]/g, ' ');
  const cjk = text.match(/[㐀-鿿豈-﫿]/g)?.length ?? 0;
  const words = text.replace(/[㐀-鿿豈-﫿]/g, ' ').match(/[A-Za-z0-9]+/g)?.length ?? 0;
  return cjk / 400 + words / 200;
}

export function readingMinutes(body = '') {
  return Math.max(1, Math.round(readingTime(body)));
}

/** 按二级标题切开正文，第一项是标题之前的部分。每一节的阅读时长决定刻度目录里的长度。 */
export function sectionTimes(body = '') {
  const sections = [''];
  let fenced = false;
  for (const line of body.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    if (!fenced && /^##\s/.test(line)) sections.push('');
    sections.push(sections.pop() + line + '\n');
  }
  return sections.map(readingTime);
}

export type Topic = (typeof topicList)[number];

/** 全站唯一的文章分类，顺序即展示顺序。 */
export const topics: readonly Topic[] = topicList;

export function postTopic(post: Post): Topic {
  return topics.find((topic) => topic.id === post.data.topic)!;
}

export function topicHref(topic: Topic) {
  return `/blog/topics/${topic.id}/`;
}

/** 按固定顺序列出有文章的主题和篇数。 */
export function collectTopics(posts: Post[]) {
  return topics
    .map((topic) => [topic, posts.filter((post) => post.data.topic === topic.id).length] as const)
    .filter(([, count]) => count > 0);
}
