import { useState } from 'react';
import type { PlayerProps } from './common';
import { MediaView } from './common';
import type { QuizGame } from '../../data/games/types';

export default function Quiz({ game, onFinish }: PlayerProps<QuizGame>) {
  const [i, setI] = useState(0); const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0); const [hints, setHints] = useState(0); const [showHint, setShowHint] = useState(false);
  const q = game.questions[i];
  const answer = (k: number) => { if (picked !== null) return; setPicked(k); if (k === q.correct) setCorrect((c) => c + 1); };
  const next = () => { if (i + 1 >= game.questions.length) { onFinish({ correct, total: game.questions.length, hints }); return; } setI(i + 1); setPicked(null); setShowHint(false); };
  return (
    <div className="lab-q">
      <p className="muted">Запитання {i + 1} з {game.questions.length}</p>
      <h3>{q.q}</h3>
      <MediaView media={q.media} library={game.media} />
      <div className={`lab-opts${game.type === 'color' ? ' lab-opts--color' : ''}`} role="group" aria-label="Варіанти відповіді">
        {q.options.map((o, k) => {
          const st = picked === null ? '' : k === q.correct ? ' is-ok' : k === picked ? ' is-bad' : '';
          return (
            <button key={k} type="button" className={`lab-opt${st}`} onClick={() => answer(k)} disabled={picked !== null && k !== picked && k !== q.correct}>
              {o.color && <span className="lab-sw" style={{ background: o.color }} aria-hidden="true" />}<span>{o.text}</span>
            </button>);
        })}
      </div>
      {q.hint && picked === null && !showHint && <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setShowHint(true); setHints((h) => h + 1); }}>Підказка (−{game.scoring.hintPenalty} б.)</button>}
      {showHint && q.hint && <p className="notice" role="note"><span>💡 {q.hint}</span></p>}
      {picked !== null && <p role="status" className={picked === q.correct ? 'lab-good' : 'lab-badtxt'}>{picked === q.correct ? 'Правильно!' : `Не зовсім. Правильна відповідь: ${q.options[q.correct].text}.`}</p>}
      {picked !== null && <button type="button" className="btn btn--plum" onClick={next}>{i + 1 >= game.questions.length ? 'Показати результат' : 'Далі'}</button>}
    </div>
  );
}
