import { useMemo, useState } from 'react';
import { PageHero } from '../components/PageHero';
import { EventCard } from '../components/EventCard';
import { ChronoFilters } from '../components/ChronoFilters';
import { events, eventCategories } from '../data/events';
import { academicYearOf, calendarYearOf, distinct, filterChrono, isArchive, isUpcoming, sortChrono, visibleOnly, type ChronoFilter } from '../utils/chronology';
import { useSeo } from '../hooks/useSeo';
import { SoonBadge } from '../components/DemoNotice';

export default function Events() {
  useSeo('Новини та події — ART EVENTS', 'Афіша, календар, архів концертів, виставок і майстер-класів Одеської школи мистецтв №16.');
  const [filter, setFilter] = useState<ChronoFilter>({});
  const all = useMemo(() => visibleOnly(events), []);
  const filtered = useMemo(() => filterChrono(all, filter), [all, filter]);
  const upcoming = sortChrono(filtered.filter((e) => isUpcoming(e)), 'asc'); // найближчі — першими
  const archive = sortChrono(filtered.filter((e) => isArchive(e) || e.eventStatus === 'cancelled'));

  // Групування архіву за навчальним роком — для «творчого літопису» школи.
  const byYear = archive.reduce<Record<string, typeof archive>>((acc, e) => {
    const k = academicYearOf(e.eventDate) ?? 'Дата уточнюється';
    (acc[k] ??= []).push(e); return acc;
  }, {});

  return (
    <>
      <PageHero eyebrow="ART EVENTS" title="Новини та події" lead="Афіша майбутніх подій і цифровий архів — творчий літопис школи. Події розташовуються за датою проведення, а не за датою публікації." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ChronoFilters value={filter} onChange={setFilter} years={distinct(all.map((e) => calendarYearOf(e.eventDate)))} academicYears={distinct(all.map((e) => academicYearOf(e.eventDate)))} categories={eventCategories} />
          <h2>Афіша</h2>
          {upcoming.length ? <div className="event-grid">{upcoming.map((e) => <EventCard key={e.id} event={e} />)}</div>
            : <div className="tile tile--pearl tile--min"><p>Найближчі події будуть опубліковані тут. Не вигадуємо анонси — афіша наповнюється після підтвердження.</p></div>}
          <h2 style={{ marginTop: 56 }}>Архів</h2>
          {Object.keys(byYear).length === 0 && <p className="muted">За обраними фільтрами архівних матеріалів немає.</p>}
          {Object.entries(byYear).map(([year, list]) => (
            <div key={year} style={{ marginBottom: 32 }}>
              <h3>Навчальний рік {year}</h3>
              <div className="event-grid">{list.map((e) => <EventCard key={e.id} event={e} />)}</div>
            </div>
          ))}
          <div className="tile tile--lavender" style={{ marginTop: 40 }}>
            <span className="eyebrow">Календар і поширення</span>
            <p>Календар місяців та експорт у календар — <SoonBadge /> Поділитися подією можна зі сторінки заходу.</p>
          </div>
        </div>
      </section>
    </>
  );
}
