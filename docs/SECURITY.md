# Безпека ART SPACE 16 — що зроблено і що лишається

Станом на 2026-12-20. Сайт — статичний (frontend), сервера й бази немає; персональні дані не збираються.

## Зроблено
| Що | Де |
|---|---|
| Демо-розділи (`/crm`, `/admin`, `/payment`, `/cabinet`, `/lab/games`) **не входять у робочу збірку**: маршрутів немає, їхній код у `dist/` відсутній (перевірено). Показ: `npm run build:demo` | `vite.config.ts`, `src/data/demoFlag.ts`, `src/App.tsx` |
| Заголовки безпеки: CSP (без inline-скриптів, `object-src 'none'`, `frame-ancestors 'none'`), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP | `public/.htaccess` (Apache), `public/_headers` (Netlify/Cloudflare), приклад nginx — нижче |
| SPA-перенаправлення на `index.html` | `.htaccess`, `_redirects` |
| Експорт CSV/TSV захищений від формульної ін'єкції (`= + - @`) | `src/utils/payments.ts` (+ тести) |
| Посилання на соцмережі приймаються лише `http(s)` | `src/utils/safeUrl.ts` (+ тести) |
| Форма консультації нічого не надсилає й не показує «успіх» | `ConsultationForm.tsx` |
| Результати тесту ART DISCOVERY не передаються нікуди | `utils/discovery.ts` |
| Секретів у коді немає; `.env` відсутній; `npm audit --omit=dev` — 0 вразливостей | перевірено |
| Ізольований HTML-модуль ігор: `sandbox="allow-scripts"` без `allow-same-origin`, CSP усередині, перевірка `event.source` | `src/lab/players/Module.tsx` |
| Прибрано службовий мета-тег із `index.html` | `index.html` |

## Зробіть на хостингу (чекліст)
1. Збирайте **`npm run build`** (не `build:demo`) і завантажуйте вміст `dist/`.
2. Увімкніть HTTPS (сертифікат), потім розкоментуйте перенаправлення на HTTPS і `Strict-Transport-Security` у `.htaccess`/`_headers`.
3. Перевірте заголовки: https://securityheaders.com (лише для вашого домену).
4. Якщо додасте карту (iframe) — додайте її домен у `frame-src` CSP. Якщо підключите аналітику чи шрифти з іншого домену — у відповідні директиви.
5. Закрийте доступ до панелі хостингу двофакторним входом, не використовуйте один пароль на пошту й хостинг.
6. Увімкніть автоматичні резервні копії хостингу.

Приклад nginx:
```
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob:; connect-src 'self'; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'" always;
add_header X-Content-Type-Options nosniff always;
add_header X-Frame-Options DENY always;
add_header Referrer-Policy strict-origin-when-cross-origin always;
location / { try_files $uri /index.html; }
```

## Лишається (потребує сервера — окремий етап)
- Справжні вхід, ролі, 2FA, сесії; перевірка прав на сервері на кожен запит.
- Приймання заявок: серверна валідація, ліміти запитів, CAPTCHA без трекерів, запис у БД, журнал, політика конфіденційності й згода.
- Квитанції: закрите сховище, перевірка MIME за вмістом, антивірус.
- CRM — лише на окремому піддомені за входом, коли з'явиться бекенд.
- Політика конфіденційності та згоди (юридичний текст — разом із юристом школи).

## Обмеження CSP, про які варто знати
- `style-src 'unsafe-inline'` потрібен, бо React ставить inline-стилі (атрибути `style`). Скрипти inline заборонені.
- Ізольовані HTML-модулі ігор (iframe srcdoc) успадковують CSP сайту; їх потрібно буде винести на окремий піддомен із власним CSP, коли ігри повернуться.
