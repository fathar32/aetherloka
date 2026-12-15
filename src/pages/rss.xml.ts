import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '@/data/site';

export async function GET(context: APIContext) {
  const projects = await getCollection('projects');
  const sorted = [...projects].sort(
    (a, b) => b.data.updatedDate.getTime() - a.data.updatedDate.getTime()
  );

  return rss({
    title: `${SITE.name} — Rilisan & Update Terbaru`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: sorted.map((entry) => ({
      title: `${entry.data.title} (v${entry.data.version})`,
      pubDate: entry.data.updatedDate,
      description: `[${entry.data.type === 'patch' ? 'Patch Game' : 'Aplikasi'}] ${entry.data.tagline}`,
      link: `/projects/${entry.id}/`,
    })),
    customData: `<language>id-ID</language>`,
  });
}
