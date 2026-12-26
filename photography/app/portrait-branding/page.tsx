import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import Edit from '@/components/Edit';
import Questions from '@/components/Questions';
import { galleries } from '@/lib/content';
import type { Question } from '@/lib/places';
import { crumbs, gallery, service } from '@/lib/schema';
import { shareCrop } from '@/lib/share';

export const metadata: Metadata = {
  title: 'Los Angeles Fashion & Portrait Photographer',
  description:
    'Fashion, editorial, portrait and branding photos in Los Angeles by Brandon Bibbins, for people, magazines, small businesses and brands.',
  alternates: { canonical: '/portrait-branding/' },
  openGraph: shareCrop('los-angeles-fashion-photographer-green-velvet', 'A woman laughing behind the collar of a green velvet jacket'),
};

const questions: Question[] = [
  {
    q: 'What do you shoot?',
    a: 'Fashion and editorial, portraits, headshots, athletes, and branding photos for people and small businesses.',
  },
  {
    q: 'Do you photograph headshots and branding?',
    a: [
      'Yes. Tell me where the photos will be used, so we shoot the right shapes. The portrait and branding guide covers what to wear and bring. For a team, see corporate headshots.',
      [
        ['Tell me where the photos will be used', '/contact/#portrait'],
        ['portrait and branding guide', '/guides/portrait-and-branding-shoot-prep/'],
        ['corporate headshots', '/corporate-headshots/'],
      ],
    ],
  },
  {
    q: 'Where do we shoot?',
    a: [
      'In a studio, at your office or home, or outside. I take portraits in Manhattan Beach and the rest of the South Bay, and these are the places I have photographed around Los Angeles.',
      [
        ['portraits in Manhattan Beach', '/manhattan-beach-photographer/'],
        ['the rest of the South Bay', '/south-bay-photographer/'],
        ['the places I have photographed', '/photoshoot-locations/'],
      ],
    ],
  },
  {
    q: 'I don’t like having my photo taken. Will this work?',
    a: 'Yes. Plenty of people feel that way. I tell you where to stand, where to look and what to do with your hands. The first few photos are only for warming up.',
  },
  {
    q: 'How many outfits should I bring?',
    a: 'Three is enough for a portrait or branding shoot. Bring one you would wear to meet your best client, one for a normal day and one you love and never get to wear.',
  },
  {
    q: 'What do you need for a quote?',
    a: [
      'What the photos are for, how many looks, where they will run and for how long, and the date you need them. My page on how to brief a fashion shoot has a list you can copy.',
      [['how to brief a fashion shoot', '/guides/how-to-brief-a-fashion-shoot/']],
    ],
  },
  {
    q: 'Do you shoot film?',
    a: ['Yes. Medium format film, 35mm film and digital. My film page has the contact sheets.', [['film page', '/film/']]],
  },
  {
    q: 'Have your portraits been published?',
    a: [
      'Yes. EDGE ran three of my photos with its interview of Nicole Ari Parker and Boris Kodjoe, and The Martha Blog ran my photos of Martha Stewart. See the press page.',
      [['the press page', '/press/']],
    ],
  },
];

export default function Portraits() {
  return (
    <>
      <Edit sets={galleries.portraits} />
      <div className="facts">
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <p className="facts-go">
            <Link className="button" href="/contact/#fashion">
              Book a shoot
            </Link>{' '}
            <Link href="/commercial-events/">Commercial and events</Link>
          </p>
        </section>
      </div>
      <Data of={service('Fashion, editorial, portrait and branding photography', '/portrait-branding/')} />
      <Data of={gallery('Editorial photos', '/portrait-branding/', galleries.portraits)} />
      <Data of={crumbs(['Editorial', '/portrait-branding/'])} />
    </>
  );
}
