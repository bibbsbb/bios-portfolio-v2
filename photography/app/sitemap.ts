import type { MetadataRoute } from 'next';
import { stories } from '@/lib/content';
import { places } from '@/lib/places';
import { SITE } from '@/lib/site';

const pages = ['', 'portrait-branding/', 'weddings/', 'weddings/photos/', 'maternity-family/', 'maternity-family/photos/', 'aerials/', 'about/', 'contact/', 'clients/', 'blog/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...places.map((p) => `${p.slug}/`), ...stories.map((s) => `blog/${s.slug}/`)].map((p) => ({ url: `${SITE}/${p}` }));
}
