/** Structured data for search engines, printed into the page. */
export default function Data({ of }: { of: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(of).replace(/</g, '\\u003c') }} />;
}
