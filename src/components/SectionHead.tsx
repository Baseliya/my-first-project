import type { ReactNode } from 'react';
export function SectionHead({ eyebrow, title, children, light }: { eyebrow?: string; title: string; children?: ReactNode; light?: boolean }) {
  return (
    <header className="section-head" style={light ? { color: 'var(--pearl)' } : undefined}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}
