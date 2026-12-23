import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Intro from '@/components/Intro';
import Kern from '@/components/Kern';
import Venues from '@/components/Venues';
import Walk from '@/components/Walk';
import { Press } from '@/components/Words';
import { coverOf, galleries, photosOf, stories, venueStories } from '@/lib/content';
import { photoUrl } from '@/lib/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const shoot = (id: string) => galleries.portraits.find((s) => s.id === id)!.photos;

function Plate({ id, n, alt, sizes }: { id: string; n: number; alt: string; sizes: string }) {
  const p = shoot(id)[n];
  return (
    <Link href={`/portrait-branding/#${id}`}>
      <Image src={photoUrl(p)} alt={alt} width={p.w} height={p.h} sizes={`(max-width: 800px) 100vw, ${sizes}`} quality={82} />
    </Link>
  );
}

export default function Home() {
  const venues = venueStories.flatMap((s) => {
    const cover = coverOf(s);
    return cover && s.name && s.place ? [{ slug: s.slug, name: s.name, place: s.place, cover }] : [];
  });
  const veil = photosOf(stories.find((s) => s.slug === 'the-adamson-house-wedding')!)[29];

  const others = [
    { href: '/maternity-family/', name: 'Families', photo: galleries.families[0].photos[0], alt: 'An expecting couple sitting close in warm window light, both laughing' },
    { href: '/aerials/', name: 'Aerials', photo: galleries.aerials[0].photos[0], alt: 'The Manhattan Beach Pier and coastline from the air at sunset' },
  ];

  return (
    <>
      <Intro />
      <Walk />

      <section className="veil">
        <Image src={photoUrl(veil)} alt="A bride under a veil lifted wide by the wind, in black and white" width={veil.w} height={veil.h} sizes="(max-aspect-ratio: 4 / 5) 170vw, 100vw" quality={82} />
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
        <div className="spread spread-a">
          <Plate id="shoot-24" n={1} alt="A woman on tiptoe in white jeans against a studio backdrop, in black and white" sizes="58vw" />
          <Plate id="shoot-50" n={0} alt="A man in a purple tunic and green cap, sunlight falling through the trees behind him" sizes="30vw" />
        </div>
        <div className="spread spread-b">
          <Plate id="shoot-7" n={0} alt="A man in an open patchwork vest, seated against a yellow backdrop" sizes="50vw" />
          <Plate id="shoot-38" n={0} alt="A woman in a black turtleneck, chin on her hand, against a yellow backdrop" sizes="50vw" />
        </div>
        <div className="spread spread-c">
          <Plate id="shoot-2" n={0} alt="A white-haired woman in profile in a leopard jacquard blazer, on white" sizes="33vw" />
          <Plate id="shoot-2" n={2} alt="The same woman facing the camera, one hand on her hip" sizes="33vw" />
          <Plate id="shoot-26" n={1} alt="A dancer balancing on her hands on a stack of black boxes, on white" sizes="33vw" />
        </div>
        <Link className="on" href="/portrait-branding/">
          All the editorial work
        </Link>
      </section>

      <section className="sitters">
        <h2>I’ve photographed</h2>
        <p>
          Martha Stewart, Steve Nash, Boris Kodjoe, Amber Borzotra, Harrison Barnes, Lindsey Pelas and Nikki Howard.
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

      <Press />
    </>
  );
}
