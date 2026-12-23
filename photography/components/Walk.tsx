import Link from 'next/link';
import Studio, { type Print } from '@/components/Studio';
import { photoUrl } from '@/lib/site';
import { at } from '@/lib/studio';

/** The home page opening: the name is woven around the cover model. */

/** Weddings and editorial take turns. */
const prints: Print[] = [
  { href: '/weddings/photos/#set-27', src: 'elementfield/111157622/los-angeles-wedding-photographer-82-ff54fce9.jpg', w: 1200, h: 1679, alt: 'A bride in a lace dress and veil, head bowed, against a bright window, in black and white' },
  { href: '/portrait-branding/#shoot-8', src: 'elementfield/90671422/los-angeles-portrait-photographer023-f9533d0f.jpg', w: 1200, h: 1600, alt: 'A woman striding across a rooftop in a striped silk two-piece under a deep blue sky' },
  { href: '/portrait-branding/#shoot-19', src: 'elementfield/90671422/los-angeles-portrait-photographer058-40a5f689.jpg', w: 1200, h: 1500, alt: 'A woman with a shaved head and hoop earrings, chin on her hand, in black and white' },
  { href: '/weddings/photos/#set-1', src: 'elementfield/111157622/los-angeles-wedding-photographer-03-5fc5d749.jpg', w: 1200, h: 1800, alt: 'A bride and groom holding hands in front of a wall of pink bougainvillea' },
  { href: '/portrait-branding/#shoot-9', src: 'elementfield/90671422/los-angeles-portrait-photographer028-20daf4f0.jpg', w: 1200, h: 1500, alt: 'A woman in an oversized grey blazer, her hair falling over her face, in black and white' },
  { href: '/weddings/photos/#set-3', src: 'elementfield/111157622/los-angeles-wedding-photographer-13-3251d477.jpg', w: 1200, h: 1500, alt: 'A groom lifting his bride for a kiss in a garden above the hills at sunset' },
].map((p) => ({ ...p, src: photoUrl(p) }));

/** The camera steps right to let the cover model pass, then settles back between the prints. */
const between: [number, number][] = [
  [0, 0],
  [0.62, 0.46],
  [1.5, 0.02],
  [6.2, 0],
];

export default function Walk() {
  return (
    <Studio label="Selected work" prints={prints} path={between} line="Weddings, fashion and portraits, photographed in Los Angeles." named>
      <h1 className="hush">Brandon Bibbins, wedding, fashion and portrait photographer in Los Angeles</h1>
      <Link className="thing model" href="/portrait-branding/#shoot-18" style={at(0, 0, 1)}>
        <span className="name name-front" aria-hidden="true">
          BIBBINS
        </span>
        {/* Cut out, sized and compressed when the site is built, see lib/cutouts.ts. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/cutouts/cover.webp"
          srcSet="/cutouts/cover-small.webp 800w, /cutouts/cover.webp 1200w"
          sizes="(max-aspect-ratio: 4 / 5) 145vw, 75svh"
          width={1200}
          height={1600}
          alt="A model in a black top with a feather trim and gold hoops, looking straight into the camera"
          fetchPriority="high"
        />
        {/* The same letters again in white, showing only where they cross the model. */}
        <span className="over" aria-hidden="true">
          <span className="name name-front">BIBBINS</span>
        </span>
      </Link>
      <p className="thing role" style={at(0, 0, 1)} aria-hidden="true">
        <span>
          Weddings and fashion, <span>Los Angeles</span>
        </span>
      </p>
      <p className="thing name name-back" style={at(0, 0, 1.2)} aria-hidden="true">
        <span>
          BRAN<span className="gap" />
          DON
        </span>
      </p>
    </Studio>
  );
}
