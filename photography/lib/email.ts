import { EMAIL, SITE } from '@/lib/site';

// Sends form messages to Brandon through Resend. Needs RESEND_API_KEY and CONTACT_TO in the
// Vercel project. Until the domain is verified in Resend, mail goes out from Resend's shared
// onboarding address, which only delivers to the Resend account's own email.

const SHARED = 'brandonbibbins.com <onboarding@resend.dev>';
const FROM = process.env.CONTACT_FROM || SHARED;

export type SendResult = 'sent' | 'not_configured' | 'failed';

async function send(mail: { to: string; subject: string; text: string; replyTo: string }): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return 'not_configured';

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [mail.to], reply_to: mail.replyTo, subject: mail.subject, text: mail.text }),
    });
    if (res.ok) return 'sent';
    console.error('Resend error', res.status, await res.text().catch(() => ''));
  } catch (error) {
    console.error('Resend could not be reached', error);
  }
  return 'failed';
}

export async function sendToBrandon(mail: { subject: string; text: string; replyTo: string }): Promise<SendResult> {
  const to = process.env.CONTACT_TO;
  return to ? send({ ...mail, to }) : 'not_configured';
}

// The automatic note a client gets. Anyone can type any address into the form, so it never
// repeats what was typed, apart from a first name made only of letters.
export async function confirmToClient(client: { name: string; email: string }): Promise<SendResult> {
  if (FROM === SHARED) return 'not_configured';
  const first = client.name.split(/\s+/)[0];
  const hello = /^[\p{L}\p{M}'’-]{2,20}$/u.test(first) ? `Hi ${first},` : 'Hi,';
  return send({
    to: client.email,
    replyTo: EMAIL,
    subject: 'I got your message',
    text: `${hello}\n\nThis is an automatic note to say your message arrived. I will read it and reply by email.\n\nIf you want to add a date, a location or anything else, just reply here.\n\nBrandon Bibbins\nBrandon Bibbins Photography\n${SITE}\n\nIf you did not write to me, you can ignore this email.`,
  });
}

export const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
