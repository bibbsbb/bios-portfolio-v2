export const LETTERS =
  'M137.4 101.6L238 101.6C264.54 101.6 289.98 124.07 297.1 149C300.56 161.12 299.84 168.84 298.5 181C443.64 200.74 419.42 392.1 292 392.1L137.4 392.1L137.4 101.6ZM174.4 138.7H238A24.5 24.5 0 0 1 262.5 163C262.5 170 260.5 176 257.5 181.4H193.5L174.4 217.3ZM174.4 218.4L174.4 279L247 278.9C265.77 278.87 282.41 261.67 282.3 243C282.24 233.03 279.3 227.85 274.4 219.6C293.37 223.95 307.45 230.65 319.3 247C314.85 283.45 287.95 316 249 316.1L137.4 316.4L174.4 335V354.8L293 354.8C361.45 354.8 387.41 262.59 327 227.6C320.02 223.56 306.7 218.4 298 218.4L174.4 218.4Z';

/** The BB icon next to the name, stacked the way it is on the cover. */
export default function Mark() {
  return (
    <>
      <svg viewBox="0 0 500 500" aria-hidden="true">
        <circle cx="250" cy="250" r="250" />
        <path fill="#fff" fillRule="evenodd" d={LETTERS} />
      </svg>
      <span className="lockup" aria-hidden="true">
        <span>BRANDON</span>{' '}
        <span>BIBBINS</span>
      </span>
    </>
  );
}

/** Only the letters of the icon, cropped tight, to be drawn very large. */
export function Letters() {
  return (
    <svg className="letters" viewBox="137.4 101.6 260.8 290.5" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={LETTERS} />
    </svg>
  );
}
