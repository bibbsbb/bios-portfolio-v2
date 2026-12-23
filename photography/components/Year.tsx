'use client';

import { useSyncExternalStore } from 'react';

const never = () => () => {};
const now = () => new Date().getFullYear();

/** This year, on the visitor's clock. Pages are built ahead of time, so the `built` year alone would stay old after January 1. */
export default function Year({ built }: { built: number }) {
  return useSyncExternalStore(never, now, () => built);
}
