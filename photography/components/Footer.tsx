import Link from 'next/link';
import { Letters } from '@/components/Mark';
import Year from '@/components/Year';
import { places } from '@/lib/places';

export default function Footer() {
  return (
    <footer className="foot">
      <Letters />
      <div className="foot-in">
        <Link className="foot-name" href="/" aria-label="Brandon Bibbins, home">
          <span>BRANDON</span> <span>BIBBINS</span>
        </Link>
        <div className="foot-links">
          <nav aria-label="Places">
            {places.map((p) => (
              <Link key={p.slug} href={`/${p.slug}/`}>
                {p.name}
              </Link>
            ))}
          </nav>
          <nav aria-label="More pages">
            <Link href="/maternity/">Maternity</Link>
            <Link href="/boudoir/">Boudoir</Link>
            <Link href="/corporate-headshots/">Corporate headshots</Link>
            <Link href="/commercial-events/">Commercial, events</Link>
            <Link href="/press/">Press</Link>
            <Link href="/clients/">Client galleries</Link>
            <Link href="/guides/">Guides</Link>
            <Link href="/wedding-venues/">Wedding venues</Link>
            <Link href="/photoshoot-locations/">Photoshoot locations</Link>
          </nav>
          <p>© <Year built={new Date().getFullYear()} /> Brandon Bibbins Photography</p>
        </div>
      </div>
    </footer>
  );
}
