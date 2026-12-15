/** Нейтральна графічна заглушка у фірмовому стилі — замінюється оригінальним фото. */
export function Placeholder({ label = 'Тут буде фотографія', className }: { label?: string; className?: string }) {
  return (
    <div className={`placeholder ${className ?? ''}`} role="img" aria-label={label}>
      <svg viewBox="0 0 200 120" aria-hidden="true"><path d="M0 70 C40 30 70 110 110 70 S170 40 200 70" fill="none" stroke="#C5DB74" strokeWidth="2" /><path d="M0 85 C40 45 70 125 110 85 S170 55 200 85" fill="none" stroke="#DFA0BF" strokeWidth="2" /><circle cx="100" cy="40" r="10" fill="#A69ABF" opacity=".7" /></svg>
      <span>{label}</span>
    </div>
  );
}
