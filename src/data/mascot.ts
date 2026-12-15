import { asset } from '../utils/asset';
import type { ArtyStory } from './types';

/**
 * Маскот ARTY — Арті. Підключайте нові матеріали тут (PNG, WebP, SVG, MP4, WebM, MP3),
 * компонент <Mascot /> підхопить їх без змін у коді сайту.
 */
export type MascotAsset =
  | { kind: 'image'; src: string; alt: string; blend?: 'screen' }
  | { kind: 'video'; src: string; poster?: string; title: string }
  | { kind: 'audio'; src: string; title: string };

export const mascotQuote = 'Вітаю у світі мистецтва! Я — Арті, твій провідник у світ творчості. Вмикай уяву! Полетіли!';

export const mascotAssets = {
  // Затверджене зображення з прозорим тлом (WebP з альфа-каналом).
  main: { kind: 'image', src: asset('/images/mascot/arty-main.webp'), alt: 'Арті — одеська чайка у фіолетовому береті ART SPACE 16 вітає крилом'} as MascotAsset,
  posesSheet: { kind: 'image', src: asset('/images/mascot/arty-poses-sheet.webp'), alt: 'Бібліотека поз Арті: вітає крилом, тримає перлину, показує напрямок, слухає музику, малює, замислюється, радіє успіху, підбадьорює, летить, тримає диплом' } as MascotAsset,
  emotionsSheet: { kind: 'image', src: asset('/images/mascot/arty-emotions-sheet.webp'), alt: 'Емоції Арті: радість, здивування, допитливість, роздуми, захоплення, підбадьорення' } as MascotAsset,
  // Приклади майбутніх підключень (залиште null, поки файлів немає):
  voiceGreeting: null as MascotAsset | null, // { kind: 'audio', src: '/audio/arty-greeting.mp3', title: 'Привітання Арті' }
  introVideo: null as MascotAsset | null,    // { kind: 'video', src: '/video/arty-intro.mp4', title: 'Знайомство з Арті' }
};

export const artySections = [
  { id: 'meet', title: 'Познайомся з Арті', text: 'Знайомство з одеською чайкою — провідником у світ творчості.', ready: true },
  { id: 'adventures', title: 'Пригоди Арті', text: 'Історії та анімаційні ролики.', ready: false },
  { id: 'tasks', title: 'Завдання від Арті', text: 'Творчі завдання для дітей.', ready: false },
  { id: 'pearls', title: 'Перлини мистецтва', text: 'Колекція символічних нагород.', ready: true },
  { id: 'coloring', title: 'Розмальовки', text: 'Завантажувані розмальовки.', ready: false },
  { id: 'facts', title: 'Цікаві факти про мистецтво', text: 'Короткі факти від Арті.', ready: false },
];

/** Пригоди Арті — ретроспективне наповнення за тим самим принципом. */
export const artyStories: ArtyStory[] = [];
