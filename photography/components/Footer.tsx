import Link from 'next/link';
import { Letters } from '@/components/Mark';
import { EMAIL, nav, social } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="foot">
      <Letters />
      <div className="foot-in">
      <div className="foot-ask">
        <Link href="/contact/">Bookings</Link>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
      <div className="foot-links">
        <nav aria-label="Footer">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href="/clients/">Client galleries</Link>
          <Link href="/los-angeles-photographer/">Los Angeles</Link>
        </nav>
        <nav aria-label="South Bay">
          <Link href="/manhattan-beach-photographer/">Manhattan Beach</Link>
          <Link href="/redondo-beach-photographer/">Redondo Beach</Link>
          <Link href="/torrance-photographer/">Torrance</Link>
          <Link href="/palos-verdes-photographer/">Palos Verdes</Link>
        </nav>
        <nav aria-label="Social">
          {social.map((s) => (
            <a key={s.href} href={s.href}>
              {s.label}
            </a>
          ))}
        </nav>
        <p>© {new Date().getFullYear()} Brandon Bibbins Photography</p>
      </div>
      </div>
    </footer>
  );
}
