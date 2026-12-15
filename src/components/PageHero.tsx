import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ResonanceGraphic, WaveSeparator } from './ResonanceGraphic';

interface Props { eyebrow?: string; title: string; lead?: ReactNode; crumbs?: { to?: string; label: string }[]; children?: ReactNode; next?: string }
export function PageHero({ eyebrow, title, lead, crumbs, children, next = 'var(--pearl)' }: Props) {
  return (
    <>
      <section className="page-hero">
        <ResonanceGraphic className="page-hero__art" variant="symphony" />
        <div className="container">
          {crumbs && (
            <nav className="breadcrumbs" aria-label="Хлібні крихти">
              <Link to="/">Головна</Link>
              {crumbs.map((c) => <span key={c.label}> / {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</span>)}
            </nav>
          )}
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
      </section>
      <WaveSeparator from="var(--plum)" to={next} />
    </>
  );
}
