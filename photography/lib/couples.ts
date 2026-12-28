import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// The private guide each couple gets at /for/<key>/. Names, addresses and prices are never in this repository, which
// is public: they come from COUPLES in the Vercel project, or from private/couples.json on Brandon's own computer.
// Import this from server code only.

export type Pack = { hours: number; price: number; from: number; to: number; words: string; holds: string[] };
export type Extra = { id: string; name: string; price: number; atLeast?: boolean };
export type Couple = {
  first: string;
  name: string;
  email: string;
  date: string;
  venue: string;
  /** True once Brandon has checked that the day is open. The letter then says so. */
  free?: boolean;
  /** The hours suggested to them, and the reason. */
  pick: number;
  why: string;
  letter: string[];
  /** The stories shown to them in full. */
  albums: string[];
  /** Set for a birthday or another party. It gets its own page, with its own price in place of the wedding packages. */
  party?: { line: string; plan: [string, string][]; includes: string[]; pack: Pack; extras: Extra[] };
};
type Book = {
  packs: Pack[];
  extras: Extra[];
  talk: { weekdays: number[]; times: string[]; skip: string[] };
  couples: Record<string, Couple>;
};

export function readBook(): Book | null {
  try {
    return JSON.parse(process.env.COUPLES || readFileSync(join(process.cwd(), 'private', 'couples.json'), 'utf8'));
  } catch {
    return null;
  }
}

export function coupleOf(key: unknown) {
  const book = readBook();
  return book && typeof key === 'string' && Object.hasOwn(book.couples, key) ? { book, couple: book.couples[key] } : null;
}

/** What this client can choose from. */
export const choices = (book: Book, { party }: Couple) => (party ? { packs: [party.pack], extras: party.extras } : { packs: book.packs, extras: book.extras });

/** The next days Brandon can talk, from the day after tomorrow in Los Angeles. */
export function talkDays({ talk }: Book, now = Date.now(), count = 8) {
  const today = new Date(now).toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  const start = Date.parse(`${today}T00:00:00Z`);
  const days: string[] = [];
  for (let i = 2; days.length < count && i < 40; i++) {
    const day = new Date(start + i * 86400000);
    const iso = day.toISOString().slice(0, 10);
    if (talk.weekdays.includes(day.getUTCDay()) && !talk.skip.includes(iso)) days.push(iso);
  }
  return days;
}
