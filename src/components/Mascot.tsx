import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { mascotAssets, mascotQuote, type MascotAsset } from '../data/mascot';
import { Placeholder } from './Placeholder';

interface Props {
  asset?: MascotAsset | null;
  /** Репліка Арті (необов’язково). */
  say?: string | null;
  /** Озвучка — запускається лише за натисканням, ніколи автоматично. */
  voice?: MascotAsset | null;
  className?: string;
}

/**
 * Компонент маскота. Підтримує PNG/WebP/SVG (image), MP4/WebM (video), MP3 (audio).
 * Нові пози, емоції, відео й озвучку підключають у data/mascot.ts.
 */
export function Mascot({ asset = mascotAssets.main, say = mascotQuote, voice = mascotAssets.voiceGreeting, className }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const a = audio.current; if (!a) return;
    if (a.paused) { void a.play(); } else { a.pause(); }
  };
  return (
    <div className={`mascot ${className ?? ''}`}>
      <div className="mascot__media">
        {!asset ? <Placeholder label="Місце для зображення Арті" /> :
          asset.kind === 'image' ? <img src={asset.src} alt={asset.alt} loading="lazy" decoding="async" className={asset.blend ? 'mascot__img mascot__img--screen' : 'mascot__img'} /> :
          asset.kind === 'video' ? <video src={asset.src} poster={asset.poster} controls preload="none" title={asset.title} /> :
          <audio src={asset.src} controls preload="none" title={asset.title} />}
      </div>
      {say && (
        <div className="mascot__say">
          <p>«{say}»</p>
          {voice && voice.kind === 'audio' && (
            <>
              <audio ref={audio} src={voice.src} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
              <button type="button" className="btn btn--lime btn--sm" onClick={toggle} aria-pressed={playing}>
                {playing ? <Pause size={16} /> : <Play size={16} />} {playing ? 'Пауза' : 'Послухати Арті'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
