import type { ReactNode } from 'react';

/**
 * Листівкові ілюстрації всередині перлин (viewBox 0 0 100 100, видима частина — коло c(50,48) r42).
 * Кожна сцена — власна векторна картинка в кольорах бренду та маскота Арті.
 */
type U = (n: string) => string;

const Note = ({ x, y, c = '#fff', s = 1, r = 0 }: { x: number; y: number; c?: string; s?: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx="0" cy="0" rx="3.1" ry="2.3" transform="rotate(-22)" fill={c} />
    <rect x="2" y="-10.5" width="1.15" height="10.4" rx=".5" fill={c} />
    <path d="M3.1 -10.5 q4.6 1.2 3.6 5.6 q-.8 -2.6 -3.6 -3" fill={c} />
  </g>
);
const Spark = ({ x, y, s = 1, c = '#fff' }: { x: number; y: number; s?: number; c?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -3.4 Q.5 -.5 3.4 0 Q.5 .5 0 3.4 Q-.5 .5 -3.4 0 Q-.5 -.5 0 -3.4Z" fill={c} />
);

/* ───────── 1. ФОРТЕПІАНО ───────── */
function Piano({ u }: { u: U }) {
  const whites = Array.from({ length: 10 }, (_, i) => 15 + i * 7);
  const blackAfter = [0, 1, 3, 4, 5, 7, 8];
  return (
    <g>
      <defs>
        <linearGradient id={u('pbg')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E7D6FA" /><stop offset=".6" stopColor="#F6D8EC" /><stop offset="1" stopColor="#FBE9D6" /></linearGradient>
        <linearGradient id={u('pbody')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A3E8E" /><stop offset=".5" stopColor="#3C2058" /><stop offset="1" stopColor="#24123A" /></linearGradient>
        <linearGradient id={u('pkey')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#E6DCEF" /></linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${u('pbg')})`} />
      <g transform="translate(10.0 11.0) scale(0.8)">
      <circle cx="50" cy="42" r="30" fill="#fff" opacity=".35" />
      {/* корпус */}
      <rect x="12" y="29" width="76" height="30" rx="5" fill={`url(#${u('pbody')})`} />
      <rect x="12" y="29" width="76" height="4" rx="2" fill="#9A6BC0" opacity=".7" />
      {/* пюпітр з нотами */}
      <path d="M29 27 L71 27 L68 49 L32 49Z" fill="#FFFDF8" stroke="#D8C9B4" strokeWidth=".6" />
      {[32, 36, 40, 44].map((y) => <line key={y} x1="33" x2="67" y1={y} y2={y} stroke="#8d7aa6" strokeWidth=".45" />)}
      <Note x={39} y={42} c="#3C2058" s={.55} /><Note x={47} y={38} c="#3C2058" s={.55} /><Note x={55} y={43} c="#C23B86" s={.55} /><Note x={62} y={39} c="#3C2058" s={.55} />
      {/* золота планка */}
      <rect x="12" y="57" width="76" height="3" fill="#E9B94E" /><rect x="12" y="57" width="76" height="1" fill="#FFE6A0" />
      {/* клавіші */}
      <rect x="13" y="60" width="74" height="22" rx="1.5" fill="#2a1840" />
      {whites.map((x, i) => <rect key={i} x={x - 6.4} y="60.6" width="6.7" height="20.4" rx="1.1" fill={`url(#${u('pkey')})`} stroke="#CDBFDB" strokeWidth=".35" />)}
      {blackAfter.map((i) => <rect key={i} x={whites[i] + .35} y="60.6" width="4.4" height="12.5" rx="1" fill="#1d0f30" />)}
      {/* відблиск лаку */}
      <path d="M16 31 H64" stroke="#fff" strokeWidth="1.2" opacity=".35" strokeLinecap="round" />
      {/* ніжка і підлога */}
      <rect x="14" y="82" width="72" height="6" rx="2" fill="#3C2058" />
      {/* ноти, іскри, квіти */}
      <Note x={21} y={20} c="#C5DB74" s={1.05} r={-8} /><Note x={78} y={17} c="#F2559F" s={1} r={8} /><Note x={14} y={46} c="#A24FE0" s={.8} />
      <Spark x={86} y={36} s={1.1} /><Spark x={30} y={14} s={.8} /><Spark x={68} y={11} s={.7} />
      <g><circle cx="20" cy="76" r="3.3" fill="#F2559F" /><circle cx="25" cy="73" r="2.6" fill="#FFB347" /><circle cx="17" cy="72" r="2.3" fill="#fff" /></g>
      </g>
    </g>
  );
}

/* ───────── 2. ГІТАРА ───────── */
function Guitar({ u }: { u: U }) {
  return (
    <g>
      <defs>
        <linearGradient id={u('gbg')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE1EE" /><stop offset=".6" stopColor="#FFC3DE" /><stop offset="1" stopColor="#FFD9A8" /></linearGradient>
        <radialGradient id={u('gw')} cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#FFC873" /><stop offset=".5" stopColor="#E48A32" /><stop offset="1" stopColor="#8E3F12" /></radialGradient>
        <linearGradient id={u('gn')} x1="0" x2="1"><stop offset="0" stopColor="#5A3320" /><stop offset=".5" stopColor="#8B5A36" /><stop offset="1" stopColor="#4A2917" /></linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${u('gbg')})`} />
      <g transform="translate(7.0 8.0) scale(0.86)">
      <circle cx="26" cy="28" r="20" fill="#fff" opacity=".3" />
      <g transform="rotate(-32 50 52) translate(0 2)">
        {/* гриф і голівка */}
        <rect x="47" y="14" width="6" height="36" fill={`url(#${u('gn')})`} />
        {[20, 25, 30, 35, 40, 45].map((y) => <line key={y} x1="47" x2="53" y1={y} y2={y} stroke="#E9D9A8" strokeWidth=".5" />)}
        <path d="M45.6 3 h8.8 l-.8 12 h-7.2z" fill="#3E2314" />
        {[5.5, 9, 12.5].map((y) => <g key={y}><circle cx="44.2" cy={y} r="1.5" fill="#F3E2A9" /><circle cx="55.8" cy={y} r="1.5" fill="#F3E2A9" /></g>)}
        {/* корпус */}
        <path d="M50 38 C60 38 63 46 61 52 C67 55 69 65 65 73 C61 82 39 82 35 73 C31 65 33 55 39 52 C37 46 40 38 50 38Z" fill={`url(#${u('gw')})`} stroke="#7A3510" strokeWidth=".9" />
        <path d="M50 38 C60 38 63 46 61 52 C67 55 69 65 65 73 C61 82 39 82 35 73 C31 65 33 55 39 52 C37 46 40 38 50 38Z" fill="none" stroke="#FFE1A8" strokeWidth=".5" transform="translate(0 .6) scale(.99)" opacity=".5" />
        <circle cx="50" cy="60" r="5.6" fill="#2A140A" /><circle cx="50" cy="60" r="6.8" fill="none" stroke="#F8D790" strokeWidth="1" /><circle cx="50" cy="60" r="8.2" fill="none" stroke="#7A3510" strokeWidth=".5" />
        <path d="M43 70 h14 v3.4 h-14z" fill="#2E190D" /><circle cx="45.5" cy="71.7" r=".6" fill="#fff" /><circle cx="54.5" cy="71.7" r=".6" fill="#fff" />
        {/* струни */}
        {[48.4, 49.5, 50.5, 51.6].map((x) => <line key={x} x1={x} x2={(x - 50) * 1.4 + 50} y1="14" y2="71.5" stroke="#F4EBDD" strokeWidth=".3" opacity=".95" />)}
        {/* відблиск */}
        <path d="M40 55 q-3 8 0 16" stroke="#fff" strokeWidth="1.6" fill="none" opacity=".4" strokeLinecap="round" />
      </g>
      <Note x={78} y={30} c="#fff" s={1.1} r={10} /><Note x={84} y={50} c="#A24FE0" s={.9} /><Note x={16} y={66} c="#F2559F" s={1} r={-8} />
      <Spark x={22} y={22} s={1} /><Spark x={80} y={72} s={.8} />
      </g>
    </g>
  );
}

/* ───────── 3. УКУЛЕЛЕ ───────── */
function Ukulele({ u }: { u: U }) {
  const rays = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
  return (
    <g>
      <defs>
        <radialGradient id={u('ubg')} cx="50%" cy="38%" r="75%"><stop offset="0" stopColor="#FFF7A8" /><stop offset=".55" stopColor="#E3EF6A" /><stop offset="1" stopColor="#A9CB2E" /></radialGradient>
        <radialGradient id={u('uw')} cx="36%" cy="28%" r="85%"><stop offset="0" stopColor="#FFF0A0" /><stop offset=".4" stopColor="#FFC83D" /><stop offset=".85" stopColor="#E08A12" /><stop offset="1" stopColor="#A45A06" /></radialGradient>
        <linearGradient id={u('un')} x1="0" x2="1"><stop offset="0" stopColor="#7A4A22" /><stop offset=".5" stopColor="#B8803F" /><stop offset="1" stopColor="#6A3E1B" /></linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${u('ubg')})`} />
      <g transform="translate(5.0 6.0) scale(0.9)">
      {/* сонце та промені */}
      <g transform="translate(50 36)" opacity=".5">{rays.map((a) => <path key={a} transform={`rotate(${a})`} d="M-2.6 -14 L0 -62 L2.6 -14Z" fill="#FFFBD0" />)}</g>
      <circle cx="50" cy="36" r="13" fill="#FFE45C" opacity=".9" />
      {/* тропічний листок і гібіскус */}
      <path d="M8 90 C10 62 24 50 42 48 C32 56 28 70 30 90Z" fill="#2E9B58" opacity=".95" />
      <path d="M12 88 C16 68 24 58 38 52" stroke="#1D7A41" strokeWidth=".9" fill="none" />
      <path d="M96 84 C84 70 80 58 84 44 C90 56 98 64 98 84Z" fill="#2E9B58" opacity=".9" />
      <g transform="translate(80 66)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cx="0" cy="-5.2" rx="3.6" ry="5.6" fill="#FF5A99" />)}<circle r="2.2" fill="#FFE45C" /><path d="M0 0 L0 -7" stroke="#C21B64" strokeWidth=".8" /></g>
      {/* укулеле */}
      <g transform="rotate(26 50 56) translate(50 54) scale(1.18) translate(-50 -54) translate(-6 4) scale(.94)">
        <rect x="47" y="26" width="6" height="20" rx=".8" fill={`url(#${u('un')})`} />
        {[30, 34, 38, 42].map((y) => <line key={y} x1="47" x2="53" y1={y} y2={y} stroke="#F2E4B3" strokeWidth=".55" />)}
        {[33, 40].map((y) => <circle key={y} cx="50" cy={y} r=".6" fill="#F2E4B3" />)}
        <path d="M44 16 Q50 12 56 16 L54.8 27 H45.2Z" fill="#5A3318" />
        {[[43.2, 18.5], [43.6, 23], [56.8, 18.5], [56.4, 23]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.5" fill="#FFF8E0" stroke="#D9C38A" strokeWidth=".3" />)}
        {/* корпус */}
        <path d="M50 38 C59 38 62 45 60 50 C68 53 70 64 66 72 C62 80 38 80 34 72 C30 64 32 53 40 50 C38 45 41 38 50 38Z" fill={`url(#${u('uw')})`} stroke="#9A5206" strokeWidth=".9" />
        <path d="M50 40.5 C57.5 40.5 60 46 58.4 50.6 C65.6 53.4 67.4 64 63.8 71 C60.4 78 39.6 78 36.2 71 C32.6 64 34.4 53.4 41.6 50.6 C40 46 42.5 40.5 50 40.5Z" fill="none" stroke="#FFF2B0" strokeWidth=".7" opacity=".8" />
        <circle cx="50" cy="60" r="5.4" fill="#3A1D08" />
        <circle cx="50" cy="60" r="7" fill="none" stroke="#4CB85A" strokeWidth="1.4" /><circle cx="50" cy="60" r="7" fill="none" stroke="#FFF6C8" strokeWidth=".5" strokeDasharray="1.2 1.2" />
        <path d="M43.5 69.5 h13 v3.2 h-13z" fill="#3A1D08" />
        {[48.6, 49.5, 50.5, 51.4].map((x) => <line key={x} x1={x} x2={(x - 50) * 1.5 + 50} y1="27" y2="71" stroke="#FFFDF2" strokeWidth=".35" />)}
        <path d="M39.5 56 q-2.6 8 .4 14" stroke="#fff" strokeWidth="1.7" fill="none" opacity=".55" strokeLinecap="round" />
      </g>
      <Note x={20} y={30} c="#fff" s={1.1} r={-10} /><Note x={78} y={26} c="#7B2FA0" s={.9} r={8} />
      <Spark x={86} y={50} s={1} /><Spark x={14} y={52} s={.8} />
      </g>
    </g>
  );
}

/* ───────── 4. БАЯН / АКОРДЕОН ───────── */
function Accordion({ u }: { u: U }) {
  const pleats = Array.from({ length: 9 }, (_, i) => 33 + i * 3.8);
  const btn = (cx: number, rows: number, cols: number) =>
    Array.from({ length: rows * cols }, (_, k) => {
      const r = Math.floor(k / cols), c = k % cols;
      return <g key={`${cx}-${k}`}><circle cx={cx + c * 4.4} cy={38.4 + r * 4.9} r="1.85" fill="#fff" /><circle cx={cx + c * 4.4} cy={38.4 + r * 4.9} r="1.85" fill="none" stroke="#9aa0ad" strokeWidth=".35" /><circle cx={cx + c * 4.4 - .5} cy={38.4 + r * 4.9 - .5} r=".6" fill="#fff" /></g>;
    });
  return (
    <g>
      <defs>
        <linearGradient id={u('abg')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9B8" /><stop offset=".6" stopColor="#FFC66B" /><stop offset="1" stopColor="#FF9F4A" /></linearGradient>
        <linearGradient id={u('ab')} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7C0F22" /><stop offset=".45" stopColor="#D32F47" /><stop offset="1" stopColor="#8E1429" /></linearGradient>
        <linearGradient id={u('apl')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#E7DCC6" /></linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${u('abg')})`} />
      <g transform="translate(7.0 8.0) scale(0.86)">
      <ellipse cx="50" cy="52" rx="42" ry="34" fill="#fff" opacity=".28" />
      <g transform="rotate(-7 50 54)">
        {/* міх */}
        {pleats.map((x, i) => (
          <path key={i} d={`M${x} ${35 - Math.abs(4 - i) * .55} h3.8 v${32 + Math.abs(4 - i) * 1.1} h-3.8z`} fill={i % 2 ? '#F2E6CE' : `url(#${u('apl')})`} stroke="#A52A3E" strokeWidth=".5" />
        ))}
        <rect x="33" y="33.2" width="34.2" height="2.2" fill="#2a1a22" opacity=".85" /><rect x="33" y="66.4" width="34.2" height="2.2" fill="#2a1a22" opacity=".85" />
        {/* ліва частина (баси) */}
        <rect x="13" y="31" width="20.5" height="40" rx="3" fill={`url(#${u('ab')})`} stroke="#4a0a16" strokeWidth=".7" />
        <rect x="16.4" y="34" width="14" height="34" rx="2" fill="#1d1d26" />
        {btn(19.6, 6, 3)}
        <rect x="13" y="31" width="20.5" height="3" rx="1.5" fill="#F3F0EA" opacity=".9" /><rect x="13" y="68" width="20.5" height="3" rx="1.5" fill="#F3F0EA" opacity=".9" />
        {/* права частина (мелодія) */}
        <rect x="66.7" y="31" width="20.5" height="40" rx="3" fill={`url(#${u('ab')})`} stroke="#4a0a16" strokeWidth=".7" />
        <rect x="69.7" y="34" width="14.4" height="34" rx="2" fill="#1d1d26" />
        {btn(73, 6, 3)}
        <rect x="66.7" y="31" width="20.5" height="3" rx="1.5" fill="#F3F0EA" opacity=".9" /><rect x="66.7" y="68" width="20.5" height="3" rx="1.5" fill="#F3F0EA" opacity=".9" />
        {/* декор */}
        {[[14.6, 32.6], [31.9, 32.6], [14.6, 69.4], [31.9, 69.4], [68.3, 32.6], [85.6, 32.6], [68.3, 69.4], [85.6, 69.4]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.1" fill="#F6D774" stroke="#A9801B" strokeWidth=".25" />)}
        <path d="M13 52 Q20 49 28 52" stroke="#F6D774" strokeWidth=".9" fill="none" opacity=".0" />
        {/* ремінь */}
        <path d="M18 30 Q14 22 24 16" stroke="#4B2A16" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M82 30 Q86 22 76 16" stroke="#4B2A16" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M13 38 Q16 34 20 31" stroke="#fff" strokeWidth="1.2" opacity=".35" fill="none" strokeLinecap="round" />
      </g>
      <Note x={20} y={22} c="#fff" s={1.1} r={-8} /><Note x={80} y={22} c="#7B2FA0" s={1} r={8} /><Note x={50} y={16} c="#F2559F" s={.85} />
      <Spark x={86} y={62} s={1.1} /><Spark x={12} y={62} s={.9} /><Spark x={50} y={83} s={.7} />
      </g>
    </g>
  );
}

/* ───────── 5. СОЛЬНИЙ СПІВ ───────── */
function Voice({ u }: { u: U }) {
  return (
    <g>
      <defs>
        <linearGradient id={u('vbg')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7B2FA0" /><stop offset=".55" stopColor="#D653D0" /><stop offset="1" stopColor="#FF9ACB" /></linearGradient>
        <radialGradient id={u('vh')} cx="38%" cy="32%" r="80%"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#CFD3DC" /><stop offset="1" stopColor="#7C8394" /></radialGradient>
        <linearGradient id={u('vg')} x1="0" x2="1"><stop offset="0" stopColor="#B8801F" /><stop offset=".45" stopColor="#FFE08A" /><stop offset="1" stopColor="#A06A12" /></linearGradient>
        <linearGradient id={u('vl')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${u('vbg')})`} />
      <g transform="translate(5.0 6.0) scale(0.9)">
      <path d="M50 -4 L18 90 H82Z" fill={`url(#${u('vl')})`} opacity=".55" />
      {/* хвилі звуку */}
      {[16, 23, 30].map((r, i) => <g key={r}><path d={`M${50 - r} ${34 - r * .55} a${r} ${r} 0 0 0 0 ${r * 1.1}`} stroke="#fff" strokeWidth="1.2" fill="none" opacity={.8 - i * .2} strokeLinecap="round" /><path d={`M${50 + r} ${34 - r * .55} a${r} ${r} 0 0 1 0 ${r * 1.1}`} stroke="#fff" strokeWidth="1.2" fill="none" opacity={.8 - i * .2} strokeLinecap="round" /></g>)}
      {/* мікрофон */}
      <g>
        <rect x="46.2" y="52" width="7.6" height="24" rx="3" fill={`url(#${u('vg')})`} />
        <rect x="44" y="70" width="12" height="4" rx="2" fill="#7A4D0B" />
        <rect x="48.6" y="74" width="2.8" height="14" fill="#5B5F6C" /><ellipse cx="50" cy="89" rx="12" ry="2.8" fill="#3B3F4C" />
        <ellipse cx="50" cy="35" rx="13.5" ry="17" fill={`url(#${u('vh')})`} stroke="#6F7686" strokeWidth=".8" />
        {[-10, -5, 0, 5, 10].map((o) => <path key={o} d={`M${50 + o} 20 Q${50 + o * 1.25} 35 ${50 + o} 50`} stroke="#6F7686" strokeWidth=".45" fill="none" opacity=".75" />)}
        {[24, 30, 36, 42, 47].map((y) => <path key={y} d={`M37.5 ${y} Q50 ${y + 3} 62.5 ${y}`} stroke="#6F7686" strokeWidth=".45" fill="none" opacity=".75" />)}
        <rect x="36" y="46" width="28" height="5" rx="2.5" fill={`url(#${u('vg')})`} />
        <ellipse cx="44" cy="26" rx="3.2" ry="5.6" fill="#fff" opacity=".6" transform="rotate(15 44 26)" />
      </g>
      <Note x={20} y={62} c="#fff" s={1.15} r={-8} /><Note x={80} y={58} c="#C5DB74" s={1.1} r={8} /><Note x={78} y={26} c="#FFE08A" s={.85} /><Note x={22} y={34} c="#FFD1EA" s={.8} />
      <Spark x={14} y={80} s={1} /><Spark x={88} y={78} s={.8} />
      </g>
    </g>
  );
}

/* ───────── 6. ОБРАЗОТВОРЧЕ МИСТЕЦТВО ───────── */
function Visual({ u }: { u: U }) {
  const blobs: [number, number, number, string][] = [[34, 46, 5.2, '#E9344E'], [46, 39, 5, '#FFB703'], [59, 40, 5, '#7BCF3A'], [69, 49, 5, '#2E9BE6'], [67, 62, 4.8, '#8E4FE0'], [35, 62, 4.8, '#FF6FB5']];
  return (
    <g>
      <defs>
        <linearGradient id={u('cbg')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2FFC4" /><stop offset=".55" stopColor="#E3D2FA" /><stop offset="1" stopColor="#FFD3E8" /></linearGradient>
        <radialGradient id={u('cp')} cx="38%" cy="30%" r="85%"><stop offset="0" stopColor="#F9D79B" /><stop offset=".6" stopColor="#D9A25A" /><stop offset="1" stopColor="#A6672B" /></radialGradient>
        <linearGradient id={u('ch')} x1="0" x2="1"><stop offset="0" stopColor="#7A4A22" /><stop offset=".5" stopColor="#C58A4A" /><stop offset="1" stopColor="#6A3E1B" /></linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${u('cbg')})`} />
      <g transform="translate(9.0 10.0) scale(0.82)">
      {/* бризки */}
      <circle cx="18" cy="26" r="6" fill="#FF6FB5" opacity=".55" /><circle cx="84" cy="24" r="5" fill="#7BCF3A" opacity=".6" /><circle cx="80" cy="82" r="7" fill="#8E4FE0" opacity=".4" /><circle cx="22" cy="78" r="4" fill="#FFB703" opacity=".7" />
      {/* палітра */}
      <path d="M50 24 C74 22 90 38 86 58 C83 74 66 82 52 78 C44 76 46 68 40 67 C30 66 15 62 14 48 C13 34 30 25 50 24Z" fill={`url(#${u('cp')})`} stroke="#7A4A22" strokeWidth=".9" />
      <path d="M50 26.5 C71 25 85 38 82 56" stroke="#FFF1C9" strokeWidth="1" fill="none" opacity=".6" strokeLinecap="round" />
      <ellipse cx="40" cy="58" rx="4.2" ry="3.2" fill="#F0E7D2" opacity=".0" />
      {blobs.map(([x, y, r, c], i) => <g key={i}><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x - r * .3} cy={y - r * .35} r={r * .32} fill="#fff" opacity=".7" /></g>)}
      {/* пензлик */}
      <g transform="rotate(-38 50 52)">
        <rect x="46.8" y="6" width="6.4" height="40" rx="3" fill={`url(#${u('ch')})`} />
        <rect x="46.2" y="45" width="7.6" height="9" fill="#C9D0DA" stroke="#8D96A6" strokeWidth=".4" />
        {[48, 50, 52].map((y) => <line key={y} x1="46.2" x2="53.8" y1={y} y2={y} stroke="#8D96A6" strokeWidth=".35" />)}
        <path d="M46.4 54 Q50 70 53.6 54Z" fill="#E9344E" /><path d="M48 60 Q50 68 52 60Z" fill="#FF8FA3" />
      </g>
      <path d="M72 14 q3 5 0 8 q-3 -3 0 -8Z" fill="#2E9BE6" /><Spark x={14} y={50} s={1} /><Spark x={90} y={44} s={.8} />
      </g>
    </g>
  );
}

export function pearlArt(id: string | undefined, u: U): ReactNode | null {
  switch (id) {
    case 'harmony': return <Piano u={u} />;
    case 'rhythm': return <Guitar u={u} />;
    case 'sun': return <Ukulele u={u} />;
    case 'sound': return <Accordion u={u} />;
    case 'voice': return <Voice u={u} />;
    case 'color': return <Visual u={u} />;
    default: return null;
  }
}
