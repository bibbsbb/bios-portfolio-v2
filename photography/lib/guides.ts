import { coverOf, photosOf } from '@/lib/content';
import type { Metadata } from 'next';
import { BEACH_PHOTOS, BEACH_RULES, BEACH_WEDDINGS, EL_SEGUNDO_FILM, GUIDE, from, story, type Para, type Question } from '@/lib/places';
import { green, heels, pearls, tuxedo } from '@/lib/mood';
import { share } from '@/lib/share';
import { pageTitle, type Photo } from '@/lib/site';
import {
  COUNTY_PARKS, DUNES, FOREST_FILM, MALIBU_CREEK, PASADENA_FILM, PVE_PERMITS, RPV_FILM, STATE_PAID, STATE_PARKS, spotPhoto,
} from '@/lib/spots';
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
  /** Shows mood images, so it ends with the line that says so. */
  mood?: true;
  ask: { label: string; href: string };
};

export const articleMeta = (page: Guide, base: string): Metadata => ({
  title: pageTitle(page.name),
  description: page.description,
  alternates: { canonical: `${base}${page.slug}/` },
  openGraph: { ...share(page.cover, page.alt), type: 'article' },
});

const adamson = photosOf(story('the-adamson-house-wedding'));
const millwick = photosOf(story('millwick-wedding-venue'));
const rooms = photosOf(story('what-is-boudoir-photography'));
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
      'Plan a wedding day photo timeline around sunset: first look, family photos, portraits and a sample schedule, from a Los Angeles photographer.',
    cover: adamson[29],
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
        photo: millwick[44],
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
          'The studio is quiet and simple, with a chair close by. Home is the easiest. The beach has the best light, but it can be windy.',
          ['For the beach, my South Bay guide has the best hour for every month.', [['South Bay guide', '/guides/south-bay-beach-photos/']]],
        ],
        photo: from('families', 'set-2', 1),
        alt: 'An expecting mother in white lace and a flower crown on a pebble beach at sunset',
      },
      { h: 'Bring', list: ['Water and a snack.', 'Flat shoes and a warm layer.', 'Your partner, your children, or nobody at all.', 'One small thing for the baby, if you want it in a photo.'] },
    ],
    questions: [
      { q: 'Can my partner and kids be in the photos?', a: 'Yes. We can do some with everyone and some of you alone.' },
      { q: 'What if the baby comes early?', a: 'Look after yourselves first. Write to me when you are ready, and we will photograph the baby instead.' },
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
        photo: from('portraits', 'shoot-67', 0),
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
          ['Torrance', 'FilmLA and the city'],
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
  {
    slug: 'beach-wedding-los-angeles',
    name: 'Getting married on the beach',
    line: 'Permits, tides and timing for a small beach wedding in Los Angeles County',
    description:
      'How to plan a beach wedding in Los Angeles County: the permit and when to apply, what the rules don’t allow, tides, wind and the best light.',
    cover: from('weddings', 'set-28', 0),
    at: '50% 30%',
    alt: 'A couple in white holding each other on the beach at sunset',
    published: '2026-12-22',
    parts: [
      { p: ['A beach wedding is simple once you accept what the beach won’t let you do. Keep the ceremony short, keep the party somewhere else, and choose the time for the light.'] },
      {
        h: 'Get the permit',
        p: [
          ['County beaches need a Special Event Use Permit for a wedding, even a small one. You can apply from 90 days before the date and no later than three weeks before. Applying doesn’t hold the date, so have a second one ready.', [['Special Event Use Permit', BEACH_WEDDINGS]]],
          'The county’s paperwork also lists permit fees, a refundable deposit and a liability insurance certificate for $1 million. Ask the permit office which of these apply to your group. The number is (424) 526-7880.',
        ],
      },
      {
        h: 'What isn’t allowed',
        p: [['The beach rules are short and strict. Tables and chairs are not on this list, but you need the permit for any set-up. If you want an exception, ask the permit office before you plan around it.', [['The beach rules', BEACH_RULES]]]],
        list: ['Alcohol', 'Amplified music', 'Tents', 'Glass', 'Dogs and other animals'],
        photo: from('weddings', 'set-28', 2),
        alt: 'A groom spinning a bride at the edge of the ocean at sunset',
      },
      {
        h: 'Pick the time',
        p: ['Start the ceremony about an hour and a half before sunset. That leaves time for family photos, and the best light for the two of you.'],
        light: true,
      },
      {
        h: 'Plan around the beach',
        rows: [
          ['Tide', 'Look it up for your exact hour. High tide can take away half the sand'],
          ['Wind', 'It usually builds in the afternoon. Tie down the veil, the arch and the paper'],
          ['Sound', 'Waves are loud. Keep guests close and choose someone with a strong voice'],
          ['Guests', 'Tell them to bring a layer and shoes they can take off'],
          ['Parking', 'Permit fees don’t include it. Send people early on a warm weekend'],
        ],
      },
      {
        h: 'Or get married above the beach',
        p: [
          [
            'If you want music, dinner and a glass of wine, look at a venue with an ocean view and walk down to the sand for portraits. I wrote about four of them.',
            [['I wrote about four of them', '/blog/ocean-view-wedding-venues-palos-verdes/']],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Do we need a permit for ten people?', a: ['The county says every organized group needs one, and it lists weddings as an example.', [['The county says', BEACH_WEDDINGS]]] },
      { q: 'Does the photographer need a separate permit?', a: ['Maybe. A paid shoot on a county beach goes through FilmLA. Ask about it when you apply for the wedding permit.', [['FilmLA', BEACH_PHOTOS]]] },
      { q: 'Can we have a dog in the ceremony?', a: 'Not on a county beach. The rules don’t allow any animals on the sand.' },
    ],
    more: ['the-adamson-house-wedding', 'wayfarers-chapel-wedding'],
    ask: { label: 'Ask about your date', href: '/contact/#wedding' },
  },
  {
    slug: 'photo-permits-los-angeles',
    name: 'Photo permits around Los Angeles',
    line: 'Who to ask at beaches, parks, forests and city halls',
    description:
      'Do you need a permit for engagement, wedding or family photos in Los Angeles? What FilmLA, county and state parks, the forest and local cities say.',
    cover: spotPhoto('forest-pines'),
    at: '50% 70%',
    alt: 'A couple walking between tall, thin pines in Angeles National Forest, the sun behind the trees',
    published: '2026-12-22',
    parts: [
      {
        p: [
          'There isn’t one rule. It depends on who runs the land and what the photos are for. Two places a mile apart can have opposite answers.',
          'I checked these with each office’s own page in December 2026. Rules and fees change, so look again before your shoot.',
        ],
      },
      {
        h: 'The short version',
        rows: [
          ['City streets', 'Photos just for you usually don’t need one, FilmLA says'],
          ['County beaches', 'A paid shoot goes through FilmLA, and some cities want their own permit too'],
          ['County parks', 'Yes, if you hire a photographer'],
          ['State parks', 'Yes, if you pay a photographer. Insurance too'],
          ['National forest', 'No, for five people or fewer who follow the conditions'],
          ['Private venues', 'Ask the venue. It is often part of your rental'],
        ],
      },
      {
        h: 'City of Los Angeles',
        p: [['FilmLA handles permits for the city. It says that, with few exceptions, you don’t need one when the photos are strictly for personal use and cause little or no public impact. Wedding and family photos are on that list. Ads and brand shoots are not.', [['It says', FILMLA]]]],
        photo: spotPhoto('dtla-crossing'),
        alt: 'A couple hugging in a downtown crosswalk lined with palm trees',
      },
      {
        h: 'County parks',
        p: [['Los Angeles County is stricter. If a professional takes your wedding or special occasion photos in a county park, that photographer needs a permit through FilmLA. There is a yearly photo badge for photographers, but it doesn’t work at Vasquez Rocks, the Arboretum, the botanical gardens or Castaic Lake.', [['Los Angeles County is stricter', COUNTY_PARKS], ['Vasquez Rocks', '/photoshoot-locations/vasquez-rocks/']]]],
      },
      {
        h: 'Beaches',
        p: [['Manhattan Beach, Redondo Beach and Torrance need a permit from FilmLA and from the city. So do some Malibu beaches, including Zuma and Point Dume. The South Bay guide lists our local ones.', [['need a permit from FilmLA and from the city', BEACH_PHOTOS], ['The South Bay guide', '/guides/south-bay-beach-photos/']]]],
      },
      {
        h: 'State parks',
        p: [['Malibu Creek and Leo Carrillo are state parks. The state counts any photographer you pay as commercial, and it names engagement and wedding photos. That means a permit and proof of insurance. Call the park’s film coordinator and describe the shoot.', [['Malibu Creek', MALIBU_CREEK], ['The state counts', STATE_PAID], ['proof of insurance', STATE_PARKS]]]],
        photo: spotPhoto('creek-grass'),
        alt: 'A couple kissing in tall golden grass at Malibu Creek State Park',
      },
      {
        h: 'National forest and desert',
        p: [['In Angeles National Forest the number of people decides. Five or fewer need no permit if they meet the conditions, six to eight need a free authorization, and nine or more may need a full permit. At the Imperial Sand Dunes you need a vehicle permit from October to mid-April.', [['the number of people decides', FOREST_FILM], ['Imperial Sand Dunes', DUNES]]]],
      },
      {
        h: 'Other cities',
        p: [
          [
            'El Segundo, Palos Verdes Estates and Rancho Palos Verdes each have their own permits. Rancho Palos Verdes wants 30 days for a commercial shoot on city land. Pasadena doesn’t need one for personal photos at City Hall, but it asks photographers for a business license.',
            [
              ['El Segundo', EL_SEGUNDO_FILM],
              ['Palos Verdes Estates', PVE_PERMITS],
              ['Rancho Palos Verdes', RPV_FILM],
              ['Pasadena', PASADENA_FILM],
            ],
          ],
        ],
      },
      { h: 'What to tell them', list: ['The date, the time and how long.', 'How many people will be there.', 'What the photos are for.', 'What you are bringing: lights, stands, a drone, chairs.'] },
    ],
    questions: [
      { q: 'What happens without a permit?', a: 'A ranger or officer can ask you to stop and leave, and there can be a fine. It isn’t worth the risk on the one evening you picked.' },
      { q: 'Who pays for it?', a: 'The photographer usually applies, since the office wants to know who is working. Ask for the fee to be in your quote, so it isn’t a surprise.' },
      { q: 'How early should we ask?', a: 'A month is safe for most places. Some answer in a few days, and some want 30.' },
    ],
    gallery: { label: 'See the photoshoot locations', href: '/photoshoot-locations/' },
    ask: { label: 'Ask about a place', href: '/contact/' },
  },
  {
    slug: 'how-to-plan-a-proposal',
    name: 'How to plan a proposal',
    line: 'Where to stand, what to say to the photographer and how to keep the secret',
    description:
      'How to plan a surprise proposal with a photographer in Los Angeles: choosing the spot, the signal, where to stand, timing for sunset and a backup plan.',
    cover: spotPhoto('malaga-cliffs'),
    at: '50% 85%',
    alt: 'A couple standing close above the ocean at sunset, with cliffs behind them',
    published: '2026-12-22',
    parts: [
      { p: ['A proposal lasts about a minute. The planning is there so that you don’t have to think during that minute.'] },
      {
        h: 'Choose a place that makes sense',
        p: [['It should be somewhere you two would go anyway, or the surprise is over before you park. Look for open space, a view behind you and a spot where a photographer can stand without looking strange. The photoshoot locations page has places I know.', [['The photoshoot locations page', '/photoshoot-locations/']]]],
      },
      { h: 'Choose the time', p: ['About 40 minutes before sunset. You get warm light for the question and enough of it left for photos afterward.'], light: true },
      {
        h: 'Make the plan with your photographer',
        list: [
          'Send a map pin and a photo of the exact spot.',
          'Send a photo of what you will wear that day.',
          'Agree on which way you will face. Side on to the camera is best.',
          'Pick a signal, like taking off your jacket.',
          'Share your location by phone, and use a contact name that won’t give it away.',
        ],
        photo: spotPhoto('rpv-vicente'),
        alt: 'A couple with their foreheads together at sunset',
      },
      { h: 'In the moment', list: ['Stop, turn and face each other before you kneel.', 'Kneel slowly and stay down. Nerves make everyone rush.', 'Hold the ring box low, so it doesn’t cover your face.', 'Then forget the camera.'] },
      { h: 'Afterward', p: ['Take ten minutes alone before anyone calls family. Then use the light that is left for portraits. These can also be your engagement photos.'], photo: spotPhoto('malaga-lift'), alt: 'A man lifting his partner in the air on a stone beach at sunset' },
      { h: 'If it goes wrong', p: ['Have a second place that is close and covered, for rain. If you are running late, send one word and keep walking. The photographer waits. If the spot is full of people, walk a little farther.'] },
    ],
    questions: [
      { q: 'How early should we plan it?', a: 'Three or four weeks is comfortable. It can be done in less if the place doesn’t need a permit.' },
      { q: 'What if my partner sees the photographer?', a: 'On a beach or a trail, a person with a camera looks normal. Keep some distance and they are part of the view.' },
      { q: 'Can family be there?', a: 'Yes. Have them wait out of sight and walk in after the answer.' },
    ],
    more: ['angeles-forest-engagement', 'vasquez-rocks-engagement'],
    ask: { label: 'Plan it with me', href: '/contact/#engagement' },
  },
  {
    slug: 'how-to-choose-a-wedding-photographer',
    name: 'How to choose a wedding photographer',
    line: 'What to look at, what to ask and what to get in writing',
    description:
      'How to choose a wedding photographer: why to ask for a full wedding, ten questions to ask on the call, what the contract should say and warning signs.',
    cover: adamson[32],
    at: '50% 45%',
    alt: 'A bride by a tiled fireplace at the Adamson House in Malibu, her long veil spread over the floor',
    published: '2026-12-22',
    parts: [
      { p: ['You will spend more of the day beside your photographer than beside most of your guests. Look at the pictures first, then decide if you like the person.'] },
      {
        h: 'Ask for a whole wedding',
        p: [
          [
            'Anyone can show ten good photos. Ask to see one full day, from getting ready to the last dance. Look at the dark reception, the family groups and the midday sun. Here are two of mine, at Millwick and at the Virginia Country Club.',
            [
              ['Millwick', '/blog/millwick-wedding-venue/'],
              ['the Virginia Country Club', '/blog/virginia-country-club-wedding/'],
            ],
          ],
        ],
      },
      {
        h: 'Ten questions for the call',
        list: [
          'Are you free on our date, and will it be you?',
          'How many hours are included, and what does an extra hour cost?',
          'How do you work on the day? Do you direct people or stay back?',
          'Have you worked in a dark room or in harsh sun like ours?',
          'What happens if you are sick?',
          'How do you back up the photos, that night and after?',
          'How many photos do we get, and when?',
          'Can we print them ourselves?',
          'Do you have the insurance our venue asks for?',
          'What do you need from us?',
        ],
      },
      {
        h: 'Get it in writing',
        rows: [
          ['The day', 'Date, places, start and end times'],
          ['The money', 'Total, deposit, due dates, travel and extra hours'],
          ['The photos', 'About how many, how they arrive and by when'],
          ['Changes', 'What happens if you move the date, or if either side cancels'],
          ['Use', 'Whether the photos can be shown online. Say so if you want them private'],
        ],
      },
      { h: 'Warning signs', list: ['No full wedding to show you.', 'No contract, or pressure to pay today.', 'Every photo has the same light.', 'Slow or unclear answers before you have booked.'] },
      { h: 'Then meet', p: ['A short call tells you a lot. You want someone who listens, asks about your families and makes you feel calm. That feeling shows in the photos.'] },
    ],
    questions: [
      { q: 'How early should we book?', a: 'As soon as you have the date and the venue. Saturdays in the warm months go first.' },
      { q: 'Do we need a second photographer?', a: 'It helps with a large guest list, or when you are both getting ready at the same time in different places.' },
      { q: 'What does it cost?', a: ['It varies a lot. The cost guide explains what goes into a price, and I send a quote for each wedding.', [['The cost guide', '/guides/wedding-photography-cost-los-angeles/']]] },
    ],
    more: ['la-venta-inn-wedding', 'millwick-wedding-venue'],
    ask: { label: 'Ask about your date', href: '/contact/#wedding' },
  },
  {
    slug: 'wedding-photography-cost-los-angeles',
    name: 'What wedding photography costs in Los Angeles',
    line: 'The averages, what moves the price and how to compare quotes',
    description:
      'What wedding photography costs in Los Angeles: the national averages, what moves a quote up or down, what to check is included and how to spend less.',
    cover: coverOf(story('virginia-country-club-wedding'))!,
    alt: 'A wedding at the Virginia Country Club in Long Beach',
    published: '2026-12-23',
    parts: [
      {
        p: [
          'Couples in the United States pay about $3,000 for a wedding photographer on average, according to The Knot. Los Angeles is an expensive city, so I would plan for a full day here to cost more than that.',
        ],
      },
      {
        h: 'What couples pay',
        rows: [
          ['Lower budgets', '$1,500'],
          ['Middle', '$2,800'],
          ['Higher budgets', '$4,700'],
          ['Average', '$3,000'],
        ],
      },
      {
        p: [
          [
            'Those are national numbers from The Knot, updated in May 2026. I have not found a Los Angeles figure that shows how it was counted, so I have left it out. Three quotes from photographers whose work you like will tell you more.',
            [['The Knot', 'https://www.theknot.com/content/average-cost-wedding-photographer']],
          ],
        ],
      },
      {
        h: 'What moves the price',
        rows: [
          ['Hours', 'Usually the biggest part. Getting ready through the last dance is a long day'],
          ['A second photographer', 'Another person for the whole day'],
          ['Experience', 'You are paying for someone who has seen a dark room and a late ceremony before'],
          ['Film', 'Every roll is bought, developed and scanned'],
          ['Albums and prints', 'Often extra'],
          ['Travel', 'Miles, flights and a room if the wedding is far away'],
          ['Speed', 'A rush on the photos can cost more'],
        ],
      },
      {
        h: 'What the hours cover',
        p: [
          [
            'The day itself is only part of the work. There is planning before it, and sorting, editing and backing up after. Before you ask for quotes, write a photo timeline, so everyone prices the same day.',
            [['photo timeline', '/guides/wedding-day-photo-timeline/']],
          ],
        ],
      },
      {
        h: 'How to compare two quotes',
        list: [
          'Count the hours in each one.',
          'Check that the person you like is the person who comes.',
          'Ask how many photos you get, and when.',
          'Ask if you can download and print them yourself.',
          'Look for travel, parking, tax and overtime.',
          'Read what happens if you move the date.',
        ],
      },
      {
        h: 'Ways to spend less',
        list: [
          'Book fewer hours. Skip getting ready, or the end of the dancing.',
          'Marry on a weekday or in winter, and ask if the price changes.',
          'Keep everything in one place, so no hours go to driving.',
          'Leave the album for your first anniversary.',
          'Have a small wedding first and the party later.',
        ],
      },
      {
        h: 'Permits and fees',
        p: [
          [
            'Some parks, beaches and cities charge for wedding photos, and that is separate from the photographer. The permit guide lists them.',
            [['permit guide', '/guides/photo-permits-los-angeles/']],
          ],
        ],
      },
    ],
    questions: [
      {
        q: 'What do you charge?',
        a: ['Every wedding gets its own quote. Send me the date, the place and the hours you need.', [['Send me the date', '/contact/#wedding']]],
      },
      { q: 'Is a cheaper photographer a bad idea?', a: 'Not always. Someone new can be very good. Ask to see one whole wedding, and get everything in writing.' },
      { q: 'Do we need a second photographer?', a: 'It helps with a large guest list, or when you are both getting ready at the same time in different places.' },
      {
        q: 'What should we ask before we book?',
        a: ['There are ten questions in how to choose a wedding photographer.', [['how to choose a wedding photographer', '/guides/how-to-choose-a-wedding-photographer/']]],
      },
    ],
    more: ['virginia-country-club-wedding', 'millwick-wedding-venue'],
    ask: { label: 'Ask for a quote', href: '/contact/#wedding' },
  },
  {
    slug: 'boudoir-photography-cost-los-angeles',
    name: 'What boudoir photography costs in Los Angeles',
    line: 'The national average, what moves the price and what to ask',
    description: 'What boudoir photography costs in Los Angeles: the national average, what changes a quote, what to check is included and how to spend less.',
    cover: rooms[2],
    alt: rooms[2].alt!,
    mood: true,
    published: '2026-12-28',
    parts: [
      {
        p: [
          [
            'A boudoir shoot in the United States costs $338 on average, and most cost between $245 and $467, according to Thumbtack in October 2026. Los Angeles is an expensive city, so I would plan for more than that here.',
            [['Thumbtack', 'https://www.thumbtack.com/p/boudoir-photography-prices']],
          ],
          'Thumbtack doesn’t say if those prices include the photos, an album, or hair and makeup. That is why two quotes can look so far apart. One may be for the time only, and the other for everything.',
        ],
      },
      {
        h: 'What moves the price',
        rows: [
          ['Time', 'One outfit takes less time than four'],
          ['The room', 'Your home is free. A studio or a hotel is not'],
          ['Hair and makeup', 'A second professional, usually paid separately'],
          ['How many photos', 'Some prices include all of them, some only a few'],
          ['An album or prints', 'Often extra, and often the point if it is a gift'],
          ['Speed', 'A rush before a wedding can cost more'],
        ],
        photo: pearls,
        alt: pearls.alt,
      },
      {
        h: 'What to ask before you book',
        list: [
          'Is the room included?',
          'How many finished photos do I get, and can I download them?',
          'Do I have to buy an album or prints afterward?',
          'Who will be in the room?',
          'Where are my photos kept, and who can see them?',
          'Can you put in writing that nothing is posted without my yes?',
          'What happens if I need to move the date?',
        ],
      },
      {
        h: 'Ways to spend less',
        list: [
          'Shoot at home, near your biggest window.',
          'Bring two outfits you love in place of five you like.',
          'Do your own hair and makeup, the way you wear it on a good night.',
          'Start with one framed print and make the album later.',
        ],
      },
      {
        h: 'What I charge',
        p: [
          [
            'I send a quote for each shoot, because the room and the hours change it. Tell me what you have in mind, and I will reply with a price. The boudoir page explains how a session works and how I keep it private.',
            [
              ['Tell me what you have in mind', '/contact/#boudoir'],
              ['The boudoir page', '/boudoir/'],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Is bridal boudoir more expensive?', a: ['Not because of the wedding. The album and a short deadline are what add to it. See when to book bridal boudoir.', [['when to book bridal boudoir', '/boudoir/bridal/']]] },
      { q: 'Does it cost more for a couple?', a: 'It can, if you need more time. Ask for a price for two from the start.' },
      { q: 'Do I need a studio?', a: 'No. A quiet room with a big window works. A studio helps if you want full control of the light, or if home isn’t private.' },
    ],
    ask: { label: 'Ask for a quote', href: '/contact/#boudoir' },
  },
  {
    slug: 'what-to-wear-for-boudoir-photos',
    name: 'What to wear for boudoir photos',
    line: 'Lace, silk, a shirt or something of theirs',
    description: 'What to wear for boudoir photos: outfits that work, what to bring for bridal boudoir, how to avoid strap marks, and what to do the day before.',
    cover: heels,
    at: '50% 60%',
    alt: heels.alt,
    mood: true,
    published: '2026-12-28',
    parts: [
      { p: ['Wear what already makes you feel good. Two or three outfits are plenty: one with lace or silk, one soft and simple, and one that is just you.'] },
      {
        h: 'What works',
        rows: [
          ['Lace', 'The pattern shows best with light coming from the side'],
          ['Silk or satin', 'It moves and catches the light. Steam it first'],
          ['A robe', 'An easy way to start, and you can keep it on'],
          ['A white shirt', 'Yours or theirs, a size too big'],
          ['A knit or a T-shirt', 'Good if lingerie isn’t you'],
          ['Jeans', 'With a simple top, for something less dressed up'],
        ],
        photo: green,
        alt: green.alt,
      },
      {
        h: 'Getting the fit right',
        list: [
          'Try everything on at home, sitting down as well as standing.',
          'Buy the size that fits today. Something too small digs in and shows.',
          'Cut the tags out and tuck the straps in.',
          'If you order something new, order early enough to send it back.',
        ],
      },
      {
        h: 'Colors',
        p: ['Black and white always work. Deep green, wine red and champagne look rich in soft light. Very bright colors throw their color onto your skin, so keep those for a detail.'],
        photo: tuxedo,
        alt: tuxedo.alt,
      },
      {
        h: 'For bridal boudoir',
        p: [
          [
            'Bring the veil, your shoes, the ring and the robe for the wedding morning. Leave the dress at home if it is a surprise. The bridal boudoir page has the full list and a plan for when to do it.',
            [['The bridal boudoir page', '/boudoir/bridal/']],
          ],
        ],
      },
      {
        h: 'The day before and the day itself',
        list: [
          'Don’t try a new skin product that week.',
          'Tidy your nails. Hands are in a lot of the photos.',
          'Wear loose clothes on the way. Tight waistbands and straps leave marks that take a while to fade.',
          'Eat something and drink water.',
          'Pack it all in one bag, with a robe on top for in between.',
        ],
      },
    ],
    questions: [
      { q: 'How many outfits should I bring?', a: 'Two or three. Bring one extra if you can’t decide, and we can choose together.' },
      { q: 'Do I have to wear lingerie?', a: 'No. A shirt, a slip or a robe is just as good. You decide how much you show.' },
      { q: 'Should I get my hair and makeup done?', a: 'If you like that. Ask for a little more than you wear on a normal day, but still you.' },
      { q: 'What should we wear as a couple?', a: 'Keep it simple and close in tone, like black with white, or denim with bare feet.' },
    ],
    gallery: { label: 'See the boudoir page', href: '/boudoir/' },
    ask: { label: 'Ask about a date', href: '/contact/#boudoir' },
  },
];
