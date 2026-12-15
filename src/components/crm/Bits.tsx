import { ShieldAlert } from 'lucide-react';
import type { PayStatus, ReceiptState, Role } from '../../data/crm/types';
import { ROLE_LABEL } from '../../data/crm/roles';
import { RECEIPT_LABEL, STATUS_META } from '../../utils/payments';
import { useCrm } from '../../crm/CrmContext';
import { guardians } from '../../data/crm/demo';

export function StatusChip({ status, short }: { status: PayStatus; short?: boolean }) {
  const m = STATUS_META[status];
  return <span className={`chip chip--${m.tone}`} title={m.label}>{short ? m.short : m.label}</span>;
}
export function ReceiptChip({ state }: { state: ReceiptState }) {
  const tone = state === 'confirmed' ? 'ok' : state === 'rejected' ? 'bad' : state === 'needs_clarification' ? 'warn' : 'info';
  return <span className={`chip chip--${tone}`}>{RECEIPT_LABEL[state]}</span>;
}

const ROLES: Role[] = ['parent', 'accountant', 'chief', 'director', 'deputy', 'admin', 'teacher'];

/** Демо-вхід: імітує авторизацію. У продакшні — серверна автентифікація (2FA для фінансових ролей). */
export function DemoBar() {
  const { role, setRole, accountId, setAccountId } = useCrm();
  return (
    <div className="demobar" role="region" aria-label="Демонстраційний вхід">
      <p className="demobar__t"><ShieldAlert size={18} aria-hidden="true" /> <b>ДЕМО.</b> Умовні дані, сервера немає: нічого не зберігається й не надсилається. Оберіть роль, щоб побачити різні права доступу.</p>
      <div className="demobar__row">
        <label>Роль
          <select value={role ?? ''} onChange={(e) => setRole((e.target.value || null) as Role | null)}>
            <option value="">— не увійшли —</option>
            {ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
          </select></label>
        {role === 'parent' && (
          <label>Обліковий запис
            <select value={accountId} onChange={(e) => setAccountId(e.target.value)}>
              {guardians.map((g) => <option key={g.accountId} value={g.accountId}>{g.displayName}</option>)}
            </select></label>)}
      </div>
    </div>
  );
}

export function Denied({ text }: { text: string }) {
  return <div className="tile tile--rose denied" role="alert"><h3>Доступ обмежено</h3><p>{text}</p><p style={{ fontSize: '.85rem' }}>У продакшні сервер відхилить такий запит (HTTP 403) і запише спробу в журнал дій.</p></div>;
}
