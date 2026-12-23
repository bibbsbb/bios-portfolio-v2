import { NextResponse, after, type NextRequest } from 'next/server';
import { EMAIL_PATTERN, clean, confirmToClient, sendToBrandon } from '@/lib/email';
import { longDate } from '@/lib/dates';
import { inquiryEmail } from '@/lib/email-design';
import { firstName } from '@/lib/names';
import { AFTER, SHOOT_TYPES } from '@/lib/shoots';
import { lightOn } from '@/lib/sun';

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  }
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'bad_request' }, { status: 400 });

  // Spam traps: a hidden field people never fill, and a form sent faster than a person could.
  // The browser measures the time itself, so a visitor's wrong clock cannot drop a real message.
  if (clean(body.website, 200) || !(Number(body.elapsed) >= 2500)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const date = longDate(body.date);
  const day = date ? String(body.date) : '';
  const eventDate = date || (body.undecided === true ? 'Not set yet' : 'Not given');
  const place = clean(body.place, 200);
  // Pages opened before the date had its own field still send both together as `when`.
  const whenAndWhere = [date, place].filter(Boolean).join(', ') || clean(body.when, 200) || 'Not given';
  const message = clean(body.message, 5000);
  const type = SHOOT_TYPES.includes(String(body.type)) ? String(body.type) : 'Not specified';
  if (!name || !EMAIL_PATTERN.test(email) || message.length < 10) {
    return NextResponse.json({ error: 'invalid' }, { status: 422 });
  }

  const result = await sendToBrandon({
    replyTo: email,
    subject: `Photo inquiry: ${[type, longDate(body.date, false), name].filter(Boolean).join(', ')}`.replace(/[\r\n]+/g, ' '),
    // The inquiry assistant looks for these line names, so do not rename them.
    text: `${message}\n\nName: ${name}\nEmail: ${email}\nShoot: ${type}\nEvent date: ${eventDate}\nWhen and where: ${whenAndWhere}\n\nSent from the form on brandonbibbins.com`,
    html: inquiryEmail({
      name,
      first: firstName(name),
      email,
      type,
      date: eventDate,
      day,
      place: place || clean(body.when, 200),
      message,
      light: day && AFTER[type]?.light ? lightOn(day) : null,
    }),
  });
  if (result === 'not_configured') return NextResponse.json({ error: 'not_configured' }, { status: 503 });
  if (result === 'failed') return NextResponse.json({ error: 'send_failed' }, { status: 502 });
  // Brandon has the message by now, so a confirmation that fails must not show the client an error.
  after(() => confirmToClient({ name, email, type, day }));
  return NextResponse.json({ ok: true });
}
