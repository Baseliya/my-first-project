import type { DirectionId } from './types';

/**
 * ART DISCOVERY 16 — конфігурація мінісервісу «Відкрий свою перлину мистецтва».
 * Тут можна змінювати запитання, варіанти відповідей, бали та вікові обмеження.
 *
 * Система балів (прозора):
 *  - прямий вибір спеціальності  — 4–5 балів;
 *  - споріднений інтерес          — 1–3 бали;
 *  - нейтральна відповідь («ще не визначилась») — NEUTRAL_POINTS кожному з 6 напрямів;
 *  - вік НЕ впливає на бали, лише на інформаційні примітки.
 */
export type Scores = Partial<Record<DirectionId, number>>;

export interface AnswerOption {
  id: string;
  label: string;
  scores?: Scores;
  /** Нейтральна відповідь — однакові бали всім напрямам. */
  neutral?: boolean;
  /** Лише для запитання про вік: нижня межа віку в роках. */
  ageYears?: number;
}
export interface Question {
  id: string;
  text: string;
  hint?: string;
  kind: 'age' | 'interest';
  options: AnswerOption[];
}

export const NEUTRAL_POINTS = 1;

export const discoverySettings = {
  /** Якщо частка найвищого результату у сумі менша за це значення — результати «плоскі». */
  explorerTopShare: 0.26,
  /** У рекомендації потрапляють напрями з балом ≥ top × це значення. */
  closeRatio: 0.8,
  maxRecommendations: 3,
  /** Якщо «близьких до лідера» напрямів більше за maxRecommendations — це «Творчий дослідник». */
  disclaimer: 'Це рекомендація за вашими інтересами, а не оцінка здібностей. Найкращий спосіб обрати — спробувати.',
  /** Підтверджені вікові умови вступу (напрям → мінімальний вік). Інші не вигадуємо. */
  confirmedMinAge: { piano: 6, guitar: 8, ukulele: 7, accordion: 8, voice: 6, visual: 6 } as Partial<Record<DirectionId, number>>,
};

const neutral: AnswerOption = { id: 'undecided', label: 'Ще не визначилась / не знаю', neutral: true };

export const questions: Question[] = [
  {
    id: 'age', kind: 'age', text: 'Скільки років дитині?',
    hint: 'Вік потрібен лише для інформації про умови вступу. Він не впливає на результат.',
    options: [
      { id: 'a-u6', label: 'Менше 6 років', ageYears: 5 },
      { id: 'a-6', label: '6 років', ageYears: 6 },
      { id: 'a-7', label: '7 років', ageYears: 7 },
      { id: 'a-8-9', label: '8–9 років', ageYears: 8 },
      { id: 'a-10-12', label: '10–12 років', ageYears: 10 },
      { id: 'a-13', label: 'Старше 12 років', ageYears: 13 },
    ],
  },
  {
    id: 'free-time', kind: 'interest', text: 'Що дитина найчастіше робить у вільний час?',
    options: [
      { id: 'draw', label: 'Малює, ліпить, майструє', scores: { visual: 5 } },
      { id: 'sing', label: 'Наспівує мелодії та співає улюблені пісні', scores: { voice: 5, ukulele: 2, guitar: 1 } },
      { id: 'tap', label: 'Вистукує ритми, слухає музику в навушниках', scores: { guitar: 3, accordion: 2, ukulele: 2, piano: 2, voice: 1 } },
      { id: 'keys', label: 'Підбирає мелодії на клавішах чи іграшковому піаніно', scores: { piano: 5, accordion: 2 } },
      { id: 'stories', label: 'Вигадує історії, ролі та міні-вистави', scores: { voice: 3, visual: 3, piano: 1 } },
      neutral,
    ],
  },
  {
    id: 'attention', kind: 'interest', text: 'Що найбільше привертає увагу дитини?',
    options: [
      { id: 'keys', label: 'Клавіші піаніно чи рояля', scores: { piano: 5, accordion: 2 } },
      { id: 'strings', label: 'Гітара та її струни', scores: { guitar: 5, ukulele: 3 } },
      { id: 'uke', label: 'Маленька яскрава укулеле', scores: { ukulele: 5, guitar: 2 } },
      { id: 'bellows', label: 'Баян чи акордеон із міхом', scores: { accordion: 5, piano: 1 } },
      { id: 'mic', label: 'Мікрофон і сцена', scores: { voice: 5 } },
      { id: 'colors', label: 'Фарби, олівці та кольори', scores: { visual: 5 } },
      neutral,
    ],
  },
  {
    id: 'gift', kind: 'interest', text: 'Який творчий подарунок дитина обрала б?',
    options: [
      { id: 'easel', label: 'Набір фарб і мольберт', scores: { visual: 5 } },
      { id: 'karaoke', label: 'Мікрофон для співу', scores: { voice: 5, ukulele: 1 } },
      { id: 'guitar', label: 'Невелику гітару', scores: { guitar: 5, ukulele: 3 } },
      { id: 'uke', label: 'Укулеле в яскравому чохлі', scores: { ukulele: 5, guitar: 2 } },
      { id: 'digital', label: 'Піаніно чи синтезатор', scores: { piano: 5, accordion: 1 } },
      { id: 'accordion', label: 'Дитячий акордеон', scores: { accordion: 5, piano: 1 } },
      neutral,
    ],
  },
  {
    id: 'way', kind: 'interest', text: 'Який спосіб творчості найбільше подобається дитині?',
    options: [
      { id: 'notes', label: 'Розучувати мелодії за нотами', scores: { piano: 3, accordion: 3, guitar: 1 } },
      { id: 'sing', label: 'Виразно співати й розповідати', scores: { voice: 4, ukulele: 1 } },
      { id: 'accomp', label: 'Створювати акомпанемент до пісень', scores: { guitar: 3, ukulele: 3, piano: 2, voice: 1 } },
      { id: 'mood', label: 'Передавати настрій кольором і формою', scores: { visual: 5 } },
      { id: 'two-hands', label: 'Грати багатоголосно двома руками', scores: { piano: 4, accordion: 4 } },
      neutral,
    ],
  },
  {
    id: 'show', kind: 'interest', text: 'Що дитина хотіла б показати друзям?',
    options: [
      { id: 'picture', label: 'Власний малюнок або картину', scores: { visual: 5 } },
      { id: 'song', label: 'Пісню, яку виконує сама', scores: { voice: 5, ukulele: 2 } },
      { id: 'keys', label: 'Мелодію на інструменті з клавішами', scores: { piano: 4, accordion: 3 } },
      { id: 'self-accomp', label: 'Пісню під власний акомпанемент', scores: { guitar: 4, ukulele: 4, voice: 2 } },
      { id: 'dance', label: 'Яскравий виступ на баяні чи акордеоні', scores: { accordion: 5, piano: 1 } },
      neutral,
    ],
  },
  {
    id: 'sound', kind: 'interest', text: 'Яке звучання або мистецькі враження подобаються найбільше?',
    options: [
      { id: 'piano', label: 'М’яке виразне звучання рояля', scores: { piano: 5, voice: 1 } },
      { id: 'guitar', label: 'Теплий гітарний ритм і перебір', scores: { guitar: 5, ukulele: 2 } },
      { id: 'uke', label: 'Легке, сонячне звучання укулеле', scores: { ukulele: 5, guitar: 1 } },
      { id: 'accordion', label: 'Об’ємне багатоголосся баяна та акордеона', scores: { accordion: 5, piano: 1 } },
      { id: 'voice', label: 'Живий голос — від ніжного до потужного', scores: { voice: 5 } },
      { id: 'art', label: 'Виставки, картини й кольорові враження', scores: { visual: 5 } },
      neutral,
    ],
  },
  {
    id: 'learn', kind: 'interest', text: 'Чого дитина найбільше хоче навчитися?',
    options: [
      { id: 'play', label: 'Грати улюблені твори з нот і вигадувати власні мелодії', scores: { piano: 5, accordion: 2 } },
      { id: 'accomp', label: 'Акомпанувати собі та друзям у піснях', scores: { guitar: 4, ukulele: 4, voice: 2 } },
      { id: 'sing', label: 'Співати вільно й упевнено виступати', scores: { voice: 5 } },
      { id: 'bright', label: 'Грати яскраву народну й сучасну музику', scores: { accordion: 5, piano: 1 } },
      { id: 'paint', label: 'Малювати й створювати власні картини', scores: { visual: 5 } },
      { id: 'quick', label: 'Швидко зіграти перші акорди', scores: { ukulele: 4, guitar: 3 } },
      neutral,
    ],
  },
];
