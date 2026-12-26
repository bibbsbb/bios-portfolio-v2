/**
 * Counts visits and what leads to an inquiry, in Google Analytics. Vercel's own counter is a second one, off until
 * NEXT_PUBLIC_ANALYTICS=1 is set and Web Analytics is turned on there.
 * Never pass a name, an email, a date, a place or anything someone typed.
 */
export type Step = 'inquiry_click' | 'inquiry_start' | 'inquiry_sent' | 'press_click' | 'gallery_click';
type Detail = Record<string, string>;
declare global {
  interface Window {
    va?: (kind: 'event', event: { name: string; data?: Detail }) => void;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

/** The site's Google Analytics number. It is public: every visitor's browser sees it. */
const LIVE_ID = 'G-G84H3MQDMX';
/** Set NEXT_PUBLIC_GA_TEST to a made-up number to try this on a preview. Real visits count on the live site only. */
const TEST_ID = process.env.NEXT_PUBLIC_GA_TEST;
const GA_ID = TEST_ID || LIVE_ID;

export const tracking = process.env.NEXT_PUBLIC_ANALYTICS === '1';

/** Google's name for the event that means a lead came in. The rest keep their own names. */
const GOOGLE: Partial<Record<Step, string>> = { inquiry_sent: 'generate_lead' };

export function track(name: Step, data?: Detail) {
  if (tracking) window.va?.('event', { name, data });
  window.gtag?.('event', GOOGLE[name] ?? name, data);
}

/** Boudoir is private, so it is counted without saying what it was. */
export const kindOf = (type: string) => (type === 'Boudoir' ? 'Private' : type);
export const placeOf = (path: string) => (/boudoir/i.test(path) ? '/private/' : path);

/** Keeps the tags on links from the Google profile (utm_…) and drops everything else after ? or #. */
export const cleanUrl = (href: string) => {
  const url = new URL(href);
  const tags = new URLSearchParams([...url.searchParams].filter(([k]) => /^utm_(source|medium|campaign|content)$/.test(k)));
  return url.origin + placeOf(url.pathname) + (tags.size ? `?${tags}` : '');
};

/** Where the visitor came from, without anything after ? or #. Our own pages get the same cover as above. */
const cameFrom = (href: string) => {
  if (!URL.canParse(href)) return '';
  const url = new URL(href);
  return url.origin === window.location.origin ? cleanUrl(href) : url.origin + url.pathname;
};

const KEY = 'uncounted';
/** This browser asked not to be counted, with the button on the privacy page or with its own privacy setting. */
export function uncounted() {
  if (navigator.globalPrivacyControl) return true;
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}
export function setUncounted(off: boolean) {
  try {
    if (off) localStorage.setItem(KEY, '1');
    else localStorage.removeItem(KEY);
  } catch {
    return;
  }
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = off;
}

/** Google asks for consent before cookies in these countries. There, visits are counted without any. */
const ASK_FIRST = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH'.split(' ');

/** Loads Google Analytics once. Counting only: nothing for ads. */
export function startGoogle() {
  if (window.gtag || !GA_ID || uncounted()) return;
  if (!TEST_ID && window.location.hostname !== 'www.brandonbibbins.com') return;
  const queue = (window.dataLayer ??= []);
  // Google's script only reads real `arguments` objects, not arrays.
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  };
  const noAds = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  window.gtag('consent', 'default', { ...noAds, analytics_storage: 'granted' });
  window.gtag('consent', 'default', { ...noAds, analytics_storage: 'denied', region: ASK_FIRST });
  window.gtag('js', new Date());
  window.gtag('set', here(document.referrer));
  window.gtag('config', GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

const here = (from: string) => {
  const hidden = placeOf(window.location.pathname) !== window.location.pathname;
  return { page_location: cleanUrl(window.location.href), page_title: hidden ? 'Private' : document.title, page_referrer: cameFrom(from) };
};

let last = '';
/** One view for each page, including moves between pages that do not reload the site. */
export function viewGoogle() {
  if (!window.gtag) return;
  const page = here(last || document.referrer);
  last = page.page_location;
  window.gtag('set', page);
  window.gtag('event', 'page_view', page);
}
