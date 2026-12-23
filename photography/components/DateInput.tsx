'use client';

import { useEffect, useRef } from 'react';

/** The browser's own date field: the phone's date wheel, or a calendar that opens from anywhere on the line. */
export default function DateInput(props: React.ComponentProps<'input'>) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    if (input.current) input.current.min = now.toISOString().slice(0, 10);
  }, []);
  return (
    <input
      ref={input}
      type="date"
      max="2099-12-31"
      onClick={(e) => {
        try {
          e.currentTarget.showPicker();
        } catch {
          // Older browsers open it from the little calendar only.
        }
      }}
      {...props}
    />
  );
}
