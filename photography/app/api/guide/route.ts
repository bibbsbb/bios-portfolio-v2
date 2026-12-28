import { createHash } from 'node:crypto';
import { NextResponse, after, type NextRequest } from 'next/server';
import { choices, coupleOf, talkDays } from '@/lib/couples';
import { longDate } from '@/lib/dates';
import { clean, sendToBrandon, sendToCouple } from '@/lib/email';
import { inquiryEmail, letterEmail, openedEmail } from '@/lib/email-design';
import { WORDS, added, later, money, total } from '@/lib/guide-sums';

/** A couple opens their private guide, says yes to a package, or asks for a time to talk. */
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  }
  const found = body && typeof body === 'object' ? coupleOf(body.key) : null;
  if (!found) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  const { book, couple } = found;
  const { packs, extras } = choices(book, couple);
  const invoice = couple.party ? 'invoice' : 'invoice for the first payment';

  if (body.kind === 'opened') {
    if (process.env.GUIDE_PREVIEW === '1') return NextResponse.json({ ok: true });
    const now = new Date();
    const zone = { timeZone: 'America/Los_Angeles' } as const;
    const when = `${now.toLocaleDateString('en-US', { ...zone, weekday: 'long', month: 'long', day: 'numeric' })} at ${now.toLocaleTimeString('en-US', { ...zone, hour: 'numeric', minute: '2-digit' })}`;
    const date = longDate(couple.date);
    const result = await sendToBrandon({
      replyTo: couple.email,
      subject: `${couple.first}’s guide was opened`,
      text: `${couple.first}’s private guide was opened on ${when}, Los Angeles time.\n\nSomeone with the private link opened it. It could be them, or anyone they shared it with.\n\nEvent: ${date}\nPlace: ${couple.venue}\nEmail: ${couple.email}\n\nYou get this once a day at most for each guide.`,
      html: openedEmail({ first: couple.first, email: couple.email, when, date, day: couple.date, place: couple.venue }),
      onceKey: `opened-${createHash('sha256').update(String(body.key)).digest('hex')}-${now.toLocaleDateString('en-CA', zone)}`,
    });
    return result === 'sent' ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'send_failed' }, { status: 502 });
  }

  const pack = packs.find((p) => p.hours === body.hours);
  const ids = Array.isArray(body.adds) ? body.adds.map(String) : [];
  const phone = clean(body.phone, 40);
  const names = clean(body.names, 160);
  const note = clean(body.note, 2000);
  if (!pack) return NextResponse.json({ error: 'invalid' }, { status: 422 });

  // Prices are worked out here, never taken from the browser.
  const sum = [total(pack, extras, ids), later(pack, extras, ids)].filter(Boolean).join(', ');
  const choice = [`${WORDS[pack.hours] ?? pack.hours} hours, ${money(pack.price)}`, ...added(pack, extras, ids).map((e) => `${e.name}, ${e.atLeast ? 'from ' : ''}${money(e.price)}`)];

  let type: string;
  let lines: string[];
  let copy: string[];
  if (body.kind === 'accept') {
    if (names.length < 3) return NextResponse.json({ error: 'invalid' }, { status: 422 });
    type = 'Accepted a package';
    lines = [`${couple.first} accepted a package in their guide.`, '', ...choice, `Total: ${sum}`, '', `Names for the agreement: ${names}`, `Phone: ${phone || 'Not given'}`, ...(note ? ['', note] : []), '', `Next: check the date, then send the agreement and the ${invoice}.`];
    copy = [
      `Hi ${couple.first},`,
      `Thank you! I have your choice for ${longDate(couple.date)}:`,
      `${choice.join('\n')}\nTotal: ${sum}`,
      `Next I’ll check everything over and send your agreement and the ${invoice}. Your date is held once you’ve signed and made that payment.`,
      'If you want to change anything, just reply to this email.',
    ];
  } else if (body.kind === 'talk') {
    const day = String(body.day);
    const time = String(body.time);
    if (!talkDays(book).includes(day) || !book.talk.times.includes(time) || phone.replace(/\D/g, '').length < 7) return NextResponse.json({ error: 'invalid' }, { status: 422 });
    const when = `${longDate(day)} at ${time}, Los Angeles time`;
    type = 'Asked for a call';
    lines = [`${couple.first} would like to talk on ${when}.`, `Phone: ${phone}`, '', 'Looking at:', ...choice, `Total: ${sum}`, ...(note ? ['', note] : []), '', 'Next: write back to confirm the time.'];
    copy = [`Hi ${couple.first},`, `Thank you! You asked to talk on ${when}. I’ll write back to confirm it, then call you at the number you gave me.`, 'If that time stops working, just reply to this email.'];
  } else {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  }

  // On Brandon's own computer nothing is sent, so the page can be tried from start to finish.
  if (process.env.GUIDE_PREVIEW === '1') return NextResponse.json({ ok: true });

  const result = await sendToBrandon({
    replyTo: couple.email,
    subject: `${type}: ${couple.name}, ${longDate(couple.date, false)}`,
    text: `${lines.join('\n')}\n\nName: ${couple.name}\nEmail: ${couple.email}\nEvent date: ${longDate(couple.date)}\nPlace: ${couple.venue}\n\nSent from their private guide on brandonbibbins.com`,
    html: inquiryEmail({ name: couple.name, first: couple.first, email: couple.email, type, date: longDate(couple.date), day: couple.date, place: couple.venue, message: lines.join('\n'), light: null }),
  });
  if (result !== 'sent') return NextResponse.json({ error: 'send_failed' }, { status: 502 });
  // The address comes from Brandon's own list, so a copy can only ever go to the couple.
  after(() => sendToCouple({ to: couple.email, subject: body.kind === 'accept' ? `Your ${couple.party ? '' : 'wedding '}photography, what you chose` : `Our call about your ${couple.party ? 'party' : 'wedding'}`, paragraphs: copy, html: letterEmail(copy) }));
  return NextResponse.json({ ok: true });
}
