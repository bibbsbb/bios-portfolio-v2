import type { Metadata } from 'next';
import ContactForm, { type BookingPhoto } from '@/components/ContactForm';
import { galleries, photosOf } from '@/lib/content';
import { story } from '@/lib/places';
import { EMAIL, photoUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Book a Los Angeles Photographer',
  description: 'Ask about dates and prices for weddings, families, maternity, portraits, fashion or aerial work in Los Angeles and the South Bay. Now booking 2027.',
  alternates: { canonical: '/contact/' },
};

const from = (set: keyof typeof galleries, id: string, n: number, alt: string): BookingPhoto => {
  const { src, w, h } = galleries[set].find((s) => s.id === id)!.photos[n];
  return { url: photoUrl({ src }), w, h, alt };
};

const bed = photosOf(story('what-is-boudoir-photography'))[3];

// One photo for each kind of shoot in lib/shoots.ts. The first is the one the page opens with.
const photos: Record<string, BookingPhoto> = {
  Wedding: from('weddings', 'set-27', 0, 'A bride in a lace gown and veil, in profile against a bright window, in black and white'),
  Engagement: from('weddings', 'set-13', 0, 'A man carrying his partner on his back on a sunlit canyon trail'),
  'Family or maternity': from('families', 'set-6', 0, 'A mother walking through a garden with a toddler on her arm and her son by the hand'),
  Boudoir: { url: photoUrl(bed), w: bed.w, h: bed.h, alt: 'A white bed beside a brick wall and a tall window' },
  'Portrait or branding': from('portraits', 'shoot-2', 2, 'A woman with short silver hair in a black blazer, one hand on her hip'),
  'Fashion or editorial': from('portraits', 'shoot-9', 0, 'A model in an oversized blazer, seated against a black backdrop, in black and white'),
  'Aerial or commercial': from('aerials', 'view-4', 2, 'The white wake of a boat on black water, from the air'),
  'Something else': from('portraits', 'shoot-26', 0, 'A dancer seen from behind with both arms raised, in black and white'),
};

export default function Contact() {
  return (
    <ContactForm photos={photos}>
      <h1>
        <span>Bookings</span>
      </h1>
      <p className="big">Tell me what you have in mind. I’ll reply with questions, ideas and a custom quote.</p>
      <p>
        Or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </ContactForm>
  );
}
