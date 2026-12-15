import type { GalleryItem } from './types';
import { media } from './media';

export const gallerySections = [
  { id: 'exhibition', title: 'ART EXHIBITION', sub: 'Художні роботи' },
  { id: 'music-stage', title: 'MUSIC STAGE', sub: 'Музичні виступи' },
  { id: 'photo-stories', title: 'PHOTO STORIES', sub: 'Фоторепортажі' },
  { id: 'personal', title: 'PERSONAL EXHIBITION', sub: 'Персональні виставки' },
  { id: 'virtual', title: 'VIRTUAL GALLERY', sub: 'Майбутня віртуальна галерея' },
] as const;

const base = { publishedAt: '2026-12-15', updatedAt: '2026-12-15', publishStatus: 'published' as const };

/** Дати знімків невідомі (eventDate: null) — їх можна уточнити без зміни коду. */
export const galleryItems: GalleryItem[] = [
  { ...base, id: 'g-festive-group', title: 'Святкова зустріч', category: 'Мистецьке життя школи', section: 'photo-stories', eventDate: null, image: media.festiveGroup, description: 'Групова святкова фотографія учениць і викладачки.' },
  { ...base, id: 'g-by-the-tree', title: 'Біля ялинки', category: 'Мистецьке життя школи', section: 'photo-stories', eventDate: null, image: media.byTheTree, description: 'Новорічна фотографія в залі школи.' },
  { ...base, id: 'g-accordion', title: 'Юний баяніст', category: 'Мистецьке життя школи', section: 'music-stage', eventDate: null, image: media.accordion, description: 'Учень класу баяна та акордеона.' },
  { ...base, id: 'g-corridor', title: 'Коридор із музичним стендом', category: 'Простір школи', section: 'photo-stories', eventDate: null, image: media.corridorStand, description: 'Освітнє середовище школи.' },
];
