import type { Game } from './types';
import { SANDBOX_SAMPLE } from './templates';

/** УМОВНІ демонстраційні ігри. Освітній зміст загальновідомий; не є офіційними матеріалами школи. */
const d = (o: number) => { const x = new Date(); x.setDate(x.getDate() - o); return x.toISOString().slice(0, 10) + ' 12:00'; };
const common = { author: 'Викладач (демо)', authorRole: 'teacher' as const, scoring: { perCorrect: 10, hintPenalty: 3, passPercent: 60 }, media: [] };
const o = (...t: string[]) => t.map((text) => ({ text }));

export const seedGames: Game[] = [
  { ...common, id: 'g-quiz-instruments', type: 'quiz', title: 'Музичні інструменти: хто є хто', description: 'Коротка вікторина про відомі інструменти.', grade: '1–2 клас', subject: 'Загальне', topic: 'Інструменти', difficulty: 1, status: 'published', order: 1, updatedAt: d(10),
    reward: { pearlId: 'harmony', minPercent: 80 },
    questions: [
      { q: 'Скільки струн у класичної гітари?', options: o('4', '6', '8', '12'), correct: 1, hint: 'Більше, ніж п’ять, але менше, ніж вісім.' },
      { q: 'До якої групи належить піаніно?', options: o('Духові', 'Ударні', 'Клавішні', 'Смичкові'), correct: 2, hint: 'Звук народжується від натискання клавіш.' },
      { q: 'Скільки струн зазвичай має укулеле?', options: o('4', '5', '6', '7'), correct: 0 },
      { q: 'Що означає позначка «форте»?', options: o('Тихо', 'Голосно', 'Швидко', 'Повільно'), correct: 1, hint: 'Протилежне до «піано».' },
    ] },
  { ...common, id: 'g-audio-notes', type: 'audioQuiz', title: 'Вгадай ноту', description: 'Послухайте звук і оберіть назву ноти.', grade: '1–2 клас', subject: 'Теоретичні дисципліни', topic: 'Назви нот', difficulty: 2, status: 'published', order: 2, updatedAt: d(9),
    reward: { pearlId: 'sound', minPercent: 70 },
    questions: [
      { q: 'Яку ноту ви почули?', options: o('До', 'Ре', 'Мі', 'Соль'), correct: 0, media: { kind: 'note', note: 'C4' }, hint: 'Це перша нота гами.' },
      { q: 'Яку ноту ви почули?', options: o('Фа', 'Соль', 'Ля', 'Сі'), correct: 2, media: { kind: 'note', note: 'A4' } },
      { q: 'Яку ноту ви почули?', options: o('Ре', 'Мі', 'Фа', 'Соль'), correct: 1, media: { kind: 'note', note: 'E4' } },
    ] },
  { ...common, id: 'g-match-families', type: 'matching', title: 'Інструмент і його родина', description: 'З’єднайте інструмент із групою.', grade: '1–2 клас', subject: 'Загальне', topic: 'Групи інструментів', difficulty: 1, status: 'published', order: 3, updatedAt: d(8),
    reward: { pearlId: 'rhythm', minPercent: 80 },
    pairs: [{ left: 'Гітара', right: 'Струнні' }, { left: 'Піаніно', right: 'Клавішні' }, { left: 'Труба', right: 'Духові' }, { left: 'Барабан', right: 'Ударні' }] },
  { ...common, id: 'g-memory', type: 'memory', title: 'Музична пам’ять', description: 'Знайдіть пари однакових звуків.', grade: 'Усі класи', subject: 'Теоретичні дисципліни', topic: 'Слухання', difficulty: 2, status: 'published', order: 4, updatedAt: d(7),
    reward: { pearlId: 'harmony', minPercent: 70 }, notes: ['C4', 'D4', 'E4', 'G4', 'A4', 'B4'] },
  { ...common, id: 'g-seq-scale', type: 'sequence', title: 'Гама До мажор по порядку', description: 'Розташуйте ноти від «До» до «Сі».', grade: '3–4 клас', subject: 'Теоретичні дисципліни', topic: 'Гами', difficulty: 2, status: 'published', order: 5, updatedAt: d(6),
    prompt: 'Розташуйте ноти гами До мажор від нижчої до вищої.', items: ['До', 'Ре', 'Мі', 'Фа', 'Соль', 'Ля', 'Сі'], hint: 'Починається з «До», закінчується «Сі».' },
  { ...common, id: 'g-rhythm', type: 'rhythm', title: 'Повтори ритм', description: 'Послухайте й відтворіть ритмічний малюнок.', grade: 'Усі класи', subject: 'Теоретичні дисципліни', topic: 'Ритм', difficulty: 2, status: 'review', order: 6, updatedAt: d(2),
    prompt: 'Натисніть «Слухати», потім відтворіть ритм клітинками.', bpm: 90, pattern: [true, false, true, false, true, true, false, false], reward: { pearlId: 'rhythm', minPercent: 75 } },
  { ...common, authorRole: 'editor', author: 'Редактор (демо)', id: 'g-color-mix', type: 'color', title: 'Змішуємо кольори', description: 'Який колір вийде при змішуванні фарб?', grade: '1–2 клас', subject: 'Образотворче мистецтво', topic: 'Кольори', difficulty: 1, status: 'approved', order: 7, updatedAt: d(3),
    reward: { pearlId: 'color', minPercent: 80 },
    questions: [
      { q: 'Жовтий + синій = ?', options: [{ text: 'Зелений', color: '#4CAF50' }, { text: 'Фіолетовий', color: '#7E57C2' }, { text: 'Помаранчевий', color: '#FF9800' }], correct: 0 },
      { q: 'Червоний + жовтий = ?', options: [{ text: 'Зелений', color: '#4CAF50' }, { text: 'Помаранчевий', color: '#FF9800' }, { text: 'Коричневий', color: '#795548' }], correct: 1 },
      { q: 'Червоний + синій = ?', options: [{ text: 'Фіолетовий', color: '#7E57C2' }, { text: 'Блакитний', color: '#29B6F6' }, { text: 'Рожевий', color: '#F48FB1' }], correct: 0, hint: 'Це колір фіалки.' },
    ] },
  { ...common, id: 'g-quest-draw-music', type: 'quest', title: 'Творчий квест: намалюй музику', description: 'Створіть малюнок під улюблену мелодію.', grade: 'Усі класи', subject: 'Образотворче мистецтво', topic: 'Музика в кольорі', difficulty: 1, status: 'draft', order: 8, updatedAt: d(1),
    reward: { pearlId: 'color', minPercent: 100 },
    steps: [{ title: 'Обери мелодію', text: 'Увімкни коротку мелодію, яка тобі подобається.', needAnswer: false }, { title: 'Які кольори ти почув?', text: 'Запиши 2–3 кольори, які асоціюються з музикою.', needAnswer: true }, { title: 'Намалюй', text: 'Намалюй малюнок кольорами зі свого списку.', needAnswer: false }] },
  { ...common, authorRole: 'editor', author: 'Редактор (демо)', id: 'g-module-taps', type: 'module', title: 'Лови ритм (ізольований модуль)', description: 'Приклад окремої міні-гри в sandbox.', grade: 'Усі класи', subject: 'Загальне', topic: 'Ритм', difficulty: 1, status: 'hidden', order: 9, updatedAt: d(4),
    html: SANDBOX_SAMPLE, moduleVersion: '0.1.0', reward: { pearlId: 'rhythm', minPercent: 100 } },
  { ...common, id: 'g-old-quiz', type: 'quiz', title: 'Стара вікторина (архів)', description: 'Приклад архівної гри.', grade: '3–4 клас', subject: 'Загальне', topic: 'Різне', difficulty: 1, status: 'archived', order: 10, updatedAt: d(40),
    questions: [{ q: 'Скільки нот у звукоряді?', options: o('5', '7', '9'), correct: 1 }] },
  { ...common, id: 'g-puzzle-sunflowers', type: 'puzzle', title: 'Пазл: «Соняшники»', description: 'Складіть пазл 5×5, а потім вгадайте картину й художника.', grade: 'Усі класи', subject: 'Образотворче мистецтво', topic: 'Відомі картини', difficulty: 1, status: 'published', order: 11, updatedAt: d(1),
    paintingId: 'sunflowers', grid: 5, reward: { pearlId: 'color', minPercent: 100 } },
  { ...common, id: 'g-puzzle-lilies', type: 'puzzle', title: 'Пазл: «Водяні лілії»', description: 'Пазл 5×5: імпресіонізм у деталях.', grade: 'Усі класи', subject: 'Образотворче мистецтво', topic: 'Відомі картини', difficulty: 1, status: 'published', order: 12, updatedAt: d(1),
    paintingId: 'water-lilies', grid: 5, reward: { pearlId: 'color', minPercent: 100 } },
  { ...common, id: 'g-puzzle-kandinsky', type: 'puzzle', title: 'Пазл: Кандинський', description: 'Абстракція, яку цікаво складати: 5×5.', grade: '3–4 клас', subject: 'Образотворче мистецтво', topic: 'Відомі картини', difficulty: 2, status: 'published', order: 13, updatedAt: d(1),
    paintingId: 'kandinsky', grid: 5 },
  { ...common, id: 'g-puzzle-starry', type: 'puzzle', title: 'Великий пазл: «Зоряна ніч»', description: 'Пазл 10×10 (100 деталей) — для терплячих художників.', grade: '5–7 клас', subject: 'Образотворче мистецтво', topic: 'Відомі картини', difficulty: 3, status: 'published', order: 14, updatedAt: d(1),
    paintingId: 'starry-night', grid: 10, reward: { pearlId: 'color', minPercent: 100 } },
  { ...common, id: 'g-puzzle-wave', type: 'puzzle', title: 'Великий пазл: «Велика хвиля»', description: 'Пазл 10×10: японська гравюра Хокусая.', grade: '5–7 клас', subject: 'Образотворче мистецтво', topic: 'Відомі картини', difficulty: 3, status: 'published', order: 15, updatedAt: d(1),
    paintingId: 'great-wave', grid: 10 },
];
