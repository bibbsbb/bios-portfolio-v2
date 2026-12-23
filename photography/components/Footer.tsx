import Link from 'next/link';
import { Letters } from '@/components/Mark';
import Year from '@/components/Year';
import { places } from '@/lib/places';
import { social } from '@/lib/site';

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
          <nav aria-label="More pages and social">
            <Link href="/maternity/">Maternity</Link>
            <Link href="/boudoir/">Boudoir</Link>
            <Link href="/commercial-events/">Commercial, events</Link>
            <Link href="/press/">Press</Link>
            <Link href="/clients/">Client galleries</Link>
            <Link href="/guides/">Guides</Link>
            <Link href="/wedding-venues/">Wedding venues</Link>
            <Link href="/photoshoot-locations/">Photoshoot locations</Link>
            {social.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
          </nav>
          <p>© <Year built={new Date().getFullYear()} /> Brandon Bibbins Photography</p>
        </div>
      </div>
    </footer>
  );
}
