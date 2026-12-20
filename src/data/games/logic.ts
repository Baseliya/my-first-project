import { getPainting } from './paintings';
import type { Game, GameStatus, LabRole, MediaItem, PlayResult, ScoreOut, Scoring } from './types';
import { NOTES } from './types';

// ---------- Підрахунок балів (єдиний для всіх шаблонів) ----------
export function computeScore(s: Scoring, r: PlayResult): ScoreOut {
  const max = Math.max(0, r.total * s.perCorrect);
  const points = Math.max(0, Math.min(max, r.correct * s.perCorrect - r.hints * s.hintPenalty));
  const percent = max === 0 ? 0 : Math.round((points / max) * 100);
  return { points, max, percent, passed: percent >= s.passPercent };
}

// ---------- Права та робочий процес погодження ----------
export type Action = 'create' | 'edit' | 'duplicate' | 'submit' | 'approve' | 'reject' | 'publish' | 'hide' | 'unhide' | 'archive' | 'restore' | 'delete' | 'reorder' | 'preview';
export const ACTION_LABEL: Record<Action, string> = {
  create: 'Створити', edit: 'Редагувати', duplicate: 'Дублювати', submit: 'Надіслати на погодження', approve: 'Погодити', reject: 'Повернути на доопрацювання', publish: 'Опублікувати',
  hide: 'Тимчасово приховати', unhide: 'Показати знову', archive: 'В архів', restore: 'Відновити з архіву', delete: 'Видалити', reorder: 'Змінити порядок', preview: 'Попередній перегляд',
};
export const ROLE_LABEL: Record<LabRole, string> = { director: 'Директор', editor: 'Уповноважений редактор', teacher: 'Викладач', student: 'Учень' };

/**
 * Матриця прав. Викладач працює лише зі СВОЇМИ чернетками; публікація можлива тільки після погодження
 * адміністрацією (директор). У продакшні ця самa перевірка виконується НА СЕРВЕРІ.
 */
export function can(role: LabRole | null, action: Action, g?: Pick<Game, 'status' | 'authorRole' | 'author'>, user = 'Викладач (демо)'): boolean {
  if (!role || role === 'student') return false;
  const st: GameStatus | undefined = g?.status;
  switch (role) {
    case 'director':
      if (action === 'publish') return st === 'approved' || st === 'hidden' || st === 'draft' || st === 'review';   // директор може публікувати й напряму (він і є «адміністрація»)
      if (action === 'approve' || action === 'reject') return st === 'review';
      if (action === 'submit') return st === 'draft';
      if (action === 'hide') return st === 'published';
      if (action === 'unhide') return st === 'hidden';
      if (action === 'archive') return st !== 'archived';
      if (action === 'restore') return st === 'archived';
      return true; // create, edit, duplicate, delete, reorder, preview
    case 'editor':
      if (action === 'publish') return st === 'approved' || st === 'hidden';       // лише ПОГОДЖЕНІ
      if (action === 'approve' || action === 'reject' || action === 'delete' || action === 'restore') return false;
      if (action === 'submit') return st === 'draft';
      if (action === 'hide') return st === 'published';
      if (action === 'unhide') return st === 'hidden';
      if (action === 'archive') return st === 'hidden' || st === 'draft';
      if (action === 'edit') return st !== 'archived';
      return true; // create, duplicate, reorder, preview
    case 'teacher': {
      const own = !g || (g.authorRole === 'teacher' && g.author === user);
      if (action === 'create') return true;
      if (action === 'preview') return true;
      if (action === 'duplicate') return true;                                    // копія стає ЧЕРНЕТКОЮ викладача
      if (action === 'edit') return own && st === 'draft';
      if (action === 'submit') return own && st === 'draft';
      return false;
    }
  }
}

// ---------- Перевірка гри перед погодженням/публікацією ----------
export function validateGame(g: Game): string[] {
  const e: string[] = [];
  if (g.title.trim().length < 3) e.push('Вкажіть назву гри (від 3 символів).');
  if (!g.subject) e.push('Оберіть предмет.');
  if (!g.grade) e.push('Оберіть клас.');
  if (g.topic.trim().length < 2) e.push('Вкажіть тему.');
  if (g.scoring.perCorrect <= 0) e.push('Бали за правильну відповідь мають бути більшими за 0.');
  if (g.scoring.passPercent < 0 || g.scoring.passPercent > 100) e.push('Прохідний відсоток — від 0 до 100.');
  const mediaIds = new Set(g.media.map((m) => m.id));
  switch (g.type) {
    case 'quiz': case 'audioQuiz': case 'color':
      if (g.questions.length < 1) e.push('Додайте хоча б одне запитання.');
      g.questions.forEach((q, i) => {
        const n = i + 1;
        if (!q.q.trim()) e.push(`Запитання ${n}: порожній текст.`);
        if (q.options.length < 2) e.push(`Запитання ${n}: потрібно щонайменше 2 варіанти.`);
        if (q.options.some((o) => !o.text.trim())) e.push(`Запитання ${n}: є порожній варіант відповіді.`);
        if (q.correct < 0 || q.correct >= q.options.length) e.push(`Запитання ${n}: не обрано правильну відповідь.`);
        if (g.type === 'audioQuiz' && !q.media) e.push(`Запитання ${n}: додайте звук (нота або файл).`);
        if (q.media && q.media.kind !== 'note' && !mediaIds.has(q.media.mediaId)) e.push(`Запитання ${n}: файл не знайдено в медіатеці.`);
        if (q.media?.kind === 'note' && !NOTES[q.media.note]) e.push(`Запитання ${n}: невідома нота.`);
      });
      break;
    case 'matching':
      if (g.pairs.length < 2) e.push('Потрібно щонайменше 2 пари.');
      if (g.pairs.some((p) => !p.left.trim() || !p.right.trim())) e.push('Є порожня пара.');
      break;
    case 'memory':
      if (g.notes.length < 2 || g.notes.length > 8) e.push('Для гри на пам’ять оберіть від 2 до 8 нот.');
      break;
    case 'sequence':
      if (g.items.length < 3) e.push('Потрібно щонайменше 3 елементи послідовності.');
      if (g.items.some((x) => !x.trim())) e.push('Є порожній елемент послідовності.');
      if (!g.prompt.trim()) e.push('Додайте формулювання завдання.');
      break;
    case 'rhythm':
      if (!g.pattern.some(Boolean)) e.push('Ритмічний малюнок не має жодного удару.');
      if (g.bpm < 40 || g.bpm > 180) e.push('Темп — від 40 до 180 уд/хв.');
      break;
    case 'quest':
      if (g.steps.length < 1) e.push('Додайте хоча б один крок квесту.');
      if (g.steps.some((s) => !s.title.trim())) e.push('У кроці квесту немає назви.');
      break;
    case 'puzzle':
      if (!getPainting(g.paintingId)) e.push('Оберіть картину зі списку.');
      if (g.grid !== 5 && g.grid !== 10) e.push('Розмір пазла: 5×5 або 10×10.');
      break;
    case 'module':
      if (g.html.trim().length < 20) e.push('Модуль порожній.');
      if (/<(iframe|object|embed)\b/i.test(g.html)) e.push('Вкладені iframe/object/embed заборонені в ізольованих модулях.');
      if (/(https?:)?\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(g.html.replace(/<meta[^>]*>/gi, ''))) e.push('Зовнішні адреси в модулі заборонені: усі ресурси мають бути вбудовані.');
      break;
  }
  if (g.reward && (g.reward.minPercent < 0 || g.reward.minPercent > 100)) e.push('Поріг для перлини — від 0 до 100.');
  return e;
}

// ---------- Медіа: перевірка файлів ----------
export const MEDIA_RULES = {
  image: { types: ['image/png', 'image/jpeg', 'image/webp'], max: 5 * 1024 * 1024, label: 'PNG, JPG, WEBP до 5 МБ' },
  audio: { types: ['audio/mpeg', 'audio/ogg', 'audio/wav', 'audio/x-wav'], max: 10 * 1024 * 1024, label: 'MP3, OGG, WAV до 10 МБ' },
  video: { types: ['video/mp4', 'video/webm'], max: 20 * 1024 * 1024, label: 'MP4, WEBM до 20 МБ (демо-ліміт)' },
} as const;
export function validateMedia(kind: MediaItem['kind'], f: { name: string; type: string; size: number }): string | null {
  const r = MEDIA_RULES[kind];
  if (!(r.types as readonly string[]).includes(f.type)) return `Недопустимий тип файлу. Дозволено: ${r.label}.`;
  if (f.size > r.max) return `Файл завеликий. Дозволено: ${r.label}.`;
  if (/\.(exe|js|html?|svg|php|bat|sh)$/i.test(f.name)) return 'Небезпечне розширення файлу.';
  return null;
}

export const nextOrder = (games: Pick<Game, 'order'>[]) => games.reduce((m, g) => Math.max(m, g.order), 0) + 1;
/** Видимі учням: лише опубліковані, за порядком. */
export const visibleToStudents = (games: Game[]) => games.filter((g) => g.status === 'published').sort((a, b) => a.order - b.order);
