export interface LabModule {
  id: string;
  title: string;
  desc: string;
  topics: string[];
  status: 'live' | 'soon';
}
export const labModules: LabModule[] = [
  { id: 'harmony', title: 'HARMONY LAB', desc: 'Геометрія музики: гармонограф, фігури Ліссажу, взаємодія звуку й форми.', topics: ['Гармонограф', 'Фігури Ліссажу', 'Звук і форма'], status: 'live' },
  { id: 'music', title: 'MUSIC LAB', desc: 'Музичні інтервали, ритми, акорди, нотна грамота, музична пам’ять, композитори.', topics: ['Інтервали', 'Ритми', 'Акорди', 'Нотна грамота', 'Музична пам’ять', 'Композитори'], status: 'soon' },
  { id: 'visual', title: 'VISUAL LAB', desc: 'Теорія кольору, композиція, художники, живопис, графіка.', topics: ['Теорія кольору', 'Композиція', 'Художники', 'Живопис', 'Графіка'], status: 'soon' },
  { id: 'quest', title: 'ARTY QUEST', desc: 'Творчі квести, загадки та колекціонування перлин мистецтва.', topics: ['Квести', 'Загадки', 'Колекція перлин'], status: 'soon' },
];
/** Майбутня фільтрація завдань: клас, предмет, тема, складність. */
export const labFilterPlan = ['клас', 'предмет', 'тема', 'рівень складності'];
