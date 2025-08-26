// app/sitemap.ts (new)
// Next.js app router sitemap generator
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://example.com'; // set your domain
  const lastMod = new Date().toISOString();
  const routes = [
    '',
    '/base64',
    '/url-encode-decode',
    '/hex',
    '/binary',
    '/rot',
    '/privacy',
    '/terms',
  ];
  return routes.map((r) => ({
    url: base + (r === '' ? '/' : r),
    lastModified: lastMod,
    changeFrequency: 'weekly',
    priority: r === '' ? 1 : 0.7,
  }));
}
