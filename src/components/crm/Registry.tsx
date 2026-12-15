import { useMemo, useState } from 'react';
import { Copy, Download, Printer } from 'lucide-react';
import type { PayStatus, Payment, Student } from '../../data/crm/types';
import { ACADEMIC_YEARS, CURRENT_ACADEMIC_YEAR, students } from '../../data/crm/demo';
import { directions, getDirectionById } from '../../data/directions';
import { fullName, monthDue, monthLabel, monthsOfYear, monthStatus, money, confirmedFor, STATUS_META, toCsv, toTsv, findDuplicates, needsCheck } from '../../utils/payments';
import { StatusChip } from './Bits';
import { can } from '../../data/crm/roles';
import { useCrm } from '../../crm/CrmContext';

const ym = () => new Date().toISOString().slice(0, 7);

export function Registry({ payments, onOpen }: { payments: Payment[]; onOpen: (s: Student) => void }) {
  const { role } = useCrm();
  const [year, setYear] = useState(CURRENT_ACADEMIC_YEAR);
  const [q, setQ] = useState(''); const [dir, setDir] = useState(''); const [grade, setGrade] = useState(''); const [teacher, setTeacher] = useState('');
  const [month, setMonth] = useState(''); const [status, setStatus] = useState<PayStatus | ''>('');
  const [msg, setMsg] = useState('');
  const now = ym();
  const months = monthsOfYear(year);
  const shown = month ? [month] : months;
  const list = useMemo(() => students.filter((s) => s.academicYear === year
    && (!q || (fullName(s) + s.id).toLowerCase().includes(q.toLowerCase())) && (!dir || s.directionId === dir) && (!grade || String(s.grade) === grade) && (!teacher || s.teacher === teacher)
    && (!status || shown.some((m) => monthStatus(s, m, payments, now) === status))), [year, q, dir, grade, teacher, status, month, payments]); // eslint-disable-line
  const dups = findDuplicates(payments);

  const rows = (): (string | number)[][] => [
    ['ID', 'ПІБ', 'Спеціальність', 'Клас', 'Викладач', ...shown.map((m) => `${monthLabel(m)}: нараховано`), ...shown.map((m) => `${monthLabel(m)}: підтверджено`), ...shown.map((m) => `${monthLabel(m)}: статус`)],
    ...list.map((s) => [s.id, fullName(s), getDirectionById(s.directionId).title, s.grade, s.teacher,
      ...shown.map((m) => monthDue(s, m, now) ?? ''), ...shown.map((m) => (monthDue(s, m, now) === null ? '' : Math.round(confirmedFor(payments, s.id, m)))),
      ...shown.map((m) => { const st = monthStatus(s, m, payments, now); return st ? STATUS_META[st].label : ''; })]),
  ];
  const doCsv = () => { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([toCsv(rows())], { type: 'text/csv;charset=utf-8' })); a.download = `art-payment-${year}.csv`; a.click(); setMsg('Файл CSV сформовано (відкривається в Excel). Якщо завантаження заблоковано середовищем перегляду — скористайтеся «Копіювати».'); } catch { setMsg('Завантаження недоступне — скористайтеся «Копіювати».'); } };
  const doCopy = async () => { try { await navigator.clipboard.writeText(toTsv(rows())); setMsg('Таблицю скопійовано — вставте в Excel.'); } catch { setMsg('Копіювання заблоковано середовищем.'); } };
  const doPrint = () => { try { window.print(); } catch { setMsg('Друк недоступний у цьому середовищі.'); } };

  const sum = (f: (s: Student, m: string) => number) => list.reduce((t, s) => t + shown.reduce((x, m) => x + f(s, m), 0), 0);
  const accrued = sum((s, m) => monthDue(s, m, now) ?? 0);
  const confirmed = sum((s, m) => (monthDue(s, m, now) === null ? 0 : confirmedFor(payments, s.id, m)));
  const toCheck = payments.filter(needsCheck).length;
  const canAmounts = can(role, 'amounts');

  return (
    <div>
      <div className="filters">
        <label>Пошук учня<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ПІБ або ID" /></label>
        <label>Навчальний рік<select value={year} onChange={(e) => setYear(e.target.value)}>{ACADEMIC_YEARS.map((y) => <option key={y}>{y}</option>)}</select></label>
        <label>Спеціальність<select value={dir} onChange={(e) => setDir(e.target.value)}><option value="">Усі</option>{directions.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}</select></label>
        <label>Клас<select value={grade} onChange={(e) => setGrade(e.target.value)}><option value="">Усі</option>{[1, 2, 3, 4, 5, 6, 7].map((g) => <option key={g}>{g}</option>)}</select></label>
        <label>Викладач<select value={teacher} onChange={(e) => setTeacher(e.target.value)}><option value="">Усі</option>{[...new Set(students.map((s) => s.teacher))].map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Місяць<select value={month} onChange={(e) => setMonth(e.target.value)}><option value="">Усі</option>{months.map((m) => <option key={m} value={m}>{monthLabel(m)}</option>)}</select></label>
        <label>Статус<select value={status} onChange={(e) => setStatus(e.target.value as PayStatus | '')}><option value="">Усі</option>{Object.entries(STATUS_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></label>
      </div>
      <div className="kpis">
        <div className="kpi"><span>Нараховано</span><b>{canAmounts ? money(accrued) : '—'}</b></div>
        <div className="kpi"><span>Підтверджено</span><b>{canAmounts ? money(confirmed) : '—'}</b></div>
        <div className="kpi"><span>Різниця (підтв. − нараховано)</span><b>{canAmounts ? money(confirmed - accrued) : '—'}</b></div>
        <div className="kpi"><span>Потребує перевірки</span><b>{toCheck}</b></div>
        <div className="kpi"><span>Можливі дублікати</span><b>{dups.size}</b></div>
      </div>
      {can(role, 'export') && <div className="exportbar">
        <button className="btn btn--plum btn--sm" onClick={doCsv}><Download size={15} /> Excel (CSV)</button>
        <button className="btn btn--ghost btn--sm" onClick={doCopy}><Copy size={15} /> Копіювати</button>
        <button className="btn btn--ghost btn--sm" onClick={doPrint}><Printer size={15} /> PDF (друк)</button>
        {msg && <span className="muted" role="status">{msg}</span>}</div>}
      {year !== CURRENT_ACADEMIC_YEAR ? <p className="notice" role="note">Архів {year}: у демо немає даних. У продакшні тут зберігаються нарахування, платежі та квитанції попередніх років (лише для читання).</p> : (
        <div className="tablewrap"><table className="tbl tbl--reg"><thead><tr><th>Учень</th>{shown.map((m) => <th key={m}>{monthLabel(m)}</th>)}</tr></thead><tbody>
          {list.map((s) => (<tr key={s.id}><th scope="row"><button className="linkbtn" onClick={() => onOpen(s)}>{s.name}</button><small>{getDirectionById(s.directionId).title} · {s.grade} кл. · {s.teacher}</small></th>
            {shown.map((m) => { const st = monthStatus(s, m, payments, now); return <td key={m}>{st ? <button className="cellbtn" onClick={() => onOpen(s)} aria-label={`${s.name}, ${monthLabel(m)}: ${STATUS_META[st].label}`}><StatusChip status={st} short /></button> : <span className="muted">—</span>}</td>; })}</tr>))}
          {list.length === 0 && <tr><td colSpan={shown.length + 1}>За фільтрами нічого не знайдено.</td></tr>}
        </tbody></table></div>)}
      <div className="legend">{Object.entries(STATUS_META).map(([k, v]) => <span key={k} className={`chip chip--${v.tone}`}>{v.label}</span>)}</div>
    </div>
  );
}
