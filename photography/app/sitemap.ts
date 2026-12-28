import type { MetadataRoute } from 'next';
import vinexpo from '@/content/vinexpo.json';
import { changed } from '@/lib/changed';
import { film, galleries, mac, maternity, photosOf, stories } from '@/lib/content';
import { work } from '@/lib/commercial';
import { newGuides } from '@/lib/guides';
import { places } from '@/lib/places';
import { posts } from '@/lib/posts';
import { VINEXPO } from '@/lib/press';
import { photoUrl, SITE, type Photo, type PhotoSet } from '@/lib/site';
import { headshots } from '@/lib/headshots';
import { spotHref, spots } from '@/lib/spots';
import { venueHref, venues } from '@/lib/venues';

const pages = ['', 'weddings/', 'boudoir/', 'boudoir/bridal/', 'maternity/', 'about/', 'contact/', 'clients/', 'press/', 'engagements/', 'blog/', 'guides/', 'photoshoot-locations/', 'wedding-venues/', 'privacy/'];

/** Gallery pages list their photos too, so image search can find them. */
const sheets: [string, PhotoSet[]][] = [
  ['portrait-branding/', galleries.portraits],
  ['portrait-branding/mac/', mac],
  ['weddings/photos/', galleries.weddings],
  ['maternity/photos/', maternity],
  ['maternity-family/', galleries.families],
  ['aerials/', galleries.aerials],
  ['film/', film],
];

const entry = (path: string, photos: Photo[] = []) => ({
  url: `${SITE}/${path}`,
  lastModified: changed(`/${path}`),
  ...(photos.length && { images: photos.map((p) => new URL(photoUrl(p), SITE).href) }),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => entry(p)),
    ...sheets.map(([path, sets]) => entry(path, sets.flatMap((s) => s.photos))),
    entry('commercial-events/', Object.values(work)),
    entry('corporate-headshots/', Object.values(headshots)),
    entry(VINEXPO.slice(1), Object.values(vinexpo)),
    ...places.map((p) => entry(`${p.slug}/`, [p.cover])),
    ...spots.map((s) => entry(spotHref(s.slug).slice(1), [s.cover])),
    ...venues.map((v) => entry(venueHref(v.slug).slice(1), [v.cover])),
    ...newGuides.map((g) => entry(`guides/${g.slug}/`, [g.cover])),
    ...posts.map((p) => entry(`blog/${p.slug}/`, [p.cover])),
    ...stories.map((s) => entry(`blog/${s.slug}/`, photosOf(s))),
  ];
}
