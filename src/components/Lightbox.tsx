import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaRef } from '../data/types';

interface Props { items: { media: MediaRef; title?: string; description?: string }[]; index: number; onClose: () => void; onIndex: (i: number) => void }

/** Перегляд фотографій у збільшеному форматі (клавіатура: Esc, ← →). */
export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const cur = items[index];
  const go = (d: number) => onIndex((index + d + items.length) % items.length);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; prev?.focus(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Перегляд фотографії" ref={ref} tabIndex={-1} onClick={onClose}>
      <button className="icon-btn lightbox__close" onClick={onClose} aria-label="Закрити"><X /></button>
      {items.length > 1 && <button className="icon-btn lightbox__prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Попередня"><ChevronLeft /></button>}
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={cur.media.src} alt={cur.media.alt} />
        <figcaption><b>{cur.title}</b>{cur.description && <span> — {cur.description}</span>}</figcaption>
      </figure>
      {items.length > 1 && <button className="icon-btn lightbox__next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Наступна"><ChevronRight /></button>}
    </div>
  );
}
