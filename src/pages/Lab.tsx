import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { SoonBadge } from '../components/DemoNotice';
import { labFilterPlan, labModules } from '../data/lab';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';

export default function Lab() {
  useSeo('ART LAB — грай, досліджуй, створюй', 'Інтерактивна лабораторія мистецтва: навчальні ігри та завдання з музики й образотворчого мистецтва.');
  return (
    <>
      <PageHero eyebrow="ART LAB" title="Грай. Досліджуй. Створюй" lead={site.demoGamesEnabled ? 'Навчальні ігри та завдання з музики й образотворчого мистецтва. Інші модулі лабораторії позначені як майбутні можливості.' : 'Лабораторія мистецтва для дітей. Навчальні ігри та завдання з’являться тут найближчим часом.'} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {site.demoGamesEnabled && (          <Link to="/lab/games" className="tile tile--lime lab-cta" style={{ marginBottom: 18 }}>
              <span className="eyebrow">ART LAB · ІГРИ</span><h2 style={{ margin: '4px 0' }}>Навчальні ігри та завдання</h2>
              <p>Вікторини, аудіовікторини, музична пам’ять, ритм, кольори й творчі квести. Проходьте ігри та збирайте «Перлини мистецтва».</p></Link>)}
          <div className="bento">
            {labModules.map((m) => (
              <article key={m.id} className={`tile c-6 tile--min ${m.status === 'live' ? 'tile--lime' : 'tile--pearl'}`}>
                <div className="tile__top"><span className="eyebrow">{m.title}</span>{m.status === 'live' ? <span className="badge badge--lime">Працює</span> : <SoonBadge />}</div>
                <p>{m.desc}</p>
                <p className="muted" style={{ fontSize: '.85rem' }}>{m.topics.join(' · ')}</p>
              </article>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 32 }}>Планується фільтрація завдань за: {labFilterPlan.join(', ')}.</p>
        </div>
      </section>
    </>
  );
}
