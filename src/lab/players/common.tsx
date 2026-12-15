import type { Game, MediaItem, MediaRef, PlayResult } from '../../data/games/types';
import { NOTES } from '../../data/games/types';
import { playTone } from '../audio';
import { Play } from 'lucide-react';

export interface PlayerProps<G extends Game = Game> { game: G; onFinish: (r: PlayResult) => void }

export const shuffle = <T,>(a: T[]): T[] => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

export function NoteButton({ note, label = 'Прослухати' }: { note: string; label?: string }) {
  return <button type="button" className="btn btn--ghost btn--sm" onClick={() => playTone(NOTES[note]?.hz ?? 440)}><Play size={15} aria-hidden="true" /> {label}</button>;
}

/** Показ медіа питання: зображення, аудіо, відео або синтезована нота. */
export function MediaView({ media, library }: { media?: MediaRef; library: MediaItem[] }) {
  if (!media) return null;
  if (media.kind === 'note') return <p><NoteButton note={media.note} label="Прослухати звук" /></p>;
  const m = library.find((x) => x.id === media.mediaId);
  if (!m) return <p className="muted">Файл недоступний.</p>;
  if (m.kind === 'image') return <img className="lab-media" src={m.url} alt="" />;
  if (m.kind === 'audio') return <audio className="lab-media" controls src={m.url} />;
  return <video className="lab-media" controls src={m.url} />;
}
