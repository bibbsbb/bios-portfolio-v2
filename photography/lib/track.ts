/**
 * Counts what leads to an inquiry. Off until NEXT_PUBLIC_ANALYTICS=1 is set and Web Analytics is turned on in Vercel.
 * Never pass a name, an email, a date, a place or anything someone typed.
 */
export type Step = 'inquiry_click' | 'inquiry_start' | 'inquiry_sent' | 'press_click' | 'gallery_click';
type Detail = Record<string, string>;
declare global {
  interface Window {
    va?: (kind: 'event', event: { name: string; data?: Detail }) => void;
  }
}

export const tracking = process.env.NEXT_PUBLIC_ANALYTICS === '1';

export function track(name: Step, data?: Detail) {
  if (tracking) window.va?.('event', { name, data });
}

/** Boudoir is private, so it is counted without saying what it was. */
export const kindOf = (type: string) => (type === 'Boudoir' ? 'Private' : type);
