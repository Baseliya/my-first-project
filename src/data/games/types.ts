// ART LAB — декларативна модель гри. Гра = JSON-опис (без коду) + універсальний програвач за полем `type`.
// У продакшні ці записи живуть у БД; тут — демо у пам'яті сторінки.

export type GameType = 'quiz' | 'audioQuiz' | 'matching' | 'memory' | 'sequence' | 'rhythm' | 'color' | 'quest' | 'module' | 'puzzle';
export type GameStatus = 'draft' | 'review' | 'approved' | 'published' | 'hidden' | 'archived';
export type LabRole = 'director' | 'editor' | 'teacher' | 'student';

/** Джерело звуку: синтезована нота (без файлів) або завантажений файл. */
export type MediaRef =
  | { kind: 'image' | 'audio' | 'video'; mediaId: string }
  | { kind: 'note'; note: string };

export interface MediaItem { id: string; kind: 'image' | 'audio' | 'video'; name: string; url: string; size: number }

export interface Option { text: string; color?: string }
export interface Question { q: string; options: Option[]; correct: number; hint?: string; media?: MediaRef }
export interface Pair { left: string; right: string }
export interface QuestStep { title: string; text: string; needAnswer?: boolean }

export interface Scoring { perCorrect: number; hintPenalty: number; passPercent: number }
export interface Reward { pearlId: string; minPercent: number }

interface Base {
  id: string; title: string; description: string;
  grade: string; subject: string; topic: string; difficulty: 1 | 2 | 3;
  status: GameStatus; order: number;
  author: string; authorRole: LabRole; updatedAt: string;
  scoring: Scoring; reward?: Reward;
  media: MediaItem[];
  reviewNote?: string;     // коментар адміністрації при поверненні на доопрацювання
}
export interface QuizGame extends Base { type: 'quiz' | 'audioQuiz' | 'color'; questions: Question[] }
export interface MatchingGame extends Base { type: 'matching'; pairs: Pair[] }
export interface MemoryGame extends Base { type: 'memory'; notes: string[] }
export interface SequenceGame extends Base { type: 'sequence'; prompt: string; items: string[]; hint?: string }
export interface RhythmGame extends Base { type: 'rhythm'; prompt: string; bpm: number; pattern: boolean[] }
export interface QuestGame extends Base { type: 'quest'; steps: QuestStep[] }
/** Ізольований модуль: власний HTML у sandbox-iframe без доступу до сайту. */
export interface ModuleGame extends Base { type: 'module'; html: string; moduleVersion: string }
/** Пазл-картина: скласти пазл (5×5 або 10×10), потім вгадати картину й автора. */
export interface PuzzleGame extends Base { type: 'puzzle'; paintingId: string; grid: 5 | 10 }
export type Game = QuizGame | MatchingGame | MemoryGame | SequenceGame | RhythmGame | QuestGame | ModuleGame | PuzzleGame;

/** Підсумок проходження, який повертає будь-який програвач. */
export interface PlayResult { correct: number; total: number; hints: number }
export interface ScoreOut { points: number; max: number; percent: number; passed: boolean }

export const STATUS_LABEL: Record<GameStatus, string> = {
  draft: 'Чернетка', review: 'На погодженні', approved: 'Погоджено', published: 'Опубліковано', hidden: 'Приховано', archived: 'В архіві',
};
export const TYPE_LABEL: Record<GameType, string> = {
  quiz: 'Вікторина', audioQuiz: 'Аудіовікторина', matching: 'Відповідності', memory: 'Музична пам’ять', sequence: 'Послідовність', rhythm: 'Ритмічний тренажер', color: 'Кольорове завдання', quest: 'Творчий квест', module: 'Ізольований модуль', puzzle: 'Пазл-картина',
};
export const GRADES = ['Усі класи', '1–2 клас', '3–4 клас', '5–7 клас'];
export const SUBJECTS = ['Загальне', 'Теоретичні дисципліни', 'Фортепіано', 'Сольний спів', 'Гітара', 'Укулеле', 'Баян та акордеон', 'Образотворче мистецтво'];
export const DIFFICULTY_LABEL = { 1: 'Легко', 2: 'Середньо', 3: 'Складно' } as const;

/** Синтезовані ноти (Гц) — звук без аудіофайлів. */
export const NOTES: Record<string, { name: string; hz: number }> = {
  C4: { name: 'До', hz: 261.63 }, D4: { name: 'Ре', hz: 293.66 }, E4: { name: 'Мі', hz: 329.63 }, F4: { name: 'Фа', hz: 349.23 },
  G4: { name: 'Соль', hz: 392.0 }, A4: { name: 'Ля', hz: 440.0 }, B4: { name: 'Сі', hz: 493.88 }, C5: { name: 'До (вища)', hz: 523.25 },
};
