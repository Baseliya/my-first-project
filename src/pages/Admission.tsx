import { Link, useSearchParams } from 'react-router-dom';
import { FilePen, FileText, ShieldCheck, FilePlus2, Handshake, MapPin } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ConsultationForm } from '../components/ConsultationForm';
import { directions } from '../data/directions';
import { ResonanceGraphic } from '../components/ResonanceGraphic';
import { useSeo } from '../hooks/useSeo';

const steps = [
  { t: 'Обрати творчий напрям', d: 'Пройдіть ART DISCOVERY або перегляньте напрями навчання.', to: '/discovery' },
  { t: 'Записатися на консультацію', d: 'Залиште заявку у формі нижче.', to: '#consultation' },
  { t: 'Познайомитися зі школою та викладачами', d: 'Побачте простір школи та познайомтеся з педагогами.', to: '/tour' },
  { t: 'Дізнатися про офіційні умови вступу', d: 'Умови, правила прийому та документи — у розділі «Прозорість».', to: '/transparency' },
  { t: 'Подати необхідні документи', d: 'Перелік документів — у блоці «Документи, необхідні для вступу» нижче.', to: '#terms' },
];

const docs = [
  { n: '01', Icon: FilePen, t: 'Заява про вступ', d: 'Заява про вступ до мистецької школи на ім’я директора.' },
  { n: '02', Icon: FileText, t: 'Свідоцтво про народження', d: 'Копія свідоцтва про народження дитини.' },
  { n: '03', Icon: ShieldCheck, t: 'Документи на пільги', d: 'Копії документів, що підтверджують право на пільгову оплату навчання (за наявності).' },
  { n: '04', Icon: FilePlus2, t: 'Медична довідка', d: 'Медична довідка, в якій зазначено, що дитина не має протипоказань до навчання в мистецькій школі.' },
];

const ages: [string, string][] = [
  ['Фортепіано', '6–8 років'], ['Гітара', 'з 9 років'], ['Баян та акордеон', '8–9 років'],
  ['Укулеле', 'з 7 років'], ['Сольний спів', 'з 6 років'], ['Образотворче мистецтво', 'з 6 років'],
];

export default function Admission() {
  useSeo('Вступ до школи — почни свою творчу історію', 'Як вступити до Одеської школи мистецтв №16: п’ять кроків і форма запису на консультацію.');
  const [params] = useSearchParams();
  const dir = params.get('direction') ?? '';
  const valid = directions.some((d) => d.id === dir) ? dir : '';
  const picked = directions.find((d) => d.id === valid);
  return (
    <>
      <PageHero eyebrow="ADMISSION" title="Почни свою творчу історію" lead="Зрозумілий сценарій знайомства зі школою — від першого інтересу до подання документів." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ol className="steps">{steps.map((s, i) => (
            <li key={s.t} className="tile tile--pearl"><span className="steps__n">{i + 1}</span><h3>{s.t}</h3><p className="muted">{s.d}</p>
              {s.to.startsWith('#') ? <Link to={`/admission${s.to}`}>{s.to === '#terms' ? 'Дивитися умови' : 'Перейти до форми'}</Link> : <Link to={s.to}>Відкрити</Link>}</li>))}
          </ol>
          <section id="terms" className="tile tile--pearl" style={{ marginBottom: 24 }} aria-labelledby="terms-h">
            <span className="eyebrow">Умови прийому</span>
            <h2 id="terms-h">Вік, відбір і документи</h2>
            <p className="muted">Вік дитини визначається на 1 вересня поточного року.</p>
            <ul>{ages.map(([n, a]) => <li key={n}><b>{n}</b> — {a}</li>)}</ul>
            <h3>Відбір</h3>
            <p>Приймальна комісія оцінює музичний слух, почуття ритму, музичну пам’ять і академічні здібності дитини.</p>
            <h3>Структура початкової мистецької освіти</h3>
            <ul>
              <li><b>Елементарний підрівень</b> — 4 роки.</li>
              <li><b>Базовий підрівень</b> — 4–5 років: загальномистецький або початковий професійний.</li>
              <li><b>Поглиблений підрівень</b> — 2 роки.</li>
            </ul>
            <p>Після кожного рівня видається свідоцтво державного зразка.</p>
            <p className="muted" role="note">Структуру рівнів і строки слід звірити з чинною редакцією Положення про мистецьку школу на сайті Міністерства культури, а умови прийому — зі школою, до остаточної публікації.</p>
          </section>
          <section id="documents" className="docs" aria-labelledby="docs-h">
            <ResonanceGraphic className="docs__art" variant="resonance" />
            <span className="eyebrow">Перший крок до світу мистецтва</span>
            <h2 id="docs-h">Документи, необхідні для вступу</h2>
            <p className="lead">Для вступу до Одеської школи мистецтв №16 батьки або законні представники дитини особисто подають до адміністрації школи такі документи:</p>
            <ul className="docs__grid">{docs.map(({ n, Icon, t, d }) => (
              <li key={n} className="docs__card"><span className="docs__ico" aria-hidden="true"><Icon size={26} /></span><span className="docs__n">{n}</span><h3>{t}</h3><p>{d}</p></li>))}
            </ul>
            <p className="docs__note" role="note">Заява про вступ оформлюється безпосередньо в школі під час подання документів.</p>
            <div className="docs__contract"><span className="docs__ico docs__ico--lav" aria-hidden="true"><Handshake size={28} /></span>
              <div><h3>Договір про надання освітніх послуг</h3><p>Під час оформлення зарахування на навчання між Одеською школою мистецтв №16 та одним із батьків або законним представником дитини укладається договір про надання освітніх послуг.</p></div></div>
            <div className="docs__where"><span className="docs__pin" aria-hidden="true"><MapPin size={28} /></span>
              <div><h3>Куди подавати документи?</h3><p>Одеська школа мистецтв №16.</p><p>Адреса: м. Одеса, площа Молоді, 17.</p><p>Документи подаються особисто до адміністрації школи, кабінет 101.</p></div></div>
            <div className="docs__ask"><div><h3>Залишилися запитання?</h3><p>Ми допоможемо зробити перший крок у світ мистецтва.</p></div>
              <Link className="btn btn--lime" to="/admission#consultation">Записатися на консультацію</Link></div>
          </section>
          <div id="consultation" className="tile tile--plum consult">
            <div>
              <span className="eyebrow">Консультація</span><h2>Записатися на консультацію</h2>
              <p className="lead">Педагоги допоможуть обрати напрям і відповідять на запитання про вступ.</p>
              {picked && <p className="badge badge--lime">Напрям з ART DISCOVERY: {picked.title}</p>}
            </div>
            <div className="consult__form"><ConsultationForm key={valid} initialDirection={valid} recommended={valid} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
