import { useMemo, useState } from 'react';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { Lightbox } from '../components/Lightbox';
import { ChronoFilters } from '../components/ChronoFilters';
import { DemoNotice, SoonBadge } from '../components/DemoNotice';
import { galleryItems, gallerySections } from '../data/gallery';
import { academicYearOf, calendarYearOf, distinct, filterChrono, formatDate, sortChrono, visibleOnly, type ChronoFilter } from '../utils/chronology';
import { useSeo } from '../hooks/useSeo';

export default function Gallery() {
  useSeo('ART GALLERY — галерея творчості', 'Художні роботи, музичні виступи, фоторепортажі та персональні виставки учнів Одеської школи мистецтв №16.');
  const [section, setSection] = useState<string>('all');
  const [filter, setFilter] = useState<ChronoFilter>({});
  const [open, setOpen] = useState<number | null>(null);

  const all = useMemo(() => visibleOnly(galleryItems), []);
  const items = useMemo(() => sortChrono(filterChrono(all.filter((i) => section === 'all' || i.section === section), filter)), [all, section, filter]);
  const needsConsent = items.some((i) => !i.image.consentConfirmed);

  return (
    <>
      <PageHero eyebrow="ART GALLERY" title="Галерея творчості" lead="Роботи, виступи та історії з життя школи. Галерея поповнюється — у тому числі матеріалами за попередні роки." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="tabs" role="tablist" aria-label="Розділи галереї">
            <button role="tab" aria-selected={section === 'all'} onClick={() => setSection('all')}>Усі</button>
            {gallerySections.map((s) => <button key={s.id} role="tab" aria-selected={section === s.id} onClick={() => setSection(s.id)}>{s.title}</button>)}
          </div>
          {section === 'virtual' ? (
            <div className="tile tile--lavender tile--min" style={{ marginTop: 20 }}><SoonBadge /><h3>VIRTUAL GALLERY</h3><p>Тривимірний виставковий простір — у планах розвитку. Зараз це не реалізовано.</p></div>
          ) : (
            <>
              <ChronoFilters value={filter} onChange={setFilter}
                years={distinct(all.map((i) => calendarYearOf(i.eventDate)))} academicYears={distinct(all.map((i) => academicYearOf(i.eventDate)))} categories={distinct(all.map((i) => i.category))} />
              {needsConsent && <DemoNotice>Фотографії дітей показано для демонстрації. Перед публічним розміщенням потрібно підтвердити дозволи (див. README, поле <code>consentConfirmed</code>).</DemoNotice>}
              <div className="masonry">
                {items.map((it, i) => (
                  <button key={it.id} className="masonry__item" onClick={() => setOpen(i)} aria-label={`Відкрити: ${it.title}`}>
                    <Photo media={it.image} />
                    <span className="masonry__cap"><b>{it.title}</b><small>{it.category} · {formatDate(it.eventDate)}</small></span>
                  </button>
                ))}
              </div>
              {items.length === 0 && <p className="muted">За обраними фільтрами матеріалів поки немає.</p>}
              <div className="tile tile--pearl" style={{ marginTop: 28 }}>
                <p style={{ margin: 0 }}><b>PERSONAL EXHIBITION</b> та <b>ART EXHIBITION</b> очікують на наповнення: додайте записи у <code>src/data/gallery.ts</code> — вони автоматично потраплять у правильний хронологічний порядок.</p>
              </div>
            </>
          )}
        </div>
      </section>
      {open !== null && items[open] && <Lightbox items={items.map((i) => ({ media: i.image, title: i.title, description: i.description }))} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
