import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { Denied, DemoBar } from '../components/crm/Bits';
import { Registry } from '../components/crm/Registry';
import { Queue } from '../components/crm/Queue';
import { StudentCard } from '../components/crm/StudentCard';
import { AccessPanel } from '../components/crm/AccessPanel';
import { useCrm } from '../crm/CrmContext';
import { can } from '../data/crm/roles';
import type { Student } from '../data/crm/types';
import { useSeo } from '../hooks/useSeo';

type Tab = 'registry' | 'queue' | 'access';
export default function Payment() {
  useSeo('ART PAYMENT — закритий фінансовий модуль (демо)', 'Демонстраційний прототип закритого модуля обліку оплати ART CRM 16.');
  const { role, payments } = useCrm();
  const [tab, setTab] = useState<Tab>('registry');
  const [open, setOpen] = useState<Student | null>(null);
  const fin = can(role, 'registry');
  const staff = role && role !== 'parent' && role !== 'teacher';
  return (
    <>
      <PageHero eyebrow="ART CRM 16 · ART PAYMENT · ДЕМО" title="Облік оплати (закритий модуль)" lead="Прототип для уповноважених працівників: фінансовий реєстр, перевірка квитанцій, права доступу. Умовні дані." />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <DemoBar />
          {!role && <Denied text="Увійдіть у демо-роль (вище). Без автентифікації модуль недоступний." />}
          {(role === 'parent' || role === 'teacher') && <Denied text={role === 'teacher' ? 'Викладачі не мають доступу до квитанцій і фінансових відомостей за замовчуванням.' : 'Батьки бачать лише власних дітей у кабінеті ART PARENTS і не мають доступу до фінансового реєстру.'} />}
          {staff && (<>
            <div className="tabs" role="tablist" aria-label="Розділи ART PAYMENT">
              {fin && <button role="tab" aria-selected={tab === 'registry'} onClick={() => setTab('registry')}>Фінансовий реєстр</button>}
              {fin && <button role="tab" aria-selected={tab === 'queue'} onClick={() => setTab('queue')}>Потребують перевірки ({payments.filter((p) => ['received', 'pending', 'needs_clarification'].includes(p.status)).length})</button>}
              <button role="tab" aria-selected={tab === 'access' || !fin} onClick={() => setTab('access')}>Права та безпека</button>
            </div>
            {!fin && <Denied text="Ваша роль не має доступу до фінансових даних. Доступна лише інформація про права та безпеку." />}
            {fin && tab === 'registry' && (<>{open && <StudentCard student={open} onClose={() => setOpen(null)} />}<Registry payments={payments} onOpen={setOpen} /></>)}
            {fin && tab === 'queue' && <Queue />}
            {(tab === 'access' || !fin) && <AccessPanel />}
          </>)}
        </div>
      </section>
    </>
  );
}
