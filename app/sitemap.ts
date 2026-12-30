import type { MetadataRoute } from 'next';
import { posts } from '@/lib/blog-data';
import { routing } from '@/lib/routing';
import { localizedUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/projects', '/notes', ...posts.map((p) => `/notes/${p.slug}`)];
  return paths.flatMap((path) => routing.locales.map((locale) => ({ url: localizedUrl(locale, path) })));
}
