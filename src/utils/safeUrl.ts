/** Дозволяє лише http(s)-адреси (захист від javascript:/data: у налаштуваннях контактів). */
export function safeUrl(u: string | null | undefined): string | null {
  if (!u) return null;
  try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:' ? x.toString() : null; } catch { return null; }
}
