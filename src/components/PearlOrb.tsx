import { useId } from 'react';
import { Guitar, Mic, Palette, Piano, Sparkles } from 'lucide-react';
import { explorerPearl, vividColors, type Pearl } from '../data/pearls';
import { pearlArt } from './PearlArt';

type P = Pick<Pearl, 'name' | 'colors'> & { id?: string };
interface Props { pearl: P | typeof explorerPearl; size?: number; locked?: boolean; label?: boolean; vivid?: boolean; art?: boolean }

const ukulele = (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="15.5" r="4.6" /><circle cx="7.4" cy="11.2" r="2.6" /><circle cx="9" cy="15.5" r="1.3" />
    <path d="M10 10.5 L19.5 3.5" /><path d="M18 2.6 L21 5.2" />
  </g>
);
const accordion = (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="6" width="4" height="12" rx="1" /><rect x="17.5" y="6" width="4" height="12" rx="1" />
    <path d="M6.5 7 L9 17 L11 7 L13 17 L15 7 L17.5 17" />
  </g>
);

/** Символ напряму, вписаний у перлину (24×24, штрих). */
function Symbol({ id }: { id?: string }) {
  const common = { size: 24, strokeWidth: 1.5 } as const;
  switch (id) {
    case 'harmony': return <Piano {...common} />;
    case 'rhythm': return <Guitar {...common} />;
    case 'sun': return ukulele;
    case 'sound': return accordion;
    case 'voice': return <Mic {...common} />;
    case 'color': return <Palette {...common} />;
    default: return <Sparkles {...common} />;
  }
}

/** Перламутрова перлина: м'які переливи + індивідуальний символ напряму. */
export function PearlOrb({ pearl, size = 96, locked, label, vivid, art }: Props) {
  const uid = useId().replace(/:/g, '');
  const pid = (pearl as P).id;
  const [light, main] = (vivid && pid && vividColors[pid]) || pearl.colors;
  const rot = ({ harmony: 20, rhythm: 70, sun: 130, sound: 200, voice: 260, color: 310 } as Record<string, number>)[pid ?? ''] ?? 0;
  const scene = art ? pearlArt(pid, (n) => `${n}${uid}`) : null;
  if (scene) {
    return (
      <figure className="pearl pearl--art" style={{ width: size, opacity: locked ? 0.45 : 1 }}>
        <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={pearl.name}>
          <defs>
            <clipPath id={`k${uid}`}><circle cx="50" cy="48" r="42" /></clipPath>
            <radialGradient id={`r${uid}`} cx="50%" cy="50%" r="50%"><stop offset=".7" stopColor="#281D35" stopOpacity="0" /><stop offset="1" stopColor="#281D35" stopOpacity=".42" /></radialGradient>
            <radialGradient id={`s${uid}`} cx="34%" cy="26%" r="60%"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
            <filter id={`f${uid}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.6" /></filter>
          </defs>
          <ellipse cx="50" cy="95" rx="25" ry="3.6" fill="#281D35" opacity=".2" />
          <g clipPath={`url(#k${uid})`}><g transform="translate(0 -2)">{scene}</g>
            <circle cx="50" cy="48" r="42" fill={`url(#r${uid})`} />
            <circle cx="50" cy="48" r="42" fill={`url(#s${uid})`} />
            <ellipse cx="35" cy="27" rx="14" ry="7.5" fill="#fff" opacity=".7" transform="rotate(-32 35 27)" filter={`url(#f${uid})`} />
            <circle cx="29" cy="23" r="2" fill="#fff" opacity=".95" />
          </g>
          <circle cx="50" cy="48" r="42" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="1.6" />
          <circle cx="50" cy="48" r="42.8" fill="none" stroke="#A69ABF" strokeOpacity=".5" strokeWidth=".8" />
        </svg>
        {label && <figcaption>{pearl.name}</figcaption>}
      </figure>
    );
  }
  return (
    <figure className="pearl" style={{ width: size, opacity: locked ? 0.45 : 1 }}>
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={pearl.name}>
        <defs>
          <radialGradient id={`b${uid}`} cx="36%" cy="30%" r="78%">
            <stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor={light} /><stop offset=".85" stopColor={main} /><stop offset="1" stopColor="#8d7aa6" />
          </radialGradient>
          <linearGradient id={`i${uid}`} x1="0" y1="0" x2="1" y2="1" gradientTransform={`rotate(${rot} .5 .5)`}>
            <stop offset="0" stopColor="#DFA0BF" stopOpacity=".55" /><stop offset=".38" stopColor="#F6F1EA" stopOpacity="0" />
            <stop offset=".62" stopColor="#C5DB74" stopOpacity=".4" /><stop offset="1" stopColor="#A69ABF" stopOpacity=".6" />
          </linearGradient>
          <radialGradient id={`r${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset=".72" stopColor="#281D35" stopOpacity="0" /><stop offset="1" stopColor="#281D35" stopOpacity=".28" />
          </radialGradient>
          <filter id={`f${uid}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" /></filter>
        </defs>
        <ellipse cx="50" cy="95" rx="24" ry="3.6" fill="#281D35" opacity=".16" />
        <circle cx="50" cy="48" r="42" fill={`url(#b${uid})`} />
        <circle cx="50" cy="48" r="42" fill={`url(#i${uid})`} />
        <circle cx="50" cy="48" r="42" fill={`url(#r${uid})`} />
        <ellipse cx="36" cy="30" rx="15" ry="8.5" fill="#fff" opacity=".85" transform="rotate(-32 36 30)" filter={`url(#f${uid})`} />
        <circle cx="30" cy="26" r="2.4" fill="#fff" />
        <g transform="translate(50 53) scale(1.55) translate(-12 -12)" fill="none">
          <g transform="translate(.5 .6)" stroke="#fff" strokeOpacity=".55"><Symbol id={pid} /></g>
          <g stroke="#3a2b52" strokeOpacity=".92"><Symbol id={pid} /></g>
        </g>
      </svg>
      {label && <figcaption>{pearl.name}</figcaption>}
    </figure>
  );
}
