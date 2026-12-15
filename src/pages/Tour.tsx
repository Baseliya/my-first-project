import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { SoonBadge } from '../components/DemoNotice';
import { media } from '../data/media';
import { useSeo } from '../hooks/useSeo';
import type { MediaRef } from '../data/types';

// Локації ART TOUR. Додайте фото/відео/панораму в поле media — реальні, не згенеровані.
const locations: { id: string; title: string; media?: MediaRef; text: string }[] = [
  { id: 'entrance', title: 'Вхід до школи', text: 'Фотографію входу буде додано.' },
  { id: 'corridors', title: 'Коридори', media: media.corridorStand, text: 'Настінний стенд у формі нотного стану та світлі зони відпочинку.' },
  { id: 'bord', title: 'Бордова концертна зала', text: 'Тут відбуваються концерти школи, зокрема «Від Миколая до Різдва». Фотографію зали буде додано.' },
  { id: 'music', title: 'Музичні класи', text: 'Фотографії класів буде додано.' },
  { id: 'art', title: 'Художні майстерні', text: 'Фотографії майстерень буде додано.' },
];

export default function Tour() {
  useSeo('ART TOUR — простір, що надихає', 'Знайомство з Одеською школою мистецтв №16: коридори, концертна зала, музичні класи й художні майстерні.');
  return (
    <>
      <PageHero eyebrow="ART TOUR" title="Простір, що надихає" lead="Знайомство зі школою. Показуємо лише справжні фотографії; інші локації з’являться, щойно будуть додані оригінальні матеріали." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container bento">
          {locations.map((l, i) => (
            <article key={l.id} className={`tile ${l.media ? 'tile--photo' : 'tile--pearl'} ${i === 1 ? 'c-6 r-2' : 'c-3'}`} style={{ minHeight: i === 1 ? 460 : 0 }}>
              {l.media ? (<><Photo media={l.media} position="center 35%" /><div className="tile__cap"><span className="eyebrow">Локація</span><h3>{l.title}</h3><p>{l.text}</p></div></>)
                : (<><SoonBadge /><h3 style={{ marginTop: 6 }}>{l.title}</h3><p className="muted">{l.text}</p></>)}
            </article>
          ))}
          <div className="tile tile--plum c-12"><span className="eyebrow">Далі</span><h3>Відео, панорами 360° та екскурсія з Арті</h3><p>Місце для відео та панорам передбачене. Інтерактивну екскурсію з Арті заплановано — зараз вона не реалізована.</p></div>
        </div>
        <div className="container center" style={{ marginTop: 32 }}><Link to="/admission#consultation" className="btn btn--plum">Записатися на консультацію</Link></div>
      </section>
    </>
  );
}
