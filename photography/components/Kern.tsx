/** Bodoni Moda leaves a gap after a capital W. This closes it: Weddings, Wine, Wayfarers. */
export default function Kern({ children }: { children: string }) {
  return children.split(/(?<=W)(?=[aeio])/).map((part, i, all) =>
    i < all.length - 1 ? (
      <span key={i}>
        {part.slice(0, -1)}
        <span className="kern">W</span>
      </span>
    ) : (
      part
    ),
  );
}
