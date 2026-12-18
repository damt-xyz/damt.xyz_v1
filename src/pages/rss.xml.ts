import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

// /rss.xml — blog feed (spec §5: SEO, RSS & performance).
export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: 'damt.xyz blog',
    description:
      'Notes on building practical software, release updates, and ideas behind the damt.xyz apps.',
    site: context.site ?? 'https://damt.xyz',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: [post.data.category],
    })),
    customData: '<language>en-us</language>',
  });
}
