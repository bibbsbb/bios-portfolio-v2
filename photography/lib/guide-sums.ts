import type { Extra, Pack } from '@/lib/couples';

/** Shared by the page and the server, so the total a couple sees is the total Brandon gets. */
export const WORDS: Record<number, string> = { 3.5: 'Three and a half', 4: 'Four', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Nine', 10: 'Ten', 11: 'Eleven' };
export const money = (n: number) => `$${n.toLocaleString('en-US')}`;
export const added = (pack: Pack, extras: Extra[], ids: string[]) => extras.filter((e) => ids.includes(e.id) && !pack.holds.includes(e.id));

/** The package with the extra time in it: an hour for a wedding, half an hour for a party that runs late. */
export const hoursOf = (pack: Pack, ids: string[]) => pack.hours + (ids.includes('hour') ? 1 : 0) + (ids.includes('late') ? 0.5 : 0);

/** What is agreed now. A book is priced by its size, so it is named beside the total and never added to it. */
export const total = (pack: Pack, extras: Extra[], ids: string[]) => money(sum(pack, added(pack, extras, ids).filter((e) => !e.atLeast)));
export function later(pack: Pack, extras: Extra[], ids: string[]) {
  const open = added(pack, extras, ids).filter((e) => e.atLeast);
  return open.length ? `plus ${open.map((e) => `${e.name[0].toLowerCase()}${e.name.slice(1)} from ${money(e.price)}`).join(' and ')}` : '';
}

/** A longer package that gives everything chosen for the same money or less. What it does not hold is kept as an extra. */
export function better(packs: Pack[], pack: Pack, extras: Extra[], ids: string[]) {
  const now = sum(pack, added(pack, extras, ids));
  return packs
    .filter((p) => p.hours > pack.hours && p.hours >= hoursOf(pack, ids))
    .map((p) => {
      const keep = added(p, extras, ids).filter((e) => e.id !== 'hour');
      return { hours: p.hours, price: sum(p, keep), keep: keep.map((e) => e.id) };
    })
    .find((p) => p.price <= now);
}

const sum = (pack: Pack, more: Extra[]) => more.reduce((n, e) => n + e.price, pack.price);
