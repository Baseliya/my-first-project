import { asset } from '../utils/asset';
import type { MediaRef } from './types';

// Реєстр зображень. Щоб замінити фото — підставте інший файл з public/images або URL.
export const media = {
  /** Оригінальне фото коридору (без обробки ШІ) для головного екрана. */
  corridorHero: {
    src: asset('/images/school/corridor-hero.webp'),
    alt: 'Коридор Одеської школи мистецтв №16: настінний стенд із нотним станом і салатові дивани',
    consentConfirmed: true,
  } as MediaRef,
  heroReference: {
    src: asset('/images/school/hero-reference.webp'),
    alt: 'Ілюстрація: дівчинка в легкій сукні грає на піаніно, поруч сидить кошеня, навколо квіти',
    consentConfirmed: true,
  } as MediaRef,
  corridorStand: {
    src: asset('/images/school/corridor-music-stand.webp'),
    alt: 'Коридор школи: настінний стенд із нотним станом та світло-зелені дивани',
    consentConfirmed: true,
  } as MediaRef,
  festiveGroup: {
    src: asset('/images/school/festive-group.webp'),
    alt: 'Групова святкова фотографія учениць і викладачки біля новорічної ялинки',
    consentConfirmed: false,
  } as MediaRef,
  byTheTree: {
    src: asset('/images/school/photo-by-the-tree.webp'),
    alt: 'Учень і дві старші учасниці біля ялинки в залі школи',
    consentConfirmed: false,
  } as MediaRef,
  accordion: {
    src: asset('/images/school/accordion-student.webp'),
    alt: 'Юний баяніст у новорічній шапці з баяном та його педагогиня',
    consentConfirmed: false,
  } as MediaRef,
  poster: {
    src: asset('/images/school/poster-vid-mykolaya-do-rizdva.webp'),
    alt: 'Афіша концерту «Від Миколая до Різдва», 4 грудня 2026 року о 16:00',
    consentConfirmed: true,
  } as MediaRef,
};

/** Нейтральна графічна заглушка у фірмовому стилі (SVG у компоненті Placeholder). */
export const PLACEHOLDER = null;
