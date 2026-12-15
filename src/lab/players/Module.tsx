import { useEffect, useRef } from 'react';
import type { PlayerProps } from './common';
import type { ModuleGame } from '../../data/games/types';

/** Політика для модуля: жодної мережі, жодних зовнішніх ресурсів; лише вбудовані скрипти й стилі. */
const CSP = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; media-src data:; font-src data:">`;

/**
 * Ізольований модуль: iframe з sandbox="allow-scripts" БЕЗ allow-same-origin — у модуля унікальне «null»-походження,
 * немає доступу до DOM, cookie, localStorage та стану сайту. Єдиний канал — postMessage {type:'art-lab:result', correct, total}.
 */
export default function Module({ game, onFinish }: PlayerProps<ModuleGame>) {
  const ref = useRef<HTMLIFrameElement>(null); const fin = useRef(false);
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.source !== ref.current?.contentWindow || fin.current) return;
      const d = e.data as { type?: string; correct?: unknown; total?: unknown };
      if (d?.type !== 'art-lab:result' || typeof d.correct !== 'number' || typeof d.total !== 'number') return;
      const total = Math.min(1000, Math.max(1, Math.floor(d.total))); const correct = Math.min(total, Math.max(0, Math.floor(d.correct)));
      fin.current = true; onFinish({ correct, total, hints: 0 });
    };
    window.addEventListener('message', on); return () => window.removeEventListener('message', on);
  }, [onFinish]);
  return (
    <div className="lab-q">
      <p className="muted">Ця гра працює в ізольованому вікні й не має доступу до сайту (v{game.moduleVersion}).</p>
      <iframe ref={ref} title={game.title} className="lab-frame" sandbox="allow-scripts" referrerPolicy="no-referrer" srcDoc={CSP + game.html} />
    </div>
  );
}
