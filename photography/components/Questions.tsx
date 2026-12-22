import Data from '@/components/Data';
import Linked from '@/components/Linked';
import type { Question } from '@/lib/places';

/** Plain questions and answers, readable on the page and as data. */
export default function Questions({ of }: { of: Question[] }) {
  return (
    <div className="questions">
      {of.map(({ q, a }) => (
        <div key={q}>
          <h3>{q}</h3>
          <Linked>{a}</Linked>
        </div>
      ))}
      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: of.map(({ q, a }) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: typeof a === 'string' ? a : a[0] },
          })),
        }}
      />
    </div>
  );
}
