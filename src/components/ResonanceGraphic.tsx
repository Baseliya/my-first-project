import { useMemo } from 'react';
import { lissajousPath } from '../utils/lissajous';

interface Props { className?: string; variant?: 'resonance' | 'symphony'; }

/** ART RESONANCE / SYMPHONY 16 — тонкі лінії в стилі гармонографа. Декоративно (aria-hidden). */
export function ResonanceGraphic({ className, variant = 'resonance' }: Props) {
  const curves = useMemo(() => {
    const set = variant === 'resonance'
      ? [ [3, 2, 0.4, '#DFA0BF'], [5, 4, 1.1, '#A69ABF'], [3, 4, 2.0, '#C5DB74'], [2, 3, 0.9, '#A69ABF'] ]
      : [ [1, 2, 0.5, '#C5DB74'], [3, 5, 1.4, '#DFA0BF'], [4, 5, 0.2, '#A69ABF'] ];
    return set.map(([a, b, p, color], i) => ({ d: lissajousPath(a as number, b as number, p as number, 400, 14, 700), color: color as string, i }));
  }, [variant]);
  return (
    <svg className={`resonance ${className ?? ''}`} viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      {curves.map((c) => (
        <path key={c.i} d={c.d} fill="none" stroke={c.color} strokeWidth={c.i === 0 ? 1.6 : 1.1} strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} className="resonance__line" style={{ animationDelay: `${c.i * -6}s`, opacity: 0.9 - c.i * 0.12 }} />
      ))}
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
