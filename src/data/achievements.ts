import type { AchievementItem } from './types';

/**
 * ART SUCCESS. Досягнень поки не додано — нічого не вигадуємо.
 * Додавайте картки за будь-який рік (порядок неважливий).
 */
export const achievementCategories = ['Міжнародний', 'Всеукраїнський', 'Обласний', 'Міський', 'Шкільний'];

export const achievements: AchievementItem[] = [
  // {
  //   id: 'konkurs-2025-1', title: 'Назва конкурсу', contestName: 'Назва конкурсу',
  //   eventDate: '2025-03-15', publishedAt: '2025-03-20', updatedAt: '2025-03-20',
  //   category: 'Всеукраїнський', level: 'Всеукраїнський', nomination: '…', result: '…',
  //   directionId: 'piano', teacher: '…', participant: 'лише дозволені до публікації відомості',
  //   publishStatus: 'published', image: { src: '/images/…', alt: '…' },
  // },
];

/** Шаблон картки — лише для демонстрації структури, не є реальним досягненням. */
export const achievementTemplate = {
  contestName: 'Назва конкурсу',
  date: 'Дата',
  level: 'Рівень конкурсу',
  nomination: 'Номінація',
  result: 'Результат',
  direction: 'Напрям навчання',
  teacher: 'Викладач',
  participant: 'Дозволені до публікації відомості про учасника',
};
