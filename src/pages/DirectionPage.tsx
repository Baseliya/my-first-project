import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PearlOrb } from '../components/PearlOrb';
import { Photo } from '../components/Photo';
import { Faq } from '../components/Faq';
import { SoonBadge } from '../components/DemoNotice';
import { getDirection } from '../data/directions';
import { getPearlByDirection } from '../data/pearls';
import { teachers, staffOrder } from '../data/teachers';
import { useSeo } from '../hooks/useSeo';
import NotFound from './NotFound';

export default function DirectionPage() {
  const { slug } = useParams();
  const d = getDirection(slug);
  useSeo(d ? `${d.title} — напрям навчання` : 'Напрям не знайдено', d?.intro);
  if (!d) return <NotFound />;
  const pearl = getPearlByDirection(d.id);
  const order = staffOrder[d.id] ?? [];
  const staff = teachers.filter((t) => !t.isTemplate && t.directionIds.includes(d.id))
    .sort((a, b) => (order.indexOf(a.slug) + 1 || 99) - (order.indexOf(b.slug) + 1 || 99));
  const staffTitle = d.id === 'piano' ? 'Викладачі та концертмейстери' : 'Викладачі';
  return (
    <>
      <PageHero eyebrow={d.group === 'music' ? 'Музичне мистецтво' : 'Образотворче мистецтво'} title={d.title} lead={d.tagline}
        crumbs={[{ to: '/directions', label: 'Напрями навчання' }, { label: d.title }]}>
        <div className="hero__cta" style={{ marginTop: 20 }}>
          <Link className="btn btn--lime" to={`/admission?direction=${d.id}#consultation`}>Записатися на консультацію</Link>
          <Link className="btn btn--ghost" to="/discovery">Пройти ART DISCOVERY</Link>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container cols cols--side">
          <div className="prose">
            <h2>Про напрям</h2><p className="lead">{d.intro}</p>
            <h2>Чого навчаються діти</h2><ul>{d.learn.map((x) => <li key={x}>{x}</li>)}</ul>
            <h2>Умови вступу</h2>
            <p><b>{d.ageNote}</b></p>
            <ul>{d.admission.map((x) => <li key={x}>{x}</li>)}</ul>
            <p><Link to="/admission#terms">Умови вступу до школи</Link></p>
            <h2>Освітня програма</h2><p>{d.program}</p>
            <h2>{staffTitle}</h2>
            {staff.length ? <ul>{staff.map((t) => <li key={t.slug}><Link to={`/about/teachers/${t.slug}`}><b>{t.name}</b></Link>{d.id === 'piano' && t.position && <><br /><span className="muted">{t.position}</span></>}</li>)}</ul>
              : <p className="muted">Інформація про викладачів напряму буде додана після підтвердження. <Link to="/about/teachers/shablon">Приклад шаблону сторінки викладача</Link>.</p>}
          </div>
          <aside>
            <div className="tile tile--plum" style={{ alignItems: 'center', textAlign: 'center' }}>
              <PearlOrb pearl={pearl} size={168} art /><h3>{pearl.name}</h3><p>{pearl.meaning}</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2>Фотографії, відео та приклади творчості</h2>
          <div className="bento">
            {d.photos.length ? d.photos.map((p) => <figure key={p.src} className="tile tile--natural c-4"><Photo media={p} /></figure>)
              : <div className="c-4 tile tile--natural"><Photo kind={d.group === 'music' ? 'music' : 'art'} fallbackLabel="Тут будуть фотографії напряму" /></div>}
            <div className="tile tile--pearl c-4 tile--min"><span className="eyebrow">Відео</span><p>Відео буде додано.</p><SoonBadge /></div>
            <div className="tile tile--pearl c-4 tile--min"><span className="eyebrow">Приклади творчості</span><p>{d.examples.length ? '' : 'Роботи й виступи учнів будуть додані.'}</p><SoonBadge /></div>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow"><h2>Часті запитання</h2><Faq items={d.faq} /></div>
      </section>
    </>
  );
}
