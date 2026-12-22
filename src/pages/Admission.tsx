import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { FilePen, FileText, ShieldCheck, FilePlus2, Handshake, MapPin, ClipboardList, Palette, CalendarRange, ListChecks, CalendarClock, Wallet, Armchair, CircleHelp, MessageCircle, ArrowLeft, Sparkles, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ConsultationForm } from '../components/ConsultationForm';
import { directions } from '../data/directions';
import { parentFaq } from '../data/parents';
import { ResonanceGraphic } from '../components/ResonanceGraphic';
import { useSeo } from '../hooks/useSeo';
import { contacts } from '../data/site';
import { telHref } from '../utils/safeUrl';

const docs = [
  { n: '01', Icon: FilePen, t: 'Заява про вступ', d: 'Заява про вступ до мистецької школи на ім’я директора.' },
  { n: '02', Icon: FileText, t: 'Свідоцтво про народження', d: 'Копія свідоцтва про народження дитини.' },
  { n: '03', Icon: ShieldCheck, t: 'Документи на пільги', d: 'Копії документів, що підтверджують право на пільгову оплату навчання (за наявності).' },
  { n: '04', Icon: FilePlus2, t: 'Медична довідка', d: 'Медична довідка, в якій зазначено, що дитина не має протипоказань до навчання в мистецькій школі.' },
];

type Section = { id: string; title: string; short: string; Icon: typeof ClipboardList; tone: string };
const sections: Section[] = [
  { id: 'general', title: 'Загальні умови вступу', short: 'Кроки вступу та структура навчання', Icon: ClipboardList, tone: 'rose' },
  { id: 'directions', title: 'Напрями навчання', short: 'Куди можна вступити', Icon: Palette, tone: 'lav' },
  { id: 'ages', title: 'Вікові вимоги за спеціальностями', short: 'Вік на 1 вересня', Icon: CalendarRange, tone: 'lime' },
  { id: 'documents', title: 'Документи, необхідні для вступу', short: 'Перелік і місце подання', Icon: FileText, tone: 'rose' },
  { id: 'exams', title: 'Вступні випробування', short: 'Що оцінює комісія', Icon: ListChecks, tone: 'lav' },
  { id: 'dates', title: 'Терміни прийому документів', short: 'Де уточнити строки', Icon: CalendarClock, tone: 'lime' },
  { id: 'cost', title: 'Вартість навчання та пільги', short: 'Пільгова оплата', Icon: Wallet, tone: 'rose' },
  { id: 'contract', title: 'Договір про надання освітніх послуг', short: 'Після зарахування', Icon: Handshake, tone: 'lav' },
  { id: 'places', title: 'Вільні місця', short: 'Наявність місць', Icon: Armchair, tone: 'lime' },
  { id: 'faq', title: 'Часті запитання батьків', short: 'Швидкі відповіді', Icon: CircleHelp, tone: 'rose' },
];

const steps: { t: string; d: string; to: string }[] = [
  { t: 'Обрати творчий напрям', d: 'Пройдіть ART DISCOVERY або перегляньте напрями навчання.', to: '/discovery' },
  { t: 'Записатися на консультацію', d: 'Залиште заявку у формі на цій сторінці.', to: '#consultation' },
  { t: 'Познайомитися зі школою та викладачами', d: 'Побачте простір школи та познайомтеся з педагогами.', to: '/tour' },
  { t: 'Дізнатися про офіційні умови вступу', d: 'Умови, правила прийому та документи — у розділі «Прозорість».', to: '/transparency' },
  { t: 'Подати необхідні документи', d: 'Перелік — у блоці «Документи, необхідні для вступу».', to: '#documents' },
];

function Panel({ id, eyebrow, title, children }: { id: string; eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <article id={id} className="adm-detail" aria-labelledby={`${id}-h`}>
      <ResonanceGraphic className="adm-detail__art" variant="resonance" />
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={`${id}-h`}>{title}</h2>
      <div className="adm-detail__body">{children}</div>
    </article>
  );
}

export default function Admission() {
  useSeo('Вступ до школи — почни свою творчу історію', 'Умови вступу до Одеської школи мистецтв №16: вік, документи, випробування, договір, запитання батьків і запис на консультацію.');
  const [params] = useSearchParams();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const formRef = useRef<HTMLDivElement>(null);
  const dir = params.get('direction') ?? '';
  const valid = directions.some((d) => d.id === dir) ? dir : '';
  const picked = directions.find((d) => d.id === valid);
  const key = hash.slice(1);
  const current = sections.find((x) => x.id === key);
  const q = params.toString() ? `?${params.toString()}` : '';
  const open = (id: string) => navigate(`/admission${q}#${id}`);
  const back = () => navigate(`/admission${q}#terms`);
  const toForm = () => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  useEffect(() => { document.title = current ? `${current.title} — Вступ до школи` : 'Вступ до школи — почни свою творчу історію'; }, [current]);
  const ageRows = useMemo(() => directions.map((d) => [d.title, d.ageLabel ?? `з ${d.minAge} років`, d.slug] as const), []);

  const body: Record<string, ReactNode> = {
    general: (<>
      <p>Вік дитини визначається на 1 вересня поточного року. Вступ відбувається за результатами вступних випробувань.</p>
      <ol className="adm-steps">{steps.map((s, i) => (
        <li key={s.t}><span className="steps__n">{i + 1}</span><div><b>{s.t}</b><p className="muted">{s.d}</p>
          {s.to === '#consultation' ? <button type="button" className="adm-linkbtn" onClick={toForm}>Перейти до форми</button>
            : s.to === '#documents' ? <button type="button" className="adm-linkbtn" onClick={() => open('documents')}>Відкрити перелік</button>
            : <Link to={s.to}>Відкрити</Link>}</div></li>))}</ol>
      <h3>Структура початкової мистецької освіти</h3>
      <ul>
        <li><b>Елементарний підрівень</b> — 4 роки.</li>
        <li><b>Базовий підрівень</b> — 4–5 років: загальномистецький або початковий професійний.</li>
        <li><b>Поглиблений підрівень</b> — 2 роки.</li>
      </ul>
      <p>Після кожного рівня видається свідоцтво державного зразка.</p>
      <p className="muted" role="note">Структуру рівнів і строки слід звірити з чинною редакцією Положення про мистецьку школу на сайті Міністерства культури, а умови прийому — зі школою.</p>
    </>),
    directions: (<>
      <p>У школі можна вступити на такі напрями:</p>
      <ul className="adm-links">{directions.map((d) => <li key={d.id}><Link to={`/directions/${d.slug}`}><b>{d.title}</b></Link><span className="muted"> — {d.tagline}</span></li>)}</ul>
      <p><Link to="/directions">Усі напрями навчання</Link></p>
    </>),
    ages: (<>
      <p className="muted">Вік дитини визначається на 1 вересня поточного року.</p>
      <ul className="adm-ages">{ageRows.map(([n, a, slug]) => <li key={n}><Link to={`/directions/${slug}`}><b>{n}</b></Link><span>{a}</span></li>)}</ul>
    </>),
    documents: (<>
      <p className="lead">Для вступу до Одеської школи мистецтв №16 батьки або законні представники дитини особисто подають до адміністрації школи такі документи:</p>
      <ul className="docs__grid">{docs.map(({ n, Icon, t, d }) => (
        <li key={n} className="docs__card"><span className="docs__ico" aria-hidden="true"><Icon size={26} /></span><span className="docs__n">{n}</span><h3>{t}</h3><p>{d}</p></li>))}
      </ul>
      <p className="docs__note" role="note">Заява про вступ оформлюється безпосередньо в школі під час подання документів.</p>
      <div className="docs__where"><span className="docs__pin" aria-hidden="true"><MapPin size={28} /></span>
        <div><h3>Куди подавати документи?</h3><p>Одеська школа мистецтв №16.</p><p>Адреса: м. Одеса, площа Молоді, 17.</p><p>Документи подаються особисто до адміністрації школи, кабінет 101.</p></div></div>
    </>),
    exams: (<>
      <p>Приймальна комісія оцінює музичний слух, почуття ритму, музичну пам’ять і академічні здібності дитини.</p>
    </>),
    dates: (<>
      <p>Строки прийому документів уточнюйте в адміністрації школи (кабінет 101) або під час консультації. Актуальні дати буде додано після підтвердження школою.</p>
    </>),
    cost: (<>
      <p>Інформація про вартість навчання уточнюється й буде додана після підтвердження школою.</p>
      <p>Для пільгової оплати навчання подаються копії документів, що підтверджують право на пільгу (за наявності). Перелік документів — у блоці «Документи, необхідні для вступу».</p>
      <p>Офіційні матеріали школи — у розділі <Link to="/transparency">«Прозорість та інформаційна відкритість»</Link>.</p>
    </>),
    contract: (<>
      <div className="docs__contract"><span className="docs__ico docs__ico--lav" aria-hidden="true"><Handshake size={28} /></span>
        <p>Під час оформлення зарахування на навчання між Одеською школою мистецтв №16 та одним із батьків або законним представником дитини укладається договір про надання освітніх послуг.</p></div>
    </>),
    places: (<>
      <p>Інформація про наявність вільних місць надається школою. Уточніть її на консультації або в адміністрації школи (кабінет 101).</p>
    </>),
    faq: (<>
      <div className="adm-faq">{[...parentFaq,
        { q: 'Де подавати документи?', a: 'Документи подаються особисто до адміністрації школи: м. Одеса, площа Молоді, 17, кабінет 101.' },
        { q: 'Коли оформлюється заява про вступ?', a: 'Заява про вступ оформлюється безпосередньо в школі під час подання документів.' },
        { q: 'Чи укладається договір?', a: 'Так, під час оформлення зарахування укладається договір про надання освітніх послуг.' },
      ].map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </>),
  };

  return (
    <>
      <PageHero eyebrow="ADMISSION" title="Вступ до школи" lead="Перший крок до світу мистецтва: умови вступу, документи та запис на консультацію." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div id="terms" className="adm-top">
            <Link className="btn btn--lime btn--sm" to="/discovery"><Sparkles size={16} aria-hidden="true" /> Пройти ART DISCOVERY 16</Link>
            <button type="button" className="btn btn--ghost btn--sm" onClick={toForm}><MessageCircle size={16} aria-hidden="true" /> Записатися на консультацію</button>
            {telHref(contacts.phone) && <a className="btn btn--ghost btn--sm" href={telHref(contacts.phone)!}><Phone size={16} aria-hidden="true" /> {contacts.phone}</a>}
          </div>
          {current ? (
            <>
              <button type="button" className="adm-back" onClick={back}><ArrowLeft size={18} aria-hidden="true" /> До розділу «Вступ до школи»</button>
              <Panel id={current.id} eyebrow="Вступ до школи" title={current.title}>
                {body[current.id]}
                <div className="adm-detail__cta">
                  <Link className="btn btn--ghost btn--sm" to="/discovery">ART DISCOVERY 16</Link>
                  <button type="button" className="btn btn--lime btn--sm" onClick={toForm}>Записатися на консультацію</button>
                </div>
              </Panel>
              <nav className="adm-more" aria-label="Інші блоки розділу">{sections.filter((x) => x.id !== current.id).map((x) => <button key={x.id} type="button" onClick={() => open(x.id)}>{x.title}</button>)}</nav>
            </>
          ) : (
            <ul className="adm-grid" aria-label="Інформаційні блоки розділу">
              {sections.map(({ id, title, short, Icon, tone }) => (
                <li key={id} className={`adm-card adm-card--${tone}`}>
                  <button type="button" onClick={() => open(id)} aria-label={`${title}: відкрити`}>
                    <span className="adm-card__ico" aria-hidden="true"><Icon size={26} /></span>
                    <b>{title}</b><span className="muted">{short}</span>
                  </button>
                </li>))}
              <li className="adm-card adm-card--plum">
                <button type="button" onClick={toForm} aria-label="Запис на консультацію: перейти до форми">
                  <span className="adm-card__ico" aria-hidden="true"><MessageCircle size={26} /></span>
                  <b>Запис на консультацію</b><span>Перейти до форми запису</span>
                </button>
              </li>
            </ul>
          )}
          <div id="consultation" ref={formRef} className="tile tile--plum consult">
            <div>
              <span className="eyebrow">Консультація</span><h2>Записатися на консультацію</h2>
              <p className="lead">Педагоги допоможуть обрати напрям і дадуть відповіді на запитання про вступ.</p>
              {picked && <p className="badge badge--lime">Напрям з ART DISCOVERY: {picked.title}</p>}
            </div>
            <div className="consult__form"><ConsultationForm key={valid} initialDirection={valid} recommended={valid} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
