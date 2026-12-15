import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarDays, Clock, Link2, MapPin } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { Lightbox } from '../components/Lightbox';
import { events } from '../data/events';
import { academicYearOf, effectiveStatus, formatDate, formatTime, STATUS_LABEL, visibleOnly } from '../utils/chronology';
import { useSeo } from '../hooks/useSeo';
import NotFound from './NotFound';

export default function EventPage() {
  const { id } = useParams();
  const e = visibleOnly(events).find((x) => x.id === id);
  const [open, setOpen] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  useSeo(e ? e.title : 'Подію не знайдено', e?.summary, e?.poster?.src);
  if (!e) return <NotFound />;
  const st = effectiveStatus(e);
  const time = e.eventDate ? formatTime(e.eventDate) : null;
  const gallery = (e.photos ?? []).map((m) => ({ media: m }));
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) { try { await navigator.share({ title: e.title, url }); return; } catch { /* скасовано */ } }
    try { await navigator.clipboard.writeText(url); setCopied(true); } catch { window.prompt('Скопіюйте посилання:', url); }
  };
  return (
    <>
      <PageHero eyebrow={`${e.category} · ${STATUS_LABEL[st]}`} title={e.title} lead={e.summary} crumbs={[{ to: '/events', label: 'Новини та події' }, { label: e.title }]} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container cols cols--side">
          <div className="prose">
            <p className="event-card__meta"><CalendarDays size={18} /> {formatDate(e.eventDate)}</p>
            {time && <p className="event-card__meta"><Clock size={18} /> {time}</p>}
            {e.place && <p className="event-card__meta"><MapPin size={18} /> {e.place}</p>}
            {e.description && <p>{e.description}</p>}
            <p><b>Вхід вільний.</b></p>
            {st === 'held' && !e.report && <p className="notice" role="note">Захід проведено. Фотографії, відео та підсумки можна додати до цього матеріалу пізніше — у полях <code>photos</code>, <code>videos</code>, <code>report</code>.</p>}
            {e.report && (<><h2>Підсумки</h2><p>{e.report}</p></>)}
            {gallery.length > 0 && (<><h2>Фотографії</h2><div className="masonry">{gallery.map((g, i) => <button key={g.media.src} className="masonry__item" onClick={() => setOpen(i)}><Photo media={g.media} /></button>)}</div></>)}
            <p className="muted" style={{ fontSize: '.85rem' }}>Навчальний рік {academicYearOf(e.eventDate)} · опубліковано {formatDate(e.publishedAt)} · оновлено {formatDate(e.updatedAt)}</p>
            <div className="hero__cta"><button className="btn btn--plum btn--sm" onClick={share}><Link2 size={16} /> {copied ? 'Посилання скопійовано' : 'Поділитися'}</button><Link className="btn btn--ghost btn--sm" to="/events">Усі події</Link></div>
          </div>
          <aside><div className="tile tile--photo" style={{ minHeight: 0, aspectRatio: '2 / 3' }}><Photo media={e.poster} fallbackLabel="Афіша буде додана" position="top" /></div></aside>
        </div>
      </section>
      {open !== null && <Lightbox items={gallery} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
