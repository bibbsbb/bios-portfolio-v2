import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Guide from '@/components/couple/Guide';
import Party from '@/components/couple/Party';
import type { Album } from '@/components/couple/Albums';
import type { Moment } from '@/components/couple/Day';
import { SeenIn } from '@/components/Words';
import parties from '@/content/guide-parties.json';
import vinexpo from '@/content/vinexpo.json';
import weddings from '@/content/guide-weddings.json';
import { photosOf, stories } from '@/lib/content';
import { coupleOf, talkDays } from '@/lib/couples';
import { longDate } from '@/lib/dates';
import { quotes } from '@/lib/site';
import { lightOn } from '@/lib/sun';
import './guide.css';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: PageProps<'/for/[key]'>): Promise<Metadata> {
  const party = coupleOf((await params).key)?.couple.party;
  return {
    title: { absolute: `Your ${party ? 'party' : 'wedding'}, by Brandon Bibbins` },
    description: 'A private guide.',
    robots: { index: false, follow: false, nocache: true },
    referrer: 'no-referrer',
  };
}

const story = (slug: string) => stories.find((s) => s.slug === slug)!;
const MILLWICK = 'millwick-wedding-venue';
const { hours } = weddings;

/** A wedding day hour by hour. `at` is the hour on a 24-hour clock. */
const moments = (sunset?: string): Moment[] => [
  { at: 12, what: 'Hair and makeup', photo: hours.makeup, alt: 'A bride having her eyes made up by an open window', keep: '76% 50%' },
  { at: 13, what: 'Getting dressed', photo: hours.dressing, alt: 'A laughing bride with two bridesmaids in black fastening her gown', keep: '45% 30%' },
  { at: 14, what: 'Portraits of the two of you', photo: hours.portrait, alt: 'A bride in a long lace gown laughing with her groom on a garden path, a wall of yellow flowers behind them', keep: '50% 50%' },
  { at: 15, what: 'The ceremony', photo: hours.ceremony, alt: 'A first kiss beneath palms and pink bougainvillea, guests in rows on both sides', keep: '47% 50%' },
  { at: 16, what: 'Family photos and cocktails', photo: hours.family, alt: 'A smiling couple with their parents in a sunny garden', keep: '27% 30%' },
  { at: 17, what: 'Dinner', photo: hours.dinner, alt: 'A round dinner table outdoors with white roses, black glasses, black napkins and black chairs', keep: '48% 55%' },
  { at: 18, what: 'Toasts', photo: hours.toast, alt: 'A long candlelit table outdoors, everyone raising a glass', keep: '88% 50%' },
  { at: 19, what: 'First dances', photo: hours['first-dance'], alt: 'A couple dancing in a garden under string lights, their guests watching from the tables', keep: '50% 40%' },
  { at: 19.5, clock: '7:30', what: 'Golden hour, just the two of you', photo: hours.golden, alt: 'A couple kissing on the rocks by the ocean, everything lit gold by a low sun', keep: '56% 40%' },
  { at: 19.75, clock: 'Sunset', what: sunset ? `The sun sets at ${sunset} that evening. Just before, ten quiet minutes outside.` : 'Ten quiet minutes outside.', photo: hours.sunset, alt: 'A couple running hand in hand across an empty road, the sun going down behind them', keep: '45% 60%' },
  { at: 20, what: 'The party', photo: hours.party, alt: 'A bride laughing as she dances, friends in black all around her under chandeliers', keep: '56% 30%' },
  { at: 21, what: 'Last song and send-off', photo: hours.exit, alt: 'A couple walking hand in hand and laughing down a long line of guests holding sparklers', keep: '56% 60%' },
];

/** What each sample wedding is called here, and the photo on its cover. */
const COVERS: Record<string, { name: string; place: string; cover: number | string; keep: string }> = {
  'the-odonnell-house-wedding-palm-springs': { name: 'Kia and Sean', place: 'The O’Donnell House, Palm Springs', cover: '-58-', keep: '50% 60%' },
  'black-tie': { name: 'Black tie', place: 'A garden estate, black gowns and tuxedos', cover: '-47-', keep: '50% 45%' },
  'golden-hour': { name: 'Golden hour', place: 'A garden ceremony and a night of dancing', cover: '-44-', keep: '50% 50%' },
  'among-the-trees': { name: 'Among the trees', place: 'A forest ceremony and dinner outside', cover: '-35-', keep: '50% 40%' },
  [MILLWICK]: { name: 'Millwick', place: 'Los Angeles', cover: 49, keep: '50% 50%' },
};

export default async function CoupleGuide({ params }: PageProps<'/for/[key]'>) {
  const { key } = await params;
  const found = coupleOf(key);
  if (!found) notFound();
  const { book, couple } = found;
  const [, month, day] = longDate(couple.date).match(/, (\w+) (\d+),/)!;
  const shared = {
    id: key,
    preview: process.env.GUIDE_PREVIEW === '1',
    month,
    day,
    date: longDate(couple.date),
    first: couple.first,
    letter: couple.free ? [`I’m free on ${longDate(couple.date)}.`, ...couple.letter] : couple.letter,
    days: talkDays(book),
    times: book.talk.times,
  };
  if (couple.party) {
    const praise = quotes[2];
    return <Party {...shared} {...couple.party} galleries={parties} star={vinexpo.bottle} seen={<SeenIn title="Seen in" />} praise={{ who: praise.who, text: praise.text.split(/(?<=\.) /).slice(0, 2).join(' ') }} />;
  }
  const albums: Album[] = couple.albums.map((slug) => {
    const { name, place, cover, keep } = COVERS[slug];
    const own = slug in weddings ? weddings[slug as Exclude<keyof typeof weddings, 'hours'>] : photosOf(story(slug));
    const photos = own.map((p) => ({ ...p, alt: p.alt ?? '' }));
    return { name, place, keep, cover: typeof cover === 'number' ? photos[cover] : photos.find((p) => p.src.includes(cover))!, photos };
  });
  const praise = quotes[0];

  return (
    <Guide
      {...shared}
      venue={couple.venue}
      pick={couple.pick}
      why={couple.why}
      packs={book.packs}
      extras={book.extras}
      moments={moments(lightOn(couple.date)?.sunset)}
      albums={albums}
      seen={<SeenIn title="Seen in" />}
      praise={{ who: praise.who, text: praise.text.split(/(?<=\.) /)[0] }}
    />
  );
}
