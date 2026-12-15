import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, FileText } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Denied, DemoBar, ReceiptChip, StatusChip } from '../components/crm/Bits';
import { ReceiptForm } from '../components/crm/ReceiptForm';
import { useCrm } from '../crm/CrmContext';
import { DEMO_REQUISITES, CURRENT_ACADEMIC_YEAR, guardians, students } from '../data/crm/demo';
import { getDirectionById } from '../data/directions';
import { fullName, monthDue, monthLabel, monthsOfYear, monthStatus, money, RECEIPT_LABEL } from '../utils/payments';
import { formatDate } from '../utils/chronology';
import { useSeo } from '../hooks/useSeo';

const nowYm = () => new Date().toISOString().slice(0, 7);

export default function Cabinet() {
  useSeo('ART PARENTS — особистий кабінет (демо)', 'Демонстраційний прототип особистого кабінету батьків: реквізити, плата, квитанції, статуси.');
  const { role, accountId, payments } = useCrm();
  const account = guardians.find((g) => g.accountId === accountId)!;
  const kids = useMemo(() => students.filter((s) => account.studentIds.includes(s.id)), [account]);
  const [sel, setSel] = useState(kids[0]?.id);
  const child = kids.find((k) => k.id === sel) ?? kids[0];
  const own = payments.filter((p) => p.studentId === child?.id);
  const alerts = own.filter((p) => p.status === 'confirmed' || p.status === 'needs_clarification' || p.status === 'rejected');
  const ym = nowYm();

  return (
    <>
      <PageHero eyebrow="ART PARENTS · ДЕМО" title="Особистий кабінет батьків" lead="Прототип захищеного кабінету: реквізити, батьківська плата, надсилання квитанцій та статуси опрацювання. Реальні дані й файли не приймаються."
        crumbs={[{ to: '/parents', label: 'Батькам' }, { label: 'Особистий кабінет' }]} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <DemoBar />
          {role !== 'parent' ? (
            <Denied text="Кабінет батьків доступний лише ролі «Батьки / законні представники». Оберіть її у демо-вході вище. Інші ролі працюють у закритому модулі ART PAYMENT." />
          ) : child && (
            <>
              <div className="tabs" role="tablist" aria-label="Діти">
                {kids.map((k) => <button key={k.id} role="tab" aria-selected={k.id === child.id} onClick={() => setSel(k.id)}>{k.name}</button>)}
              </div>
              <p className="muted">Ви бачите лише інформацію про власних дітей. Прив’язаних дітей: {kids.length}.</p>
              <div className="bento">
                <article className="tile tile--plum c-4"><span className="eyebrow">Учень</span><h3>{fullName(child)}</h3>
                  <p>{getDirectionById(child.directionId).title} · {child.grade} клас · {child.teacher}</p><p>ID: {child.id} · {child.academicYear}</p></article>
                <article className="tile tile--lime c-4"><span className="eyebrow">Батьківська плата (умовна)</span><h3>{money(child.fee)} / місяць</h3>
                  <p>{child.benefit ? `Пільга: ${child.benefit.note}, ${child.benefit.from}–${child.benefit.to}` : 'Пільг не встановлено'}</p></article>
                <article className="tile tile--pearl c-4"><span className="eyebrow">Реквізити для оплати (умовні)</span>
                  <dl className="dl dl--sm">{DEMO_REQUISITES.map(([k, v]) => <><dt key={k}>{k}</dt><dd>{v}</dd></>)}</dl>
                  <p className="muted" style={{ fontSize: '.78rem' }}>Реальні реквізити змінює лише уповноважена особа з підтвердженням.</p></article>

                <article className="tile tile--pearl c-12"><span className="eyebrow">Статус оплати за місяцями · {CURRENT_ACADEMIC_YEAR}</span>
                  <div className="months">{monthsOfYear(child.academicYear).map((m) => { const st = monthStatus(child, m, payments, ym); return (
                    <div key={m} className="months__c"><b>{monthLabel(m)}</b>{st ? <><StatusChip status={st} short /><small>{money(monthDue(child, m, ym) ?? 0)}</small></> : <small className="muted">ще не нараховано</small>}</div>); })}
                  </div></article>

                <article className="tile tile--pearl c-7"><span className="eyebrow">Надіслати квитанцію</span><h3>Повідомити про оплату</h3>
                  <ReceiptForm key={child.id} student={child} /></article>
                <article className="tile tile--lavender c-5"><span className="eyebrow"><Bell size={14} style={{ display: 'inline', verticalAlign: '-2px' }} /> Повідомлення</span>
                  {alerts.length === 0 ? <p>Нових повідомлень немає.</p> : <ul className="plain">{alerts.map((p) => (
                    <li key={p.id}><b>{p.status === 'confirmed' ? 'Оплату підтверджено' : p.status === 'needs_clarification' ? 'Потрібне уточнення' : 'Оплату не підтверджено'}</b> ({formatDate(p.date)}, {money(p.amount)})
                      {p.staffComment && <><br /><span>{p.staffComment}</span></>}</li>))}</ul>}
                </article>

                <article className="tile tile--pearl c-12"><span className="eyebrow">Історія надісланих квитанцій</span>
                  {own.length === 0 ? <p>Квитанцій ще немає.</p> : (
                    <div className="tablewrap"><table className="tbl"><thead><tr><th>Дата</th><th>Сума</th><th>Місяці</th><th>Файл</th><th>Статус</th></tr></thead><tbody>
                      {own.map((p) => (<tr key={p.id}><td>{formatDate(p.date)}</td><td>{money(p.amount)}</td><td>{p.months.map(monthLabel).join(', ')}</td>
                        <td><FileText size={14} aria-hidden="true" /> {p.receipt.name}</td><td><ReceiptChip state={p.status} /></td></tr>))}
                    </tbody></table></div>)}
                  <p className="muted" style={{ fontSize: '.82rem' }}>Статуси: {Object.values(RECEIPT_LABEL).join(' · ')}. Надходження квитанції не означає підтвердження зарахування коштів.</p>
                </article>
              </div>
            </>
          )}
          <p className="muted" style={{ marginTop: 24 }}>Дивіться також: <Link to="/payment">ART PAYMENT — закритий модуль обліку (демо)</Link> · <Link to="/crm">ART CRM 16 — заявки та вступ (демо)</Link>.</p>
        </div>
      </section>
    </>
  );
}
