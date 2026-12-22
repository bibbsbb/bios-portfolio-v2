import Link from 'next/link';
import type { Para } from '@/lib/places';

/** Text with links on some of its words, in the order they appear. */
export default function Linked({ children }: { children: Para }) {
  const [text, links] = typeof children === 'string' ? [children, []] : children;
  let rest = text;
  const out: React.ReactNode[] = [];
  for (const [label, href] of links) {
    const at = rest.indexOf(label);
    if (at < 0) continue;
    const Tag = href.startsWith('/') ? Link : 'a';
    out.push(rest.slice(0, at), <Tag key={href + at} href={href}>{label}</Tag>);
    rest = rest.slice(at + label.length);
  }
  return (
    <p>
      {out}
      {rest}
    </p>
  );
}
