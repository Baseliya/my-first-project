import type { DirectionId, MediaRef } from './types';

export const administration = [
  { role: 'Директор школи', name: 'Євсєєва Тетяна Станіславівна' },
  { role: 'Заступник директора з навчально-виховної роботи', name: 'Перчеклій Микола Васильович' },
];

export interface Teacher {
  slug: string;
  name: string;
  directionIds: DirectionId[];
  position?: string;
  bio?: string; // лише підтверджена інформація
  photo?: MediaRef;
  isTemplate?: boolean;
}

/** Біографії, категорії та нагороди не вигадуємо. Додавайте викладачів лише з підтверджених даних. */
export const teachers: Teacher[] = [
  { slug: 'shablon', name: 'Прізвище Ім’я По батькові', directionIds: [], position: 'Посада', bio: 'Тут буде підтверджена біографічна довідка викладача, затверджена ним та адміністрацією.', isTemplate: true },
];
