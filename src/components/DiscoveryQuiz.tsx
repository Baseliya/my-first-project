import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { discoverySettings, questions } from '../data/discovery.config';
import { directions, getDirectionById } from '../data/directions';
import { explorerPearl, getPearlByDirection } from '../data/pearls';
import { computeResult, type Answers } from '../utils/discovery';
import { Mascot } from './Mascot';
import { PearlOrb } from './PearlOrb';
import { mascotAssets } from '../data/mascot';

type Step = 'intro' | number | 'result';

/** ART DISCOVERY 16 — «Відкрий свою перлину мистецтва». Не зберігає жодних даних. */
export function DiscoveryQuiz() {
  const [step, setStep] = useState<Step>('intro');
  const [answers, setAnswers] = useState<Answers>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } heading.current?.focus(); }, [step]);

  const result = useMemo(() => (step === 'result' ? computeResult(answers) : null), [step, answers]);
  const restart = () => { setAnswers({}); setStep('intro'); };

  if (step === 'intro') {
    return (
      <div className="quiz quiz--intro">
        <Mascot asset={mascotAssets.main} say={null} className="mascot--quiz" />
        <div>
          <span className="eyebrow">ART DISCOVERY 16</span>
          <h2 ref={heading} tabIndex={-1}>Відкрий свою перлину мистецтва</h2>
          <p className="quiz__say">«Вітаю у світі мистецтва! Я — Арті, твій провідник у світ творчості. Вмикай уяву! Полетіли!»</p>
          <p>Вісім коротких запитань — приблизно 2–3 хвилини. Реєстрація не потрібна, відповіді ніде не зберігаються. Найкраще проходити разом: дитина обирає, батьки допомагають.</p>
          <button className="btn btn--lime" onClick={() => setStep(0)}>Розпочати творчу подорож <ArrowRight size={18} /></button>
        </div>
      </div>
    );
  }

  if (step === 'result' && result) {
    const recs = result.recommended;
    return (
      <div className="quiz quiz--result" aria-live="polite">
        {result.explorer ? (
          <>
            <PearlOrb pearl={explorerPearl} size={132} />
            <span className="eyebrow">Твій творчий профіль</span>
            <h2 ref={heading} tabIndex={-1}>Творчий дослідник</h2>
            <p className="lead">Інтереси дитини розкриваються широко — жоден напрям поки не виділяється, і це чудово. Не будемо вигадувати переможця: краще спробувати кілька напрямів і почути, що відгукнеться.</p>
            <div className="pearl-row">
              {directions.map((d) => (
                <Link key={d.id} to={`/directions/${d.slug}`} className="pearl-link"><PearlOrb pearl={getPearlByDirection(d.id)} size={72} /><span>{d.title}</span></Link>
              ))}
            </div>
          </>
        ) : (
          <>
            <span className="eyebrow">Твої перлини мистецтва</span>
            <h2 ref={heading} tabIndex={-1}>{recs.length === 1 ? 'Рекомендований напрям' : 'Рекомендовані напрями'}</h2>
            <div className="rec-grid">
              {recs.map((id, i) => {
                const d = getDirectionById(id);
                return (
                  <article key={id} className={`rec rec--${d.accent}`}>
                    <PearlOrb pearl={getPearlByDirection(id)} size={96} />
                    <div>
                      <span className="eyebrow">{i === 0 ? 'Найближчий збіг інтересів' : 'Також може зацікавити'}</span>
                      <h3>{getPearlByDirection(id).name}</h3>
                      <p><b>{d.title}</b> — {d.tagline}</p>
                      <Link className="btn btn--plum btn--sm" to={`/directions/${d.slug}`}>Про напрям</Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
        {result.ageNotes.map((n) => <p key={n.directionId} className="notice" role="note">{n.text}</p>)}
        <p className="notice" role="note"><Sparkles size={18} aria-hidden="true" /> <span>{discoverySettings.disclaimer}</span></p>
        <div className="quiz__actions">
          <Link className="btn btn--lime" to={`/admission${!result.explorer && recs[0] ? `?direction=${recs[0]}` : ''}#consultation`}>Записатися на консультацію</Link>
          <button className="btn btn--ghost" onClick={restart}><RotateCcw size={16} /> Пройти ще раз</button>
          <button className="btn btn--ghost" onClick={() => setStep(questions.length - 1)}><ArrowLeft size={16} /> Змінити відповіді</button>
        </div>
        <details className="scores">
          <summary>Як рахувалися бали</summary>
          <p className="muted">Прямий вибір спеціальності — 4–5 балів, споріднений інтерес — 1–3, відповідь «ще не визначилась» — по {1} балу кожному напряму. Вік на бали не впливає.</p>
          <ul>{directions.map((d) => <li key={d.id}>{d.title}: <b>{result.totals[d.id]}</b></li>)}</ul>
        </details>
      </div>
    );
  }

  const idx = step as number;
  const q = questions[idx];
  const val = answers[q.id];
  const pct = Math.round((idx / questions.length) * 100);
  return (
    <div className="quiz">
      <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={idx + 1} aria-label={`Запитання ${idx + 1} з ${questions.length}`}>
        <div className="progress__bar" style={{ width: `${pct + 100 / questions.length}%` }} />
      </div>
      <span className="eyebrow">Запитання {idx + 1} з {questions.length}</span>
      <fieldset className="q">
        <legend><h2 ref={heading} tabIndex={-1}>{q.text}</h2></legend>
        {q.hint && <p className="muted">{q.hint}</p>}
        <div className="options">
          {q.options.map((o) => (
            <label key={o.id} className={`option ${val === o.id ? 'is-on' : ''}`}>
              <input type="radio" name={q.id} value={o.id} checked={val === o.id} onChange={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))} />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="quiz__actions">
        <button className="btn btn--ghost" onClick={() => setStep(idx === 0 ? 'intro' : idx - 1)}><ArrowLeft size={16} /> Назад</button>
        <button className="btn btn--lime" disabled={!val} onClick={() => setStep(idx + 1 >= questions.length ? 'result' : idx + 1)}>
          {idx + 1 >= questions.length ? 'Побачити результат' : 'Далі'} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

