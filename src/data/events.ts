import type { EventItem } from './types';
import { media } from './media';

/**
 * ART EVENTS — структурований файл даних.
 * Додавайте події за БУДЬ-ЯКИЙ період: порядок рядків у масиві неважливий —
 * сайт сам розсортує за eventDate. Поки немає ART ADMIN, це і є «адмінка».
 */
export const eventCategories = ['Концерт', 'Виставка', 'Майстер-клас', 'Конкурс', 'Новини школи'];

export const events: EventItem[] = [
  {
    id: 'vid-mykolaya-do-rizdva-2026',
    title: 'Від Миколая до Різдва',
    summary: 'Концерт учнів та викладачів Одеської школи мистецтв №16.',
    description:
      'Святковий концерт учнів та викладачів школи. Організатор: Департамент культури, туризму та охорони культурної спадщини Одеської міської ради. Вхід вільний.',
    eventDate: '2026-12-04T16:00',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    category: 'Концерт',
    eventStatus: 'planned', // фактичний статус обчислюється за датою
    publishStatus: 'published',
    pinned: true,
    place: 'Бордова зала, площа Молоді, 17',
    organizer: 'Департамент культури, туризму та охорони культурної спадщини Одеської міської ради',
    poster: media.poster,
    photos: [],
    videos: [],
    // report: 'Підсумки заходу додайте сюди після проведення; photos / videos — також.',
  },
];
