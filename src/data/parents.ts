// Структура навчального року. Для нового року додайте об’єкт і змініть currentYear.
export interface Period { label: string; from: string; to: string }
export interface AcademicYear {
  id: string;
  semesters: Period[];
  breaks: Period[];
}

export const academicYears: AcademicYear[] = [
  {
    id: '2026–2027',
    semesters: [
      { label: 'І семестр', from: '2026-09-01', to: '2026-12-26' },
      { label: 'ІІ семестр', from: '2027-01-11', to: '2027-05-29' },
    ],
    breaks: [
      { label: 'Осінні канікули', from: '2026-10-26', to: '2026-11-01' },
      { label: 'Зимові канікули', from: '2026-12-28', to: '2027-01-10' },
      { label: 'Весняні канікули', from: '2027-03-29', to: '2027-04-04' },
    ],
  },
];
export const currentYear = '2026–2027';

export const parentSections = [
  { id: 'year', title: 'Структура навчального року', status: 'ready' },
  { id: 'schedule', title: 'Розклад занять', status: 'soon' },
  { id: 'programs', title: 'Освітні програми', status: 'soon' },
  { id: 'payment', title: 'Оплата навчання', status: 'future', note: 'Онлайн-оплату буде підключено окремим модулем після погодження з бухгалтерією. Розмір оплати та реквізити не вигадуємо.' },
  { id: 'benefits', title: 'Пільги', status: 'soon' },
  { id: 'rules', title: 'Правила школи', status: 'soon' },
  { id: 'safety', title: 'Безпека', status: 'soon' },
  { id: 'docs', title: 'Документи', status: 'soon' },
  { id: 'faq', title: 'Часті запитання', status: 'ready' },
  { id: 'feedback', title: 'Зворотний зв’язок', status: 'ready' },
] as const;

export const parentFaq = [
  { q: 'З чого почати знайомство зі школою?', a: 'Пройдіть тест ART DISCOVERY, а потім запишіться на консультацію — педагоги допоможуть обрати напрям і розкажуть про вступ.' },
  { q: 'Чи можна спочатку спробувати?', a: 'Найкращий спосіб обрати — спробувати. Деталі пробного знайомства уточнюйте на консультації.' },
  { q: 'З якого віку можна вступити?', a: 'Підтверджена умова: на гітару — з повних 7 років. Для інших напрямів вікові умови уточнюються.' },
  { q: 'Де знайти офіційні документи?', a: 'У розділі «Прозорість та інформаційна відкритість» у нижньому меню. Перелік документів додається після перевірки.' },
];
