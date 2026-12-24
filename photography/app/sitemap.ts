import type { MetadataRoute } from 'next';
import vinexpo from '@/content/vinexpo.json';
import { film, galleries, maternity, photosOf, stories } from '@/lib/content';
import { work } from '@/lib/commercial';
import { newGuides } from '@/lib/guides';
import { places } from '@/lib/places';
import { posts } from '@/lib/posts';
import { VINEXPO } from '@/lib/press';
import { photoUrl, SITE, type Photo, type PhotoSet } from '@/lib/site';
import { headshots } from '@/lib/headshots';
import { spotHref, spots } from '@/lib/spots';
import { venueHref, venues } from '@/lib/venues';

const pages = ['', 'weddings/', 'boudoir/', 'maternity/', 'about/', 'contact/', 'clients/', 'press/', 'engagements/', 'blog/', 'guides/', 'photoshoot-locations/', 'wedding-venues/'];

/** The day a page's words or photos last really changed. Update it with the page, and leave out the ones nobody knows. */
const CHANGED: Record<string, string> = Object.fromEntries(
  ['', 'weddings/', 'about/', 'press/', 'engagements/', 'commercial-events/', 'corporate-headshots/', 'portrait-branding/', 'aerials/', 'boudoir/', 'guides/', 'blog/'].map((p) => [p, '2026-12-23']),
);
CHANGED['maternity-family/'] = '2026-12-24';
for (const p of ['', 'weddings/', 'about/', 'blog/']) CHANGED[p] = '2026-12-24';
CHANGED['malibu-photographer/'] = '2026-12-24';
CHANGED['carson-photographer/'] = '2026-12-24';
CHANGED['south-bay-photographer/'] = '2026-12-24';

/** Gallery pages list their photos too, so image search can find them. */
const sheets: [string, PhotoSet[]][] = [
  ['portrait-branding/', galleries.portraits],
  ['weddings/photos/', galleries.weddings],
  ['maternity/photos/', maternity],
  ['maternity-family/', galleries.families],
  ['aerials/', galleries.aerials],
  ['film/', film],
];

const entry = (path: string, photos: Photo[] = [], published = CHANGED[path]) => ({
  url: `${SITE}/${path}`,
  ...(published && { lastModified: published }),
  ...(photos.length && { images: photos.map((p) => new URL(photoUrl(p), SITE).href) }),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => entry(p)),
    ...sheets.map(([path, sets]) => entry(path, sets.flatMap((s) => s.photos))),
    entry('commercial-events/', Object.values(work)),
    entry('corporate-headshots/', Object.values(headshots)),
    entry(VINEXPO.slice(1), Object.values(vinexpo), '2026-12-23'),
    ...places.map((p) => entry(`${p.slug}/`, [p.cover])),
    ...spots.map((s) => entry(spotHref(s.slug).slice(1), [s.cover], s.published)),
    ...venues.map((v) => entry(venueHref(v.slug).slice(1), [v.cover], v.published)),
    ...newGuides.map((g) => entry(`guides/${g.slug}/`, [g.cover], g.published)),
    ...posts.map((p) => entry(`blog/${p.slug}/`, [p.cover], p.published)),
    ...stories.map((s) => entry(`blog/${s.slug}/`, photosOf(s), s.updated ?? s.published)),
  ];
}
