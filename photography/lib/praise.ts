export type Quote = { who: string; text: string };

const KATIE: Quote = { who: 'Katie & Christian', text: 'Working with Brandon for our wedding was one of the best decisions we made in the entire planning process.' };
const LUCAS: Quote = {
  who: 'Lucas & Sam',
  text: 'Brandon, in my opinion, is the best photographer in Southern California. He has done work multiple times for both personal (family) and my business.',
};
const HALEY: Quote = { who: 'Haley', text: 'His photos were STUNNING, but most importantly he was a joy to spend time with on our special day.' };
const RYANN: Quote = { who: 'Ryann', text: 'I’ve been going to Brandon for 10 years now and he’s captured every single happy and defining moment in my life since then.' };
const JOSIAH: Quote = { who: 'Josiah', text: 'He knows just what to say to get amazing family portraits and turn out heirloom photos of even our young children!' };

/** Lines from Brandon's Google reviews, word for word, that slide by one at a time. The full reviews are in content/google-reviews.json. */
export const WEDDINGS: Quote[] = [
  KATIE,
  HALEY,
  { who: 'Emily', text: 'We felt comfortable and at ease during the picture taking process and none of it felt hurried.' },
  { who: 'Jennifer', text: 'We had a tiny wedding (less than 20 people) and Brandon gave us the same care and attention of a big wedding.' },
  { who: 'Donna', text: 'He was so patient and resourceful and truly captured our love.' },
  { who: 'Miriam', text: 'His vision and creativity captured this joyous day PERFECTLY.' },
];

export const PARTIES: Quote[] = [
  LUCAS,
  RYANN,
  JOSIAH,
  { who: 'Jocelyn', text: 'He was able to capture the love between sisters through staged photos and candid shots.' },
  { who: 'Ashley', text: 'Brandon has a wonderful way of capturing those once in a lifetime moments.' },
  { who: 'Lissette', text: 'He is the only photographer I trust for all of my special occasions.' },
];

export const EVERYONE: Quote[] = [
  KATIE,
  LUCAS,
  RYANN,
  HALEY,
  JOSIAH,
  { who: 'Brianna', text: 'I ONLY recommend Brandon for photography whenever asked- there is no one better.' },
];
