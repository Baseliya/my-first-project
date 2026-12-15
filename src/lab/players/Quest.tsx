import { useState } from 'react';
import type { PlayerProps } from './common';
import type { QuestGame } from '../../data/games/types';

export default function Quest({ game, onFinish }: PlayerProps<QuestGame>) {
  const [done, setDone] = useState<boolean[]>(game.steps.map(() => false)); const [ans, setAns] = useState<string[]>(game.steps.map(() => ''));
  const ready = game.steps.every((s, i) => done[i] && (!s.needAnswer || ans[i].trim().length > 0));
  return (
    <div className="lab-q">
      <p className="muted">Виконуйте кроки по черзі й ставте позначку. Відповіді не зберігаються й нікуди не надсилаються.</p>
      <ol className="lab-quest">{game.steps.map((s, i) => (
        <li key={i} className={done[i] ? 'is-done' : ''}><label className="check"><input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((x, k) => (k === i ? !x : x)))} /> <b>{s.title}</b></label>
          <p>{s.text}</p>{s.needAnswer && <textarea rows={2} aria-label={`Відповідь до кроку ${i + 1}`} value={ans[i]} onChange={(e) => setAns(ans.map((x, k) => (k === i ? e.target.value : x)))} placeholder="Твоя відповідь" />}</li>))}</ol>
      <button type="button" className="btn btn--plum" disabled={!ready} onClick={() => onFinish({ correct: game.steps.length, total: game.steps.length, hints: 0 })}>Квест виконано</button>
    </div>
  );
}
