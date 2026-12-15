import { useMemo, useState } from 'react';
import { KanbanSquare, Table2 } from 'lucide-react';
import { OWNERS } from '../../data/crm16/demo';
import { SOURCE_LABEL, STATUSES, statusLabel, statusTone, type Lead, type LeadStatus } from '../../data/crm16/types';
import { directions, getDirectionById } from '../../data/directions';
import { useCrm16 } from '../../crm16/Crm16Context';
import { isOverdueContact } from '../../utils/leads';
import { formatDate } from '../../utils/chronology';
import type { DirectionId } from '../../data/types';

const dirName = (d?: DirectionId | 'undecided') => (!d ? '—' : d === 'undecided' ? 'Ще не визначилися' : getDirectionById(d).title);
const Badge = ({ s }: { s: LeadStatus }) => <span className={`chip chip--${statusTone(s)}`}>{statusLabel(s)}</span>;

function Detail({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const { updateLead, addComment, moveLead } = useCrm16();
  const [c, setC] = useState('');
  return (
    <section className="tile tile--pearl scard" aria-label={`Заявка ${lead.id}`}>
      <div className="scard__h"><div><span className="eyebrow">Заявка {lead.id}</span><h3>{lead.parentName}</h3>
        <p className="muted">{lead.phone} · вік дитини {lead.childAge} · {SOURCE_LABEL[lead.source]} · {lead.createdAt.replace('T', ' ')}</p></div>
        <button className="btn btn--ghost btn--sm" onClick={onClose}>Закрити</button></div>
      <p>Обраний напрям: <b>{dirName(lead.chosenDirection)}</b> · Рекомендовано (ART DISCOVERY): <b>{lead.recommendedDirection ? dirName(lead.recommendedDirection) : 'не передано'}</b></p>
      <div className="grid2">
        <label className="field"><span>Статус</span><select value={lead.status} onChange={(e) => moveLead(lead.id, e.target.value as LeadStatus)}>{STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></label>
        <label className="field"><span>Відповідальний</span><select value={lead.owner} onChange={(e) => updateLead(lead.id, { owner: e.target.value }, `Відповідальний → ${e.target.value}`)}>{OWNERS.map((o) => <option key={o}>{o}</option>)}</select></label>
        <label className="field"><span>Наступний контакт</span><input type="date" value={lead.nextContact ?? ''} onChange={(e) => updateLead(lead.id, { nextContact: e.target.value || undefined })} /></label>
        <label className="field"><span>Дата й час консультації</span><input type="datetime-local" value={lead.consultationAt ?? ''} onChange={(e) => updateLead(lead.id, { consultationAt: e.target.value || undefined, ...(e.target.value && lead.status !== 'consult_planned' ? { status: 'consult_planned' as LeadStatus } : {}) }, 'Призначено консультацію')} /></label>
      </div>
      <label className="field"><span>Результат опрацювання</span><input value={lead.outcome ?? ''} onChange={(e) => updateLead(lead.id, { outcome: e.target.value })} /></label>
      <h4>Історія комунікацій</h4>
      <ul className="plain audit">{[...lead.communications].reverse().map((m, i) => <li key={i}><small>{m.at.replace('T', ' ')}</small> · {m.by}: {m.text}</li>)}</ul>
      <h4>Коментарі</h4>
      <ul className="plain">{lead.comments.map((x) => <li key={x}>{x}</li>)}{lead.comments.length === 0 && <li className="muted">Коментарів немає.</li>}</ul>
      <div className="qitem__act"><input aria-label="Новий коментар" value={c} onChange={(e) => setC(e.target.value)} placeholder="Коментар працівника" /><button className="btn btn--plum btn--sm" disabled={!c.trim()} onClick={() => { addComment(lead.id, c.trim()); setC(''); }}>Додати</button></div>
    </section>
  );
}

export function AddLead({ onAdded }: { onAdded?: (id: string) => void }) {
  const { addLead } = useCrm16();
  const [o, setO] = useState(false);
  const [f, setF] = useState({ parentName: '', phone: '', childAge: '8', dir: 'undecided', owner: OWNERS[0] });
  const bad = f.parentName.trim().length < 2 || f.phone.replace(/\D/g, '').length < 10 || Number(f.childAge) < 3 || Number(f.childAge) > 18;
  if (!o) return <p><button className="btn btn--lime btn--sm" onClick={() => setO(true)}>+ Додати демо-заявку</button></p>;
  return (
    <form className="tile tile--lavender" onSubmit={(e) => { e.preventDefault(); if (bad) return; const id = addLead({ parentName: f.parentName.trim(), phone: f.phone.trim(), childAge: Number(f.childAge), chosenDirection: f.dir as DirectionId | 'undecided', source: 'phone', owner: f.owner }, 'додано працівником вручну'); setO(false); setF({ ...f, parentName: '', phone: '' }); onAdded?.(id); }}>
      <span className="eyebrow">Нова демо-заявка (вигадані дані)</span>
      <div className="grid2">
        <label className="field"><span>Ім’я батьків *</span><input value={f.parentName} onChange={(e) => setF({ ...f, parentName: e.target.value })} placeholder="Демо-батьки 99" /></label>
        <label className="field"><span>Телефон *</span><input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="+380 00 000 00 99" /></label>
        <label className="field"><span>Вік дитини *</span><input type="number" min={3} max={18} value={f.childAge} onChange={(e) => setF({ ...f, childAge: e.target.value })} /></label>
        <label className="field"><span>Напрям</span><select value={f.dir} onChange={(e) => setF({ ...f, dir: e.target.value })}><option value="undecided">Ще не визначилися</option>{directions.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}</select></label>
        <label className="field"><span>Відповідальний</span><select value={f.owner} onChange={(e) => setF({ ...f, owner: e.target.value })}>{OWNERS.map((o2) => <option key={o2}>{o2}</option>)}</select></label>
      </div>
      <p className="muted" style={{ fontSize: '.8rem' }}>Заявку буде додано лише в демонстраційний реєстр у пам’яті сторінки.</p>
      <div className="qitem__btns"><button className="btn btn--plum btn--sm" type="submit" disabled={bad}>Додати</button><button type="button" className="btn btn--ghost btn--sm" onClick={() => setO(false)}>Скасувати</button></div>
    </form>
  );
}

export function AdmissionModule({ fixedView, allowAdd }: { fixedView?: 'table' | 'kanban'; allowAdd?: boolean } = {}) {
  const { leads, moveLead } = useCrm16();
  const [pick, setView] = useState<'table' | 'kanban'>('table');
  const view = fixedView ?? pick;
  const [q, setQ] = useState(''); const [st, setSt] = useState(''); const [own, setOwn] = useState(''); const [dir, setDir] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const list = useMemo(() => leads.filter((l) => (!q || (l.parentName + l.phone + l.id).toLowerCase().includes(q.toLowerCase())) && (!st || l.status === st) && (!own || l.owner === own) && (!dir || l.chosenDirection === dir)), [leads, q, st, own, dir]);
  const lead = leads.find((l) => l.id === open);
  return (
    <div>
      <div className="filters">
        <label>Пошук<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ім’я, телефон, №" /></label>
        <label>Статус<select value={st} onChange={(e) => setSt(e.target.value)}><option value="">Усі</option>{STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></label>
        <label>Відповідальний<select value={own} onChange={(e) => setOwn(e.target.value)}><option value="">Усі</option>{OWNERS.map((o) => <option key={o}>{o}</option>)}</select></label>
        <label>Напрям<select value={dir} onChange={(e) => setDir(e.target.value)}><option value="">Усі</option>{directions.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}<option value="undecided">Ще не визначилися</option></select></label>
        {!fixedView && <div className="tabs" role="group" aria-label="Вигляд" style={{ margin: 0 }}>
          <button aria-pressed={view === 'table'} aria-selected={view === 'table'} onClick={() => setView('table')}><Table2 size={14} style={{ display: 'inline', verticalAlign: '-2px' }} /> Таблиця</button>
          <button aria-pressed={view === 'kanban'} aria-selected={view === 'kanban'} onClick={() => setView('kanban')}><KanbanSquare size={14} style={{ display: 'inline', verticalAlign: '-2px' }} /> Kanban</button>
        </div>}
      </div>
      {allowAdd && <AddLead onAdded={setOpen} />}
      {lead && <Detail lead={lead} onClose={() => setOpen(null)} />}
      {view === 'table' ? (
        <div className="tablewrap"><table className="tbl"><thead><tr><th>№</th><th>Надійшла</th><th>Батьки</th><th>Телефон</th><th>Вік</th><th>Напрям</th><th>Рекомендовано</th><th>Джерело</th><th>Відповідальний</th><th>Статус</th><th>Наст. контакт</th><th>Консультація</th></tr></thead><tbody>
          {list.map((l) => (<tr key={l.id}><td><button className="linkbtn" onClick={() => setOpen(l.id)}>{l.id}</button></td><td>{l.createdAt.replace('T', ' ')}</td><td>{l.parentName}</td><td>{l.phone}</td><td>{l.childAge}</td><td>{dirName(l.chosenDirection)}</td><td>{l.recommendedDirection ? dirName(l.recommendedDirection) : '—'}</td><td>{SOURCE_LABEL[l.source]}</td><td>{l.owner}</td><td><Badge s={l.status} /></td>
            <td className={isOverdueContact(l) ? 'overdue' : ''}>{l.nextContact ? formatDate(l.nextContact) : '—'}</td><td>{l.consultationAt ? l.consultationAt.replace('T', ' ') : '—'}</td></tr>))}
          {list.length === 0 && <tr><td colSpan={12}>Заявок за фільтрами немає.</td></tr>}
        </tbody></table></div>
      ) : (
        <div className="kanban" aria-label="Kanban-дошка заявок">
          {STATUSES.map((s) => (
            <div key={s.id} className="kcol" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { const id = e.dataTransfer.getData('text/plain'); if (id) moveLead(id, s.id); }}>
              <h4>{s.label} <span className="chip chip--mute">{list.filter((l) => l.status === s.id).length}</span></h4>
              {list.filter((l) => l.status === s.id).map((l) => (
                <article key={l.id} className="kcard" draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', l.id)}>
                  <button className="linkbtn" onClick={() => setOpen(l.id)}>{l.id}</button>
                  <b>{l.parentName}</b><small>{dirName(l.chosenDirection)} · {l.childAge} р.</small>
                  {isOverdueContact(l) && <span className="chip chip--bad">Прострочено контакт</span>}
                  <select aria-label={`Перемістити ${l.id}`} value={l.status} onChange={(e) => moveLead(l.id, e.target.value as LeadStatus)}>{STATUSES.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select>
                </article>))}
            </div>))}
        </div>)}
      <p className="muted" style={{ fontSize: '.82rem' }}>Картки можна перетягувати між колонками або змінювати статус у списку (доступно з клавіатури).</p>
    </div>
  );
}
