import Kern from '@/components/Kern';
import { press, quotes } from '@/lib/site';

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
        {press.map((p, i) => (
          <span key={p.name}>
            {p.href ? <a href={p.href}>{p.name}</a> : <Kern>{p.name}</Kern>}
            {i < press.length - 2 ? ', ' : i === press.length - 2 ? ' and ' : '.'}
          </span>
        ))}
      </p>
    </section>
  );
}
