/** Turns 2027-06-12 into "Saturday, June 12, 2027". Anything that is not a real day gives ''. */
export function longDate(value: unknown, weekday = true) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const day = new Date(`${value}T00:00:00Z`);
  // February 30 would quietly become March 2, so check that the same day comes back.
  if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== value) return '';
  return day.toLocaleDateString('en-US', {
    timeZone: 'UTC',
    ...(weekday && { weekday: 'long' }),
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
