// Type styles for blog posts (Design C): Rubik headings, Figtree body, DM Mono labels, ink rules.

export function PostH2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display font-extrabold text-[30px] leading-[1.1] tracking-[-0.01em] sm:text-[38px] mt-16 mb-5 pt-8 border-t-2 border-border">
      {children}
    </h2>
  );
}

export function PostH3({ children }: { children: React.ReactNode }) {
  return <h3 className="font-display font-bold text-[22px] leading-snug mt-9 mb-3">{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[18px] leading-[1.7] mb-5">{children}</p>;
}

export function UL({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mb-6 flex flex-col gap-2.5">
      {items.map((it, i) => (
        <li key={i} className="grid grid-cols-[14px_1fr] gap-3 text-[18px] leading-[1.6]">
          <span aria-hidden="true" className="mt-[11px] w-2 h-2" style={{ background: "var(--text)" }} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

// `numbered={false}` keeps the panel but drops the 01/02/03 tags.
export function OL({ items, numbered = true }: { items: React.ReactNode[]; numbered?: boolean }) {
  return (
    <ol className="mb-6 rounded-[6px] border-2 border-border bg-surface">
      {items.map((it, i) => (
        <li key={i} className={`${numbered ? "grid grid-cols-[auto_1fr] gap-4" : "block"} px-5 py-4 border-b-2 border-border last:border-b-0 text-[17px] leading-[1.55]`}>
          {numbered && <span className="label self-start border-[1.5px] border-border rounded-[3px] px-1.5 py-0.5 mt-0.5">{String(i + 1).padStart(2, "0")}</span>}
          <span>{it}</span>
        </li>
      ))}
    </ol>
  );
}

export function Quote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-8 border-l-[6px] border-teal pl-5 font-display font-bold text-[22px] leading-snug sm:text-[24px]">
      {children}
    </blockquote>
  );
}

export function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <aside className="my-8 rounded-[6px] border-2 border-border bg-surface-2 p-6">
      <p className="label tag mb-3">{label}</p>
      <div className="text-[18px] leading-[1.65] [&>p:last-child]:mb-0">{children}</div>
    </aside>
  );
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="font-semibold underline decoration-2 decoration-cyan underline-offset-4 hover:decoration-ink">{children}</a>;
}
