/** tel:-посилання з українського номера (лише цифри). */
export function telHref(p: string | null | undefined): string | null {
  const d = (p ?? '').replace(/\D/g, '');
  if (d.length === 10 && d.startsWith('0')) return `tel:+38${d}`;
  if (d.length === 12 && d.startsWith('380')) return `tel:+${d}`;
  return null;
}

/** Дозволяє лише http(s)-адреси (захист від javascript:/data: у налаштуваннях контактів). */
export function safeUrl(u: string | null | undefined): string | null {
  if (!u) return null;
  try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:' ? x.toString() : null; } catch { return null; }
}
