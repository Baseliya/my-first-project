import type { Payment, PayStatus, Student } from '../data/crm/types';

export const STATUS_META: Record<PayStatus, { label: string; short: string; tone: 'ok' | 'warn' | 'bad' | 'info' | 'mute' }> = {
  no_receipt: { label: 'Квитанцію не надано', short: 'Немає', tone: 'mute' },
  received: { label: 'Квитанцію отримано', short: 'Отримано', tone: 'info' },
  pending: { label: 'Очікує перевірки', short: 'Перевірка', tone: 'info' },
  confirmed: { label: 'Оплату підтверджено', short: 'Підтв.', tone: 'ok' },
  partial: { label: 'Часткова оплата', short: 'Частк.', tone: 'warn' },
  overpaid: { label: 'Переплата', short: 'Переплата', tone: 'warn' },
  needs_clarification: { label: 'Потребує уточнення', short: 'Уточн.', tone: 'warn' },
  not_confirmed: { label: 'Оплату не підтверджено', short: 'Не підтв.', tone: 'bad' },
  benefit: { label: 'Пільгова оплата', short: 'Пільга', tone: 'ok' },
  exempt: { label: 'Звільнено від оплати', short: 'Звільн.', tone: 'ok' },
};
export const RECEIPT_LABEL = { received: 'Квитанцію отримано', pending: 'Очікує перевірки', confirmed: 'Оплату підтверджено', needs_clarification: 'Потребує уточнення', rejected: 'Оплату не підтверджено' } as const;

/** Місяці навчального року «2026–2027»: вересень – травень. */
export function monthsOfYear(academicYear: string): string[] {
  const y = Number(academicYear.slice(0, 4));
  return [9, 10, 11, 12].map((m) => `${y}-${String(m).padStart(2, '0')}`).concat([1, 2, 3, 4, 5].map((m) => `${y + 1}-${String(m).padStart(2, '0')}`));
}
const MONTH_NAMES = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];
export const monthLabel = (ym: string) => `${MONTH_NAMES[Number(ym.slice(5)) - 1]} ${ym.slice(2, 4)}`;

/** Нарахування за місяць із урахуванням пільги та перерахунків. null — місяць ще не нараховано / поза роком. */
export function monthDue(st: Student, month: string, nowYm: string): number | null {
  if (!monthsOfYear(st.academicYear).includes(month) || month > nowYm) return null;
  let due = st.fee;
  const b = st.benefit;
  if (b && month >= b.from && month <= b.to) due = Math.round(st.fee * (1 - b.percent / 100));
  due += st.adjustments.filter((a) => a.month === month).reduce((s, a) => s + a.amount, 0);
  return Math.max(0, due);
}

/** Підтверджена сума, віднесена до місяця (рівномірно між місяцями платежу). Лише ПІДТВЕРДЖЕНІ платежі. */
export function confirmedFor(payments: Payment[], studentId: string, month: string): number {
  return payments.filter((p) => p.studentId === studentId && p.status === 'confirmed' && p.months.includes(month))
    .reduce((s, p) => s + (p.confirmedAmount ?? p.amount) / p.months.length, 0);
}

/** Статус місяця. Надходження квитанції САМО ПО СОБІ ніколи не дає «підтверджено». */
export function monthStatus(st: Student, month: string, payments: Payment[], nowYm: string): PayStatus | null {
  const due = monthDue(st, month, nowYm);
  if (due === null) return null;
  const b = st.benefit;
  const benefitActive = !!b && month >= b.from && month <= b.to;
  if (due === 0 && benefitActive && b!.kind === 'full') return 'exempt';
  const conf = Math.round(confirmedFor(payments, st.id, month));
  if (conf > 0) return conf < due ? 'partial' : conf > due ? 'overpaid' : benefitActive ? 'benefit' : 'confirmed';
  const rel = payments.filter((p) => p.studentId === st.id && p.months.includes(month));
  if (rel.some((p) => p.status === 'needs_clarification')) return 'needs_clarification';
  if (rel.some((p) => p.status === 'pending')) return 'pending';
  if (rel.some((p) => p.status === 'received')) return 'received';
  if (rel.some((p) => p.status === 'rejected')) return 'not_confirmed';
  return 'no_receipt';
}

/** Можливі дублікати: той самий файл (хеш) або той самий учень + дата + сума. */
export function findDuplicates(payments: Payment[]): Map<string, string[]> {
  const out = new Map<string, string[]>();
  payments.forEach((a, i) => payments.slice(i + 1).forEach((b) => {
    const dup = (a.receipt.hash === b.receipt.hash) || (a.studentId === b.studentId && a.date === b.date && a.amount === b.amount);
    if (dup) { out.set(a.id, [...(out.get(a.id) ?? []), b.id]); out.set(b.id, [...(out.get(b.id) ?? []), a.id]); }
  }));
  return out;
}
export const needsCheck = (p: Payment) => p.status === 'received' || p.status === 'pending' || p.status === 'needs_clarification';

export const money = (n: number) => `${Math.round(n).toLocaleString('uk-UA')} ₴`;
export const fullName = (s: Student) => `${s.surname} ${s.name} ${s.patronymic}`;

/** CSV для Excel (роздільник «;», BOM для кирилиці). */
/** Захист від «формульної ін'єкції» в Excel: текст, що починається з = + - @, табуляції чи CR, екрануємо апострофом. */
export const safeCell = (c: string | number): string => { const s = String(c); return typeof c === 'string' && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s; };
export const toCsv = (rows: (string | number)[][]) => '﻿' + rows.map((r) => r.map((c) => `"${safeCell(c).replace(/"/g, '""')}"`).join(';')).join('\r\n');
export const toTsv = (rows: (string | number)[][]) => rows.map((r) => r.map(safeCell).join('\t')).join('\n');

/** Перевірка файлу квитанції на клієнті. Серверна перевірка (MIME за вмістом, антивірус, ліміти) — обов'язкова окремо. */
export const MAX_FILE = 10 * 1024 * 1024;
export function validateReceipt(f: { name: string; type: string; size: number }): string | null {
  const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
  if (!['pdf', 'jpg', 'jpeg', 'png'].includes(ext) || !['application/pdf', 'image/jpeg', 'image/png'].includes(f.type)) return 'Дозволені формати: PDF, JPG, JPEG, PNG.';
  if (f.size > MAX_FILE) return 'Файл завеликий (максимум 10 МБ).';
  if (f.size === 0) return 'Файл порожній.';
  return null;
}
