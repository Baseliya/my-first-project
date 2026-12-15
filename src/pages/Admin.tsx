import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Check, Copy, Eye, Minus, Pencil, ShieldAlert } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useGames } from '../lab/GamesContext';
import { Editor } from '../lab/editor/Editor';
import { ACTION_LABEL, can, ROLE_LABEL, type Action } from '../data/games/logic';
import { TEMPLATES } from '../data/games/templates';
import { DIFFICULTY_LABEL, STATUS_LABEL, SUBJECTS, TYPE_LABEL, type Game, type GameStatus, type LabRole } from '../data/games/types';
import { useSeo } from '../hooks/useSeo';

const ROLES: LabRole[] = ['director', 'editor', 'teacher', 'student'];
const TONE: Record<GameStatus, string> = { draft: 'mute', review: 'warn', approved: 'info', published: 'ok', hidden: 'mute', archived: 'mute' };
type Tab = 'games' | 'new' | 'review' | 'rights' | 'log';

function RightsTable() {
  const sample: Record<Action, GameStatus> = { create: 'draft', edit: 'draft', duplicate: 'draft', submit: 'draft', approve: 'review', reject: 'review', publish: 'approved', hide: 'published', unhide: 'hidden', archive: 'hidden', restore: 'archived', delete: 'draft', reorder: 'draft', preview: 'draft' };
  const actions = Object.keys(sample) as Action[];
  const g = (a: Action, r: LabRole) => ({ status: sample[a], author: r === 'teacher' ? 'Викладач (демо)' : 'x', authorRole: (r === 'teacher' ? 'teacher' : 'editor') as LabRole });
  return (
    <div className="tablewrap"><table className="tbl"><thead><tr><th>Дія (типовий статус)</th>{ROLES.map((r) => <th key={r}>{ROLE_LABEL[r]}</th>)}</tr></thead><tbody>
      {actions.map((a) => <tr key={a}><td>{ACTION_LABEL[a]} <small className="muted">({STATUS_LABEL[sample[a]]})</small></td>{ROLES.map((r) => <td key={r}>{can(r, a, g(a, r)) ? <Check size={16} aria-label="Дозволено" /> : <Minus size={16} aria-label="Заборонено" />}</td>)}</tr>)}
      <tr><td>Проходження опублікованих ігор</td>{ROLES.map((r) => <td key={r}>{r === 'student' ? <Check size={16} aria-label="Дозволено" /> : <span className="muted">так, як відвідувач</span>}</td>)}</tr>
    </tbody></table></div>
  );
}

export default function Admin() {
  useSeo('ART ADMIN — керування іграми ART LAB (демо)', 'Демонстраційний інтерфейс керування інтерактивними іграми ART LAB: конструктор, погодження, публікація.');
  const { role, setRole, user, games, create, duplicate, act, move, audit } = useGames();
  const [tab, setTab] = useState<Tab>('games'); const [openId, setOpenId] = useState<string | null>(null);
  const [q, setQ] = useState(''); const [st, setSt] = useState(''); const [ty, setTy] = useState(''); const [su, setSu] = useState('');
  const [msg, setMsg] = useState(''); const [confirmDel, setConfirmDel] = useState<string | null>(null);
  const sorted = useMemo(() => [...games].sort((a, b) => a.order - b.order), [games]);
  const list = sorted.filter((g) => (!q || (g.title + g.topic).toLowerCase().includes(q.toLowerCase())) && (!st || g.status === st) && (!ty || g.type === ty) && (!su || g.subject === su));
  const pending = games.filter((g) => g.status === 'review');
  const staff = role && role !== 'student';
  const run = (id: string, a: Parameters<typeof act>[1], note?: string) => { const m = act(id, a, note); setMsg(m ?? `Виконано: ${ACTION_LABEL[a]}.`); setConfirmDel(null); if (a === 'delete' && openId === id) setOpenId(null); };
  const tabs: [Tab, string][] = [['games', `Ігри (${games.length})`], ['new', 'Нова гра'], ['review', `На погодженні (${pending.length})`], ['rights', 'Права ролей'], ['log', 'Журнал']];

  const Actions = ({ g }: { g: Game }) => {
    const acts: Action[] = ['submit', 'approve', 'publish', 'hide', 'unhide', 'archive', 'restore'];
    return (
      <div className="ad-acts">
        <button className="btn btn--ghost btn--sm" onClick={() => setOpenId(g.id)} title={can(role, 'edit', g, user) ? 'Редагувати' : 'Переглянути'}>{can(role, 'edit', g, user) ? <><Pencil size={14} /> Редагувати</> : <><Eye size={14} /> Переглянути</>}</button>
        {can(role, 'duplicate', g, user) && <button className="btn btn--ghost btn--sm" onClick={() => { const id = duplicate(g.id); setMsg(id ? 'Створено копію як чернетку.' : 'Не вдалося.'); }}><Copy size={14} /> Дублювати</button>}
        {acts.filter((a) => can(role, a, g, user)).map((a) => <button key={a} className={`btn btn--sm ${a === 'approve' || a === 'publish' ? 'btn--lime' : 'btn--ghost'}`} onClick={() => run(g.id, a as never)}>{ACTION_LABEL[a]}</button>)}
        {can(role, 'delete', g, user) && (confirmDel === g.id
          ? <button className="btn btn--plum btn--sm" onClick={() => run(g.id, 'delete')}>Так, видалити</button>
          : <button className="btn btn--ghost btn--sm" onClick={() => setConfirmDel(g.id)}>Видалити</button>)}
      </div>
    );
  };

  return (
    <>
      <PageHero eyebrow="ART ADMIN · ДЕМО" title="Керування іграми ART LAB" lead="Конструктор інтерактивних завдань без програмування, погодження й публікація. Демонстраційний інтерфейс: зміни живуть лише в пам’яті сторінки." crumbs={[{ to: '/lab', label: 'ART LAB' }, { label: 'ART ADMIN' }]} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="demobar">
            <p className="demobar__t"><ShieldAlert size={18} aria-hidden="true" /> <span><b>ДЕМО.</b> Вибір ролі — лише імітація входу, не захист. Постійне збереження, справжній вхід і захищене керування контентом з’являться після підключення сервера, бази даних і авторизації.</span></p>
            <div className="demobar__row"><label>Роль<select value={role ?? ''} onChange={(e) => { setRole((e.target.value || null) as LabRole | null); setOpenId(null); setMsg(''); }}><option value="">— не увійшли —</option>{ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}</select></label></div>
          </div>
          {!role && <div className="tile tile--rose denied" role="alert"><h3>Потрібен вхід</h3><p>ART ADMIN — закрита панель. Оберіть демо-роль вище.</p></div>}
          {role === 'student' && <div className="tile tile--lavender"><h3>Учень</h3><p>Учні не мають доступу до керування. Вони проходять опубліковані ігри на сторінці <Link to="/lab/games">ART LAB · Ігри</Link>.</p></div>}
          {staff && (<>
            <div className="kpis">{(['draft', 'review', 'approved', 'published', 'hidden', 'archived'] as GameStatus[]).map((s) => <div key={s} className="kpi"><span>{STATUS_LABEL[s]}</span><b>{games.filter((g) => g.status === s).length}</b></div>)}</div>
            {openId && <Editor id={openId} onClose={() => setOpenId(null)} />}
            <div className="tabs" role="tablist" aria-label="Розділи ART ADMIN">{tabs.map(([t, l]) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setMsg(''); }}>{l}</button>)}</div>
            {msg && <p role="status" className="notice"><span>{msg}</span></p>}
            {tab === 'games' && (<>
              <div className="filters">
                <label>Пошук<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Назва або тема" /></label>
                <label>Статус<select value={st} onChange={(e) => setSt(e.target.value)}><option value="">Усі</option>{Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
                <label>Шаблон<select value={ty} onChange={(e) => setTy(e.target.value)}><option value="">Усі</option>{Object.entries(TYPE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
                <label>Предмет<select value={su} onChange={(e) => setSu(e.target.value)}><option value="">Усі</option>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select></label>
              </div>
              <div className="tablewrap"><table className="tbl"><thead><tr><th>№</th><th>Гра</th><th>Предмет · клас</th><th>Складність</th><th>Статус</th><th>Дії</th></tr></thead><tbody>
                {list.map((g) => (
                  <tr key={g.id}><td className="ad-ord">{can(role, 'reorder') ? <><button className="icon-btn" aria-label={`${g.title}: вище`} onClick={() => move(g.id, -1)}><ArrowUp size={14} /></button>{g.order}<button className="icon-btn" aria-label={`${g.title}: нижче`} onClick={() => move(g.id, 1)}><ArrowDown size={14} /></button></> : g.order}</td>
                    <td><b>{g.title}</b><br /><small className="muted">{TYPE_LABEL[g.type]} · {g.topic || 'без теми'} · {g.author}</small></td>
                    <td>{g.subject}<br /><small className="muted">{g.grade}</small></td><td>{DIFFICULTY_LABEL[g.difficulty]}</td>
                    <td><span className={`chip chip--${TONE[g.status]}`}>{STATUS_LABEL[g.status]}</span></td><td><Actions g={g} /></td></tr>))}
                {list.length === 0 && <tr><td colSpan={6}>Ігор за фільтрами немає.</td></tr>}
              </tbody></table></div>
              <p className="muted" style={{ fontSize: '.82rem' }}>Порядок змінює директор або редактор. Учні бачать лише «Опубліковано» у цьому порядку; «Приховано» тимчасово зникає, «В архіві» не показується.</p>
            </>)}
            {tab === 'new' && (can(role, 'create') ? (
              <div className="bento">{TEMPLATES.map((t) => (
                <article key={t.type} className="tile tile--pearl c-4 m-half"><span className="eyebrow">Шаблон</span><h3>{t.title}</h3><p>{t.desc}</p>
                  <button className="btn btn--lime btn--sm" onClick={() => { const id = create(t.type); if (id) { setOpenId(id); setTab('games'); setMsg(`Створено чернетку «${TYPE_LABEL[t.type]}». Заповніть вкладки редактора.`); } }}>Створити з шаблону</button></article>))}</div>
            ) : <p>Ваша роль не може створювати ігри.</p>)}
            {tab === 'review' && (
              <div className="stack">{pending.length === 0 && <p>Ігор на погодженні немає.</p>}
                {pending.map((g) => <article key={g.id} className="tile tile--lavender"><span className="eyebrow">{TYPE_LABEL[g.type]} · {g.author}</span><h3>{g.title}</h3><p>{g.description}</p><Actions g={g} />
                  {can(role, 'reject', g, user) && <RejectBox onReject={(n) => run(g.id, 'reject', n)} />}</article>)}
                <p className="muted">Погоджує адміністрація (директор). Редактор публікує лише погоджені ігри. Викладач надсилає свої чернетки на погодження.</p></div>)}
            {tab === 'rights' && <RightsTable />}
            {tab === 'log' && <ul className="plain audit">{audit.length ? audit.map((a) => <li key={a}>{a}</li>) : <li className="muted">Дій поки немає.</li>}</ul>}
          </>)}
          <p className="muted" style={{ marginTop: 24 }}>Архітектура: <code>docs/ART-LAB-architecture.md</code>. Ігри для учнів: <Link to="/lab/games">ART LAB · Ігри</Link>.</p>
        </div>
      </section>
    </>
  );
}

function RejectBox({ onReject }: { onReject: (n: string) => void }) {
  const [n, setN] = useState('');
  return <div className="qitem__act"><input aria-label="Причина повернення" placeholder="Що потрібно виправити" value={n} onChange={(e) => setN(e.target.value)} /><button className="btn btn--ghost btn--sm" disabled={!n.trim()} onClick={() => onReject(n)}>Повернути на доопрацювання</button></div>;
}
