import type { Para, Question } from '@/lib/places';
import { COUNTY_PARKS, COUNTY_PERMIT, STATE_PAID } from '@/lib/spots';

// What a couple planning the same thing asks about, under the photos of a story. It comes from the photos,
// from the days themselves, or from the venue's or the park's own page, read in December 2026.
// `last` keeps the story’s closing line for the very end, under the questions.
type Extra = { last?: true; parts: { h: string; p?: Para[]; list?: string[] }[]; questions: Question[] };

const MILLWICK = 'https://marvimon.com/venues/millwick/';
const MILLWICK_WEDDINGS = 'https://marvimon.com/venues/millwick/weddings';
const SMOGSHOPPE = 'https://marvimon.com/venues/smogshoppe/';
const SMOGSHOPPE_WEDDINGS = 'https://marvimon.com/venues/smogshoppe/weddings/';

const ADAMSON_WEDDINGS = 'https://www.adamsonhouse.org/weddings.html';
const ADAMSON_PARK = 'https://www.parks.ca.gov/?page_id=672';
const LAGOON = 'https://www.parks.ca.gov/?page_id=835';

export const storyExtra: Record<string, Extra> = {
  'the-adamson-house-wedding': {
    last: true,
    parts: [
      {
        h: 'Before you book',
        p: [
          [
            'State Parks has started work on the shoreline by the house to protect it from erosion and storms, and it was still going on in December 2026. Walk the lawn before you choose a date, and ask what your guests will see and hear on the day.',
            [['work on the shoreline', 'https://www.parks.ca.gov/?page_id=32143']],
          ],
        ],
      },
    ],
    questions: [
      {
        q: 'How much does an Adamson House wedding cost?',
        a: [
          'State Parks doesn’t post a price for the site, so call the events office for a quote. The one price the house lists is $500 for a tour during cocktail hour. Ask what the site fee covers. At this wedding the caterer, the rentals and the transportation were all separate companies.',
          [['the house lists', ADAMSON_WEDDINGS]],
        ],
      },
      {
        q: 'Do you need a permit for a photo shoot at the Adamson House?',
        a: [
          'If you are paying a photographer, plan on one. State Parks counts that as commercial, and it names engagement and wedding photos. That goes for a pre-wedding shoot too. The number for photography permits is (818) 880-0358.',
          [
            ['counts that as commercial', STATE_PAID],
            ['The number for photography permits', ADAMSON_PARK],
          ],
        ],
      },
      { q: 'Does a small wedding need a permit?', a: ['Plan on one. State Parks asks for an event permit for weddings. At this beach it also asks for one if you bring in chairs, flowers or a sound system, or have 25 people or more.', [['asks for an event permit', STATE_PAID], ['At this beach', LAGOON]]] },
      { q: 'Can the ceremony be inside the house?', a: 'No. The house is a museum, and every event is outdoors. Amber and Nick had the ceremony on the lawn and cocktail hour in the stone courtyard. Ask for a rain plan.' },
      { q: 'Where do guests park?', a: 'There is no parking at the house. Guests use the paid lots at Surfrider Beach or Malibu Lagoon, so a shuttle is worth pricing.' },
    ],
  },
  'millwick-wedding-venue': {
    last: true,
    parts: [
      {
        h: 'What each space is like in photos',
        p: [
          'The courtyard is the green part, with tall bamboo, banana leaves and a round brick patio. We used it for the first look, the ceremony and the whole wedding party on one long bench.',
          [
            'Nina’s Lounge is the getting-ready room, with vintage furniture and the round lit mirror. The Grand Hall has timber beams, skylights and brick, and big glass doors that roll up to the garden. Guests can start in the Fondrevay, the welcome room with the bar.',
            [['Nina’s Lounge', MILLWICK]],
          ],
        ],
      },
      {
        h: 'When to take your portraits',
        p: [
          'Before the guests arrive, if you are happy to see each other early. The courtyard is quieter then, and the brick, the ramp and the skyline are just across the street.',
          'We once did it in 30 minutes, with a very good coordinator. Give it 45. If you would rather wait for the aisle, we can go during cocktail hour.',
        ],
      },
      {
        h: 'The light',
        p: ['The skylights make the hall bright by day, so it is worth a few photos before dinner. After dark it is candles and brick, and brick soaks up light. Ask your DJ or lighting company to keep some warm light on the dance floor.'],
      },
    ],
    questions: [
      {
        q: 'How many guests can Millwick hold?',
        a: ['Up to 175 for a seated dinner, or 250 standing for cocktails, says the venue. Its own tables and chairs cover 150, so you rent more after that.', [['says the venue', MILLWICK_WEDDINGS]]],
      },
      { q: 'Can we get ready at Millwick?', a: 'Yes. The bride and her bridesmaids got ready there at the first wedding on this page. It saves a drive, and the round mirror makes good photos. Ask how early you can have the room.' },
      { q: 'What if it rains?', a: 'The courtyard is open to the sky. Ask the venue for a rain plan in writing: where the ceremony goes, who decides, and by what time.' },
      { q: 'Can we bring our own vendors?', a: ['Yes, with the venue’s approval. If you don’t have a team yet, you can ask Marvimon for names.', [['ask Marvimon for names', MILLWICK_WEDDINGS]]] },
      { q: 'How much does a wedding at Millwick cost?', a: 'The venue does not list a price. It says the cost depends on the day of the week, the season, the number of guests and the hours, so send them all four when you ask.' },
    ],
  },
  'smogshoppe-wedding': {
    last: true,
    parts: [
      {
        h: 'About the building',
        p: [
          [
            'It opened as a smog-check center in the 1980s, and most of that building is still there. The venue says it runs on solar power. The courtyard is about 2,000 square feet. The getting-ready room is called the Crows’ Nest, and it has wood walls, a full-size mirror and its own bathroom.',
            [['The venue says', SMOGSHOPPE]],
          ],
        ],
      },
    ],
    questions: [
      {
        q: 'How many guests can SmogShoppe hold?',
        a: ['Up to 150 seated or 250 standing. The tables and chairs that come with it cover 98 guests, so a bigger dinner means renting more.', [['cover 98 guests', SMOGSHOPPE_WEDDINGS]]],
      },
      { q: 'Is the ceremony outside?', a: 'Yes, in the courtyard, under the open sky. Ask what happens if it rains, and see the space at the same hour as your ceremony to check where the sun falls.' },
      { q: 'Do we need to leave for portraits?', a: 'No. We used the courtyard, a big tree with room under it for the whole wedding party, and the street right outside.' },
    ],
  },
  'vasquez-rocks-engagement': {
    parts: [
      {
        h: 'What worked that day',
        list: [
          'Two outfits: cream on the trail, then a long floral skirt on the rocks.',
          'A skirt with some length to it. It is often windy up there, and the wind did half the work.',
          'A striped blanket, so they could sit down and forget about me.',
          'Starting early. We had the trail in the sun and the rocks at sunset.',
        ],
      },
      {
        h: 'Before you pick a date',
        p: [
          [
            'The county says a hired photographer needs a permit from FilmLA here. Its permit page also says filming in county parks is only allowed Monday to Friday, so plan on a weekday. In its Natural Areas, which is what Vasquez Rocks is, it asks for a visit beforehand and a county monitor on the day. Allow time and money for that.',
            [
              ['The county says', COUNTY_PARKS],
              ['Its permit page', COUNTY_PERMIT],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'When is the light best?', a: 'The stone turns orange in the last hour of sun. After the sun goes behind the ridge you get about ten more minutes of soft light. Check what time the park closes first.' },
      { q: 'Do we have to climb the rocks?', a: 'No. There is flat ground with the rocks behind it, and some of these photos are on the trail.' },
    ],
  },
  'angeles-forest-engagement': {
    parts: [
      {
        h: 'Why take engagement photos in the forest?',
        p: ['If the beach and downtown don’t feel like you, this looks like neither one. This couple got a road, a cliff, tall pines and open grass in one session, and photos that could be a long way from Los Angeles.'],
      },
    ],
    questions: [
      { q: 'What should we bring?', a: 'Shoes you can walk in and a coat, even in summer. Fill the car first and download the map, because there is little or no phone signal.' },
      { q: 'What should we wear for engagement photos in the woods?', a: 'Something light, so you stand out from the dark trees. In the pines they had pale shirts, dark jeans and boots, which are easy to run around in.' },
      { q: 'Can we change outfits there?', a: 'Yes, they did. Pick a second outfit that is easy to put on in a car.' },
    ],
  },
  'an-engagement-session-guide-for-couples-from-outfits-to-poses': {
    last: true,
    parts: [
      {
        h: 'How the time goes',
        list: [
          'First 15 minutes: we walk and talk. These photos are for warming up, so don’t judge them.',
          'Next half hour: your first outfit.',
          'A short break to change, or to move to a second spot.',
          'Last half hour before sunset: the best light. Save your favorite outfit for this.',
          'After the sun is down: stay ten more minutes. The light turns soft and blue.',
        ],
      },
      {
        h: 'If one of you hates photos',
        p: ['That is common, and it goes away faster if you have something to do. Bring a blanket, a coffee or a song you both like. Tell me beforehand, and I will start with walking and leave the close photos for later.'],
      },
    ],
    questions: [
      { q: 'How far ahead should we book?', a: 'If you want the photos on save-the-dates, plan the session before you need to order them, with a few weeks to spare. If not, choose the season you like best.' },
      {
        q: 'Do we need a permit?',
        a: ['Sometimes. Many beaches and parks around Los Angeles ask for one when you hire a photographer. Here is what each place asks for.', [['what each place asks for', '/guides/photo-permits-los-angeles/']]],
      },
      { q: 'How many outfits should we bring?', a: 'Two is plenty. One dressed up and one you would wear on a normal weekend.' },
    ],
  },
  'what-is-boudoir-photography': {
    last: true,
    parts: [
      {
        h: 'Getting ready',
        list: [
          'Wear loose clothes on the way. Tight waistbands and straps leave marks that take a while to fade.',
          'Eat something first, and bring water.',
          'Leave the rest of the day open, so you are not watching the clock.',
        ],
      },
      {
        h: 'More to read',
        p: [
          [
            'I wrote a longer guide on what to wear, and another on what boudoir photography costs in Los Angeles.',
            [
              ['what to wear', '/guides/what-to-wear-for-boudoir-photos/'],
              ['what boudoir photography costs', '/guides/boudoir-photography-cost-los-angeles/'],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'What does boudoir mean?', a: 'It is a French word for a woman’s private room, a place to dress or be alone. The photos took the name because they are often made in a room like that.' },
      { q: 'What does a boudoir photographer do?', a: ['Plans the shoot with you, sets the light, and tells you how to sit, stand and move so you don’t have to know how to pose. Then they edit the photos and keep them private. Here is how I work as a boudoir photographer in Los Angeles.', [['boudoir photographer in Los Angeles', '/boudoir/']]] },
      { q: 'Is boudoir the same as nude photography?', a: 'No. Most people keep something on, like lingerie, a robe or a shirt. You decide how much you show.' },
      { q: 'Does my face have to be in the photos?', a: 'No. A shoulder, a hand or your back by a window can say enough. Tell me before we start.' },
    ],
  },
};
