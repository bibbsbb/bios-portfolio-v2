import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Book a Los Angeles Photographer',
  description: 'Ask about dates and prices for weddings, families, maternity, portraits, fashion or aerial work in Los Angeles and the South Bay. Now booking 2027.',
  alternates: { canonical: '/contact/' },
};

export default function Contact() {
  return (
    <div className="contact">
      <div>
        <h1>Bookings</h1>
        <p className="big">Tell me what you have in mind. I’ll reply with questions, ideas and a custom quote.</p>
        <p>
          Or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
