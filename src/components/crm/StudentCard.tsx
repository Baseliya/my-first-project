import { useState } from 'react';
import type { Student } from '../../data/crm/types';
import { getDirectionById } from '../../data/directions';
import { can } from '../../data/crm/roles';
import { confirmedFor, fullName, monthDue, monthLabel, monthsOfYear, monthStatus, money } from '../../utils/payments';
import { formatDate } from '../../utils/chronology';
import { ReceiptChip, StatusChip } from './Bits';
import { useCrm } from '../../crm/CrmContext';

export function StudentCard({ student: s, onClose }: { student: Student; onClose: () => void }) {
  const { role, payments, comments, addComment } = useCrm();
  const [text, setText] = useState('');
  const now = new Date().toISOString().slice(0, 7);
  const own = payments.filter((p) => p.studentId === s.id);
  return (
    <section className="tile tile--pearl scard" aria-label="Картка учня">
      <div className="scard__h"><div><span className="eyebrow">Картка учня (демо)</span><h3>{fullName(s)}</h3><p className="muted">ID {s.id} · {getDirectionById(s.directionId).title} · {s.grade} клас · {s.teacher} · {s.academicYear}</p></div>
        <button className="btn btn--ghost btn--sm" onClick={onClose}>Закрити</button></div>
      <p>Встановлена плата: <b>{money(s.fee)}</b>/міс (умовно). {s.benefit ? <>Пільга: {s.benefit.note}, {s.benefit.from}–{s.benefit.to}.</> : 'Пільг немає.'}</p>
      <h4>Нарахування та оплати</h4>
      <div className="tablewrap"><table className="tbl"><thead><tr><th>Місяць</th><th>Нараховано</th><th>Підтверджено</th><th>Статус</th><th>Примітка</th></tr></thead><tbody>
        {monthsOfYear(s.academicYear).map((m) => { const due = monthDue(s, m, now); if (due === null) return null; const st = monthStatus(s, m, payments, now)!;
          const adj = s.adjustments.find((a) => a.month === m); return (<tr key={m}><td>{monthLabel(m)}</td><td>{money(due)}</td><td>{money(confirmedFor(payments, s.id, m))}</td><td><StatusChip status={st} short /></td><td>{adj ? `Перерахунок ${adj.amount} ₴: ${adj.reason}` : ''}</td></tr>); })}
      </tbody></table></div>
      <h4>Історія платежів і квитанцій</h4>
      <ul className="plain">{own.map((p) => <li key={p.id}>{formatDate(p.date)} · {money(p.amount)} · {p.months.map(monthLabel).join(', ')} · {can(role, 'receipts') ? p.receipt.name : 'файл прихований'} <ReceiptChip state={p.status} /></li>)}{own.length === 0 && <li>Платежів немає.</li>}</ul>
      <h4>Службові коментарі</h4>
      {can(role, 'comment') ? (<>
        <ul className="plain">{(comments[s.id] ?? []).map((c) => <li key={c}>{c}</li>)}</ul>
        <div className="qitem__act"><input aria-label="Новий коментар" value={text} onChange={(e) => setText(e.target.value)} placeholder="Службовий коментар (не видно батькам)" />
          <button className="btn btn--plum btn--sm" disabled={!text.trim()} onClick={() => { addComment(s.id, text.trim()); setText(''); }}>Додати</button></div></>) : <p className="muted">Недоступно для вашої ролі.</p>}
    </section>
  );
}
