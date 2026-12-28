import Link from 'next/link';
import Kern from '@/components/Kern';
import { featured, logos } from '@/lib/press';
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

/** The logos drift past in a loop. The second set only fills the loop, so it is hidden from screen readers and the keyboard. */
export function SeenIn({ title = 'As seen in' }: { title?: string }) {
  return (
    <section className="seen" aria-labelledby="seen">
      <h2 id="seen">{title}</h2>
      <div className="seen-window">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined} inert={copy}>
            {logos.map(({ id, name, w, h, print }) => (
              <li key={id}>
                <Link href={`/press/#${print ? 'also' : id}`} tabIndex={copy ? -1 : undefined}>
                  {/* Small, all one color and already compressed. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/press/${id}.webp`} alt={name} width={w} height={h} loading="lazy" style={{ '--r': w / h } as React.CSSProperties} />
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
