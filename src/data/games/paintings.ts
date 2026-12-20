import { asset } from '../../utils/asset';

/**
 * Каталог картин для гри «Пазл-картина».
 * ВАЖЛИВО: файли в public/images/paintings/ — спрощені векторні ілюстрації «за мотивами» відомих творів
 * (намальовані для сайту), а не репродукції оригіналів. Для репродукцій додайте файл і запис сюди
 * після перевірки авторських прав та джерела зображення.
 */
export interface Painting { id: string; title: string; artist: string; year: string; src: string; alt: string }

export const paintings: Painting[] = [
  { id: 'starry-night', title: 'Зоряна ніч', artist: 'Вінсент ван Гог', year: '1889', src: asset('/images/paintings/starry-night.svg'), alt: 'Нічне небо з вихорами, зорями й місяцем над селом та темним кипарисом' },
  { id: 'sunflowers', title: 'Соняшники', artist: 'Вінсент ван Гог', year: '1888', src: asset('/images/paintings/sunflowers.svg'), alt: 'Букет соняшників у вазі на жовтому тлі' },
  { id: 'great-wave', title: 'Велика хвиля в Канагаві', artist: 'Кацусіка Хокусай', year: 'бл. 1831', src: asset('/images/paintings/great-wave.svg'), alt: 'Величезна синя хвиля з білою піною, вдалині гора Фудзі' },
  { id: 'water-lilies', title: 'Водяні лілії', artist: 'Клод Моне', year: '1906', src: asset('/images/paintings/water-lilies.svg'), alt: 'Ставок із листям та рожевими квітами водяних лілій' },
  { id: 'kandinsky', title: 'Жовте — червоне — синє', artist: 'Василь Кандинський', year: '1925', src: asset('/images/paintings/kandinsky.svg'), alt: 'Абстрактна композиція з кругами, трикутником, лініями на жовтому, червоному й синьому тлі' },
];

/** Додаткові «відволікальні» варіанти відповіді (лише назви та імена). */
export const decoyTitles = ['Мона Ліза', 'Крик', 'Поцілунок', 'Дівчина з перлиною', 'Вечеря в Емаусі', 'Народження Венери'];
export const decoyArtists = ['Леонардо да Вінчі', 'Едвард Мунк', 'Густав Клімт', 'Ян Вермеер', 'Пабло Пікассо', 'Сальвадор Далі'];

export const getPainting = (id: string) => paintings.find((p) => p.id === id);
