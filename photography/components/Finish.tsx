import Link from 'next/link';
import { Light } from '@/components/Light';
import { firstName } from '@/lib/names';
import { AFTER } from '@/lib/shoots';

export type Sent = { type: string; date: string; name: string };

/** Long names get smaller type, so they stay on one line. */
const Thanks = ({ name }: { name: string }) => {
  const first = firstName(name);
  return (
    <>
      <span className="finish-line">
        <span>Thank you</span>
      </span>
      {first && (
        <span className="finish-line" style={{ '--fit': Math.min(1, 9 / first.length) } as React.CSSProperties}>
          <span>{first}</span>
        </span>
      )}
    </>
  );
};

/** What you see once a booking is sent. The kind of shoot decides the light, the list and the guide. */
export default function Finish({ sent, small }: { sent: Sent; small?: boolean }) {
  const { light, todo, guide, also } = AFTER[sent.type] ?? AFTER['Something else'];
  const Title = small ? 'h2' : 'h1';
  return (
    <>
      <Title className="finish-title">
        <Thanks name={sent.name} />
      </Title>
      <p className={small ? undefined : 'big'}>I have your message and I’ll write back to you by email.</p>
      {light && sent.date && <Light date={sent.date} note={light} />}
      {!small && (
        <div className="finish-next">
          <h2>While you wait</h2>
          <ul>
            {todo.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="finish-go">
        {[guide, also].map(
          (g) =>
            g && (
              <Link className="button" key={g.href} href={g.href}>
                {g.label}
              </Link>
            ),
        )}
      </div>
    </>
  );
}
