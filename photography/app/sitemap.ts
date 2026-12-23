import type { MetadataRoute } from 'next';
import { stories } from '@/lib/content';
import { newGuides } from '@/lib/guides';
import { places } from '@/lib/places';
import { SITE } from '@/lib/site';

const pages = ['', 'portrait-branding/', 'weddings/', 'weddings/photos/', 'maternity-family/', 'maternity-family/photos/', 'aerials/', 'about/', 'contact/', 'clients/', 'blog/', 'guides/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...places.map((p) => `${p.slug}/`), ...newGuides.map((g) => `guides/${g.slug}/`), ...stories.map((s) => `blog/${s.slug}/`)].map((p) => ({ url: `${SITE}/${p}` }));
}
