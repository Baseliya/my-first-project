import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { students } from '../data/crm/demo';
import { CURRENT_ACADEMIC_YEAR } from '../data/crm/demo';
import { can } from '../data/crm/roles';
import type { Student } from '../data/crm/types';
import { directions, getDirectionById } from '../data/directions';
import { vacancies } from '../data/crm16/demo';
import { statusLabel } from '../data/crm16/types';
import { useCrm } from '../crm/CrmContext';
import { useCrm16 } from '../crm16/Crm16Context';
import { StudentCard } from '../components/crm/StudentCard';
import { ReceiptChip } from '../components/crm/Bits';
import { Dashboard, Reports } from '../components/crm16/Modules';
import { confirmedFor, fullName, monthDue, monthsOfYear, money, needsCheck } from '../utils/payments';
import { formatDate } from '../utils/chronology';
import { monthLabel } from '../utils/payments';

const nowYm = () => new Date().toISOString().slice(0, 7);

/** Фінансові підсумки поточного навчального року (за ПІДТВЕРДЖЕНИМИ платежами). */
function finance(payments: ReturnType<typeof useCrm>['payments'], list: Student[] = students) {
  const now = nowYm();
  let accrued = 0; let confirmed = 0;
  for (const s of list) for (const m of monthsOfYear(s.academicYear)) { const d = monthDue(s, m, now); if (d === null) continue; accrued += d; confirmed += confirmedFor(payments, s.id, m); }
  return { accrued, confirmed };
}

export function DirectorPanel() {
  const { role, payments } = useCrm();
  const f = finance(payments);
  const free = vacancies.reduce((s, v) => s + v.planned - v.actual, 0);
  return (
    <div className="stack">
      <div className="kpis">
        <div className="kpi"><span>Учнів (контингент)</span><b>{students.length}</b></div>
        <div className="kpi"><span>Вільних місць</span><b>{free}</b></div>
        {can(role, 'amounts') && <div className="kpi"><span>Нараховано (умовно)</span><b>{money(f.accrued)}</b></div>}
        {can(role, 'amounts') && <div className="kpi"><span>Підтверджено</span><b>{money(f.confirmed)}</b></div>}
        {can(role, 'registry') && <div className="kpi"><span>Квитанцій на перевірці</span><b>{payments.filter(needsCheck).length}</b></div>}
      </div>
      <Dashboard />
    </div>
  );
}

function StudentBasic({ s, onClose }: { s: Student; onClose: () => void }) {
  return (
    <section className="tile tile--pearl scard" aria-label="Картка учня">
      <div className="scard__h"><div><span className="eyebrow">Картка учня (демо)</span><h3>{fullName(s)}</h3>
        <p className="muted">ID {s.id} · {getDirectionById(s.directionId).title} · {s.grade} клас · {s.teacher} · {s.academicYear}</p></div>
        <button className="btn btn--ghost btn--sm" onClick={onClose}>Закрити</button></div>
      <p className="muted">Фінансові відомості (плата, квитанції) для вашої ролі приховані — доступ за принципом найменших привілеїв.</p>
    </section>
  );
}

export function StudentsSection() {
  const { role } = useCrm();
  const [q, setQ] = useState(''); const [dir, setDir] = useState(''); const [grade, setGrade] = useState(''); const [open, setOpen] = useState<Student | null>(null);
  const own = role === 'teacher';
  const list = useMemo(() => students.filter((s) => (!own || s.teacher === 'Викладач-1') && (!q || (fullName(s) + s.id).toLowerCase().includes(q.toLowerCase())) && (!dir || s.directionId === dir) && (!grade || String(s.grade) === grade)), [q, dir, grade, own]);
  return (
    <div>
      {own && <p className="notice" role="note"><span>Роль «Викладач»: показано лише учнів демо-викладача «Викладач-1». Інших учнів і фінанси сервер не віддасть.</span></p>}
      <div className="filters">
        <label>Пошук<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ПІБ або ID" /></label>
        <label>Напрям<select value={dir} onChange={(e) => setDir(e.target.value)}><option value="">Усі</option>{directions.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}</select></label>
        <label>Клас<select value={grade} onChange={(e) => setGrade(e.target.value)}><option value="">Усі</option>{[1, 2, 3, 4, 5, 6, 7].map((g) => <option key={g}>{g}</option>)}</select></label>
      </div>
      {open && (can(role, 'registry') ? <StudentCard student={open} onClose={() => setOpen(null)} /> : <StudentBasic s={open} onClose={() => setOpen(null)} />)}
      <div className="tablewrap"><table className="tbl"><thead><tr><th>ID</th><th>Учень</th><th>Напрям</th><th>Клас</th><th>Викладач</th><th>Рік</th></tr></thead><tbody>
        {list.map((s) => <tr key={s.id}><td>{s.id}</td><td><button className="linkbtn" onClick={() => setOpen(s)}>{s.name}</button></td><td>{getDirectionById(s.directionId).title}</td><td>{s.grade}</td><td>{s.teacher}</td><td>{s.academicYear}</td></tr>)}
        {list.length === 0 && <tr><td colSpan={6}>Нікого не знайдено.</td></tr>}
      </tbody></table></div>
      <p className="muted" style={{ fontSize: '.82rem' }}>Контингент {CURRENT_ACADEMIC_YEAR}: {list.length} із {students.length} (умовні записи).</p>
    </div>
  );
}

export function TeachersSection() {
  const names = [...new Set(students.map((s) => s.teacher))];
  return (
    <div>
      <div className="tablewrap"><table className="tbl"><thead><tr><th>Викладач (умовно)</th><th>Напрями</th><th>Учнів</th><th>Класи</th></tr></thead><tbody>
        {names.map((n) => { const st = students.filter((s) => s.teacher === n); return (
          <tr key={n}><td>{n}</td><td>{[...new Set(st.map((s) => getDirectionById(s.directionId).title))].join(', ')}</td><td>{st.length}</td><td>{[...new Set(st.map((s) => s.grade))].sort().join(', ')}</td></tr>); })}
      </tbody></table></div>
      <p className="notice" role="note"><span>Імена викладачів умовні. Реальні ПІБ, посади, категорії й навантаження додаються лише з підтверджених даних школи; у CRM — модуль TEACHERS із правами за принципом найменших привілеїв.</span></p>
    </div>
  );
}

export function VacanciesSection() {
  const free = vacancies.reduce((s, v) => s + v.planned - v.actual, 0);
  return (
    <div className="stack">
      <div className="kpis">
        <div className="kpi"><span>Плановий контингент</span><b>{vacancies.reduce((s, v) => s + v.planned, 0)}</b></div>
        <div className="kpi"><span>Фактичний</span><b>{vacancies.reduce((s, v) => s + v.actual, 0)}</b></div>
        <div className="kpi"><span>Вакантні місця</span><b>{free}</b></div>
      </div>
      <div className="tablewrap"><table className="tbl"><thead><tr><th>Напрям</th><th>Плановий</th><th>Фактичний</th><th>Вільно</th><th>Заповнення</th></tr></thead><tbody>
        {vacancies.map((v) => <tr key={v.dir}><td>{getDirectionById(v.dir).title}</td><td>{v.planned}</td><td>{v.actual}</td><td><b>{v.planned - v.actual}</b></td>
          <td style={{ minWidth: 110 }}><div className="funnel__bar"><i className="chip--ok" style={{ width: `${Math.min(100, (v.actual / v.planned) * 100)}%` }} /></div></td></tr>)}
      </tbody></table></div>
      <p className="muted">Умовні числа. Плановий контингент затверджує школа; у CRM розраховується за класами та навчальними роками.</p>
    </div>
  );
}

const WD = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
export function CalendarSection() {
  const { leads } = useCrm16();
  const [ym, setYm] = useState(nowYm());
  const [sel, setSel] = useState<string>(new Date().toISOString().slice(0, 10));
  const [y, m] = ym.split('-').map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1)); const offset = (first.getUTCDay() + 6) % 7; const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const byDay = (iso: string) => leads.filter((l) => l.consultationAt?.startsWith(iso));
  const shift = (n: number) => { const d = new Date(Date.UTC(y, m - 1 + n, 1)); setYm(d.toISOString().slice(0, 7)); };
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const dayList = byDay(sel).sort((a, b) => a.consultationAt!.localeCompare(b.consultationAt!));
  const iso = (d: number) => `${ym}-${String(d).padStart(2, '0')}`;
  return (
    <div className="cols cols--2">
      <article className="tile tile--pearl">
        <div className="cal__h"><button className="btn btn--ghost btn--sm" aria-label="Попередній місяць" onClick={() => shift(-1)}><ChevronLeft size={16} /></button><b>{monthLabel(ym)}</b><button className="btn btn--ghost btn--sm" aria-label="Наступний місяць" onClick={() => shift(1)}><ChevronRight size={16} /></button></div>
        <div className="cal" role="grid" aria-label="Календар консультацій">
          {WD.map((w) => <span key={w} className="cal__w">{w}</span>)}
          {cells.map((d, i) => d === null ? <span key={`e${i}`} /> : (
            <button key={d} className={`cal__d${sel === iso(d) ? ' is-sel' : ''}${byDay(iso(d)).length ? ' has' : ''}`} onClick={() => setSel(iso(d))} aria-label={`${d}: консультацій ${byDay(iso(d)).length}`}>{d}{byDay(iso(d)).length > 0 && <i>{byDay(iso(d)).length}</i>}</button>))}
        </div>
      </article>
      <article className="tile tile--lavender"><span className="eyebrow">Консультації · {formatDate(sel)}</span>
        {dayList.length ? <ul className="plain">{dayList.map((l) => <li key={l.id}><b>{l.consultationAt!.slice(11)}</b> — {l.parentName} ({l.id}) <span className="chip chip--warn">{statusLabel(l.status)}</span></li>)}</ul> : <p>На цей день консультацій немає.</p>}
        <p className="muted" style={{ fontSize: '.8rem' }}>Дату консультації призначають у картці заявки (розділи «Реєстр заявок» / «Воронка»). Синхронізація з Google Calendar і нагадування — після підключення сервера.</p></article>
    </div>
  );
}

export function ReceiptsSection() {
  const { payments } = useCrm();
  const [st, setSt] = useState('');
  const list = payments.filter((p) => !st || p.status === st);
  return (
    <div className="stack">
      <div className="filters"><label>Статус квитанції<select value={st} onChange={(e) => setSt(e.target.value)}><option value="">Усі</option>{['received', 'pending', 'confirmed', 'needs_clarification', 'rejected'].map((s) => <option key={s} value={s}>{({ received: 'Отримано', pending: 'Очікує перевірки', confirmed: 'Підтверджено', needs_clarification: 'Потрібне уточнення', rejected: 'Не підтверджено' } as Record<string, string>)[s]}</option>)}</select></label></div>
      <div className="tablewrap"><table className="tbl"><thead><tr><th>Дата</th><th>Учень</th><th>Сума</th><th>Місяці</th><th>Файл</th><th>Статус</th></tr></thead><tbody>
        {list.map((p) => { const s = students.find((x) => x.id === p.studentId)!; return <tr key={p.id}><td>{formatDate(p.date)}</td><td>{s.name}</td><td>{money(p.amount)}</td><td>{p.months.map(monthLabel).join(', ')}</td><td>{p.receipt.name}</td><td><ReceiptChip state={p.status} /></td></tr>; })}
      </tbody></table></div>
      <p className="notice" role="note"><span>Надходження квитанції <b>не означає</b> підтвердження зарахування коштів. Підтвердження виконує уповноважений працівник бухгалтерії після звірки з банківською випискою (розділ нижче). Демо не замінює офіційний облік.</span></p>
    </div>
  );
}

export function AnalyticsSection() {
  const { role, payments } = useCrm();
  const now = nowYm();
  const rows = directions.map((d) => { const l = students.filter((s) => s.directionId === d.id); let a = 0; let c = 0;
    for (const s of l) for (const m of monthsOfYear(s.academicYear)) { const x = monthDue(s, m, now); if (x === null) continue; a += x; c += confirmedFor(payments, s.id, m); }
    return { d, n: l.length, a, c }; });
  return (
    <div className="stack">
      <h3>Заявки та вступ</h3>
      <Reports />
      <h3>Контингент{can(role, 'amounts') ? ' і надходження' : ''} за напрямами</h3>
      <div className="tablewrap"><table className="tbl"><thead><tr><th>Напрям</th><th>Учнів</th>{can(role, 'amounts') && <><th>Нараховано</th><th>Підтверджено</th></>}</tr></thead><tbody>
        {rows.map((r) => <tr key={r.d.id}><td>{r.d.title}</td><td>{r.n}</td>{can(role, 'amounts') && <><td>{money(r.a)}</td><td>{money(r.c)}</td></>}</tr>)}
      </tbody></table></div>
    </div>
  );
}
