import { useState } from 'react';
import { Copy } from 'lucide-react';
import { students } from '../../data/crm/demo';
import { can } from '../../data/crm/roles';
import { fullName, findDuplicates, monthLabel, money, needsCheck } from '../../utils/payments';
import { formatDate } from '../../utils/chronology';
import { ReceiptChip } from './Bits';
import { useCrm } from '../../crm/CrmContext';

export function Queue() {
  const { role, payments, review } = useCrm();
  const [note, setNote] = useState<Record<string, string>>({});
  const [open, setOpen] = useState<string | null>(null);
  const dups = findDuplicates(payments);
  const list = payments.filter(needsCheck);
  const canConfirm = can(role, 'confirm'); const canReceipts = can(role, 'receipts');
  const by = role ?? undefined;
  return (
    <div>
      <p className="notice" role="note"><span>Список платежів, що потребують перевірки. Підтвердження робить <b>уповноважений працівник бухгалтерії після звірки</b> з обліковими документами та надходженням коштів. Наявність квитанції сама по собі нічого не підтверджує.</span></p>
      {list.length === 0 && <p>Черга порожня.</p>}
      <div className="queue">{list.map((p) => { const st = students.find((s) => s.id === p.studentId)!; const d = dups.get(p.id);
        return (<article key={p.id} className="tile tile--pearl qitem">
          <div className="qitem__h"><div><b>{fullName(st)}</b><br /><small>{st.id}</small></div><ReceiptChip state={p.status} /></div>
          <p>{formatDate(p.date)} · {money(p.amount)} · {p.months.map(monthLabel).join(', ')}</p>
          {d && <p className="chip chip--warn" role="note"><Copy size={13} /> Можливий дублікат: {d.join(', ')}</p>}
          {canReceipts ? <button className="linkbtn" onClick={() => setOpen(open === p.id ? null : p.id)}>{open === p.id ? 'Сховати квитанцію' : 'Переглянути квитанцію'}</button> : <small className="muted">Квитанція недоступна для вашої ролі</small>}
          {open === p.id && canReceipts && (p.receipt.previewUrl ? <img className="rcpt" src={p.receipt.previewUrl} alt="Квитанція (демо)" /> : <div className="rcpt rcpt--ph">Квитанція: {p.receipt.name} (демо-вміст відсутній)</div>)}
          {canConfirm ? (<div className="qitem__act">
            <input aria-label="Коментар" placeholder="Коментар (для уточнення — обов’язковий)" value={note[p.id] ?? ''} onChange={(e) => setNote({ ...note, [p.id]: e.target.value })} />
            <div className="qitem__btns">
              {p.status === 'received' && <button className="btn btn--ghost btn--sm" onClick={() => review(p.id, 'pending')}>Взяти на перевірку</button>}
              <button className="btn btn--lime btn--sm" onClick={() => review(p.id, 'confirmed', { confirmedBy: by, confirmedAmount: p.amount, staffComment: undefined })}>Підтвердити зарахування</button>
              <button className="btn btn--ghost btn--sm" disabled={!(note[p.id] ?? '').trim()} onClick={() => review(p.id, 'needs_clarification', { staffComment: note[p.id] })}>Потрібне уточнення</button>
              <button className="btn btn--ghost btn--sm" onClick={() => review(p.id, 'rejected', { staffComment: note[p.id] || 'Оплату не підтверджено.' })}>Не підтверджено</button>
            </div></div>) : <small className="muted">Лише перегляд: підтвердження доступне уповноваженим працівникам бухгалтерії.</small>}
        </article>); })}</div>
    </div>
  );
}
