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
  /** Предмети/напрями так, як їх надала школа (без доповнень). */
  subjects?: string;
  bio?: string; // лише підтверджена інформація
  photo?: MediaRef;
  isTemplate?: boolean;
}

/** Біографії, категорії та нагороди не вигадуємо. Додавайте викладачів лише з підтверджених даних. */
export const teachers: Teacher[] = [
  // Перелік наданий школою. Біографії, категорії, фото й контакти не додаємо без підтвердження та письмової згоди викладача.
  { slug: 'anastasiia-yuriivna', name: 'Анастасія Юріївна', directionIds: ['visual'], subjects: 'Образотворче мистецтво' },
  { slug: 'alla-volodymyrivna', name: 'Алла Володимирівна', directionIds: [], subjects: 'Теоретичні дисципліни' },
  { slug: 'mariia-mykhailivna', name: 'Марія Михайлівна', directionIds: ['voice'], subjects: 'Сольний спів, вокальний ансамбль' },
  { slug: 'tetiana-stanislavivna', name: 'Тетяна Станіславівна', directionIds: ['piano'], position: 'Викладач та концертмейстер', subjects: 'Фортепіано' },
  { slug: 'svitlana-volodymyrivna', name: 'Світлана Володимирівна', directionIds: ['piano'], position: 'Викладач та концертмейстер', subjects: 'Фортепіано' },
  { slug: 'tamara-anatoliivna', name: 'Тамара Анатоліївна', directionIds: ['piano'], position: 'Викладач та концертмейстер', subjects: 'Фортепіано' },
  { slug: 'natalia-vasylivna', name: 'Наталя Василівна', directionIds: ['piano'], position: 'Концертмейстер', subjects: 'Фортепіано' },
  { slug: 'olena-vasylivna', name: 'Олена Василівна', directionIds: ['voice', 'piano'], position: 'Викладач', subjects: 'Сольний спів' },
  { slug: 'olha-vasylivna', name: 'Ольга Василівна', directionIds: [], subjects: 'Фортепіано' },
  { slug: 'oleh-mykolaiovych', name: 'Олег Миколайович', directionIds: [], subjects: 'Імпровізація' },
  { slug: 'marharyta-volodymyrivna', name: 'Маргарита Володимирівна', directionIds: ['voice'], subjects: 'Сольний спів' },
  { slug: 'mariia-vadymivna', name: 'Марія Вадимівна', directionIds: [], position: 'Завідувачка відділу вокально-теоретичних дисциплін, викладачка теоретичних дисциплін', subjects: 'Теоретичні дисципліни' },
  { slug: 'olha-serhiivna', name: 'Ольга Сергіївна', directionIds: ['voice'], subjects: 'Сольний спів' },
  { slug: 'svitlana-oleksiivna', name: 'Світлана Олексіївна', directionIds: ['guitar', 'ukulele'], subjects: 'Гітара, укулеле' },
  { slug: 'bohdan-volodymyrovych', name: 'Богдан Володимирович', directionIds: ['guitar', 'accordion'], subjects: 'Гітара, баян' },
  { slug: 'maryna-oleksandrivna', name: 'Марина Олександрівна', directionIds: ['visual'], subjects: 'Образотворче мистецтво' },
  { slug: 'natalia-viktorivna', name: 'Наталя Вікторівна', directionIds: ['visual'], subjects: 'Образотворче мистецтво' },
];

/** Порядок викладачів на сторінці напряму (slug). Якщо напряму тут немає — порядок зі списку вище. */
export const staffOrder: Partial<Record<DirectionId, string[]>> = {
  piano: ['tetiana-stanislavivna', 'svitlana-volodymyrivna', 'olena-vasylivna', 'tamara-anatoliivna', 'natalia-vasylivna'],
};
