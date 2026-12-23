import { photosOf } from '@/lib/content';
import type { Guide } from '@/lib/guides';
import { story } from '@/lib/places';
import { spotPhoto } from '@/lib/spots';
import { LIBRARY } from '@/lib/venues';

const venta = photosOf(story('la-venta-inn-wedding'));
const smog = photosOf(story('smogshoppe-wedding'));
const millwick = photosOf(story('millwick-wedding-venue'));
const virginia = photosOf(story('virginia-country-club-wedding'));
/** Finds a photo by the number in its file name, so changing the order of a story can't change a post. */
const no = (set: typeof venta, n: string) => set.find((p) => p.src.includes(`/${n}-`))!;

const LA_VENTA = 'https://laventa.com/';
const CEREMONY = 'https://laventa.com/ceremony-only-package/';
const LOS_VERDES = 'https://www.losverdesgc.com/';
const TERRANEA = 'https://www.terranea.com/weddings/features-and-amenities';
const wedding = { label: 'Ask about your date', href: '/contact/#wedding' };

// Blog posts. Guest numbers and venue details came from each venue's own site in December 2026.
export const posts: Guide[] = [
  {
    slug: 'ocean-view-wedding-venues-palos-verdes',
    name: 'Four ocean-view wedding venues near Palos Verdes',
    line: 'Where to look now that Wayfarers Chapel is closed',
    description:
      'Ocean-view wedding venues in Palos Verdes and Redondo Beach I have photographed: La Venta Inn, the Historic Library, Los Verdes and Terranea.',
    cover: no(venta, '039'),
    at: '50% 70%',
    alt: 'A wedding ceremony on the lawn at La Venta Inn, above the South Bay coast under low clouds',
    published: '2026-12-22',
    parts: [
      {
        p: [
          [
            'Wayfarers Chapel was the famous one. It closed in 2024 and was taken apart, and it isn’t taking weddings. These four are close by, and I have photographed wedding days at each one.',
            [['It closed in 2024', '/palos-verdes-photographer/']],
          ],
        ],
      },
      {
        h: 'La Venta Inn, Palos Verdes Estates',
        p: [
          [
            'A Spanish-style house from 1923, on the hill above Malaga Cove. The ceremony lawn looks north along the whole curve of the bay, and the venue provides seats for up to 200. There is also a ceremony-only package with two hours on the property, if your party is somewhere else.',
            [
              ['A Spanish-style house from 1923', LA_VENTA],
              ['a ceremony-only package', CEREMONY],
            ],
          ],
          ['For photos you get a stone terrace, a garden and a white staircase within a few steps. See a full wedding there.', [['a full wedding there', '/blog/la-venta-inn-wedding/']]],
        ],
        photo: no(venta, '025'),
        alt: 'A couple on the white staircase at La Venta Inn, with pink bougainvillea above them',
      },
      {
        h: 'Redondo Beach Historic Library',
        p: [
          [
            'White walls and a tile roof in a park right above the water, for up to 345 guests. The pier is next door, so sunset portraits are a short walk. See two weddings there.',
            [['up to 345 guests', LIBRARY], ['two weddings there', '/wedding-venues/redondo-beach-historic-library/']],
          ],
        ],
        photo: spotPhoto('redondo-sunset'),
        alt: 'A bride and groom kissing at sunset with the Redondo Beach pier behind them',
      },
      {
        h: 'Los Verdes, Rancho Palos Verdes',
        p: [
          [
            'A golf course on top of the hill, with views from Malibu to Catalina on a clear day. The clubhouse holds up to 350, which makes it the one for a big family.',
            [['The clubhouse holds up to 350', LOS_VERDES]],
          ],
        ],
        photo: spotPhoto('los-verdes-dress'),
        alt: 'A wedding dress hanging in a wide wooden doorway at Los Verdes, in evening sun',
      },
      {
        h: 'Terranea, Rancho Palos Verdes',
        p: [['A resort on the point, with ceremony lawns above the ocean and rooms for everyone who flies in. You can get ready, get married and sleep in the same place, so nobody has to drive. One couple I photographed got ready here and took photos by the beach before their ceremony.', [['ceremony lawns', TERRANEA]]]],
        photo: photosOf(story('wayfarers-chapel-wedding'))[40],
        alt: 'A bride and groom kissing on a sandy path by the beach',
      },
      { h: 'Ask every one of them', list: ['What time does the music have to stop?', 'Where does the ceremony move if it rains or the wind is strong?', 'Which way does the ceremony face at our hour?', 'Can we use the grounds for portraits before guests arrive?', 'Is there anything about land movement or road closures we should know?'] },
    ],
    questions: [
      { q: 'Can we still get married at Wayfarers Chapel?', a: ['No. It closed because of land movement and was taken apart. My photos from a wedding there are still up.', [['My photos from a wedding there', '/blog/wayfarers-chapel-wedding/']]] },
      { q: 'Will we see the sunset?', a: 'Ask the venue which way the lawn faces, and plan for low clouds in May and June. The photos can still be beautiful without a sun in them.' },
    ],
    more: ['la-venta-inn-wedding', 'wayfarers-chapel-wedding'],
    ask: wedding,
  },
  {
    slug: 'garden-and-warehouse-wedding-venues-los-angeles',
    name: 'Garden and warehouse wedding venues in Los Angeles',
    line: 'Plants, brick and open roofs, for couples who don’t want a ballroom',
    description:
      'Los Angeles warehouse and garden wedding venues I have photographed: Millwick, SmogShoppe and the Fig House, with the light, the size and where to take photos.',
    cover: no(smog, '032'),
    at: '50% 60%',
    alt: 'A wedding ceremony in the courtyard at SmogShoppe, in front of a tall wall of plants',
    published: '2026-12-22',
    parts: [
      { p: ['These buildings were not made for weddings, and that is their charm. They come with their own color, so you need less decoration. They also have strong light and deep shade side by side, which is good to plan for.'] },
      {
        h: 'Millwick, Arts District',
        p: [
          [
            'A garden courtyard and a brick hall with timber beams. It holds up to 175 seated or 250 standing. Portraits happen on the streets around it, or on top of a parking garage, as they did at Karen and Jason’s wedding.',
            [
              ['up to 175 seated', 'https://marvimon.com/venues/millwick/'],
              ['Karen and Jason’s wedding', '/blog/millwick-wedding-venue/'],
            ],
          ],
        ],
        photo: millwick[77],
        alt: 'A bride and groom kissing on two armchairs in front of a large lit mirror at Millwick',
      },
      {
        h: 'SmogShoppe, Culver City Arts District',
        p: [
          [
            'It used to be a smog-check center. Now the courtyard walls are covered in succulents and the garage doors open into the hall. It holds up to 150 seated or 250 standing, and the in-house chairs cover 98. Here is a full wedding.',
            [
              ['up to 150 seated', 'https://marvimon.com/venues/smogshoppe/'],
              ['a full wedding', '/blog/smogshoppe-wedding/'],
            ],
          ],
        ],
        photo: no(smog, '045'),
        alt: 'A bride and groom standing straight in front of a metal garage door at SmogShoppe',
      },
      {
        h: 'The Fig House, Highland Park',
        p: [['Bold color inside and a blue fence outside that makes white stand out. The venue has its own caterer, so food, bar and rentals come together.', [['its own caterer', 'https://www.fighousela.com/']]]],
        photo: spotPhoto('fig-house'),
        alt: 'A bride in lace with a dark bouquet against a bright blue fence at the Fig House',
      },
      { h: 'Photo tips for this kind of place', list: ['Find the open shade first. A courtyard has it for most of the day.', 'Keep the ceremony out of half sun and half shade. Visit at the same hour to check.', 'Leave the string lights on for the last dance. They light faces well.', 'Wear a strong color for the wedding party. Green walls can take it.'] },
    ],
    questions: [
      { q: 'What if it rains?', a: 'Ask for the plan in writing. Courtyards are open to the sky, so find out where the ceremony moves and how long that takes.' },
      { q: 'Is there enough light at night?', a: 'Brick and wood soak up light, so plan for extra light. Ask your photographer to show you a dark reception they have shot.' },
    ],
    more: ['smogshoppe-wedding', 'millwick-wedding-venue'],
    ask: wedding,
  },
  {
    slug: 'film-or-digital-wedding-photos',
    name: 'Film or digital?',
    line: 'What changes in the photos, the cost and the wait',
    description:
      'Film or digital wedding photos: how they look, what film adds to the cost and the wait, which parts of the day suit each one, and why many couples want both.',
    cover: spotPhoto('dunes-close'),
    at: '50% 55%',
    alt: 'A couple in black holding each other on a dune, with the sun on the horizon',
    published: '2026-12-22',
    parts: [
      { p: ['I shoot medium format film, 35mm film and digital. None of them is better. They are good at different hours of the day.'] },
      {
        h: 'What film does well',
        p: ['Low sun and bright skies. The light behind you glows instead of going harsh, and skin looks warm without much work afterward. There is a little grain, and small surprises you can’t repeat.'],
        photo: spotPhoto('vasquez-film'),
        alt: 'A couple in front of the setting sun at Vasquez Rocks, on Kodak Portra film with the edge of the frame showing',
      },
      {
        h: 'What digital does well',
        p: ['Dark rooms, fast moments and long days. It can see in a reception lit by candles, and nothing stops when a roll ends. It is also safer, because the photos can be copied the same night.'],
        photo: no(virginia, '090'),
        alt: 'A bride and groom cheering as they walk through a crowd holding sparklers at night',
      },
      {
        h: 'Side by side',
        rows: [
          ['Photos per roll', '36 on 35mm film. From 10 to 16 on most medium format cameras'],
          ['Cost', 'Film, developing and scanning are paid for each roll. Digital adds nothing per photo'],
          ['The wait', 'Film goes to a lab first, so it takes longer'],
          ['Pace', 'Film is slower and more careful. Digital is faster'],
          ['Risk', 'There is one negative. Digital files can be copied at once'],
        ],
      },
      { h: 'How to split a wedding day', list: ['Getting ready by a window: film or digital.', 'Portraits of the two of you outside: film.', 'Ceremony: digital, with film if the light is good.', 'Family groups: digital, so I can check for blinks.', 'Dinner and dancing: digital.'] },
    ],
    questions: [
      { q: 'Can you make digital look like film?', a: 'Close, in color and grain. The difference is mostly in the highlights and in the slower way you work with film.' },
      { q: 'Should we ask for film?', a: ['If you love how it looks and most of your portraits are outdoors, yes. Tell me early so it goes in the quote. You can see some of my film contact sheets first.', [['film contact sheets', '/film/']]] },
    ],
    more: ['vasquez-rocks-engagement', 'virginia-country-club-wedding'],
    ask: { label: 'Ask about film', href: '/contact/' },
  },
  {
    slug: 'cloudy-wedding-day-photos',
    name: 'A cloudy wedding day',
    line: 'Why gray skies are good for photos, and what to do about rain',
    description:
      'What a cloudy or foggy wedding day means for your photos on the Los Angeles coast: soft light, color, a rain plan and what to bring, with real examples.',
    cover: no(venta, '034'),
    at: '50% 60%',
    alt: 'Rows of wooden chairs on a green lawn above the coast before a wedding, under gray sky',
    published: '2026-12-22',
    parts: [
      { p: ['Locals call it June gloom. In May and June low clouds often cover the coast here, and sometimes they stay all day. If you wake up to gray on your wedding day, take a breath. It helps more than it hurts.'] },
      {
        h: 'What clouds do for you',
        p: [
          ['They turn the whole sky into one big soft light. Nobody squints, there are no hard shadows under the eyes, and you can stand anywhere. Greens and flowers look deeper. This wedding at La Venta Inn had clouds down to the hills.', [['wedding at La Venta Inn', '/blog/la-venta-inn-wedding/']]],
        ],
        photo: no(venta, '045'),
        alt: 'A bride and bridesmaids in pale blue holding flowers under a white sky',
      },
      { h: 'What you lose', p: ['The gold hour, and sometimes the view. Don’t save every portrait for sunset. Take some earlier, so that if the sun does break through it is a bonus.'] },
      {
        h: 'Use the color you have',
        list: ['Flowers and dresses with real color stand out against gray.', 'Go close. A white sky is dull in a wide photo and lovely behind a face.', 'Look for green: a hedge, a garden, a tree.', 'Black and white suits this light very well.'],
        photo: no(venta, '027'),
        alt: 'A couple close together in a deep green garden',
      },
      {
        h: 'If it rains',
        rows: [
          ['A week before', 'Ask the venue where the ceremony goes, and who decides'],
          ['Bring', 'Clear or white umbrellas, towels and a second pair of shoes'],
          ['Hair and makeup', 'Tell them, so they can plan for damp air'],
          ['Portraits', 'A covered porch, an archway or a big window is enough'],
          ['Watch for', 'The ten minutes after it stops. That is often the best light of the day'],
        ],
      },
    ],
    questions: [
      { q: 'Which months are the clearest?', a: ['Late summer and fall are usually the safer bet on the coast. The beach guide has sunset times for every month.', [['The beach guide', '/guides/south-bay-beach-photos/']]] },
      { q: 'Should we move the wedding time?', a: 'No. The light under clouds is good all day, so keep your plan.' },
    ],
    more: ['la-venta-inn-wedding', 'the-adamson-house-wedding'],
    ask: wedding,
  },
];
