import Link from 'next/link';

/** A few words about one kind of work, between two spreads. `book` picks the kind of shoot on the booking page. */
export default function Kind({ id, title, book, children }: { id: string; title: string; book: string; children: React.ReactNode }) {
  return (
    <div className="facts kind">
      <section id={id}>
        <h2>{title}</h2>
        <div>
          <p>{children}</p>
          <p className="facts-go">
            <Link href={`/contact/#${book}`}>Ask for a quote</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
