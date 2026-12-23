import { located } from '@/lib/geo';
import { places } from '@/lib/places';
import { photoUrl, SITE, social, type PhotoSet } from '@/lib/site';

// Facts for search engines and AI assistants. Only what the pages also say in words.
const BUSINESS = `${SITE}/#business`;
export const PERSON = `${SITE}/about/#brandon`;

const services = [
  ['Wedding photography', '/weddings/'],
  ['Engagement photography', '/weddings/'],
  ['Family photography', '/maternity-family/'],
  ['Maternity photography', '/maternity/'],
  ['Portrait and branding photography', '/portrait-branding/'],
  ['Fashion and editorial photography', '/portrait-branding/'],
  ['Film photography', '/film/'],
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
    { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'Brandon Bibbins Photography', url: `${SITE}/`, publisher: { '@id': BUSINESS } },
    {
      '@type': 'ProfessionalService',
      '@id': BUSINESS,
      name: 'Brandon Bibbins Photography',
      description: 'Wedding, family, portrait, fashion and editorial photographer in Los Angeles and the South Bay.',
      url: `${SITE}/`,
      image: `${SITE}/og.jpg`,
      areaServed: places.map((p) => ({
        '@type': p.name === 'Palos Verdes' ? 'Place' : 'City',
        name: `${p.name}, California`,
        url: `${SITE}/${p.slug}/`,
        ...located(p.slug),
      })),
      makesOffer: services.map(([name, path]) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name, url: SITE + path },
      })),
      founder: { '@id': PERSON },
      sameAs: social.map((s) => s.href),
    },
    { '@type': 'Person', '@id': PERSON, name: 'Brandon Bibbins', jobTitle: 'Photographer', url: `${SITE}/about/`, worksFor: { '@id': BUSINESS } },
  ],
};

/** Where a page sits on the site: Home, then each [name, path]. */
export const crumbs = (...trail: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
});

export const service = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType: name,
  url: SITE + path,
  provider: { '@id': BUSINESS },
  areaServed: places.map((p) => `${p.name}, California`),
});

/** The photos on a gallery page, with the same words as their alt text. */
export const gallery = (name: string, path: string, sets: PhotoSet[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name,
  url: SITE + path,
  author: { '@id': PERSON },
  image: sets.flatMap((s) =>
    s.photos.map((p) => ({ '@type': 'ImageObject', contentUrl: new URL(photoUrl(p), SITE).href, width: p.w, height: p.h, caption: p.alt, creditText: 'Brandon Bibbins', copyrightNotice: 'Brandon Bibbins Photography', creator: { '@type': 'Person', name: 'Brandon Bibbins' } })),
  ),
});
