// Addresses from the 2014 to 2026 versions of this site, each sent to the closest page there is now.
// Found in the web archive, Search Console and links on other sites. A page with no real match is left out on
// purpose, so it stays "not found" and is not sent to the home page.

const WEDDINGS = '/weddings/photos/';
const VENUES = '/wedding-venues/';
const EDITORIAL = '/portrait-branding/';
const story = (slug: string) => `/blog/${slug}/`;
const ADAMSON = story('the-adamson-house-wedding');
const WAYFARERS = story('wayfarers-chapel-wedding');
const MEADOWOOD = story('meadowood-napa-valley-wedding');
const ODONNELL = story('the-odonnell-house-wedding-palm-springs');
const COST = '/guides/wedding-photography-cost-los-angeles/';

/** Stories that lived at the top level, and before that under /blog-/. */
const stories: Record<string, string> = {
  'the-adamson-house-wedding': ADAMSON,
  'la-venta-inn-wedding': story('la-venta-inn-wedding'),
  'millwick-wedding-venue': story('millwick-wedding-venue'),
  'wedding-decor-millwick-wedding': story('millwick-wedding-venue'),
  'smogshoppe-wedding-los-angeles': story('smogshoppe-wedding'),
  'wayfarers-chapel-wedding': WAYFARERS,
  'quail-ranch-wedding-simi-valley': story('quail-ranch-wedding-simi-valley'),
  'virginia-country-club-wedding': story('virginia-country-club-wedding'),
  'the-odonnell-house-wedding-palm-springs': ODONNELL,
  'the-odonnell-house-wedding': ODONNELL,
  'palm-springs-wedding': ODONNELL,
  'meadowood-napa-valley-wedding': MEADOWOOD,
  'meadowood-napa-valley': MEADOWOOD,
  'kristin-jon': MEADOWOOD,
  'kristin-jon-chu': MEADOWOOD,
  'vasquez-rocks-engagement': story('vasquez-rocks-engagement'),
  'vasquez-rocks-engagement-session': story('vasquez-rocks-engagement'),
  'angeles-forest-engagement': story('angeles-forest-engagement'),
  'la-forest-engagement': story('angeles-forest-engagement'),
  'calamigos-ranch-wedding': '/wedding-venues/calamigos-ranch/',
  'daily-dose-cafe-wedding': '/photoshoot-locations/downtown-los-angeles/',
  'arts-district-engagement': '/photoshoot-locations/downtown-los-angeles/',
  'algodones-sand-dunes-engagement': '/photoshoot-locations/imperial-sand-dunes/',
  'malibu-creek-state-park-engagement': '/photoshoot-locations/malibu-creek/',
  'malaga-cove-engagement-photos': '/photoshoot-locations/malaga-cove/',
  'spring-engagement-photos-malaga-cove': '/photoshoot-locations/malaga-cove/',
  'malaga-cove-maternity-session': '/photoshoot-locations/malaga-cove/',
  'maternit-malaga-cove-plaza': '/photoshoot-locations/malaga-cove/',
  'joshua-tree-engagement-photos': '/engagements/',
  'joshua-tree-ace-hotel-palm-springs-engagement': '/engagements/',
  'rancho-vista-de-dios-engagement': '/engagements/',
  'how-to-dress-engagement-session': story('an-engagement-session-guide-for-couples-from-outfits-to-poses'),
  'rancho-camulous-museum-wedding': VENUES,
  'rancho-camulos-wedding-ceremony': VENUES,
  'santa-barbara-wedding': VENUES,
  'caravan-outpost-wedding-ojai': VENUES,
  'orcutt-ranch-wedding-west-hills-ca': VENUES,
  'the-villa-san-juan-capistrano-wedding': VENUES,
  'switzer-farm-wedding': WEDDINGS,
  'las-gaviotas-wedding': WEDDINGS,
  'hyatt-regency-lake-washington-wedding': WEDDINGS,
  'living-stones-church-wedding': WEDDINGS,
  'wedding-living-stones-church': WEDDINGS,
  'minnesota-indian-wedding': WEDDINGS,
  'indian-wedding-long-beach': WEDDINGS,
  'jainidru-indian-wedding': WEDDINGS,
  'diy-wedding-calla-blanche': WEDDINGS,
  'bri-tarek': WEDDINGS,
  'maureen-jason': WEDDINGS,
  'samantha-lucas': WEDDINGS,
};

const pages: Record<string, string> = {
  '/portfolio': EDITORIAL,
  '/home': '/',
  '/work': EDITORIAL,
  '/portraits': EDITORIAL,
  '/lifestyle': EDITORIAL,
  '/commissioned': '/commercial-events/',
  '/commissioned/boris-kodjoe': `${EDITORIAL}#shoot-3`,
  '/aerial': '/aerials/',
  '/landscape-1': '/aerials/',
  '/landscape-1-1': '/aerials/',
  // The old print shop. The pictures were aerials and skylines, and prints are still sold from this page.
  '/store/:rest*': '/aerials/',
  '/couples-': '/engagements/',
  '/love': '/weddings/',
  '/family': '/maternity-family/',
  '/maternity-family/photos': '/maternity-family/',
  '/contact-me': '/contact/',
  '/contactform': '/contact/',
  '/info-contact': '/contact/',
  '/about/areas-served': '/about/',
  '/areas-served/rancho-palos-verdes': '/palos-verdes-photographer/',
  '/blog/kristin-jon': MEADOWOOD,
  '/blog/how-much-does-a-wedding-photographer-cost-budgeting-101': COST,
  '/blog/how-much-does-a-wedding-photographer-cost-2023': COST,
  '/category/engagement': '/engagements/',
  '/category/maternity': '/maternity/',
  '/category/portrait': EDITORIAL,
  '/category/:rest*': '/blog/',
  '/tag/adamson-house': ADAMSON,
  '/tag/wayfarers-chapel-wedding': WAYFARERS,
  '/tag/wayfarers-chapel-wedding-cost': WAYFARERS,
  '/tag/los-angeles-wedding-photographer': '/weddings/',
  '/tag/engagement': '/engagements/',
  '/tag/:rest*': '/blog/',
  '/author/:rest*': '/about/',
};

export const oldAddresses = [
  ...Object.entries(pages),
  ...Object.entries(stories).flatMap(([slug, to]): [string, string][] => [
    [`/${slug}`, to],
    [`/blog-/${slug}`, to],
  ]),
  ['/blog-/:rest*', '/blog/'] as [string, string],
].map(([source, destination]) => ({ source, destination, permanent: true }));
