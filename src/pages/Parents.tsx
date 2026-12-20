import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Faq } from '../components/Faq';
import { SoonBadge } from '../components/DemoNotice';
import { DEMO_SECTIONS } from '../data/demoFlag';
import { academicYears, currentYear, parentFaq, parentSections } from '../data/parents';
import { useSeo } from '../hooks/useSeo';

const short = (iso: string) => iso.slice(8, 10) + '.' + iso.slice(5, 7) + '.' + iso.slice(0, 4);

export default function Parents() {
  useSeo('Батькам', 'Структура навчального року, освітні програми, документи та відповіді на запитання для батьків Одеської школи мистецтв №16.');
  const year = academicYears.find((y) => y.id === currentYear)!;
  return (
    <>
      <PageHero eyebrow="PARENTS" title="Батькам" lead="Практична інформація про навчальний рік, документи та вступ.">
        {DEMO_SECTIONS && <div className="hero__cta" style={{ marginTop: 16 }}><Link to="/cabinet" className="btn btn--lime"><Lock size={16} /> Особистий кабінет</Link><span className="badge badge--demo" style={{ alignSelf: 'center' }}>Демо-прототип</span></div>}
      </PageHero>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="bento">
            <article id="year" className="tile tile--plum c-8">
              <span className="eyebrow">Структура навчального року {year.id}</span>
              <div className="cols cols--2">
                <div><h3>Семестри</h3><ul className="plain">{year.semesters.map((s) => <li key={s.label}><b>{s.label}:</b> {short(s.from)}–{short(s.to)}</li>)}</ul></div>
                <div><h3>Канікули</h3><ul className="plain">{year.breaks.map((s) => <li key={s.label}><b>{s.label}:</b> {short(s.from)}–{short(s.to)}</li>)}</ul></div>
              </div>
              <p className="muted" style={{ fontSize: '.8rem' }}>Дати можна змінити у <code>src/data/parents.ts</code> — додайте наступний навчальний рік окремим записом.</p>
            </article>
            <article className="tile tile--lime c-4"><span className="eyebrow">З чого почати</span><p>Пройдіть ART DISCOVERY, а потім запишіться на консультацію.</p><Link to="/discovery" className="btn btn--plum btn--sm" style={{ alignSelf: 'flex-start' }}>ART DISCOVERY</Link></article>
          </div>
          <h2 style={{ marginTop: 48 }}>Розділи</h2>
          <div className="bento">
            {parentSections.filter((s) => s.id !== 'year' && s.id !== 'faq').map((s) => (
              <article key={s.id} id={s.id} className={`tile c-4 tile--min ${s.status === 'future' ? 'tile--lavender' : 'tile--pearl'}`}>
                <div className="tile__top">{s.status === 'ready' ? <span className="badge badge--lime">Доступно</span> : s.status === 'future' ? <SoonBadge /> : <span className="badge badge--soon">Буде додано</span>}</div>
                <h3>{s.title}</h3>
                {'note' in s && s.note ? <p>{s.note}</p> : s.id === 'feedback' ? <p><Link to="/contacts">Контакти школи</Link> · <Link to="/admission#consultation">форма консультації</Link></p> : <p className="muted">Розділ наповнюється після підтвердження матеріалів школою. Документи — у «<Link to="/transparency">Прозорості та інформаційній відкритості</Link>».</p>}
              </article>
            ))}
          </div>
          <h2 id="faq" style={{ marginTop: 48 }}>Часті запитання</h2>
          <div className="container--narrow" style={{ margin: 0 }}><Faq items={parentFaq} /></div>
        </div>
      </section>
    </>
  );
}
