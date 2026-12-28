import { createHash } from 'node:crypto';
import { longDate } from '@/lib/dates';
import { confirmationEmail } from '@/lib/email-design';
import { firstName } from '@/lib/names';
import { AFTER } from '@/lib/shoots';
import { EMAIL, SITE } from '@/lib/site';
import { lightOn } from '@/lib/sun';

// Sends form messages to Brandon through Resend. Needs RESEND_API_KEY and CONTACT_TO in the
// Vercel project. Until the domain is verified in Resend, mail goes out from Resend's shared
// onboarding address, which only delivers to the Resend account's own email.

const SHARED = 'brandonbibbins.com <onboarding@resend.dev>';
const FROM = process.env.CONTACT_FROM || SHARED;

export type SendResult = 'sent' | 'not_configured' | 'failed';

async function send(mail: { to: string | string[]; subject: string; text: string; html: string; replyTo: string; onceKey?: string }): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return 'not_configured';

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        ...(mail.onceKey && { 'Idempotency-Key': mail.onceKey }),
      },
      body: JSON.stringify({ from: FROM, to: [mail.to].flat(), reply_to: mail.replyTo, subject: mail.subject, text: mail.text, html: mail.html }),
    });
    // 409 means this key was already used in the last 24 hours, so the email went out before.
    if (res.ok || (mail.onceKey && res.status === 409)) return 'sent';
    console.error('Resend error', res.status, await res.text().catch(() => ''));
  } catch (error) {
    console.error('Resend could not be reached', error);
  }
  return 'failed';
}

export async function sendToBrandon(mail: { subject: string; text: string; html: string; replyTo: string; onceKey?: string }): Promise<SendResult> {
  const to = (process.env.CONTACT_TO ?? '').split(',').map((a) => a.trim()).filter(Boolean);
  return to.length ? send({ ...mail, to }) : 'not_configured';
}

/** A copy for a couple of what they chose in their private guide. The same words go out once a day at most. */
export async function sendToCouple(mail: { to: string; subject: string; paragraphs: string[]; html: string }): Promise<SendResult> {
  if (FROM === SHARED) return 'not_configured';
  const text = `${mail.paragraphs.join('\n\n')}\n\nBrandon Bibbins\n${SITE}`;
  return send({ to: mail.to, subject: mail.subject, text, html: mail.html, replyTo: EMAIL, onceKey: `guide-${createHash('sha256').update(mail.to + text).digest('hex')}` });
}

// Different spellings that reach the same inbox: capitals, +tags, and dots in Gmail addresses.
function sameInbox(email: string) {
  const [box, rest] = email.toLowerCase().split('@');
  const host = rest === 'googlemail.com' ? 'gmail.com' : rest;
  const name = box.split('+')[0];
  return `${host === 'gmail.com' ? name.replaceAll('.', '') : name}@${host}`;
}

// The automatic note a client gets. Anyone can type any address into the form, so it never repeats what was
// typed, apart from a first name made only of letters and a date that is a real day.
export async function confirmToClient(client: { name: string; email: string; type: string; day: string }): Promise<SendResult> {
  if (FROM === SHARED) return 'not_configured';
  // One confirmation per address a day, so the form cannot be used to flood someone else's inbox.
  const onceKey = `confirm-${createHash('sha256').update(sameInbox(client.email)).digest('hex')}`;
  const first = firstName(client.name);
  const after = AFTER[client.type] ?? AFTER['Something else'];
  const guides = after.also ? [after.guide, after.also] : [after.guide];
  const date = longDate(client.day);
  const light = date && after.light ? lightOn(client.day) : null;
  const sun = light ? `The light in Los Angeles on ${date}: soft from ${light.start}, golden from ${light.golden}, sunset at ${light.sunset}. ${after.light}\n\n` : '';
  return send({
    to: client.email,
    onceKey,
    replyTo: EMAIL,
    subject: 'Your message to Brandon Bibbins Photography',
    text: `${first ? `Hi ${first},` : 'Hi,'}\n\nThank you for writing. This is an automatic note to let you know your message arrived. I will read it and write back to you personally.\n\n${sun}While you wait:\n${after.todo.map((t) => `- ${t}`).join('\n')}\n\n${guides.map((g) => `${g.label}: ${SITE}${g.href}`).join('\n')}\n\nIf you think of anything to add, just reply to this email.\n\nBrandon Bibbins\n${SITE}\n\nIf you did not write to me, you can ignore this email.`,
    html: confirmationEmail({ first, key: after.key, date, light, note: after.light, todo: after.todo, guides }),
  });
}

export const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// One plain address only. Brackets, quotes, commas and spaces could hide a second recipient.
export const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;
