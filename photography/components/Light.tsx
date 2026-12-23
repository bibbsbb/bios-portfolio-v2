'use client';

import { useState } from 'react';
import DateInput from '@/components/DateInput';
import { longDate } from '@/lib/dates';
import { lightOn } from '@/lib/sun';

/** The sun going down on one day in Los Angeles, with the four times that matter for photos. */
export function Light({ date, note }: { date: string; note?: string }) {
  const light = lightOn(date);
  if (!light) return null;
  return (
    // The key plays the drawing again when the date changes.
    <figure className="light" key={date}>
      <svg viewBox="0 0 1000 222" aria-hidden="true">
        <path className="light-sea" d="M0 130H1000" />
        <path className="light-path" pathLength="1" d="M8 14Q375 74 750 215" />
        <circle className="light-sun" r="15" />
      </svg>
      <dl>
        <div>
          <dt>Soft light</dt>
          <dd>{light.start}</dd>
        </div>
        <div>
          <dt>Golden</dt>
          <dd>{light.golden}</dd>
        </div>
        <div>
          <dt>Sunset</dt>
          <dd>{light.sunset}</dd>
        </div>
        <div>
          <dt>Dark</dt>
          <dd>{light.dark}</dd>
        </div>
      </dl>
      <figcaption>
        Los Angeles, {longDate(date)}. {note}
      </figcaption>
    </figure>
  );
}

/** Pick a day and see its light. It opens on a summer Saturday, so there is something to look at. */
export function LightFinder({ start = '2027-06-12', note }: { start?: string; note?: string }) {
  const [date, setDate] = useState(start);
  return (
    <div className="light-finder">
      <label>
        Pick your date
        <DateInput value={date} onChange={(e) => lightOn(e.target.value) && setDate(e.target.value)} />
      </label>
      <Light date={date} note={note} />
    </div>
  );
}
