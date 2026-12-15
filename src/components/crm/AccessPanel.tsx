import { Check, Minus } from 'lucide-react';
import { PERMS, PERM_LABEL, ROLE_LABEL } from '../../data/crm/roles';
import type { Role } from '../../data/crm/types';
import { can } from '../../data/crm/roles';
import { useCrm } from '../../crm/CrmContext';

const ROLES = Object.keys(ROLE_LABEL) as Role[];
const security = [
  'Серверна автентифікація (2FA для фінансових ролей), сесії з обмеженим строком',
  'Перевірка прав доступу до КОЖНОГО запису на сервері (а не лише в інтерфейсі)',
  'Квитанції — в закритому сховищі (не в публічних папках сайту), доступ за короткочасними підписаними посиланнями',
  'Шифрування під час передачі (HTTPS) та зберігання (диск/БД/файли)',
  'Перевірка завантажень: формат за вмістом, розмір ≤ 10 МБ, антивірусне сканування, перейменування файлів',
  'Резервне копіювання за розкладом та перевірка відновлення',
  'Журнал дій користувачів (хто, коли, що переглянув/змінив) — незмінний',
  'Відкликання доступу, блокування та відновлення облікових записів',
  'Мінімізація персональних даних; згода на обробку; терміни зберігання',
];

export function AccessPanel() {
  const { audit, role } = useCrm();
  return (
    <div className="stack">
      <div className="tablewrap"><table className="tbl"><thead><tr><th>Можливість</th>{ROLES.map((r) => <th key={r}>{ROLE_LABEL[r]}</th>)}</tr></thead><tbody>
        {PERM_LABEL.map(([p, l]) => <tr key={p}><th scope="row">{l}</th>{ROLES.map((r) => <td key={r} className="ctr">{PERMS[r].includes(p) ? <Check size={16} aria-label="так" /> : <Minus size={16} aria-label="ні" className="muted" />}</td>)}</tr>)}
      </tbody></table></div>
      <p className="muted">Викладачі за замовчуванням не мають доступу до квитанцій і фінансових відомостей. Адміністратор системи керує обліковими записами, але не бачить фінансових документів. Для заступника директора обсяг доступу налаштовується.</p>
      <div className="cols cols--2">
        <div className="tile tile--plum"><span className="eyebrow">Вимоги безпеки (до активації)</span><ul>{security.map((s) => <li key={s}>{s}</li>)}</ul></div>
        <div className="tile tile--lavender"><span className="eyebrow">Журнал дій (демо)</span>
          {can(role, 'audit') ? <ul className="plain audit">{audit.slice(0, 12).map((a, i) => <li key={i}><small>{a.at}</small> · {a.role} · {a.action} · {a.target}</li>)}</ul> : <p>Журнал доступний директору, головному бухгалтеру та адміністратору системи.</p>}</div>
      </div>
      <p className="notice" role="note"><span>ART PAYMENT — допоміжна система внутрішнього контролю та комунікації з батьками. Вона <b>не замінює офіційний бухгалтерський облік</b>. Платіжні реквізити змінюються лише після підтвердження. Імпорт і звірка з дозволеними бухгалтерськими джерелами — наступний етап.</span></p>
    </div>
  );
}
