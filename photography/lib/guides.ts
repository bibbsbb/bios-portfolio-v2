import { photosOf } from '@/lib/content';
import { BEACH_PHOTOS, BEACH_RULES, BEACH_WEDDINGS, EL_SEGUNDO_FILM, GUIDE, from, story, type Para, type Question } from '@/lib/places';
import type { Photo } from '@/lib/site';
import { lightOn } from '@/lib/sun';

export type GuidePart = {
  h?: string;
  p?: Para[];
  list?: string[];
  /** Times or names on the left, what goes with them on the right. */
  rows?: [name: string, text: string, href?: string][];
  /** The date picker that shows the light. */
  light?: boolean;
  photo?: Photo;
  alt?: string;
};
export type Guide = {
  slug: string;
  name: string;
  line: string;
  description: string;
  cover: Photo;
  /** The part of the cover to keep in view when it is cropped. */
  at?: string;
  alt: string;
  published: string;
  parts: GuidePart[];
  questions: Question[];
  /** Wedding stories to show at the end, or the gallery that fits better. */
  more?: [string, string];
  gallery?: { label: string; href: string };
  ask: { label: string; href: string };
};

const adamson = photosOf(story('the-adamson-house-wedding'));
const millwick = photosOf(story('millwick-wedding-venue'));
const FAA = 'https://www.faa.gov/uas/getting_started/laanc';
const FILMLA = 'https://filmla.com/?p=18683';

const longDay = lightOn('2027-06-21')!;
const shortDay = lightOn('2027-12-21')!;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const byMonth = MONTHS.map((name, i): [string, string] => {
  const light = lightOn(`2027-${String(i + 1).padStart(2, '0')}-15`)!;
  return [name, `${light.start} to ${light.sunset}`];
});

// Permit and airspace facts were checked on the linked official pages in December 2026.
export const newGuides: Guide[] = [
  {
    slug: 'wedding-day-photo-timeline',
    name: 'Wedding day photo timeline',
    line: 'How long photos take, and where to put them in the day',
    description:
      'How to plan a wedding day photo timeline around sunset: first look, family photos, portraits and a sample schedule, from a Los Angeles wedding photographer.',
    cover: adamson[25],
    alt: 'A bride and her bridesmaids in bright dresses walking beside a pool under a tiled roof',
    published: '2026-12-22',
    parts: [
      {
        p: [
          ['Good wedding photos need two things from the schedule: enough time, and the right light. Plan from sunset backward and most of the day falls into place.', []],
        ],
      },
      {
        h: 'Start with sunset',
        p: [
          `Look up sunset for your date before you set the ceremony time. In Los Angeles it moves by more than three hours over the year, from ${shortDay.sunset} in late December to ${longDay.sunset} in late June. Keep 20 minutes of the last hour for the two of you.`,
        ],
        light: true,
      },
      {
        h: 'A sample day in late September',
        p: ['Sunset is around 6:50 PM. The ceremony is at 4:30 and lasts half an hour.'],
        rows: [
          ['1:30 PM', 'Getting ready, the dress, the rings and the invitation'],
          ['2:30 PM', 'First look, then portraits of the two of you'],
          ['3:00 PM', 'The wedding party'],
          ['3:25 PM', 'Close family'],
          ['4:00 PM', 'Out of sight while guests arrive'],
          ['4:30 PM', 'Ceremony'],
          ['5:00 PM', 'Cocktail hour, and the room before anyone sits down'],
          ['6:00 PM', 'Guests sit down to dinner'],
          ['6:25 PM', 'Twenty minutes outside, just the two of you'],
          ['6:50 PM', 'Sunset, then toasts and dancing'],
        ],
        photo: from('weddings', 'set-3', 0),
        alt: 'A couple walking hand in hand through tall grass above the hills at sunset',
      },
      {
        h: 'First look or no first look',
        p: [
          'If you see each other before the ceremony, most of the portraits are finished before guests arrive, and you get to go to your own cocktail hour.',
          'If you would rather wait for the aisle, wait. Family and wedding party photos then move to cocktail hour, and so do most of the portraits of the two of you. Start the ceremony at least two and a half hours before sunset.',
          [
            'It can go fast. At one wedding at Millwick we did the first look, portraits on top of a parking garage and the family photos in 30 minutes. The traffic was light and the coordinator was excellent. Give yourself longer.',
            [['Millwick', '/blog/millwick-wedding-venue/']],
          ],
        ],
        photo: millwick[59],
        alt: 'A bride and groom walking away hand in hand up a wide concrete ramp, in black and white',
      },
      {
        h: 'Family photos that don’t drag on',
        list: [
          'Write the groups down, with names. Allow about three minutes for each.',
          'Ask one person who knows both families to call people over.',
          'Tell everyone the place and the time the day before.',
          'Start with grandparents and small children, then let them go.',
        ],
      },
      {
        h: 'Where the time goes',
        list: [
          'Hair and makeup run late more often than anything else. Don’t be last in the chair.',
          'Every change of place costs more than the drive. Add time to park and to gather people.',
          'Get ready in a room with a big window, and keep one corner of it clear.',
        ],
      },
    ],
    questions: [
      {
        q: 'How long do wedding photos take?',
        a: 'Plan on about 30 minutes for the two of you, 30 for family and 20 to 30 for the wedding party, plus 20 minutes near sunset.',
      },
      { q: 'What if it rains?', a: 'Ask your venue now for a covered spot with window light. It is the best backup, and it is often a good photo anyway.' },
      {
        q: 'Do we need a permit for portraits away from the venue?',
        a: ['It depends on the spot. FilmLA says wedding photos often don’t need one, but some county parks and beaches do. Tell me where you want to go and we can check early.', [['FilmLA', FILMLA]]],
      },
    ],
    more: ['the-adamson-house-wedding', 'millwick-wedding-venue'],
    ask: { label: 'Book your wedding', href: '/contact/#wedding' },
  },
  {
    slug: 'what-to-wear-for-family-photos',
    name: 'What to wear for family photos',
    line: 'Clothes, timing and how to keep small children happy',
    description:
      'What to wear for family photos, when to schedule them and how to keep kids happy, from a family photographer in Los Angeles and the South Bay.',
    cover: from('families', 'set-0', 0),
    at: '50% 45%',
    alt: 'A mother holding a toddler while her older daughter hugs her, in a field of dry grass',
    published: '2026-12-22',
    parts: [
      { p: ['The best family photos look like your family on a good day. Clothes and timing help more than posing does.'] },
      {
        h: 'Pick one outfit first',
        p: ['Start with the person who is hardest to dress. Take two or three colors from what they wear and dress everyone else in those. You want to look like you belong together, not like a team.'],
      },
      {
        h: 'What works',
        list: [
          'Solid colors. Busy patterns pull the eye away from faces.',
          'If you love a pattern, give it to one person.',
          'Texture: linen, denim, knits.',
          'Shoes the kids can run in, or bare feet on sand.',
          'Clothes you can sit, lift and kneel in. Try it at home first.',
        ],
      },
      {
        h: 'What to leave at home',
        list: ['Big logos and slogans.', 'Neon, which throws its color onto skin.', 'Very fine stripes, which can shimmer on a screen.', 'Anything new that itches.'],
        photo: from('families', 'set-6', 0),
        alt: 'A mother walking through a garden with a toddler on her arm and her son by the hand',
      },
      {
        h: 'Choose the hour',
        p: ['Outdoors, start about an hour and a half before sunset. If your children are done for the day by then, come in the morning, or let me come to you and use the light at home.'],
        light: true,
      },
      {
        h: 'With small children',
        list: [
          'Feed them first and bring a snack that doesn’t stain.',
          'Don’t rehearse smiling. Tell them we are going to play.',
          'Bring the toy they can’t leave without.',
          'Let the first ten minutes be messy. They need to get used to me.',
        ],
        photo: from('families', 'set-5', 0),
        alt: 'Parents swinging their daughter between them on a lawn, a baby on the mother’s arm',
      },
      {
        h: 'Where to go',
        p: [
          [
            'A place your children already know is easier than a famous one: your yard, your park, your beach. I have written down good spots in Torrance, Manhattan Beach and Redondo Beach.',
            [
              ['Torrance', '/torrance-photographer/'],
              ['Manhattan Beach', '/manhattan-beach-photographer/'],
              ['Redondo Beach', '/redondo-beach-photographer/'],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Should we all match?', a: 'No. Pick two or three colors that go together and let everyone wear them differently.' },
      { q: 'Can we bring the dog?', a: 'Tell me when you book, so we can pick a place that allows dogs. Bring a leash, treats and one person who can hold the dog between photos.' },
      { q: 'What if a child has a bad day?', a: 'We slow down, take a break or let them lead. Some of the best photos come right after.' },
    ],
    more: ['angeles-forest-engagement', 'vasquez-rocks-engagement'],
    ask: { label: 'Book a session', href: '/contact/#family' },
  },
  {
    slug: 'maternity-photo-guide',
    name: 'Maternity photo guide',
    line: 'When to schedule, what to wear and where to go',
    description: 'When to take maternity photos, what to wear and where to go, in the studio, at home or on a beach in Los Angeles and the South Bay.',
    cover: from('families', 'set-7', 1),
    at: '60% 40%',
    alt: 'An expecting couple walking hand in hand through shallow water past the rocks',
    published: '2026-12-22',
    parts: [
      {
        h: 'When to do it',
        p: [
          'A good window is 28 to 34 weeks. You have a clear shape by then and can still move around comfortably. With twins, plan earlier. How you feel matters more than the number, and your doctor’s advice comes before any photo.',
          'Book a date early, and leave room to move it.',
        ],
      },
      {
        h: 'What to wear',
        list: [
          'Something close to the body, so the shape shows.',
          'One long, light dress if we are outdoors. It moves well in the wind.',
          'Plain layers for the studio: a shirt, a knit, denim.',
          'Loose clothes on the way there. Tight waistbands leave marks.',
        ],
        photo: from('families', 'set-1', 0),
        alt: 'An expecting couple sitting close in warm window light, both laughing',
      },
      {
        h: 'Studio, home or beach',
        p: [
          'The studio is quiet and simple, with a chair close by. Home is the easiest, and the photos mean more later. The beach gives you the most light and the most weather.',
          ['For the beach, my South Bay guide has the best hour for every month.', [['South Bay guide', '/guides/south-bay-beach-photos/']]],
        ],
        photo: from('families', 'set-2', 1),
        alt: 'An expecting mother in white lace and a flower crown on a pebble beach at sunset',
      },
      { h: 'Bring', list: ['Water and a snack.', 'Flat shoes and a warm layer.', 'Your partner, your children, or nobody at all.', 'One small thing for the baby, if you want it in a photo.'] },
    ],
    questions: [
      { q: 'Can my partner and kids be in the photos?', a: 'Yes. We can do some with everyone and some of you alone.' },
      { q: 'What if the baby comes early?', a: 'Look after yourselves first. We can move the date, or photograph the baby when you are ready.' },
      {
        q: 'What should everyone else wear?',
        a: ['Solid colors that go with yours. There is more in the family photo guide.', [['the family photo guide', '/guides/what-to-wear-for-family-photos/']]],
      },
    ],
    more: ['wayfarers-chapel-wedding', 'angeles-forest-engagement'],
    ask: { label: 'Book a session', href: '/contact/#family' },
  },
  {
    slug: 'portrait-and-branding-shoot-prep',
    name: 'Portrait and branding prep',
    line: 'Outfits, shapes and what to do with your hands',
    description: 'How to prepare for a portrait or personal branding shoot in Los Angeles: where the photos will be used, what to wear and what to bring.',
    cover: from('portraits', 'shoot-31', 0),
    at: '50% 20%',
    alt: 'A woman in a red suit sitting on a red sofa, chin on her hand',
    published: '2026-12-22',
    parts: [
      { p: ['You don’t need to know how to pose. You do need to know what the photos are for.'] },
      {
        h: 'Start with where they will go',
        p: ['List every place you will use the photos. The shape of each one changes how I frame it.'],
        rows: [
          ['Website banner', 'Wide, with empty space at one side for words'],
          ['Profile photo', 'Close and simple, because it will be tiny'],
          ['Press', 'One upright and one wide, both plain'],
          ['Social posts', 'Upright, with details and hands at work'],
        ],
      },
      {
        h: 'Three outfits are enough',
        list: [
          'One you would wear to meet your best client.',
          'One you would wear on a normal day.',
          'One you love and never get to wear.',
          'Try each one on sitting down. Steam them, and carry them on hangers.',
        ],
        photo: from('portraits', 'shoot-2', 2),
        alt: 'A woman with short silver hair in a black blazer, one hand on her hip',
      },
      {
        h: 'Face and hair',
        list: [
          'Get a haircut a week before, not the day before.',
          'If you wear makeup, wear a little more than usual. Lights take some of it away.',
          'If you always wear glasses, wear them. Clean them and tell me if they reflect.',
        ],
      },
      {
        h: 'On the day',
        p: ['I will tell you where to stand, where to look and what to do with your hands. Bring music you like and one thing you use in your work. The first few photos are for warming up, so don’t judge those.'],
        photo: from('portraits', 'shoot-23', 0),
        alt: 'A woman in a hat and white shirt, seen in a large round mirror',
      },
    ],
    questions: [
      { q: 'I hate having my photo taken. Will this work?', a: 'Yes. Plenty of people feel that way. We start slowly and I give you something to do, so you are not just standing there.' },
      { q: 'Studio or on location?', a: 'A studio if you want the photos to last and work anywhere. Your own workplace if the place is part of the story.' },
      { q: 'Can my team come too?', a: 'Yes. Tell me how many people, and whether you need a photo of everyone together.' },
    ],
    gallery: { label: 'See the portraits', href: '/portrait-branding/' },
    ask: { label: 'Book a portrait shoot', href: '/contact/#portrait' },
  },
  {
    slug: 'how-to-brief-a-fashion-shoot',
    name: 'How to brief a fashion shoot',
    line: 'What to send a photographer so the quote is right the first time',
    description: 'What to put in a fashion or editorial photo brief: looks, references, crew, usage, location and permits in Los Angeles, with a checklist you can copy.',
    cover: from('portraits', 'shoot-28', 0),
    at: '50% 35%',
    alt: 'A model in snakeskin boots standing on dark rocks under an orange and blue sky',
    published: '2026-12-22',
    parts: [
      { p: ['A good brief fits on one page. It says what you are making, who it is for and what has to be true when you are done.'] },
      {
        h: 'Copy this list',
        rows: [
          ['What it is for', 'Lookbook, campaign, magazine story, online shop'],
          ['Looks', 'How many, and which ones you can’t lose'],
          ['References', 'Six to ten pictures, with a note on what you like in each'],
          ['Shapes', 'Upright, wide or square, and how many of each'],
          ['Crew', 'Who books the model, hair, makeup and styling'],
          ['Usage', 'Where the photos will run, and for how long'],
          ['Dates', 'The shoot, and the day you need the files'],
          ['Budget', 'A range is fine'],
        ],
        photo: from('portraits', 'shoot-43', 0),
        alt: 'A model in a black turtleneck, one arm out, in black and white',
      },
      {
        h: 'References that help',
        p: ['Say what you like about a picture: the light, the pose, the color, the mood. Ten pictures that agree with each other help more than fifty that don’t.'],
      },
      {
        h: 'How many looks fit in a day',
        p: ['It depends on hair and makeup more than on the camera. Clothing changes are quick. A new hairstyle or a new location is not. Put the looks in an order where hair and makeup only build up.'],
      },
      {
        h: 'Location and permits',
        p: [
          [
            'A studio is the simplest. Streets, parks and beaches in Los Angeles usually need a permit for a commercial shoot, often through FilmLA, and each city has its own rules. El Segundo, for example, likes ten business days’ notice to hold a park.',
            [
              ['FilmLA', BEACH_PHOTOS],
              ['El Segundo', EL_SEGUNDO_FILM],
            ],
          ],
        ],
        photo: from('portraits', 'shoot-22', 0),
        alt: 'A woman in a long coral dress, arms spread, in front of a garden waterfall',
      },
    ],
    questions: [
      { q: 'What does usage mean?', a: 'Where the photos will appear, and for how long. A post on your own page and a national ad are different jobs, so it changes the price.' },
      { q: 'We don’t have a crew. Is that a problem?', a: 'No. Say so in the brief, and we can talk about who you need.' },
      { q: 'Do you shoot film?', a: 'Yes. Medium format film, 35mm film and digital, whichever suits the picture.' },
    ],
    gallery: { label: 'See the editorial work', href: '/portrait-branding/' },
    ask: { label: 'Send me your brief', href: '/contact/#fashion' },
  },
  {
    slug: 'how-to-plan-an-aerial-shoot',
    name: 'How to plan an aerial shoot',
    line: 'Light, wind and the rules near Los Angeles',
    description: 'How to plan drone photos near Los Angeles: airspace near airports, county beach rules, the best light, wind, and what to send before you book.',
    cover: from('aerials', 'view-7', 0),
    alt: 'Dodger Stadium and downtown Los Angeles from the air at golden hour',
    published: '2026-12-22',
    parts: [
      { p: ['With aerial photos the place decides almost everything. Send me a pin on a map first, and the idea second.'] },
      {
        h: 'Check the place first',
        p: [
          ['Around airports the FAA controls the airspace, and a drone needs authorization before it takes off. That covers a lot of Los Angeles, so check early.', [['authorization', FAA]]],
          ['Los Angeles County does not allow drones on its beaches, so photos of the coast have to be planned around that.', [['does not allow drones on its beaches', BEACH_RULES]]],
        ],
      },
      {
        h: 'Pick the light',
        p: ['Low sun shows shape: waves, dunes, roofs. From straight above, it gives long shadows. Midday is better for clear, bright water. Tell me which one you want.'],
        light: true,
        photo: from('aerials', 'view-4', 2),
        alt: 'The white wake of a boat on black water, from straight above',
      },
      { h: 'Plan for weather', p: ['Wind and low cloud are what move a shoot. On the coast the cloud often sits until late morning, most of all in May and June. Choose a second date when you choose the first.'] },
      {
        h: 'Send this',
        rows: [
          ['Place', 'A pin, not just an address'],
          ['Use', 'Property, brand, event or wall art'],
          ['Format', 'Stills, video or both'],
          ['Must have', 'The one photo you can’t do without'],
          ['Access', 'Who owns the property and who can let us in'],
        ],
      },
    ],
    questions: [
      { q: 'Can you fly at our wedding?', a: 'Sometimes. It depends on the airspace, the venue’s rules and the weather. Send me the venue and I will find out.' },
      { q: 'Can I buy a print of one of your aerials?', a: ['Yes. The aerial photos are available as wall art.', [['The aerial photos', '/aerials/']]] },
    ],
    gallery: { label: 'See the aerials', href: '/aerials/' },
    ask: { label: 'Send me the place', href: '/contact/#aerial' },
  },
  {
    slug: 'south-bay-beach-photos',
    name: 'South Bay beach photos',
    line: 'The best hour for every month, and which beaches need a permit',
    description:
      'When to take photos on South Bay beaches, month by month, with permits for El Segundo, Manhattan Beach, Redondo Beach and Torrance.',
    cover: from('families', 'set-3', 0),
    at: '50% 55%',
    alt: 'An expecting mother in a long white dress standing in shallow water at golden hour',
    published: '2026-12-22',
    parts: [
      { p: ['The beaches from El Segundo to Torrance face west, so the sun goes down over the water. The good light starts about an hour and a half before that.'] },
      { h: 'Your date', light: true },
      { h: 'Month by month', p: ['The good light, from start to sunset, in the middle of each month in 2027.'], rows: byMonth },
      {
        h: 'Cloud in early summer',
        p: ['In May and June low cloud often sits on the coast for much of the day. It isn’t bad for photos. The light is soft and nobody squints, but you may not see a sunset. If you want gold, late summer and fall are a safer bet.'],
      },
      {
        h: 'Which beach',
        rows: [
          ['El Segundo', 'Open sand next to the airport', '/el-segundo-photographer/'],
          ['Manhattan Beach', 'The pier and its round red-roofed building', '/manhattan-beach-photographer/'],
          ['Redondo Beach', 'The harbor, the pier and the park above the sand', '/redondo-beach-photographer/'],
          ['Torrance', 'Open sand on one side, the Palos Verdes hills on the other', '/torrance-photographer/'],
        ],
        photo: from('aerials', 'view-4', 0),
        alt: 'The Manhattan Beach Pier and its red-roofed roundhouse seen from straight above',
      },
      {
        h: 'Permits',
        p: [
          [
            'A wedding on a county beach needs a Special Event Use Permit. You apply between 90 days and three weeks before the date. The rules don’t allow alcohol, tents or amplified music.',
            [
              ['Special Event Use Permit', BEACH_WEDDINGS],
              ['The rules', BEACH_RULES],
            ],
          ],
          ['A paid photo shoot can need a permit too, and who gives it depends on the beach. FilmLA keeps the list. Ask me before you settle on one.', [['FilmLA', BEACH_PHOTOS]]],
        ],
        rows: [
          ['El Segundo', 'FilmLA, for Dockweiler State Beach'],
          ['Manhattan Beach', 'FilmLA and the city'],
          ['Redondo Beach', 'FilmLA and the city'],
          ['Torrance', 'Can need one. We check before you book the date'],
        ],
      },
      { h: 'Bring', list: ['A towel and a change of clothes.', 'A warm layer. It cools down fast after sunset.', 'Something to clip your hair back.', 'Bare feet, or shoes that can get wet.'] },
    ],
    questions: [
      { q: 'Is sunrise any good?', a: 'It is quiet and soft, but the sun comes up behind the town, not over the water.' },
      { q: 'Which day is the least crowded?', a: 'A weekday, away from summer. On a warm weekend, walk a few minutes from the pier.' },
      { q: 'What should we wear?', a: ['Solid colors, and something that moves in the wind. My engagement guide and family guide say more.', [['engagement guide', GUIDE], ['family guide', '/guides/what-to-wear-for-family-photos/']]] },
    ],
    more: ['the-adamson-house-wedding', 'wayfarers-chapel-wedding'],
    ask: { label: 'Ask about your date', href: '/contact/' },
  },
];
