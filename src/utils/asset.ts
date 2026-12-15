/** Шлях до файлів із public/ незалежно від base (корінь сайту, підпапка або вбудований перегляд). */
export const asset = (path: string) => (import.meta.env?.BASE_URL ?? "/") + path.replace(/^\//, '');
