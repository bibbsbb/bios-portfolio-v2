import type { Photo } from '@/lib/site';

// Mood images for the boudoir pages. They are not Brandon's photos or clients, so every page that shows one ends with
// MOOD_NOTE, keeps faces out, and leaves them out of the photo credits in lib/schema.ts (which looks for these words).
export const MOOD = 'Boudoir mood image: ';
export const MOOD_NOTE = 'The images on this page are mood images, not client photos, to protect their privacy.';

const mood = (name: string, w: number, h: number, alt: string): Photo & { alt: string } => ({ src: `/images/boudoir/${name}.jpg`, w, h, c: '', alt: MOOD + alt });

export const ribbon = mood('bridal-boudoir-los-angeles-white-lace-corset-satin-ribbon', 1162, 1354, 'a bride in a white lace corset untying a satin ribbon on a sunlit bed');
export const tuxedo = mood('bridal-boudoir-white-lace-bodysuit-tuxedo-jacket', 1161, 1354, 'a white lace bodysuit under a black tuxedo jacket, in black and white');
export const cathedral = mood('bridal-boudoir-lace-back-cathedral-veil', 1162, 1353, 'a lace-backed slip and a cathedral veil caught by the wind');
export const heels = mood('wedding-morning-lace-robe-satin-heels', 1161, 1354, 'a lace robe and an ivory satin heel on the wedding morning');
export const pearls = mood('bridal-boudoir-lace-sleeves-pearl-necklace', 1160, 1356, 'lace sleeves from behind, hands fastening a pearl necklace');
export const green = mood('boudoir-green-silk-slip', 1078, 1459, 'a woman from behind in a green silk slip, touching her earring');
export const shadow = mood('boudoir-lace-shadow-black-and-white', 1086, 1448, 'lace shadows across a woman’s shoulders, in black and white');
export const morning = mood('bridal-boudoir-short-lace-robe-morning-light', 1161, 1354, 'a short lace robe from behind, walking through morning light');
export const curtain = mood('bridal-boudoir-los-angeles-lace-robe-window', 1536, 1024, 'a bride from behind in a long lace robe, opening a sheer curtain');
export const lily = mood('bridal-boudoir-white-lace-calla-lily', 1499, 1049, 'white lace on a linen bed, a calla lily in one hand');
export const ring = mood('bridal-boudoir-lace-glove-engagement-ring', 1162, 1354, 'a lace glove and an engagement ring against a satin slip');
export const slip = mood('boudoir-black-silk-slip-velvet-chair', 1085, 1449, 'a black silk slip on a velvet chair');
export const red = mood('boudoir-red-satin-corset', 1161, 1355, 'a red satin corset and robe in low light');
export const sunset = mood('bridal-boudoir-silk-robe-palm-trees-sunset', 1536, 1024, 'a silk robe moving in the wind at sunset, palm trees behind');
