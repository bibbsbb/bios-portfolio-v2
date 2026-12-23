import type { Photo } from '@/lib/site';

const still = (name: string, c: string, alt: string, h = 1067): Photo & { alt: string } => ({ src: `/images/commercial/${name}.jpg`, w: 1600, h, c, alt });

/** The photos on the Commercial and events page. They are also used on the booking page. */
export const work = {
  cups: still('product-photographer-los-angeles-paper-cups', '#1a181c', 'Rows of white paper cups in a wedge on black'),
  headlight: still('product-photographer-los-angeles-car-headlight', '#8f939c', 'The headlight and hood of a pale gray sports car, close up', 1066),
  wheel: still('product-photographer-los-angeles-car-wheel', '#262527', 'A black sports car wheel, close up', 1066),
  bottles: still('product-photographer-los-angeles-wine-bottles', '#d6d1cb', 'Three wine bottles, a glass of red and a corkscrew on white marble'),
  tasting: still('event-photographer-trade-show-wine-tasting', '#8d9196', 'Rosé poured for guests at a round white table covered in glasses'),
  booth: still('event-photographer-trade-show-booth', '#a5a7a7', 'Guests tasting wine at a trade show booth'),
  courtyard: still('real-estate-photographer-courtyard', '#a08f78', 'The stone courtyard of a two-story home, open to the sky'),
  fromAbove: still('real-estate-photographer-aerial-home', '#9b9287', 'A home on a hillside corner, seen from the air', 900),
  kitchen: still('real-estate-photographer-outdoor-kitchen', '#7c776e', 'An outdoor kitchen with a grill, set for lunch'),
  graduation: still('school-photographer-graduation-caps', '#b9bcb8', 'A graduating class throwing blue caps in the air in front of their families', 1068),
  library: still('school-photographer-library', '#b7ab98', 'A school library, sun through tall windows above the shelves'),
};
