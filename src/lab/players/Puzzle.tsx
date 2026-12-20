import { useMemo, useState, type CSSProperties } from 'react';
import { Eye, Hash, Wand2 } from 'lucide-react';
import type { PlayerProps } from './common';
import { shuffle } from './common';
import type { PuzzleGame } from '../../data/games/types';
import { decoyArtists, decoyTitles, getPainting, paintings } from '../../data/games/paintings';

type Stage = 'puzzle' | 'title' | 'artist' | 'done';

/** Перемішування так, щоб пазл не був уже складеним. */
function scramble(n: number): number[] {
  const ids = Array.from({ length: n }, (_, i) => i);
  let s = shuffle(ids);
  for (let k = 0; k < 10 && s.every((v, i) => v === i); k++) s = shuffle(ids);
  return s;
}

function options(correct: string, pool: string[]): string[] {
  return shuffle([correct, ...shuffle([...new Set(pool)].filter((x) => x !== correct)).slice(0, 3)]);
}

export default function Puzzle({ game, onFinish }: PlayerProps<PuzzleGame>) {
  const painting = getPainting(game.paintingId)!;
  const n = game.grid; const total = n * n;
  const [board, setBoard] = useState<number[]>(() => scramble(total)); // board[позиція] = номер деталі
  const [sel, setSel] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [placed, setPlaced] = useState(0); const [peek, setPeek] = useState(false); const [peeked, setPeeked] = useState(false);
  const [nums, setNums] = useState(false); const [numsUsed, setNumsUsed] = useState(false);
  const [stage, setStage] = useState<Stage>('puzzle');
  const [ansTitle, setAnsTitle] = useState<string | null>(null); const [ansArtist, setAnsArtist] = useState<string | null>(null);
  const titleOpts = useMemo(() => options(painting.title, [...paintings.map((p) => p.title), ...decoyTitles]), [painting]);
  const artistOpts = useMemo(() => options(painting.artist, [...paintings.map((p) => p.artist), ...decoyArtists]), [painting]);
  const solved = board.every((v, i) => v === i);
  const correctCount = board.filter((v, i) => v === i).length;

  const tap = (pos: number) => {
    if (stage !== 'puzzle' || board[pos] === pos) return;
    if (sel === null) { setSel(pos); return; }
    if (sel === pos) { setSel(null); return; }
    const b = [...board]; [b[sel], b[pos]] = [b[pos], b[sel]];
    setBoard(b); setSel(null); setMoves((m) => m + 1);
    if (b.every((v, i) => v === i)) setTimeout(() => setStage('title'), 700);
  };
  const place = () => {
    const pos = board.findIndex((v, i) => v !== i); if (pos < 0) return;
    const at = board.indexOf(pos); const b = [...board]; [b[pos], b[at]] = [b[at], b[pos]];
    setBoard(b); setSel(null); setPlaced((x) => x + 1);
    if (b.every((v, i) => v === i)) setTimeout(() => setStage('title'), 700);
  };
  const hints = (peeked ? 1 : 0) + (numsUsed ? 1 : 0) + Math.ceil(placed / (n === 10 ? 10 : 3));

  const pieceStyle = (piece: number): CSSProperties => {
    const r = Math.floor(piece / n), c = piece % n;
    return { backgroundImage: `url(${painting.src})`, backgroundSize: `${n * 100}% ${n * 100}%`, backgroundPosition: `${n > 1 ? (c / (n - 1)) * 100 : 0}% ${n > 1 ? (r / (n - 1)) * 100 : 0}%` };
  };

  const finish = (t: string | null, a: string | null) => onFinish({ correct: 1 + (t === painting.title ? 1 : 0) + (a === painting.artist ? 1 : 0), total: 3, hints });

  return (
    <div className="lab-q puzzle">
      <div className="puzzle__stat" role="status">
        <span><b>{correctCount}</b> / {total} на місцях</span><span>Ходів: <b>{moves}</b></span>
        <span className="chip chip--mute">{n}×{n}</span>
      </div>
      {stage === 'puzzle' && <p className="muted">Торкніться однієї деталі, потім іншої — вони поміняються місцями. Деталі на правильному місці фіксуються.</p>}
      <div className={`puzzle__board${solved ? ' is-solved' : ''}${nums ? ' show-nums' : ''}`} style={{ '--n': n, aspectRatio: '4 / 3' } as CSSProperties} role="group" aria-label={`Пазл ${n} на ${n}`}>
        {board.map((piece, pos) => {
          const ok = piece === pos;
          return (
            <button key={pos} type="button" className={`puzzle__piece${ok ? ' is-ok' : ''}${sel === pos ? ' is-sel' : ''}`} style={pieceStyle(piece)} onClick={() => tap(pos)}
              disabled={stage !== 'puzzle' || ok} aria-pressed={sel === pos} aria-label={`Деталь: рядок ${Math.floor(pos / n) + 1}, стовпець ${(pos % n) + 1}${ok ? ', на місці' : ''}`}>
              <i aria-hidden="true">{piece + 1}</i>
            </button>);
        })}
        {peek && <img className="puzzle__ref" src={painting.src} alt="" />}
      </div>
      {stage === 'puzzle' && (
        <div className="puzzle__tools">
          <button type="button" className="btn btn--ghost btn--sm" aria-pressed={peek} onClick={() => { setPeek((v) => !v); setPeeked(true); }}><Eye size={15} aria-hidden="true" /> Зразок{!peeked && ` (−${game.scoring.hintPenalty} б.)`}</button>
          <button type="button" className="btn btn--ghost btn--sm" aria-pressed={nums} onClick={() => { setNums((v) => !v); setNumsUsed(true); }}><Hash size={15} aria-hidden="true" /> Номери{!numsUsed && ` (−${game.scoring.hintPenalty} б.)`}</button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={place} disabled={solved}><Wand2 size={15} aria-hidden="true" /> Поставити деталь</button>
        </div>)}
      {stage === 'title' && (
        <fieldset className="puzzle__ask"><legend>Пазл складено! Яка це картина?</legend>
          <div className="puzzle__opts">{titleOpts.map((t) => (
            <button key={t} type="button" className={`btn btn--ghost${ansTitle ? (t === painting.title ? ' is-right' : t === ansTitle ? ' is-wrong' : '') : ''}`} disabled={!!ansTitle} onClick={() => setAnsTitle(t)}>{t}</button>))}</div>
          {ansTitle && <><p role="status">{ansTitle === painting.title ? 'Вірно!' : `Не зовсім. Це «${painting.title}».`}</p>
            <button type="button" className="btn btn--plum" onClick={() => setStage('artist')}>Далі: хто автор?</button></>}
        </fieldset>)}
      {stage === 'artist' && (
        <fieldset className="puzzle__ask"><legend>Хто намалював цю картину?</legend>
          <div className="puzzle__opts">{artistOpts.map((t) => (
            <button key={t} type="button" className={`btn btn--ghost${ansArtist ? (t === painting.artist ? ' is-right' : t === ansArtist ? ' is-wrong' : '') : ''}`} disabled={!!ansArtist} onClick={() => setAnsArtist(t)}>{t}</button>))}</div>
          {ansArtist && <><p role="status">{ansArtist === painting.artist ? 'Вірно!' : `Не зовсім. Автор — ${painting.artist}.`}</p>
            <p className="notice" role="note"><span><b>{painting.title}</b> — {painting.artist}, {painting.year}. Це спрощена ілюстрація за мотивами твору, а не репродукція.</span></p>
            <button type="button" className="btn btn--lime" onClick={() => { setStage('done'); finish(ansTitle, ansArtist); }}>Завершити</button></>}
        </fieldset>)}
    </div>
  );
}
