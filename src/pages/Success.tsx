import { useMemo, useState } from 'react';
import { PageHero } from '../components/PageHero';
import { ChronoFilters } from '../components/ChronoFilters';
import { DemoNotice } from '../components/DemoNotice';
import { achievementCategories, achievements, achievementTemplate as T } from '../data/achievements';
import { directions } from '../data/directions';
import { academicYearOf, calendarYearOf, distinct, filterChrono, formatDate, sortChrono, visibleOnly, type ChronoFilter } from '../utils/chronology';
import { useSeo } from '../hooks/useSeo';

export default function Success() {
  useSeo('ART SUCCESS — досягнення', 'Творчі досягнення учнів та викладачів Одеської школи мистецтв №16.');
  const [filter, setFilter] = useState<ChronoFilter>({});
  const all = useMemo(() => visibleOnly(achievements), []);
  const items = useMemo(() => sortChrono(filterChrono(all, filter)), [all, filter]);
  return (
    <>
      <PageHero eyebrow="ART SUCCESS" title="Творчі досягнення" lead="Конкурси, фестивалі та перемоги учнів і викладачів. Матеріали додаються за будь-який рік." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ChronoFilters value={filter} onChange={setFilter} years={distinct(all.map((i) => calendarYearOf(i.eventDate)))} academicYears={distinct(all.map((i) => academicYearOf(i.eventDate)))} categories={achievementCategories} />
          {items.length > 0 ? (
            <div className="bento">{items.map((a) => (
              <article key={a.id} className="tile tile--pearl c-4">
                <span className="eyebrow">{a.level} · {formatDate(a.eventDate)}</span><h3>{a.contestName}</h3>
                <p><b>{a.result}</b> · {a.nomination}</p>
                <p className="muted">{a.directionId && directions.find((d) => d.id === a.directionId)?.title}{a.teacher && ` · ${a.teacher}`}</p>
                {a.participant && <p>{a.participant}</p>}
              </article>))}
            </div>
          ) : (
            <>
              <DemoNotice>Підтверджені досягнення ще не додано — нічого не вигадуємо. Нижче показано лише структуру картки.</DemoNotice>
              <div className="bento">
                <article className="tile tile--pearl c-6 template-card" aria-label="Шаблон картки досягнення"><span className="badge badge--demo">Шаблон</span>
                  <h3>{T.contestName}</h3>
                  <dl className="dl"><dt>Дата</dt><dd>{T.date}</dd><dt>Рівень</dt><dd>{T.level}</dd><dt>Номінація</dt><dd>{T.nomination}</dd><dt>Результат</dt><dd>{T.result}</dd><dt>Напрям</dt><dd>{T.direction}</dd><dt>Викладач</dt><dd>{T.teacher}</dd><dt>Учасник</dt><dd>{T.participant}</dd></dl>
                </article>
                <article className="tile tile--lavender c-6"><span className="eyebrow">Фільтри</span><p>Фільтрація за роком, навчальним роком, категорією вже працює. Фільтри за напрямом і викладачем підключаться, коли з’являться дані.</p></article>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
