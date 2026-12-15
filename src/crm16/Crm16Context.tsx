import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { CrmRole, Lead, LeadStatus, Task } from '../data/crm16/types';
import { initialLeads, initialTasks } from '../data/crm16/demo';
import { statusLabel } from '../data/crm16/types';

export interface Note { id: number; at: string; text: string; kind: 'lead' | 'consult' | 'task' }
interface Ctx {
  role: CrmRole | null; setRole: (r: CrmRole | null) => void;
  leads: Lead[]; tasks: Task[]; notes: Note[]; audit: string[];
  updateLead: (id: string, patch: Partial<Lead>, text?: string) => void;
  moveLead: (id: string, s: LeadStatus) => void;
  addComment: (id: string, text: string) => void;
  toggleTask: (id: string) => void;
  addLead: (l: Omit<Lead, 'id' | 'createdAt' | 'status' | 'comments' | 'communications'>, via?: string) => string;
}
const C = createContext<Ctx | null>(null);
const stamp = () => new Date().toISOString().slice(0, 16).replace('T', ' ');

/** ДЕМО-стан у пам'яті сторінки. Нічого не зберігається та не надсилається. */
export function Crm16Provider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<CrmRole | null>(null);
  const [leads, setLeads] = useState(initialLeads);
  const [tasks, setTasks] = useState(initialTasks);
  const [notes, setNotes] = useState<Note[]>([{ id: 1, at: stamp(), kind: 'lead', text: 'Нова заявка A-2026-0001 (демо)' }]);
  const [audit, setAudit] = useState<string[]>([]);
  const log = (t: string) => setAudit((a) => [`${stamp()} · ${role ?? '—'} · ${t}`, ...a]);

  const value = useMemo<Ctx>(() => ({
    role, leads, tasks, notes, audit,
    setRole: (r) => { setRoleState(r); setAudit((a) => [`${stamp()} · ${r ?? 'вихід'} · демо-вхід`, ...a]); },
    updateLead: (id, patch, text) => { setLeads((x) => x.map((l) => (l.id === id ? { ...l, ...patch, communications: text ? [...l.communications, { at: stamp(), channel: 'system', text, by: role ?? 'система' }] : l.communications } : l))); log(`Оновлено заявку ${id}`);
      if (patch.consultationAt) setNotes((n) => [{ id: Date.now(), at: stamp(), kind: 'consult', text: `Заплановано консультацію ${id}: ${patch.consultationAt!.replace('T', ' ')}` }, ...n]); },
    moveLead: (id, s) => { setLeads((x) => x.map((l) => (l.id === id ? { ...l, status: s, communications: [...l.communications, { at: stamp(), channel: 'system', text: `Статус → ${statusLabel(s)}`, by: role ?? 'система' }] } : l))); log(`Статус ${id} → ${s}`); },
    addComment: (id, text) => { setLeads((x) => x.map((l) => (l.id === id ? { ...l, comments: [...l.comments, text] } : l))); log(`Коментар до ${id}`); },
    addLead: (l, via = 'вручну (демо)') => { const id = `A-2026-${String(leads.length + 1).padStart(4, '0')}`; const at = stamp();
      setLeads((x) => [{ ...l, id, createdAt: at.replace(' ', 'T'), status: 'new', comments: [], communications: [{ at, channel: 'system', text: `Заявку додано: ${via}`, by: 'система' }] }, ...x]);
      setNotes((n) => [{ id: Date.now(), at, kind: 'lead', text: `Нова заявка ${id} (демо, ${via})` }, ...n]); log(`Додано заявку ${id}`); return id; },
    toggleTask: (id) => { setTasks((x) => x.map((t) => (t.id === id ? { ...t, done: !t.done } : t))); log(`Завдання ${id}`); },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [role, leads, tasks, notes, audit]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useCrm16 = () => { const c = useContext(C); if (!c) throw new Error('Crm16Provider'); return c; };
