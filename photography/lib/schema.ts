import { changed } from '@/lib/changed';
import { located } from '@/lib/geo';
import { sharedWith, takenAt } from '@/lib/photo-places';
import { places } from '@/lib/places';
import type { Clip } from '@/lib/press';
import { MOOD } from '@/lib/mood';
import { photoUrl, PROFILES, SITE, STUDIO, type Photo, type PhotoSet } from '@/lib/site';

// Facts for search engines and AI assistants. Only what the pages also say in words.
const BUSINESS = `${SITE}/#business`;
const WEBSITE = `${SITE}/#website`;
export const PERSON = `${SITE}/#person`;

const services = [
  ['Wedding photography', '/weddings/'],
  ['Engagement photography', '/engagements/'],
  ['Family photography', '/maternity-family/'],
  ['Maternity photography', '/maternity/'],
  ['Portrait and branding photography', '/portrait-branding/'],
  ['Corporate headshot photography', '/corporate-headshots/'],
  ['Fashion and editorial photography', '/portrait-branding/'],
  ['Film photography', '/film/'],
  ['Boudoir photography', '/boudoir/'],
  ['Bridal boudoir photography', '/boudoir/bridal/'],
  ['Aerial photography', '/aerials/'],
  ['Event photography', '/commercial-events/#event'],
  ['Product photography', '/commercial-events/#product'],
  ['Real estate photography', '/commercial-events/#real-estate'],
  ['School portrait photography', '/commercial-events/#school'],
  ['Video production', '/commercial-events/#video'],
];

export const site = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': WEBSITE, name: 'Brandon Bibbins Photography', url: `${SITE}/`, publisher: { '@id': BUSINESS } },
    {
      // A ProfessionalService is already an Organization, but some checkers only look for the word.
      '@type': ['Organization', 'ProfessionalService'],
      '@id': BUSINESS,
      name: 'Brandon Bibbins Photography',
      description: 'Wedding, family, portrait, fashion and editorial photographer in Los Angeles and the South Bay.',
      url: `${SITE}/`,
      logo: `${SITE}/logo.png`,
      image: `${SITE}/og.jpg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: STUDIO.street,
        addressLocality: STUDIO.city,
        addressRegion: STUDIO.state,
        postalCode: STUDIO.zip,
        addressCountry: 'US',
      },
      areaServed: places.map((p) => ({
        '@type': ['Palos Verdes', 'South Bay'].includes(p.name) ? 'Place' : 'City',
        name: `${p.name}, California`,
        url: `${SITE}/${p.slug}/`,
        ...located(p.slug),
      })),
      makesOffer: services.map(([name, path]) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name, url: SITE + path },
      })),
      founder: { '@id': PERSON },
      sameAs: PROFILES,
    },
    {
      '@type': 'Person',
      '@id': PERSON,
      name: 'Brandon Bibbins',
      jobTitle: 'Photographer',
      url: `${SITE}/about/`,
      image: `${SITE}/images/share/brandon-bibbins-film-photographer.jpg`,
      worksFor: { '@id': BUSINESS },
      knowsAbout: ['Wedding photography', 'Editorial photography', 'Fashion photography', 'Portrait photography', 'Medium format film photography', 'Aerial photography'],
    },
  ],
};

/** Pages that are mostly a list of other pages, or have a type of their own. The rest are plain web pages. */
const KINDS: Record<string, string> = {
  '/about/': 'ProfilePage',
  '/contact/': 'ContactPage',
  ...Object.fromEntries(['/press/', '/blog/', '/guides/', '/wedding-venues/', '/photoshoot-locations/', '/portrait-branding/', '/film/', '/aerials/'].map((p) => [p, 'CollectionPage'])),
};

/** The page itself, tied to the site and the business. */
export const webPage = (name: string, path: string, more: object = {}) => ({
  '@type': KINDS[path] ?? 'WebPage',
  '@id': SITE + path,
  url: SITE + path,
  name,
  isPartOf: { '@id': WEBSITE },
  dateModified: changed(path),
  ...more,
});

/** The page, and where it sits on the site: Home, then each [name, path]. */
export const crumbs = (...trail: [string, string][]) => {
  const [name, path] = trail[trail.length - 1];
  const id = `${SITE}${path}#breadcrumb`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      webPage(name, path, { breadcrumb: { '@id': id } }),
      {
        '@type': 'BreadcrumbList',
        '@id': id,
        itemListElement: [['Home', '/'], ...trail].map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + p })),
      },
    ],
  };
};

/** Who wrote a story or a guide. Google wants the name and a page about them, not only a pointer. */
export const AUTHOR = { '@type': 'Person', '@id': PERSON, name: 'Brandon Bibbins', url: `${SITE}/about/` };
export const PUBLISHER = { '@type': 'Organization', '@id': BUSINESS, name: 'Brandon Bibbins Photography', url: `${SITE}/` };

/** Published work elsewhere that credits Brandon. It says who published it and who took the photos, nothing more. */
export const published = (c: Clip) => ({
  '@type': 'Article',
  headline: c.title,
  url: c.href,
  ...(c.date && { datePublished: c.date }),
  publisher: { '@type': 'Organization', name: c.name },
  ...(c.kind === 'photos' && { contributor: [{ '@id': PERSON }, ...(c.shared ? [{ '@type': 'Organization', name: c.shared }] : [])] }),
});

export const service = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  '@id': `${SITE}${path}${path.includes('#') ? '-' : '#'}service`,
  serviceType: name,
  url: SITE + path,
  provider: { '@id': BUSINESS },
  areaServed: places.map((p) => `${p.name}, California`),
});

type Shot = Omit<Photo, 'c'>;

/** One photo: the file, the same words as its alt text, who took it, and where, if that is known. */
export const image = (p: Shot, alt = p.alt, person?: string) => {
  const me = { '@type': 'Person', '@id': PERSON, name: 'Brandon Bibbins' };
  const other = sharedWith(p.src);
  return {
    '@type': 'ImageObject',
    contentUrl: new URL(photoUrl(p), SITE).href,
    width: p.w,
    height: p.h,
    caption: alt,
    creditText: other ? `${other} and Brandon Bibbins` : 'Brandon Bibbins',
    // Which of the two took a shared photo is not on record, so it claims no copyright.
    ...(!other && { copyrightNotice: 'Brandon Bibbins Photography' }),
    creator: other ? [{ '@type': 'Organization', name: other }, me] : me,
    contentLocation: takenAt(p.src),
    ...(person && { about: { '@type': 'Person', name: person } }),
  };
};

/** The photos on a gallery page. */
export const gallery = (name: string, path: string, sets: PhotoSet[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name,
  url: SITE + path,
  author: { '@id': PERSON },
  image: sets.flatMap((s) => s.photos.map((p) => image(p, p.alt, s.person))),
});

/** The photos on any other page. One with no words of its own uses the ones kept with the photo. */
export const pictures = (photos: { photo?: Shot; alt?: string }[]) => {
  const seen = new Set<string>();
  return {
    '@context': 'https://schema.org',
    '@graph': photos.flatMap(({ photo, alt }) => {
      // Mood images are not Brandon's photos, so nothing here may credit them.
      if (!photo || seen.has(photo.src) || (alt ?? photo.alt)?.startsWith(MOOD)) return [];
      seen.add(photo.src);
      return [image(photo, alt)];
    }),
  };
};
