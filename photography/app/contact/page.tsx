import type { Metadata } from 'next';
import Data from '@/components/Data';
import ContactForm from '@/components/ContactForm';
import type { Slide } from '@/components/Slides';
import { work } from '@/lib/commercial';
import { galleries, photosOf } from '@/lib/content';
import { story } from '@/lib/places';
import { crumbs } from '@/lib/schema';
import { shareCrop } from '@/lib/share';
import { photoUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Book a Los Angeles Photographer',
  description: 'Ask about dates and prices for weddings, families, portraits, headshots, fashion or events in Los Angeles and the South Bay. Now booking 2027.',
  alternates: { canonical: '/contact/' },
  openGraph: shareCrop('book-los-angeles-wedding-photographer-bride-veil', 'A bride in a veil, in profile against a bright window, in black and white'),
};

/** A photo from the galleries. `at` is the part to keep in view when it is cropped. */
const from = (set: keyof typeof galleries, id: string, n: number, at?: string): Slide => {
  const { src, w, h, alt = '' } = galleries[set].find((s) => s.id === id)!.photos[n];
  return { url: photoUrl({ src }), w, h, alt, at };
};
const wedding = (n: number, i = 0, at?: string) => from('weddings', `set-${n}`, i, at);
const family = (n: number, i = 0, at?: string) => from('families', `set-${n}`, i, at);
const portrait = (n: number, i = 0, at?: string) => from('portraits', `shoot-${n}`, i, at);
const job = ({ src, w, h, alt }: (typeof work)[keyof typeof work], at?: string): Slide => ({ url: src, w, h, alt, at });
/** For a photo that is dark where the heading crosses it, so the letters there turn white. */
const dark = (slide: Slide): Slide => ({ ...slide, dark: true });

const bed = photosOf(story('what-is-boudoir-photography'))[3];

/** The page opens on this one, so it carries a tiny soft copy of itself to show until the photo arrives. */
const velvet = {
  ...portrait(69, 1),
  soft: 'data:image/jpeg;base64,/9j/2wBDAAoKCgoKCgsMDAsPEA4QDxYUExMUFiIYGhgaGCIzICUgICUgMy03LCksNy1RQDg4QFFeT0pPXnFlZXGPiI+7u/v/2wBDAQoKCgoKCgsMDAsPEA4QDxYUExMUFiIYGhgaGCIzICUgICUgMy03LCksNy1RQDg4QFFeT0pPXnFlZXGPiI+7u/v/wgARCAAZABQDAREAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAABQYHAgT/xAAYAQADAQEAAAAAAAAAAAAAAAADBAUGAf/aAAwDAQACEAMQAAAAccbYykVo3kVazT83tTbo71DzlRMoI0uiIbMe6TjItA//xAAmEAACAQIFAgcAAAAAAAAAAAABAgMABAUREiExBiIUIzIzQVGC/9oACAEBAAE/AL5o7dHnkOSIhZjzkBVk8N1oeJs115cEb0kSheKxKaOGxupZACiRMWB+q6c6lXDzbpdMnh+xNKLuN/XS8bVHdTFCkp1KdjqUGuqsOjULfWir3+VOiAbhuGrCpobywtpI53lyjVGY7NqQZEMPg0tCrH2P21f/xAAiEQACAgIBAwUAAAAAAAAAAAABAgMRAAQxBSFhEBMyQXH/2gAIAQIBAT8A61FJJvwogsuiqP2819SWHc1fcrvIpFEH7wDOooZd+FByQteDebOkss0UgFMjhy3gHg+m3GZZg/e6HfOmsUQQyMTRtbPHjCcf54mLxn//xAAiEQACAgICAAcAAAAAAAAAAAABAgADETEEEiEiIzJBccH/2gAIAQMBAT8A41ipQ7NoEmPaHqcrn2nYxCZWwShydDMp5JUdM+HXp1/RDKwoTE5tQPqIMfBijyj6g1Gjbn//2Q==',
};
const redSuit = { ...portrait(31, 1), alt: 'A woman in a red suit smiling on a red velvet sofa' };
const painter = portrait(5, 2);
const veil = wedding(27);
const lift = wedding(3, 2);
const purple = dark(wedding(30));
const laughing = dark(family(1));
const gold = from('maternity', 'yellow', 0);
const court = dark(portrait(21, 2));
const leap = portrait(27);
const woods = from('families', 'woods-1', 2);

/** What the page opens with, before anyone picks a kind of shoot. */
const opening = [velvet, lift, redSuit, woods, veil, painter, laughing, court, leap, purple];

// The photos for each kind of shoot in lib/shoots.ts.
const photos: Record<string, Slide[]> = {
  Wedding: [veil, lift, dark(wedding(32, 1)), purple, wedding(28)],
  Engagement: [wedding(13), wedding(2), wedding(14), wedding(10)],
  'Family or maternity': [laughing, woods, gold, dark(family(6)), family(2, 2)],
  Boudoir: [{ url: photoUrl(bed), w: bed.w, h: bed.h, alt: 'A white bed beside a brick wall and a tall window' }],
  'Portrait or branding': [portrait(2, 2), redSuit, painter, portrait(16, 1), portrait(17, 1)],
  'Corporate headshots': [portrait(36), portrait(12), portrait(49), portrait(16)],
  'Fashion or editorial': [velvet, dark(portrait(9)), dark(portrait(8)), dark(portrait(64)), portrait(1, 1)],
  Aerial: [dark(from('aerials', 'view-4', 2)), dark(from('aerials', 'view-4', 0)), dark(from('aerials', 'view-4', 1))],
  'Event or party': [job(work.tasting), job(work.booth)],
  Product: [dark(job(work.wheel)), job(work.bottles), job(work.headlight, '100% 50%'), job(work.cups)],
  'Real estate': [job(work.courtyard), job(work.kitchen), job(work.fromAbove)],
  School: [job(work.library), job(work.graduation)],
  Video: [from('aerials', 'view-3', 0), dark(from('aerials', 'view-2', 0)), from('aerials', 'view-1', 0)],
  'Something else': [portrait(26), portrait(7, 2), court, leap],
};

export default function Contact() {
  return (
    <>
    <ContactForm opening={opening} photos={photos}>
      <h1>
        <span>Bookings</span>
      </h1>
      <p className="big">Tell me what you have in mind. I’ll reply with questions, ideas and a custom quote.</p>
    </ContactForm>
      <Data of={crumbs(['Bookings', '/contact/'])} />
    </>
  );
}
