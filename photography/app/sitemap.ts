import type { MetadataRoute } from 'next';
import { stories } from '@/lib/content';
import { newGuides } from '@/lib/guides';
import { places } from '@/lib/places';
import { posts } from '@/lib/posts';
import { SITE } from '@/lib/site';
import { spotHref, spots } from '@/lib/spots';
import { venueHref, venues } from '@/lib/venues';

const pages = ['', 'portrait-branding/', 'weddings/', 'weddings/photos/', 'boudoir/', 'maternity-family/', 'maternity-family/photos/', 'aerials/', 'about/', 'contact/', 'clients/', 'blog/', 'guides/', 'photoshoot-locations/', 'wedding-venues/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages,
    ...places.map((p) => `${p.slug}/`),
    ...spots.map((s) => spotHref(s.slug).slice(1)),
    ...venues.map((v) => venueHref(v.slug).slice(1)),
    ...newGuides.map((g) => `guides/${g.slug}/`),
    ...[...posts, ...stories].map((s) => `blog/${s.slug}/`),
  ].map((p) => ({ url: `${SITE}/${p}` }));
}
