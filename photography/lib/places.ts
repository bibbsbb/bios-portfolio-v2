import spots from '@/content/spots.json';
import venues from '@/content/venues.json';
import { coverOf, galleries, photosOf, stories } from '@/lib/content';
import type { Photo } from '@/lib/site';

/** Text with links laid over some of its words: ['Read the guide', [['guide', '/blog/…/']]] */
export type Para = string | [string, [string, string][]];
export type Question = { q: string; a: Para };
export type Part = { h?: string; p: Para[]; rows?: [string, Para][]; photo?: Photo; alt?: string };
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
const WILDERNESS = 'https://redondo.org/business_detail_T14_R120.php';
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
      'Los Angeles photographer Brandon Bibbins: weddings, engagements, families, portraits and editorial, downtown, in Malibu and the South Bay.',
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
            'Millwick is a garden venue in the Arts District. At one wedding there we did the first look in the courtyard, crossed the street for portraits on top of the parking garage and got back for the family photos, all in 30 minutes. See two weddings at Millwick.',
            [['two weddings at Millwick', '/blog/millwick-wedding-venue/']],
          ],
        ],
        photo: photosOf(story('millwick-wedding-venue'))[44],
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
        h: 'The Culver City Arts District',
        p: [
          [
            'SmogShoppe, on La Cienega, used to be a smog-check center. Now it has a courtyard with walls of plants and garage doors that open to the hall. I photographed a wedding there.',
            [['a wedding there', '/blog/smogshoppe-wedding/']],
          ],
        ],
      },
      {
        h: 'The coast',
        p: [
          [
            'Amber and Nick married at the Adamson House in Malibu, under a big tree a few steps from the beach. South of the airport I work in El Segundo, Manhattan Beach, Redondo Beach, Torrance and Palos Verdes, close to where I grew up.',
            [
              ['the Adamson House', '/blog/the-adamson-house-wedding/'],
              ['Malibu', '/malibu-photographer/'],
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
      {
        h: 'Somewhere private',
        p: [
          [
            'Not every shoot belongs outside. For boudoir we use a hotel room, a studio or your home, and nothing is posted without your yes. If you are getting married, there is a page for bridal boudoir too.',
            [
              ['boudoir', '/boudoir/'],
              ['bridal boudoir', '/boudoir/bridal/'],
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
    title: 'Manhattan Beach wedding and family photographer',
    line: 'Weddings, engagements, families, maternity and portraits by the pier',
    description:
      'Manhattan Beach photographer for weddings, engagements, families, maternity and portraits. Where to shoot, when the light is best, and what needs a permit.',
    cover: from('aerials', 'view-1', 0),
    alt: 'The Manhattan Beach Pier and coastline from the air at golden hour',
    parts: [
      {
        p: [
          'I photograph families, couples and brands in Manhattan Beach, on the ground and from the air. Whether you want a beach session, a family portrait or an engagement shoot, these are the places I know well. I also meet clients here, by appointment.',
        ],
      },
      {
        h: 'Weddings',
        p: [
          [
            'I have photographed weddings a short drive south, at the Redondo Beach Historic Library, the Neighborhood Church and La Venta Inn. All three are close to the ocean, so you can step outside for portraits before the sun goes down. The couple below married at the library.',
            [
              ['Redondo Beach Historic Library', '/wedding-venues/redondo-beach-historic-library/'],
              ['the Neighborhood Church', '/wedding-venues/neighborhood-church-palos-verdes/'],
              ['La Venta Inn', '/blog/la-venta-inn-wedding/'],
            ],
          ],
          'In and around town, the Shade Hotel, Verandas Beach House and Ayres Hotel are all worth a look.',
        ],
        photo: venues['library-sunset'],
        alt: 'A bride and groom in silhouette at sunset by the Redondo Beach pier',
      },
      {
        h: 'Engagements',
        p: [
          [
            'Start a few minutes’ walk north or south of the pier, so it sits small behind you. Up close it turns into a crowd. My page on the pier has more, and the South Bay guide gives the best hour for your date.',
            [
              ['page on the pier', '/photoshoot-locations/manhattan-beach-pier/'],
              ['the South Bay guide', '/guides/south-bay-beach-photos/'],
            ],
          ],
        ],
        photo: from('aerials', 'view-3', 0),
        alt: 'Surfers waiting for a wave off Manhattan Beach in orange sunset light, from the air',
      },
      {
        h: 'Families and maternity',
        p: [
          [
            'Families can use the beach, a park or their own yard. Small children do better a little way from the pier, where there is room to run. Bring a towel and a change of clothes. If you would rather have trees than sand, Wilderness Park in Redondo Beach is a short drive away. The photo below is from there.',
            [
              ['Families', '/maternity-family/'],
              ['Wilderness Park in Redondo Beach', '/redondo-beach-photographer/'],
            ],
          ],
          [
            'Maternity photos work well here at the end of the day, when the light is low and warm. A long, light dress moves in the wind and photographs well from every side.',
            [['Maternity photos', '/maternity/']],
          ],
        ],
        photo: spots['wilderness-swing'],
        alt: 'Parents swinging their baby between them on the grass at Wilderness Park in Redondo Beach',
      },
      {
        h: 'Portraits and brands',
        p: [
          [
            'For portraits and branding, the beach gives you a plain, bright background. For brick and hard shapes, El Segundo is next door.',
            [
              ['portraits and branding', '/portrait-branding/'],
              ['El Segundo', '/el-segundo-photographer/'],
            ],
          ],
          [
            'Boudoir photos stay indoors. I can come to your home or your hotel in Manhattan Beach, for yourself or before a wedding.',
            [
              ['Boudoir photos', '/boudoir/'],
              ['before a wedding', '/boudoir/bridal/'],
            ],
          ],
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
          'The red-roofed roundhouse and turquoise railing make the pier the most photographed spot in town. It is 928 feet long, the oldest concrete pier on the West Coast, and was restored in the 1990s. I often shoot drone photos and video here. Drones are not allowed on the county’s sand, so ask me early and I will find out what is possible.',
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
          'For a wedding, yes: a Special Event Use Permit from Los Angeles County. You apply between 90 days and three weeks before the date. A paid photo shoot on the sand needs one from FilmLA and one from the city. Ask me early and we will sort it out before the date is set.',
          [
            ['Special Event Use Permit', BEACH_WEDDINGS],
            ['FilmLA', BEACH_PHOTOS],
          ],
        ],
      },
      {
        q: 'How do I book?',
        a: ['Send the date, the place and what you have in mind through the booking page, and I will reply by email.', [['the booking page', '/contact/']]],
      },
    ],
    more: ['la-venta-inn-wedding', 'wayfarers-chapel-wedding'],
  },
  {
    slug: 'el-segundo-photographer',
    name: 'El Segundo',
    title: 'El Segundo wedding and family photographer',
    line: 'Weddings, families, maternity and portraits between the airport and the beach',
    description:
      'El Segundo photographer for weddings, families, maternity and portraits, with photos from a Smoky Hollow wedding and a shoot on the rocks at the beach.',
    cover: venues['smoky-kitchen'],
    alt: 'A bride and groom talking in the brick kitchen at Smoky Hollow Studios in El Segundo',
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
          [
            'I used to have a studio in El Segundo. One couple started their engagement photos there before we drove out to Vasquez Rocks.',
            [['engagement photos', '/blog/vasquez-rocks-engagement/']],
          ],
        ],
      },
      {
        h: 'A wedding in Smoky Hollow',
        p: [
          'Smoky Hollow is the old industrial part of town: brick, block walls and big metal windows. I photographed a wedding at Smoky Hollow Studios, with the ceremony in front of a glass garage door and portraits in the kitchen. The bride got dressed beside a wide metal window, with her bridesmaids in green around her.',
          [
            'Smoky Hollow Studios is listed as closed now. For the same brick and daylight, look at Millwick and SmogShoppe in Los Angeles. I have photographed weddings at both, and I compared them for you.',
            [
              ['Millwick', '/blog/millwick-wedding-venue/'],
              ['SmogShoppe', '/blog/smogshoppe-wedding/'],
              ['compared them', '/blog/garden-and-warehouse-wedding-venues-los-angeles/'],
            ],
          ],
        ],
        photo: spots['smoky-hollow'],
        alt: 'Bridesmaids in green helping a bride with her dress by a metal window at Smoky Hollow Studios',
      },
      {
        h: 'The beach and the rocks',
        p: [
          [
            'I photographed an athlete here late in the day, on the rocks and running along the edge of the water. The rocks turn gold when the sun is low, and there are fewer people on the sand than at the beaches next door. My El Segundo photo spots page shows more of that shoot.',
            [['El Segundo photo spots', '/photoshoot-locations/el-segundo-beach/']],
          ],
        ],
        photo: spots['el-segundo-run'],
        alt: 'A woman in black running clothes sprinting along the water at El Segundo beach',
      },
      {
        photo: from('portraits', 'shoot-27', 0),
        alt: 'An athlete leaping over the rocks at El Segundo beach against a clear blue sky',
        p: [
          [
            'The sand faces west, so the last hour and a half before sunset is the time to come. The South Bay guide gives the exact hour for your date.',
            [['The South Bay guide', '/guides/south-bay-beach-photos/']],
          ],
        ],
      },
      {
        h: 'Families and maternity',
        p: [
          [
            'For family photos I would start with your own house and yard, a quiet street or the sand. Children relax in a place they already know. If you want tall trees, Wilderness Park is a short drive south in Redondo Beach. The family guide covers clothes and timing.',
            [
              ['family photos', '/maternity-family/'],
              ['Wilderness Park', '/redondo-beach-photographer/'],
              ['The family guide', '/guides/what-to-wear-for-family-photos/'],
            ],
          ],
          ['For maternity photos, we can use the beach at the end of the day, your home, or a studio.', [['maternity photos', '/maternity/']]],
        ],
      },
      {
        h: 'Portraits and brands',
        p: [
          ['For companies, I photograph corporate headshots, teams and people at work, at your office or in a studio.', [['corporate headshots', '/corporate-headshots/']]],
          [
            'The city’s own pitch to film crews is small-town charm, beaches and industrial settings. For a brand that means brick walls and open water in one day. The prep guide helps you plan it.',
            [
              ['The city’s own pitch', EL_SEGUNDO_FILM],
              ['The prep guide', '/guides/portrait-and-branding-shoot-prep/'],
            ],
          ],
        ],
      },
      {
        h: 'Permits',
        p: [
          [
            'The sand here is Dockweiler State Beach, and the county looks after it. A wedding on it needs a Special Event Use Permit, which you apply for between 90 days and three weeks before the date. Permits for paid photo shoots go through FilmLA.',
            [
              ['Special Event Use Permit', BEACH_WEDDINGS],
              ['FilmLA', BEACH_PHOTOS],
            ],
          ],
          [
            'The city likes ten business days’ notice to hold a park for a shoot. If you want photos on a public street or in a park, ask me early, so there is time to find out what the city needs. Your own house and yard are simpler.',
            [['ten business days’ notice', EL_SEGUNDO_FILM]],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Are the planes a problem?', a: 'Not for photos. Planes from LAX go over all day, so plan for the noise if you want video with sound or vows outdoors.' },
      {
        q: 'Can you fly a drone here?',
        a: 'Not from the sand. Los Angeles County does not allow drones on its beaches, and the airport is next door. Ask me about aerial photos somewhere else.',
      },
      {
        q: 'How do I book?',
        a: ['Send the date, the place and what you have in mind through the booking page, and I will reply by email.', [['the booking page', '/contact/']]],
      },
    ],
    more: ['millwick-wedding-venue', 'smogshoppe-wedding'],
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
        h: 'Families at Wilderness Park',
        p: [
          [
            'Hopkins Wilderness Park, at 1102 Camino Real, is 11 acres of trees, meadow and a pond in the middle of the city. I have photographed families here under the tall trees, with room for the kids to run.',
            [
              ['Hopkins Wilderness Park', WILDERNESS],
              ['families here', '/maternity-family/'],
            ],
          ],
          'Families get in free. The park is closed on Wednesdays, and from Labor Day to Memorial Day the gates close at 4:30 PM, so we plan the session around that and not around sunset. No dogs, I’m afraid. Ask me before you pick a date and I will check what the city needs for a paid shoot.',
        ],
        photo: from('families', 'woods-1', 0),
        alt: 'A boy running ahead of his parents under tall trees at Wilderness Park in Redondo Beach',
      },
      {
        h: 'Families and couples on the beach',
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
        a: 'The Historic Library in Veterans Park takes outdoor ceremonies and parties of up to 345 guests. You can also get married on the beach with a county permit.',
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
            'Torrance is one of the South Bay places I keep going back to. It has 33 parks and one beach, so I photograph families, engagements and weddings here in very different settings. Families from Carson meet me here too.',
            [
              ['families', '/maternity-family/'],
              ['weddings', '/weddings/'],
              ['Families from Carson', '/carson-photographer/'],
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
      'Palos Verdes photographer for weddings, engagements and families, with a Wayfarers Chapel wedding and what to know now the chapel is closed.',
    cover: wayfarers[61],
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
        photo: wayfarers[60],
        alt: 'A groom kissing a bride in the aisle of the glass Wayfarers Chapel',
      },
      {
        h: 'A wedding day on the hill',
        p: [
          'That couple got ready at Terranea Resort, then walked down to the beach for portraits before the ceremony. The order still works without the chapel: get ready by the water, then take the portraits on the path to the sand.',
        ],
        photo: wayfarers[30],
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
  {
    slug: 'malibu-photographer',
    name: 'Malibu',
    title: 'Malibu wedding photographer',
    line: 'Weddings on the ranches and by the beach, engagements between the rocks',
    description:
      'Malibu wedding photographer Brandon Bibbins started out at Calamigos Ranch. See weddings at Saddlerock and the Adamson House, and engagements.',
    cover: venues['calamigos-vines'],
    alt: 'A bride and groom kissing between rows of grapevines at Calamigos Ranch in Malibu',
    parts: [
      {
        p: [
          [
            'My wedding career started here, at Calamigos Ranch. Malibu is really two places, the canyons and the coast, and the first thing to decide is which one you want behind you.',
            [['at Calamigos Ranch', '/wedding-venues/calamigos-ranch/']],
          ],
        ],
      },
      {
        h: 'Getting married in the hills',
        p: [
          [
            'Choose Calamigos for old trees and shade, and Saddlerock for a big sky. Calamigos has five wedding spaces on one ranch, and I have photographed a lot of weddings there. Saddlerock is all outdoors. Its hilltop holds up to 150 guests and the main lawn up to 500, and the last hour of sun is the reason to be there.',
            [
              ['Calamigos has five wedding spaces', '/wedding-venues/calamigos-ranch/'],
              ['Saddlerock is all outdoors', '/wedding-venues/saddlerock-ranch/'],
            ],
          ],
        ],
        photo: venues['saddlerock-hills'],
        alt: 'A bride and groom embracing on a dirt overlook at Saddlerock Ranch with hills behind them',
      },
      {
        h: 'Getting married by the water',
        p: [
          [
            'Amber and Nick married at the Adamson House, under a big tree a few steps from the sand, with a mariachi band at cocktail hour. The house lists its weddings from April through October, and there is no parking on site. Down the coast in Pacific Palisades, the Bel-Air Bay Club has a lawn that runs straight to the sea.',
            [
              ['at the Adamson House', '/blog/the-adamson-house-wedding/'],
              ['from April through October', 'https://www.adamsonhouse.org/weddings.html'],
              ['the Bel-Air Bay Club', '/wedding-venues/bel-air-bay-club/'],
            ],
          ],
        ],
        photo: spots['adamson-mariachi'],
        alt: 'A groom dipping a bride in front of a mariachi band at the Adamson House in Malibu',
      },
      {
        h: 'Engagements',
        p: [
          'On the beach we work around the tide. At low tide the wet sand reflects the sky and there is room between the rocks. Inland, the grass at Malibu Creek is green in spring and gold from about June.',
        ],
        photo: spots['malibu-tide'],
        alt: 'A couple kissing barefoot on wet sand in Malibu, with tall sea rocks behind them',
      },
      {
        h: 'Before you pick a place',
        p: [
          [
            'State parks count any photographer you pay as commercial, so plan on a permit for an engagement session at Malibu Creek. County beaches such as Zuma go through FilmLA and the city. Parks here also close after fires and storms. Leo Carrillo, the state beach with the caves, was closed when I checked on December 24, 2026. I look again close to the day.',
            [
              ['count any photographer you pay as commercial', 'https://parks.ca.gov/?page_id=30234'],
              ['FilmLA', BEACH_PHOTOS],
              ['was closed when I checked', 'https://www.parks.ca.gov/?page_id=616'],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Which Malibu wedding venues have you photographed?', a: ['Calamigos Ranch, Saddlerock Ranch and the Adamson House. Just down the coast, I have also photographed the Bel-Air Bay Club. They are all on my wedding venues page.', [['wedding venues page', '/wedding-venues/']]] },
      { q: 'How much time do we need for portraits?', a: 'At Saddlerock, fifteen minutes in the last hour of sun is enough. At Calamigos, plan half an hour about two hours before sunset, because the sun goes behind the hills early.' },
    ],
    more: ['the-adamson-house-wedding', 'quail-ranch-wedding-simi-valley'],
  },
  {
    slug: 'carson-photographer',
    name: 'Carson',
    title: 'Carson photographer',
    line: 'I’m from here. Carson families meet me in Torrance or Redondo Beach.',
    description:
      'Family and wedding photographer Brandon Bibbins is from Carson. Where Carson families meet for photos in Torrance and Redondo Beach, or at home.',
    cover: from('families', 'woods-3', 0),
    alt: 'Parents holding their son between them in soft light under the trees at Wilderness Park in Redondo Beach',
    parts: [
      {
        p: [
          [
            'I’m from Carson, on the east side of the South Bay. When I photograph a family from there, we meet in Torrance or Redondo Beach, because that is where the sand and the tall trees are. Both family photos on this page were taken at Wilderness Park in Redondo Beach.',
            [
              ['Torrance', '/torrance-photographer/'],
              ['Redondo Beach', '/redondo-beach-photographer/'],
            ],
          ],
        ],
      },
      {
        h: 'Where Carson families meet me',
        p: [
          [
            'For trees and grass, go to Wilderness Park in Redondo Beach. It has shade, a meadow and room for kids to run, which is most of what a family shoot needs. It is closed on Wednesdays, and from Labor Day to Memorial Day the gates close at 4:30 PM, so we start earlier there.',
            [['Wilderness Park in Redondo Beach', '/redondo-beach-photographer/']],
          ],
          [
            'For the ocean, Torrance Beach has open sand with the hills of Palos Verdes behind it. Come late in the day. My South Bay guide has the best hour for each month.',
            [
              ['Torrance Beach', '/torrance-photographer/'],
              ['South Bay guide', '/guides/south-bay-beach-photos/'],
            ],
          ],
        ],
        photo: from('families', 'woods-1', 1),
        alt: 'Parents kissing their son on both cheeks among the trees at Wilderness Park in Redondo Beach',
      },
      {
        h: 'At home in Carson',
        p: [
          'If grandparents are coming, or there is a new baby, let me come to you. A front step, a driveway in the shade or the living room window is enough. These are often the photos that mean the most later, because the house is in them.',
        ],
      },
      {
        h: 'Weddings',
        p: [
          [
            'The Carson Event Center on East Carson Street hosts weddings in a ballroom or outside in its garden, from 25 guests up to 800. If your party is there, think about taking the portraits by the water in Redondo Beach or Palos Verdes first, then driving back for the reception.',
            [
              ['The Carson Event Center', 'https://carsoncenter.com/index.php'],
              ['Palos Verdes', '/palos-verdes-photographer/'],
            ],
          ],
          ['You can see how I photograph a wedding day on the weddings page.', [['weddings page', '/weddings/']]],
        ],
      },
      {
        h: 'Companies and teams',
        p: [['For headshots I can come to your office in Carson, so nobody has to leave work for long. The headshots page shows how a team day goes.', [['headshots page', '/corporate-headshots/']]]],
      },
      {
        h: 'Permits',
        p: [['A paid shoot on the sand in Torrance or Redondo Beach can need a permit from FilmLA and the city, so ask me early. Carson has a city permit for filming too, and I’ll check what a photo shoot needs before we choose a public place there.', [['FilmLA', BEACH_PHOTOS], ['a city permit for filming', 'https://www.carsonca.gov/filmingpermit']]]],
      },
    ],
    questions: [
      { q: 'Where can we take family photos near Carson?', a: 'Wilderness Park in Redondo Beach for trees, Torrance Beach for the ocean, or your own house.' },
      { q: 'Will you come to our house in Carson?', a: 'Yes. It works well for new babies, grandparents and small children.' },
      { q: 'Do you photograph weddings in Carson?', a: ['Yes. Send me the date and the place on the booking page and I’ll reply with a quote.', [['booking page', '/contact/']]] },
    ],
    more: ['virginia-country-club-wedding', 'la-venta-inn-wedding'],
  },
  {
    slug: 'south-bay-photographer',
    name: 'South Bay',
    title: 'South Bay photographer',
    line: 'Which place suits your photos, whichever town you live in',
    description:
      'South Bay photographer from Carson. The closest photo spots from Hermosa Beach, Gardena, Hawthorne, Lawndale, Lomita, Inglewood and San Pedro.',
    cover: spots['hermosa-air'],
    alt: 'The end of the Hermosa Beach Pier from the air, with its shadow on bright blue water',
    parts: [
      {
        p: [
          [
            'I’m from Carson, on the east side of the South Bay, and I photograph weddings, families, portraits and teams all over the South Bay. You don’t have to shoot in the town you live in. Pick the kind of picture you want first, then the drive.',
            [
              ['Carson', '/carson-photographer/'],
              ['weddings', '/weddings/'],
              ['families', '/maternity-family/'],
              ['portraits', '/portrait-branding/'],
              ['teams', '/corporate-headshots/'],
            ],
          ],
        ],
      },
      {
        h: 'Start with the picture',
        p: [],
        rows: [
          ['Open sand', ['El Segundo has the most room. Manhattan Beach has the pier.', [['El Segundo', '/photoshoot-locations/el-segundo-beach/'], ['Manhattan Beach', '/photoshoot-locations/manhattan-beach-pier/']]]],
          ['Tall trees', ['Wilderness Park in Redondo Beach.', [['Wilderness Park in Redondo Beach', '/redondo-beach-photographer/']]]],
          ['Cliffs', ['Malaga Cove for the shore, or the Palos Verdes cliffs for the view.', [['Malaga Cove', '/photoshoot-locations/malaga-cove/'], ['the Palos Verdes cliffs', '/photoshoot-locations/palos-verdes-cliffs/']]]],
          ['Brick and old workshops', ['The streets of Smoky Hollow in El Segundo.', [['Smoky Hollow in El Segundo', '/photoshoot-locations/el-segundo-beach/']]]],
          ['Boats and old walls', ['The harbor and the Historic Library in Redondo Beach. Most docks are private, so we need permission to go on them.', [['The harbor and the Historic Library', '/photoshoot-locations/redondo-beach-harbor/']]]],
          ['Your own life', 'Your house. I come to you.'],
          ['Something private', ['Boudoir at your home or in a hotel room, with the door closed.', [['Boudoir', '/boudoir/']]]],
        ],
        photo: spots['wilderness-swing'],
        alt: 'Parents swinging their baby between them on the grass at Wilderness Park in Redondo Beach',
      },
      {
        h: 'The closest spots from your town',
        p: ['These are places I have photographed, matched to the towns around them. You can pick any of them.'],
        rows: [
          ['Hermosa Beach', ['You are between two of them: the harbor in Redondo Beach and the pier in Manhattan Beach.', [['the harbor in Redondo Beach', '/photoshoot-locations/redondo-beach-harbor/'], ['the pier in Manhattan Beach', '/photoshoot-locations/manhattan-beach-pier/']]]],
          ['Lawndale', ['Manhattan Beach Pier is the closest, then the harbor in Redondo Beach.', [['Manhattan Beach Pier', '/photoshoot-locations/manhattan-beach-pier/']]]],
          ['Hawthorne', ['Manhattan Beach and El Segundo are about as close as each other. For fewer people, go to El Segundo.', [['go to El Segundo', '/photoshoot-locations/el-segundo-beach/']]]],
          ['Inglewood', ['El Segundo, for the beach and for brick on the same day.', [['El Segundo', '/el-segundo-photographer/']]]],
          ['Gardena', ['The harbor in Redondo Beach and the pier in Manhattan Beach are about the same distance. Wilderness Park is just as good a choice with small kids.', [['The harbor in Redondo Beach', '/photoshoot-locations/redondo-beach-harbor/']]]],
          ['Carson', ['Families meet me in Torrance or Redondo Beach. Carson has its own page.', [['its own page', '/carson-photographer/']]]],
          ['Lomita and Harbor City', ['Wilderness Park for trees, Malaga Cove for the shore.', [['Malaga Cove', '/photoshoot-locations/malaga-cove/']]]],
          ['Rolling Hills Estates and Rancho Palos Verdes', ['Malaga Cove and the cliffs are your side of the hill.', [['the cliffs', '/photoshoot-locations/palos-verdes-cliffs/']]]],
          ['San Pedro and Wilmington', ['The hills of San Pedro turn yellow in spring, and the photo below is from a trail there.', [['The hills of San Pedro', '/photoshoot-locations/palos-verdes-cliffs/']]]],
        ],
        photo: spots['san-pedro-trail'],
        alt: 'A couple dancing on a trail in San Pedro among yellow flowers, one in a long yellow dress',
      },
      {
        h: 'Getting married here',
        p: [
          [
            'I have photographed weddings at the Redondo Beach Historic Library, the Neighborhood Church and La Venta Inn. All three have the ocean close by, so you don’t lose an hour in the car between the ceremony and the portraits.',
            [
              ['the Redondo Beach Historic Library', '/wedding-venues/redondo-beach-historic-library/'],
              ['the Neighborhood Church', '/wedding-venues/neighborhood-church-palos-verdes/'],
              ['La Venta Inn', '/blog/la-venta-inn-wedding/'],
            ],
          ],
        ],
      },
      {
        h: 'Permits change at the city line',
        p: [
          [
            'Each city has its own rules for a paid shoot. Gardena, for one, asks for a permit for commercial photos in public places, parks included. San Pedro and Wilmington are part of the City of Los Angeles, so those go through FilmLA. Tell me the spot you like and I’ll find out before we fix the date.',
            [
              ['a permit for commercial photos', 'https://gardenaca.gov/film-production/'],
              ['FilmLA', 'https://info.filmla.com/area-requirements-city-of-los-angeles'],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Which South Bay towns do you work in?', a: ['All of them, from El Segundo and Inglewood down to San Pedro, including Carson, Gardena, Hawthorne, Lawndale, Lomita and the Palos Verdes hill. I meet clients in Manhattan Beach, and there is more about photos in Manhattan Beach on its own page.', [['photos in Manhattan Beach', '/manhattan-beach-photographer/']]] },
      { q: 'Do we have to take photos in our own town?', a: 'No. Most people choose the place for the picture. A family from Carson will often meet me in Torrance or Redondo Beach.' },
      { q: 'What time should we start?', a: ['For the beach, about an hour and a half before sunset. The South Bay guide has the hour for each month.', [['The South Bay guide', '/guides/south-bay-beach-photos/']]] },
    ],
    more: ['la-venta-inn-wedding', 'wayfarers-chapel-wedding'],
  },
];
