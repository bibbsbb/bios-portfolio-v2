import type { Para } from '@/lib/places';

// What a couple needs to know about the venue in each wedding story. Read on the venue's own site, or the
// park's or resort's, in December 2026. Rules and numbers change, so every list links to where it came from.
type Facts = { rows: [string, string][]; source: Para };

export const venueFacts: Record<string, Facts> = {
  'the-adamson-house-wedding': {
    rows: [
      ['Season', 'Weddings run from April through October'],
      ['Where on the grounds', 'Outdoors: the lawn under the sycamores, the front courtyard and the back lawn by the star fountain'],
      ['The house', 'Your guests can tour it during cocktail hour, for a fee'],
      ['Parking', 'None on site. There are paid lots at Surfrider Beach and Malibu Lagoon'],
      ['Booking', 'Through California State Parks'],
    ],
    source: ['From the Adamson House and California State Parks, December 2026. Ask them about guest limits and end times.', [['the Adamson House', 'https://www.adamsonhouse.org/weddings.html'], ['California State Parks', 'https://www.parks.ca.gov/?page_id=672']]],
  },
  'la-venta-inn-wedding': {
    rows: [
      ['Ceremony', 'On the lawn, looking north along the curve of the bay'],
      ['Guests', 'The venue has ceremony seats for up to 200'],
      ['Ceremony only', 'There is a package with two hours on the property, if your party is somewhere else'],
      ['The house', 'Spanish style, built in 1923'],
      ['Address', '796 Via del Monte, Palos Verdes Estates'],
    ],
    source: ['From La Venta Inn and its ceremony-only page, December 2026. Ask them when the music has to stop.', [['La Venta Inn', 'https://laventa.com/'], ['ceremony-only page', 'https://laventa.com/ceremony-only-package/']]],
  },
  'millwick-wedding-venue': {
    rows: [
      ['Ceremony', 'In the courtyard'],
      ['Dinner', 'In the Grand Hall, up to 175 seated'],
      ['Included', 'Tables and chairs for 150'],
      ['The building', 'Put up in the 1940s as a livery, then used for cold storage'],
      ['Address', '800 E 4th Place, Los Angeles'],
    ],
    source: ['From Marvimon, which runs it, and its wedding page, December 2026.', [['Marvimon', 'https://marvimon.com/venues/millwick/'], ['wedding page', 'https://marvimon.com/venues/millwick/weddings']]],
  },
  'smogshoppe-wedding': {
    rows: [
      ['Ceremony', 'In the garden courtyard'],
      ['Dinner', 'In the Grand Hall, up to 150 seated'],
      ['Included', 'Tables and chairs for 98'],
      ['Address', '2651 S La Cienega Blvd, Los Angeles'],
    ],
    source: ['From Marvimon, which runs it, December 2026.', [['Marvimon', 'https://marvimon.com/venues/smogshoppe/weddings/']]],
  },
  'quail-ranch-wedding-simi-valley': {
    rows: [
      ['Ceremony', 'By a large oak'],
      ['Dinner', 'Outdoors, under bistro lights'],
      ['Guests', 'Up to 200'],
      ['The house', 'Spanish style, built in 1933'],
      ['Visits', 'By appointment. It is a private working ranch'],
    ],
    source: ['From Quail Ranch and its tour page, December 2026.', [['Quail Ranch', 'https://quailranchevents.com/'], ['tour page', 'https://quailranchevents.com/tour/']]],
  },
  'virginia-country-club-wedding': {
    rows: [
      ['Booking', 'A club member has to sponsor your event'],
      ['Guests', 'Up to 250 or more, says the club'],
      ['Rooms', 'The main dining room looks over the 10th hole. The bistro patio looks over the 18th green'],
      ['Address', '4602 N Virginia Road, Long Beach'],
    ],
    source: ['From the club, December 2026.', [['the club', 'https://www.vcc1909.org/web/pages/special-events']]],
  },
  'the-odonnell-house-wedding-palm-springs': {
    rows: [
      ['Guests', 'Up to 115 for the ceremony and 125 for the party'],
      ['Dinner', 'Outdoors, looking over downtown Palm Springs'],
      ['Getting there', 'A short walk uphill or a golf cart from The Willows hotel, which runs it'],
      ['Vendors', 'It has its own list, and no outside coordinators. Ask about photographers before you book one'],
    ],
    source: ['From The Willows and its wedding brochure, December 2026.', [['The Willows', 'https://thewillowspalmsprings.com/events-and-weddings/'], ['wedding brochure', 'https://willowspalmsprings.com/wp-content/uploads/2025/10/ODonnell_House_Weddings_Brochure.pdf']]],
  },
  'tivoli-italian-villa-wedding-fallbrook': {
    rows: [
      ['The name', 'Tivoli now. Trademark Venues runs it'],
      ['Ceremony', 'In a courtyard with fountains, or on a terrace that looks at the hills'],
      ['Dinner', 'Under a tented pavilion with wood beams'],
      ['Address', '4103 E Mission Road, Fallbrook'],
    ],
    source: ['From Trademark Venues, December 2026.', [['Trademark Venues', 'https://trademarkvenues.com/tivoli/']]],
  },
  'meadowood-napa-valley-wedding': {
    rows: [
      ['Meadowood', 'Open. Parts of it burned in the 2020 Glass Fire. Its event spaces list 6 to 80 people, so ask what it can do for a wedding'],
      ['Calistoga Ranch', 'Destroyed in the same fire. It has not reopened'],
    ],
    source: ['From Meadowood and Hotel Online, December 2026.', [['Meadowood', 'https://meadowood.com/groups-meetings/'], ['Hotel Online', 'https://www.hotel-online.com/news/napa-county-receives-application-to-rebuild-calistoga-ranch-resort']]],
  },
};
