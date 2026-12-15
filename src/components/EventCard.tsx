import { Link } from 'react-router-dom';
import { CalendarDays, MapPin } from 'lucide-react';
import type { EventItem } from '../data/types';
import { effectiveStatus, formatDate, formatTime, STATUS_LABEL } from '../utils/chronology';
import { Photo } from './Photo';

export function EventCard({ event }: { event: EventItem }) {
  const st = effectiveStatus(event);
  const time = event.eventDate ? formatTime(event.eventDate) : null;
  return (
    <Link to={`/events/${event.id}`} className="event-card">
      <div className="event-card__img"><Photo media={event.poster ?? event.photos?.[0]} position="top" fallbackLabel="Афіша буде додана" /></div>
      <div className="event-card__body">
        <div className="event-card__tags">
          <span className={`badge ${st === 'planned' ? 'badge--lime' : ''}`}>{STATUS_LABEL[st]}</span>
          <span className="badge">{event.category}</span>
        </div>
        <h3>{event.title}</h3>
        <p className="muted">{event.summary}</p>
        <p className="event-card__meta"><CalendarDays size={16} aria-hidden="true" /> {formatDate(event.eventDate)}{time && `, ${time}`}</p>
        {event.place && <p className="event-card__meta"><MapPin size={16} aria-hidden="true" /> {event.place}</p>}
      </div>
    </Link>
  );
}
