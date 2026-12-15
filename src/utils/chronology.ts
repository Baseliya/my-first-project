import { site } from '../data/site';
import type { ChronoEntry, EventItem } from '../data/types';

/** «Сьогодні» для обчислень (можна підмінити у тестах). */
export const todayISO = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const dateOnly = (iso: string) => iso.slice(0, 10);

export function academicYearOf(iso: string | null): string | null {
  if (!iso) return null;
  const y = Number(iso.slice(0, 4));
  const m = Number(iso.slice(5, 7));
  const d = Number(iso.slice(8, 10));
  const { month, day } = site.academicYearStart;
  const startYear = m > month || (m === month && d >= day) ? y : y - 1;
  return `${startYear}–${startYear + 1}`;
}
export const calendarYearOf = (iso: string | null) => (iso ? Number(iso.slice(0, 4)) : null);
export const monthOf = (iso: string | null) => (iso ? Number(iso.slice(5, 7)) : null);

export const MONTHS = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
export const MONTHS_NOM = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];

export function formatDate(iso: string | null): string {
  if (!iso) return 'Дата уточнюється';
  const m = Number(iso.slice(5, 7));
  return `${Number(iso.slice(8, 10))} ${MONTHS[m - 1]} ${iso.slice(0, 4)}`;
}
export const formatTime = (iso: string) => (iso.length > 10 ? iso.slice(11, 16) : null);

/** Сортування за фактичною датою події (не за датою публікації). Без дати — наприкінці. */
export function sortChrono<T extends ChronoEntry>(items: T[], dir: 'asc' | 'desc' = 'desc'): T[] {
  const k = dir === 'desc' ? -1 : 1;
  return [...items].sort((a, b) => {
    if (!a.eventDate && !b.eventDate) return 0;
    if (!a.eventDate) return 1;
    if (!b.eventDate) return -1;
    return a.eventDate < b.eventDate ? -k : a.eventDate > b.eventDate ? k : 0;
  });
}

export const visibleOnly = <T extends ChronoEntry>(items: T[]) => items.filter((i) => i.publishStatus === 'published');

export interface ChronoFilter {
  year?: number | null;
  academicYear?: string | null;
  month?: number | null;
  category?: string | null;
}
export function filterChrono<T extends ChronoEntry>(items: T[], f: ChronoFilter): T[] {
  return items.filter(
    (i) =>
      (!f.year || calendarYearOf(i.eventDate) === f.year) &&
      (!f.academicYear || academicYearOf(i.eventDate) === f.academicYear) &&
      (!f.month || monthOf(i.eventDate) === f.month) &&
      (!f.category || i.category === f.category),
  );
}

export const distinct = <T,>(xs: (T | null)[]): T[] => [...new Set(xs.filter((x): x is T => x !== null))];

/** Ефективний статус події: підлога — дата. Скасовані залишаються скасованими. */
export type EffectiveStatus = 'planned' | 'held' | 'cancelled';
export function effectiveStatus(e: EventItem, today = todayISO()): EffectiveStatus {
  if (e.eventStatus === 'cancelled') return 'cancelled';
  if (!e.eventDate) return e.eventStatus;
  return dateOnly(e.eventDate) < today ? 'held' : 'planned';
}
/** Архівна = проведена (дата минула). */
export const isArchive = (e: EventItem, today = todayISO()) => effectiveStatus(e, today) === 'held';
export const isUpcoming = (e: EventItem, today = todayISO()) => effectiveStatus(e, today) === 'planned';

export const STATUS_LABEL: Record<EffectiveStatus, string> = { planned: 'Запланована', held: 'Проведена · архів', cancelled: 'Скасована' };
