import { useEffect, useState, type ComponentType } from 'react';
import { Bell, BarChart3, CalendarDays, DoorOpen, Filter, GraduationCap, Inbox, LayoutDashboard, Link2, ListChecks, Receipt, ShieldAlert, UserRound, Users, Wallet } from 'lucide-react';
import { asset } from '../utils/asset';
import { useCrm } from '../crm/CrmContext';
import { useCrm16 } from '../crm16/Crm16Context';
import { AdmissionModule } from '../components/crm16/Admission';
import { CalendarTasks } from '../components/crm16/Modules';
import { Registry } from '../components/crm/Registry';
import { Queue } from '../components/crm/Queue';
import { StudentCard } from '../components/crm/StudentCard';
import { CabinetView } from '../components/crm/CabinetView';
import { AccessPanel } from '../components/crm/AccessPanel';
import { Denied } from '../components/crm/Bits';
import type { Role, Student } from '../data/crm/types';
import type { CrmRole } from '../data/crm16/types';
import { AnalyticsSection, CalendarSection, DirectorPanel, ReceiptsSection, StudentsSection, TeachersSection, VacanciesSection } from './Sections';
import { SiteIntegration, StatusSection } from './Integration';

type AppRole = Extract<Role, 'director' | 'deputy' | 'accountant' | 'admin' | 'teacher' | 'parent'>;
const ROLES: [AppRole, string][] = [['director', 'Директор'], ['deputy', 'Заступник директора'], ['accountant', 'Бухгалтерія'], ['admin', 'Адміністратор системи'], ['teacher', 'Викладач'], ['parent', 'Батьки']];
const R = (...r: AppRole[]) => r;

function PaymentSection() {
  const { payments, role } = useCrm();
  const [open, setOpen] = useState<Student | null>(null);
  return <>{open && <StudentCard student={open} onClose={() => setOpen(null)} />}<Registry payments={payments} onOpen={setOpen} />{role === 'director' && <p className="muted">Директор має доступ лише на перегляд; підтверджує оплату бухгалтерія.</p>}</>;
}
function ReceiptsAll() { return <div className="stack"><ReceiptsSection /><h3>Перевірка квитанцій</h3><Queue /></div>; }
function Tasks() { return <CalendarTasks />; }
function Security() { return <div className="stack"><StatusSection /><h3>Права ролей та безпека</h3><AccessPanel /></div>; }

interface Sec { id: string; label: string; title: string; hint: string; Icon: typeof Users; C: ComponentType; roles: AppRole[] }
const SECTIONS: Sec[] = [
  { id: 'dashboard', label: 'Панель директора', title: 'Панель директора', hint: 'Ключові показники, воронка, консультації, сповіщення.', Icon: LayoutDashboard, C: DirectorPanel, roles: R('director', 'deputy') },
  { id: 'leads', label: 'Реєстр заявок', title: 'Реєстр заявок на консультацію', hint: 'Пошук, фільтри, картка заявки, нова демо-заявка.', Icon: Inbox, C: () => <AdmissionModule fixedView="table" allowAdd />, roles: R('director', 'deputy') },
  { id: 'funnel', label: 'Воронка вступу', title: 'Воронка вступу', hint: '11 статусів: перетягніть картку або змініть статус у списку.', Icon: Filter, C: () => <AdmissionModule fixedView="kanban" />, roles: R('director', 'deputy') },
  { id: 'students', label: 'Контингент учнів', title: 'Контингент учнів', hint: 'Пошук, фільтри, картка учня.', Icon: Users, C: StudentsSection, roles: R('director', 'deputy', 'accountant', 'teacher') },
  { id: 'teachers', label: 'Викладачі', title: 'Викладачі', hint: 'Умовний перелік і навантаження.', Icon: GraduationCap, C: TeachersSection, roles: R('director', 'deputy') },
  { id: 'vacancies', label: 'Вакантні місця', title: 'Вакантні місця', hint: 'Плановий і фактичний контингент за напрямами.', Icon: DoorOpen, C: VacanciesSection, roles: R('director', 'deputy') },
  { id: 'calendar', label: 'Календар консультацій', title: 'Календар консультацій', hint: 'Місячний календар і завдання.', Icon: CalendarDays, C: () => <div className="stack"><CalendarSection /><h3>Завдання</h3><Tasks /></div>, roles: R('director', 'deputy') },
  { id: 'payment', label: 'Оплата за навчання', title: 'Оплата за навчання', hint: 'Фінансовий реєстр за місяцями (умовні суми).', Icon: Wallet, C: PaymentSection, roles: R('director', 'accountant') },
  { id: 'receipts', label: 'Реєстр квитанцій', title: 'Реєстр квитанцій', hint: 'Усі квитанції та перевірка (підтверджує бухгалтерія).', Icon: Receipt, C: ReceiptsAll, roles: R('director', 'accountant') },
  { id: 'cabinet', label: 'Кабінет батьків', title: 'Особистий кабінет батьків', hint: 'Лише власні діти; надсилання демо-квитанції.', Icon: UserRound, C: CabinetView, roles: R('parent') },
  { id: 'analytics', label: 'Аналітика та звіти', title: 'Аналітика та звітність', hint: 'Заявки за напрямами й джерелами; копіювання/CSV.', Icon: BarChart3, C: AnalyticsSection, roles: R('director', 'deputy') },
  { id: 'integration', label: 'Заявки з сайту', title: 'Як заявки надходитимуть із сайту', hint: 'Схема та жива імітація потоку «сайт → API → CRM».', Icon: Link2, C: SiteIntegration, roles: R('director', 'deputy', 'admin') },
  { id: 'status', label: 'Що працює / що ні', title: 'Що працює в демо, а що потребує сервера', hint: 'Чесний перелік можливостей і обмежень.', Icon: ListChecks, C: Security, roles: R('director', 'deputy', 'admin', 'teacher', 'accountant') },
];

export default function CrmApp() {
  const { role, setRole } = useCrm();
  const crm16 = useCrm16();
  const [sec, setSec] = useState('dashboard');
  const [bell, setBell] = useState(false);
  const cur = (role ?? 'director') as AppRole;
  useEffect(() => { setRole(cur); crm16.setRole((['director', 'deputy', 'admin', 'teacher'].includes(cur) ? cur : null) as CrmRole | null); /* eslint-disable-next-line */ }, [cur]);
  const switchTo = (r: AppRole) => { setRole(r); const first = SECTIONS.find((s) => s.roles.includes(r)); if (first && !SECTIONS.find((s) => s.id === sec)?.roles.includes(r)) setSec(first.id); setBell(false); };
  const allowed = SECTIONS.filter((s) => s.roles.includes(cur));
  const active = SECTIONS.find((s) => s.id === sec);
  const view = active && active.roles.includes(cur) ? active : allowed[0];
  const Body = view.C;
  const unread = crm16.notes.length;
  return (
    <div className="capp">
      <header className="capp__top">
        <div className="capp__brand"><img src={asset('/images/brand/logo-oshm16.jpg')} alt="" width="40" height="40" /><div><b>ART CRM 16</b><small>Одеська школа мистецтв №16 · демо</small></div></div>
        <div className="capp__tools">
          <label className="capp__role">Демо-роль<select value={cur} onChange={(e) => switchTo(e.target.value as AppRole)}>{ROLES.map(([r, l]) => <option key={r} value={r}>{l}</option>)}</select></label>
          <button className="capp__bell" onClick={() => setBell((b) => !b)} aria-expanded={bell} aria-label={`Сповіщення: ${unread}`}><Bell size={18} /><i>{unread}</i></button>
        </div>
        {bell && <div className="capp__notes" role="dialog" aria-label="Сповіщення"><b>Сповіщення (демо)</b><ul className="plain">{crm16.notes.slice(0, 8).map((n) => <li key={n.id}><small>{n.at}</small> · {n.text}</li>)}</ul><small className="muted">Email і Telegram — після підключення сервера.</small></div>}
      </header>
      <p className="capp__banner" role="note"><ShieldAlert size={16} aria-hidden="true" /> <span><b>ДЕМОНСТРАЦІЯ.</b> Усі дані умовні, зберігаються лише в пам’яті сторінки й зникають після оновлення. Сервера, БД і справжнього входу немає: вибір ролі — лише імітація.</span></p>
      <div className="capp__body">
        <nav className="capp__nav" aria-label="Розділи ART CRM 16">
          {allowed.map((s) => <button key={s.id} className={s.id === view.id ? 'is-on' : ''} aria-current={s.id === view.id ? 'page' : undefined} onClick={() => { setSec(s.id); setBell(false); }}><s.Icon size={17} aria-hidden="true" /><span>{s.label}</span></button>)}
        </nav>
        <main className="capp__main">
          <h1 className="capp__h">{view.title}</h1>
          <p className="muted">{view.hint}</p>
          {cur === 'accountant' && view.id === 'students' && <p className="notice" role="note"><span>Бухгалтерія бачить контингент для звірки оплат; заявки на вступ їй недоступні.</span></p>}
          <Body />
          {cur !== 'parent' && !SECTIONS.some((s) => s.roles.includes(cur) && s.id === 'cabinet') && <p className="muted" style={{ fontSize: '.8rem', marginTop: 24 }}>Кабінет батьків побачите, обравши роль «Батьки». Ролі без доступу до розділу його не бачать: сервер відхилить такий запит (403).</p>}
          {allowed.length === 0 && <Denied text="Для цієї ролі розділів немає." />}
        </main>
      </div>
    </div>
  );
}
