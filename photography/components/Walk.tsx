import Link from 'next/link';
import Studio, { type Print } from '@/components/Studio';
import { photoUrl } from '@/lib/site';
import { at } from '@/lib/studio';

/** The home page opening: the name is woven around the cover model. */

/** Editorial and weddings take turns, and a maternity portrait closes it. */
const prints: Print[] = [
  { href: '/portrait-branding/#shoot-69', src: 'places/shoots/editorial-fashion-los-angeles-5c30136e4d.jpg', w: 1500, h: 1875, alt: 'A woman laughing over the collar of a green velvet suit as the jacket flies around her, on white' },
  { href: '/blog/the-odonnell-house-wedding-palm-springs/', src: 'elementfield/977842622/the-odonnell-house-wedding-palm-springs-52-6ce1e570.jpg', w: 2000, h: 1332, tall: 0.6, alt: 'A bride and groom kissing at the end of the aisle in front of pink bougainvillea while their guests clap' },
  { href: '/portrait-branding/#shoot-8', src: 'elementfield/90671422/los-angeles-portrait-photographer023-f9533d0f.jpg', w: 1200, h: 1600, alt: 'A woman striding across a rooftop in a striped silk two-piece under a deep blue sky' },
  { href: '/film/#hacienda', src: 'film/medium-format-film-wedding-los-angeles-f5c17bca45.jpg', w: 1500, h: 1955, alt: 'A bride in a tulle gown standing in a dark hotel room, her train across the floor, a wide window behind her' },
  { href: '/portrait-branding/#shoot-5', src: 'elementfield/90671422/los-angeles-portrait-photographer015-df98fca8.jpg', w: 1200, h: 1800, alt: 'A painter on a stool in his studio, one hand in his pocket, bright paint splashed across the floor' },
  { href: '/maternity/', src: '/images/maternity/maternity-photographer-los-angeles-orange-dress-mountains.jpg', w: 1500, h: 2000, alt: 'An expecting mother in a long burnt orange dress, both hands on her belly, with mountains behind her' },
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
