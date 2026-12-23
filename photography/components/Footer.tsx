import Link from 'next/link';
import { Letters } from '@/components/Mark';
import { places } from '@/lib/places';
import { EMAIL, social } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="foot">
      <Letters />
      <div className="foot-in">
        <a className="foot-mail" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <div className="foot-links">
          <nav aria-label="Places">
            {places.map((p) => (
              <Link key={p.slug} href={`/${p.slug}/`}>
                {p.name}
              </Link>
            ))}
          </nav>
          <nav aria-label="Clients and social">
            <Link href="/clients/">Client galleries</Link>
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
