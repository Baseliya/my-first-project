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
  { t: 'Подати необхідні документи', d: 'Перелік документів буде оприлюднено після перевірки.', to: '/parents' },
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
              {s.to.startsWith('#') ? <Link to={`/admission${s.to}`}>Перейти до форми</Link> : <Link to={s.to}>Відкрити</Link>}</li>))}
          </ol>
          <div id="consultation" className="tile tile--plum consult" style={{ scrollMarginTop: 100 }}>
            <div>
              <span className="eyebrow">Консультація</span><h2>Записатися на консультацію</h2>
              <p className="lead">Педагоги допоможуть обрати напрям і відповідять на запитання про вступ.</p>
              {picked && <p className="badge badge--lime">Напрям з ART DISCOVERY: {picked.title}</p>}
            </div>
            <div className="consult__form"><ConsultationForm key={valid} initialDirection={valid} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
