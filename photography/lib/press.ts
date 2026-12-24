import vinexpo from '@/content/vinexpo.json';
import { coverOf, galleries, photosOf, stories } from '@/lib/content';
import type { Photo } from '@/lib/site';

// The one list of published work. The Press page, the "Featured by" lines, the stories and the structured data all
// read it. Add something here only after opening the page and finding the credit. `credit` is the exact wording there.

export type Clip = {
  id: string;
  /** Used where the publication is named in a sentence. */
  name: string;
  title: string;
  /** Year, year-month or full date, as exact as the page gives it. */
  date?: string;
  href: string;
  /** Set when the original page is gone or no longer shows the credit, and `href` is the saved copy. */
  archived?: true;
  credit: string;
  /** The other photographer, when the credit is shared. */
  shared?: string;
  kind: 'photos' | 'interview';
  /** One line for the page, in my words. */
  line: string;
  photo?: Photo;
  alt?: string;
  /** The page on this site that goes with it. */
  here?: { href: string; label: string };
  /** Set when `here` is the same place but not the published wedding, so its page does not claim the article. */
  elsewhere?: true;
  /** The day the credit was last seen. */
  checked: string;
};

const story = (slug: string) => stories.find((s) => s.slug === slug)!;
const MEADOWOOD = 'meadowood-napa-valley-wedding';
const ODONNELL = 'the-odonnell-house-wedding-palm-springs';
const QUAIL = 'quail-ranch-wedding-simi-valley';
const VASQUEZ = 'vasquez-rocks-engagement';
export const VINEXPO = '/commercial-events/vinexpo-new-york/';
const checked = '2026-12-23';

export const clips: Clip[] = [
  {
    id: 'style-me-pretty',
    name: 'Style Me Pretty',
    title: '“Crazy Rich Asians” Director Marries His Dream Girl At An Inspired Garden Feté',
    date: '2021-01-07',
    href: 'https://www.stylemepretty.com/2021/01/07/crazy-rich-asians-director-marries-his-dream-girl-at-an-inspired-garden-fete/',
    credit: 'Photography: Brandon Bibbins Photography',
    shared: 'Meg Sexton Photography',
    kind: 'photos',
    line: 'Jon M. Chu and Kristin Hodge’s wedding in Napa Valley. The photos are credited to Meg Sexton Photography and me.',
    photo: coverOf(story(MEADOWOOD)),
    alt: 'A bride and groom seen from behind on a dark lawn, her veil and train spread over the grass, in black and white',
    here: { href: `/blog/${MEADOWOOD}/`, label: 'See the wedding' },
    checked,
  },
  {
    id: 'edge',
    name: 'EDGE',
    title: 'Nicole Ari Parker & Boris Kodjoe',
    date: '2019-09',
    href: 'https://edgemagonline.com/wp-content/uploads/2019/11/Parker-and-Kodjoe-09_19-1.pdf',
    credit: 'Brandon Bibbins',
    kind: 'photos',
    line: 'Three of my photos run with this interview. Shown here is another portrait of Boris Kodjoe.',
    photo: galleries.portraits.find((s) => s.id === 'shoot-3')!.photos[0],
    alt: 'Boris Kodjoe kneeling in a sunlit living room in a dark shirt, smiling',
    here: { href: '/portrait-branding/#shoot-3', label: 'See my portraits of Boris Kodjoe' },
    checked,
  },
  {
    id: 'martha-blog',
    name: 'The Martha Blog',
    title: 'A Busy Day in New York',
    date: '2018-03-08',
    href: 'https://www.themarthablog.com/2018/03/a-busy-day-in-new-york.html',
    credit: 'Photo by Brandon Bibbins of DRINKS',
    kind: 'photos',
    line: 'Martha Stewart at Vinexpo New York, a wine trade show at the Javits Center.',
    photo: vinexpo.bottle,
    alt: vinexpo.bottle.alt,
    here: { href: VINEXPO, label: 'See the photos' },
    checked,
  },
  {
    id: '100-layer-cake',
    name: '100 Layer Cake',
    title: '20 Stunning Southern California Wedding Venues',
    date: '2022-10-06',
    href: 'https://www.100layercake.com/2022/10/06/stunning-wedding-venues-in-southern-california-with-the-best-views/',
    credit: 'photo by Brandon Bibbins',
    kind: 'photos',
    line: 'My photo of a ceremony at the O’Donnell House in Palm Springs. Shown here is another wedding I photographed there.',
    photo: photosOf(story(ODONNELL))[47],
    alt: 'A bride and groom kissing in a desert garden beside a wall of pink bougainvillea',
    here: { href: `/blog/${ODONNELL}/`, label: 'See another wedding there' },
    elsewhere: true,
    checked,
  },
  {
    id: 'popped',
    name: 'Popped',
    title: 'Indie Vasquez Rocks Engagement Session',
    date: '2020-04-08',
    href: 'https://poppedblog.com/indie-vasquez-rocks-engagement-session/',
    credit: 'Photography: Brandon Bibbins Photography',
    kind: 'photos',
    line: 'Maiya and Sean at sunset on the tilted rocks.',
    photo: coverOf(story(VASQUEZ)),
    alt: 'A couple at Vasquez Rocks at sunset',
    here: { href: `/blog/${VASQUEZ}/`, label: 'See the engagement' },
    checked,
  },
  {
    id: 'storyboard-wedding',
    name: 'Storyboard Wedding',
    title: 'Classic Ranch Wedding in Simi Valley',
    date: '2020-03',
    href: 'https://web.archive.org/web/20200514070712/https://storyboardwedding.com/classic-ranch-wedding-in-simi-valley/',
    archived: true,
    credit: 'Photography by Brandon Bibbins Photography',
    kind: 'photos',
    line: 'Marjorie and Jose’s wedding at Quail Ranch.',
    photo: coverOf(story(QUAIL)),
    alt: 'A bride and groom at sunset in a field of tall grass',
    here: { href: `/blog/${QUAIL}/`, label: 'See the wedding' },
    checked,
  },
  {
    id: 'the-knot',
    name: 'The Knot',
    title: 'An Intimate, Colorful Beach Wedding in Long Beach, California',
    href: 'https://www.theknot.com/real-weddings/an-intimate-colorful-beach-wedding-in-long-beach-california-album',
    credit: 'Brandon Bibbins Photography',
    kind: 'photos',
    line: 'A real wedding, start to finish.',
    checked,
  },
  {
    id: 'the-knot-ideas',
    name: 'The Knot',
    title: '62 Beach Wedding Ideas for Your Romantic, Coastal Nuptials',
    href: 'https://www.theknot.com/content/beach-themed-wedding-decor-ideas',
    credit: 'Photo: Brandon Bibbins Photography',
    kind: 'photos',
    line: 'One photo, for “Go for a Quick Dip.”',
    checked,
  },
  {
    id: 'the-black-tux',
    name: 'The Black Tux',
    title: 'Lost (& Found) Vows, and a Suit They’ll Talk About',
    date: '2019',
    href: 'https://web.archive.org/web/20190721195143/https://theblacktux.com/blog/jon-noelle-wedding/',
    archived: true,
    credit: 'Photographer: Brandon Bibbins',
    kind: 'photos',
    line: 'Jon and Noelle’s wedding in Pasadena in September 2018.',
    checked,
  },
  {
    id: 'santa-barbara-wedding',
    name: 'Santa Barbara Wedding',
    title: 'Moments Monday: Jump for Joy',
    date: '2021-07-26',
    href: 'https://www.santabarbarawedding.com/blog/moments-monday-jump-for-joy',
    credit: 'Brandon Bibbins Photography',
    kind: 'photos',
    line: 'A photo from the Cottages at Polo Run.',
    checked,
  },
  {
    id: 'santa-barbara-wedding-october',
    name: 'Santa Barbara Wedding',
    title: 'October Love',
    date: '2019-10-31',
    href: 'https://www.santabarbarawedding.com/blog/october-love',
    credit: 'Brandon Bibbins Photo',
    kind: 'photos',
    line: 'A photo from the Cottages at Polo Run.',
    checked,
  },
  {
    id: 'chilled',
    name: 'Chilled',
    title: 'Event Recap: Vinexpo New York 2018',
    date: '2018-03-13',
    href: 'https://chilledmagazine.com/event-recap-vinexpo-new-york-2018/',
    credit: 'Photo by Brandon Bibbins',
    kind: 'photos',
    line: 'One photo from the show.',
    here: { href: VINEXPO, label: 'See the photos' },
    checked,
  },
  {
    id: 'martha-blog-ventura',
    name: 'The Martha Blog',
    title: 'The 2017 Ventura County Star Food & Wine Experience',
    date: '2017-10-04',
    href: 'https://www.themarthablog.com/2017/10/the-2017-ventura-county-star-food-wine-experience.html',
    credit: 'Photo taken by Brandon Bibbins',
    kind: 'photos',
    line: 'Martha Stewart’s cooking demo, wine tasting and book signing.',
    checked,
  },
  {
    id: 'voyage-la',
    name: 'Voyage LA',
    title: 'Meet Brandon Bibbins',
    date: '2019-04-09',
    href: 'https://voyagela.com/interview/meet-brandon-bibbins-photography-el-segundo/',
    credit: 'Brandon Bibbins Photography',
    kind: 'interview',
    line: 'An interview about how I started.',
    here: { href: '/about/', label: 'About me' },
    checked,
  },
];

/** The "Featured by" names. The ones with an `id` have a credit on the Press page to link to. */
export const featured: { name: string; id?: string }[] = [
  { name: 'Style Me Pretty', id: 'style-me-pretty' },
  { name: 'The Hollywood Reporter' },
  { name: 'The Black Tux', id: 'the-black-tux' },
  { name: 'Brides' },
  { name: 'The Knot', id: 'the-knot' },
  { name: 'Martha Stewart Wine Co.' },
  { name: '100 Layer Cake', id: '100-layer-cake' },
  { name: 'EDGE', id: 'edge' },
  { name: 'Inside Weddings' },
];

/** The logos on the homepage. Files are public/press/<id>.webp, all black. "print" marks the ones without an entry of their own on the press page, which names them in one line. */
export const logos: { id: string; name: string; w: number; h: number; print?: true }[] = [
  { id: 'style-me-pretty', name: 'Style Me Pretty', w: 605, h: 180 },
  { id: 'hollywood-reporter', name: 'The Hollywood Reporter', w: 773, h: 180, print: true },
  { id: 'the-knot', name: 'The Knot', w: 812, h: 180 },
  { id: 'edge', name: 'EDGE', w: 235, h: 83 },
  { id: 'brides', name: 'Brides', w: 739, h: 180, print: true },
  { id: 'martha-blog', name: 'The Martha Blog', w: 84, h: 84 },
  { id: '100-layer-cake', name: '100 Layer Cake', w: 479, h: 180 },
  { id: 'inside-weddings', name: 'Inside Weddings', w: 1155, h: 99, print: true },
  { id: 'the-black-tux', name: 'The Black Tux', w: 1128, h: 170 },
  { id: 'chilled', name: 'Chilled', w: 817, h: 180 },
  { id: 'martha-stewart-wine-co', name: 'Martha Stewart Wine Co.', w: 1084, h: 180, print: true },
  { id: 'voyage-la', name: 'Voyage LA', w: 530, h: 113 },
  { id: 'santa-barbara-wedding', name: 'Santa Barbara Wedding', w: 586, h: 180 },
  { id: 'popped', name: 'Popped', w: 773, h: 180 },
];

/** Where a page on this site has been published. */
export const clipsFor = (href: string) => clips.filter((c) => c.here?.href === href && !c.elsewhere);
