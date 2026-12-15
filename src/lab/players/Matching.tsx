import { useMemo, useState } from 'react';
import type { PlayerProps } from './common';
import { shuffle } from './common';
import type { MatchingGame } from '../../data/games/types';

export default function Matching({ game, onFinish }: PlayerProps<MatchingGame>) {
  const rights = useMemo(() => shuffle(game.pairs.map((p, i) => ({ text: p.right, i }))), [game]);
  const [sel, setSel] = useState<number | null>(null); const [done, setDone] = useState<number[]>([]); const [wrong, setWrong] = useState(0); const [flash, setFlash] = useState<number | null>(null);
  const pickRight = (ri: number) => {
    if (sel === null || done.includes(ri)) return;
    if (ri === sel) { const nd = [...done, ri]; setDone(nd); setSel(null); if (nd.length === game.pairs.length) onFinish({ correct: game.pairs.length, total: game.pairs.length + wrong, hints: 0 }); }
    else { setWrong((w) => w + 1); setFlash(ri); setTimeout(() => setFlash(null), 500); }
  };
  return (
    <div className="lab-q">
      <p className="muted">Оберіть елемент ліворуч, потім його пару праворуч. Помилок: {wrong}.</p>
      <div className="lab-match">
        <div role="group" aria-label="Ліва колонка">{game.pairs.map((p, i) => <button key={i} type="button" className={`lab-opt${done.includes(i) ? ' is-ok' : sel === i ? ' is-sel' : ''}`} disabled={done.includes(i)} onClick={() => setSel(i)}>{p.left}</button>)}</div>
        <div role="group" aria-label="Права колонка">{rights.map((r) => <button key={r.i} type="button" className={`lab-opt${done.includes(r.i) ? ' is-ok' : flash === r.i ? ' is-bad' : ''}`} disabled={done.includes(r.i) || sel === null} onClick={() => pickRight(r.i)}>{r.text}</button>)}</div>
      </div>
    </div>
  );
}
