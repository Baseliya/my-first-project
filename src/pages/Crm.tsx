import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SoonBadge } from '../components/DemoNotice';
import { Denied } from '../components/crm/Bits';
import { AdmissionModule } from '../components/crm16/Admission';
import { CalendarTasks, Dashboard, PLANNED, Reports, Vacancies } from '../components/crm16/Modules';
import { useCrm16 } from '../crm16/Crm16Context';
import type { CrmRole } from '../data/crm16/types';
import { useSeo } from '../hooks/useSeo';

const ROLE: Record<CrmRole, string> = { director: 'Директор', deputy: 'Заступник директора', admin: 'Адміністратор системи', teacher: 'Викладач' };
const MODULES = [
  ['dashboard', 'DASHBOARD'], ['admission', 'ADMISSION'], ['students', 'STUDENTS'], ['teachers', 'TEACHERS'], ['vacancies', 'VACANCIES'],
  ['calendar', 'CALENDAR / TASKS'], ['success', 'SUCCESS'], ['reports', 'REPORTS'], ['documents', 'DOCUMENTS'],
] as const;
/** Які модулі доступні ролі (демо; у продакшні — перевірка на сервері). */
const ACCESS: Record<CrmRole, string[]> = {
  director: MODULES.map((m) => m[0]), deputy: MODULES.map((m) => m[0]),
  admin: ['documents'], teacher: ['students', 'success'],
};

export default function Crm() {
  useSeo('ART CRM 16 — прототип (демо)', 'Демонстраційний прототип CRM Одеської школи мистецтв №16: заявки, воронка вступу, Kanban, панель директора.');
  const { role, setRole, audit } = useCrm16();
  const [tab, setTab] = useState<string>('dashboard');
  const allowed = role ? ACCESS[role] : [];
  const cur = allowed.includes(tab) ? tab : allowed[0];
  return (
    <>
      <PageHero eyebrow="ART CRM 16 · ДЕМО" title="CRM школи: заявки та вступ" lead="Прототип окремого захищеного вебзастосунку. Умовні дані, сервера немає."
        crumbs={[{ label: 'ART CRM 16' }]} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="demobar">
            <p className="demobar__t"><ShieldAlert size={18} aria-hidden="true" /> <span><b>ДЕМО.</b> Усі заявки вигадані; зміни живуть лише в пам’яті сторінки. Заявки з реальної форми сайту сюди НЕ надходять — форма працює в демо-режимі до підключення сервера.</span></p>
            <div className="demobar__row"><label>Роль (імітація входу)
              <select value={role ?? ''} onChange={(e) => setRole((e.target.value || null) as CrmRole | null)}><option value="">— не увійшли —</option>{(Object.keys(ROLE) as CrmRole[]).map((r) => <option key={r} value={r}>{ROLE[r]}</option>)}</select></label></div>
          </div>
          {!role && <Denied text="Увійдіть у демо-роль. ART CRM 16 — закритий застосунок: без автентифікації доступу немає." />}
          {role && (
            <>
              <div className="tabs" role="tablist" aria-label="Модулі ART CRM 16">
                {MODULES.map(([id, label]) => allowed.includes(id) ? <button key={id} role="tab" aria-selected={cur === id} onClick={() => setTab(id)}>{label}</button> : null)}
              </div>
              {role === 'admin' && <p className="notice" role="note"><span>Адміністратор системи керує обліковими записами, резервними копіями й журналом, але <b>не бачить персональних даних заявок</b>.</span></p>}
              {role === 'teacher' && <p className="notice" role="note"><span>Викладач бачить лише дані, потрібні для роботи з власними учнями. Заявки на вступ недоступні.</span></p>}
              {cur === 'dashboard' && <Dashboard />}
              {cur === 'admission' && <AdmissionModule />}
              {cur === 'vacancies' && <Vacancies />}
              {cur === 'calendar' && <CalendarTasks />}
              {cur === 'reports' && <Reports />}
              {PLANNED[cur] && <div className="tile tile--lavender"><SoonBadge /><h3>{PLANNED[cur].title}</h3><p>{PLANNED[cur].text}</p><p style={{ fontSize: '.85rem' }}>Модуль у плані: на цьому етапі показано лише призначення.</p></div>}
              {(role === 'admin' || role === 'director') && (
                <details className="faq" style={{ marginTop: 18 }}><summary>Журнал дій (демо)</summary><ul className="plain audit" style={{ padding: 12 }}>{audit.slice(0, 15).map((a) => <li key={a}>{a}</li>)}</ul></details>)}
            </>)}
          <p className="muted" style={{ marginTop: 24 }}>Архітектура інтеграції: <code>docs/ART-CRM-16-integration.md</code>. Пов’язано: <Link to="/payment">ART PAYMENT (демо)</Link>.</p>
        </div>
      </section>
    </>
  );
}
