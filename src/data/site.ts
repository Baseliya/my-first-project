import { asset } from '../utils/asset';
// Загальні налаштування, контакти, навігація. Єдине місце для зміни контактів.
export const site = {
  brand: 'ART SPACE 16',
  officialName: 'Одеська школа мистецтв №16',
  slogan: 'Мистецтво формує майбутнє',
  sloganEn: 'Art Shapes the Future',
  address: 'Україна, м. Одеса, площа Молоді, 17',
  /** Дата початку навчального року (місяць 1–12, день) — для обчислення навчального року. */
  academicYearStart: { month: 9, day: 1 },
  /** Поки false — форма консультації працює лише в демонстраційному режимі. */
  consultationBackendEnabled: false,
  /** Демонстраційні ігри ART LAB. На робочому сайті вимкнено: ігри з’являться лише після наповнення справжнім змістом. */
  demoGamesEnabled: false,
  logo: { src: asset('/images/brand/logo-oshm16.jpg'), alt: 'Логотип Одеської школи мистецтв №16' },
};

// Підтверджені дані — лише ті, що надані в ТЗ. null = ще не підтверджено.
export const contacts = {
  phone: '(048) 720-23-52' as string | null,
  email: null as string | null,
  workHours: null as string | null,
  receptionHours: null as string | null,
  mapEmbedUrl: null as string | null,
  social: {
    facebook: 'https://www.facebook.com/share/g/153Cc7KsBnb/' as string | null,
    instagram: null as string | null,
    telegram: null as string | null,
    youtube: null as string | null,
  },
};

export const navItems = [
  { to: '/', label: 'Головна' },
  { to: '/about', label: 'Про школу' },
  { to: '/directions', label: 'Напрями навчання' },
  { to: '/admission', label: 'Вступ до школи', cta: true },
  { to: '/discovery', label: 'ART DISCOVERY' },
  { to: '/gallery', label: 'ART GALLERY' },
  { to: '/lab', label: 'ART LAB' },
  { to: '/events', label: 'Новини та події' },
  { to: '/parents', label: 'Батькам' },
  { to: '/contacts', label: 'Контакти' },
];

export const footerExtra = [
  { to: '/success', label: 'ART SUCCESS' },
  { to: '/tour', label: 'ART TOUR' },
  { to: '/arty', label: 'ARTY WORLD' },
  { to: '/transparency', label: 'Прозорість та інформаційна відкритість' },
];
