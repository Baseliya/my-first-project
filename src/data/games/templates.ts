import type { Game, GameType, LabRole } from './types';
import { TYPE_LABEL } from './types';

export const SANDBOX_SAMPLE = `<!doctype html><html lang="uk"><body style="font-family:sans-serif;text-align:center;padding:16px;background:#F6F1EA;color:#281D35">
<h3>Лови ритм: 8 дотиків</h3><p id="s">Натискай кнопку 8 разів у своєму темпі.</p>
<button id="b" style="font-size:1.2rem;padding:14px 28px;border-radius:14px;border:0;background:#C5DB74;color:#281D35;cursor:pointer">Тук!</button>
<script>var n=0,b=document.getElementById('b'),s=document.getElementById('s');
b.onclick=function(){n++;s.textContent='Дотиків: '+n+' з 8';if(n===8){b.disabled=true;
parent.postMessage({type:'art-lab:result',correct:8,total:8},'*');}};</script></body></html>`;

export interface TemplateMeta { type: GameType; title: string; desc: string }
export const TEMPLATES: TemplateMeta[] = [
  { type: 'quiz', title: TYPE_LABEL.quiz, desc: 'Запитання з варіантами відповідей, підказками й картинкою чи відео.' },
  { type: 'audioQuiz', title: TYPE_LABEL.audioQuiz, desc: 'Спершу звучить нота чи ваш аудіофайл — потім учень обирає відповідь.' },
  { type: 'matching', title: TYPE_LABEL.matching, desc: 'З’єднати пари: інструмент — родина, термін — значення.' },
  { type: 'memory', title: TYPE_LABEL.memory, desc: 'Картки з нотами: знайти пари однакових звуків.' },
  { type: 'sequence', title: TYPE_LABEL.sequence, desc: 'Розташувати елементи в правильному порядку.' },
  { type: 'rhythm', title: TYPE_LABEL.rhythm, desc: 'Послухати ритм і повторити його на сітці.' },
  { type: 'color', title: TYPE_LABEL.color, desc: 'Запитання з кольоровими варіантами: змішування, тони, палітра.' },
  { type: 'quest', title: TYPE_LABEL.quest, desc: 'Покрокове творче завдання з відмітками виконання.' },
  { type: 'puzzle', title: TYPE_LABEL.puzzle, desc: 'Скласти пазл відомої картини (5×5 або 10×10), потім вгадати її назву й автора.' },
  { type: 'module', title: TYPE_LABEL.module, desc: 'Окрема гра (від Claude чи іншого інструмента) в ізольованому sandbox-вікні.' },
];

const now = () => new Date().toISOString().slice(0, 16).replace('T', ' ');
const base = (id: string, type: GameType, author: string, authorRole: LabRole, order: number) => ({
  id, title: 'Нова гра', description: '', grade: '1–2 клас', subject: 'Загальне', topic: '', difficulty: 1 as const, status: 'draft' as const, order,
  author, authorRole, updatedAt: now(), scoring: { perCorrect: 10, hintPenalty: 3, passPercent: 60 }, media: [] as Game['media'], type,
});
let seq = 100;
export const newId = () => `g-${Date.now().toString(36)}-${seq++}`;

/** Стартовий вміст шаблону: учитель бачить приклад і замінює його своїм. */
export function createGame(type: GameType, author: string, authorRole: LabRole, order: number): Game {
  const b = base(newId(), type, author, authorRole, order);
  const q = (qq: string): { q: string; options: { text: string }[]; correct: number } => ({ q: qq, options: [{ text: 'Варіант 1' }, { text: 'Варіант 2' }], correct: 0 });
  switch (type) {
    case 'quiz': return { ...b, type, title: 'Нова вікторина', questions: [q('Текст запитання')] };
    case 'audioQuiz': return { ...b, type, title: 'Нова аудіовікторина', questions: [{ ...q('Яку ноту ви почули?'), media: { kind: 'note', note: 'C4' } }] };
    case 'color': return { ...b, type, title: 'Кольорове завдання', subject: 'Образотворче мистецтво', questions: [{ q: 'Який колір вийде?', options: [{ text: 'Зелений', color: '#4CAF50' }, { text: 'Оранжевий', color: '#FF9800' }], correct: 0 }] };
    case 'matching': return { ...b, type, title: 'Нові відповідності', pairs: [{ left: 'Лівий елемент 1', right: 'Правий елемент 1' }, { left: 'Лівий елемент 2', right: 'Правий елемент 2' }] };
    case 'memory': return { ...b, type, title: 'Музична пам’ять', subject: 'Теоретичні дисципліни', notes: ['C4', 'E4', 'G4'] };
    case 'sequence': return { ...b, type, title: 'Нова послідовність', prompt: 'Розташуйте елементи у правильному порядку.', items: ['Перший', 'Другий', 'Третій'] };
    case 'rhythm': return { ...b, type, title: 'Ритмічний тренажер', subject: 'Теоретичні дисципліни', prompt: 'Послухайте ритм і повторіть його.', bpm: 90, pattern: [true, false, true, false, true, true, false, false] };
    case 'quest': return { ...b, type, title: 'Творчий квест', subject: 'Образотворче мистецтво', steps: [{ title: 'Крок 1', text: 'Опишіть завдання для учня.', needAnswer: false }] };
    case 'puzzle': return { ...b, type, title: 'Пазл-картина', subject: 'Образотворче мистецтво', paintingId: 'sunflowers', grid: 5 as const };
    case 'module': return { ...b, type, title: 'Ізольований модуль', html: SANDBOX_SAMPLE, moduleVersion: '0.1.0' };
  }
}
