import { useId, useMemo } from 'react';
import { lissajousPath } from '../utils/lissajous';

interface Props { className?: string; variant?: 'resonance' | 'symphony' }

/**
 * ART RESONANCE / SYMPHONY 16 — завершена композиція з трьох–чотирьох плавних кривих гармонографа
 * в градієнті рожевий → лавандовий → салатовий. Лише декор (aria-hidden), усередині власного viewBox.
 */
export function ResonanceGraphic({ className, variant = 'resonance' }: Props) {
  const uid = useId().replace(/:/g, '');
  const curves = useMemo(() => {
    const set: [number, number, number, number][] = variant === 'resonance'
      ? [[3, 2, 0.5, 1.5], [5, 4, 1.2, 1], [3, 4, 2.1, 0.9], [2, 3, 0.9, 0.8]]
      : [[1, 2, 0.6, 1.4], [3, 2, 1.4, 1], [5, 6, 0.3, 0.8]];
    return set.map(([a, b, p, w], i) => ({ d: lissajousPath(a, b, p, 400, 22, 900), w, i }));
  }, [variant]);
  return (
    <svg className={`resonance ${className ?? ''}`} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DFA0BF" /><stop offset=".5" stopColor="#A69ABF" /><stop offset="1" stopColor="#C5DB74" />
        </linearGradient>
      </defs>
      {curves.map((c) => (
        <path key={c.i} d={c.d} fill="none" stroke={`url(#g${uid})`} strokeWidth={c.w} strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} className="resonance__line" style={{ animationDelay: `${c.i * -5}s`, opacity: 0.95 - c.i * 0.16 }} />
      ))}
      <circle cx="200" cy="200" r="2.2" fill="#C5DB74" opacity=".9" />
    </svg>
  );
}

/** Графічний перехід між розділами: плавна хвиля. */
export function WaveSeparator({ from, to, flip }: { from: string; to: string; flip?: boolean }) {
  return (
    <svg className="wave-sep" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" style={{ background: from, transform: flip ? 'scaleY(-1)' : undefined }}>
      <path d="M0 40 C 180 90, 360 0, 540 38 S 900 84, 1080 36 S 1320 8, 1440 44 V80 H0 Z" fill={to} />
      <path d="M0 52 C 200 12, 400 80, 620 46 S 1000 12, 1200 50 S 1400 70, 1440 56" fill="none" stroke="#C5DB74" strokeWidth="1.2" opacity=".7" />
    </svg>
  );
}
