import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '@/config/site';
import type { APIContext } from 'astro';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(context: APIContext) {
  const site = (context.site?.toString() || SITE_CONFIG.url).replace(/\/+$/, '');
  const nowIso = new Date().toISOString().split('T')[0];

  const airports = (await getCollection('airports')).sort(
    (a, b) => a.data.rank2027 - b.data.rank2027
  );
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const staticRoutes = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
    { path: '/airports/', changefreq: 'daily', priority: '0.9' },
    { path: '/compare/', changefreq: 'weekly', priority: '0.9' },
    { path: '/coupons/', changefreq: 'daily', priority: '0.9' },
    { path: '/deals/', changefreq: 'weekly', priority: '0.8' },
    { path: '/cheap-airports/', changefreq: 'weekly', priority: '0.8' },
    { path: '/traffic/', changefreq: 'weekly', priority: '0.8' },
    { path: '/streaming-ai/', changefreq: 'weekly', priority: '0.8' },
    { path: '/quiz/', changefreq: 'weekly', priority: '0.8' },
    { path: '/status/', changefreq: 'daily', priority: '0.8' },
    { path: '/blog/', changefreq: 'daily', priority: '0.8' },
    { path: '/tutorials/', changefreq: 'weekly', priority: '0.8' },
    { path: '/download/', changefreq: 'monthly', priority: '0.7' },
    { path: '/tools/', changefreq: 'monthly', priority: '0.7' },
    { path: '/tags/', changefreq: 'weekly', priority: '0.7' },
    { path: '/glossary/', changefreq: 'monthly', priority: '0.7' },
    { path: '/free-node/', changefreq: 'monthly', priority: '0.6' },
    { path: '/methodology/', changefreq: 'monthly', priority: '0.6' },
    { path: '/changelog/', changefreq: 'weekly', priority: '0.6' },
    { path: '/about/', changefreq: 'monthly', priority: '0.5' },
    { path: '/search/', changefreq: 'weekly', priority: '0.5' },
    { path: '/sitemap/', changefreq: 'weekly', priority: '0.5' },
  ];

  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [
    ...staticRoutes.map((r) => ({
      loc: `${site}${r.path}`,
      lastmod: nowIso,
      changefreq: r.changefreq,
      priority: r.priority,
    })),
    ...airports.map((a) => ({
      loc: `${site}/airports/${a.id.replace(/\.(md|mdx)$/, '')}/`,
      lastmod: (a.data.updatedDate ?? a.data.testDate).toISOString().split('T')[0],
      changefreq: 'weekly',
      priority: '0.9',
    })),
    ...posts.map((p) => ({
      loc: `${site}/blog/${p.id.replace(/\.(md|mdx)$/, '')}/`,
      lastmod: (p.data.updatedDate ?? p.data.pubDate).toISOString().split('T')[0],
      changefreq: 'monthly',
      priority: '0.8',
    })),
    ...SITE_CONFIG.categories.map((cat) => ({
      loc: `${site}/blog/category/${encodeURIComponent(cat)}/`,
      lastmod: nowIso,
      changefreq: 'weekly',
      priority: '0.6',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
