// Sends form messages to Brandon through Resend. Needs RESEND_API_KEY and CONTACT_TO in the
// Vercel project. Until the domain is verified in Resend, mail goes out from Resend's shared
// onboarding address, which only delivers to the Resend account's own email.

const FROM = process.env.CONTACT_FROM ?? 'brandonbibbins.com <onboarding@resend.dev>';

export type SendResult = 'sent' | 'not_configured' | 'failed';

export async function sendToBrandon(mail: { subject: string; text: string; replyTo: string }): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return 'not_configured';

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [to], reply_to: mail.replyTo, subject: mail.subject, text: mail.text }),
    });
    if (res.ok) return 'sent';
    console.error('Resend error', res.status, await res.text().catch(() => ''));
  } catch (error) {
    console.error('Resend could not be reached', error);
  }
  return 'failed';
}

export const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
