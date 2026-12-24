import type { Metadata } from 'next';
import Data from '@/components/Data';
import ContactForm, { type BookingPhoto } from '@/components/ContactForm';
import { work } from '@/lib/commercial';
import { galleries, photosOf } from '@/lib/content';
import { story } from '@/lib/places';
import { crumbs } from '@/lib/schema';
import { shareCrop } from '@/lib/share';
import { photoUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Book a Los Angeles Photographer',
  description: 'Ask about dates and prices for weddings, families, portraits, headshots, fashion, events, products or aerial work in Los Angeles and the South Bay. Now booking 2027.',
  alternates: { canonical: '/contact/' },
  openGraph: shareCrop('book-los-angeles-wedding-photographer-bride-veil', 'A bride in a veil, in profile against a bright window, in black and white'),
};

const from = (set: keyof typeof galleries, id: string, n: number, alt: string): BookingPhoto => {
  const { src, w, h } = galleries[set].find((s) => s.id === id)!.photos[n];
  return { url: photoUrl({ src }), w, h, alt };
};

const at = ({ src, w, h, alt }: (typeof work)[keyof typeof work]): BookingPhoto => ({ url: src, w, h, alt });

const bed = photosOf(story('what-is-boudoir-photography'))[3];

// One photo for each kind of shoot in lib/shoots.ts. The first is the one the page opens with.
const photos: Record<string, BookingPhoto> = {
  Wedding: from('weddings', 'set-27', 0, 'A bride in a lace gown and veil, in profile against a bright window, in black and white'),
  Engagement: from('weddings', 'set-13', 0, 'A man carrying his partner on his back on a sunlit canyon trail'),
  'Family or maternity': from('families', 'set-6', 0, 'A mother walking through a garden with a toddler on her arm and her son by the hand'),
  Boudoir: { url: photoUrl(bed), w: bed.w, h: bed.h, alt: 'A white bed beside a brick wall and a tall window' },
  'Portrait or branding': from('portraits', 'shoot-2', 2, 'A woman with short silver hair in a black blazer, one hand on her hip'),
  'Corporate headshots': from('portraits', 'shoot-36', 0, 'A woman in a blue silk shirt with her arms crossed, smiling'),
  'Fashion or editorial': from('portraits', 'shoot-9', 0, 'A model in an oversized blazer, seated against a black backdrop, in black and white'),
  Aerial: from('aerials', 'view-4', 2, 'The white wake of a boat on black water, from the air'),
  'Event or party': at(work.tasting),
  Product: at(work.wheel),
  'Real estate': at(work.courtyard),
  School: at(work.library),
  Video: from('aerials', 'view-3', 0, 'Surfers waiting for a wave in gold and pink evening light, from the air'),
  'Something else': from('portraits', 'shoot-26', 0, 'A dancer seen from behind with both arms raised, in black and white'),
};

export default function Contact() {
  return (
    <>
    <ContactForm photos={photos}>
      <h1>
        <span>Bookings</span>
      </h1>
      <p className="big">Tell me what you have in mind. I’ll reply with questions, ideas and a custom quote.</p>
    </ContactForm>
      <Data of={crumbs(['Bookings', '/contact/'])} />
    </>
  );
}
