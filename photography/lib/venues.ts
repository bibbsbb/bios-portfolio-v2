import photos from '@/content/venues.json';
import { coverOf } from '@/lib/content';
import type { Guide } from '@/lib/guides';
import { story } from '@/lib/places';
import type { Photo } from '@/lib/site';

export const AREAS = ['Palos Verdes, Redondo Beach and Long Beach', 'Los Angeles and Pasadena', 'Malibu and the west side', 'Orange County', 'Further out'] as const;
type Area = (typeof AREAS)[number];

/** `near` picks the two venues shown at the end: pages here or wedding stories. */
type Venue = Guide & { title: string; place: string; area: Area; near: [string, string] };

export const venuePhoto = (name: keyof typeof photos): Photo => photos[name];
export const venueHref = (slug: string) => `/wedding-venues/${slug}/`;

const published = '2026-12-22';
const ask = { label: 'Ask about your date', href: '/contact/#wedding' };

const CHURCH = 'https://www.ncpve.org/weddings';
const CHURCH_FAQ = 'https://www.ncpve.org/wedding-faq';
const NORRIS = 'https://palosverdesperformingarts.com/pavilion-rentals';
export const LIBRARY = 'https://redondobeachhistoriclibrary.com/venue/';
const LIBRARY_FAQ = 'https://redondobeachhistoriclibrary.com/frequently-asked-questions';
const BAY = 'https://www.belairbayclub.com/weddings';
const ARBORETUM = 'https://arboretum.org/rentals-2/weddings/';
const ARBORETUM_PHOTOS = 'https://arboretum.org/portrait-photograph/';
const GREYSTONE = 'https://beverlyhills.org/465/Weddings';
const GREYSTONE_FAQ = 'https://www.beverlyhills.org/faq.aspx?TID=34';
const GREYSTONE_PHOTOS =
  'https://www.beverlyhills.org/departments/communityservices/cityparks/greystonemansiongardens/youreventatgreystone/noncommercialphotography';
const LANGHAM = 'https://www.langhamhotels.com/en/the-langham/los-angeles/events/weddings/';
const CALAMIGOS = 'https://www.calamigosevents.com/weddings';
const REDWOOD = 'https://www.calamigosevents.com/venues/the-redwood-room';
const PAVILION = 'https://www.calamigosevents.com/venues/the-pavilion';
const SADDLEROCK = 'https://www.saddlerock-ranch.com/weddings-and-events';
const FRANCISCAN = 'https://www.franciscangardens.com/faq/';
const LOMAS = 'https://rancholaslomas.com/faq/';
const SURF = 'https://www.surfandsandresort.com/wedding-venues';
const HERITAGE = 'https://heritagemuseumoc.org/weddings/';
const HILTON = 'https://www.hilton.com/en/hotels/sbafphh-hilton-santa-barbara-beachfront-resort/weddings/';
const ALEXANDRIA = 'https://www.alexandriaballrooms.com/';
const ALEXANDRIA_FAQ = 'https://www.alexandriaballrooms.com/about-3';

// Only venues Brandon has photographed a wedding at, with photos from those weddings. Guest numbers and
// rules were read on each venue's own site in December 2026. Check them again each year, say
// nothing the photos or those sites do not show, and never copy a page and swap the name.
export const venues: Venue[] = [
  {
    slug: 'neighborhood-church-palos-verdes',
    name: 'The Neighborhood Church',
    title: 'Neighborhood Church Palos Verdes Wedding Photographer',
    place: 'Palos Verdes Estates',
    area: 'Palos Verdes, Redondo Beach and Long Beach',
    line: 'Wedding photographer at the Neighborhood Church, Palos Verdes Estates',
    description:
      'Wedding photos at the Neighborhood Church in Palos Verdes Estates: the ocean terrace, the sanctuary, the photo rules, and a reception at Norris Pavilion.',
    cover: venuePhoto('church-terrace'),
    at: '50% 40%',
    alt: 'A bride on a tiled terrace above the ocean at the Neighborhood Church in Palos Verdes Estates',
    published,
    parts: [
      { p: ['The church is inside a 1920s villa right above the water. You get a long aisle and a pipe organ indoors, then a few steps later you are at a stone rail with the whole bay behind you.'] },
      {
        h: 'The sanctuary',
        p: ['Dark wood, gold walls and organ pipes behind the altar. It is dim, and I like it that way. Your faces stay warm and the white dress is the brightest thing in the room.'],
        photo: venuePhoto('church-aisle'),
        alt: 'A bride and groom at the altar in front of tall organ pipes, seen from the back of the church',
      },
      { photo: venuePhoto('church-door'), alt: 'A bride and groom in silhouette in the arched doorway of the church, in black and white' },
      {
        h: 'The terrace and the arches',
        p: ['The terrace gives you the coast in one direction and the villa in the other. The covered walk beside it is white and open on one side, so the light is soft there at noon, when the terrace is harsh.'],
        photo: venuePhoto('church-coast'),
        alt: 'The red tile terrace of the church, with the Palos Verdes coast curving away below it',
      },
      { photo: venuePhoto('church-arches'), alt: 'A bride standing under a row of white arches' },
      { photo: venuePhoto('church-patio'), alt: 'A bride and groom holding hands on a stone patio above the surf, in black and white' },
      {
        h: 'Times and guests',
        rows: [
          ['Sanctuary', 'Up to 300 seated'],
          ['Saturday ceremonies', '10am, 1pm or 4pm'],
          ['Reception here', 'Only after the 4pm ceremony, for about 100'],
          ['Outdoor ceremony', '30 guests or fewer'],
        ],
        p: [['The church lists these on its wedding pages. Ask them to confirm before you book.', [['its wedding pages', CHURCH]]]],
      },
      {
        h: 'A bigger reception, up the hill',
        p: [
          [
            'One couple I photographed married here and had dinner at the Norris Pavilion in Rolling Hills Estates. The ballroom has red wood walls and takes up to 220 seated. It is dark at night, so plan for some extra light on the dance floor.',
            [['the Norris Pavilion', NORRIS]],
          ],
        ],
        photo: venuePhoto('norris-room'),
        alt: 'Round tables with navy linens in a red wood ballroom with a glass chandelier',
      },
    ],
    questions: [
      {
        q: 'Can we take wedding photos here if we marry somewhere else?',
        a: ['No. The church keeps photos in wedding clothes for couples who marry there. You can book an outdoor engagement session on a Tuesday, Wednesday or Thursday.', [['The church keeps photos', CHURCH_FAQ]]],
      },
      { q: 'Can the photographer move around during the ceremony?', a: 'No. The Wedding Director gives us a spot and we stay in it. I bring a long lens and work from there.' },
    ],
    near: ['la-venta-inn-wedding', 'redondo-beach-historic-library'],
    gallery: { label: 'More about photos in Palos Verdes', href: '/palos-verdes-photographer/' },
    ask,
  },
  {
    slug: 'redondo-beach-historic-library',
    name: 'Redondo Beach Historic Library',
    title: 'Redondo Beach Historic Library Wedding Photographer',
    place: 'Redondo Beach',
    area: 'Palos Verdes, Redondo Beach and Long Beach',
    line: 'Wedding photographer at the Redondo Beach Historic Library',
    description:
      'Wedding photos at the Redondo Beach Historic Library: the lawn, the giant tree, sunset over the pier, guest numbers, and what changed with the renovation.',
    cover: venuePhoto('library-sunset'),
    alt: 'A bride and groom in silhouette at sunset in Veterans Park, with the Redondo Beach pier behind them',
    published,
    parts: [
      { p: ['White walls, a red roof and a park that ends at the ocean. I have photographed two weddings here, one under gray clouds and one with a red sunset, and the park was good for both.'] },
      { photo: venuePhoto('library-front'), alt: 'The front of the Redondo Beach Historic Library, with white walls and a red tile roof' },
      {
        h: 'The ceremony on the grass',
        p: ['One couple married on the open lawn, and one married under the trees with the water behind them. I like the trees on a clear day, because the shade covers both of you.'],
        photo: venuePhoto('library-ceremony'),
        alt: 'A wedding ceremony on the lawn under a wide green tree, with the ocean behind',
      },
      { photo: venuePhoto('library-lawn'), alt: 'Rows of guests on the lawn beside the white library, under a gray sky' },
      {
        h: 'The big tree and the park',
        p: ['One tree beside the building has roots taller than your knees. It makes the two of you look tiny, which I love. From there the open grass and the pier are a short walk.'],
        photo: venuePhoto('library-fig'),
        alt: 'A bride and groom standing small between the huge roots of an old tree beside the library',
      },
      { photo: venuePhoto('library-park'), alt: 'A bride and groom with drinks on the grass, the library behind them' },
      {
        h: 'Inside, and after dark',
        p: ['These photos are from before the 2026 renovation, so the rooms may look different now. The tall windows and the arches are what I would use again.'],
        photo: venuePhoto('library-dance'),
        alt: 'Two couples dancing on a wood floor inside the library, under a wide arch',
      },
      { photo: venuePhoto('library-sparklers'), alt: 'A bride and groom kissing at night between two lines of guests with sparklers' },
      {
        h: 'Times and guests',
        rows: [
          ['North Lawn', 'Up to 345 guests'],
          ['West Lawn', 'A ceremony-only package for 100, from 2pm'],
          ['Inside', 'Grand Hall, mezzanine and two rooms to get ready in'],
          ['Music', 'Amplified music stops at 10pm'],
        ],
        p: [['The library lists these on its site. You can bring your own photographer.', [['on its site', LIBRARY], ['bring your own photographer', LIBRARY_FAQ]]]],
      },
    ],
    questions: [
      { q: 'Is the Historic Library open for weddings again?', a: ['Yes. Its site said it was open and giving tours when I checked in December 2026, with a new team running it.', [['Its site', 'https://redondobeachhistoriclibrary.com/']]] },
      { q: 'When should we take the sunset photos?', a: ['Leave the party about 25 minutes before sunset and come back when it is down. You can look up the time for your date in the timeline guide.', [['the timeline guide', '/guides/wedding-day-photo-timeline/']]] },
    ],
    near: ['neighborhood-church-palos-verdes', 'la-venta-inn-wedding'],
    gallery: { label: 'More places for photos in Redondo Beach', href: '/photoshoot-locations/redondo-beach-harbor/' },
    ask,
  },
  {
    slug: 'alexandria-ballrooms',
    name: 'The Alexandria Ballrooms',
    title: 'Alexandria Ballrooms Wedding Photographer',
    place: 'Downtown Los Angeles',
    area: 'Los Angeles and Pasadena',
    line: 'Wedding photographer at the Alexandria Ballrooms, Downtown Los Angeles',
    description:
      'Wedding photos at the Alexandria Ballrooms in downtown Los Angeles: the staircase, tall windows, the glass ceiling in the Palm Court, and guest numbers.',
    cover: venuePhoto('alexandria-window'),
    alt: 'A bride and groom facing each other in front of a tall window in a wood-paneled ballroom',
    published,
    parts: [
      { p: ['If you want a wedding that looks like an old film, start here. Everything happens inside, so the weather and the sunset don’t matter much.'] },
      {
        h: 'The windows',
        p: ['The tall windows do the work. Put the two of you beside the glass, turn off the lamps, and you have a portrait. It is a good place for a first look, because it is private.'],
        photo: venuePhoto('alexandria-light'),
        alt: 'A bride with white flowers and a groom in a tuxedo beside a tall window',
      },
      {
        h: 'The staircase',
        p: ['Look down it and you get a spiral of dark rail and a white dress. Stand at the bottom and you get the train on every step. Give it ten minutes and one person to help with the dress.'],
        photo: venuePhoto('alexandria-stairs'),
        alt: 'A bride and groom on a dark staircase with an iron rail, the train spread down the steps',
      },
      { photo: venuePhoto('alexandria-stairs-bw'), alt: 'Looking down a square staircase at a bride in a wide white dress, in black and white' },
      {
        h: 'The rooms',
        p: ['Each room has its own color. One is gold with a huge chandelier. The Palm Court is pale, with colored glass in the ceiling. There is also an empty floor of raw wood and dark columns, and it is worth asking to see.'],
        photo: venuePhoto('alexandria-ceremony'),
        alt: 'A ceremony in a gold ballroom under a large crystal chandelier',
      },
      { photo: venuePhoto('alexandria-loft'), alt: 'A bride and groom holding each other in a large empty room with dark columns and a wood floor' },
      { photo: venuePhoto('alexandria-room'), alt: 'White tables under chandeliers and a colored glass ceiling' },
      {
        h: 'Times and guests',
        rows: [
          ['Palm Court', '260 seated or 500 standing'],
          ['King Edward', '200 seated or 400 standing'],
          ['End time', '1am on Friday and Saturday, midnight other nights'],
          ['Vendors', 'Bring your own, if they are licensed and insured'],
        ],
        p: [['The venue lists these on its site and its questions page.', [['on its site', ALEXANDRIA], ['its questions page', ALEXANDRIA_FAQ]]]],
      },
    ],
    questions: [
      { q: 'Is it too dark for photos?', a: 'By the windows, no. For the evening I bring my own light and bounce it, so the gold on the walls still shows.' },
      { q: 'Can we take photos outside too?', a: ['Yes. Downtown has good streets close by, and I keep a page on where to go.', [['a page on where to go', '/photoshoot-locations/downtown-los-angeles/']]] },
    ],
    near: ['greystone-mansion', 'millwick-wedding-venue'],
    ask,
  },
  {
    slug: 'greystone-mansion',
    name: 'Greystone Mansion',
    title: 'Greystone Mansion Wedding Photographer',
    place: 'Beverly Hills',
    area: 'Los Angeles and Pasadena',
    line: 'Wedding photographer at Greystone Mansion, Beverly Hills',
    description:
      'Greystone Mansion wedding photos in Beverly Hills: the stone staircase, the cypress walk, the courtyards, guest limits, and the rules for engagement photos.',
    cover: venuePhoto('greystone-stairs'),
    alt: 'A bride and groom on a curved stone staircase at Greystone Mansion',
    published,
    parts: [
      { p: ['Greystone is a stone mansion with gardens on several levels, and the city of Beverly Hills owns it. You can walk for an hour and never repeat a background.'] },
      {
        h: 'Start with the stairs',
        p: ['The curved staircase is the photo people come for. It has a rail on both sides that leads straight to you, and it works in color or black and white.'],
        photo: venuePhoto('greystone-stairs-bw'),
        alt: 'A bride and groom walking down curved stone stairs, in black and white',
      },
      {
        h: 'Then the gardens',
        p: ['The cypress walk is narrow and shaded, so I use it when the sun is high. The lawn below the wall is the opposite: wide, quiet and good for one small figure in a lot of green.'],
        photo: venuePhoto('greystone-cypress'),
        alt: 'A bride and groom holding hands between two rows of tall cypress trees',
      },
      { photo: venuePhoto('greystone-hedge'), alt: 'A bride and groom walking along a hedge below a stone wall and big trees' },
      { photo: venuePhoto('greystone-path'), alt: 'A bride and groom close together on a path through long grass' },
      {
        h: 'Ceremony and dinner',
        p: ['The ceremony is in the Formal Garden, drinks are in the West Courtyard and dinner is in the Inner Courtyard, with the house on three sides. Pale stone bounces the light back, so faces look good there late in the day.'],
        photo: venuePhoto('greystone-garden'),
        alt: 'The Formal Garden set for a ceremony, with white flowers and petals down a long path',
      },
      { photo: venuePhoto('greystone-dinner'), alt: 'Guests at dinner in a stone courtyard with the mansion around them' },
      { photo: venuePhoto('greystone-windows'), alt: 'A bride and groom kissing in front of three tall arched windows' },
      {
        h: 'Times and guests',
        rows: [
          ['Reception', 'Up to 150, counting the wedding party'],
          ['Ceremony only', 'Up to 250'],
          ['End time', 'Outdoor events finish at 9pm'],
          ['Photos', 'The wedding party can use the grounds'],
        ],
        p: [['These come from the city’s wedding page and its questions page, in December 2026.', [['wedding page', GREYSTONE], ['questions page', GREYSTONE_FAQ]]]],
      },
    ],
    questions: [
      {
        q: 'Can we take engagement photos at Greystone?',
        a: ['Yes, with a permit from the city. It covers the outside only, for six people at most, and that number includes me. Permits open two weeks ahead, and the fee is on the city’s photography page.', [['the city’s photography page', GREYSTONE_PHOTOS]]],
      },
      { q: 'How long do we need for portraits?', a: 'Forty minutes covers the stairs, the cypress walk and one garden. Do the stairs first, before guests arrive.' },
    ],
    near: ['la-arboretum', 'langham-huntington-pasadena'],
    ask,
  },
  {
    slug: 'la-arboretum',
    name: 'Los Angeles Arboretum',
    title: 'LA Arboretum Wedding Photographer',
    place: 'Arcadia',
    area: 'Los Angeles and Pasadena',
    line: 'Wedding photographer at the Los Angeles Arboretum, Arcadia',
    description:
      'Wedding photos at the Los Angeles Arboretum in Arcadia: the waterfall, the white arbor and mountain light, plus when you can take photos and guest numbers.',
    cover: venuePhoto('arboretum-falls'),
    alt: 'A bride and groom in white holding hands beside a tall waterfall at the Los Angeles Arboretum',
    published,
    parts: [
      {
        p: [
          [
            'The arboretum is big enough that guests can ride a tram across it. In one evening we had a waterfall, a white arbor, palm trees and the San Gabriel Mountains turning pink. See Sydney and Jason’s wedding here, from start to finish.',
            [['Sydney and Jason’s wedding here', '/blog/la-arboretum-wedding/']],
          ],
        ],
      },
      {
        h: 'The waterfall',
        p: ['It sits in deep shade, so it is the best place to be early, while the sun is still high. A white suit and a white dress both glow against the dark rock.'],
        photo: venuePhoto('arboretum-shade'),
        alt: 'A groom holding a bride beside a dark rock wall and falling water',
      },
      {
        h: 'The white arbor',
        p: ['Sydney and Jason married in front of a long white arbor covered in green and pink roses, with palms behind it. Once the guests had left for the party, we had the rows of empty chairs to ourselves.'],
        photo: venuePhoto('arboretum-pergola'),
        alt: 'A bride and groom kissing in front of empty white chairs and a white arbor',
      },
      { photo: venuePhoto('arboretum-ceremony'), alt: 'A wedding ceremony under a white arbor, seen from behind the guests' },
      {
        h: 'The mountains, last',
        p: ['Save the open lawn for the end. The mountains catch the last color, and it is a quiet place to read private vows. Ask the arboretum first if you can be out there after 4:30pm.'],
        photo: venuePhoto('arboretum-vows'),
        alt: 'A bride and groom reading vows on a lawn with mountains behind them',
      },
      { photo: venuePhoto('arboretum-veil'), alt: 'A bride and groom under a veil at dusk, with mountains behind them' },
      { photo: venuePhoto('arboretum-dance'), alt: 'A bride dancing with an older man on an outdoor wood floor under string lights' },
      {
        h: 'Times and guests',
        rows: [
          ['Waterfall or Queen Anne Lawn', 'Suits 200 or more. Ask for the limit'],
          ['Rose Garden or Celebration Garden', 'Up to 150'],
          ['Ayres Hall, indoors', 'Up to 300'],
        ],
        p: [['The arboretum lists the spaces on its wedding page. Ask for the start time and when the music ends.', [['its wedding page', ARBORETUM]]]],
      },
    ],
    questions: [
      { q: 'When can we take photos on the wedding day?', a: 'Ask for the current photo hours. In the 2022 rules you could take photos anywhere until 4:30pm, and then only in the area you rented. So we do the far places first.' },
      { q: 'Can we take engagement photos there?', a: ['Yes. You buy a portrait permit online before you go. It was $75 in December 2026.', [['a portrait permit online', ARBORETUM_PHOTOS]]] },
    ],
    near: ['langham-huntington-pasadena', 'greystone-mansion'],
    ask,
  },
  {
    slug: 'langham-huntington-pasadena',
    name: 'The Langham Huntington',
    title: 'Langham Huntington Pasadena Wedding Photographer',
    place: 'Pasadena',
    area: 'Los Angeles and Pasadena',
    line: 'Wedding photographer at the Langham Huntington, Pasadena',
    description:
      'Wedding photos at the Langham Huntington in Pasadena: the Horseshoe Garden ceremony, the Japanese Garden, the gold ballroom, and how to plan the light.',
    cover: venuePhoto('langham-lawn'),
    alt: 'White chairs and petals on the lawn in front of the Langham Huntington hotel in Pasadena',
    published,
    parts: [
      { p: ['Everyone can sleep, get ready, marry and dance here without a car. That gives you back an hour, and I would spend it in the garden.'] },
      {
        h: 'The ceremony on the lawn',
        p: ['You walk down the steps with the whole hotel behind you. I stand at the far end for that, so the building fills the frame. Late in the day the hotel turns gold.'],
        photo: venuePhoto('langham-ceremony'),
        alt: 'A wedding ceremony at the foot of the hotel steps, with the building lit gold',
      },
      { photo: venuePhoto('langham-aisle'), alt: 'A bride and groom laughing up the aisle in front of the hotel, in black and white' },
      {
        h: 'The Japanese Garden',
        p: ['A red bridge, a winding path and old trees. There is plenty of shade, and it feels far from the hotel. It is a good place for a first look.'],
        photo: venuePhoto('langham-garden'),
        alt: 'A bride touching the groom’s shoulder at a first look in the garden',
      },
      { photo: venuePhoto('langham-blossom'), alt: 'A bride and groom under a tree in pale pink blossom' },
      { photo: venuePhoto('langham-path'), alt: 'A bride and groom walking away down a garden path in the sun' },
      {
        h: 'The ballroom',
        p: ['The room in these photos has a curved ceiling and gold walls. Keep the lamps warm and ask the band or DJ to go easy on colored lights during the first dance.'],
        photo: venuePhoto('langham-dance'),
        alt: 'A bride and groom dancing alone on a wood floor under a curved gold ceiling',
      },
      { photo: venuePhoto('langham-room'), alt: 'Long tables set for dinner under chandeliers in a gold ballroom' },
      {
        h: 'Guests',
        rows: [
          ['Places to marry', 'Six, indoors and out'],
          ['Horseshoe Garden', 'Up to 600 for dinner'],
          ['Largest ballroom', 'Up to 1,000'],
        ],
        p: [['The hotel lists these on its wedding page. Ask them which rooms are free together, and what time the music ends.', [['its wedding page', LANGHAM]]]],
      },
    ],
    questions: [
      { q: 'Can we have a small wedding there?', a: 'The hotel offers the Japanese Garden for small ceremonies. Ask for that one by name.' },
      { q: 'Where else can we take photos in Pasadena?', a: ['City Hall is a short drive, and I have a page on its light and rules.', [['a page on its light and rules', '/photoshoot-locations/pasadena-city-hall/']]] },
    ],
    near: ['la-arboretum', 'alexandria-ballrooms'],
    ask,
  },
  {
    slug: 'bel-air-bay-club',
    name: 'Bel-Air Bay Club',
    title: 'Bel-Air Bay Club Wedding Photographer',
    place: 'Pacific Palisades',
    area: 'Malibu and the west side',
    line: 'Wedding photographer at the Bel-Air Bay Club, Pacific Palisades',
    description:
      'Bel-Air Bay Club wedding photos in Pacific Palisades: the ocean lawn, the stone stairs, golden hour on the terrace, guest numbers, and what to ask the club.',
    cover: venuePhoto('bay-above'),
    alt: 'A bride and groom walking back up the aisle on a wide green lawn above the ocean, seen from above',
    published,
    parts: [
      { p: ['The lawn runs straight to the sea, with a palm on each side of the arch. It needs very little decoration.'] },
      {
        h: 'The lawn',
        p: ['Ask the club if I can shoot from the balcony for a few minutes during the ceremony. From above you can see the shape of the whole crowd, the hedge and the water, and it is the one photo a guest cannot take.'],
        photo: venuePhoto('bay-aisle'),
        alt: 'White chairs and pink flowers leading to a round flower arch between two palms, with the ocean behind',
      },
      { photo: venuePhoto('bay-arch'), alt: 'A bride and groom walking under crossed sabers after the ceremony' },
      { photo: venuePhoto('bay-palms'), alt: 'A bride and groom close together under palm trees, with the ocean behind them' },
      {
        h: 'The stone wall and the stairs',
        p: ['The side of the house is rough golden stone with an iron stair. In the last hour the sun hits it directly and it lights your faces from the front. It is warmer than anything on the grass.'],
        photo: venuePhoto('bay-stone'),
        alt: 'A groom kissing a bride’s temple against a golden stone wall in late sun',
      },
      { photo: venuePhoto('bay-stairs'), alt: 'A bride and groom on an iron staircase on the side of a stone house, the ocean to the right' },
      { photo: venuePhoto('bay-terrace'), alt: 'A bride in a long veil on a brick terrace above the ocean' },
      {
        h: 'The courtyard and the party',
        p: ['Drinks are in a white courtyard with a bell tower and string lights. Then the dancing moves inside.'],
        photo: venuePhoto('bay-courtyard'),
        alt: 'Guests in bright dresses in a white courtyard with string lights',
      },
      { photo: venuePhoto('bay-party'), alt: 'The couple with their arms in the air in front of the DJ, with sparks on both sides' },
      {
        h: 'Guests',
        rows: [
          ['Smallest wedding', '75 guests'],
          ['Usual floor plans', '75 to 275'],
          ['If it rains', 'A plan for moving indoors is included'],
          ['Other weddings that day', 'One event at a time'],
        ],
        p: [['The club lists these on its wedding page.', [['its wedding page', BAY]]]],
      },
    ],
    questions: [
      { q: 'Is the Bel-Air Bay Club taking weddings after the 2025 fire?', a: ['Its site was offering weddings when I checked in December 2026. Ask the club about the roads and the area around it.', [['Its site', BAY]]] },
      { q: 'What time should the ceremony start?', a: 'About two hours before sunset. That leaves time for family photos, and then the stone wall when the light is best.' },
    ],
    near: ['the-adamson-house-wedding', 'calamigos-ranch'],
    ask,
  },
  {
    slug: 'calamigos-ranch',
    name: 'Calamigos Ranch',
    title: 'Calamigos Ranch Wedding Photographer',
    place: 'Malibu',
    area: 'Malibu and the west side',
    line: 'Wedding photographer at Calamigos Ranch, Malibu',
    description:
      'I started my wedding career at Calamigos Ranch in Malibu. See photos from the Redwood Room, the Pavilion, the vines and the Ferris wheel, with light tips.',
    cover: venuePhoto('calamigos-falls'),
    alt: 'A bride and groom kissing on a lawn in front of a rock waterfall at Calamigos Ranch',
    published,
    updated: '2026-12-24',
    parts: [
      {
        p: [
          'I started my wedding career at Calamigos Ranch, and I have photographed a lot of weddings here. It is several venues on one ranch, each with its own ceremony site, and they don’t look alike.',
          'These photos come from three weddings in two of those spaces, the Redwood Room and the Pavilion, and from the grounds around them. When you tour, ask which space you are standing in. The light and the backdrop change with each one.',
        ],
      },
      {
        h: 'The five wedding spaces on the ranch',
        rows: [
          ['The Redwood Room', 'Up to 250 guests. A lawn with a white arbor, and a white hall with tall windows'],
          ['The Pavilion', 'Up to 500 guests. The ceremony is under a wide old oak'],
          ['The Oak Room', 'Up to 160 guests. A stone waterfall and a pond'],
          ['The Vineyards', 'Up to 250 guests. Outdoors, beside the vines'],
          ['The Birchwood Room', 'Up to 120 guests. A stone waterfall under oak trees'],
        ],
      },
      { p: [['The guest numbers are the ranch’s own, from its website in December 2026.', [['its website', CALAMIGOS]]]] },
      {
        h: 'The Redwood Room',
        p: [['The Redwood Room has a lawn with a white wooden arbor at one end and a rock waterfall close by. Tall trees shade much of it, with patches of sun coming through.', [['the Redwood Room', REDWOOD]]]],
        photo: venuePhoto('calamigos-lawn'),
        alt: 'Rows of white chairs on the Redwood Room lawn at Calamigos Ranch, facing a white wooden arbor',
      },
      { photo: venuePhoto('calamigos-bridge'), alt: 'A bride and groom on a wooden bridge under tall trees' },
      {
        p: ['The hall is white with wood beams and tall windows, so there is still daylight on the first dance if you start early.'],
        photo: venuePhoto('calamigos-hall'),
        alt: 'A first dance in the Redwood Room, a white hall with wood beams and tall windows',
      },
      {
        h: 'The Pavilion',
        p: [['At the Pavilion a brick aisle leads to a wide old oak, with ivy on the stone walls and lights hanging from the branches.', [['the Pavilion', PAVILION]]]],
        photo: venuePhoto('calamigos-vows'),
        alt: 'A couple kissing under a huge oak at the Pavilion, Calamigos Ranch, with their wedding party on both sides',
      },
      { photo: venuePhoto('calamigos-oak'), alt: 'White chairs and a white aisle under the long branch of an old oak' },
      { photo: venuePhoto('calamigos-ivy'), alt: 'A couple exchanging vows in front of a stone wall covered in ivy' },
      { photo: venuePhoto('calamigos-tent'), alt: 'Round tables set for dinner under a draped ceiling, a chandelier and small lights' },
      {
        h: 'Around the ranch',
        p: ['The best portraits are often a short walk from the ceremony: the vines, a path between clipped trees, the long drive with branches meeting overhead. Leave half an hour for it, and ask the ranch if you can use the grounds outside the space you rent.'],
        photo: venuePhoto('calamigos-vines'),
        alt: 'A bride and groom kissing between rows of grapevines',
      },
      { photo: venuePhoto('calamigos-path'), alt: 'A bride and groom walking hand in hand between round clipped trees and lavender' },
      { photo: venuePhoto('calamigos-drive'), alt: 'A bride and groom on a long drive, the trees meeting over their heads' },
      { photo: venuePhoto('calamigos-arbor'), alt: 'A chandelier hanging in a tunnel of green branches' },
      {
        h: 'The Ferris wheel and the lights',
        p: ['Yes, there is a Ferris wheel. Give it five minutes. After sunset, stand close to the string lights and let them blur.'],
        photo: venuePhoto('calamigos-wheel'),
        alt: 'A bride and groom kissing in front of a small Ferris wheel',
      },
      { photo: venuePhoto('calamigos-lights'), alt: 'A couple close together at dusk with string lights glowing beside them' },
      { photo: venuePhoto('calamigos-exit'), alt: 'A bride and groom leaving under an arch of lights while guests hold sparklers, in black and white' },
      {
        h: 'Good to know',
        list: ['The ranch says each ceremony site has an indoor hall with a fireplace beside it. If you are looking at the Vineyards, ask where that hall is.', 'Dressing rooms open two hours before the ceremony, so do hair and makeup somewhere else.', 'Bring a wrap. The hills get cold after dark.'],
        p: [['The first two are from the ranch’s wedding page, December 2026.', [['wedding page', CALAMIGOS]]]],
      },
    ],
    questions: [
      { q: 'Have you photographed weddings at Calamigos Ranch before?', a: 'Yes, many. The ones on this page were in the Redwood Room and the Pavilion.' },
      { q: 'Which part of Calamigos is best for photos?', a: 'The Pavilion’s oak for the ceremony, the vines and the trees by the Redwood Room for portraits.' },
      { q: 'Is there a sunset view?', a: 'Not one I would count on. The trees and hills hide the sun early, so plan portraits about two hours before the listed sunset.' },
    ],
    near: ['saddlerock-ranch', 'the-adamson-house-wedding'],
    ask,
  },
  {
    slug: 'saddlerock-ranch',
    name: 'Saddlerock Ranch',
    title: 'Saddlerock Ranch Wedding Photographer',
    place: 'Malibu',
    area: 'Malibu and the west side',
    line: 'Wedding photographer at Saddlerock Ranch, Malibu',
    description:
      'Saddlerock Ranch wedding photos in the Malibu hills: a hilltop vineyard ceremony, golden hour portraits, dinner under string lights, and guest numbers.',
    cover: venuePhoto('saddlerock-ceremony'),
    alt: 'A hilltop wedding ceremony at Saddlerock Ranch with mountains and rocks behind it',
    published,
    parts: [
      { p: ['Everything here is outdoors, and the hills are in every photo. If you want a big sky and no walls, look at this one.'] },
      {
        h: 'The hilltop',
        p: ['There is no shade up there in the afternoon. Put water at the seats and turn the chairs so the sun is behind the guests or to one side, never in their eyes.'],
        photo: venuePhoto('saddlerock-aisle'),
        alt: 'A grass aisle with white flowers and a cloth-draped arch under a wide blue sky',
      },
      {
        h: 'The last hour',
        p: ['This is the reason to be here. The sun comes low across the vines and puts a gold edge on everything. Leave the party for fifteen minutes. That is enough.'],
        photo: venuePhoto('saddlerock-gold'),
        alt: 'A bride and groom kissing by a fence as the sun drops behind the hills',
      },
      { photo: venuePhoto('saddlerock-bw'), alt: 'A bride and groom kissing in front of dark hills, in black and white' },
      { photo: venuePhoto('saddlerock-hills'), alt: 'A bride and groom embracing on a dirt overlook with hills behind them' },
      {
        h: 'Stone and shade',
        p: ['Down from the hill there is a stone building under big trees. Use it for family photos while the sun is still strong.'],
        photo: venuePhoto('saddlerock-stone'),
        alt: 'A bride and groom in the shade in front of a stone building with a tile roof',
      },
      { photo: venuePhoto('saddlerock-table'), alt: 'A long dinner table under an olive tree, with a rocky peak in the distance' },
      { photo: venuePhoto('saddlerock-night'), alt: 'Guests at a candlelit table outdoors under string lights' },
      {
        h: 'Guests',
        rows: [
          ['Vineyard, on the hilltop', 'Up to 150'],
          ['Camp Cabernet', 'Up to 400'],
          ['Main Lawn', 'Up to 500'],
        ],
        p: [['The ranch lists these on its wedding page.', [['its wedding page', SADDLEROCK]]]],
      },
    ],
    questions: [
      { q: 'What if it rains?', a: 'The spaces are all outdoors, so ask the ranch about a tent, what it costs and how late you can decide.' },
      { q: 'Is it hot?', a: 'It can be, from summer into early fall. A later ceremony is easier on your guests and better for photos.' },
    ],
    near: ['calamigos-ranch', 'quail-ranch-wedding-simi-valley'],
    ask,
  },
  {
    slug: 'surf-and-sand-laguna-beach',
    name: 'Surf & Sand Resort',
    title: 'Surf and Sand Laguna Beach Wedding Photographer',
    place: 'Laguna Beach',
    area: 'Orange County',
    line: 'Wedding photographer at Surf & Sand Resort, Laguna Beach',
    description:
      'Surf & Sand Resort wedding photos in Laguna Beach: a ceremony over the ocean, golden hour on the sand, terrace sizes, and tips for wind and bright sun.',
    cover: venuePhoto('surf-gold'),
    alt: 'A bride and groom kissing on the sand at Laguna Beach in low gold sun',
    published,
    parts: [
      { p: ['You marry above the water and take your portraits on the beach right below. There is no driving, and nobody loses the light.'] },
      {
        h: 'The terrace',
        p: ['Behind you there is only ocean. It is very bright, so bring sunglasses for the front rows and keep the flowers simple. Tall grasses worked well here because they move with the wind.'],
        photo: venuePhoto('surf-aisle'),
        alt: 'Wooden chairs and petals on a terrace, with tall dried grasses at the end and the ocean behind',
      },
      { photo: venuePhoto('surf-ceremony'), alt: 'A bride and groom kissing on the terrace in front of their guests, with bright sea behind them' },
      {
        h: 'The sand',
        p: ['Go down about 45 minutes before sunset. The sun sits right on the water and comes through the veil. Take your shoes off and let the hem get wet. It will show in the photos only as movement.'],
        photo: venuePhoto('surf-veil'),
        alt: 'A close kiss under a veil with the sun shining through it',
      },
      { photo: venuePhoto('surf-walk'), alt: 'A bride and groom walking along the wet sand, in black and white' },
      { photo: venuePhoto('surf-palms'), alt: 'A bride and groom on the beach with palms and houses on the cliff behind them' },
      {
        h: 'Times and guests',
        rows: [
          ['Catalina Terrace', 'Up to 180 for a ceremony'],
          ['Pacific Terrace', 'Up to 80'],
          ['Laguna Ballroom', 'Up to 180'],
          ['End time', 'Music ends at midnight'],
        ],
        p: [['The resort lists these on its venues page.', [['its venues page', SURF]]]],
      },
    ],
    questions: [
      { q: 'Will other people be on the beach?', a: 'Yes, it is a public beach. We walk a little way along it, and I shoot toward the water so there is only ocean behind you.' },
      { q: 'What about the wind?', a: 'Expect some. Pin the veil well, weigh down the paper on the tables, and ask for microphones with a wind cover.' },
    ],
    near: ['franciscan-gardens', 'rancho-las-lomas'],
    ask,
  },
  {
    slug: 'franciscan-gardens',
    name: 'Franciscan Gardens',
    title: 'Franciscan Gardens Wedding Photographer',
    place: 'San Juan Capistrano',
    area: 'Orange County',
    line: 'Wedding photographer at Franciscan Gardens, San Juan Capistrano',
    description:
      'Franciscan Gardens wedding photos in San Juan Capistrano: the green courtyard, portraits at the mission ruins, a brick ballroom, guest numbers and end times.',
    cover: venuePhoto('franciscan-ivy'),
    at: '50% 70%',
    alt: 'A ceremony in a courtyard surrounded by tall green walls at Franciscan Gardens',
    published,
    parts: [
      { p: ['The courtyard has walls of green on every side, so it feels hidden even though you are in the middle of town.'] },
      {
        h: 'The courtyard',
        p: ['The green walls make deep shade and keep the background clean. Bright clothes look wonderful against them. Two big wooden doors open at the back, which gives you a real entrance.'],
        photo: venuePhoto('franciscan-exit'),
        alt: 'A bride and groom walking up the aisle past clapping guests, green walls behind them',
      },
      { photo: venuePhoto('franciscan-sari'), alt: 'A couple in the doorway of the courtyard at night, one in a red sari, under string lights' },
      {
        h: 'Portraits at the mission',
        p: [
          'The couple I photographed took their portraits at Mission San Juan Capistrano. The old walls are the color of sand and they reflect soft light from every side.',
          'The mission is a separate place with its own rules and fees for photos, so ask them early.',
        ],
        photo: venuePhoto('franciscan-arcade'),
        alt: 'A bride and groom close together under the long arches of the mission',
      },
      { photo: venuePhoto('franciscan-ruins'), alt: 'A bride and groom standing small in front of the high stone walls of the mission ruins' },
      { photo: venuePhoto('franciscan-bells'), alt: 'A bride and groom below the mission bells' },
      { photo: venuePhoto('franciscan-arch'), alt: 'A bride looking down at pink flowers under a brick arch' },
      {
        h: 'The ballroom',
        p: ['Brick walls, white columns and a wood floor. It is also where the ceremony goes if it rains.'],
        photo: venuePhoto('franciscan-dance'),
        alt: 'A bride and groom dancing on a wood floor in a brick ballroom with guests around them',
      },
      {
        h: 'Times and guests',
        rows: [
          ['Courtyard', 'Up to 200'],
          ['Ballroom', '180 seated or 200 standing'],
          ['Your time there', 'Six hours for the event, with vendors from 10am'],
          ['End time', 'Midnight, indoors and out'],
        ],
        p: [['The venue lists these on its questions page. It also asks photographers for proof of insurance.', [['its questions page', FRANCISCAN]]]],
      },
    ],
    questions: [
      { q: 'Do we have time for the mission on the day?', a: 'Yes, if you see each other before the ceremony. Allow an hour, counting the walk and the check-in.' },
      { q: 'Can we have two outfits?', a: 'Please do. Change after the ceremony and give me five minutes in the courtyard once the string lights are on.' },
    ],
    near: ['rancho-las-lomas', 'surf-and-sand-laguna-beach'],
    ask,
  },
  {
    slug: 'rancho-las-lomas',
    name: 'Rancho Las Lomas',
    title: 'Rancho Las Lomas Wedding Photographer',
    place: 'Silverado',
    area: 'Orange County',
    line: 'Wedding photographer at Rancho Las Lomas, Silverado',
    description:
      'Rancho Las Lomas wedding photos in Silverado, Orange County: the tiled stage, the white tower, dancing under string lights, guest numbers and end times.',
    cover: venuePhoto('lomas-arch'),
    alt: 'A bride and groom kissing under an arch of yellow and orange flowers in front of painted tile',
    published,
    parts: [
      { p: ['It looks like a small Spanish village in a canyon. There is color in the tiles, the doors and the window shades, so you can bring strong flowers and they will fit.'] },
      {
        h: 'The ceremony',
        p: ['Chairs face a white stage with a painted tile panel, under a tile roof. The trees around it break up the sun, so check the spots of light at your hour and move the arch a few feet if you need to.'],
        photo: venuePhoto('lomas-ceremony'),
        alt: 'A bride and groom under a flower arch and a tile roof, seen down the aisle',
      },
      { photo: venuePhoto('lomas-chairs'), alt: 'Rows of wooden chairs facing a small white stage among tall trees' },
      {
        h: 'Where to walk',
        p: ['The round white tower with blue shades, the wooden steps under the oaks and the long porch are all close together. Half an hour is plenty for all three.'],
        photo: venuePhoto('lomas-drive'),
        alt: 'A bride and groom holding hands in front of a round white tower with blue window shades',
      },
      { photo: venuePhoto('lomas-steps'), alt: 'A bride and groom on wooden steps under old trees' },
      { photo: venuePhoto('lomas-walk'), alt: 'A bride and groom walking beside a long porch, in black and white' },
      { photo: venuePhoto('lomas-tower'), alt: 'A bride and groom kissing against a white wall with a small balcony' },
      {
        h: 'Dinner under the lights',
        p: ['Dinner and dancing are outside under string lights. Keep them on for the first dance. A dress in motion looks best with those lights and nothing else.'],
        photo: venuePhoto('lomas-dance'),
        alt: 'Two people dancing on a stone floor at night under string lights, a white dress swinging out',
      },
      { photo: venuePhoto('lomas-tables'), alt: 'Round tables with tall gold centerpieces on an outdoor patio at dusk' },
      {
        h: 'Times and guests',
        rows: [
          ['El Teatro', '350 seated, open air'],
          ['La Terraza', '350 seated, outdoors'],
          ['Grand Salon', '200, indoors'],
          ['End time', '10pm outdoors, midnight in the Grand Salon'],
        ],
        p: [['The venue lists these on its questions page. Valet parking is required.', [['its questions page', LOMAS]]]],
      },
    ],
    questions: [
      { q: 'What colors work best there?', a: 'Warm ones. Yellow, orange and deep red stand out against the white walls and the blue tile.' },
      { q: 'Does the sun set early in the canyon?', a: 'Yes, the hills take it before the listed time. Plan portraits for two hours before sunset, not one.' },
    ],
    near: ['franciscan-gardens', 'heritage-museum-of-orange-county'],
    ask,
  },
  {
    slug: 'heritage-museum-of-orange-county',
    name: 'Heritage Museum of Orange County',
    title: 'Heritage Museum of Orange County Wedding Photos',
    place: 'Santa Ana',
    area: 'Orange County',
    line: 'Wedding photographer at the Heritage Museum of Orange County, Santa Ana',
    description:
      'Wedding photos at the Heritage Museum of Orange County in Santa Ana: the 1898 Kellogg House, the orange grove, the gazebo, guest numbers and end times.',
    cover: venuePhoto('heritage-house'),
    alt: 'A bride and groom on the path in front of the white Kellogg House at the Heritage Museum of Orange County',
    published,
    parts: [
      { p: ['A white 1898 house, orange trees and a gazebo, all inside the city. I have photographed two weddings here.'] },
      {
        h: 'The house',
        p: [['The Kellogg House is a Queen Anne Victorian, and you can get ready in it. Take one wide photo from the path with the whole front in it, then go up on the porch where the shade is.', [['Kellogg House', HERITAGE]]]],
      },
      {
        h: 'The orange grove',
        p: ['Go late, when the sun comes sideways between the rows. The leaves turn bright behind you and the fruit shows up as small dots of color. Watch the hem, because the ground is dirt.'],
        photo: venuePhoto('heritage-orange'),
        alt: 'A bride with her hands on the groom’s face between orange trees',
      },
      { photo: venuePhoto('heritage-tree'), alt: 'A bride and groom embracing beside a wide old tree in late sun' },
      {
        h: 'The gazebo and the white arbor',
        p: ['The gazebo sits on the lawn and raises you a little above the guests, so the back row can see. The long white arbor beside it gives you a clean, bright walk in or out.'],
        photo: venuePhoto('heritage-gazebo'),
        alt: 'A couple in a white gazebo with red flowers, in front of their guests',
      },
      { photo: venuePhoto('heritage-arbor'), alt: 'A bride and groom laughing as they walk under a white arbor' },
      { photo: venuePhoto('heritage-arbor-bw'), alt: 'A bride and groom kissing under the arbor, in black and white' },
      { photo: venuePhoto('heritage-dance'), alt: 'A bride dancing with an older relative in the open pavilion at sunset' },
      {
        h: 'Times and guests',
        rows: [
          ['Gazebo and Wedding Lawn', 'Up to 380'],
          ['Pavilion and its lawn', 'Up to 400'],
          ['End time', 'Midnight on Friday and Saturday, 10pm other nights'],
          ['Other weddings that day', 'None. They take one a day'],
        ],
        p: [['The museum lists these on its wedding page.', [['its wedding page', HERITAGE]]]],
      },
    ],
    questions: [
      { q: 'Can we get dressed there?', a: 'Yes, in the Kellogg House. Ask how early you can have it, and bring a steamer.' },
      { q: 'Can we take engagement photos at the museum?', a: 'Ask the museum first. It books professional photography in advance and charges for it.' },
    ],
    near: ['rancho-las-lomas', 'franciscan-gardens'],
    ask,
  },
  {
    slug: 'hilton-santa-barbara-beachfront',
    name: 'Hilton Santa Barbara',
    title: 'Hilton Santa Barbara Beachfront Wedding Photos',
    place: 'Santa Barbara',
    area: 'Further out',
    line: 'Wedding photographer at the Hilton Santa Barbara',
    description:
      'Wedding photos at the Hilton Santa Barbara Beachfront Resort: a ceremony in the open rotunda, palms at sunset, the grand stairs, and tips for the light.',
    cover: venuePhoto('hilton-rotunda'),
    alt: 'A couple kissing in the open round courtyard of the Hilton Santa Barbara, with palms and arches behind them',
    published,
    parts: [
      { p: ['The rotunda is a round courtyard, open to the sky, with arches all the way around. Then you cross the street and there are palms and the ocean.'] },
      {
        h: 'The rotunda',
        p: ['Pale walls and pale tile send the light back up, so nobody has dark eyes even with the sun overhead. Soft colors look right here. This couple used pink petals down the whole aisle.'],
        photo: venuePhoto('hilton-ceremony'),
        alt: 'A ceremony in a round courtyard with arches, palms and an aisle covered in petals',
      },
      { photo: venuePhoto('hilton-bride'), alt: 'A bride with a large bouquet in a covered walk with arched windows' },
      { photo: venuePhoto('hilton-veil'), alt: 'A couple face to face under a white veil' },
      {
        h: 'The stairs',
        p: ['There is a wide staircase that was made for a long veil. Walk up it slowly and don’t look back at me.'],
        photo: venuePhoto('hilton-stairs'),
        alt: 'A couple on a staircase, a long lace veil spread over the steps behind them',
      },
      {
        h: 'The palms at sunset',
        p: ['The grass across the street has a line of very tall palms, and the low sun comes right through them. It is a public park, so we go for the light and keep it short.'],
        photo: venuePhoto('hilton-palms'),
        alt: 'A couple standing small on the grass under very tall palms at sunset',
      },
      { photo: venuePhoto('hilton-lawn'), alt: 'A couple walking hand in hand across the grass in low gold sun' },
      {
        h: 'What to ask the hotel',
        list: ['How many guests fit in the rotunda with a dance floor?', 'What time does outdoor music stop?', 'Where does the ceremony go if it rains?', 'Is there another event in the courtyard that day?'],
        p: [['The hotel has a wedding page with its spaces and a contact.', [['a wedding page', HILTON]]]],
      },
    ],
    questions: [
      { q: 'Do you travel to Santa Barbara?', a: 'Yes. Send me the date and the plan, and I’ll include the travel in your quote.' },
      { q: 'What is the light like there?', a: 'Mornings can be gray near the water, mostly in early summer. Late afternoon is the safer choice for a ceremony.' },
    ],
    near: ['surf-and-sand-laguna-beach', 'the-adamson-house-wedding'],
    ask,
  },
];

type Entry = { slug: string; name: string; place: string; area: Area; cover: Photo; alt?: string; href: string };

/** Weddings that already have a full story. */
const told: [slug: string, area: Area][] = [
  ['la-venta-inn-wedding', 'Palos Verdes, Redondo Beach and Long Beach'],
  ['virginia-country-club-wedding', 'Palos Verdes, Redondo Beach and Long Beach'],
  ['millwick-wedding-venue', 'Los Angeles and Pasadena'],
  ['smogshoppe-wedding', 'Los Angeles and Pasadena'],
  ['the-adamson-house-wedding', 'Malibu and the west side'],
  ['quail-ranch-wedding-simi-valley', 'Further out'],
  ['the-odonnell-house-wedding-palm-springs', 'Further out'],
  ['tivoli-italian-villa-wedding-fallbrook', 'Further out'],
  ['meadowood-napa-valley-wedding', 'Further out'],
];

/** Every venue in the list: the pages above, then the stories. */
export const venueList: Entry[] = [
  ...venues.map(({ slug, name, place, area, cover, alt }) => ({ slug, name, place, area, cover, alt, href: venueHref(slug) })),
  ...told.map(([slug, area]) => {
    const s = story(slug);
    return { slug, name: s.name!, place: s.place!, area, cover: coverOf(s)!, href: `/blog/${slug}/` };
  }),
];
export const venueNamed = (slug: string) => venueList.find((v) => v.slug === slug)!;

/** Weddings photographed at these too, with no page yet. Each name was on a sign or an invitation in the photos. */
export const alsoAt =
  'the University Club of Pasadena, the Santa Barbara Historical Museum, Lorimar Vineyards in Temecula, Orfila Vineyards in Escondido, Maravilla Gardens in Camarillo, Grand Gimeno and the French Estate in Orange, the Richard Nixon Library in Yorba Linda, Villa San Juan Capistrano and the Cliffs Hotel in Pismo Beach';
