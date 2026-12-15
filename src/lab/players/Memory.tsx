import { useEffect, useMemo, useRef, useState } from 'react';
import type { PlayerProps } from './common';
import { shuffle } from './common';
import type { MemoryGame } from '../../data/games/types';
import { NOTES } from '../../data/games/types';
import { playTone } from '../audio';

export default function Memory({ game, onFinish }: PlayerProps<MemoryGame>) {
  const cards = useMemo(() => shuffle([...game.notes, ...game.notes]), [game]);
  const [open, setOpen] = useState<number[]>([]); const [found, setFound] = useState<number[]>([]); const [tries, setTries] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const flip = (i: number) => {
    if (open.length >= 2 || open.includes(i) || found.includes(i)) return;
    playTone(NOTES[cards[i]]?.hz ?? 440, 0.5);
    const o = [...open, i]; setOpen(o);
    if (o.length === 2) {
      setTries((t) => t + 1);
      if (cards[o[0]] === cards[o[1]]) { const nf = [...found, ...o]; setFound(nf); setOpen([]); if (nf.length === cards.length) setTimeout(() => onFinish({ correct: game.notes.length, total: tries + 1, hints: 0 }), 600); }
      else timer.current = setTimeout(() => setOpen([]), 800);
    }
  };
  return (
    <div className="lab-q">
      <p className="muted">Відкривайте картки: кожна «співає» ноту. Знайдіть пари однакових звуків. Спроб: {tries}.</p>
      <div className="lab-cards">{cards.map((n, i) => { const shown = open.includes(i) || found.includes(i);
        return <button key={i} type="button" className={`lab-card${shown ? ' is-up' : ''}${found.includes(i) ? ' is-ok' : ''}`} onClick={() => flip(i)} aria-label={shown ? `Нота ${NOTES[n]?.name}` : 'Закрита картка'}>{shown ? NOTES[n]?.name : '♪'}</button>; })}</div>
    </div>
  );
}
