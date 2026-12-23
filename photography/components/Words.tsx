import Link from 'next/link';
import Kern from '@/components/Kern';
import { featured } from '@/lib/press';
import { quotes } from '@/lib/site';

export function Quotes({ show = quotes.length }: { show?: number }) {
  return (
    <section className="quotes" aria-label="What clients say">
      {quotes.slice(0, show).map((q) => (
        <figure key={q.who}>
          <blockquote>
            <p>“{q.text}”</p>
          </blockquote>
          <figcaption>{q.who}</figcaption>
        </figure>
      ))}
    </section>
  );
}

export function Press() {
  return (
    <section className="press">
      <h2>Featured by</h2>
      <p>
        {featured.map((p, i) => (
          <span key={p.name}>
            {p.id ? <Link href={`/press/#${p.id}`}>{p.name}</Link> : <Kern>{p.name}</Kern>}
            {i < featured.length - 2 ? ', ' : i === featured.length - 2 ? ' and ' : '.'}
          </span>
        ))}
      </p>
    </section>
  );
}
