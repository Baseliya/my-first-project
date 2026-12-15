import type { MediaRef } from './types';

// Реєстр зображень. Щоб замінити фото — підставте інший файл з public/images або URL.
export const media = {
  corridorStand: {
    src: '/images/school/corridor-music-stand.webp',
    alt: 'Коридор школи: настінний стенд із нотним станом та світло-зелені дивани',
    consentConfirmed: true,
  } as MediaRef,
  festiveGroup: {
    src: '/images/school/festive-group.webp',
    alt: 'Групова святкова фотографія учениць і викладачки біля новорічної ялинки',
    consentConfirmed: false,
  } as MediaRef,
  byTheTree: {
    src: '/images/school/photo-by-the-tree.webp',
    alt: 'Учень і дві старші учасниці біля ялинки в залі школи',
    consentConfirmed: false,
  } as MediaRef,
  accordion: {
    src: '/images/school/accordion-student.webp',
    alt: 'Юний баяніст у новорічній шапці з баяном та його педагогиня',
    consentConfirmed: false,
  } as MediaRef,
  poster: {
    src: '/images/school/poster-vid-mykolaya-do-rizdva.webp',
    alt: 'Афіша концерту «Від Миколая до Різдва», 4 грудня 2026 року о 16:00',
    consentConfirmed: true,
  } as MediaRef,
};

/** Нейтральна графічна заглушка у фірмовому стилі (SVG у компоненті Placeholder). */
export const PLACEHOLDER = null;
