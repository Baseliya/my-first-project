import { Link, useSearchParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { ConsultationForm } from '../components/ConsultationForm';
import { directions } from '../data/directions';
import { useSeo } from '../hooks/useSeo';

const steps = [
  { t: 'Обрати творчий напрям', d: 'Пройдіть ART DISCOVERY або перегляньте напрями навчання.', to: '/discovery' },
  { t: 'Записатися на консультацію', d: 'Залиште заявку у формі нижче.', to: '#consultation' },
  { t: 'Познайомитися зі школою та викладачами', d: 'Побачте простір школи та познайомтеся з педагогами.', to: '/tour' },
  { t: 'Дізнатися про офіційні умови вступу', d: 'Умови, правила прийому та документи — у розділі «Прозорість».', to: '/transparency' },
  { t: 'Подати необхідні документи', d: 'Заява за формою Ф-1, копія свідоцтва про народження, документи на пільги (за наявності), медична довідка.', to: '#terms' },
];

const ages: [string, string][] = [
  ['Фортепіано', '6–8 років'], ['Гітара', '8–9 років'], ['Баян та акордеон', '8–9 років'],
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
            <h3>Заяви та документи</h3>
            <p>Для вступу до школи документи надаються в електронному вигляді:</p>
            <ol>
              <li>заява вступника за формою Ф-1;</li>
              <li>копія свідоцтва про народження;</li>
              <li>документи, що надають право на пільги;</li>
              <li>медична довідка, у якій зазначено, що дитина не має протипоказань для навчання у мистецькій школі.</li>
            </ol>
            <p>Після зарахування підписується договір про надання освітніх послуг.</p>
            <h3>Структура початкової мистецької освіти</h3>
            <ul>
              <li><b>Елементарний підрівень</b> — 4 роки.</li>
              <li><b>Базовий підрівень</b> — 4–5 років: загальномистецький або початковий професійний.</li>
              <li><b>Поглиблений підрівень</b> — 2 роки.</li>
            </ul>
            <p>Після кожного рівня видається свідоцтво державного зразка.</p>
            <p className="muted" role="note">Структуру рівнів і строки слід звірити з чинною редакцією Положення про мистецьку школу на сайті Міністерства культури, а умови прийому — зі школою, до остаточної публікації.</p>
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
