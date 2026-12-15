import { useEffect, useRef, useState } from 'react';
import type { PlayerProps } from './common';
import type { RhythmGame } from '../../data/games/types';
import { playClick } from '../audio';

export default function Rhythm({ game, onFinish }: PlayerProps<RhythmGame>) {
  const n = game.pattern.length; const step = 60 / game.bpm / 2;
  const [mine, setMine] = useState<boolean[]>(() => Array(n).fill(false)); const [cur, setCur] = useState(-1); const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const listen = () => {
    timers.current.forEach(clearTimeout); timers.current = [];
    game.pattern.forEach((on, i) => { if (on) playClick(i * step); timers.current.push(setTimeout(() => setCur(i), i * step * 1000)); });
    timers.current.push(setTimeout(() => setCur(-1), n * step * 1000));
  };
  const test = () => { // власний малюнок звучить, щоб учень міг звірити на слух
    timers.current.forEach(clearTimeout); timers.current = [];
    mine.forEach((on, i) => { if (on) playClick(i * step); timers.current.push(setTimeout(() => setCur(i), i * step * 1000)); });
    timers.current.push(setTimeout(() => setCur(-1), n * step * 1000));
  };
  return (
    <div className="lab-q">
      <h3>{game.prompt}</h3><p className="muted">Темп: {game.bpm} уд/хв · {n} клітинок</p>
      <button type="button" className="btn btn--lime" onClick={listen}>▶ Слухати зразок</button>
      <div className="lab-grid" role="group" aria-label="Ваш ритм">{mine.map((on, i) => <button key={i} type="button" aria-pressed={on} aria-label={`Клітинка ${i + 1}`} className={`lab-cell${on ? ' is-on' : ''}${cur === i ? ' is-cur' : ''}`} onClick={() => setMine(mine.map((x, k) => (k === i ? !x : x)))}>{i + 1}</button>)}</div>
      <div className="qitem__btns"><button type="button" className="btn btn--ghost btn--sm" onClick={test}>Послухати мій ритм</button>
        <button type="button" className="btn btn--plum" onClick={() => onFinish({ correct: mine.filter((x, i) => x === game.pattern[i]).length, total: n, hints: 0 })}>Перевірити</button></div>
    </div>
  );
}
