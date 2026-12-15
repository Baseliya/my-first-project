import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import type { ReactNode } from 'react';
import { site } from '../data/site';
import { media } from '../data/media';
import { directions } from '../data/directions';
import { pearls } from '../data/pearls';
import { events } from '../data/events';
import { mascotAssets, mascotQuote } from '../data/mascot';
import { formatDate, formatTime, isUpcoming, sortChrono, visibleOnly, effectiveStatus, STATUS_LABEL } from '../utils/chronology';
import { ResonanceGraphic, WaveSeparator } from '../components/ResonanceGraphic';
import { PearlOrb } from '../components/PearlOrb';
import { Photo } from '../components/Photo';
import { TileIcon, type IconName } from '../components/TileIcon';
import { useSeo } from '../hooks/useSeo';

const Arrow = () => <span className="tile__arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>;
function Tile({ to, cls, icon, eyebrow, title, children }: { to: string; cls: string; icon: IconName; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <Link to={to} className={`tile ${cls}`}>
      <Arrow />
      <TileIcon name={icon} />
      <span className="eyebrow">{eyebrow}</span>
      <h3>{title}</h3>
      {children}
    </Link>
  );
}

export default function Home() {
  useSeo('ART SPACE 16 — Одеська школа мистецтв №16', 'Мистецтво формує майбутнє. Простір, де народжується натхнення, розкривається індивідуальність та починається творча історія кожної дитини.', '/images/school/poster-vid-mykolaya-do-rizdva.webp');

  const published = visibleOnly(events);
  const pinned = sortChrono(published.filter((e) => e.pinned))[0] ?? sortChrono(published)[0];
  const upcoming = sortChrono(published.filter((e) => isUpcoming(e)), 'asc');
  const pinnedStatus = pinned ? effectiveStatus(pinned) : null;
  const pinnedTime = pinned?.eventDate ? formatTime(pinned.eventDate) : null;

  return (
    <>
      <section className="hero">
        <div className="hero__photo"><img src={media.heroReference.src} alt={media.heroReference.alt} width="1035" height="1280" fetchPriority="high" /></div>
        <div className="hero__floor" aria-hidden="true" />
        <ResonanceGraphic className="hero__art" variant="symphony" />
        <div className="container hero__in">
          <div className="hero__text">
            <p className="hero__school"><img src={site.logo.src} alt="" /> <span>{site.officialName}</span></p>
            <h1>Мистецтво формує майбутнє.</h1>
            <p className="hero__slogan">Art Shapes the Future</p>
            <p className="lead">Простір, де народжується натхнення, розкривається індивідуальність та починається творча історія кожної дитини.</p>
            <div className="hero__cta">
              <Link to="/discovery" className="btn btn--lime">Знайти свій творчий напрям</Link>
              <Link to="/tour" className="btn btn--ghost">Познайомитися зі школою</Link>
            </div>
            <nav className="hero__dirs" aria-label="Напрями навчання"><span>Напрями:</span>{directions.map((d) => <Link key={d.id} to={`/directions/${d.slug}`}>{d.title}</Link>)}</nav>
            <p className="hero__brand">{site.brand}</p>
          </div>
        </div>
        <Link to="/discovery" className="hero__pearls" aria-label="ART DISCOVERY: пройти тест і знайти свою перлину мистецтва">
          <span className="eyebrow">ART DISCOVERY</span>
          <b>8 запитань — і ви знайдете свою перлину мистецтва <ArrowUpRight size={18} aria-hidden="true" /></b>
          <span className="hero__orbs" aria-hidden="true">{pearls.map((p) => <PearlOrb key={p.id} pearl={p} size={32} />)}</span>
        </Link>
        <div className="hero__arty"><img src={mascotAssets.main.kind === 'image' ? mascotAssets.main.src : ''} alt="Арті — маскот школи" loading="eager" /></div>
      </section>
      <WaveSeparator from="#E8E8D6" to="var(--pearl)" />

      <section className="home-bento" aria-label="ART BENTO">
        <div className="container bento">
          {/* Ряд 1 */}
          <Link to="/discovery" className="tile tile--plum c-8 m-full tile--discovery">
            <Arrow />
            <div className="discovery__txt">
              <span className="badge badge--lime">ART DISCOVERY · 2–3 хв</span>
              <h2>Відкрий творчий світ своєї дитини</h2>
              <p>Вісім запитань для дітей і батьків — і ви дізнаєтеся, з якого напряму почати. Без реєстрації.</p>
              <span className="btn btn--lime">Розпочати творчу подорож</span>
            </div>
            <div className="orbs" aria-hidden="true">{pearls.map((p) => <PearlOrb key={p.id} pearl={p} size={64} />)}</div>
          </Link>
          <Tile to="/directions#music" cls="tile--lavender c-4 m-half" icon="music" eyebrow="MUSIC" title="Музичне мистецтво"><p>Фортепіано, гітара, укулеле, баян і акордеон, сольний спів.</p><div className="tile__pearls" aria-hidden="true">{pearls.filter((p) => p.directionId !== 'visual').map((p) => <PearlOrb key={p.id} pearl={p} size={52} />)}</div></Tile>

          {/* Ряд 2–3 */}
          <Link to="/tour" className="tile tile--photo c-5 r-2 m-full tile--tour" aria-label="ART TOUR — знайомство зі школою">
            <Photo media={media.corridorStand} position="center 30%" />
            <div className="tile__cap"><span className="eyebrow">ART TOUR</span><h3>Простір, що надихає</h3><p>Коридори, зали, класи та майстерні школи.</p></div>
          </Link>
          <Tile to="/directions/visual-art" cls="tile--rose c-3 m-half" icon="visual" eyebrow="VISUAL ART" title="Образотворче мистецтво"><p>Створюй власний світ у кольорах.</p></Tile>
          <Tile to="/lab" cls="tile--pearl c-4 m-half tile--lab" icon="lab" eyebrow="ART LAB" title="Грай. Досліджуй. Створюй"><ResonanceGraphic className="tile__deco" variant="symphony" /><p>Інтерактивна лабораторія.</p></Tile>
          {pinned && (
            <Link to={`/events/${pinned.id}`} className="tile tile--sand c-7 m-full tile--event" aria-label={`Подія: ${pinned.title}`}>
              <Arrow />
              <Photo media={pinned.poster} className="tile--event__poster" fallbackLabel="Афіша" />
              <div>
                <TileIcon name="events" />
                <span className="eyebrow">ART EVENTS · закріплено</span>
                <span className="badge">{pinnedStatus && STATUS_LABEL[pinnedStatus]}</span>
                <h3 style={{ marginTop: '.4em' }}>{pinned.title}</h3>
                <p><CalendarDays size={15} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px' }} /> {formatDate(pinned.eventDate)}{pinnedTime && `, ${pinnedTime}`}</p>
                <p className="muted">{pinned.place}{upcoming.length === 0 && ' · Найближчі події з’являться в афіші.'}</p>
              </div>
            </Link>
          )}

          {/* Ряд 4 */}
          <Link to="/gallery" className="tile tile--gallery c-4 m-full" aria-label="ART GALLERY — галерея творчості">
            <Arrow />
            <Photo media={media.festiveGroup} className="tile--gallery__img" />
            <div className="tile--gallery__cap"><TileIcon name="gallery" /><div><span className="eyebrow">ART GALLERY</span><h3>Галерея творчості</h3></div></div>
          </Link>
          <Tile to="/success" cls="tile--lime c-2 m-half tile--split" icon="success" eyebrow="ART SUCCESS" title="Досягнення" />
          <Tile to="/parents" cls="tile--lavender c-3 m-half tile--split" icon="parents" eyebrow="PARENTS" title="Батькам"><p>Навчальний рік, документи, запитання.</p></Tile>
          <Link to="/arty" className="tile tile--plum c-3 m-full tile--arty">
            <Arrow />
            <img src={mascotAssets.main.kind === 'image' ? mascotAssets.main.src : ''} alt="Арті" loading="lazy" />
            <div><span className="eyebrow">ARTY WORLD</span><h3>Знайомтесь: Арті</h3><p>«{mascotQuote.split('.')[0]}.»</p></div>
          </Link>

          {/* Ряд 5 */}
          <div className="tile tile--plum c-8 m-full tile--admission">
            <div>
              <span className="eyebrow">ADMISSION</span>
              <h2>Почни свою творчу історію</h2>
              <p>Обрати напрям, записатися на консультацію, познайомитися зі школою, дізнатися про умови та подати документи.</p>
            </div>
            <div className="hero__cta"><Link to="/admission#consultation" className="btn btn--lime">Записатися на консультацію</Link><Link to="/admission" className="btn btn--ghost">Як вступити</Link></div>
          </div>
          <Tile to="/contacts" cls="tile--pearl c-4 m-half tile--wide-m tile--split" icon="contacts" eyebrow="CONTACTS" title="Контакти"><p>{site.address}</p></Tile>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container">
          <h2 className="center">Шість напрямів — шість перлин</h2>
          <div className="dir-strip">
            {directions.map((d) => {
              const p = pearls.find((x) => x.directionId === d.id)!;
              return <Link key={d.id} to={`/directions/${d.slug}`} className="dir-chip"><PearlOrb pearl={p} size={64} /><b>{d.title}</b><span>{p.name}</span></Link>;
            })}
          </div>
        </div>
      </section>
    </>
  );
}
