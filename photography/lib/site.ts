export const CDN = 'https://8zs6ejuohswzs6ld.public.blob.vercel-storage.com/';
export const EMAIL = 'photo@brandonbibbins.com';
/** On the tab in the corner of every page. Change the year here. */
export const BOOKING = 'Now booking 2027';
export const SITE = 'https://www.brandonbibbins.com';

export type Photo = { src: string; w: number; h: number; c: string };
/** One shoot. `paper` is the color of its backdrop. */
export type PhotoSet = { id: string; kind?: string; paper: string; photos: Photo[] };

export const photoUrl = (p: Pick<Photo, 'src'>) => CDN + p.src;

export const nav = [
  { href: '/portrait-branding/', label: 'Editorial' },
  { href: '/weddings/', label: 'Weddings' },
  { href: '/maternity-family/', label: 'Families' },
  { href: '/aerials/', label: 'Aerials' },
  { href: '/blog/', label: 'Stories' },
  { href: '/about/', label: 'About' },
];

export const social = [
  { href: 'https://www.instagram.com/flashbibbs/', label: 'Instagram' },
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
