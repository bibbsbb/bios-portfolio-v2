const LETTERS =
  'M137.4 101.6H238L251 103.8 262 107.8 272 113.7 280.5 121 287.4 129 293.3 139 297.1 149 299.3 160 299.6 171 298.5 181 311 182.7 320 184.7 332 188.7 341 192.9 351 198.8 359 204.7 366 211 374.3 220 380.3 228 386.2 238 391.2 249 394.2 258 397.1 272 398.2 288 397.3 300 396.2 307 393.3 318 389.2 329 385.2 337 380.4 345 374.4 353 367 361.2 359 368.4 348 376.3 335 383.1 321 388.1 305 391.3 292 392.1H137.4ZM174.4 138.7H238A24.5 24.5 0 0 1 262.5 163C262.5 170 260.5 176 257.5 181.4H193.5L174.4 217.3ZM174.4 218.4V279L247 278.9 257 277.3 264 274 269 270.5 275.1 264 279.2 257 281.3 251 282.3 243 281.2 234 278.2 226 274.4 219.6 284 221.8 289 223.6 301 229.8 311 237.6 316.4 243 319.3 247 318.2 256 315.2 267 311.3 276 305.1 286 298.3 294 290 301.3 281 307.1 272 311.3 262 314.4 249 316.1 137.4 316.4 174.4 335V354.8H293L307 353.4 320 349.1 332 342.3 338 337.5 344.4 331 352.2 320 357.2 309 360.4 296 360.9 287 360.2 276 358.4 268 354.2 257 348.3 247 338 235.6 327 227.6 314 221.7 307 219.8 298 218.4Z';

/** The BB icon next to the name, stacked the way it is on the cover. */
export default function Mark() {
  return (
    <>
      <svg viewBox="0 0 500 500" aria-hidden="true">
        <circle cx="250" cy="250" r="250" />
        <path fill="#fff" fillRule="evenodd" d={LETTERS} />
      </svg>
      <span className="lockup" aria-hidden="true">
        <span>BRANDON</span>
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
