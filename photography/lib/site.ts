export const CDN = 'https://8zs6ejuohswzs6ld.public.blob.vercel-storage.com/';
// Where a client's reply to the automatic note goes. Never shown on the site.
export const EMAIL = 'photo@brandonbibbins.com';
/** On the tab in the corner of every page. Change the year here. */
export const BOOKING = 'Now booking 2027';
export const SITE = 'https://www.brandonbibbins.com';

export type Photo = { src: string; w: number; h: number; c: string; alt?: string };

/** A page that sets its own `openGraph` replaces the one in app/layout.tsx, so each one starts from this. */
export const OG = { type: 'website', siteName: 'Brandon Bibbins Photography', locale: 'en_US', url: './' } as const;

/** Search results cut titles at about 60 characters, so a long one goes without my name on the end. */
export const pageTitle = (title: string) => (title.length > 44 ? { absolute: title } : title);

/** One shoot. `paper` is the color of its backdrop. */
/** `full` opens a single photo to the whole screen as you scroll. `as` picks the layout by hand. */
/** `person` names who is in the photos, for search engines. Sets in a row with `story` make one story under that name, with its words in components/Sheets.tsx. */
export type PhotoSet = { id: string; kind?: string; full?: boolean; pairs?: boolean; as?: 'left' | 'right' | 'strip'; person?: string; story?: boolean; paper: string; photos: Photo[] };

/** A photo placed on a page. `at` is the part to keep in view when it is cropped. */
export type Pic = { photo: Photo; alt: string; href: string; at?: string };

/** How wide each kind of spread shows its photos. */
export const SIZES = {
  // On a phone a wide photo fills most of the height and is cropped at the sides, so it needs more than the screen's width.
  wide: '(max-width: 800px) 106vh, 100vw',
  full: '86vh',
  one: '(max-width: 800px) 100vw, 60vw',
  row: '(max-width: 800px) 100vw, 45vw',
  pairs: '50vw',
  strip: '(max-width: 800px) 100vw, 34vw',
  left: '(max-width: 800px) 100vw, 60vw',
  right: '(max-width: 800px) 100vw, 60vw',
};

/** Most photos live on the CDN. The ones in public/ start with a slash and are used as they are. */
export const photoUrl = (p: Pick<Photo, 'src'>) => (p.src.startsWith('/') ? p.src : CDN + p.src);

export const nav = [
  { href: '/portrait-branding/', label: 'Editorial' },
  { href: '/weddings/', label: 'Weddings' },
  { href: '/film/', label: 'Film' },
  { href: '/maternity-family/', label: 'Families' },
  { href: '/blog/', label: 'Stories' },
  { href: '/press/', label: 'Press' },
  { href: '/about/', label: 'About' },
];

/** The studio, written exactly as on the Google listing. In the footer and in the structured data. */
export const STUDIO = {
  street: '516 N Sepulveda Blvd #114',
  city: 'Manhattan Beach',
  state: 'CA',
  zip: '90266',
  map: 'https://www.google.com/maps/search/?api=1&query=Brandon+Bibbins+Photography%2C+516+N+Sepulveda+Blvd+%23114%2C+Manhattan+Beach%2C+CA+90266',
};

export const PINTEREST = 'https://www.pinterest.com/brandonbibbins/';

/** The business's own profiles elsewhere, for search engines only. Each one was opened and checked on December 25, 2026. */
export const PROFILES = [
  // The Google Business Profile, by its permanent number.
  'https://www.google.com/maps?cid=13400416854414157752',
  'https://www.theknot.com/marketplace/brandon-bibbins-photography-el-segundo-ca-1045679',
  PINTEREST,
];

export const quotes = [
  {
    who: 'Katie & Christian',
    text: 'Working with Brandon for our wedding was one of the best decisions we made in the entire planning process. He was fantastic to work with and fit the colorful and natural style we were dreaming of. He was able to guide our wedding guests, bridal party, family and other vendors through the day to make sure we were capturing everything we wanted in a fun and kind way. He truly has a vision for space, lighting and movement.',
  },
  {
    who: 'Brianna',
    text: 'I’ve worked with Brandon on multiple occasions including my wedding engagement shoot, my wedding and several lifestyle shoots. He’s incredibly professional, talented and delivers exceptional work. I ONLY recommend Brandon for photography whenever asked- there is no one better.',
  },
  {
    who: 'Lucas & Sam',
    text: 'Brandon, in my opinion, is the best photographer in Southern California. He has done work multiple times for both personal (family) and my business. The work he does is of both high quality and the value he provides goes above and beyond my expectations every single time.',
  },
];
