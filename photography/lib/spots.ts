import photos from '@/content/spots.json';
import type { Guide } from '@/lib/guides';
import { photosOf } from '@/lib/content';
import { BEACH_PHOTOS, EL_SEGUNDO_FILM, from, story } from '@/lib/places';
import type { Photo } from '@/lib/site';
import { venuePhoto } from '@/lib/venues';

/** `city` is the page that links here, and `near` picks the two places shown at the end. */
export type Spot = Guide & { title: string; city: string; near: [string, string] };

export const spotPhoto = (name: keyof typeof photos): Photo => photos[name];
export const spotHref = (slug: string) => `/photoshoot-locations/${slug}/`;

export const RPV_PARK = 'https://www.rpvca.gov/1178/Abalone-Cove-Shoreline-Park-Reserve';
export const RPV_TRAILS = 'https://rpvca.gov/1007/Trail-Conditions-Alerts';
export const RPV_FILM = 'https://rpvca.gov/1785/Film-Permits';
export const PVE_PERMITS = 'https://www.pvestates.org/services/recreation/special-event-film-banner-block-party-permits-and-applications';
export const PV_LIBRARY = 'https://www.pvld.org/weddings';
export const PV_LIBRARY_STORY = 'https://www.pvld.org/about/pvldhistory';
export const PASADENA_FILM = 'https://www.cityofpasadena.net/planning/arts-and-cultural-affairs/film-office/';
export const STATE_PARKS = 'https://www.parks.ca.gov/?page_id=30305';
/** Says that paying a photographer makes it commercial, engagements and weddings included. */
export const STATE_PAID = 'https://parks.ca.gov/?page_id=30234';
export const LEO_CARRILLO = 'https://www.parks.ca.gov/?page_id=616';
export const MALIBU_CREEK = 'https://www.parks.ca.gov/?page_id=614';
export const COUNTY_PARKS = 'https://parks.lacounty.gov/filming-faqs/';
export const COUNTY_PERMIT = 'https://parks.lacounty.gov/obtain-a-permit/';
export const VASQUEZ = 'https://parks.lacounty.gov/vasquez-rocks-natural-area-and-nature-center/';
export const FOREST_FILM = 'https://www.fs.usda.gov/working-with-us/contracts-commercial-permits/filming';
export const FOREST = 'https://www.fs.usda.gov/r05/angeles';
export const FOREST_PASS = 'https://www.fs.usda.gov/r05/angeles/passes';
export const DUNES = 'https://www.blm.gov/visit/imperial-sand-dunes';
export const FILMLA_CITY = 'https://filmla.com/?p=18683';

const published = '2026-12-22';
const ask = { label: 'Ask about this place', href: '/contact/#engagement' };

// Only places Brandon has photographed, with photos taken there. Permits, fees, hours and closures were
// checked on the linked official pages in December 2026. Check them again each year, and never copy
// a page and swap the name.
export const spots: Spot[] = [
  {
    slug: 'malaga-cove',
    city: 'palos-verdes-photographer',
    name: 'Malaga Cove',
    title: 'Malaga Cove Engagement Photos',
    line: 'Brick arches, a green path and a stone beach',
    description:
      'Malaga Cove engagement and maternity photos in Palos Verdes Estates: the plaza, the path under the cliff and the beach, with light, shoes and permits.',
    cover: spotPhoto('malaga-stones-wide'),
    at: '50% 70%',
    alt: 'A couple walking on a stone beach at Malaga Cove, with the sun low behind the clouds',
    published,
    parts: [
      {
        p: ['In one evening here you can have old brick, wild green and the ocean, and each one looks like a different day.'],
      },
      {
        h: 'Start at the plaza',
        p: ['Malaga Cove Plaza has brick arches, a small balcony with blue shutters and bougainvillea climbing the wall. The stairs beside the buildings are good too, and they stay in the shade.'],
        photo: spotPhoto('malaga-plaza'),
        alt: 'A couple under a balcony and brick arches at Malaga Cove Plaza, with pink bougainvillea',
      },
      {
        photo: spotPhoto('malaga-stairs'),
        alt: 'A couple sitting close on concrete stairs with green railings beside a white brick wall',
      },
      {
        h: 'Then the path',
        p: ['Below the town a dirt path runs under the cliff. After a wet winter the hillside turns bright green, and by summer it is gold. The low sun comes straight down the path.'],
        photo: spotPhoto('malaga-green'),
        alt: 'A couple laughing on a dirt path below a bright green hillside',
      },
      {
        h: 'End on the beach',
        p: ['One end of the beach is round stones and the other is open sand. The stones catch the light, and the point behind them gives the photo some shape. The sand is where you can run.'],
        photo: spotPhoto('malaga-stones'),
        alt: 'A couple holding hands on the stones at Malaga Cove as the sun goes down over the ocean',
      },
      {
        photo: spotPhoto('malaga-surf'),
        alt: 'A couple running hand in hand through shallow surf',
      },
      {
        h: 'Before you go',
        list: ['Wear flat shoes for the stones and carry the nice ones.', 'Bring a layer. It gets cold as soon as the sun goes.', 'Start at the plaza about two hours before sunset, so there is time to walk down.'],
      },
      {
        h: 'Permits',
        p: [
          [
            'Palos Verdes Estates runs its own film and photography permits. We check with the city before setting a date.',
            [['film and photography permits', PVE_PERMITS]],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Is Malaga Cove good for maternity photos?', a: 'Yes. Pick the plaza or the sand and skip the stones, which are hard to walk on.' },
      { q: 'When is the hill green?', a: 'Usually late winter into spring, and it depends on the rain that year.' },
    ],
    near: ['malaga-cove-library', 'palos-verdes-cliffs'],
    gallery: { label: 'More about photos in Palos Verdes', href: '/palos-verdes-photographer/' },
    ask,
  },
  {
    slug: 'malaga-cove-library',
    city: 'palos-verdes-photographer',
    name: 'Malaga Cove Library',
    title: 'Malaga Cove Library Photos in Palos Verdes Estates',
    line: 'Stone steps and a curved wall under old trees',
    description:
      'Maternity, proposal and engagement photos at Malaga Cove Library in Palos Verdes Estates: the stone steps, the curved wall, the light and who to ask first.',
    cover: venuePhoto('malaga-spin'),
    at: '50% 60%',
    alt: 'A man spinning an expecting mother in a yellow dress in front of a curved stone wall at Malaga Cove Library',
    published,
    parts: [
      {
        p: [
          [
            'This is the 1929 library on the hill in Palos Verdes Estates, designed by Myron Hunt. The pale stone around it makes a clean background.',
            [['the 1929 library', PV_LIBRARY_STORY]],
          ],
        ],
      },
      {
        h: 'The curved wall',
        p: ['Low walls of pale stone step up in a half circle, with trees above them. It is level and open. The stone is uneven, so bring flat shoes to walk in and change when we get there.'],
        photo: venuePhoto('malaga-terrace'),
        alt: 'A couple kissing in front of the curved stone walls, one of them in a yellow dress',
      },
      {
        h: 'The steps',
        p: ['The stairs beside the wall get sun through the leaves. Stand a few steps up and the stone fills the whole frame. If you are expecting, use the handrail and take your time.'],
        photo: venuePhoto('malaga-steps'),
        alt: 'An expecting couple standing close on stone steps, hands on the bump',
      },
      {
        h: 'A good place to propose',
        p: ['The wall works like a small stage. You stand in the middle, I stay back by the trees with a long lens, and there is one clear way to face. The couple here had red petals on the ground, and nothing else was needed.'],
        photo: venuePhoto('malaga-yes'),
        alt: 'A couple in black hugging in front of the stone wall, with red petals on the ground',
      },
      {
        h: 'Weddings at the library',
        p: [
          [
            'The library also rents its Olmsted Garden and Art Gallery for weddings. A garden ceremony can have up to 100 guests, and up to 85 can sit for dinner across the two. Outdoor music ends at 8pm.',
            [['for weddings', PV_LIBRARY]],
          ],
        ],
      },
      {
        h: 'Before you go',
        list: ['Come late in the afternoon. The stone is very bright at noon.', 'Wear a strong color. Yellow, red and black all stand out against it.', 'The plaza and the beach are close, so you can do two places in one session.'],
      },
      {
        h: 'Permits',
        p: [
          [
            'The park next to the library belongs to the city, and Palos Verdes Estates has its own photo permits and group rules. We check with the library and the city before setting a date.',
            [['its own photo permits', PVE_PERMITS]],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Is it good for maternity photos?', a: 'Yes. It is level by the wall and there are low walls to sit on. Wear flat shoes, because the stone is uneven.' },
      { q: 'Can we add the ocean?', a: ['Yes. Malaga Cove beach is close by, and we can finish there at sunset.', [['Malaga Cove beach', '/photoshoot-locations/malaga-cove/']]] },
    ],
    near: ['malaga-cove', 'palos-verdes-cliffs'],
    gallery: { label: 'More about photos in Palos Verdes', href: '/palos-verdes-photographer/' },
    ask,
  },
  {
    slug: 'palos-verdes-cliffs',
    city: 'palos-verdes-photographer',
    name: 'Palos Verdes cliffs',
    title: 'Palos Verdes Cliffs and San Pedro Photo Spots',
    line: 'Abalone Cove, Point Vicente and the hills of San Pedro',
    description:
      'Engagement photos on the Palos Verdes cliffs: what is open at Abalone Cove, Point Vicente at sunset, a green trail in San Pedro, and how the city handles permits.',
    cover: spotPhoto('malaga-cliffs'),
    at: '50% 85%',
    alt: 'A couple kissing above the ocean, with the Palos Verdes cliffs behind them and a pink sky',
    published,
    parts: [
      { p: ['South of Malaga Cove the land gets higher and the houses thin out. Up here the photo is mostly sky, so I keep the two of you small in it, or come in very close.'] },
      {
        h: 'Abalone Cove',
        p: [
          [
            'The park on top of the bluff is open. The beach below it is not: Abalone Cove Beach, Sacred Cove Beach and the trails down to them have been closed since July 2024 because the land is moving.',
            [['have been closed since July 2024', RPV_TRAILS]],
          ],
          [
            'The parking lot is open from 9 to 4, so it shuts before sunset all year. The first 30 minutes are free, then it is $6 for up to two hours and $12 for longer. The park itself stays open until an hour after sunset. Plan Abalone Cove for the daytime and finish somewhere else.',
            [['The parking lot', RPV_PARK]],
          ],
        ],
        photo: spotPhoto('rpv-abalone'),
        alt: 'A couple holding each other close, one in a bright pink and yellow head wrap',
      },
      {
        h: 'Point Vicente',
        p: ['This is a place for the last 20 minutes, close together, with the light coming through your hair.'],
        photo: spotPhoto('rpv-vicente'),
        alt: 'A couple with their foreheads together at sunset, with the ocean cliffs out of focus behind them',
      },
      {
        h: 'San Pedro',
        p: ['On the other side of the hill the trails run through brush that blooms yellow in spring. A long dress and a bit of wind are all you need.'],
        photo: spotPhoto('san-pedro-trail'),
        alt: 'A couple dancing on a trail in San Pedro among yellow flowers, one in a long yellow dress',
      },
      {
        h: 'Permits',
        p: [
          [
            'Rancho Palos Verdes asks for a permit for commercial photo shoots. On city land you apply at least 30 days ahead. Regular hours are 7 AM to 7 PM, Monday to Saturday, and there is an extra hourly fee outside them. San Pedro is part of the City of Los Angeles, so permits there go through FilmLA.',
            [
              ['a permit for commercial photo shoots', RPV_FILM],
              ['FilmLA', FILMLA_CITY],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Can we take photos on Abalone Cove Beach?', a: ['No. The beach and the trails to it are closed until further notice. Check the city’s trail page for changes.', [['the city’s trail page', RPV_TRAILS]]] },
      { q: 'Is it safe near the cliffs?', a: 'Stay on open trails and behind the fences. We never need to go to the edge for the photo.' },
    ],
    near: ['malaga-cove', 'redondo-beach-harbor'],
    gallery: { label: 'More about photos in Palos Verdes', href: '/palos-verdes-photographer/' },
    ask,
  },
  {
    slug: 'redondo-beach-harbor',
    city: 'redondo-beach-photographer',
    name: 'Redondo Beach',
    title: 'Redondo Beach Photo Spots: Library and Harbor',
    line: 'The Historic Library, the harbor and the pier at sunset',
    description:
      'Wedding and engagement photo spots in Redondo Beach: the willow at the Historic Library, the harbor breakwater and the park above the pier at sunset.',
    cover: spotPhoto('redondo-sunset'),
    alt: 'A bride and groom kissing at sunset with the Redondo Beach pier behind them',
    published,
    parts: [
      { p: ['These three places are close to each other, which matters on a wedding day. You can get all of them in without losing an hour in the car.'] },
      {
        h: 'The Historic Library',
        p: ['White walls, a red tile roof and a big willow on the lawn. The tree is where I put a group, because everyone is in even shade. Inside it is dark wood and tall windows, so one person near the glass is all you need.'],
        photo: spotPhoto('redondo-library'),
        alt: 'A bride and her bridesmaids in pink under a willow tree beside the Redondo Beach Historic Library',
      },
      { photo: spotPhoto('redondo-groom'), alt: 'A groom in a navy suit looking out of a window in a dark room' },
      {
        h: 'The harbor',
        p: ['The breakwater makes a wall of pale rock behind the docks, and the water in front is flat enough to show a reflection. It suits a big wedding party in one long line. Docks are usually private, so you need a venue or a boat owner to let you on.'],
        photo: spotPhoto('redondo-harbor'),
        alt: 'A wedding party in a line on a dock, with the rocks of the breakwater behind them',
      },
      {
        h: 'The park at sunset',
        p: ['Veterans Park sits above the water with the pier just past it. Give it the last 15 minutes of the day.'],
      },
      {
        h: 'Permits',
        p: [
          [
            'On the sand, FilmLA lists Redondo as a beach that needs a permit from both FilmLA and the city for a paid shoot. If you get married at the library, ask the venue what your rental covers.',
            [
              ['FilmLA lists Redondo', BEACH_PHOTOS],
              ['the library', '/wedding-venues/redondo-beach-historic-library/'],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Can we take wedding photos here if we get married somewhere else?', a: 'Yes, outside. Allow an hour, and ask me about the permit first.' },
      { q: 'Where is the best sunset?', a: 'The park and the sand both look west over the water. The park has fewer people walking through the photo.' },
    ],
    near: ['malaga-cove', 'manhattan-beach-pier'],
    more: ['wayfarers-chapel-wedding', 'the-adamson-house-wedding'],
    gallery: { label: 'More about photos in Redondo Beach', href: '/redondo-beach-photographer/' },
    ask,
  },
  {
    slug: 'manhattan-beach-pier',
    city: 'manhattan-beach-photographer',
    name: 'Manhattan Beach Pier',
    title: 'Manhattan Beach Pier Photos',
    line: 'The pier, the sand and Hermosa next door',
    description:
      'Manhattan Beach Pier photos from the sand and the air: when to go, how to avoid the crowd, how Hermosa compares, and which permits a photo shoot needs.',
    cover: from('aerials', 'view-1', 0),
    alt: 'The Manhattan Beach Pier and coastline from the air at golden hour',
    published,
    parts: [
      { p: ['The pier is a straight concrete line with a round building at the end. It is simple, and that is why it works. You stay the subject.'] },
      {
        h: 'On the sand',
        p: ['Stand a few minutes’ walk north or south, with the pier small behind you. Up close it turns into a crowd. Late in the day the light comes across the water and does most of the work.'],
      },
      {
        h: 'From above',
        p: [
          [
            'From the air the pier becomes a graphic shape on blue. The county doesn’t allow drones on its beaches and LAX is close, so a flight has to start somewhere else and be cleared first. The aerial guide explains how that works.',
            [['The aerial guide', '/guides/how-to-plan-an-aerial-shoot/']],
          ],
        ],
        photo: from('aerials', 'view-4', 0),
        alt: 'The Manhattan Beach Pier and its red-roofed roundhouse seen from straight above',
      },
      {
        h: 'Hermosa Beach Pier',
        p: ['The next pier south is longer and plainer, with nothing at the end but a square of concrete. It looks best from high up or in fog.'],
        photo: spotPhoto('hermosa-air'),
        alt: 'The end of the Hermosa Beach Pier from the air, with its shadow on bright blue water',
      },
      {
        h: 'Permits',
        p: [['FilmLA says a paid shoot on the sand in Manhattan Beach needs a permit from both FilmLA and the city. We sort that out before the date is set.', [['FilmLA says', BEACH_PHOTOS]]]],
      },
    ],
    questions: [
      { q: 'What time is it quiet?', a: 'Early morning on a weekday. The light is soft, but the sun comes up behind the town.' },
      { q: 'Can we do family photos here?', a: ['Yes. Small children do better a little way from the pier, where there is room to run. The family guide covers what to wear.', [['The family guide', '/guides/what-to-wear-for-family-photos/']]] },
    ],
    near: ['el-segundo-beach', 'redondo-beach-harbor'],
    gallery: { label: 'More about photos in Manhattan Beach', href: '/manhattan-beach-photographer/' },
    ask,
  },
  {
    slug: 'el-segundo-beach',
    city: 'el-segundo-photographer',
    name: 'El Segundo',
    title: 'El Segundo Beach and Smoky Hollow Photo Spots',
    line: 'Golden rocks, open sand and old workshops',
    description:
      'El Segundo photo spots for fitness, branding, portraits and weddings: the rocks and open sand at the beach, and the brick workshops of Smoky Hollow.',
    cover: spotPhoto('el-segundo-run'),
    at: '50% 35%',
    alt: 'A woman in black running clothes sprinting along the water at El Segundo beach',
    published,
    parts: [
      { p: ['El Segundo is the one people forget. It has the same ocean as its neighbors and fewer people on the sand, and a few blocks inland it turns industrial.'] },
      {
        h: 'The rocks',
        p: ['The rocks turn gold when the sun is low, and the sky behind them goes deep blue. They are good for fitness and activewear, because the background stays strong and simple.'],
        photo: spotPhoto('el-segundo-rocks'),
        alt: 'An athlete in dark activewear sitting on rocks against a deep blue sky',
      },
      { photo: spotPhoto('el-segundo-seated'), alt: 'An athlete sitting on the rocks in low sun, looking at the camera' },
      {
        h: 'The sand',
        p: ['There is room to move, so run, jump or walk toward me ten times. Planes from LAX go over all day. That is fine for photos and hard for video with sound.'],
      },
      {
        h: 'Smoky Hollow',
        p: ['This is the old industrial part of town: brick, block walls and big metal windows. I photographed a wedding at Smoky Hollow Studios, where the big windows light the whole room.'],
        photo: spotPhoto('smoky-hollow'),
        alt: 'Bridesmaids in green helping a bride with her dress in front of a wide metal window',
      },
      {
        h: 'Permits',
        p: [
          [
            'The city has its own film and photo permits. The sand is Dockweiler State Beach, which goes through FilmLA.',
            [
              ['film and photo permits', EL_SEGUNDO_FILM],
              ['FilmLA', BEACH_PHOTOS],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Is El Segundo good for brand photos?', a: ['Yes. You can shoot in front of brick and by the water on the same day. Start with the prep guide.', [['the prep guide', '/guides/portrait-and-branding-shoot-prep/']]] },
      { q: 'Morning or evening?', a: 'Evening for the beach. For Smoky Hollow either works, since you can always find a shaded wall.' },
    ],
    near: ['manhattan-beach-pier', 'downtown-los-angeles'],
    gallery: { label: 'More about photos in El Segundo', href: '/el-segundo-photographer/' },
    ask: { label: 'Ask about this place', href: '/contact/#portrait' },
  },
  {
    slug: 'downtown-los-angeles',
    city: 'los-angeles-photographer',
    name: 'Downtown Los Angeles',
    title: 'Downtown Los Angeles Photo Spots',
    line: 'Tall stone, wide streets and the Arts District',
    description:
      'Downtown Los Angeles photo spots for weddings and engagements: the Biltmore, wide streets with palms, and the Arts District, with light and permit notes.',
    cover: spotPhoto('dtla-bridge'),
    at: '50% 60%',
    alt: 'A bride and groom walking down the middle of a downtown Los Angeles street in golden light',
    published,
    parts: [
      { p: ['Downtown light works differently. The sun gets cut into strips by the buildings, so a street can be flat gray at five and glowing at six. Go and look at the hour you plan to shoot.'] },
      {
        h: 'Around the Biltmore',
        p: ['The stone buildings by the Biltmore make a tall, pale hallway outdoors. It is shaded for much of the day, which is what you want for a large wedding party in black.'],
        photo: spotPhoto('dtla-biltmore'),
        alt: 'A wedding party in black walking between tall stone buildings downtown',
      },
      {
        h: 'Wide streets',
        p: ['A crosswalk with palms and glass behind it says Los Angeles faster than any landmark. We only step out when it is clear and safe, so it takes a few turns.'],
        photo: spotPhoto('dtla-crossing'),
        alt: 'A couple hugging in a downtown crosswalk lined with palm trees',
      },
      {
        h: 'The Arts District',
        p: [
          [
            'Old warehouses, wood stairs and brick. I have photographed weddings here at Millwick, at 440 Seaton and at Daily Dose Cafe.',
            [['Millwick', '/blog/millwick-wedding-venue/']],
          ],
        ],
        photo: spotPhoto('dtla-seaton'),
        alt: 'A bride on a dark wooden staircase seen from above, her dress spread over the steps',
      },
      { photo: spotPhoto('dtla-air'), alt: 'Downtown Los Angeles from the air in yellow early light' },
      {
        h: 'Permits',
        p: [
          [
            'FilmLA says you usually don’t need a permit for photos that are only for you and cause little or no trouble for the public. A brand shoot, or a crew with lights on the sidewalk, does need one. Lobbies and rooftops belong to someone, so ask the owner.',
            [['FilmLA says', FILMLA_CITY]],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Which day is best downtown?', a: 'Sunday morning is the quietest. For evening light, go on a weekend and leave extra time to park.' },
      { q: 'Is it good for engagement photos?', a: 'Yes, if you want to dress up. Suits, dresses and heels look right here in a way they don’t on sand.' },
    ],
    near: ['pasadena-city-hall', 'el-segundo-beach'],
    more: ['millwick-wedding-venue', 'smogshoppe-wedding'],
    ask,
  },
  {
    slug: 'pasadena-city-hall',
    city: 'los-angeles-photographer',
    name: 'Pasadena City Hall',
    title: 'Pasadena City Hall Wedding Photos',
    line: 'Pale arches and wide front steps',
    description:
      'Pasadena City Hall wedding and engagement photos: where to stand, how to use the pale stone for light, and what the city says about permits for photographers.',
    cover: spotPhoto('pasadena-bridesmaids'),
    at: '50% 45%',
    alt: 'A bride and four bridesmaids in pink laughing together under the arches at Pasadena City Hall',
    published,
    parts: [
      { p: ['It looks like it belongs in Spain or Italy, and it is a working city building. The stone is pale, so it throws soft light back at your face from every side.'] },
      {
        h: 'Under the arches',
        p: ['Stand a step inside the walkway, facing out. The sun stays off you and the floor lights you from below. A long veil or train looks best here.'],
        photo: spotPhoto('pasadena-bride'),
        alt: 'A bride in profile with a long veil, between the stone columns at Pasadena City Hall',
      },
      {
        h: 'The front steps',
        p: ['Use the steps for groups. They are wide enough for a full wedding party to walk down in one line. In strong sun, go early or late, because the stone gets very bright.'],
        photo: spotPhoto('pasadena-steps'),
        alt: 'A wedding party in black and pink walking down the steps of Pasadena City Hall',
      },
      {
        h: 'Permits',
        p: [
          [
            'The city says personal photos at City Hall don’t need a permit, because the grounds are open to the public. It does ask professional photographers to have a Pasadena business license. A commercial shoot needs a film permit, and that takes at least five business days.',
            [['The city says', PASADENA_FILM]],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Will there be other couples?', a: 'Often, especially on weekend afternoons. A weekday morning is calmer.' },
      { q: 'How long do we need?', a: 'About 45 minutes for the two of you, or an hour with a wedding party.' },
    ],
    near: ['downtown-los-angeles', 'angeles-national-forest'],
    more: ['millwick-wedding-venue', 'the-adamson-house-wedding'],
    ask: { label: 'Ask about this place', href: '/contact/#wedding' },
  },
  {
    slug: 'malibu-beaches',
    city: 'malibu-photographer',
    name: 'Malibu beaches',
    title: 'Malibu Beach Engagement Photos',
    line: 'Sea rocks, sandy paths and low sun',
    description:
      'Malibu beach engagement photos among the sea rocks and at Leo Carrillo, with tides, the current park closure and the state park permit rule.',
    cover: spotPhoto('malibu-tide'),
    at: '50% 80%',
    alt: 'A couple kissing barefoot on wet sand in Malibu, with tall sea rocks behind them',
    published,
    parts: [
      { p: ['Malibu gives you rock. The big pieces standing in the surf turn orange at the end of the day and hide the people behind them.'] },
      {
        h: 'Between the rocks',
        p: ['Check the tide before you pick a time. At low tide the wet sand works like a mirror. At high tide the same spot can be under water.'],
      },
      {
        h: 'Leo Carrillo',
        p: [
          [
            'This state park has caves, reefs and a sandy path through the scrub. When I checked on December 22, 2026, it was closed because of flooding and debris, starting December 1. Look at the park’s page before you plan anything.',
            [['the park’s page', LEO_CARRILLO]],
          ],
        ],
        photo: spotPhoto('leo-path-front'),
        alt: 'A couple in orange walking on a sandy path at Leo Carrillo State Park',
      },
      { photo: spotPhoto('leo-rocks-far'), alt: 'A couple hugging on the rocks at Leo Carrillo, small against the ocean' },
      {
        h: 'A wedding by the water',
        p: [['The Adamson House is right by the beach. I photographed Amber and Nick there, under a big tree, with a mariachi band.', [['Amber and Nick', '/blog/the-adamson-house-wedding/']]]],
        photo: spotPhoto('adamson-mariachi'),
        alt: 'A groom dipping a bride in front of a mariachi band at the Adamson House in Malibu',
      },
      {
        h: 'Permits',
        p: [
          [
            'State parks ask for a permit when you pay a photographer, and they name engagement and wedding photos. They also ask for insurance. County beaches such as Zuma and Point Dume go through FilmLA and the City of Malibu.',
            [
              ['State parks', STATE_PAID],
              ['insurance', STATE_PARKS],
              ['FilmLA', BEACH_PHOTOS],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'How long is the drive from the South Bay?', a: 'Often an hour or more, and longer to Leo Carrillo. Leave extra time on a summer weekend, because the coast road backs up.' },
      { q: 'What should we wear?', a: 'Bare feet and something that can get wet at the hem. Rust, cream and dark red look good against the rock.' },
    ],
    near: ['malibu-creek', 'malaga-cove'],
    more: ['the-adamson-house-wedding', 'quail-ranch-wedding-simi-valley'],
    ask,
  },
  {
    slug: 'malibu-creek',
    city: 'malibu-photographer',
    name: 'Malibu Creek State Park',
    title: 'Malibu Creek State Park Engagement Photos',
    line: 'Golden grass, old oaks and mountains',
    description:
      'Malibu Creek State Park engagement photos: tall golden grass, oaks and mountain views, with parking fees, opening hours, dogs and the photo permit contact.',
    cover: spotPhoto('creek-lane'),
    at: '50% 65%',
    alt: 'A couple walking on a quiet road in Malibu Creek State Park with mountains behind them',
    published,
    parts: [
      { p: ['No ocean here, even with Malibu in the name. It is grassland with mountains around it, and in the last hour the whole valley goes gold.'] },
      {
        h: 'The grass',
        p: ['By summer it is tall and dry. We stay at the edge of the path and shoot toward the sun, so it looks deeper than it is.'],
        photo: spotPhoto('creek-grass'),
        alt: 'A couple kissing in tall golden grass with the sun behind them',
      },
      {
        h: 'The oaks',
        p: ['One big tree gives you shade at three in the afternoon and a frame at seven. In spring the ground under it is green.'],
        photo: spotPhoto('creek-oak-wide'),
        alt: 'A couple dancing far away under a large oak, with the sun coming through its branches',
      },
      { photo: spotPhoto('creek-close'), alt: 'A couple laughing together in front of soft green hills' },
      {
        h: 'Good to know',
        rows: [
          ['Address', '1925 Las Virgenes Road, Calabasas'],
          ['Parking', '8 AM to 10 PM. $3 an hour, or $12 for the day'],
          ['Dogs', 'On a leash in the day use area only. Not on trails or dirt roads'],
          ['Shoes', 'Closed ones for the walk. Keep to the path: there are ticks and snakes'],
          ['M*A*S*H site', 'The bridge on the way there has been removed, the park said in October 2026'],
        ],
      },
      {
        h: 'Permits',
        p: [
          [
            'For commercial photography the park asks you to call its film permit coordinator at (818) 880-0358. State parks count any photographer you pay as commercial, engagement photos included, so plan on a permit.',
            [
              ['the park', MALIBU_CREEK],
              ['State parks', STATE_PAID],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'When is the grass golden?', a: 'From about June until the first rain. In March and April it is usually green.' },
      { q: 'Is it hot?', a: 'It can be very hot in summer. Come late, bring water, and check for fire closures that day.' },
    ],
    near: ['malibu-beaches', 'vasquez-rocks'],
    ask,
  },
  {
    slug: 'vasquez-rocks',
    city: 'los-angeles-photographer',
    name: 'Vasquez Rocks',
    title: 'Vasquez Rocks Photoshoot Guide',
    line: 'Tilted stone in Agua Dulce, best in the last hour',
    description:
      'How to plan a Vasquez Rocks photoshoot: when the stone turns gold, what to wear on the rocks, and the Los Angeles County permit rule for hired photographers.',
    cover: spotPhoto('vasquez-wind'),
    at: '50% 55%',
    alt: 'A couple kissing on the slope of Vasquez Rocks, a flowered dress blowing in the wind',
    published,
    parts: [
      {
        p: [
          [
            'The rocks lean out of the ground at an angle, so every photo has a strong line in it before you do anything. You have seen them in movies and television shows. Maiya and Sean’s engagement is a full set from here.',
            [['Maiya and Sean’s engagement', '/blog/vasquez-rocks-engagement/']],
          ],
        ],
      },
      {
        h: 'Light',
        p: ['At midday the stone is white and hard. In the last hour it goes from tan to orange. Once the sun is behind the ridge you get about ten more minutes of soft light, so don’t leave yet.'],
        photo: spotPhoto('vasquez-film'),
        alt: 'A couple in front of the setting sun at Vasquez Rocks, on film with the edge of the frame showing',
      },
      {
        h: 'Before you go',
        list: [
          'Shoes with grip for climbing. Change once you are up.',
          'A dress with some length and movement. It is often windy.',
          'Plain, warm colors. The stone is the pattern.',
          'Water and a warm layer. It is high desert, so it is hot by day and cold after dark.',
        ],
      },
      {
        h: 'Permits',
        p: [
          [
            'This is a Los Angeles County park. The county says a hired photographer taking wedding or special occasion photos needs a permit from FilmLA. It also says the yearly photo badge is not accepted at Vasquez Rocks, so each shoot needs its own.',
            [['The county says', COUNTY_PARKS]],
          ],
          [
            'Its permit page says filming in county parks is only allowed Monday to Friday. In a Natural Area like this one, it also asks for a visit beforehand and a county monitor on the day.',
            [['Its permit page', COUNTY_PERMIT]],
          ],
          ['For opening hours, call the park or check its page on the day.', [['its page', VASQUEZ]]],
        ],
      },
    ],
    questions: [
      { q: 'Do we have to climb?', a: 'No. There is flat ground with the rocks behind it, and that is where many of the best photos happen.' },
      { q: 'Is a phone photo with friends allowed without a permit?', a: ['Yes. The county says photos for your own use don’t need one.', [['The county says', COUNTY_PARKS]]] },
    ],
    near: ['angeles-national-forest', 'imperial-sand-dunes'],
    more: ['vasquez-rocks-engagement', 'angeles-forest-engagement'],
    ask,
  },
  {
    slug: 'angeles-national-forest',
    city: 'los-angeles-photographer',
    name: 'Angeles National Forest',
    title: 'Angeles National Forest Photo Spots',
    line: 'Tall pines and long views above the city',
    description:
      'Angeles National Forest engagement photos among tall pines: light through the trees, the five-person permit rule, the Adventure Pass and road closures.',
    cover: spotPhoto('forest-pines'),
    at: '50% 70%',
    alt: 'A couple walking between tall, thin pines in Angeles National Forest, the sun behind the trees',
    published,
    parts: [
      {
        p: [
          [
            'People don’t expect this so close to Los Angeles. The pines stand in rows, and the sun comes through them in bars. There is a full engagement from the forest on the blog.',
            [['a full engagement from the forest', '/blog/angeles-forest-engagement/']],
          ],
        ],
      },
      {
        h: 'Light',
        p: ['Mountains hide the sun early. Plan to be shooting two hours before sunset and treat anything after that as extra. Open ridges facing west keep the light longest.'],
        photo: photosOf(story('angeles-forest-engagement'))[32],
        alt: 'A couple holding each other in a green clearing between the pines, with sun on the mountain behind',
      },
      {
        h: 'Before you go',
        list: ['Check for closed roads, snow and fire danger that morning.', 'Download the map. There is little or no phone signal.', 'Fill the car first.', 'Bring real shoes and a coat, even in summer.'],
      },
      {
        h: 'Permits and passes',
        p: [
          [
            'The Forest Service doesn’t ask for a permit when five people or fewer are involved and the shoot meets its conditions, such as staying where the public can go. That covers a couple and me. Six to eight people need a free authorization, and nine or more can need a full permit.',
            [['The Forest Service', FOREST_FILM]],
          ],
          [
            'Some places to park need an Adventure Pass or an America the Beautiful pass. Closures and alerts are on the forest’s page.',
            [
              ['an Adventure Pass', FOREST_PASS],
              ['the forest’s page', FOREST],
            ],
          ],
        ],
      },
    ],
    questions: [
      { q: 'Can we fly a drone in the forest?', a: 'Not without checking first. Some areas don’t allow it, and fire conditions change the rules. Ask me early if you want aerials.' },
      { q: 'Is there snow?', a: 'Sometimes, in winter, high up. Roads can close or need chains, so keep a second date.' },
    ],
    near: ['vasquez-rocks', 'pasadena-city-hall'],
    more: ['angeles-forest-engagement', 'vasquez-rocks-engagement'],
    ask,
  },
  {
    slug: 'imperial-sand-dunes',
    city: 'los-angeles-photographer',
    name: 'Imperial Sand Dunes',
    title: 'Imperial Sand Dunes Engagement Photos',
    line: 'Nothing but sand, three hours or more from Los Angeles',
    description:
      'Imperial Sand Dunes engagement photos near Brawley, California: when to go, what to wear on sand, the vehicle permit and its cost, and how to avoid the buggies.',
    cover: spotPhoto('dunes-walk'),
    at: '50% 60%',
    alt: 'A couple in black walking up a ridge of rippled sand toward the setting sun',
    published,
    parts: [
      { p: ['This is the longest drive on the list and the emptiest place on it. The dunes run for more than 40 miles, and some are 300 feet high. Two people in black on a clean ridge is a photo you can’t get in the city.'] },
      {
        h: 'Light',
        p: ['Low sun is everything here. It draws the ripples and the edge of each dune. At noon it all goes flat. Arrive two hours before sunset, because walking in sand is slow.'],
        photo: spotPhoto('dunes-close'),
        alt: 'A couple in black holding each other on a dune, with the sun on the horizon',
      },
      {
        h: 'Footprints',
        p: ['Fresh sand only works once. I pick the ridge, you wait, and we walk it together from one side.'],
      },
      {
        h: 'Good to know',
        rows: [
          ['Where', 'Off Highway 78 east of Brawley, or Interstate 8 west of Yuma'],
          ['Vehicle permit', 'Needed from October 1 to April 15. $55 a week in advance, $70 on site'],
          ['Off-road traffic', 'Most of it is south of Highway 78. Some areas are closed to vehicles'],
          ['Season', 'Late fall to early spring. Summer is dangerously hot'],
          ['Wear', 'Long, dark or solid colors, and bare feet once the sand cools'],
        ],
      },
      {
        h: 'Permits',
        p: [['The vehicle permit and the maps are on the Bureau of Land Management page. For the photo shoot itself, we ask its El Centro field office first.', [['the Bureau of Land Management page', DUNES]]]],
      },
    ],
    questions: [
      { q: 'Can we do it in one day?', a: 'Yes, but it is a long one, with the drive home in the dark. Staying the night nearby is easier.' },
      { q: 'Which days are quiet?', a: 'Weekdays. Holiday weekends in the cool months bring big off-road crowds.' },
    ],
    near: ['vasquez-rocks', 'malibu-creek'],
    more: ['the-odonnell-house-wedding-palm-springs', 'vasquez-rocks-engagement'],
    ask,
  },
];
