import { useRef, useState, type FormEvent } from 'react';
import { Camera, FileUp } from 'lucide-react';
import type { Student } from '../../data/crm/types';
import { ACADEMIC_YEARS } from '../../data/crm/demo';
import { monthLabel, monthsOfYear, validateReceipt } from '../../utils/payments';
import { todayISO } from '../../utils/chronology';
import { useCrm } from '../../crm/CrmContext';

export function ReceiptForm({ student }: { student: Student }) {
  const { addPayment } = useCrm();
  const [date, setDate] = useState(todayISO());
  const [amount, setAmount] = useState('');
  const [year, setYear] = useState(student.academicYear);
  const [months, setMonths] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const pick = useRef<HTMLInputElement>(null);
  const cam = useRef<HTMLInputElement>(null);

  const onFile = (f?: File) => { setDone(false); if (!f) return; const e = validateReceipt(f); if (e) { setErrors([e]); setFile(null); } else { setErrors([]); setFile(f); } };
  const toggle = (m: string) => setMonths((x) => (x.includes(m) ? x.filter((y) => y !== m) : [...x, m].sort()));

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const errs: string[] = [];
    if (!date || date > todayISO()) errs.push('Вкажіть дату платежу (не з майбутнього).');
    if (!(Number(amount) > 0)) errs.push('Вкажіть суму платежу.');
    if (months.length === 0) errs.push('Оберіть місяць або кілька місяців, за які здійснено оплату.');
    if (!file) errs.push('Додайте квитанцію (PDF, JPG, JPEG або PNG).');
    setErrors(errs);
    if (errs.length || !file) return;
    addPayment({
      id: `pay-demo-${Date.now()}`, studentId: student.id, date, amount: Number(amount), months, status: 'received', submittedAt: new Date().toISOString().slice(0, 16), parentNote: note || undefined,
      receipt: { name: file.name, type: file.type, size: file.size, hash: `${file.name}:${file.size}`, previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined },
    });
    setDone(true); setAmount(''); setMonths([]); setNote(''); setFile(null);
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="grid2">
        <div className="field"><label htmlFor="r-date">Дата платежу *</label><input id="r-date" type="date" max={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} /></div>
        <div className="field"><label htmlFor="r-amount">Сума, ₴ *</label><input id="r-amount" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))} /></div>
      </div>
      <div className="field"><label htmlFor="r-year">Навчальний рік (можна обрати попередній)</label>
        <select id="r-year" value={year} onChange={(e) => { setYear(e.target.value); setMonths([]); }}>{ACADEMIC_YEARS.map((y) => <option key={y}>{y}</option>)}</select></div>
      <fieldset className="field monthpick"><legend>Місяці, за які здійснено оплату *</legend>
        <div className="monthpick__grid">{monthsOfYear(year).map((m) => (
          <label key={m} className={months.includes(m) ? 'is-on' : ''}><input type="checkbox" checked={months.includes(m)} onChange={() => toggle(m)} />{monthLabel(m)}</label>))}
        </div></fieldset>
      <div className="field"><label>Квитанція * <small>(PDF, JPG, JPEG, PNG; до 10 МБ)</small></label>
        <div className="uploadrow">
          <button type="button" className="btn btn--plum btn--sm" onClick={() => pick.current?.click()}><FileUp size={16} /> Обрати файл</button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => cam.current?.click()}><Camera size={16} /> Сфотографувати</button>
          <input ref={pick} hidden type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" onChange={(e) => onFile(e.target.files?.[0])} />
          <input ref={cam} hidden type="file" accept="image/*" capture="environment" onChange={(e) => onFile(e.target.files?.[0])} />
          {file && <span className="muted">{file.name} · {(file.size / 1024).toFixed(0)} КБ</span>}
        </div></div>
      <div className="field"><label htmlFor="r-note">Коментар (необов’язково)</label><textarea id="r-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} /></div>
      {errors.length > 0 && <ul className="field__err" role="alert" style={{ margin: 0 }}>{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      {done && <p className="notice notice--ok" role="status"><span>Демо: запис додано лише в пам’ять цієї сторінки, файл нікуди не завантажено. Статус — «Квитанцію отримано». Це <b>не підтвердження оплати</b>: фактичне зарахування перевіряє бухгалтерія.</span></p>}
      <button className="btn btn--lime" type="submit">Надіслати квитанцію (демо)</button>
    </form>
  );
}
