/**
 * How the emails look. Mail programs ignore stylesheets and web fonts, so everything is inline, in tables, and
 * the name and logo are pictures. Kept free of imports, so scripts/reply-email.mjs can use it too.
 */
const SITE = 'https://www.brandonbibbins.com';
const SERIF = "'Bodoni 72','Bodoni MT',Didot,'Times New Roman',serif";
const SANS = "'Helvetica Neue',Helvetica,Arial,sans-serif";
const EDGE = '36px';

type Light = { start: string; golden: string; sunset: string; dark: string };
/** Where the pictures come from: the site, or files attached to a draft. */
type Pictures = (file: string) => string;
const online: Pictures = (file) => `${SITE}/email/${file}`;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const row = (inside: string, padding: string) => `<tr><td class="in" style="padding:${padding};font:400 17px/1.6 ${SANS};color:#000">${inside}</td></tr>`;
const heading = (text: string, size = 44) =>
  `<h1 style="margin:0;font:400 ${size}px/1.05 ${SERIF};letter-spacing:-0.02em;word-spacing:0.06em;color:#000;overflow-wrap:anywhere">${esc(text)}</h1>`;
const p = (text: string, top = 0) => `<p style="margin:${top}px 0 0;font:400 17px/1.6 ${SANS};color:#000">${text}</p>`;
const small = (text: string) => `<span style="font:400 14px/1.5 ${SANS};color:#6a6a6a">${text}</span>`;
const button = (label: string, href: string, solid = true) =>
  `<a href="${esc(href)}" style="display:inline-block;margin:0 10px 10px 0;padding:14px 26px 15px;border:1px solid #000;background:${solid ? '#000' : '#fff'};color:${solid ? '#fff' : '#000'};font:400 16px/1.3 ${SANS};text-decoration:none">${esc(label)}</a>`;
const picture = (src: string, alt: string, href?: string) => {
  const img = `<img src="${src}" width="600" alt="${esc(alt)}" style="display:block;width:100%;max-width:600px;height:auto;border:0">`;
  return `<tr><td style="padding:0;font-size:0;line-height:0">${href ? `<a href="${href}">${img}</a>` : img}</td></tr>`;
};
const facts = (items: [string, string][]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${items
    .map(
      ([k, v]) =>
        `<tr><td valign="top" width="96" style="padding:11px 12px 12px 0;border-bottom:1px solid #c9c9c9;font:400 16px/1.45 ${SANS};color:#6a6a6a">${esc(k)}</td><td valign="top" style="padding:11px 0 12px;border-bottom:1px solid #c9c9c9;font:400 16px/1.45 ${SANS};color:#000;overflow-wrap:anywhere;word-break:break-word">${v}</td></tr>`,
    )
    .join('')}</table>`;
const sun = (light: Light) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid #000"><tr>${(
    [
      ['Soft light', light.start],
      ['Golden', light.golden],
      ['Sunset', light.sunset],
      ['Dark', light.dark],
    ] as const
  )
    .map(([k, v]) => `<td width="25%" style="padding:10px 4px 0 0;font:400 16px/1.4 ${SANS};color:#000;white-space:nowrap">${small(k)}<br>${v}</td>`)
    .join('')}</tr></table>`;

function shell(rows: string, preview: string, pictures: Pictures, card = true) {
  const inside = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;border-collapse:collapse;background:#fff">${rows}${picture(pictures('foot.png'), 'Brandon Bibbins', `${SITE}/`)}</table>`;
  if (!card) return inside;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>Brandon Bibbins</title><style>:root{color-scheme:light}@media(max-width:480px){.in{padding-left:22px!important;padding-right:22px!important}}</style></head><body style="margin:0;padding:0;background:#dedcda"><div style="display:none;max-height:0;overflow:hidden">${esc(preview)}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#dedcda"><tr><td align="center" style="padding:0">${inside}</td></tr></table></body></html>`;
}

const signature = `Brandon Bibbins<br>${small(`<a href="${SITE}/" style="color:#6a6a6a">brandonbibbins.com</a>`)}`;

const calendarOf = (day: string) => `https://calendar.google.com/calendar/r/day/${day.split('-').map(Number).join('/')}`;

/** What Brandon gets when someone books. Everything typed into the form is escaped. */
export function inquiryEmail(q: { name: string; first: string; email: string; type: string; date: string; day: string; place: string; message: string; light?: Light | null }) {
  const mail = `mailto:${encodeURIComponent(q.email).replace('%40', '@')}?subject=${encodeURIComponent(`Your ${['Not specified', 'Something else', 'Boudoir'].includes(q.type) ? '' : `${q.type.toLowerCase()} `}photos`)}`;
  const calendar = q.day && calendarOf(q.day);
  const rows = [
    picture(online('masthead.png'), 'Brandon Bibbins'),
    row(`${small('New inquiry')}<br>${heading(q.name, 48)}`, `28px ${EDGE} 0`),
    row(
      facts([
        ['Shoot', esc(q.type)],
        ['Date', esc(q.date)],
        ['Place', esc(q.place || 'Not given')],
        ['Email', `<a href="${esc(mail)}" style="color:#000">${esc(q.email)}</a>`],
      ]),
      `22px ${EDGE} 0`,
    ),
    row(p(esc(q.message).replace(/\r?\n/g, '<br>')), `30px ${EDGE} 0`),
    q.light ? row(`${small('The light that day in Los Angeles')}<div style="height:10px"></div>${sun(q.light)}`, `34px ${EDGE} 0`) : '',
    row(`${button(q.first ? `Reply to ${q.first}` : 'Reply', mail)}${calendar ? button('Check that day', calendar, false) : ''}`, `34px ${EDGE} 32px`),
  ].join('');
  return shell(rows, `${q.type}, ${q.date}`, online);
}

/** What Brandon gets when a couple's private guide is opened. */
export function openedEmail(q: { first: string; email: string; when: string; date: string; day: string; place: string }) {
  const rows = [
    picture(online('masthead.png'), 'Brandon Bibbins'),
    row(`${small('Private guide')}<br>${heading(`${q.first}’s guide was opened`, 48)}`, `28px ${EDGE} 0`),
    row(
      facts([
        ['Opened', esc(q.when)],
        ['Wedding', esc(q.date)],
        ['Place', esc(q.place)],
        ['Email', `<a href="mailto:${esc(q.email)}" style="color:#000">${esc(q.email)}</a>`],
      ]),
      `22px ${EDGE} 0`,
    ),
    row(p('Someone with the private link opened it. It could be the couple, or anyone they shared it with.'), `30px ${EDGE} 0`),
    row(`${button(`Write to ${q.first}`, `mailto:${q.email}`)}${button('Check that day', calendarOf(q.day), false)}`, `34px ${EDGE} 0`),
    row(small('You get this once a day at most for each couple.'), `14px ${EDGE} 32px`),
  ].join('');
  return shell(rows, `Opened ${q.when}`, online);
}

/** The automatic note to a client. It holds nothing they typed apart from a safe first name and a real date. */
export function confirmationEmail(c: { first: string; key: string; date: string; light?: Light | null; note?: string; todo: string[]; guides: { href: string; label: string }[] }) {
  const rows = [
    picture(online(`cover-${c.key}.jpg`), 'Brandon Bibbins', `${SITE}/`),
    row(heading(c.first ? `Thank you, ${c.first}` : 'Thank you'), `36px ${EDGE} 0`),
    row(p('Your message arrived. I will read it and write back to you personally.'), `16px ${EDGE} 0`),
    c.light ? row(`${sun(c.light)}${p(small(`The light in Los Angeles on ${esc(c.date)}. ${esc(c.note ?? '')}`), 12)}`, `34px ${EDGE} 0`) : '',
    row(
      `${small('While you wait')}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${c.todo
        .map((t) => `<tr><td style="padding:11px 0 12px;border-bottom:1px solid #c9c9c9;font:400 17px/1.45 ${SANS};color:#000">${esc(t)}</td></tr>`)
        .join('')}</table>`,
      `34px ${EDGE} 0`,
    ),
    row(c.guides.map((g, i) => button(g.label, SITE + g.href, !i)).join(''), `28px ${EDGE} 0`),
    row(`${p('If you think of anything to add, just reply to this email.')}${p(signature, 20)}`, `22px ${EDGE} 0`),
    row(small('This note was sent automatically. If you did not write to me, you can ignore it.'), `22px ${EDGE} 32px`),
  ].join('');
  return shell(rows, 'Your message arrived. I will write back to you personally.', online);
}

/** The letterhead for a reply Brandon sends himself: the name, his words, and nothing that shouts. */
export function letterEmail(paragraphs: string[], pictures: Pictures = online, card = true) {
  const rows = [
    picture(pictures('masthead.png'), 'Brandon Bibbins'),
    row(paragraphs.map((t, i) => p(esc(t).replace(/\n/g, '<br>'), i ? 18 : 0)).join('') + p(signature, 28), `24px ${EDGE} 44px`),
  ].join('');
  return shell(rows, paragraphs[1] ?? paragraphs[0] ?? '', pictures, card);
}
