import venues from '@/content/venues.json';
import { coverOf, galleries, photosOf, stories } from '@/lib/content';
import type { Photo } from '@/lib/site';

/** Text with links laid over some of its words: ['Read the guide', [['guide', '/blog/…/']]] */
export type Para = string | [string, [string, string][]];
export type Question = { q: string; a: Para };
export type Part = { h?: string; p: Para[]; photo?: Photo; alt?: string };
export type Place = {
  slug: string;
  name: string;
  title: string;
  line: string;
  description: string;
  cover: Photo;
  alt: string;
  parts: Part[];
  questions: Question[];
  /** Two stories to show at the end. */
  more: [string, string];
};

export const story = (slug: string) => stories.find((s) => s.slug === slug)!;
export const from = (set: 'weddings' | 'families' | 'aerials' | 'portraits', id: string, n: number) =>
  galleries[set].find((s) => s.id === id)!.photos[n];
const wayfarers = photosOf(story('wayfarers-chapel-wedding'));

export const BEACH_WEDDINGS = 'https://beaches.lacounty.gov/la-county-beach-wedding-permits/';
export const BEACH_RULES = 'https://beaches.lacounty.gov/la-county-beach-rules/';
export const BEACH_PHOTOS = 'https://info.filmla.com/filming-requirements/filming-at-area-beaches';
export const EL_SEGUNDO_FILM = 'https://www.elsegundo.gov/government/departments/finance/business-services/film-permits';
export const GUIDE = '/blog/an-engagement-session-guide-for-couples-from-outfits-to-poses/';

// Each page says only what is true of that place. Local facts were checked on the linked official
// pages in December 2026. Do not copy a page and swap the town: search engines treat that as spam.
export const places: Place[] = [
  {
    slug: 'los-angeles-photographer',
    name: 'Los Angeles',
    title: 'Los Angeles photographer',
    line: 'Weddings, families, portraits and editorial, from downtown to the coast',
    description:
      'Los Angeles photographer Brandon Bibbins: weddings, engagements, families, portraits and editorial, downtown, in the mountains, in Malibu and the South Bay.',
    cover: from('aerials', 'view-7', 0),
    alt: 'Dodger Stadium and the downtown Los Angeles skyline from the air at golden hour',
    parts: [
      {
        p: [
          [
            'I’m a photographer in Los Angeles. I shoot weddings, engagements, families, portraits, fashion and commercial work across the city and the South Bay. These are some of the places I have worked.',
            [
              ['weddings', '/weddings/'],
              ['families', '/maternity-family/'],
              ['portraits', '/portrait-branding/'],
            ],
          ],
        ],
      },
      {
        h: 'Downtown and the Arts District',
        p: [
          [
            'Millwick is a garden venue in the Arts District. At Karen and Jason’s wedding we did the first look in the courtyard, crossed the street for portraits on top of the parking garage and got back for the family photos, all in 30 minutes.',
            [['Karen and Jason’s wedding', '/blog/millwick-wedding-venue/']],
          ],
        ],
        photo: photosOf(story('millwick-wedding-venue'))[59],
        alt: 'A bride and groom walking up a wide concrete ramp downtown, in black and white',
      },
      {
        h: 'The mountains',
        p: [
          [
            'Angeles National Forest gives you pine trees and long views. The sun drops behind the ridges early, so we start two hours before sunset. Vasquez Rocks, in Agua Dulce, is all bare stone and hard light until the last hour, when it turns gold.',
            [
              ['Angeles National Forest', '/blog/angeles-forest-engagement/'],
              ['Vasquez Rocks', '/blog/vasquez-rocks-engagement/'],
            ],
          ],
        ],
        photo: coverOf(story('angeles-forest-engagement')),
        alt: 'A couple on an engagement shoot in Angeles National Forest',
      },
      {
        h: 'The coast',
        p: [
          [
            'Amber and Nick married at the Adamson House in Malibu, under a big tree a few steps from the beach. South of the airport I work in El Segundo, Manhattan Beach, Redondo Beach, Torrance and Palos Verdes, close to where I grew up.',
            [
              ['the Adamson House', '/blog/the-adamson-house-wedding/'],
              ['El Segundo', '/el-segundo-photographer/'],
              ['Manhattan Beach', '/manhattan-beach-photographer/'],
              ['Redondo Beach', '/redondo-beach-photographer/'],
              ['Torrance', '/torrance-photographer/'],
              ['Palos Verdes', '/palos-verdes-photographer/'],
            ],
          ],
        ],
      },
      {
        h: 'Farther out',
        p: [
          [
            'I have also photographed weddings in Simi Valley, Palm Springs and Napa Valley, and worked in Joshua Tree, Santa Barbara, Orange County and St. Lucia.',
            [
              ['Simi Valley', '/blog/quail-ranch-wedding-simi-valley/'],
              ['Palm Springs', '/blog/the-odonnell-house-wedding-palm-springs/'],
              ['Napa Valley', '/blog/meadowood-napa-valley-wedding/'],
            ],
          ],
        ],
      },
    ],
    questions: [
      {
        q: 'Do we need a permit for photos in Los Angeles?',
        a: [
          'It depends on the spot. FilmLA says wedding and family photos often don’t need one, but some county parks do ask for a permit. Tell me where you want to shoot and we can check before you settle on it.',
          [['FilmLA', 'https://filmla.com/?p=18683']],
        ],
      },
      {
        q: 'Do you travel for weddings?',
        a: 'Yes. Weddings have taken me to Palm Springs and Napa Valley. Send me the place and the date and I’ll reply with a quote.',
      },
    ],
    more: ['the-adamson-house-wedding', 'vasquez-rocks-engagement'],
  },
  {
    slug: 'manhattan-beach-photographer',
    name: 'Manhattan Beach',
    title: 'Manhattan Beach photographer',
    line: 'Families, portraits, engagements, weddings and drone work by the pier',
    description:
      'Manhattan Beach photographer for families, portraits, engagements, weddings and drone work around the pier, Bruce’s Beach and Sand Dune Park.',
    cover: from('aerials', 'view-1', 0),
    alt: 'The Manhattan Beach Pier and coastline from the air at golden hour',
    parts: [
      {
        p: [
          'I photograph families, couples and brands in Manhattan Beach, on the ground and from the air. Whether you want a beach session, a family portrait or an engagement shoot, these are the places I know well.',
        ],
      },
      {
        h: 'The town',
        p: [
          [
            'Manhattan Beach sits between El Segundo and Hermosa Beach, with Redondo Beach just past that. The paved path makes it easy to reach the sand, and downtown has more than 150 shops and over 50 restaurants, coffeehouses and delis. Love & Salt, Fishbar, The Strand House and Calo Kitchen & Tequila are good places to eat after a shoot.',
            [['El Segundo', '/el-segundo-photographer/']],
          ],
        ],
      },
      {
        h: 'The pier',
        p: [
          'The red-roofed roundhouse and turquoise railing make the pier the most photographed spot in town. It is 928 feet long, the oldest concrete pier on the West Coast, and was restored in the 1990s. I often shoot drone photos and video here.',
        ],
        photo: from('aerials', 'view-4', 0),
        alt: 'The Manhattan Beach Pier and its red-roofed roundhouse seen from straight above',
      },
      {
        h: 'Bruce’s Beach',
        p: [
          'Charles and Willa Bruce, a Black couple, bought land here in 1912 and built a resort that welcomed Black families when other beaches turned them away. In 1924 the city used eminent domain to take it. Los Angeles County gave the Bruces’ land back to their heirs in 2022. The park that carries their name is small, with picnic tables and a playground.',
        ],
      },
      {
        h: 'Sand Dune Park',
        p: [
          'I like to work out here. The dune is a hard climb, there are steps if you would rather, and the view of the city from the top is worth it.',
        ],
      },
      {
        h: 'Wedding venues',
        p: [
          'The Shade Hotel, Verandas Beach House and Ayres Hotel are all worth a look if you are getting married in Manhattan Beach.',
        ],
      },
    ],
    questions: [
      {
        q: 'What time is best for beach photos in Manhattan Beach?',
        a: [
          'Start about an hour and a half before sunset. The beach faces west, so the light gets softer and warmer until the sun is in the water. My engagement guide covers outfits and posing too.',
          [['engagement guide', GUIDE]],
        ],
      },
      {
        q: 'Do we need a permit on the beach?',
        a: [
          'For a wedding, yes: a Special Event Use Permit from Los Angeles County. You apply between 90 days and three weeks before the date. A paid photo shoot can need one from FilmLA and one from the city, so ask me early.',
          [
            ['Special Event Use Permit', BEACH_WEDDINGS],
            ['FilmLA', BEACH_PHOTOS],
          ],
        ],
      },
      {
        q: 'Do you photograph families as well as weddings here?',
        a: ['Yes. Family, maternity, engagement and wedding shoots, and portraits for people and brands.', [['Family', '/maternity-family/'], ['maternity', '/maternity/'], ['wedding', '/weddings/']]],
      },
    ],
    more: ['wayfarers-chapel-wedding', 'the-odonnell-house-wedding-palm-springs'],
  },
  {
    slug: 'el-segundo-photographer',
    name: 'El Segundo',
    title: 'El Segundo photographer',
    line: 'Weddings, families and portraits between the airport and the beach',
    description:
      'El Segundo photographer for weddings, engagements, families, maternity and portraits. Where to shoot, and what the city and the county ask for on permits.',
    cover: from('families', 'set-3', 0),
    alt: 'An expecting mother in a long white dress standing in shallow water at golden hour',
    parts: [
      {
        p: [
          [
            'I grew up in the South Bay, and El Segundo is one of the places I keep going back to. It sits between the airport and Manhattan Beach, and I photograph weddings, families and portraits here.',
            [
              ['Manhattan Beach', '/manhattan-beach-photographer/'],
              ['weddings', '/weddings/'],
              ['families', '/maternity-family/'],
              ['portraits', '/portrait-branding/'],
            ],
          ],
        ],
      },
      {
        h: 'Three settings in one small city',
        p: [
          [
            'The city’s own pitch to film crews is small-town charm, beaches and industrial settings. That is a useful list for photos too: quiet streets for a family, sand for a couple, and plain walls and hard shapes for a brand or an editorial portrait.',
            [['The city’s own pitch', EL_SEGUNDO_FILM]],
          ],
        ],
        photo: from('portraits', 'shoot-11', 0),
        alt: 'A dancer mid-turn in front of a red brick wall, in window light',
      },
      {
        h: 'A wedding in a brick warehouse',
        p: [
          [
            'I photographed a wedding at Smoky Hollow Studios, with the ceremony in front of a glass garage door and portraits in the kitchen. The studio is listed as closed now. For the same feeling, see Millwick and SmogShoppe in Los Angeles.',
            [['Millwick and SmogShoppe', '/blog/garden-and-warehouse-wedding-venues-los-angeles/']],
          ],
        ],
        photo: venues['smoky-kitchen'],
        alt: 'A bride and groom talking in a brick kitchen with open shelves and a big window',
      },
      {
        h: 'The beach',
        p: [
          [
            'The sand here faces west, so the last hour and a half before sunset is the time to come. The county looks after the beach. A wedding on it needs a Special Event Use Permit, which you apply for between 90 days and three weeks before the date.',
            [['Special Event Use Permit', BEACH_WEDDINGS]],
          ],
        ],
        photo: from('aerials', 'view-4', 1),
        alt: 'An orange sunset over a dark, still ocean, from the air',
      },
      {
        h: 'Streets and parks',
        p: [
          [
            'The city likes ten business days’ notice to hold a park for a shoot. If you want photos on a public street or in a park, ask me early, so there is time to find out what the city needs. Your own house and yard are simpler.',
            [['ten business days’ notice', EL_SEGUNDO_FILM]],
          ],
        ],
      },
    ],
    questions: [
      {
        q: 'Do you photograph weddings in El Segundo?',
        a: ['Yes, and Manhattan Beach is next door if you want the pier in your photos.', [['Manhattan Beach', '/manhattan-beach-photographer/']]],
      },
      {
        q: 'Do we need a permit for photos on the beach?',
        a: [
          'A paid shoot on a county beach can need one. FilmLA handles those for Dockweiler, the long state beach along this stretch of coast.',
          [['FilmLA', BEACH_PHOTOS]],
        ],
      },
      {
        q: 'Can you fly a drone here?',
        a: 'Not from the sand. Los Angeles County does not allow drones on its beaches, and the airport is next door. Ask me about aerial photos farther down the coast.',
      },
    ],
    more: ['millwick-wedding-venue', 'vasquez-rocks-engagement'],
  },
  {
    slug: 'redondo-beach-photographer',
    name: 'Redondo Beach',
    title: 'Redondo Beach photographer',
    line: 'Weddings, engagements and families between the harbor and the Esplanade',
    description:
      'Redondo Beach photographer for weddings, engagements and families. How to get married at the Historic Library or on the sand, and when the light is best.',
    cover: from('aerials', 'view-3', 0),
    alt: 'Surfers waiting for a wave in orange sunset light, from the air',
    parts: [
      {
        p: [
          [
            'I grew up in the South Bay, and I photograph weddings, engagements and families in Redondo Beach. The harbor, the pier, the sand and a 1930 library that hosts weddings are all close together, so one shoot can use more than one of them.',
            [
              ['weddings, engagements', '/weddings/'],
              ['families', '/maternity-family/'],
            ],
          ],
        ],
      },
      {
        h: 'Getting married at the Historic Library',
        p: [
          [
            'The library stands in Veterans Park, at 309 Esplanade, above the ocean. It was the city’s main library from 1930 until 1991. Now you can rent it for an outdoor ceremony and a party of up to 345 guests. I have photographed two weddings there.',
            [
              ['up to 345 guests', 'https://redondobeachhistoriclibrary.com/venue/'],
              ['two weddings there', '/wedding-venues/redondo-beach-historic-library/'],
            ],
          ],
          'For photos, the park gives you lawn and the ocean in one place. I would keep the last hour before sunset free for the two of you.',
        ],
      },
      {
        h: 'Getting married on the sand',
        p: [
          [
            'A beach wedding needs a permit from Los Angeles County, and you have to apply at least three weeks ahead. The beach rules don’t allow alcohol, tents or amplified music, so plan a ceremony on the sand and a party somewhere else.',
            [
              ['a permit from Los Angeles County', BEACH_WEDDINGS],
              ['The beach rules', BEACH_RULES],
            ],
          ],
        ],
        photo: from('weddings', 'set-28', 2),
        alt: 'A groom spinning a bride at the edge of the ocean at sunset',
      },
      {
        h: 'Families and couples',
        p: [
          [
            'Come in the late afternoon, wear solid colors and expect to get your feet wet. If you want photos on the pier or the beach, ask me about permits early: FilmLA lists Redondo as a beach where a paid shoot can need one from both FilmLA and the city.',
            [['FilmLA', BEACH_PHOTOS]],
          ],
        ],
        photo: from('families', 'set-2', 0),
        alt: 'An expecting couple standing in shallow water at the beach, smiling',
      },
    ],
    questions: [
      {
        q: 'Where can you get married in Redondo Beach?',
        a: 'The Historic Library in Veterans Park takes outdoor ceremonies and parties of up to 320 guests. You can also get married on the beach with a county permit.',
      },
      {
        q: 'How long is an engagement session?',
        a: 'Usually one to two hours. That is enough for the beach and one more spot, like the harbor or the pier.',
      },
      {
        q: 'What if the weather is bad?',
        a: 'We move the session to a better day.',
      },
    ],
    more: ['the-adamson-house-wedding', 'millwick-wedding-venue'],
  },
  {
    slug: 'torrance-photographer',
    name: 'Torrance',
    title: 'Torrance photographer',
    line: 'Families, engagements and weddings at home, in the park or by the water',
    description:
      'Torrance photographer for families, maternity, engagements and weddings. Where to shoot, from Torrance Beach to Madrona Marsh, and what needs a permit.',
    cover: from('aerials', 'view-2', 0),
    alt: 'Two surfers paddling through dark green water and white foam, from the air',
    parts: [
      {
        p: [
          [
            'Torrance is one of the South Bay places I keep going back to. It has 33 parks and one beach, so I photograph families, engagements and weddings here in very different settings.',
            [
              ['families', '/maternity-family/'],
              ['weddings', '/weddings/'],
            ],
          ],
        ],
        photo: from('families', 'set-0', 0),
        alt: 'A mother holding a toddler while her older daughter hugs her, in a field of dry grass',
      },
      {
        h: 'At your house',
        p: [
          'With small children, home is often the best location in town. They know the yard, the snacks are close, and nobody has to be talked into anything. A patch of grass is enough.',
        ],
        photo: from('families', 'set-5', 0),
        alt: 'Parents swinging their daughter between them on a lawn, a baby on the mother’s arm',
      },
      {
        h: 'Torrance Beach',
        p: [
          'The beach starts where Redondo ends and runs south to the foot of Palos Verdes. You get open sand on one side and the hills on the other. A paid shoot on the sand can need a permit, so ask me early.',
        ],
      },
      {
        h: 'Parks and Madrona Marsh',
        p: [
          [
            'Columbia Park is the largest in the city, at 52 acres. Madrona Marsh is the wild one: a preserve at 3201 Plaza Del Amo, free to visit, open Tuesday to Saturday from 10 to 5. It closes before the evening light for most of the year, and you should ask the staff before planning photos there.',
            [
              ['the largest in the city', 'https://www.torranceca.gov/Our-Community/Parks'],
              ['Madrona Marsh', 'https://www.torranceca.gov/Our-Community/Madrona-Marsh'],
            ],
          ],
          [
            'The city has a permit for still photography, and shoots in a park need approval from its Community Services Department. Ask me what your shoot needs before you settle on a park.',
            [['a permit for still photography', 'https://www.torranceca.gov/How-Do-I/Apply-For/Film-Permit']],
          ],
        ],
      },
    ],
    questions: [
      {
        q: 'Where are good places for family photos in Torrance?',
        a: 'Your own yard, Torrance Beach near the Palos Verdes hills, or Columbia Park. Parks need the city’s approval first.',
      },
      {
        q: 'What should we wear?',
        a: ['Solid colors that go together. Busy patterns pull the eye away from faces. There is more in my engagement guide, and it works for families too.', [['engagement guide', GUIDE]]],
      },
      {
        q: 'Do you photograph weddings in Torrance?',
        a: 'Yes, and the beach and Palos Verdes are close enough for portraits on the day.',
      },
    ],
    more: ['angeles-forest-engagement', 'quail-ranch-wedding-simi-valley'],
  },
  {
    slug: 'palos-verdes-photographer',
    name: 'Palos Verdes',
    title: 'Palos Verdes photographer',
    line: 'Weddings, engagements and families above the ocean',
    description:
      'Palos Verdes photographer for weddings, engagements and families, with photos from a Wayfarers Chapel wedding and what to know now the chapel is closed.',
    cover: wayfarers[64],
    alt: 'A bride and groom standing close under the trees at Wayfarers Chapel in late sun',
    parts: [
      {
        p: [
          [
            'I keep going back to Palos Verdes and Malaga Cove. I photograph weddings, engagements and families here.',
            [
              ['weddings, engagements', '/weddings/'],
              ['families', '/maternity-family/'],
            ],
          ],
        ],
      },
      {
        h: 'Wayfarers Chapel is closed',
        p: [
          [
            'The glass chapel shut in February 2024 because the ground was moving, and it was taken apart that year. The chapel says it is not taking weddings and cannot be rebuilt on the old site. I’m glad I got to photograph a wedding there.',
            [
              ['The chapel says', 'https://wayfarerschapel.org/?p=30'],
              ['a wedding there', '/blog/wayfarers-chapel-wedding/'],
            ],
          ],
        ],
        photo: wayfarers[63],
        alt: 'A groom kissing a bride in the aisle of the glass Wayfarers Chapel',
      },
      {
        h: 'A wedding day on the hill',
        p: [
          'That couple got ready at Terranea Resort, then walked down to the beach for portraits before the ceremony. The order still works without the chapel: get ready by the water, then take the portraits on the path to the sand.',
        ],
        photo: wayfarers[39],
        alt: 'A bride and groom walking hand in hand on a sandy path by the beach',
      },
      {
        h: 'Where to get married instead',
        p: [
          [
            'The Neighborhood Church has a sanctuary and a terrace right above the water. La Venta Inn has a lawn above the whole bay, and I have a full wedding from there. I also compared four venues with an ocean view.',
            [
              ['The Neighborhood Church', '/wedding-venues/neighborhood-church-palos-verdes/'],
              ['a full wedding from there', '/blog/la-venta-inn-wedding/'],
              ['four venues with an ocean view', '/blog/ocean-view-wedding-venues-palos-verdes/'],
            ],
          ],
        ],
        photo: venues['church-terrace'],
        alt: 'A bride on a tiled terrace above the ocean at the Neighborhood Church',
      },
      {
        h: 'Catalina View Gardens',
        p: ['I photographed a wedding here among the vines, with the ocean behind the ceremony. It has stopped taking weddings, but the pictures show how green this side of the hill can be.'],
        photo: venues['catalina-walk'],
        alt: 'A bride and groom walking across a green lawn above vines and the ocean',
      },
    ],
    questions: [
      {
        q: 'Can you still get married at Wayfarers Chapel?',
        a: 'No. It closed in February 2024 because of land movement and was taken apart the same year. The chapel says weddings are not available.',
      },
      {
        q: 'When is the best light in Palos Verdes?',
        a: 'For outdoor photos I start about an hour and a half before sunset, when the light is soft and warm.',
      },
      {
        q: 'What do you shoot with?',
        a: 'Medium format film, 35mm film and digital, whichever suits the picture.',
      },
    ],
    more: ['la-venta-inn-wedding', 'wayfarers-chapel-wedding'],
  },
];
