import filmJson from '@/content/film.json';
import galleriesJson from '@/content/galleries.json';
import macJson from '@/content/mac.json';
import storiesJson from '@/content/stories.json';
import type { Photo, PhotoSet } from '@/lib/site';

// Every photo and post on the site. Import this from server components only:
// browser components take what they need as props, so visitors never download it all.

export type Block =
  | { t: 'heading'; text: string }
  | { t: 'text'; text: string; links: [string, string][] }
  | { t: 'list'; items: string[] }
  | { t: 'credits'; items: [string, string][] }
  | { t: 'photos'; items: Photo[] };

export type Story = {
  /** Goes under the title in place of "A wedding in…". */
  line?: string;
  /** The day it first went up, on this site or an older version of it. */
  published: string;
  slug: string;
  kind: 'wedding' | 'engagement' | 'guide';
  title: string;
  name: string | null;
  place: string | null;
  description: string;
  photoCount: number;
  /** A second studio the photos belong to as well. */
  shared?: string;
  body: Block[];
};

export const galleries = galleriesJson as Record<'portraits' | 'weddings' | 'families' | 'maternity' | 'aerials', PhotoSet[]>;

/** Everything on Mac's own page, as one set. */
export const mac: PhotoSet[] = macJson;

/** The contact sheets on the Film page, one set per sheet. */
export const film: PhotoSet[] = filmJson.map((r) => ({ id: r.id, paper: '#000', photos: r.rows.flat() }));

const expecting = [...galleries.maternity, ...galleries.families];
/** The maternity gallery, in page order. Some shoots are in the family gallery too. */
export const maternity = ['arch', 'sea', 'set-1', 'silk', 'peach', 'tulle', 'set-2', 'yellow', 'set-7', 'curls', 'dusk'].map((id) => {
  const set = expecting.find((s) => s.id === id)!;
  return id === 'set-1' ? { ...set, photos: set.photos.slice(0, 2) } : set;
});
export const stories = storiesJson as unknown as Story[];
export const venueStories = stories.filter((s) => s.kind !== 'guide');
export const guides = stories.filter((s) => s.kind === 'guide');

export const photosOf = (story: Story) => story.body.flatMap((b) => (b.t === 'photos' ? b.items : []));

/** The photo that stands for a story in lists and at the top of its page. */
const covers: Record<string, number> = {
  'la-arboretum-wedding': 19,
  'tivoli-italian-villa-wedding-fallbrook': 53,
  'the-adamson-house-wedding': 32,
  'la-venta-inn-wedding': 32,
  'millwick-wedding-venue': 49,
  'smogshoppe-wedding': 18,
  'wayfarers-chapel-wedding': 61,
  'quail-ranch-wedding-simi-valley': 45,
  'virginia-country-club-wedding': 39,
  'the-odonnell-house-wedding-palm-springs': 50,
  'meadowood-napa-valley-wedding': 53,
  'vasquez-rocks-engagement': 6,
  'angeles-forest-engagement': 33,
  'what-is-boudoir-photography': 3,
};
export const coverOf = (story: Story): Photo | undefined => photosOf(story)[covers[story.slug] ?? 0];
