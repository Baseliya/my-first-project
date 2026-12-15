import { useState, type CSSProperties } from 'react';
import type { MediaRef } from '../data/types';
import { Placeholder } from './Placeholder';

interface Props { media?: MediaRef | null; className?: string; style?: CSSProperties; eager?: boolean; fallbackLabel?: string; position?: string; kind?: 'image' | 'music' | 'art' }

/** Оптимізоване фото: lazy-завантаження, альтернативний текст, заглушка при відсутньому файлі. */
export function Photo({ media, className, style, eager, fallbackLabel, position, kind }: Props) {
  const [failed, setFailed] = useState(false);
  if (!media || failed) return <Placeholder label={fallbackLabel} className={className} kind={kind} />;
  return <img src={media.src} alt={media.alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: position, ...style }} onError={() => setFailed(true)} />;
}
