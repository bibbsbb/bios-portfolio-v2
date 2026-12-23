import type { MetadataRoute } from 'next';
import { coverOf, film, galleries, maternity, stories } from '@/lib/content';
import { work } from '@/lib/commercial';
import { newGuides } from '@/lib/guides';
import { places } from '@/lib/places';
import { posts } from '@/lib/posts';
import { photoUrl, SITE, type Photo, type PhotoSet } from '@/lib/site';
import { spotHref, spots } from '@/lib/spots';
import { venueHref, venues } from '@/lib/venues';

const pages = ['', 'weddings/', 'boudoir/', 'maternity/', 'maternity-family/', 'about/', 'contact/', 'clients/', 'blog/', 'guides/', 'photoshoot-locations/', 'wedding-venues/'];

/** Gallery pages list their photos too, so image search can find them. */
const sheets: [string, PhotoSet[]][] = [
  ['portrait-branding/', galleries.portraits],
  ['weddings/photos/', galleries.weddings],
  ['maternity/photos/', maternity],
  ['maternity-family/photos/', galleries.families],
  ['aerials/', galleries.aerials],
  ['film/', film],
];

const entry = (path: string, photos: Photo[] = [], published?: string) => ({
  url: `${SITE}/${path}`,
  ...(published && { lastModified: published }),
  ...(photos.length && { images: photos.map((p) => new URL(photoUrl(p), SITE).href) }),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => entry(p)),
    ...sheets.map(([path, sets]) => entry(path, sets.flatMap((s) => s.photos))),
    entry('commercial-events/', Object.values(work)),
    ...places.map((p) => entry(`${p.slug}/`, [p.cover])),
    ...spots.map((s) => entry(spotHref(s.slug).slice(1), [s.cover], s.published)),
    ...venues.map((v) => entry(venueHref(v.slug).slice(1), [v.cover], v.published)),
    ...newGuides.map((g) => entry(`guides/${g.slug}/`, [g.cover], g.published)),
    ...posts.map((p) => entry(`blog/${p.slug}/`, [p.cover], p.published)),
    ...stories.map((s) => entry(`blog/${s.slug}/`, [coverOf(s)].filter((c) => c !== undefined))),
  ];
}
