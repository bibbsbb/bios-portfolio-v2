import { photosOf, stories } from '@/lib/content';
import { located } from '@/lib/geo';

// Where each photo was taken, for search engines. Only places a page, a sign or a story already names.
// A photo that nobody can place is left out, and so is a home or a private studio.
// `at` is the entry in lib/geo.ts. Without one there is a name and a city but no point on the map.
type Taken = { name: string; city: string; at?: string };

const PASADENA: Taken = { name: 'Pasadena City Hall', city: 'Pasadena', at: 'pasadena-city-hall' };
const ADAMSON: Taken = { name: 'The Adamson House', city: 'Malibu', at: 'the-adamson-house-wedding' };
const MILLWICK: Taken = { name: 'Millwick', city: 'Los Angeles', at: 'millwick-wedding-venue' };
const DOWNTOWN: Taken = { name: 'Downtown Los Angeles', city: 'Los Angeles', at: 'downtown-los-angeles' };
const COVE: Taken = { name: 'Malaga Cove', city: 'Palos Verdes Estates', at: 'malaga-cove' };
const COVE_LIBRARY: Taken = { name: 'Malaga Cove Library', city: 'Palos Verdes Estates', at: 'malaga-cove-library' };
const PIER: Taken = { name: 'Manhattan Beach Pier', city: 'Manhattan Beach', at: 'manhattan-beach-pier' };
const CREEK: Taken = { name: 'Malibu Creek State Park', city: 'Calabasas', at: 'malibu-creek' };
const OLD_LIBRARY: Taken = { name: 'Redondo Beach Historic Library', city: 'Redondo Beach', at: 'redondo-beach-historic-library' };
const VETERANS: Taken = { name: 'Veterans Park', city: 'Redondo Beach', at: 'veterans-park' };
const WILDERNESS: Taken = { name: 'Wilderness Park', city: 'Redondo Beach', at: 'wilderness-park' };
const LEO: Taken = { name: 'Leo Carrillo State Park', city: 'Malibu', at: 'leo-carrillo' };
const SMOKY: Taken = { name: 'Smoky Hollow Studios', city: 'El Segundo' };

const ROCKS: Taken = { name: 'Vasquez Rocks', city: 'Agua Dulce', at: 'vasquez-rocks' };

const MARAVILLA: Taken = { name: 'Maravilla Gardens', city: 'Camarillo' };

const STORIES: Record<string, Taken> = {
  'la-arboretum-wedding': { name: 'Los Angeles Arboretum', city: 'Arcadia', at: 'la-arboretum-wedding' },
  'tivoli-italian-villa-wedding-fallbrook': { name: 'Tivoli Italian Villa', city: 'Fallbrook', at: 'tivoli-italian-villa-wedding-fallbrook' },
  'the-adamson-house-wedding': ADAMSON,
  'la-venta-inn-wedding': { name: 'La Venta Inn', city: 'Palos Verdes Estates', at: 'la-venta-inn-wedding' },
  'millwick-wedding-venue': MILLWICK,
  'smogshoppe-wedding': { name: 'Smogshoppe', city: 'Los Angeles', at: 'smogshoppe-wedding' },
  'wayfarers-chapel-wedding': { name: 'Wayfarers Chapel', city: 'Rancho Palos Verdes', at: 'wayfarers-chapel-wedding' },
  'quail-ranch-wedding-simi-valley': { name: 'Quail Ranch', city: 'Simi Valley', at: 'quail-ranch-wedding-simi-valley' },
  'virginia-country-club-wedding': { name: 'Virginia Country Club', city: 'Long Beach', at: 'virginia-country-club-wedding' },
  'the-odonnell-house-wedding-palm-springs': { name: 'The O’Donnell House', city: 'Palm Springs', at: 'the-odonnell-house-wedding-palm-springs' },
  // Two resorts in one story, and the photos do not say which.
  'meadowood-napa-valley-wedding': { name: 'Napa Valley', city: 'Napa Valley' },
  'vasquez-rocks-engagement': ROCKS,
  'angeles-forest-engagement': { name: 'Angeles National Forest', city: 'Los Angeles County', at: 'angeles-forest-engagement' },
};

/** Parts of a story that happened somewhere else. `null` when the story does not say where. */
const ELSEWHERE: Record<string, Record<string, Taken | null>> = {
  'la-arboretum-wedding': { 'First, Pasadena City Hall': PASADENA, 'Getting ready': null },
  'tivoli-italian-villa-wedding-fallbrook': { 'First, the engagement': ROCKS },
  'the-adamson-house-wedding': { 'Getting ready at The M Malibu': { name: 'The M Malibu', city: 'Malibu' } },
  'wayfarers-chapel-wedding': {
    'Getting ready at Terranea': { name: 'Terranea Resort', city: 'Rancho Palos Verdes', at: 'terranea' },
    'First look on the sand': null,
    'Champagne and a white car': null,
  },
};

/** Photos in a story that were taken in the studio, by their number in it. */
const STUDIO: Record<string, number[]> = { 'tivoli-italian-villa-wedding-fallbrook': [3, 4] };

/** The photos of the venue and location pages, by the start of the file name. The first match wins. */
const FILES: [start: string, taken: Taken][] = [
  ['church-', { name: 'Neighborhood Church', city: 'Palos Verdes Estates', at: 'neighborhood-church-palos-verdes' }],
  ['norris-room', { name: 'Norris Pavilion', city: 'Rolling Hills Estates' }],
  ['catalina-walk', { name: 'Catalina View Gardens', city: 'Rancho Palos Verdes' }],
  ['library-sunset', VETERANS],
  ['veil-at-sunset', MARAVILLA],
  ['rope-swing', MARAVILLA],
  ['library-', OLD_LIBRARY],
  ['bay-', { name: 'Bel-Air Bay Club', city: 'Pacific Palisades', at: 'bel-air-bay-club' }],
  ['arboretum-', { name: 'Los Angeles Arboretum', city: 'Arcadia', at: 'la-arboretum' }],
  ['greystone-', { name: 'Greystone Mansion', city: 'Beverly Hills', at: 'greystone-mansion' }],
  ['langham-', { name: 'The Langham Huntington', city: 'Pasadena', at: 'langham-huntington-pasadena' }],
  ['calamigos-', { name: 'Calamigos Ranch', city: 'Malibu', at: 'calamigos-ranch' }],
  ['saddlerock-', { name: 'Saddlerock Ranch', city: 'Malibu', at: 'saddlerock-ranch' }],
  ['franciscan-', { name: 'Franciscan Gardens', city: 'San Juan Capistrano', at: 'franciscan-gardens' }],
  ['lomas-', { name: 'Rancho Las Lomas', city: 'Silverado', at: 'rancho-las-lomas' }],
  ['surf-', { name: 'Surf and Sand', city: 'Laguna Beach', at: 'surf-and-sand-laguna-beach' }],
  ['heritage-', { name: 'Heritage Museum of Orange County', city: 'Santa Ana', at: 'heritage-museum-of-orange-county' }],
  ['hilton-', { name: 'Hilton Santa Barbara Beachfront', city: 'Santa Barbara', at: 'hilton-santa-barbara-beachfront' }],
  ['alexandria-', { name: 'Alexandria Ballrooms', city: 'Los Angeles', at: 'alexandria-ballrooms' }],
  ['malaga-cliffs', { name: 'Palos Verdes coast', city: 'Palos Verdes Estates', at: 'palos-verdes-cliffs' }],
  ['malaga-spin', COVE_LIBRARY],
  ['malaga-terrace', COVE_LIBRARY],
  ['malaga-steps', COVE_LIBRARY],
  ['malaga-yes', COVE_LIBRARY],
  ['malaga-', COVE],
  ['rpv-abalone', { name: 'Abalone Cove Shoreline Park', city: 'Rancho Palos Verdes', at: 'abalone-cove' }],
  ['rpv-vicente', { name: 'Point Vicente', city: 'Rancho Palos Verdes', at: 'point-vicente' }],
  ['san-pedro-trail', { name: 'San Pedro', city: 'Los Angeles' }],
  ['redondo-library', OLD_LIBRARY],
  ['redondo-sunset', VETERANS],
  ['redondo-harbor', { name: 'Redondo Beach harbor', city: 'Redondo Beach', at: 'redondo-beach-harbor' }],
  ['hermosa-air', { name: 'Hermosa Beach Pier', city: 'Hermosa Beach', at: 'hermosa-pier' }],
  ['el-segundo-', { name: 'El Segundo Beach', city: 'El Segundo', at: 'el-segundo-beach' }],
  ['smoky-', SMOKY],
  ['dtla-', DOWNTOWN],
  ['pasadena-', PASADENA],
  ['adamson-', ADAMSON],
  ['leo-', LEO],
  ['malibu-tide', { name: 'Malibu', city: 'Malibu', at: 'malibu-beaches' }],
  ['creek-', CREEK],
  ['vasquez-', ROCKS],
  ['forest-pines', { name: 'Angeles National Forest', city: 'Los Angeles County', at: 'angeles-national-forest' }],
  ['dunes-', { name: 'Imperial Sand Dunes', city: 'Imperial County', at: 'imperial-sand-dunes' }],
  ['los-verdes-dress', { name: 'Los Verdes Golf Course', city: 'Rancho Palos Verdes', at: 'los-verdes' }],
  ['fig-house', { name: 'The Fig House', city: 'Los Angeles' }],
  ['wilderness-swing', WILDERNESS],
  ['family-photos-wilderness-park', WILDERNESS],
  // Gallery photos. The place is in the photo, on the file, or the same shot is in a story.
  ['manhattan-beach-photographer-032', PIER],
  ['manhattan-beach-photographer-006', PIER],
  ['manhattan-beach-photographer-008', { name: 'Manhattan Beach', city: 'Manhattan Beach', at: 'manhattan-beach-photographer' }],
  ['manhattan-beach-photographer-036', { name: 'Manhattan Beach', city: 'Manhattan Beach', at: 'manhattan-beach-photographer' }],
  ['db1e66acf2692b04081811e96724c535', { name: 'Dodger Stadium', city: 'Los Angeles', at: 'dodger-stadium' }],
  ['los-angeles-wedding-photographer-05-', ROCKS],
  ['los-angeles-wedding-photographer-23-', ADAMSON],
  ['los-angeles-wedding-photographer-29-', COVE],
  ['los-angeles-wedding-photographer-30-', COVE],
  ['los-angeles-wedding-photographer-31-', COVE],
  ['los-angeles-wedding-photographer-41-', CREEK],
  ['los-angeles-wedding-photographer-42-', CREEK],
  ['los-angeles-wedding-photographer-43-', CREEK],
];

const inStories = new Map<string, Taken>();
for (const s of stories) {
  if (!STORIES[s.slug]) continue;
  let under = '';
  const studio = new Set((STUDIO[s.slug] ?? []).map((n) => photosOf(s)[n].src));
  for (const b of s.body) {
    if (b.t === 'photos') {
      const other = ELSEWHERE[s.slug]?.[under];
      const taken = other === undefined ? STORIES[s.slug] : other;
      if (taken) for (const p of b.items) if (!inStories.has(p.src) && !studio.has(p.src)) inStories.set(p.src, taken);
    } else if (b.t !== 'text' && 'text' in b) under = String(b.text);
  }
}

const alsoBy = new Map(stories.flatMap((s) => (s.shared ? photosOf(s).map((p) => [p.src, s.shared!] as const) : [])));

/** The other studio a photo is credited to, on any page that shows it. */
export const sharedWith = (src: string) => alsoBy.get(src);

/** The place a photo was taken, as data. Nothing when it is not known. */
export function takenAt(src: string) {
  const file = src.split('/').pop()!;
  const t = inStories.get(src) ?? FILES.find(([start]) => file.startsWith(start))?.[1];
  if (!t) return undefined;
  const { address, geo } = located(t.at ?? '') as { address?: string; geo?: object };
  return {
    '@type': 'Place',
    name: t.name,
    address: address ?? { '@type': 'PostalAddress', addressLocality: t.city, addressRegion: 'CA', addressCountry: 'US' },
    ...(geo && { geo }),
  };
}
