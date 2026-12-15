import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PearlOrb } from '../components/PearlOrb';
import { directions } from '../data/directions';
import { getPearlByDirection } from '../data/pearls';
import { useSeo } from '../hooks/useSeo';

export default function Directions() {
  useSeo('Напрями навчання', 'Шість напрямів Одеської школи мистецтв №16: фортепіано, гітара, укулеле, баян та акордеон, сольний спів, образотворче мистецтво.');
  const groups = [
    { id: 'music', title: 'Музичне мистецтво', items: directions.filter((d) => d.group === 'music') },
    { id: 'visual', title: 'Образотворче мистецтво', items: directions.filter((d) => d.group === 'visual') },
  ];
  return (
    <>
      <PageHero eyebrow="Освіта" title="Напрями навчання" lead="Обирайте за інтересом дитини. Не впевнені — пройдіть ART DISCOVERY або запишіться на консультацію." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {groups.map((g) => (
            <div key={g.id} id={g.id} style={{ marginBottom: 56, scrollMarginTop: 100 }}>
              <h2>{g.title}</h2>
              <div className="bento">
                {g.items.map((d) => (
                  <Link key={d.id} to={`/directions/${d.slug}`} className={`tile tile--${d.accent === 'pearl' ? 'pearl' : d.accent} c-4 tile--min`}>
                    <div className="tile__top"><PearlOrb pearl={getPearlByDirection(d.id)} size={64} /></div>
                    <h3>{d.title}</h3><p>{d.tagline}</p>
                    {d.minAge && <span className="badge" style={{ alignSelf: 'flex-start' }}>з повних {d.minAge} років</span>}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
