/**
 * When the light is good in Los Angeles, worked out from the position of the sun (NOAA's equations).
 * Checked against the U.S. Naval Observatory's times: within a minute. Hills and marine layer are not included.
 */
const LAT = 34.05;
const LON = -118.24;
const ZONE = 'America/Los_Angeles';
const rad = Math.PI / 180;

/** Sun's declination and the equation of time (minutes) at a moment. */
function sun(time: number) {
  const T = (time / 86400000 + 2440587.5 - 2451545) / 36525;
  const L = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
  const M = (357.52911 + T * (35999.05029 - 0.0001537 * T)) * rad;
  const e = 0.016708634 - T * 0.000042037;
  const C = Math.sin(M) * (1.914602 - T * 0.004817) + Math.sin(2 * M) * (0.019993 - 0.000101 * T) + Math.sin(3 * M) * 0.000289;
  const omega = (125.04 - 1934.136 * T) * rad;
  const lambda = (L + C - 0.00569 - 0.00478 * Math.sin(omega)) * rad;
  const eps = (23.439291 - T * 0.0130042 + 0.00256 * Math.cos(omega)) * rad;
  const y = Math.tan(eps / 2) ** 2;
  const l = L * rad;
  return {
    dec: Math.asin(Math.sin(eps) * Math.sin(lambda)),
    eot: (4 / rad) * (y * Math.sin(2 * l) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * l) - 0.5 * y * y * Math.sin(4 * l) - 1.25 * e * e * Math.sin(2 * M)),
  };
}

/** The moment in the afternoon when the sun stands `height` degrees above the horizon. */
function falls(day: number, height: number) {
  let t = day + 24 * 3600000;
  for (let i = 0; i < 4; i++) {
    const { dec, eot } = sun(t);
    const h = Math.acos((Math.sin(height * rad) - Math.sin(LAT * rad) * Math.sin(dec)) / (Math.cos(LAT * rad) * Math.cos(dec))) / rad;
    t = day + (720 - 4 * LON - eot + 4 * h) * 60000;
  }
  return t;
}

const clock = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hour: 'numeric', minute: '2-digit' });
const at = (t: number) => clock.format(t).replace(/\u202f/g, ' ');
const round5 = (t: number) => Math.round(t / 300000) * 300000;

export type Light = { start: string; golden: string; sunset: string; dark: string };

/** Times for a day given as 2027-06-12, or null if it is not a date. */
export function lightOn(date: string): Light | null {
  if (!/^20\d\d-\d\d-\d\d$/.test(date)) return null;
  const day = Date.parse(`${date}T00:00:00Z`);
  if (Number.isNaN(day)) return null;
  const sunset = falls(day, -0.833);
  return {
    /** An hour and a half before sunset, to the nearest five minutes: when an outdoor session begins. */
    start: at(round5(sunset - 90 * 60000)),
    /** The sun is six degrees up: from here the light is low and warm. */
    golden: at(falls(day, 6)),
    sunset: at(Math.round(sunset / 60000) * 60000),
    /** The last blue light. */
    dark: at(falls(day, -6)),
  };
}
