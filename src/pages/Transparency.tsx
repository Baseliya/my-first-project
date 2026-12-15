import { PageHero } from '../components/PageHero';
import { transparencyCategories } from '../data/transparency';
import { useSeo } from '../hooks/useSeo';

export default function Transparency() {
  useSeo('Прозорість та інформаційна відкритість', 'Офіційні документи, освітні програми, фінансова інформація та правила прийому Одеської школи мистецтв №16.');
  return (
    <>
      <PageHero eyebrow="Відкритість" title="Прозорість та інформаційна відкритість" lead="Матеріали, що підлягають оприлюдненню. Фактичний перелік і документи будуть додані після перевірки." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container bento">
          {transparencyCategories.map((c, i) => (
            <article key={c} className={`tile c-4 tile--min ${i % 2 ? 'tile--lavender' : 'tile--pearl'}`}><h3>{c}</h3><p className="muted">Документи буде додано після перевірки.</p></article>))}
        </div>
      </section>
    </>
  );
}
