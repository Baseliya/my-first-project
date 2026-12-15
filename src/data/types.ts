// Спільні типи даних сайту ART SPACE 16.
export type DirectionId = 'piano' | 'guitar' | 'ukulele' | 'accordion' | 'voice' | 'visual';

export type PublishStatus = 'draft' | 'published' | 'hidden';
export type EventStatus = 'planned' | 'held' | 'cancelled';

/** Фото/відео, що можна замінити, не чіпаючи код: достатньо змінити src у файлі даних. */
export interface MediaRef {
  src: string;
  alt: string;
  /** Перед публікацією фото дітей потрібно підтвердити дозволи (див. README). */
  consentConfirmed?: boolean;
  caption?: string;
}
export interface VideoRef {
  src: string;
  title: string;
  poster?: string;
}

/**
 * Базова модель ретроспективного наповнення (розділ 37 ТЗ).
 * Використовується для ART EVENTS, ART SUCCESS, ART GALLERY, ARTY WORLD.
 * Сортування завжди за eventDate, а не за publishedAt.
 */
export interface ChronoEntry {
  id: string;
  title: string;
  /** Фактична дата проведення, ISO: YYYY-MM-DD або YYYY-MM-DDTHH:mm. null — дата уточнюється. */
  eventDate: string | null;
  publishedAt: string;
  updatedAt: string;
  category: string;
  publishStatus: PublishStatus;
  /** Закріпити на головній незалежно від дати. */
  pinned?: boolean;
}

export interface EventItem extends ChronoEntry {
  eventStatus: EventStatus;
  summary: string;
  description?: string;
  place?: string;
  organizer?: string;
  poster?: MediaRef;
  photos?: MediaRef[];
  videos?: VideoRef[];
  /** Підсумки заходу — додаються після проведення. */
  report?: string;
}

export interface AchievementItem extends ChronoEntry {
  contestName: string;
  level: string;
  nomination: string;
  result: string;
  directionId?: DirectionId;
  teacher?: string;
  /** Лише відомості, дозволені до публікації. */
  participant?: string;
  image?: MediaRef;
}

export interface GalleryItem extends ChronoEntry {
  section: 'exhibition' | 'music-stage' | 'photo-stories' | 'personal' | 'virtual';
  image: MediaRef;
  description?: string;
}

export interface ArtyStory extends ChronoEntry {
  summary: string;
  video?: VideoRef;
}
