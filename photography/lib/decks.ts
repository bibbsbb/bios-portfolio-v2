/**
 * Stories told slide by slide, by their address. Photos are picked by their number in the story, and the words come
 * from the section of the story named in `words`, so nothing is written twice. The full set still follows underneath.
 */
export type Shown = {
  n: number;
  /** The part to keep in view when the photo is cropped, on a wide screen and on an upright one. */
  at?: string;
  tall?: string;
  /** The same, on a phone held sideways. */
  short?: string;
  /** tuck, on a phone: how far the photo moves up as it makes room for the words. */
  rise?: string;
  /** Only this part of the photo: left, top, right, bottom, from 0 to 1. For one view out of a photo that joins several. */
  part?: [number, number, number, number];
};

export type DeckSlide = {
  /**
   * cover: names on one photo. pair: words beside two photos. strip: photos that pass sideways.
   * stack: words, and photos that slide over each other. frames: one spot, where only the people change.
   * tuck: one photo that moves aside for the words. trio: three photos. halves: two that meet. full: one photo.
   * gates: the second and third photos are doors that open onto the first. reel: a burst that plays as the page scrolls.
   * flip: stop-motion. Frames from one spot play as the page scrolls, and a contact sheet of them fills in beside it.
   */
  kind: 'cover' | 'pair' | 'strip' | 'stack' | 'frames' | 'tuck' | 'trio' | 'halves' | 'full' | 'gates' | 'reel' | 'flip' | 'end';
  /** How it arrives over the one before. */
  from?: 'below' | 'right' | 'left' | 'middle' | 'sides';
  photos: Shown[];
  /**
   * The heading in the story whose words go here. A second paragraph under the same heading is that heading and " 2".
   * On the last slide, "closing" is the thank you after the last photos.
   */
  words?: string;
  /** Only these sentences of it, when two slides share a paragraph. */
  say?: number[];
  /** Shown in place of that heading. */
  heading?: string;
  /** Its name in the list of chapters down the side. */
  chapter?: string;
  /** frames and stack: which sentence goes with each photo. */
  lines?: number[];
  /** Photos on the left. */
  flip?: boolean;
  /** The photos are nearly white where the chapter marks lie, so the marks are black. */
  pale?: boolean;
  /** On a phone the photo is shorter, so two people standing apart both stay in it. On a cover, the names go below their faces. */
  low?: boolean;
  /** White on black. */
  black?: boolean;
  /** The menu is white here, because the photo is dark at the top. On a cover the names are white with it. */
  light?: 'always' | 'wide';
};

export type DeckPlan = {
  /** The couple, one person, or the venue in one or two parts where they are not named. */
  names: [string, string?];
  venue?: boolean;
  line: string;
  closing: string;
  /** The button on the last slide and where it goes, when it is not a wedding. */
  ask?: [string, string];
  slides: DeckSlide[];
};

/** One photo out of a row of them, joined with thin white lines. */
const across = (k: number, of: number): Shown['part'] => [k / of + (k ? 0.003 : 0), 0, (k + 1) / of - (k < of - 1 ? 0.003 : 0), 1];

export const decks: Record<string, DeckPlan> = {
  'la-arboretum-wedding': {
    names: ['Sydney', 'Jason'],
    line: 'Los Angeles Arboretum',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'Sydney and Jason', light: 'wide', photos: [{ n: 51, at: '50% 70%', tall: '45% 50%' }] },
      { kind: 'pair', from: 'below', words: 'Sydney and Jason', heading: 'Los Angeles Arboretum', photos: [{ n: 0, tall: '50% 20%', short: '50% 18%' }, { n: 1 }] },
      {
        kind: 'strip',
        from: 'right',
        words: 'First, Pasadena City Hall',
        chapter: 'Pasadena City Hall',
        photos: [{ n: 6, tall: '46% 50%' }, { n: 5 }, { n: 4, tall: '62% 50%' }, { n: 7, tall: '52% 50%' }],
      },
      { kind: 'stack', from: 'below', words: 'Getting ready', chapter: 'Getting ready', pale: true, lines: [0, 1, 1], photos: [{ n: 10, at: '36% 50%', tall: '36% 50%' }, { n: 15 }, { n: 16 }] },
      {
        kind: 'frames',
        from: 'middle',
        words: 'The first look, by the waterfall',
        chapter: 'The first look',
        light: 'always',
        lines: [0, 1, 1, 2],
        photos: [
          { n: 18, at: '50% 88%', short: '50% 55%', tall: '45% 50%' },
          { n: 19, at: '50% 88%', short: '50% 55%', tall: '50% 50%' },
          { n: 20, at: '50% 88%', short: '50% 55%', tall: '48% 50%' },
          { n: 22, at: '50% 88%', short: '50% 55%', tall: '56% 50%' },
        ],
      },
      { kind: 'tuck', from: 'below', words: 'Everyone in green and gray', chapter: 'The wedding party', light: 'always', photos: [{ n: 25, at: '50% 0%', tall: '60% 50%', short: '50% 15%', rise: '-10%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 26, tall: '50% 60%' }, { n: 27, tall: '50% 45%' }, { n: 28, tall: '50% 15%' }] },
      { kind: 'stack', from: 'below', flip: true, words: 'Roses and palm trees', chapter: 'The ceremony', photos: [{ n: 35, at: '85% 50%', tall: '58% 50%' }, { n: 38 }, { n: 40 }] },
      { kind: 'tuck', from: 'middle', words: 'Just the two of them', chapter: 'Just the two of them', light: 'always', photos: [{ n: 44, at: '50% 80%', tall: '46% 50%', rise: '-38%' }] },
      { kind: 'full', from: 'right', light: 'always', photos: [{ n: 46, at: '50% 70%', tall: '62% 50%' }] },
      { kind: 'halves', from: 'sides', photos: [{ n: 52, at: '42% 50%', tall: '42% 40%' }, { n: 53, tall: '50% 40%' }] },
      { kind: 'tuck', from: 'below', black: true, light: 'always', words: 'Dinner by the fountain', chapter: 'Dinner', photos: [{ n: 58, at: '50% 60%', tall: '30% 50%', rise: '-34%' }] },
      { kind: 'strip', from: 'right', black: true, light: 'always', photos: [{ n: 59 }, { n: 61, tall: '60% 50%' }, { n: 64, tall: '43% 50%' }, { n: 65, tall: '44% 50%' }, { n: 67, tall: '88% 50%' }] },
      { kind: 'end', from: 'below', words: 'closing', photos: [{ n: 23, at: '50% 30%', tall: '50% 20%' }] },
    ],
  },

  'tivoli-italian-villa-wedding-fallbrook': {
    names: ['Maiya', 'Sean'],
    line: 'Tivoli Italian Villa, Fallbrook',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', low: true, chapter: 'Maiya and Sean', light: 'always', photos: [{ n: 53, at: '50% 60%', tall: '49% 50%' }] },
      { kind: 'pair', from: 'below', words: 'Maiya and Sean', heading: 'Tivoli Italian Villa', photos: [{ n: 0, at: '50% 70%', tall: '50% 60%' }, { n: 1, tall: '55% 50%' }] },
      { kind: 'strip', from: 'right', words: 'First, the engagement', chapter: 'The engagement', photos: [{ n: 3, tall: '52% 50%' }, { n: 6, tall: '55% 50%' }, { n: 7, tall: '52% 50%' }, { n: 8, tall: '62% 50%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 9, at: '50% 70%', tall: '42% 50%' }] },
      { kind: 'stack', from: 'below', words: 'Getting ready', chapter: 'Getting ready', lines: [0, 0, 1], photos: [{ n: 11 }, { n: 13, at: '50% 40%' }, { n: 18, at: '30% 50%', tall: '30% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 15, at: '50% 40%', tall: '50% 38%' }, { n: 20, at: '50% 4%', tall: '50% 8%' }] },
      {
        kind: 'frames',
        from: 'middle',
        words: 'The first look',
        chapter: 'The first look',
        light: 'always',
        lines: [0, 0, 1],
        photos: [{ n: 21, at: '50% 4%', tall: '38% 50%' }, { n: 22, at: '50% 4%', tall: '55% 50%' }, { n: 24, at: '50% 4%', tall: '55% 50%' }],
      },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 25, at: '50% 10%', tall: '50% 18%' }, { n: 27, at: '50% 70%', tall: '50% 65%' }] },
      { kind: 'tuck', from: 'below', words: 'Sea green and coral', chapter: 'The wedding party', light: 'always', photos: [{ n: 33, at: '50% 80%', tall: '54% 50%', rise: '-24%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 29, tall: '60% 22%' }, { n: 30, tall: '50% 40%' }, { n: 31, tall: '50% 50%' }] },
      { kind: 'stack', from: 'right', flip: true, words: 'Vows under the tree', chapter: 'The ceremony', lines: [0, 0, 1], photos: [{ n: 35, tall: '55% 50%' }, { n: 36, at: '94% 50%', tall: '90% 50%' }, { n: 38, tall: '50% 50%' }] },
      { kind: 'full', from: 'below', low: true, light: 'wide', photos: [{ n: 41, at: '50% 100%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 42, at: '64% 50%', tall: '50% 40%' }, { n: 43, at: '50% 60%', tall: '50% 60%' }] },
      { kind: 'tuck', from: 'middle', words: 'In the garden', chapter: 'In the garden', light: 'always', photos: [{ n: 45, at: '50% 40%', tall: '55% 50%', rise: '0%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 47 }, { n: 48, tall: '58% 50%' }, { n: 56, at: '50% 22%', tall: '50% 24%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 52, at: '50% 40%', tall: '50% 40%' }, { n: 54, at: '52% 40%', tall: '52% 40%' }] },
      { kind: 'full', from: 'right', light: 'always', photos: [{ n: 55, at: '50% 60%', tall: '54% 50%' }] },
      { kind: 'stack', from: 'below', words: 'Dinner in the courtyard', chapter: 'Dinner', lines: [0, 1, 2], photos: [{ n: 57 }, { n: 59, tall: '52% 50%' }, { n: 62, tall: '50% 50%' }] },
      { kind: 'strip', from: 'right', photos: [{ n: 61, tall: '64% 50%' }, { n: 63, tall: '50% 50%' }, { n: 58, tall: '52% 50%' }, { n: 65, tall: '45% 50%' }] },
      {
        kind: 'reel',
        from: 'below',
        black: true,
        light: 'always',
        words: 'Then the umbrellas came out',
        say: [0, 1],
        chapter: 'The umbrellas',
        photos: [{ n: 67, at: '44% 50%', tall: '44% 50%' }, { n: 66, tall: '55% 50%' }, { n: 68, tall: '45% 50%' }, { n: 69, tall: '45% 50%' }, { n: 70, tall: '48% 50%' }],
      },
      { kind: 'strip', from: 'right', black: true, light: 'always', photos: [{ n: 71, tall: '82% 50%' }, { n: 72, tall: '55% 50%' }] },
      { kind: 'tuck', from: 'middle', black: true, light: 'always', words: 'Then the umbrellas came out', say: [2], heading: 'Out through the streamers', photos: [{ n: 73, at: '50% 50%', tall: '51% 50%', rise: '-8%' }] },
      { kind: 'end', from: 'below', words: 'closing', photos: [{ n: 75, at: '45% 40%', tall: '45% 40%' }] },
    ],
  },

  'the-adamson-house-wedding': {
    names: ['Amber', 'Nick'],
    line: 'The Adamson House, Malibu',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'Amber and Nick', photos: [{ n: 78, at: '50% 72%', tall: '50% 50%' }] },
      { kind: 'pair', from: 'below', words: 'A wedding by the beach in Malibu', photos: [{ n: 41, at: '35% 50%', tall: '40% 70%' }, { n: 2, part: [0.365, 0, 0.638, 1], at: '50% 26%' }] },
      {
        kind: 'strip',
        from: 'right',
        words: 'Getting ready at The M Malibu',
        chapter: 'Getting ready',
        photos: [{ n: 6, tall: '58% 50%' }, { n: 7 }, { n: 10, tall: '58% 50%' }, { n: 11, tall: '70% 50%' }, { n: 15 }],
      },
      {
        kind: 'frames',
        from: 'below',
        words: 'The bridesmaids see the dress',
        chapter: 'The bridesmaids see the dress',
        light: 'always',
        lines: [0, 1, 2, 3, 3],
        photos: [{ n: 17, at: '50% 26%', tall: '46% 40%' }, { n: 19, at: '50% 30%', tall: '62% 50%' }, { n: 20, at: '50% 60%', tall: '18% 50%' }, { n: 22, at: '50% 70%', tall: '46% 50%' }, { n: 23, at: '50% 70%', tall: '62% 50%' }],
      },
      { kind: 'trio', from: 'left', photos: [{ n: 26, at: '50% 60%' }, { n: 31, at: '50% 20%' }, { n: 24, tall: '50% 40%' }] },
      { kind: 'full', from: 'right', light: 'always', photos: [{ n: 29, tall: '46% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 33, at: '34% 50%', tall: '40% 70%' }, { n: 32, at: '52% 50%', tall: '50% 60%' }] },
      { kind: 'gates', from: 'below', chapter: 'The groomsmen', light: 'always', photos: [{ n: 35, at: '50% 80%', tall: '50% 50%' }, { n: 2, part: [0, 0, 0.352, 1], at: '100% 70%' }, { n: 2, part: [0.652, 0, 1, 1], at: '0% 70%' }] },
      { kind: 'stack', from: 'right', flip: true, words: 'The bridesmaids see the dress 2', heading: 'The groomsmen', lines: [0, 1, 1], photos: [{ n: 36, at: '46% 50%' }, { n: 37, at: '54% 50%', tall: '54% 50%' }, { n: 34, at: '52% 50%' }] },
      { kind: 'halves', from: 'sides', chapter: 'The ceremony', light: 'always', photos: [{ n: 45, at: '32% 50%', tall: '40% 40%' }, { n: 49, at: '62% 50%', tall: '60% 40%' }] },
      { kind: 'tuck', from: 'middle', words: 'Under the big tree', light: 'always', photos: [{ n: 51, at: '50% 80%', tall: '50% 50%', rise: '-24%' }] },
      {
        kind: 'frames',
        from: 'below',
        light: 'always',
        photos: [{ n: 57, at: '50% 80%', tall: '51% 50%' }, { n: 58, at: '50% 80%', tall: '47% 50%' }, { n: 59, at: '50% 80%', tall: '50% 50%' }],
      },
      { kind: 'trio', from: 'left', photos: [{ n: 62 }, { n: 65 }, { n: 64 }] },
      {
        kind: 'strip',
        from: 'right',
        words: 'Limes, tacos and a mariachi band',
        chapter: 'Cocktail hour',
        photos: [{ n: 67 }, { n: 70 }, { n: 72, tall: '56% 50%' }, { n: 73 }],
      },
      { kind: 'frames', from: 'middle', low: true, black: true, light: 'always', photos: [{ n: 76, at: '50% 70%', tall: '28% 50%' }, { n: 75, at: '50% 70%', tall: '50% 50%' }] },
      { kind: 'pair', from: 'below', words: 'Limes, tacos and a mariachi band 2', heading: 'The Spanish tiles', photos: [{ n: 89, at: '50% 60%', tall: '50% 45%' }, { n: 69, part: [0.504, 0, 1, 1], at: '50% 56%' }] },
      { kind: 'tuck', from: 'right', words: 'Portraits by the ocean', chapter: 'Portraits', photos: [{ n: 81, at: '50% 80%', tall: '51% 50%', rise: '-22%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 83, tall: '50% 20%' }, { n: 84, tall: '50% 30%' }, { n: 87, tall: '50% 30%' }] },
      {
        kind: 'reel',
        from: 'below',
        black: true,
        light: 'always',
        words: 'Dancing until dark',
        chapter: 'Dancing',
        photos: [0, 1, 2, 3, 4, 5].map((k) => ({ n: 93, part: [[0, 0.3352, 0.6694][k % 3], k < 3 ? 0 : 0.5018, [0.3312, 0.665, 1][k % 3], k < 3 ? 0.497 : 1] }) as Shown),
      },
      { kind: 'strip', from: 'right', black: true, light: 'always', photos: [{ n: 99 }, { n: 106 }, { n: 119, tall: '56% 50%' }, { n: 125, tall: '40% 50%' }, { n: 128, tall: '48% 50%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 130, at: '50% 60%', tall: '46% 50%' }] },
      { kind: 'end', from: 'below', words: 'closing', photos: [{ n: 131, at: '51% 50%', tall: '51% 30%' }] },
    ],
  },

  'the-odonnell-house-wedding-palm-springs': {
    names: ['Kia', 'Sean'],
    line: 'The O’Donnell House, Palm\u00a0Springs',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'Kia and Sean', light: 'always', photos: [{ n: 50, at: '50% 60%', tall: '47% 50%' }] },
      { kind: 'pair', from: 'below', words: 'A house above Palm Springs', photos: [{ n: 2, at: '50% 62%', tall: '50% 62%' }, { n: 3, at: '50% 60%' }] },
      { kind: 'stack', from: 'right', words: 'Getting ready', chapter: 'Getting ready', lines: [0, 0, 1], photos: [{ n: 6, at: '50% 14%' }, { n: 10, at: '46% 50%', tall: '60% 40%' }, { n: 11, part: across(1, 2) }] },
      { kind: 'trio', from: 'left', photos: [{ n: 15, at: '50% 70%', tall: '50% 40%' }, { n: 14, tall: '50% 30%' }, { n: 12, part: [0, 0, 0.689, 1] }] },
      { kind: 'stack', from: 'below', flip: true, words: 'First look on the lawn', say: [0], chapter: 'The first look', photos: [{ n: 17, part: [0, 0, 0.543, 1], at: '50% 80%' }, { n: 17, part: [0.547, 0, 1, 1], at: '50% 60%' }] },
      { kind: 'full', from: 'right', low: true, black: true, light: 'always', photos: [{ n: 18, at: '50% 80%', tall: '80% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 19, part: across(0, 2), at: '45% 50%', tall: '50% 70%' }, { n: 19, part: across(1, 2), tall: '50% 70%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 22, at: '50% 80%', tall: '47% 50%' }] },
      { kind: 'tuck', from: 'below', words: 'First look on the lawn', say: [1], heading: 'Up to the balcony', chapter: 'Up to the balcony', photos: [{ n: 28, at: '50% 70%', tall: '56% 50%', rise: '-18%' }] },
      { kind: 'trio', from: 'right', photos: [{ n: 29 }, { n: 27, part: [0.3925, 0, 1, 1], at: '50% 70%' }, { n: 23 }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 25, part: across(0, 3), at: '50% 30%', tall: '50% 22%' }, { n: 26, part: across(0, 2), at: '50% 30%', tall: '50% 26%' }] },
      { kind: 'stack', from: 'below', words: 'The ceremony', chapter: 'The ceremony', lines: [0, 1], photos: [{ n: 39, at: '70% 50%', tall: '62% 50%' }, { n: 31, at: '50% 46%', tall: '50% 44%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 36, at: '50% 70%', tall: '50% 48%' }, { n: 37, at: '50% 80%', tall: '50% 68%' }] },
      { kind: 'strip', from: 'right', photos: [{ n: 40, tall: '56% 50%' }, { n: 42, tall: '44% 50%' }, { n: 41, part: across(1, 2) }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 43, at: '50% 60%', tall: '47% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 45, part: [0, 0.502, 1, 1] }, { n: 46, at: '50% 60%', tall: '50% 56%' }, { n: 47 }] },
      { kind: 'frames', from: 'below', black: true, light: 'always', words: 'After dark', say: [0], heading: 'Dinner on the terrace', chapter: 'Dinner', lines: [0, 0], photos: [{ n: 51, at: '50% 60%', tall: '40% 50%' }, { n: 52, at: '50% 70%', tall: '40% 50%' }] },
      { kind: 'tuck', from: 'right', black: true, light: 'always', words: 'After dark', say: [1], chapter: 'After dark', photos: [{ n: 62, at: '50% 60%', tall: '50% 50%', rise: '-22%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 57, part: across(0, 2), at: '50% 70%' }, { n: 57, part: across(1, 2), at: '50% 70%' }] },
      { kind: 'strip', from: 'right', black: true, light: 'always', photos: [{ n: 58, part: [0, 0, 1, 0.662], tall: '94% 50%' }, { n: 60, part: [0, 0.4215, 0.6885, 1] }, { n: 61, part: [0, 0, 1, 0.4985] }, { n: 61, part: [0, 0.503, 0.4985, 0.749] }] },
      { kind: 'end', from: 'below', photos: [{ n: 55, at: '46% 50%', tall: '46% 60%' }] },
    ],
  },

  'meadowood-napa-valley-wedding': {
    names: ['Jon', 'Kristin'],
    line: 'Meadowood & Calistoga Ranch, Napa\u00a0Valley',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'Jon and Kristin', light: 'always', photos: [{ n: 53, at: '50% 60%', tall: '46% 50%' }] },
      { kind: 'pair', from: 'below', words: 'Jon and Kristin', heading: 'Napa Valley', photos: [{ n: 1, tall: '50% 80%' }, { n: 5, at: '60% 50%', tall: '60% 50%' }] },
      { kind: 'stack', from: 'right', words: 'Getting ready', chapter: 'Getting ready', lines: [0, 0, 1], photos: [{ n: 11, at: '55% 50%', tall: '55% 50%' }, { n: 13, at: '50% 40%' }, { n: 21, at: '50% 50%', tall: '46% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 22, at: '50% 60%', tall: '50% 60%' }, { n: 23, at: '50% 80%', tall: '50% 70%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 15, tall: '60% 50%' }, { n: 24 }, { n: 4 }] },
      { kind: 'tuck', from: 'below', words: 'Pale blue and champagne', chapter: 'The wedding party', light: 'always', photos: [{ n: 28, at: '50% 60%', tall: '46% 50%', rise: '-20%' }] },
      { kind: 'full', from: 'right', light: 'always', photos: [{ n: 29, at: '50% 30%', tall: '49% 50%' }] },
      { kind: 'tuck', from: 'middle', words: 'Across the lawn', chapter: 'Across the lawn', light: 'always', photos: [{ n: 35, at: '50% 80%', tall: '26% 50%', rise: '-30%' }] },
      { kind: 'strip', from: 'right', photos: [{ n: 32 }, { n: 33, tall: '40% 50%' }, { n: 34, tall: '48% 50%' }, { n: 37 }] },
      { kind: 'full', from: 'middle', black: true, light: 'always', photos: [{ n: 38, at: '50% 100%', tall: '66% 50%' }] },
      { kind: 'stack', from: 'below', flip: true, words: 'Under the white flowers', chapter: 'The ceremony', lines: [0, 0, 1, 2], photos: [{ n: 39, at: '40% 50%', tall: '36% 50%' }, { n: 40, at: '50% 70%' }, { n: 47, at: '50% 50%', tall: '56% 50%' }, { n: 50, at: '50% 40%' }] },
      { kind: 'full', from: 'right', light: 'always', photos: [{ n: 44, at: '50% 100%', tall: '50% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 48, at: '46% 50%', tall: '50% 60%' }, { n: 51, at: '75% 50%', tall: '50% 30%' }] },
      { kind: 'tuck', from: 'below', words: 'The last of the sun', chapter: 'The last of the sun', light: 'always', photos: [{ n: 56, at: '50% 80%', tall: '50% 50%', rise: '-24%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 60, at: '50% 50%', tall: '50% 45%' }, { n: 54, at: '50% 100%', tall: '50% 90%' }] },
      { kind: 'full', from: 'right', low: true, light: 'wide', photos: [{ n: 59, at: '50% 90%', tall: '50% 50%' }] },
      { kind: 'full', from: 'middle', black: true, light: 'always', photos: [{ n: 69, at: '50% 80%', tall: '52% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 68, at: '50% 80%', tall: '50% 80%' }, { n: 66, at: '52% 50%', tall: '52% 80%' }] },
      { kind: 'stack', from: 'below', pale: true, words: 'Dinner in the tent', chapter: 'Dinner', lines: [0, 1], photos: [{ n: 71 }, { n: 75 }] },
      { kind: 'full', from: 'middle', black: true, light: 'always', photos: [{ n: 77, at: '50% 60%', tall: '46% 50%' }] },
      { kind: 'stack', from: 'below', flip: true, words: 'Then the tap shoes came out', chapter: 'The tap shoes', lines: [0, 0, 1], photos: [{ n: 80, at: '92% 40%', tall: '92% 50%' }, { n: 81, tall: '50% 50%' }, { n: 84, at: '40% 50%', tall: '45% 50%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 82, at: '50% 30%', tall: '42% 50%' }] },
      { kind: 'full', from: 'right', photos: [{ n: 76, at: '50% 80%' }] },
      { kind: 'strip', from: 'right', photos: [{ n: 78, tall: '46% 50%' }, { n: 79, tall: '44% 50%' }] },
      { kind: 'reel', from: 'below', black: true, light: 'always', words: 'After dark', chapter: 'After dark', photos: [{ n: 87, at: '46% 50%', tall: '46% 50%' }, { n: 88, at: '54% 50%', tall: '54% 50%' }, { n: 94, at: '50% 50%', tall: '50% 50%' }, { n: 90, at: '36% 50%', tall: '36% 50%' }] },
      { kind: 'full', from: 'right', low: true, black: true, light: 'always', photos: [{ n: 93, at: '50% 30%', tall: '35% 50%' }] },
      { kind: 'full', from: 'middle', black: true, light: 'always', photos: [{ n: 89, at: '50% 60%', tall: '48% 50%' }] },
      { kind: 'end', from: 'below', words: 'closing', photos: [{ n: 70, at: '50% 80%', tall: '50% 60%' }] },
    ],
  },

  'la-venta-inn-wedding': {
    names: ['La Venta', 'Inn'],
    venue: true,
    line: 'Palos Verdes Estates',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'La Venta Inn', photos: [{ n: 13, at: '50% 60%', tall: '53% 50%' }] },
      { kind: 'pair', from: 'below', words: 'Getting ready', heading: 'Above Malaga Cove', photos: [{ n: 18, tall: '50% 40%' }, { n: 22 }] },
      { kind: 'stack', from: 'right', words: 'Getting ready 2', heading: 'Getting ready', chapter: 'Getting ready', lines: [0, 1, 2], photos: [{ n: 0, at: '50% 70%', tall: '50% 70%' }, { n: 3 }, { n: 11, at: '70% 50%', tall: '66% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 5, tall: '50% 20%' }, { n: 2 }, { n: 9, tall: '50% 20%' }] },
      { kind: 'tuck', from: 'below', words: 'First look on the terrace', chapter: 'The first look', light: 'always', photos: [{ n: 12, at: '50% 70%', tall: '55% 50%', rise: '-4%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 16, at: '50% 0%', tall: '50% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 17, at: '50% 60%', tall: '50% 50%' }, { n: 21, at: '50% 60%', tall: '50% 55%' }] },
      { kind: 'full', from: 'right', light: 'always', photos: [{ n: 20, at: '50% 50%', tall: '50% 50%' }] },
      { kind: 'tuck', from: 'below', words: 'A ceremony under low clouds', say: [0, 1, 2], chapter: 'The ceremony', photos: [{ n: 23, at: '50% 100%', tall: '50% 50%', rise: '-30%' }] },
      { kind: 'stack', from: 'right', flip: true, words: 'A ceremony under low clouds 2', heading: 'A bottle of wine', lines: [0, 1], photos: [{ n: 28, at: '50% 40%', tall: '50% 40%' }, { n: 25, at: '50% 70%', tall: '50% 60%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 27, at: '50% 40%' }, { n: 26, at: '50% 88%', tall: '50% 84%' }, { n: 24, at: '50% 90%', tall: '50% 90%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 29, at: '50% 90%', tall: '52% 50%' }] },
      { kind: 'tuck', from: 'below', words: 'The car', chapter: 'The car', light: 'always', photos: [{ n: 30, at: '50% 60%', tall: '50% 50%', rise: '-16%' }] },
      { kind: 'strip', from: 'right', photos: [{ n: 31 }, { n: 33, tall: '50% 50%' }, { n: 34, tall: '62% 50%' }, { n: 36, tall: '50% 50%' }] },
      { kind: 'full', from: 'middle', low: true, light: 'wide', photos: [{ n: 37, at: '50% 80%', tall: '74% 50%' }] },
      { kind: 'end', from: 'below', photos: [{ n: 15, at: '56% 50%', tall: '56% 50%' }] },
    ],
  },

  'millwick-wedding-venue': {
    names: ['Millwick'],
    venue: true,
    line: 'Two weddings, Los\u00a0Angeles',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'Millwick', photos: [{ n: 45, at: '50% 100%', tall: '46% 50%' }] },
      { kind: 'pair', from: 'below', words: 'A garden in the Arts District', photos: [{ n: 1, tall: '50% 60%' }, { n: 2, at: '40% 50%' }] },
      { kind: 'stack', from: 'right', black: true, light: 'always', words: 'Getting ready by the round mirror', chapter: 'Getting ready', lines: [0, 0, 1], photos: [{ n: 9, at: '46% 50%', tall: '40% 50%' }, { n: 17, at: '40% 50%', tall: '44% 50%' }, { n: 11, at: '50% 40%', tall: '50% 40%' }] },
      { kind: 'full', from: 'middle', low: true, black: true, light: 'always', photos: [{ n: 16, at: '50% 50%', tall: '40% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 29, at: '50% 60%', tall: '50% 40%' }, { n: 20, at: '50% 70%', tall: '50% 72%' }, { n: 25, tall: '50% 40%' }] },
      { kind: 'frames', from: 'below', words: 'First look, then across the street', say: [0], heading: 'The first look', chapter: 'The first look', light: 'always', lines: [0, 0], photos: [{ n: 32, at: '50% 80%', tall: '46% 50%' }, { n: 33, at: '50% 80%', tall: '46% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 37, at: '50% 20%', tall: '50% 20%' }, { n: 39, at: '50% 20%', tall: '50% 20%' }] },
      { kind: 'tuck', from: 'below', words: 'First look, then across the street', say: [1], heading: 'Then across the street', chapter: 'Across the street', photos: [{ n: 43, at: '50% 90%', tall: '53% 50%', rise: '-26%' }] },
      { kind: 'strip', from: 'right', photos: [{ n: 40, tall: '42% 50%' }, { n: 42, tall: '40% 50%' }, { n: 47 }, { n: 48, tall: '56% 50%' }] },
      { kind: 'full', from: 'middle', black: true, light: 'always', photos: [{ n: 49, at: '50% 50%', tall: '58% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 51, at: '50% 70%', tall: '50% 70%' }, { n: 53, tall: '50% 60%' }, { n: 34, tall: '50% 60%' }] },
      { kind: 'stack', from: 'below', flip: true, words: 'The ceremony', chapter: 'The ceremony', lines: [0, 0, 1], photos: [{ n: 57, at: '55% 50%', tall: '54% 50%' }, { n: 60 }, { n: 65, at: '56% 50%', tall: '58% 50%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 67, at: '50% 70%', tall: '52% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 66, at: '45% 50%', tall: '50% 40%' }, { n: 70, at: '50% 40%', tall: '50% 50%' }] },
      { kind: 'stack', from: 'below', black: true, light: 'always', words: 'Dinner and dancing', chapter: 'Dinner and dancing', lines: [0, 0, 1], photos: [{ n: 76, at: '70% 50%', tall: '66% 50%' }, { n: 79 }, { n: 78, at: '50% 50%', tall: '46% 50%' }] },
      { kind: 'strip', from: 'right', black: true, light: 'always', photos: [{ n: 81, tall: '48% 50%' }, { n: 84, tall: '46% 50%' }, { n: 85, tall: '48% 50%' }, { n: 89, tall: '48% 50%' }] },
      { kind: 'full', from: 'middle', black: true, light: 'always', photos: [{ n: 90, at: '50% 30%', tall: '53% 50%' }] },
      { kind: 'pair', from: 'below', words: 'Chubi and Carl', chapter: 'Chubi and Carl', photos: [{ n: 94, at: '50% 30%', tall: '50% 25%' }, { n: 91 }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 93, at: '50% 60%', tall: '50% 55%' }, { n: 92, at: '50% 30%', tall: '50% 25%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 97, at: '50% 40%', tall: '50% 35%' }, { n: 96, at: '50% 70%', tall: '50% 66%' }, { n: 95, at: '50% 40%', tall: '50% 38%' }] },
      { kind: 'stack', from: 'below', black: true, light: 'always', words: 'Chubi and Carl 2', heading: 'Dinner in purple', lines: [0, 0, 1], photos: [{ n: 99 }, { n: 100 }, { n: 101, at: '56% 50%', tall: '56% 50%' }] },
      { kind: 'full', from: 'middle', black: true, light: 'always', photos: [{ n: 102, at: '50% 50%', tall: '64% 50%' }] },
      { kind: 'end', from: 'below', photos: [{ n: 98, at: '50% 40%', tall: '50% 40%' }] },
    ],
  },

  'smogshoppe-wedding': {
    names: ['SmogShoppe'],
    venue: true,
    line: 'Culver City Arts District, Los\u00a0Angeles',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'SmogShoppe', light: 'always', photos: [{ n: 5, at: '50% 100%', tall: '86% 50%' }] },
      { kind: 'pair', from: 'below', words: 'An old smog-check center', photos: [{ n: 0, at: '50% 50%', tall: '50% 50%' }, { n: 6 }] },
      { kind: 'strip', from: 'right', chapter: 'Getting ready', photos: [{ n: 7, tall: '50% 50%' }, { n: 3 }, { n: 8, tall: '60% 50%' }, { n: 12, tall: '52% 50%' }] },
      { kind: 'full', from: 'right', light: 'always', photos: [{ n: 11, at: '50% 50%', tall: '58% 50%' }] },
      { kind: 'stack', from: 'below', flip: true, words: 'The ceremony', chapter: 'The ceremony', lines: [1, 1, 0, 2, 2], photos: [{ n: 13, at: '50% 60%', tall: '50% 60%' }, { n: 14, at: '46% 50%', tall: '46% 50%' }, { n: 16 }, { n: 17, at: '50% 40%', tall: '50% 40%' }, { n: 18, at: '50% 40%', tall: '50% 50%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 19, at: '50% 50%', tall: '56% 50%' }] },
      { kind: 'tuck', from: 'below', words: 'Around the block', chapter: 'Around the block', photos: [{ n: 24, at: '50% 60%', tall: '50% 50%', rise: '-22%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 25, at: '50% 70%', tall: '50% 60%' }, { n: 26, at: '50% 50%', tall: '50% 40%' }] },
      { kind: 'full', from: 'right', light: 'always', photos: [{ n: 27, at: '50% 30%', tall: '54% 50%' }] },
      { kind: 'full', from: 'middle', photos: [{ n: 29, at: '50% 80%', tall: '57% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 22, at: '50% 60%', tall: '50% 45%' }, { n: 23, at: '60% 60%', tall: '60% 60%' }, { n: 21, at: '50% 60%', tall: '50% 55%' }] },
      { kind: 'stack', from: 'below', words: 'Dinner and dancing', chapter: 'Dinner and dancing', lines: [0, 0, 1, 1], photos: [{ n: 34, at: '46% 50%', tall: '46% 50%' }, { n: 33, at: '50% 50%', tall: '46% 50%' }, { n: 36 }, { n: 38 }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 39, at: '50% 60%', tall: '52% 50%' }] },
      { kind: 'strip', from: 'right', black: true, light: 'always', photos: [{ n: 37 }, { n: 40, tall: '50% 50%' }, { n: 41, tall: '46% 50%' }] },
      { kind: 'end', from: 'below', photos: [{ n: 30, at: '50% 40%', tall: '50% 40%' }] },
    ],
  },

  'wayfarers-chapel-wedding': {
    names: ['Wayfarers', 'Chapel'],
    venue: true,
    line: 'Palos Verdes',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'Wayfarers Chapel', light: 'always', photos: [{ n: 48, at: '50% 60%', tall: '51% 50%' }] },
      { kind: 'pair', from: 'below', words: 'A glass church by the sea', photos: [{ n: 3, tall: '50% 60%' }, { n: 7 }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 6, at: '50% 40%', tall: '50% 50%' }] },
      { kind: 'stack', from: 'below', words: 'Getting ready at Terranea', chapter: 'Getting ready', photos: [{ n: 8, tall: '50% 50%' }, { n: 17, at: '52% 50%', tall: '52% 50%' }, { n: 21, at: '46% 50%', tall: '46% 50%' }] },
      { kind: 'full', from: 'right', black: true, light: 'always', photos: [{ n: 16, at: '50% 40%', tall: '50% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 32, at: '50% 20%', tall: '50% 20%' }, { n: 19 }, { n: 10 }] },
      { kind: 'stack', from: 'below', flip: true, words: 'First look on the sand', say: [0, 1], chapter: 'The first look', lines: [0, 1, 1], photos: [{ n: 28, at: '50% 30%', tall: '50% 30%' }, { n: 29, at: '50% 40%', tall: '50% 45%' }, { n: 31, at: '50% 50%', tall: '50% 45%' }] },
      { kind: 'stack', from: 'right', words: 'First look on the sand', say: [2], heading: 'The baseball caps', chapter: 'The wedding party', photos: [{ n: 35, at: '55% 60%', tall: '55% 60%' }, { n: 34, at: '46% 50%', tall: '46% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 37, at: '50% 60%', tall: '50% 65%' }, { n: 33, at: '50% 50%', tall: '50% 45%' }, { n: 36, at: '50% 60%', tall: '50% 60%' }] },
      { kind: 'frames', from: 'below', words: 'The ceremony', chapter: 'The ceremony', light: 'always', lines: [0, 0], photos: [{ n: 40, at: '50% 60%', tall: '50% 50%' }, { n: 41, at: '50% 60%', tall: '53% 50%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 45, at: '50% 60%', tall: '58% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 43, at: '48% 50%', tall: '46% 40%' }, { n: 47, at: '50% 70%', tall: '50% 65%' }] },
      { kind: 'full', from: 'middle', light: 'always', photos: [{ n: 52, at: '50% 60%', tall: '49% 50%' }] },
      { kind: 'tuck', from: 'below', words: 'The last light', chapter: 'The last light', light: 'always', photos: [{ n: 61, at: '50% 70%', tall: '53% 50%', rise: '-20%' }] },
      { kind: 'halves', from: 'sides', photos: [{ n: 54, at: '50% 30%', tall: '50% 25%' }, { n: 59, at: '50% 60%', tall: '50% 60%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 62, at: '50% 80%', tall: '50% 70%' }, { n: 63, at: '50% 90%', tall: '50% 85%' }] },
      { kind: 'stack', from: 'below', words: 'Champagne and a white car', say: [0], chapter: 'The car', photos: [{ n: 65, at: '60% 50%', tall: '60% 50%' }, { n: 69, at: '40% 50%', tall: '40% 50%' }, { n: 72, at: '30% 50%', tall: '28% 50%' }] },
      { kind: 'full', from: 'middle', low: true, light: 'wide', photos: [{ n: 73, at: '50% 50%', tall: '52% 50%' }] },
      { kind: 'strip', from: 'right', black: true, light: 'always', words: 'Champagne and a white car', say: [1], heading: 'Into the night', chapter: 'The party', photos: [{ n: 76, tall: '46% 50%' }, { n: 79, tall: '44% 50%' }, { n: 74, tall: '46% 50%' }] },
      { kind: 'end', from: 'below', photos: [{ n: 64, at: '50% 80%', tall: '50% 70%' }] },
    ],
  },

  'quail-ranch-wedding-simi-valley': {
    names: ['Quail', 'Ranch'],
    venue: true,
    line: 'Simi Valley',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'Quail Ranch', photos: [{ n: 45, at: '50% 80%', tall: '52% 50%' }] },
      { kind: 'pair', from: 'below', words: 'A warm day at the ranch', photos: [{ n: 3, at: '60% 50%', tall: '60% 50%' }, { n: 0 }] },
      { kind: 'stack', from: 'right', words: 'Champagne and a pool table', chapter: 'Getting ready', lines: [0, 0, 1, 1], photos: [{ n: 2 }, { n: 9, at: '56% 50%', tall: '56% 50%' }, { n: 14, at: '56% 50%', tall: '58% 50%' }, { n: 17, at: '50% 50%', tall: '46% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 11, part: across(0, 2), at: '50% 40%', tall: '50% 45%' }, { n: 11, part: across(1, 2), at: '50% 30%', tall: '50% 35%' }] },
      { kind: 'full', from: 'middle', low: true, light: 'wide', photos: [{ n: 10, at: '50% 50%', tall: '70% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 18, at: '50% 70%', tall: '50% 70%' }, { n: 26, tall: '50% 40%' }, { n: 12, tall: '50% 60%' }] },
      { kind: 'stack', from: 'below', flip: true, words: 'Down the grand steps', say: [0, 1], heading: 'Waiting for her', chapter: 'The grand steps', lines: [0, 1], photos: [{ n: 28, at: '50% 40%', tall: '50% 40%' }, { n: 25, at: '50% 60%', tall: '50% 55%' }] },
      { kind: 'tuck', from: 'below', words: 'Down the grand steps', say: [2, 3], light: 'always', photos: [{ n: 21, at: '50% 60%', tall: '50% 50%', rise: '-22%' }] },
      { kind: 'full', from: 'right', low: true, light: 'wide', photos: [{ n: 22, at: '50% 50%', tall: '60% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 31, at: '45% 50%', tall: '46% 50%' }, { n: 27, at: '50% 50%', tall: '50% 45%' }] },
      { kind: 'full', from: 'middle', low: true, light: 'wide', photos: [{ n: 30, at: '50% 60%', tall: '56% 50%' }] },
      { kind: 'stack', from: 'below', flip: true, words: 'Dinner under the oak', chapter: 'Dinner', lines: [0, 1, 1, 1], photos: [{ n: 38, at: '60% 50%', tall: '60% 50%' }, { n: 37 }, { n: 39, at: '50% 50%', tall: '50% 50%' }, { n: 41, at: '50% 50%', tall: '46% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 43, at: '56% 50%', tall: '56% 50%' }, { n: 36 }, { n: 42, at: '50% 40%', tall: '50% 35%' }] },
      { kind: 'tuck', from: 'middle', words: 'Sunset on the hill', chapter: 'Sunset', photos: [{ n: 48, at: '50% 70%', tall: '52% 50%', rise: '-20%' }] },
      { kind: 'halves', from: 'sides', photos: [{ n: 46, at: '50% 70%', tall: '50% 60%' }, { n: 47, at: '50% 80%', tall: '50% 70%' }] },
      { kind: 'reel', from: 'below', black: true, light: 'always', words: 'Pizza and a piggyback', say: [0], heading: 'A full dance floor', chapter: 'The dance floor', photos: [{ n: 53, at: '54% 50%', tall: '54% 50%' }, { n: 57, at: '50% 50%', tall: '50% 50%' }, { n: 59, at: '42% 50%', tall: '42% 50%' }, { n: 58, at: '58% 50%', tall: '58% 50%' }] },
      { kind: 'full', from: 'right', low: true, light: 'wide', photos: [{ n: 50, at: '50% 60%', tall: '50% 50%' }] },
      { kind: 'frames', from: 'below', black: true, light: 'always', words: 'Pizza and a piggyback', say: [1], lines: [0, 0], chapter: 'Pizza', photos: [{ n: 55, at: '50% 40%', tall: '46% 50%' }, { n: 56, at: '50% 40%', tall: '52% 50%' }] },
      { kind: 'strip', from: 'right', black: true, light: 'always', photos: [{ n: 60, tall: '50% 50%' }, { n: 61, tall: '60% 50%' }, { n: 65, tall: '42% 50%' }] },
      { kind: 'end', from: 'below', photos: [{ n: 20, at: '50% 60%', tall: '50% 55%' }] },
    ],
  },

  'virginia-country-club-wedding': {
    names: ['Virginia', 'Country Club'],
    venue: true,
    line: 'Long Beach',
    closing: 'Thank you',
    slides: [
      { kind: 'cover', chapter: 'Virginia Country Club', light: 'always', photos: [{ n: 29, at: '50% 60%', tall: '52% 50%' }] },
      { kind: 'pair', from: 'below', words: 'Before the ceremony', say: [0, 1], heading: 'Hidden in Long Beach', photos: [{ n: 9, tall: '50% 40%' }, { n: 18 }] },
      { kind: 'stack', from: 'right', words: 'Before the ceremony', say: [2, 3], chapter: 'Getting ready', lines: [0, 1, 1], photos: [{ n: 0, at: '60% 50%', tall: '56% 50%' }, { n: 4, at: '56% 50%', tall: '56% 50%' }, { n: 5, at: '40% 50%', tall: '40% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 3, at: '50% 50%', tall: '50% 50%' }, { n: 2, at: '50% 30%', tall: '50% 30%' }] },
      { kind: 'tuck', from: 'below', words: 'Before the ceremony 2', heading: 'The first look', chapter: 'The first look', light: 'always', photos: [{ n: 7, at: '50% 60%', tall: '53% 50%', rise: '-20%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 6, at: '50% 40%', tall: '50% 40%' }, { n: 8, at: '50% 40%', tall: '50% 45%' }] },
      { kind: 'stack', from: 'right', flip: true, words: 'Before the ceremony 3', heading: 'The wedding party', chapter: 'The wedding party', photos: [{ n: 11, at: '50% 40%', tall: '50% 40%' }, { n: 16, at: '62% 50%', tall: '58% 50%' }] },
      { kind: 'trio', from: 'left', photos: [{ n: 13, at: '50% 50%', tall: '50% 45%' }, { n: 14, at: '50% 60%', tall: '50% 55%' }, { n: 15, tall: '50% 40%' }] },
      { kind: 'tuck', from: 'below', words: 'Under the trees', chapter: 'The ceremony', light: 'always', photos: [{ n: 19, at: '50% 60%', tall: '49% 50%', rise: '-26%' }] },
      { kind: 'strip', from: 'right', photos: [{ n: 20 }, { n: 21, tall: '46% 50%' }, { n: 22, tall: '46% 50%' }, { n: 24, tall: '48% 50%' }] },
      { kind: 'full', from: 'middle', photos: [{ n: 26, at: '50% 30%', tall: '50% 50%' }] },
      { kind: 'tuck', from: 'below', words: 'The last sun', say: [0], chapter: 'The last sun', light: 'always', photos: [{ n: 27, at: '50% 50%', tall: '56% 50%', rise: '-16%' }] },
      { kind: 'full', from: 'right', light: 'always', photos: [{ n: 28, at: '50% 80%', tall: '46% 50%' }] },
      { kind: 'halves', from: 'sides', light: 'always', photos: [{ n: 30, at: '50% 60%', tall: '50% 50%' }, { n: 31, at: '50% 30%', tall: '50% 35%' }] },
      { kind: 'tuck', from: 'middle', words: 'The party', say: [0], light: 'always', chapter: 'The party', photos: [{ n: 32, at: '50% 60%', tall: '49% 50%', rise: '-16%' }] },
      { kind: 'strip', from: 'right', black: true, light: 'always', photos: [{ n: 33, tall: '46% 50%' }, { n: 34, tall: '30% 50%' }, { n: 35, tall: '50% 50%' }, { n: 36, tall: '50% 50%' }] },
      { kind: 'frames', from: 'middle', black: true, light: 'always', words: 'The party', say: [1], heading: 'Out through the sparklers', chapter: 'The sparklers', lines: [0, 0, 0], photos: [{ n: 37, at: '50% 12%', tall: '50% 50%' }, { n: 38, at: '50% 12%', tall: '51% 50%' }, { n: 39, at: '50% 12%', tall: '49% 50%' }] },
      { kind: 'end', from: 'below', photos: [{ n: 25, at: '46% 40%', tall: '46% 40%' }] },
    ],
  },
};

/** One person, years of shoots. Its photos are in content/mac.json and its words are on the page. */
export const mac: DeckPlan = {
  names: ['Mac'],
  line: 'We have worked together for years.',
  closing: 'Your turn',
  ask: ['Book a shoot', '/contact/#fashion'],
  slides: [
    { kind: 'cover', chapter: 'Mac', low: true, photos: [{ n: 0, at: '50% 30%', tall: '40% 50%' }] },
    { kind: 'pair', from: 'below', words: 'White tank and blue jeans', chapter: 'White tank and jeans', photos: [{ n: 1, tall: '50% 30%', short: '50% 25%' }, { n: 2, at: '50% 28%', tall: '50% 28%', short: '50% 28%' }] },
    { kind: 'halves', from: 'sides', light: 'always', pale: true, photos: [{ n: 3, at: '78% 50%', tall: '70% 40%' }, { n: 4, at: '32% 50%', tall: '40% 50%' }] },
    { kind: 'full', from: 'middle', chapter: 'Cream and blush', light: 'always', photos: [{ n: 8, at: '50% 30%', tall: '50% 50%' }] },
    { kind: 'halves', from: 'sides', pale: true, photos: [{ n: 9, at: '50% 40%', tall: '50% 35%' }, { n: 10, at: '50% 50%', tall: '50% 50%' }] },
    { kind: 'strip', from: 'right', chapter: 'Denim', pale: true, photos: [{ n: 11 }, { n: 12, tall: '70% 50%' }, { n: 13 }] },
    { kind: 'full', from: 'middle', chapter: 'Tall boots', low: true, pale: true, photos: [{ n: 14, at: '50% 30%', tall: '38% 50%' }] },
    { kind: 'halves', from: 'sides', chapter: 'The black suit', light: 'always', photos: [{ n: 15, at: '50% 40%', tall: '50% 45%' }, { n: 16, at: '50% 40%', tall: '50% 40%' }] },
    {
      kind: 'flip',
      from: 'middle',
      black: true,
      light: 'always',
      words: 'The black suit',
      photos: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26].map((n) => ({ n, at: '50% 62%', tall: '36% 50%', short: '50% 13%' })),
    },
    { kind: 'strip', from: 'right', black: true, light: 'always', chapter: 'All black', photos: [{ n: 27, tall: '45% 50%' }, { n: 28 }, { n: 29 }, { n: 30 }, { n: 31, tall: '62% 50%' }] },
    { kind: 'halves', from: 'sides', chapter: 'Red and black', photos: [{ n: 32, at: '50% 20%', tall: '50% 4%' }, { n: 33, at: '50% 30%', tall: '50% 28%' }] },
    { kind: 'end', from: 'below', photos: [{ n: 7, at: '50% 45%', tall: '50% 38%' }] },
  ],
};
