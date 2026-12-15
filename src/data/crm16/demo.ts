import type { Lead, Task } from './types';

/** УМОВНІ ДЕМО-ДАНІ. Імена, телефони й коментарі вигадані, збігів із реальними особами немає. */
const d = (offset: number, time = '') => { const x = new Date(); x.setDate(x.getDate() + offset); const iso = x.toISOString().slice(0, 10); return time ? `${iso}T${time}` : iso; };
export const OWNERS = ['Працівник-1', 'Працівник-2', 'Заступник директора (демо)'];
const ph = (n: number) => `+380 00 000 00 ${String(n).padStart(2, '0')}`;
const L = (n: number, p: Partial<Lead>): Lead => ({
  id: `A-2026-${String(n).padStart(4, '0')}`, createdAt: d(-n * 2, '10:00'), parentName: `Демо-батьки ${String(n).padStart(2, '0')}`, phone: ph(n), childAge: 6 + (n % 6),
  chosenDirection: 'undecided', source: 'website_form', owner: OWNERS[n % 2], status: 'new', comments: [], communications: [{ at: d(-n * 2, '10:00'), channel: 'system', text: 'Заявку отримано з форми сайту (демо)', by: 'система' }], ...p,
});
export const initialLeads: Lead[] = [
  L(1, { chosenDirection: 'piano', recommendedDirection: 'piano', status: 'new', createdAt: d(0, '09:10') }),
  L(2, { chosenDirection: 'undecided', recommendedDirection: 'visual', status: 'new', createdAt: d(-1, '17:40') }),
  L(3, { chosenDirection: 'guitar', status: 'in_progress', nextContact: d(0) }),
  L(4, { chosenDirection: 'voice', recommendedDirection: 'voice', status: 'contacted', nextContact: d(2), comments: ['Умовний коментар: зручно після 16:00'] }),
  L(5, { chosenDirection: 'ukulele', status: 'consult_planned', consultationAt: d(1, '15:00'), nextContact: d(1) }),
  L(6, { chosenDirection: 'accordion', status: 'consult_planned', consultationAt: d(4, '16:30') }),
  L(7, { chosenDirection: 'piano', status: 'consult_done', outcome: 'Умовно: очікуємо рішення батьків', nextContact: d(-2) }),
  L(8, { chosenDirection: 'visual', recommendedDirection: 'visual', status: 'await_docs', nextContact: d(3) }),
  L(9, { chosenDirection: 'guitar', status: 'enrolled', outcome: 'Зараховано (демо)' }),
  L(10, { chosenDirection: 'voice', status: 'unreachable', nextContact: d(-1), source: 'phone' }),
  L(11, { chosenDirection: 'piano', status: 'postponed', outcome: 'Відкладено до наступного року (демо)', source: 'recommendation' }),
  L(12, { chosenDirection: 'ukulele', status: 'declined', outcome: 'Умовна відмова батьків', source: 'visit' }),
  L(13, { chosenDirection: 'visual', status: 'closed', outcome: 'Закрито (демо)', source: 'social' }),
];
export const initialTasks: Task[] = [
  { id: 't1', title: 'Передзвонити за заявкою A-2026-0003', due: d(0), owner: OWNERS[0], leadId: 'A-2026-0003', done: false },
  { id: 't2', title: 'Нагадати про документи A-2026-0008', due: d(3), owner: OWNERS[1], leadId: 'A-2026-0008', done: false },
  { id: 't3', title: 'Підготувати список вакантних місць (демо)', due: d(-2), owner: OWNERS[2], done: false },
  { id: 't4', title: 'Повторно набрати A-2026-0010', due: d(-1), owner: OWNERS[0], leadId: 'A-2026-0010', done: false },
];
/** Плановий / фактичний контингент (умовно). */
export const vacancies = [
  { dir: 'piano', planned: 40, actual: 36 }, { dir: 'guitar', planned: 25, actual: 25 }, { dir: 'ukulele', planned: 20, actual: 14 },
  { dir: 'accordion', planned: 15, actual: 9 }, { dir: 'voice', planned: 30, actual: 27 }, { dir: 'visual', planned: 35, actual: 31 },
] as const;
