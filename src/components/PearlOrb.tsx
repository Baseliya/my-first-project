import { useId } from 'react';
import { explorerPearl, type Pearl } from '../data/pearls';

interface Props { pearl: Pick<Pearl, 'name' | 'colors'> | typeof explorerPearl; size?: number; locked?: boolean; label?: boolean }

/** Стилізована перлинна сфера у фірмовій палітрі. */
export function PearlOrb({ pearl, size = 96, locked, label }: Props) {
  const id = useId().replace(/:/g, '');
  const [light, main, dark] = pearl.colors;
  return (
    <figure className="pearl" style={{ width: size, opacity: locked ? 0.45 : 1 }}>
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={pearl.name}>
        <defs>
          <radialGradient id={`g${id}`} cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor={light} /><stop offset=".55" stopColor={main} /><stop offset="1" stopColor={dark} />
          </radialGradient>
          <radialGradient id={`s${id}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx="50" cy="94" rx="26" ry="4" fill="#281D35" opacity=".18" />
        <circle cx="50" cy="48" r="40" fill={`url(#g${id})`} />
        <ellipse cx="38" cy="32" rx="14" ry="9" fill={`url(#s${id})`} transform="rotate(-30 38 32)" />
        <path d="M18 56 Q50 80 82 56" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" fill="none" />
      </svg>
      {label && <figcaption>{pearl.name}</figcaption>}
    </figure>
  );
}
