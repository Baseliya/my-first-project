import { useState } from 'react';
import { Bell, Copy } from 'lucide-react';
import { vacancies } from '../../data/crm16/demo';
import { SOURCE_LABEL, STATUSES, statusLabel } from '../../data/crm16/types';
import { directions, getDirectionById } from '../../data/directions';
import { useCrm16 } from '../../crm16/Crm16Context';
import { conversion, funnel, isActive, isOverdueContact, isOverdueTask, today } from '../../utils/leads';
import { formatDate } from '../../utils/chronology';
import { toCsv, toTsv } from '../../utils/payments';

export function Dashboard() {
  const { leads, tasks, notes } = useCrm16();
  const f = funnel(leads); const max = Math.max(1, ...f.map((x) => x.count));
  const consults = leads.filter((l) => l.consultationAt && l.consultationAt.slice(0, 10) >= today()).sort((a, b) => a.consultationAt!.localeCompare(b.consultationAt!));
  const overdueT = tasks.filter((t) => isOverdueTask(t)); const overdueC = leads.filter((l) => isOverdueContact(l));
  return (
    <div className="bento">
      <div className="kpis c-12" style={{ gridColumn: 'span 12' }}>
        <div className="kpi"><span>Усього заявок</span><b>{leads.length}</b></div><div className="kpi"><span>У роботі</span><b>{leads.filter(isActive).length}</b></div>
        <div className="kpi"><span>Нові</span><b>{leads.filter((l) => l.status === 'new').length}</b></div><div className="kpi"><span>Зараховано</span><b>{leads.filter((l) => l.status === 'enrolled').length}</b></div>
        <div className="kpi"><span>Конверсія</span><b>{conversion(leads)}%</b></div><div className="kpi"><span>Прострочено</span><b>{overdueT.length + overdueC.length}</b></div>
      </div>
      <article className="tile tile--pearl c-7"><span className="eyebrow">Воронка вступу</span>
        <div className="funnel">{f.map((x) => <div key={x.id} className="funnel__r"><span>{x.label}</span><div className="funnel__bar"><i style={{ width: `${(x.count / max) * 100}%` }} className={`chip--${x.tone}`} /></div><b>{x.count}</b></div>)}</div></article>
      <article className="tile tile--lavender c-5"><span className="eyebrow">Найближчі консультації</span>
        {consults.length ? <ul className="plain">{consults.map((l) => <li key={l.id}><b>{l.consultationAt!.replace('T', ' ')}</b> — {l.parentName} ({l.id})</li>)}</ul> : <p>Консультацій не заплановано.</p>}</article>
      <article className="tile tile--rose c-6"><span className="eyebrow">Потребує уваги</span>
        <ul className="plain">{overdueT.map((t) => <li key={t.id}>Прострочене завдання: {t.title} (до {formatDate(t.due)})</li>)}{overdueC.map((l) => <li key={l.id}>Прострочений контакт: {l.id}, {l.parentName}</li>)}{overdueT.length + overdueC.length === 0 && <li>Усе вчасно.</li>}</ul></article>
      <article className="tile tile--plum c-6"><span className="eyebrow"><Bell size={13} style={{ display: 'inline', verticalAlign: '-2px' }} /> Сповіщення (демо)</span>
        <ul className="plain">{notes.slice(0, 5).map((n) => <li key={n.id}><small>{n.at}</small> · {n.text}</li>)}</ul>
        <p style={{ fontSize: '.8rem' }}>Канали: у застосунку (демо). Електронна пошта та Telegram — підключення в перспективі; сповіщення про нові заявки, консультації й прострочені завдання.</p></article>
    </div>
  );
}

export function Vacancies() {
  return (
    <div className="tablewrap"><table className="tbl"><thead><tr><th>Напрям</th><th>Плановий контингент</th><th>Фактичний</th><th>Вакантні місця</th></tr></thead><tbody>
      {vacancies.map((v) => <tr key={v.dir}><td>{getDirectionById(v.dir).title}</td><td>{v.planned}</td><td>{v.actual}</td><td><b>{v.planned - v.actual}</b></td></tr>)}
      <tr><th scope="row">Разом</th><td>{vacancies.reduce((s, v) => s + v.planned, 0)}</td><td>{vacancies.reduce((s, v) => s + v.actual, 0)}</td><td><b>{vacancies.reduce((s, v) => s + v.planned - v.actual, 0)}</b></td></tr>
    </tbody></table><p className="muted" style={{ padding: '0 12px 8px' }}>Умовні числа. У CRM буде розріз за класами та навчальними роками.</p></div>
  );
}

export function CalendarTasks() {
  const { leads, tasks, toggleTask } = useCrm16();
  const ev = leads.filter((l) => l.consultationAt).sort((a, b) => a.consultationAt!.localeCompare(b.consultationAt!));
  return (
    <div className="cols cols--2">
      <article className="tile tile--pearl"><span className="eyebrow">CALENDAR · консультації</span>
        <ul className="plain">{ev.map((l) => <li key={l.id}><b>{l.consultationAt!.replace('T', ' ')}</b> — {l.parentName}, {l.id} <span className="chip chip--warn">{statusLabel(l.status)}</span></li>)}{ev.length === 0 && <li>Подій немає.</li>}</ul></article>
      <article className="tile tile--lavender"><span className="eyebrow">TASKS · завдання</span>
        <ul className="plain">{tasks.map((t) => <li key={t.id}><label className="check"><input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} /> <span style={t.done ? { textDecoration: 'line-through' } : undefined}>{t.title}</span></label>
          <small> · до {formatDate(t.due)} · {t.owner}</small> {isOverdueTask(t) && <span className="chip chip--bad">Прострочено</span>}</li>)}</ul></article>
    </div>
  );
}

export function Reports() {
  const { leads } = useCrm16(); const [msg, setMsg] = useState('');
  const byDir = directions.map((d) => ({ d, n: leads.filter((l) => l.chosenDirection === d.id).length, e: leads.filter((l) => l.chosenDirection === d.id && l.status === 'enrolled').length }));
  const rows: (string | number)[][] = [['Напрям', 'Заявок', 'Зараховано'], ...byDir.map((x) => [x.d.title, x.n, x.e])];
  return (
    <div className="stack">
      <div className="tablewrap"><table className="tbl"><thead><tr><th>Напрям</th><th>Заявок</th><th>Зараховано</th></tr></thead><tbody>{byDir.map((x) => <tr key={x.d.id}><td>{x.d.title}</td><td>{x.n}</td><td>{x.e}</td></tr>)}</tbody></table></div>
      <div className="tablewrap"><table className="tbl"><thead><tr><th>Джерело</th><th>Заявок</th></tr></thead><tbody>{Object.entries(SOURCE_LABEL).map(([k, v]) => <tr key={k}><td>{v}</td><td>{leads.filter((l) => l.source === k).length}</td></tr>)}</tbody></table></div>
      <div className="exportbar">
        <button className="btn btn--ghost btn--sm" onClick={async () => { try { await navigator.clipboard.writeText(toTsv(rows)); setMsg('Скопійовано — вставте в Excel або Google Sheets.'); } catch { setMsg('Копіювання заблоковано середовищем.'); } }}><Copy size={15} /> Копіювати звіт</button>
        <button className="btn btn--ghost btn--sm" onClick={() => { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' })); a.download = 'art-crm-report.csv'; a.click(); } catch { setMsg('Завантаження недоступне.'); } }}>CSV</button>
        {msg && <span className="muted" role="status">{msg}</span>}</div>
      <p className="notice" role="note"><span>Google Sheets — лише додатковий засіб експорту знеособлених звітів. Персональні дані в ньому не зберігаються: основне сховище — захищена БД ART CRM 16.</span></p>
    </div>
  );
}

export const PLANNED: Record<string, { title: string; text: string }> = {
  students: { title: 'STUDENTS — контингент учнів', text: 'Реєстр учнів, класи, напрями, переведення, випуск. Зв’язок із зарахованими заявками та з ART PAYMENT.' },
  teachers: { title: 'TEACHERS — викладачі', text: 'Картки викладачів, навантаження, класи. Викладач бачить лише власних учнів.' },
  success: { title: 'SUCCESS — творчі досягнення', text: 'Облік досягнень (конкурс, рівень, номінація, результат); публікація на сайті в ART SUCCESS після погодження.' },
  documents: { title: 'DOCUMENTS — реєстри документів', text: 'Реєстри документів і шаблони; зв’язок із розділом «Прозорість та інформаційна відкритість».' },
};
export const stCount = STATUSES.length;
