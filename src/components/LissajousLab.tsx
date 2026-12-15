import { useEffect, useMemo, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { lissajousPath } from '../utils/lissajous';
import { useMotion } from '../hooks/useMotion';

/** Простий генератор фігур Ліссажу: співвідношення частот a:b та фаза. */
export function LissajousLab() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const [phase, setPhase] = useState(90);
  const [run, setRun] = useState(false);
  const { enabled } = useMotion();
  const active = run && enabled;

  useEffect(() => {
    if (!active) return;
    let raf = 0; let last = performance.now();
    const tick = (t: number) => { setPhase((p) => (p + (t - last) * 0.03) % 360); last = t; raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const d = useMemo(() => lissajousPath(a, b, (phase * Math.PI) / 180, 400, 16, 900), [a, b, phase]);
  return (
    <div className="liss">
      <svg viewBox="0 0 400 400" role="img" aria-label={`Фігура Ліссажу, співвідношення частот ${a}:${b}, фаза ${Math.round(phase)} градусів`}>
        <rect width="400" height="400" rx="28" fill="#281D35" />
        <path d={d} fill="none" stroke="#C5DB74" strokeWidth="2" strokeLinecap="round" />
        <path d={d} fill="none" stroke="#DFA0BF" strokeWidth="6" strokeLinecap="round" opacity=".18" />
      </svg>
      <div className="liss__ctl">
        <label>Частота A: <b>{a}</b><input type="range" min={1} max={8} value={a} onChange={(e) => setA(+e.target.value)} /></label>
        <label>Частота B: <b>{b}</b><input type="range" min={1} max={8} value={b} onChange={(e) => setB(+e.target.value)} /></label>
        <label>Фаза: <b>{Math.round(phase)}°</b><input type="range" min={0} max={360} value={Math.round(phase)} onChange={(e) => { setRun(false); setPhase(+e.target.value); }} /></label>
        <button className="btn btn--plum btn--sm" onClick={() => setRun((r) => !r)} disabled={!enabled} aria-pressed={active}>
          {active ? <Pause size={16} /> : <Play size={16} />} {active ? 'Зупинити' : 'Анімувати фазу'}
        </button>
        {!enabled && <p className="muted" style={{ fontSize: '.8rem' }}>Анімацію вимкнено в налаштуваннях сайту.</p>}
      </div>
    </div>
  );
}
