import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import type { ReactNode } from 'react';
import { site } from '../data/site';
import { media } from '../data/media';
import { directions } from '../data/directions';
import { pearls } from '../data/pearls';
import { events } from '../data/events';
import { mascotAssets } from '../data/mascot';
import { formatDate, formatTime, isUpcoming, sortChrono, visibleOnly, effectiveStatus, STATUS_LABEL } from '../utils/chronology';
import { ResonanceGraphic, WaveSeparator } from '../components/ResonanceGraphic';
import { Mascot } from '../components/Mascot';
import { PearlOrb } from '../components/PearlOrb';
import { Photo } from '../components/Photo';
import { useSeo } from '../hooks/useSeo';

const Arrow = () => <span className="tile__arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>;
function Tile({ to, cls, children, label }: { to: string; cls: string; children: ReactNode; label?: string }) {
  return <Link to={to} className={`tile ${cls}`} aria-label={label}>{children}</Link>;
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
        <ResonanceGraphic className="hero__art" />
        <div className="container hero__in">
          <div className="hero__text">
            <span className="eyebrow">{site.officialName}</span>
            <h1>{site.brand}</h1>
            <p className="hero__slogan">{site.slogan}</p>
            <p className="lead">Простір, де народжується натхнення, розкривається індивідуальність та починається творча історія кожної дитини.</p>
            <div className="hero__cta">
              <Link to="/discovery" className="btn btn--lime">Знайти свій творчий напрям</Link>
              <Link to="/tour" className="btn btn--ghost">Познайомитися зі школою</Link>
            </div>
          </div>
          <Mascot asset={mascotAssets.main} say={null} className="mascot--hero" />
        </div>
      </section>
      <WaveSeparator from="var(--plum)" to="var(--pearl)" />

      <section className="section" style={{ paddingTop: 0 }} aria-label="ART BENTO">
        <div className="container bento">
          {/* ART DISCOVERY */}
          <Tile to="/discovery" cls="tile--plum c-8 r-2 tile--discovery" label="ART DISCOVERY — розпочати творчу подорож">
            <div className="tile__top"><span className="badge badge--lime">ART DISCOVERY · 2–3 хвилини</span><Arrow /></div>
            <div className="orbs" aria-hidden="true">{pearls.map((p) => <PearlOrb key={p.id} pearl={p} size={74} />)}</div>
            <h2>Відкрий творчий світ своєї дитини</h2>
            <p className="lead">Вісім запитань для дітей і батьків — і ви дізнаєтеся, який напрям може стати першим кроком. Без реєстрації.</p>
            <span className="btn btn--lime" style={{ alignSelf: 'flex-start' }}>Розпочати творчу подорож</span>
          </Tile>

          <Tile to="/directions#music" cls="tile--lavender c-4 tile--min">
            <div className="tile__top"><span className="eyebrow">MUSIC</span><Arrow /></div>
            <h3>Музичне мистецтво</h3><p>Фортепіано, гітара, укулеле, баян і акордеон, сольний спів.</p>
          </Tile>
          <Tile to="/directions/visual-art" cls="tile--rose c-4 tile--min">
            <div className="tile__top"><span className="eyebrow">VISUAL ART</span><Arrow /></div>
            <h3>Образотворче мистецтво</h3><p>Створюй власний світ у кольорах.</p>
          </Tile>

          {/* ART TOUR */}
          <Tile to="/tour" cls="tile--photo c-8" label="ART TOUR — знайомство зі школою">
            <Photo media={media.corridorStand} position="center 40%" />
            <div className="tile__cap"><span className="eyebrow">ART TOUR</span><h3>Простір, що надихає</h3><p>Знайомство зі школою: коридори, зали, класи та майстерні.</p></div>
          </Tile>
          <Tile to="/lab" cls="tile--pearl c-4 tile--lab">
            <div className="tile__top"><span className="eyebrow">ART LAB</span><Arrow /></div>
            <ResonanceGraphic className="tile__deco tile__deco--lab" variant="symphony" />
            <h3>Грай. Досліджуй. Створюй</h3><p>Інтерактивна лабораторія мистецтва.</p>
          </Tile>

          {/* EVENTS */}
          {pinned && (
            <Tile to={`/events/${pinned.id}`} cls="tile--sand c-5 tile--event" label={`Подія: ${pinned.title}`}>
              <div className="tile__top"><span className="eyebrow">ART EVENTS · закріплено</span><Arrow /></div>
              <div className="tile--event__row">
                <Photo media={pinned.poster} className="tile--event__poster" position="top" />
                <div>
                  <span className="badge">{pinnedStatus && STATUS_LABEL[pinnedStatus]}</span>
                  <h3 style={{ marginTop: '.5em' }}>{pinned.title}</h3>
                  <p><CalendarDays size={16} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-3px' }} /> {formatDate(pinned.eventDate)}{pinnedTime && `, ${pinnedTime}`}</p>
                  <p className="muted">{pinned.place}</p>
                </div>
              </div>
              {upcoming.length === 0 && <p className="muted" style={{ marginTop: 12, fontSize: '.85rem' }}>Найближчі події з’являться в афіші.</p>}
            </Tile>
          )}
          <Tile to="/gallery" cls="tile--photo c-4">
            <Photo media={media.festiveGroup} position="center 30%" />
            <div className="tile__cap"><span className="eyebrow">ART GALLERY</span><h3>Галерея творчості</h3></div>
          </Tile>
          <Tile to="/success" cls="tile--lime c-3 tile--min">
            <div className="tile__top"><span className="eyebrow">ART SUCCESS</span><Arrow /></div>
            <h3>Досягнення</h3><p>Учнів та викладачів.</p>
          </Tile>

          <Tile to="/parents" cls="tile--lavender c-4 tile--min">
            <div className="tile__top"><span className="eyebrow">PARENTS</span><Arrow /></div>
            <h3>Батькам</h3><p>Навчальний рік, документи, запитання та відповіді.</p>
          </Tile>
          <Tile to="/arty" cls="tile--plum c-4 tile--arty">
            <div className="tile__top"><span className="eyebrow">ARTY WORLD</span><Arrow /></div>
            <Mascot asset={mascotAssets.main} say={null} className="mascot--tile" />
            <h3>Арті — наш маскот</h3><p>Одеська чайка, провідник у світ творчості.</p>
          </Tile>
          <Tile to="/contacts" cls="tile--pearl c-4 tile--min">
            <div className="tile__top"><span className="eyebrow">CONTACTS</span><Arrow /></div>
            <h3>Контакти</h3><p>{site.address}</p>
          </Tile>

          <div className="tile tile--plum c-12 tile--admission">
            <div>
              <span className="eyebrow">ADMISSION</span>
              <h2>Почни свою творчу історію</h2>
              <p className="lead">П’ять простих кроків: обрати напрям, записатися на консультацію, познайомитися зі школою, дізнатися про умови та подати документи.</p>
            </div>
            <div className="hero__cta"><Link to="/admission#consultation" className="btn btn--lime">Записатися на консультацію</Link><Link to="/admission" className="btn btn--ghost">Як вступити</Link></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="center">Шість напрямів — шість перлин</h2>
          <div className="dir-strip">
            {directions.map((d) => {
              const p = pearls.find((x) => x.directionId === d.id)!;
              return <Link key={d.id} to={`/directions/${d.slug}`} className="dir-chip"><PearlOrb pearl={p} size={56} /><b>{d.title}</b><span>{p.name}</span></Link>;
            })}
          </div>
        </div>
      </section>
    </>
  );
}
