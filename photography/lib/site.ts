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
/** `full` opens a single photo to the whole screen as you scroll. */
export type PhotoSet = { id: string; kind?: string; full?: boolean; pairs?: boolean; paper: string; photos: Photo[] };

/** A photo placed on a page. `at` is the part to keep in view when it is cropped. */
export type Pic = { photo: Photo; alt: string; href: string; at?: string };

/** How wide each kind of spread shows its photos. */
export const SIZES = {
  wide: '100vw',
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
  { href: '/aerials/', label: 'Aerials' },
  { href: '/blog/', label: 'Stories' },
  { href: '/about/', label: 'About' },
];

export const social = [
  { href: 'https://www.facebook.com/bibbsphoto', label: 'Facebook' },
  { href: 'https://www.pinterest.com/brandonbibbins/', label: 'Pinterest' },
];

export const press = [
  { name: 'The Black Tux', href: 'https://theblacktux.com/blog/jon-noelle-wedding/' },
  { name: 'The Hollywood Reporter' },
  {
    name: 'Style Me Pretty',
    href: 'https://www.stylemepretty.com/2021/01/07/crazy-rich-asians-director-marries-his-dream-girl-at-an-inspired-garden-fete/',
  },
  { name: 'Brides' },
  { name: 'Martha Stewart Wine Co.' },
  {
    name: '100 Layer Cake',
    href: 'https://www.100layercake.com/2022/10/06/stunning-wedding-venues-in-southern-california-with-the-best-views/',
  },
  { name: 'The Knot' },
  { name: 'Inside Weddings' },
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
