import type { Lead, LeadStatus, Task } from '../data/crm16/types';
import { STATUSES } from '../data/crm16/types';
import type { DirectionId } from '../data/types';

/**
 * Корисне навантаження заявки з форми сайту → CRM (контракт API, див. docs/ART-CRM-16-integration.md).
 * Рекомендований напрям із ART DISCOVERY додається ЛИШЕ якщо відвідувач дав окрему згоду й надсилає заявку.
 * Результати тесту без надсилання форми ніде не передаються.
 */
export interface LeadPayload {
  parentName: string; phone: string; childAge: number; chosenDirection: DirectionId | 'undecided'; message?: string;
  consentPersonalData: true; consentShareDiscovery: boolean; recommendedDirection?: DirectionId; source: 'website_form';
}
export function buildLeadPayload(f: { parent: string; phone: string; age: string; direction: string; message: string; consent: boolean; shareDiscovery: boolean; recommended?: string }): LeadPayload | null {
  if (!f.consent) return null;
  return {
    parentName: f.parent.trim(), phone: f.phone.trim(), childAge: Number(f.age), chosenDirection: (f.direction || 'undecided') as LeadPayload['chosenDirection'],
    message: f.message.trim() || undefined, consentPersonalData: true, consentShareDiscovery: f.shareDiscovery && !!f.recommended,
    recommendedDirection: f.shareDiscovery && f.recommended ? (f.recommended as DirectionId) : undefined, source: 'website_form',
  };
}

export const today = () => new Date().toISOString().slice(0, 10);
export const funnel = (leads: Lead[]) => STATUSES.map((s) => ({ ...s, count: leads.filter((l) => l.status === s.id).length }));
export const isOverdueTask = (t: Task, now = today()) => !t.done && t.due < now;
const active: LeadStatus[] = ['new', 'in_progress', 'contacted', 'consult_planned', 'consult_done', 'await_docs'];
export const isActive = (l: Lead) => active.includes(l.status);
export const isOverdueContact = (l: Lead, now = today()) => isActive(l) && !!l.nextContact && l.nextContact < now;
export const conversion = (leads: Lead[]) => (leads.length ? Math.round((leads.filter((l) => l.status === 'enrolled').length / leads.length) * 100) : 0);
