/** Hangs something in the studio, see components/Studio.tsx. x and y run from the middle of the screen, z is depth. */
export const at = (x: number, y: number, z: number, more: Record<string, number> = {}) =>
  ({ '--x': x, '--y': y, '--z': z, zIndex: Math.round(100 - z * 10), ...more }) as React.CSSProperties;
