import { useState } from 'react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { directions } from '../data/directions';
import { useCrm16 } from '../crm16/Crm16Context';
import { buildLeadPayload } from '../utils/leads';
import { SOURCE_LABEL } from '../data/crm16/types';

const STEPS = [
  ['Публічний сайт', 'Форма консультації (HTTPS). ART DISCOVERY працює лише в браузері.'],
  ['API школи', 'POST /api/v1/leads: серверна валідація, honeypot, ліміт запитів, CAPTCHA.'],
  ['База даних CRM', 'Запис заявки + журнал згоди. Основне сховище персональних даних.'],
  ['ART CRM 16', 'Заявка з’являється в реєстрі зі статусом «Нова заявка».'],
  ['Сповіщення', 'Email / Telegram відповідальному (черга, наступний етап).'],
] as const;

export function SiteIntegration() {
  const { addLead, leads } = useCrm16();
  const [f, setF] = useState({ parent: 'Демо-батьки 77', phone: '+380 00 000 00 77', age: '9', direction: 'undecided', consent: true, share: false, rec: '' });
  const [log, setLog] = useState<string[]>([]);
  const [payload, setPayload] = useState<string>('');
  const [err, setErr] = useState('');
  const last = leads.find((l) => l.source === 'website_form' && l.parentName === f.parent);

  const send = () => {
    setErr('');
    const age = Number(f.age);
    if (f.parent.trim().length < 2 || f.phone.replace(/\D/g, '').length < 10 || !(age >= 3 && age <= 18)) { setErr('Серверна валідація: перевірте ім’я, телефон (≥10 цифр) і вік (3–18). Заявку НЕ збережено.'); setLog([]); setPayload(''); return; }
    const p = buildLeadPayload({ parent: f.parent, phone: f.phone, age: f.age, direction: f.direction, message: '', consent: f.consent, shareDiscovery: f.share, recommended: f.rec });
    if (!p) { setErr('Немає згоди на обробку персональних даних — запит не формується. Заявку НЕ збережено.'); setLog([]); setPayload(''); return; }
    setPayload(JSON.stringify(p, null, 2));
    const id = addLead({ parentName: p.parentName, phone: p.phone, childAge: p.childAge, chosenDirection: p.chosenDirection, recommendedDirection: p.recommendedDirection, source: 'website_form', owner: 'Працівник-1' }, 'імітація запиту з форми сайту');
    const t = () => new Date().toLocaleTimeString('uk-UA');
    setLog([`${t()} · Сайт → API: POST /api/v1/leads (ІМІТАЦІЯ)`, `${t()} · Валідація пройдена, антиспам-перевірки пройдено (ІМІТАЦІЯ)`, `${t()} · Запис у БД (ІМІТАЦІЯ: демо-реєстр у пам’яті сторінки) → відповідь 201, id ${id}`, `${t()} · Сповіщення відповідальному (ІМІТАЦІЯ)`]);
  };
  const upd = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));

  return (
    <div className="stack">
      <ol className="flow" aria-label="Шлях заявки з сайту до CRM">
        {STEPS.map(([t, d], i) => <li key={t} className="flow__s"><b>{i + 1}. {t}</b><span>{d}</span>{i < STEPS.length - 1 && <ArrowRight className="flow__a" size={18} aria-hidden="true" />}</li>)}
      </ol>
      <div className="cols cols--2">
        <article className="tile tile--lavender"><span className="eyebrow">Імітація форми публічного сайту</span>
          <div className="grid2">
            <label className="field"><span>Ім’я батьків</span><input value={f.parent} onChange={(e) => upd('parent', e.target.value)} /></label>
            <label className="field"><span>Телефон</span><input value={f.phone} onChange={(e) => upd('phone', e.target.value)} /></label>
            <label className="field"><span>Вік дитини</span><input type="number" value={f.age} onChange={(e) => upd('age', e.target.value)} /></label>
            <label className="field"><span>Обраний напрям</span><select value={f.direction} onChange={(e) => upd('direction', e.target.value)}><option value="undecided">Ще не визначилися</option>{directions.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}</select></label>
            <label className="field"><span>Результат ART DISCOVERY (у браузері відвідувача)</span><select value={f.rec} onChange={(e) => upd('rec', e.target.value)}><option value="">Тест не проходив</option>{directions.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}</select></label>
          </div>
          <label className="check"><input type="checkbox" checked={f.consent} onChange={(e) => upd('consent', e.target.checked)} /> <span>Згода на обробку персональних даних</span></label>
          <label className="check"><input type="checkbox" checked={f.share} disabled={!f.rec} onChange={(e) => upd('share', e.target.checked)} /> <span>Окрема згода передати рекомендований напрям школі</span></label>
          {err && <p className="field__err" role="alert">{err}</p>}
          <button className="btn btn--lime" onClick={send}>Імітувати надсилання заявки з сайту</button>
          <p className="muted" style={{ fontSize: '.8rem' }}>Це лише імітація всередині демо: мережевих запитів немає. На реальному сайті повідомлення про успіх з’явиться тільки після відповіді сервера 201.</p>
        </article>
        <article className="tile tile--pearl"><span className="eyebrow">Що «летить» до сервера</span>
          {payload ? <pre className="code">{payload}</pre> : <p>Натисніть «Імітувати надсилання», щоб побачити тіло запиту.</p>}
          {log.length > 0 && <ul className="plain audit">{log.map((l) => <li key={l}>{l}</li>)}</ul>}
          {last && <p className="notice notice--ok" role="status"><span>Заявка <b>{last.id}</b> додана до реєстру заявок зі джерелом «{SOURCE_LABEL.website_form}» (демо).</span></p>}
          <ul className="plain">
            <li><Check size={14} aria-hidden="true" /> Лише тест, без заявки → <b>нічого не передається</b>.</li>
            <li><Check size={14} aria-hidden="true" /> Рекомендація ART DISCOVERY → тільки з окремою згодою{f.share && f.rec ? ' (зараз передається)' : ' (зараз не передається)'}.</li>
            <li><Check size={14} aria-hidden="true" /> Немає згоди на обробку ПД → запит не формується.</li>
          </ul></article>
      </div>
    </div>
  );
}

type Row = [string, 'ok' | 'srv', string];
const ROWS: Row[] = [
  ['Панель директора, KPI, воронка, сповіщення (в застосунку)', 'ok', 'Показники рахуються з демо-даних у браузері.'],
  ['Реєстр заявок: додавання, пошук, фільтри, картка, коментарі, історія', 'ok', 'Зміни живуть у пам’яті сторінки й зникають після оновлення.'],
  ['Воронка вступу: 11 статусів, Kanban, зміна статусу', 'ok', 'Збереження статусів у БД — після підключення сервера.'],
  ['Контингент, викладачі, вакантні місця (перегляд, пошук, фільтри, картка учня)', 'ok', 'Імпорт реальних списків — із серверу після погодження доступу.'],
  ['Календар консультацій', 'ok', 'Синхронізація з Google Calendar, нагадування — потребує сервера.'],
  ['Оплата: реєстр, статуси, перевірка квитанцій, підтвердження (демо-логіка)', 'ok', 'Реальні платежі, звірка з банком і бухоблік — окремо; демо не замінює офіційний облік.'],
  ['Кабінет батьків: перегляд, додавання демо-квитанції', 'ok', 'Файли не завантажуються на сервер.'],
  ['Аналітика, копіювання звіту, CSV', 'ok', 'Автоматичні звіти за періодами — з БД.'],
  ['Імітація приходу заявки з сайту', 'ok', 'Реальний канал не підключено.'],
  ['Реальний прийом заявок із публічного сайту (API)', 'srv', 'Потрібні: серверний API, БД, валідація, антиспам, політика конфіденційності.'],
  ['Вхід, паролі, 2FA, ролі й права на рівні рядків', 'srv', 'У демо роль обирається вручну — це НЕ захист.'],
  ['Постійне зберігання даних, резервні копії', 'srv', 'Потрібні БД, шифрування, резервування.'],
  ['Журнал аудиту (незмінний)', 'srv', 'У демо — лише перелік у пам’яті.'],
  ['Закрите сховище квитанцій, перевірка файлів', 'srv', 'Потрібні приватне файлове сховище й антивірус-перевірка.'],
  ['Сповіщення Email / Telegram', 'srv', 'Потрібні поштовий сервіс, бот, черга, секрети в середовищі.'],
  ['Експорт у Google Sheets', 'srv', 'Лише необов’язковий експорт знеособлених звітів.'],
  ['Модулі SUCCESS і DOCUMENTS', 'srv', 'Заплановано на наступні етапи.'],
];
export function StatusSection() {
  return (
    <div className="stack">
      <div className="kpis"><div className="kpi"><span>Працює в демо</span><b>{ROWS.filter((r) => r[1] === 'ok').length}</b></div><div className="kpi"><span>Потребує сервера / БД / авторизації</span><b>{ROWS.filter((r) => r[1] === 'srv').length}</b></div></div>
      <div className="tablewrap"><table className="tbl"><thead><tr><th>Функція</th><th>Стан</th><th>Примітка</th></tr></thead><tbody>
        {ROWS.map(([t, s, n]) => <tr key={t}><td>{t}</td><td>{s === 'ok' ? <span className="chip chip--ok"><Check size={12} aria-hidden="true" /> Працює в демо</span> : <span className="chip chip--warn"><Minus size={12} aria-hidden="true" /> Потребує сервера</span>}</td><td>{n}</td></tr>)}
      </tbody></table></div>
      <p className="notice" role="note"><span>Усі дані тут умовні. Реальні персональні дані, квитанції й паролі не вводьте — вони нікуди не зберігаються й не захищені. Реальна система вводиться в дію лише після підключення захищеного сервера, БД і авторизації.</span></p>
      <p className="muted" style={{ fontSize: '.8rem' }}>Усього заявок у демо: <b>{useCrm16().leads.length}</b>. Адреси API й схема — у docs/ART-CRM-16-integration.md.</p>
    </div>
  );
}
