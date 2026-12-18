import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts, postHref, postTopic } from '../lib/blog';
import profile from '../profile.json';

export async function GET(context: APIContext) {
  const posts = (await getPublishedPosts()).filter((post) => !post.data.draft);
  return rss({
    title: profile.name + '的博客',
    description: profile.summary,
    site: context.site!,
    trailingSlash: true,
    customData: '<language>zh-CN</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postHref(post),
      categories: [postTopic(post).label],
    })),
  });
}
