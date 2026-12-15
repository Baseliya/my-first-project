import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import type { PlayerProps } from './common';
import { shuffle } from './common';
import type { SequenceGame } from '../../data/games/types';

export default function Sequence({ game, onFinish }: PlayerProps<SequenceGame>) {
  const start = useMemo(() => { let s = shuffle(game.items.map((t, i) => ({ t, i }))); for (let k = 0; k < 5 && s.every((x, j) => x.i === j); k++) s = shuffle(s); return s; }, [game]);
  const [order, setOrder] = useState(start); const [hints, setHints] = useState(0); const [hint, setHint] = useState(false);
  const mv = (i: number, d: -1 | 1) => { const j = i + d; if (j < 0 || j >= order.length) return; const o = [...order]; [o[i], o[j]] = [o[j], o[i]]; setOrder(o); };
  return (
    <div className="lab-q">
      <h3>{game.prompt}</h3>
      <ol className="lab-seq">{order.map((x, i) => (
        <li key={x.i}><span>{x.t}</span>
          <button type="button" className="icon-btn" aria-label={`${x.t}: вгору`} onClick={() => mv(i, -1)} disabled={i === 0}><ArrowUp size={16} /></button>
          <button type="button" className="icon-btn" aria-label={`${x.t}: вниз`} onClick={() => mv(i, 1)} disabled={i === order.length - 1}><ArrowDown size={16} /></button></li>))}</ol>
      {game.hint && !hint && <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setHint(true); setHints(1); }}>Підказка (−{game.scoring.hintPenalty} б.)</button>}
      {hint && game.hint && <p className="notice" role="note"><span>💡 {game.hint}</span></p>}
      <button type="button" className="btn btn--plum" onClick={() => onFinish({ correct: order.filter((x, i) => x.i === i).length, total: order.length, hints })}>Перевірити</button>
    </div>
  );
}
