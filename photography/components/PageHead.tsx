import Kern from '@/components/Kern';

/** Page title at full size, with a short plain introduction beside it. */
export default function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="head">
      <h1>
        <Kern>{title}</Kern>
      </h1>
      {children && <div className="head-text">{children}</div>}
    </header>
  );
}
