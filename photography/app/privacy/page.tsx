import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import Uncount from '@/components/Uncount';
import { changed } from '@/lib/changed';
import { longDate } from '@/lib/dates';
import { crumbs } from '@/lib/schema';
import { OG } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What this website keeps when you write to Brandon Bibbins or look around, who else handles it, and how to turn the visit counting off.',
  alternates: { canonical: '/privacy/' },
  openGraph: { ...OG, images: ['/og.jpg'] },
};

export default function Privacy() {
  return (
    <article className="story">
      <header className="story-head">
        <h1>Privacy</h1>
        <p>What I keep, and why.</p>
      </header>
      <div className="story-body">
        <h2>When you write to me</h2>
        <p>
          The booking form sends me your name, your email, the kind of shoot and your message, plus the date and place if you give them. I use them to
          answer you and to plan your shoot. The form also sends you a short confirmation. The website itself does not keep a copy.
        </p>
        <p>
          The companies that run my website and my email handle the message on its way to me. I may also use software, including AI tools, to
          keep track of messages and help draft replies. I don’t sell your details or give them to advertisers.
        </p>
        <h2>When you look around</h2>
        <p>
          I use Google Analytics to see which pages people visit, how they found the site, roughly where they are, and how many go on to
          write to me. It uses cookies, which are small files in your browser, to tell a new visit from a returning one. I never send it your
          name, your email or anything you type in the form, and I keep its advertising features off. Google explains{' '}
          <a href="https://policies.google.com/technologies/partner-sites">how it uses this information</a>.
        </p>
        <p>
          If you are in Europe or the UK, your visit is counted without those cookies. If your browser sends the Global Privacy Control signal,
          your visit is not counted at all. You can also turn the counting off here:
        </p>
        <Uncount />
        <h2>Private guides</h2>
        <p>If I send you a private page with my packages, I get an email when it is opened, with the time. The settings above turn that off too.</p>
        <h2>Client galleries</h2>
        <p>
          Finished photos are delivered through Pixieset, which has{' '}
          <a href="https://pixieset.com/privacy/">its own privacy policy</a>.
        </p>
        <h2>Your details</h2>
        <p>
          To see, correct or delete what I have about you, <Link href="/contact/">write to me</Link>. If this page changes, the new version will
          be here with a new date.
        </p>
        <p className="byline">Last changed {longDate(changed('/privacy/'), false)}.</p>
      </div>
      <Data of={crumbs(['Privacy', '/privacy/'])} />
    </article>
  );
}
