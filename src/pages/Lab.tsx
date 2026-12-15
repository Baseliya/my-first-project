import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { LissajousLab } from '../components/LissajousLab';
import { SoonBadge } from '../components/DemoNotice';
import { labFilterPlan, labModules } from '../data/lab';
import { useSeo } from '../hooks/useSeo';

export default function Lab() {
  useSeo('ART LAB — грай, досліджуй, створюй', 'Інтерактивна лабораторія мистецтва: гармонограф, фігури Ліссажу, музична й візуальна лабораторії.');
  return (
    <>
      <PageHero eyebrow="ART LAB" title="Грай. Досліджуй. Створюй" lead="Модульна лабораторія мистецтва. У першій версії працює генератор фігур Ліссажу; інші модулі позначені як майбутні можливості." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="bento">
            {labModules.map((m) => (
              <article key={m.id} className={`tile c-6 tile--min ${m.status === 'live' ? 'tile--lime' : 'tile--pearl'}`}>
                <div className="tile__top"><span className="eyebrow">{m.title}</span>{m.status === 'live' ? <span className="badge badge--lime">Працює</span> : <SoonBadge />}</div>
                <p>{m.desc}</p>
                <p className="muted" style={{ fontSize: '.85rem' }}>{m.topics.join(' · ')}</p>
              </article>
            ))}
          </div>
          <Link to="/lab/games" className="tile tile--lime lab-cta" style={{ marginTop: 18 }}>
            <span className="eyebrow">ART LAB · ІГРИ</span><h2 style={{ margin: '4px 0' }}>Навчальні ігри та завдання</h2>
            <p>Вікторини, аудіовікторини, музична пам’ять, ритм, кольори й творчі квести. Проходьте ігри та збирайте «Перлини мистецтва».</p></Link>
          <h2 id="harmony" style={{ marginTop: 56 }}>HARMONY LAB: фігури Ліссажу</h2>
          <p className="lead">Змінюйте співвідношення частот і фазу: так виглядають два коливання, що звучать разом. Прості співвідношення (1:2, 2:3, 3:4) дають гармонійні візерунки — як консонанси в музиці.</p>
          <LissajousLab />
          <p className="muted" style={{ marginTop: 32 }}>Планується фільтрація завдань за: {labFilterPlan.join(', ')}.</p>
        </div>
      </section>
    </>
  );
}
