// Перевірка логіки ART DISCOVERY та хронології: npm run test:logic
import assert from 'node:assert/strict';
import { questions } from '../src/data/discovery.config';
import { computeResult, scoreAnswers } from '../src/utils/discovery';
import { academicYearOf, effectiveStatus, filterChrono, sortChrono } from '../src/utils/chronology';
import type { EventItem } from '../src/data/types';

const pick = (map: Record<string, string>) => ({ age: 'a-8-9', ...map });
const allSame = (opt: string) => Object.fromEntries(questions.filter((q) => q.kind === 'interest').map((q) => [q.id, opt]));

// 8 запитань, 1 вікове
assert.equal(questions.length, 8);
assert.equal(questions.filter((q) => q.kind === 'age').length, 1);
for (const q of questions.filter((q) => q.kind === 'interest')) assert.ok(q.options.some((o) => o.neutral), `${q.id}: нема «не визначилась»`);

// Послідовний вибір гітари/піаніно/малювання → чіткий лідер
let r = computeResult(pick({ 'free-time': 'draw', attention: 'colors', gift: 'easel', way: 'mood', show: 'picture', sound: 'art', learn: 'paint' }));
assert.deepEqual(r.recommended, ['visual']); assert.equal(r.explorer, false);
r = computeResult(pick({ 'free-time': 'keys', attention: 'keys', gift: 'digital', way: 'notes', show: 'keys', sound: 'piano', learn: 'play' }));
assert.equal(r.recommended[0], 'piano');

// Усі «не визначилась» → однакові бали → Творчий дослідник
const und = computeResult(pick(allSame('undecided')));
assert.equal(und.explorer, true); assert.deepEqual(und.recommended, []);
const t = scoreAnswers(pick(allSame('undecided')));
assert.equal(new Set(Object.values(t)).size, 1);

// Вік не впливає на бали, але дає примітки (6 років: гітара 8+, укулеле 7+, баян/акордеон 8+)
const young = computeResult({ ...pick({ 'free-time': 'tap', attention: 'strings', gift: 'guitar', way: 'accomp', show: 'self-accomp', sound: 'guitar', learn: 'accomp' }), age: 'a-6' });
const older = computeResult({ ...pick({ 'free-time': 'tap', attention: 'strings', gift: 'guitar', way: 'accomp', show: 'self-accomp', sound: 'guitar', learn: 'accomp' }), age: 'a-10-12' });
assert.deepEqual(young.totals, older.totals);
assert.equal(young.ageNotes.length, 3); assert.equal(older.ageNotes.length, 0);
assert.ok(young.recommended.length >= 1 && young.recommended.length <= 3);

// Хронологія
const mk = (id: string, d: string | null): EventItem => ({ id, title: id, eventDate: d, publishedAt: '2026-12-15', updatedAt: '2026-12-15', category: 'Концерт', publishStatus: 'published', eventStatus: 'planned', summary: '' });
const list = [mk('nov', '2026-11-10'), mk('dec', '2026-12-04T16:00'), mk('old', '2024-03-01'), mk('nodate', null)];
assert.deepEqual(sortChrono(list).map((e) => e.id), ['dec', 'nov', 'old', 'nodate']);
assert.equal(academicYearOf('2026-12-04'), '2026–2027'); assert.equal(academicYearOf('2027-05-29'), '2026–2027'); assert.equal(academicYearOf('2024-08-31'), '2023–2024');
assert.equal(effectiveStatus(list[1], '2026-12-15'), 'held'); assert.equal(effectiveStatus(list[1], '2026-12-04'), 'planned');
assert.deepEqual(filterChrono(list, { year: 2026, month: 11 }).map((e) => e.id), ['nov']);

// ART PAYMENT
import { students, initialPayments } from '../src/data/crm/demo';
import { monthStatus, findDuplicates, validateReceipt } from '../src/utils/payments';
import { can } from '../src/data/crm/roles';
const NOW = '2026-12';
const st = (n: number) => students[n - 1];
assert.equal(monthStatus(st(1), '2026-09', initialPayments, NOW), 'confirmed');
assert.equal(monthStatus(st(1), '2026-11', initialPayments, NOW), 'confirmed');   // оплата за кілька місяців
assert.equal(monthStatus(st(1), '2026-12', initialPayments, NOW), 'received');    // квитанція ≠ підтвердження
assert.equal(monthStatus(st(2), '2026-10', initialPayments, NOW), 'partial');
assert.equal(monthStatus(st(2), '2026-11', initialPayments, NOW), 'needs_clarification');
assert.equal(monthStatus(st(3), '2026-09', initialPayments, NOW), 'overpaid');
assert.equal(monthStatus(st(3), '2026-10', initialPayments, NOW), 'pending');
assert.equal(monthStatus(st(4), '2026-09', initialPayments, NOW), 'not_confirmed');
assert.equal(monthStatus(st(4), '2026-10', initialPayments, NOW), 'no_receipt');
assert.equal(monthStatus(st(5), '2026-09', initialPayments, NOW), 'benefit');
assert.equal(monthStatus(st(6), '2026-09', initialPayments, NOW), 'exempt');
assert.equal(monthStatus(st(7), '2026-11', initialPayments, NOW), 'confirmed');   // перерахунок −100
assert.equal(monthStatus(st(1), '2027-01', initialPayments, NOW), null);          // ще не нараховано
assert.ok(findDuplicates(initialPayments).has('pay-8') && findDuplicates(initialPayments).has('pay-9'));
assert.ok(validateReceipt({ name: 'a.exe', type: 'application/x-msdownload', size: 10 }));
assert.ok(validateReceipt({ name: 'a.pdf', type: 'application/pdf', size: 20_000_000 }));
assert.equal(validateReceipt({ name: 'a.JPG', type: 'image/jpeg', size: 1000 }), null);
assert.ok(can('accountant', 'confirm') && !can('director', 'confirm') && !can('teacher', 'receipts') && !can('admin', 'receipts') && !can('deputy', 'receipts'));

import { buildLeadPayload, funnel, isOverdueContact, isOverdueTask, conversion } from '../src/utils/leads';
import { initialLeads as demoLeads, initialTasks as demoTasks } from '../src/data/crm16/demo';
import { STATUSES } from '../src/data/crm16/types';
const lf = { parent: 'Демо', phone: '+380000000000', age: '9', direction: 'piano', message: '', consent: true, shareDiscovery: false, recommended: 'violin' };
assert.equal(buildLeadPayload({ ...lf, consent: false }), null);                       // без згоди нічого не формується
assert.equal(buildLeadPayload(lf)!.recommendedDirection, undefined);                    // рекомендація — лише зі згодою
assert.equal(buildLeadPayload({ ...lf, shareDiscovery: true })!.recommendedDirection, 'violin');
assert.equal(buildLeadPayload({ ...lf, shareDiscovery: true, recommended: '' })!.consentShareDiscovery, false);
assert.equal(STATUSES.length, 11);
assert.equal(funnel(demoLeads).reduce((s, x) => s + x.count, 0), demoLeads.length);
assert.ok(demoTasks.some((t) => isOverdueTask(t)));
assert.ok(conversion(demoLeads) >= 0 && typeof isOverdueContact === 'function');

import { computeScore, can as canLab, validateGame, validateMedia, visibleToStudents } from '../src/data/games/logic';
import { seedGames } from '../src/data/games/seed';
import { TEMPLATES, createGame } from '../src/data/games/templates';
const sc = { perCorrect: 10, hintPenalty: 3, passPercent: 60 };
assert.deepEqual(computeScore(sc, { correct: 4, total: 4, hints: 0 }), { points: 40, max: 40, percent: 100, passed: true });
assert.equal(computeScore(sc, { correct: 2, total: 4, hints: 1 }).points, 17);
assert.equal(computeScore(sc, { correct: 0, total: 4, hints: 5 }).points, 0);            // не йде в мінус
assert.equal(computeScore(sc, { correct: 2, total: 4, hints: 0 }).passed, false);
assert.ok(seedGames.filter((g) => g.status !== 'archived').every((g) => validateGame(g).length === 0), 'демо-ігри мають бути валідні');
for (const t of TEMPLATES) assert.deepEqual(validateGame({ ...createGame(t.type, 'x', 'teacher', 1), topic: 'Тема' } as never), [], `шаблон ${t.type}`);
const g = seedGames.find((x) => x.status === 'review')!; const gp = seedGames.find((x) => x.status === 'published')!; const ga = seedGames.find((x) => x.status === 'approved')!;
assert.ok(!canLab('student', 'edit', g) && !canLab('student', 'publish', ga));
assert.ok(!canLab('teacher', 'publish', ga) && !canLab('teacher', 'delete', g) && !canLab('teacher', 'edit', gp));
assert.ok(canLab('teacher', 'create') && canLab('teacher', 'submit', seedGames.find((x) => x.status === 'draft')!));
assert.ok(canLab('editor', 'publish', ga) && !canLab('editor', 'publish', g) && !canLab('editor', 'approve', g) && !canLab('editor', 'delete', gp));
assert.ok(canLab('director', 'approve', g) && canLab('director', 'delete', gp) && !canLab('director', 'approve', gp));
assert.ok(visibleToStudents(seedGames).every((x) => x.status === 'published'));
assert.ok(validateGame({ ...createGame('module', 'x', 'teacher', 1), html: '<script>fetch("https://evil.example.com")</script>' } as never).length > 0);
assert.ok(validateGame({ ...createGame('module', 'x', 'teacher', 1), html: '<iframe src=a></iframe>' + ' '.repeat(30) } as never).length > 0);
assert.ok(validateMedia('image', { name: 'a.svg', type: 'image/svg+xml', size: 10 }));
assert.ok(validateMedia('audio', { name: 'a.mp3', type: 'audio/mpeg', size: 20_000_000 }));
assert.equal(validateMedia('video', { name: 'a.mp4', type: 'video/mp4', size: 1000 }), null);
console.log('Усі перевірки логіки пройдено ✓');

// Пазл-картина
import { paintings, getPainting } from '../src/data/games/paintings';
const pz = seedGames.filter((x) => x.type === 'puzzle');
assert.ok(pz.length >= 4 && pz.some((x) => x.type === 'puzzle' && x.grid === 5) && pz.some((x) => x.type === 'puzzle' && x.grid === 10));
assert.ok(pz.every((x) => x.type === 'puzzle' && !!getPainting(x.paintingId)));
assert.ok(validateGame({ ...createGame('puzzle', 'x', 'teacher', 1), topic: 'Тема', paintingId: 'nope' } as never).length > 0);
assert.ok(validateGame({ ...createGame('puzzle', 'x', 'teacher', 1), topic: 'Тема', grid: 7 } as never).length > 0);
assert.ok(paintings.every((p) => p.title && p.artist && p.src));

// Безпека: експорт без формульної ін'єкції, безпечні посилання
import { toCsv, toTsv } from '../src/utils/payments';
import { safeUrl } from '../src/utils/safeUrl';
assert.ok(toCsv([['=HYPERLINK("x")', '+1', '-2', '@a', 'Звичайний', 5, -3]]).includes(`"'=HYPERLINK(""x"")";"'+1";"'-2";"'@a";"Звичайний";"5";"-3"`));
assert.equal(toTsv([['=1+1', 'ok', -4]]), "'=1+1\tok\t-4");
assert.equal(safeUrl('javascript:alert(1)'), null); assert.equal(safeUrl('data:text/html,x'), null); assert.equal(safeUrl(''), null);
assert.equal(safeUrl('https://example.com/a'), 'https://example.com/a');
