import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Intro from '@/components/Intro';
import Kern from '@/components/Kern';
import Venues from '@/components/Venues';
import Walk from '@/components/Walk';
import Data from '@/components/Data';
import { SeenIn } from '@/components/Words';
import { coverOf, galleries, photosOf, stories, venueStories } from '@/lib/content';
import { pictures, webPage } from '@/lib/schema';
import { photoUrl, SITE } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

/** The painter standing. The opening has him seated, so the page never shows one photo twice. */
const painter = { src: 'places/shoots/artist-studio-portrait-los-angeles-746035ba31.jpg', w: 1500, h: 2249, alt: 'A painter in a dark scarf standing in his studio, the floor covered in splashes of color' };

const shoot = (id: string) => galleries.portraits.find((s) => s.id === id)!.photos;

type PlateProps = { id: string; alt: string; sizes: string } & ({ n: number } | { photo: { src: string; w: number; h: number } });

function Plate({ id, alt, sizes, ...from }: PlateProps) {
  const p = 'photo' in from ? from.photo : shoot(id)[from.n];
  return (
    <Link href={`/portrait-branding/#${id}`}>
      <Image src={photoUrl(p)} alt={alt} width={p.w} height={p.h} sizes={`(max-width: 800px) 100vw, ${sizes}`} quality={82} />
    </Link>
  );
}

export default function Home() {
  // Kia and Sean kissing: the wide photo, and the upright one from the same moment for phones.
  const palmSprings = photosOf(stories.find((s) => s.slug === 'the-odonnell-house-wedding-palm-springs')!);
  const [wide, tall] = [palmSprings[50], palmSprings[48]];

  const venues = venueStories.flatMap((s) => {
    // Their cover is the kiss above, so the list shows them by the palm instead.
    const cover = s.slug === 'the-odonnell-house-wedding-palm-springs' ? palmSprings[24] : coverOf(s);
    return cover && s.name && s.place ? [{ slug: s.slug, name: s.name, place: s.place, cover }] : [];
  });

  const others = [
    { href: '/maternity-family/', name: 'Families', photo: galleries.families[0].photos[0], alt: 'An expecting couple sitting close in warm window light, both laughing' },
    { href: '/aerials/', name: 'Aerials', photo: galleries.aerials.find((s) => s.id === 'view-4')!.photos[0], alt: 'Manhattan Beach Pier from straight above, waves breaking on both sides' },
  ];

  return (
    <>
      <Intro />
      <Walk />
      <SeenIn />

      <section className="veil kiss">
        <Image className="kiss-wide" src={photoUrl(wide)} alt="A bride and groom kissing in a desert garden, her long veil blowing across the grass beside bright pink bougainvillea" width={wide.w} height={wide.h} sizes="100vw" quality={82} />
        <Image className="kiss-tall" src={photoUrl(tall)} alt="A bride and groom kissing between a stone wall and bright pink bougainvillea, her veil and train spread on the grass" width={tall.w} height={tall.h} sizes="100vw" quality={82} />
        <h2>
          <Link href="/weddings/">
            <Kern>Weddings</Kern>
          </Link>
        </h2>
        <Link className="button veil-ask" href="/contact/#wedding">
          Book your wedding
        </Link>
      </section>
      <Venues venues={venues} />

      <section className="spreads" aria-label="Editorial">
        <div className="spread spread-pair">
          <Plate id="shoot-31" n={0} alt="A woman in a red suit on a red velvet sofa, chin on her hand" sizes="50vw" />
          <Plate id="shoot-31" n={1} alt="The same woman on the red sofa, smiling, hands resting on her knee" sizes="50vw" />
        </div>
        <div className="spread spread-a">
          <Plate id="shoot-22" n={0} alt="A woman with curly hair in a rust red swimsuit, sitting on rocks among palm leaves" sizes="58vw" />
          <Plate id="shoot-5" photo={painter} alt={painter.alt} sizes="30vw" />
        </div>
        <div className="spread spread-b">
          <Plate id="shoot-7" n={2} alt="A man in a patterned vest shouting at the camera against a yellow wall" sizes="50vw" />
          <Plate id="shoot-38" n={0} alt="A woman in a black turtleneck, chin on her hand, against a yellow backdrop" sizes="50vw" />
        </div>
        <div className="spread spread-c">
          <Plate id="shoot-21" n={1} alt="A basketball player in the air taking a jump shot, in black and white" sizes="33vw" />
          <Plate id="shoot-26" n={1} alt="A dancer balancing on her hands on a stack of black boxes, on white" sizes="33vw" />
          <Plate id="shoot-27" n={0} alt="An athlete leaping over beach rocks against a clear sky" sizes="33vw" />
        </div>
        <Link className="on" href="/portrait-branding/">
          All the editorial work
        </Link>
      </section>

      <section className="sitters">
        <h2>I’ve photographed</h2>
        <p>
          <Link href="/commercial-events/vinexpo-new-york/">Martha Stewart</Link>, Steve Nash, Boris Kodjoe, Amber Borzotra, Harrison Barnes, Lindsey Pelas and Nikki Howard.
        </p>
        <Link className="on" href="/portrait-branding/#portraits">
          All the portraits
        </Link>
      </section>

      <section className="pair" aria-label="Families and aerials">
        {others.map(({ href, name, photo, alt }) => (
          <Link key={href} href={href}>
            <Image src={photoUrl(photo)} alt={alt} width={photo.w} height={photo.h} sizes="(max-width: 800px) 100vw, 47vw" quality={82} />
            <h2>{name}</h2>
          </Link>
        ))}
      </section>

      <section className="sitters">
        <h2>Where I work</h2>
        <p>
          I’m a wedding, family and portrait <Link href="/manhattan-beach-photographer/">photographer in Manhattan Beach</Link>. I also work in <Link href="/el-segundo-photographer/">El Segundo</Link>,{' '}
          <Link href="/redondo-beach-photographer/">Redondo Beach</Link>, <Link href="/torrance-photographer/">Torrance</Link> and all over <Link href="/los-angeles-photographer/">Los Angeles</Link>.
        </p>
      </section>

      <Data of={pictures([{ photo: painter }])} />
      <Data of={{ '@context': 'https://schema.org', ...webPage('Brandon Bibbins Photography', '/', { about: { '@id': `${SITE}/#business` } }) }} />
    </>
  );
}
