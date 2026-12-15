import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { AuditEntry, Payment, Role, ReceiptState } from '../data/crm/types';
import { initialPayments } from '../data/crm/demo';

interface Ctx {
  role: Role | null; setRole: (r: Role | null) => void;
  accountId: string; setAccountId: (a: string) => void;
  payments: Payment[]; audit: AuditEntry[]; comments: Record<string, string[]>;
  addPayment: (p: Payment) => void;
  review: (id: string, status: ReceiptState, patch?: Partial<Payment>) => void;
  addComment: (studentId: string, text: string) => void;
}
const C = createContext<Ctx | null>(null);
const now = () => new Date().toISOString().slice(0, 16).replace('T', ' ');

/**
 * ДЕМО-стан у пам'яті сторінки: нічого не зберігається, не надсилається і зникає після перезавантаження.
 * У продакшні замінюється запитами до захищеного API.
 */
export function CrmProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role | null>(null);
  const [accountId, setAccountId] = useState('acc-a');
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [audit, setAudit] = useState<AuditEntry[]>([{ at: now(), role: 'system', action: 'Демо-сесію розпочато', target: '—' }]);
  const [comments, setComments] = useState<Record<string, string[]>>({ 'ART16-2026-0003': ['Умовний службовий коментар: перевірити можливий дубль квитанції (демо).'] });
  const log = (r: Role | 'system', action: string, target: string) => setAudit((a) => [{ at: now(), role: r, action, target }, ...a]);

  const value = useMemo<Ctx>(() => ({
    role, accountId, setAccountId, payments, audit, comments,
    setRole: (r) => { setRoleState(r); if (r) log(r, 'Демо-вхід у роль', '—'); },
    addPayment: (p) => { setPayments((x) => [p, ...x]); log('parent', 'Додано квитанцію (демо, файл не завантажено на сервер)', p.id); },
    review: (id, status, patch) => { setPayments((x) => x.map((p) => (p.id === id ? { ...p, ...patch, status } : p))); log(role ?? 'system', `Статус квитанції → ${status}`, id); },
    addComment: (sid, text) => { setComments((c) => ({ ...c, [sid]: [...(c[sid] ?? []), text] })); log(role ?? 'system', 'Службовий коментар', sid); },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [role, accountId, payments, audit, comments]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useCrm = () => { const c = useContext(C); if (!c) throw new Error('CrmProvider'); return c; };
