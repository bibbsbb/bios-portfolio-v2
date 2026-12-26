'use client';

import { useSyncExternalStore } from 'react';
import { setUncounted, uncounted } from '@/lib/track';

const listeners = new Set<() => void>();
const watch = (tell: () => void) => {
  listeners.add(tell);
  return () => void listeners.delete(tell);
};

/** Turns the visit counting off, or back on, in this browser. */
export default function Uncount() {
  const off = useSyncExternalStore(watch, uncounted, () => false);
  return (
    <p>
      <button
        className="button"
        type="button"
        onClick={() => {
          setUncounted(!off);
          listeners.forEach((tell) => tell());
        }}
      >
        {off ? 'Count my visits again' : 'Don’t count my visits'}
      </button>
      <span role="status">{off && ' Your visits are not counted in this browser.'}</span>
    </p>
  );
}
