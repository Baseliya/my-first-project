import { PageHero } from '../components/PageHero';
import { Mascot } from '../components/Mascot';
import { PearlOrb } from '../components/PearlOrb';
import { SoonBadge } from '../components/DemoNotice';
import { artySections, artyStories, mascotAssets, mascotQuote } from '../data/mascot';
import { pearls } from '../data/pearls';
import { formatDate, sortChrono, visibleOnly } from '../utils/chronology';
import { useSeo } from '../hooks/useSeo';

export default function ArtyWorld() {
  useSeo('ARTY WORLD — Арті, маскот школи', 'Знайомство з Арті — одеською чайкою, провідником у світ творчості.');
  const stories = sortChrono(visibleOnly(artyStories));
  return (
    <>
      <PageHero eyebrow="ARTY WORLD" title="Арті — твій провідник" lead={`«${mascotQuote}»`} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container bento">
          <div id="meet" className="tile tile--plum c-6 r-2"><Mascot asset={mascotAssets.main} say="Вмикай уяву! Полетіли!" className="mascot--inline" /></div>
          <article className="tile tile--pearl c-6"><span className="eyebrow">Характер</span>
            <p>Одеська чайка з білим перлинним оперенням, одним фіолетовим і одним салатовим оком. Дружній, артистичний, допитливий. Фіолетовий берет «ART SPACE 16», шарфик у фіолетово-салатових кольорах і брошка зі скрипковим ключем.</p></article>
          <article className="tile tile--lavender c-6"><span className="eyebrow">Озвучка</span><p>Українська озвучка підключається у <code>data/mascot.ts</code> і ніколи не запускається автоматично.</p>{!mascotAssets.voiceGreeting && <SoonBadge />}</article>
          <figure className="tile tile--plum c-6"><img src={(mascotAssets.posesSheet as { src: string }).src} alt={(mascotAssets.posesSheet as { alt: string }).alt} loading="lazy" style={{ borderRadius: 18 }} /><figcaption className="eyebrow" style={{ marginTop: 10 }}>Бібліотека поз</figcaption></figure>
          <figure className="tile tile--pearl c-6"><img src={(mascotAssets.emotionsSheet as { src: string }).src} alt={(mascotAssets.emotionsSheet as { alt: string }).alt} loading="lazy" style={{ borderRadius: 18 }} /><figcaption className="eyebrow" style={{ marginTop: 10 }}>Емоції персонажа</figcaption></figure>
        </div>
        <div className="container" style={{ marginTop: 48 }}>
          <h2>Світ Арті</h2>
          <div className="bento">
            {artySections.map((s) => (
              <article key={s.id} id={s.id} className={`tile c-4 tile--min ${s.ready ? 'tile--lime' : 'tile--pearl'}`}>
                <div className="tile__top">{s.ready ? <span className="badge">Доступно</span> : <SoonBadge />}</div><h3>{s.title}</h3><p>{s.text}</p>
              </article>))}
          </div>
          <h2 style={{ marginTop: 48 }}>Перлини мистецтва</h2>
          <div className="pearl-row pearl-row--lg">{pearls.map((p) => <figure key={p.id} className="pearl-card"><PearlOrb pearl={p} size={96} /><figcaption><b>{p.name}</b><span>{p.meaning}</span></figcaption></figure>)}</div>
          <p className="muted">Символічні нагороди — не оцінка здібностей. У майбутньому: освітні ігри, квести, електронні дипломи та особисті кабінети.</p>
          {stories.length > 0 && (<><h2>Пригоди Арті</h2><ul>{stories.map((s) => <li key={s.id}>{formatDate(s.eventDate)} — {s.title}</li>)}</ul></>)}
        </div>
      </section>
    </>
  );
}
