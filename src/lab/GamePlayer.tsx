import { Component, lazy, Suspense, useState, type ComponentType, type ReactNode } from 'react';
import type { Game, PlayResult, ScoreOut } from '../data/games/types';
import { DIFFICULTY_LABEL, TYPE_LABEL } from '../data/games/types';
import { computeScore } from '../data/games/logic';
import { pearls } from '../data/pearls';
import { PearlOrb } from '../components/PearlOrb';
import { useGames } from './GamesContext';
import type { PlayerProps } from './players/common';

// Кожен шаблон — окремий чанк. Збій чи видалення одного не зачіпає решту сайту.
const PLAYERS: Record<Game['type'], ComponentType<PlayerProps<never>>> = {
  quiz: lazy(() => import('./players/Quiz')), audioQuiz: lazy(() => import('./players/Quiz')), color: lazy(() => import('./players/Quiz')),
  matching: lazy(() => import('./players/Matching')), memory: lazy(() => import('./players/Memory')), sequence: lazy(() => import('./players/Sequence')),
  rhythm: lazy(() => import('./players/Rhythm')), quest: lazy(() => import('./players/Quest')), module: lazy(() => import('./players/Module')), puzzle: lazy(() => import('./players/Puzzle')),
} as never;

class Boundary extends Component<{ children: ReactNode; onReset: () => void }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  render() {
    return this.state.err
      ? <div className="notice" role="alert"><span>Ця гра тимчасово недоступна. Інші розділи сайту працюють. <button className="linkbtn" onClick={() => { this.setState({ err: false }); this.props.onReset(); }}>Спробувати ще раз</button></span></div>
      : this.props.children;
  }
}

export function GamePlayer({ game, preview = false }: { game: Game; preview?: boolean }) {
  const { earn } = useGames();
  const [run, setRun] = useState(0); const [res, setRes] = useState<{ r: PlayResult; s: ScoreOut } | null>(null);
  const Player = PLAYERS[game.type] as ComponentType<PlayerProps<Game>>;
  const pearl = game.reward ? pearls.find((p) => p.id === game.reward!.pearlId) : undefined;
  const finish = (r: PlayResult) => { const s = computeScore(game.scoring, r); setRes({ r, s }); if (!preview && pearl && s.percent >= game.reward!.minPercent) earn(pearl.id, game.id); };
  const won = !!(res && pearl && game.reward && res.s.percent >= game.reward.minPercent);
  return (
    <article className="tile tile--pearl lab-game" aria-label={game.title}>
      <div className="lab-meta"><span className="chip chip--info">{TYPE_LABEL[game.type]}</span><span className="chip chip--mute">{game.grade}</span><span className="chip chip--mute">{game.subject}</span><span className="chip chip--mute">{DIFFICULTY_LABEL[game.difficulty]}</span></div>
      <h2 className="lab-title">{game.title}</h2>
      {game.description && <p>{game.description}</p>}
      {preview && <p className="notice" role="note"><span>Попередній перегляд: результати й перлини не зберігаються.</span></p>}
      <Boundary onReset={() => setRun((x) => x + 1)}>
        <Suspense fallback={<p>Завантаження гри…</p>}>
          {!res ? <Player key={run} game={game} onFinish={finish} /> : (
            <div className="lab-result" role="status">
              <h3>{res.s.passed ? 'Чудово!' : 'Спробуйте ще раз'}</h3>
              <p><b>{res.s.points}</b> з {res.s.max} балів · {res.s.percent}% · правильно {res.r.correct} із {res.r.total}{res.r.hints ? ` · підказок: ${res.r.hints}` : ''}</p>
              {pearl && game.reward && (won
                ? <div className="lab-pearl"><PearlOrb pearl={pearl} size={72} /><p><b>{pearl.name}</b> — {preview ? 'була б отримана за цей результат' : 'отримано!'}</p></div>
                : <p className="muted">Перлина «{pearl.name}» — від {game.reward.minPercent}%.</p>)}
              <button type="button" className="btn btn--lime" onClick={() => { setRes(null); setRun((x) => x + 1); }}>Грати ще раз</button>
            </div>)}
        </Suspense>
      </Boundary>
    </article>
  );
}
