/** Фігура Ліссажу: x = sin(a·t + φ), y = sin(b·t). Повертає SVG path у системі координат [-1..1] → [0..size]. */
export function lissajousPath(a: number, b: number, phase: number, size = 200, pad = 8, steps = 600): string {
  const r = size / 2 - pad;
  const c = size / 2;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const x = c + r * Math.sin(a * t + phase);
    const y = c + r * Math.sin(b * t);
    d += `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  return d;
}
