import { useEffect, useRef, useState, type FormEvent } from 'react';
import { directions } from '../data/directions';
import { site, contacts } from '../data/site';
import { DemoNotice } from './DemoNotice';
import { telHref } from '../utils/safeUrl';
import { buildLeadPayload } from '../utils/leads';

interface Values { parent: string; age: string; direction: string; phone: string; message: string; consent: boolean }
type Errors = Partial<Record<keyof Values, string>>;

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.parent.trim().length < 2) e.parent = 'Вкажіть ім’я одного з батьків.';
  const age = Number(v.age);
  if (!v.age || Number.isNaN(age) || age < 3 || age > 18) e.age = 'Вкажіть вік дитини (від 3 до 18 років).';
  if (!v.direction) e.direction = 'Оберіть напрям або «Ще не визначилися».';
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Вкажіть телефон щонайменше з 10 цифр.';
  if (!v.consent) e.consent = 'Потрібна згода на обробку персональних даних.';
  return e;
}

/**
 * Форма консультації. Поки site.consultationBackendEnabled = false — лише ДЕМО:
 * дані нікуди не надсилаються і не зберігаються. Підключення сервера — див. README.
 */
export function ConsultationForm({ initialDirection = '', recommended = '' }: { initialDirection?: string; recommended?: string }) {
  const [share, setShare] = useState(false);
  const [v, setV] = useState<Values>({ parent: '', age: '', direction: initialDirection, phone: '', message: '', consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const noteRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (done) noteRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, [done]);
  const set = <K extends keyof Values>(k: K, val: Values[K]) => setV((p) => ({ ...p, [k]: val }));

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(v);
    setErrors(e);
    if (Object.keys(e).length) { document.getElementById(`f-${Object.keys(e)[0]}`)?.focus(); return; }
    // Контракт майбутнього API (POST /api/v1/leads). Рекомендація ART DISCOVERY додається ЛИШЕ зі згодою.
    // TODO(backend): надіслати payload на сервер; успіх показувати тільки після підтвердження збереження (HTTP 201 + id).
    const payload = buildLeadPayload({ parent: v.parent, phone: v.phone, age: v.age, direction: v.direction, message: v.message, consent: v.consent, shareDiscovery: share, recommended });
    void payload; // у демо-режимі відкидається, нікуди не передається
    setDone(true); // лише демонстраційна перевірка: нічого не збережено і не надіслано
    setV({ parent: '', age: '', direction: '', phone: '', message: '', consent: false });
  };

  const err = (k: keyof Values) => errors[k] ? <span className="field__err" id={`e-${k}`} role="alert">{errors[k]}</span> : null;
  const aria = (k: keyof Values) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined });

  return (
    <form className="form" onSubmit={submit} noValidate>
      {!site.consultationBackendEnabled && <DemoNotice><b>Демонстраційний режим.</b> Форму перевіряємо, але заявка нікуди не надсилається, а введені дані не зберігаються.</DemoNotice>}
      <div className="field"><label htmlFor="f-parent">Ім’я одного з батьків *</label>
        <input id="f-parent" autoComplete="name" value={v.parent} onChange={(e) => set('parent', e.target.value)} {...aria('parent')} />{err('parent')}</div>
      <div className="field"><label htmlFor="f-age">Вік дитини (років) *</label>
        <input id="f-age" inputMode="numeric" value={v.age} onChange={(e) => set('age', e.target.value.replace(/\D/g, '').slice(0, 2))} {...aria('age')} />{err('age')}</div>
      <div className="field"><label htmlFor="f-direction">Обраний напрям *</label>
        <select id="f-direction" value={v.direction} onChange={(e) => set('direction', e.target.value)} {...aria('direction')}>
          <option value="">— оберіть —</option>
          {directions.map((d) => <option key={d.id} value={d.id}>{d.title}</option>)}
          <option value="undecided">Ще не визначилися</option>
        </select>{err('direction')}</div>
      <div className="field"><label htmlFor="f-phone">Контактний телефон *</label>
        <input id="f-phone" type="tel" autoComplete="tel" placeholder="+380…" value={v.phone} onChange={(e) => set('phone', e.target.value)} {...aria('phone')} />{err('phone')}</div>
      <div className="field"><label htmlFor="f-message">Додаткове повідомлення</label>
        <textarea id="f-message" rows={3} value={v.message} onChange={(e) => set('message', e.target.value)} /></div>
      <div className="field field--check">
        <label><input id="f-consent" type="checkbox" checked={v.consent} onChange={(e) => set('consent', e.target.checked)} {...aria('consent')} /> <span>Даю згоду на обробку персональних даних *</span></label>{err('consent')}</div>
      {recommended && (
        <div className="field field--check"><label><input id="f-share" type="checkbox" checked={share} onChange={(e) => setShare(e.target.checked)} /> <span>Додатково передати школі рекомендований напрям за підсумками ART DISCOVERY (необов’язково)</span></label>
          <small className="muted">Без цієї згоди результат тесту не передається: тест працює лише у вашому браузері.</small></div>
      )}
      <button className="btn btn--lime" type="submit">Записатися на консультацію</button>
      {done && (
        <p className="notice notice--ok" role="status" ref={noteRef} tabIndex={-1}>
          <span><b>Дані заповнено правильно, але заявку ще не надіслано.</b> Серверну частину поки не підключено, тому форма працює в демонстраційному режимі. Щоб записатися зараз, зателефонуйте: <a href={telHref(contacts.phone) ?? '#'}>{contacts.phone}</a>.</span>
        </p>
      )}
    </form>
  );
}
