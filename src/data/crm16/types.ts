// ART CRM 16 — модель заявок (ДЕМО). Продакшн-версія живе на сервері в захищеній БД.
import type { DirectionId } from '../types';

export type LeadStatus =
  | 'new' | 'in_progress' | 'contacted' | 'consult_planned' | 'consult_done' | 'await_docs'
  | 'enrolled' | 'postponed' | 'declined' | 'unreachable' | 'closed';

export const STATUSES: { id: LeadStatus; label: string; tone: 'info' | 'ok' | 'warn' | 'bad' | 'mute' }[] = [
  { id: 'new', label: 'Нова заявка', tone: 'info' },
  { id: 'in_progress', label: 'Опрацьовується', tone: 'info' },
  { id: 'contacted', label: 'Зв’язалися з батьками', tone: 'info' },
  { id: 'consult_planned', label: 'Заплановано консультацію', tone: 'warn' },
  { id: 'consult_done', label: 'Консультацію проведено', tone: 'warn' },
  { id: 'await_docs', label: 'Очікуємо документи', tone: 'warn' },
  { id: 'enrolled', label: 'Зараховано', tone: 'ok' },
  { id: 'postponed', label: 'Відкладено', tone: 'mute' },
  { id: 'declined', label: 'Відмовлено', tone: 'bad' },
  { id: 'unreachable', label: 'Не вдалося зв’язатися', tone: 'bad' },
  { id: 'closed', label: 'Закрито', tone: 'mute' },
];
export const statusLabel = (s: LeadStatus) => STATUSES.find((x) => x.id === s)!.label;
export const statusTone = (s: LeadStatus) => STATUSES.find((x) => x.id === s)!.tone;

export type LeadSource = 'website_form' | 'phone' | 'visit' | 'social' | 'recommendation';
export const SOURCE_LABEL: Record<LeadSource, string> = { website_form: 'Сайт ART SPACE 16 (форма)', phone: 'Телефон', visit: 'Візит до школи', social: 'Соцмережі', recommendation: 'Рекомендація' };

export interface Communication { at: string; channel: 'phone' | 'visit' | 'message' | 'system'; text: string; by: string }
export interface Lead {
  id: string;                 // унікальний номер, напр. A-2026-0001
  createdAt: string;          // дата й час надходження (ISO)
  parentName: string;
  phone: string;
  childAge: number;
  chosenDirection: DirectionId | 'undecided';
  recommendedDirection?: DirectionId; // з ART DISCOVERY — лише за згодою користувача
  source: LeadSource;
  owner: string;              // відповідальний працівник
  status: LeadStatus;
  comments: string[];
  communications: Communication[];
  nextContact?: string;       // YYYY-MM-DD
  consultationAt?: string;    // YYYY-MM-DDTHH:mm
  outcome?: string;           // результат опрацювання
}
export interface Task { id: string; title: string; due: string; owner: string; leadId?: string; done: boolean }
export type CrmRole = 'director' | 'deputy' | 'admin' | 'teacher';
