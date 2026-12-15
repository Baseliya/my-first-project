import { Image as ImageIcon, Music, Palette } from 'lucide-react';

/** Нейтральна заглушка у фірмовому стилі (лінії гармонографа + іконка). Замініть справжнім фото. */
export function Placeholder({ label = 'Тут буде фотографія', className, kind = 'image' }: { label?: string; className?: string; kind?: 'image' | 'music' | 'art' }) {
  const I = kind === 'music' ? Music : kind === 'art' ? Palette : ImageIcon;
  return (
    <div className={`placeholder ${className ?? ''}`} role="img" aria-label={label}>
      <svg className="placeholder__art" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-10 78 C30 30 70 120 110 74 S170 36 210 70" fill="none" stroke="#C5DB74" strokeWidth="1.2" opacity=".8" />
        <path d="M-10 92 C30 44 70 134 110 88 S170 50 210 84" fill="none" stroke="#DFA0BF" strokeWidth="1.2" opacity=".8" />
        <path d="M-10 64 C30 16 70 106 110 60 S170 22 210 56" fill="none" stroke="#A69ABF" strokeWidth="1.2" opacity=".8" />
      </svg>
      <span className="placeholder__ico"><I size={26} strokeWidth={1.5} aria-hidden="true" /></span>
      <span className="placeholder__t">{label}</span>
    </div>
  );
}
