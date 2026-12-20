import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { Game, MediaRef, Question } from '../../data/games/types';
import { NOTES } from '../../data/games/types';
import { NoteButton } from '../players/common';
import { getPainting, paintings } from '../../data/games/paintings';

type P<T extends Game> = { game: T; set: (p: Partial<T>) => void };
const swap = <T,>(a: T[], i: number, d: -1 | 1): T[] => { const j = i + d; if (j < 0 || j >= a.length) return a; const r = [...a]; [r[i], r[j]] = [r[j], r[i]]; return r; };
const Row = ({ children }: { children: React.ReactNode }) => <div className="ed-row">{children}</div>;

export function QuestionsEditor({ game, set }: P<Extract<Game, { questions: Question[] }>>) {
  const qs = game.questions;
  const upd = (i: number, p: Partial<Question>) => set({ questions: qs.map((q, k) => (k === i ? { ...q, ...p } : q)) } as never);
  const mediaOf = (kind: 'image' | 'audio' | 'video') => game.media.filter((m) => m.kind === kind);
  const setMedia = (i: number, v: string) => {
    if (!v) return upd(i, { media: undefined });
    if (v.startsWith('note:')) return upd(i, { media: { kind: 'note', note: v.slice(5) } });
    const m = game.media.find((x) => x.id === v)!; upd(i, { media: { kind: m.kind, mediaId: m.id } as MediaRef });
  };
  const val = (m?: MediaRef) => (!m ? '' : m.kind === 'note' ? `note:${m.note}` : m.mediaId);
  return (
    <div className="stack">
      {qs.map((q, i) => (
        <fieldset key={i} className="ed-card"><legend>Запитання {i + 1}</legend>
          <label className="field"><span>Текст запитання</span><input value={q.q} onChange={(e) => upd(i, { q: e.target.value })} /></label>
          <div className="grid2">
            <label className="field"><span>Підказка (необов’язково)</span><input value={q.hint ?? ''} onChange={(e) => upd(i, { hint: e.target.value || undefined })} /></label>
            {game.type !== 'color' && (
              <label className="field"><span>{game.type === 'audioQuiz' ? 'Звук' : 'Медіа до запитання'}</span>
                <select value={val(q.media)} onChange={(e) => setMedia(i, e.target.value)}>
                  <option value="">{game.type === 'audioQuiz' ? '— оберіть звук —' : 'Без медіа'}</option>
                  {game.type === 'audioQuiz' && <optgroup label="Синтезована нота">{Object.entries(NOTES).map(([k, n]) => <option key={k} value={`note:${k}`}>{n.name} ({k})</option>)}</optgroup>}
                  <optgroup label="З медіатеки">{(game.type === 'audioQuiz' ? mediaOf('audio') : [...mediaOf('image'), ...mediaOf('video')]).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</optgroup>
                </select></label>)}
          </div>
          {q.media?.kind === 'note' && <NoteButton note={q.media.note} />}
          <p className="muted ed-h">Варіанти відповіді (позначте правильний)</p>
          {q.options.map((o, k) => (
            <Row key={k}>
              <input type="radio" name={`c${i}`} checked={q.correct === k} onChange={() => upd(i, { correct: k })} aria-label={`Правильна відповідь: варіант ${k + 1}`} />
              {game.type === 'color' && <input type="color" value={o.color ?? '#cccccc'} onChange={(e) => upd(i, { options: q.options.map((x, z) => (z === k ? { ...x, color: e.target.value } : x)) })} aria-label={`Колір варіанта ${k + 1}`} />}
              <input value={o.text} placeholder={`Варіант ${k + 1}`} onChange={(e) => upd(i, { options: q.options.map((x, z) => (z === k ? { ...x, text: e.target.value } : x)) })} />
              <button type="button" className="icon-btn" aria-label="Видалити варіант" disabled={q.options.length <= 2} onClick={() => upd(i, { options: q.options.filter((_, z) => z !== k), correct: q.correct >= k && q.correct > 0 ? q.correct - 1 : q.correct })}><Trash2 size={15} /></button>
            </Row>))}
          <div className="qitem__btns">
            <button type="button" className="btn btn--ghost btn--sm" disabled={q.options.length >= 6} onClick={() => upd(i, { options: [...q.options, { text: '', color: game.type === 'color' ? '#cccccc' : undefined }] })}><Plus size={14} /> Варіант</button>
            <button type="button" className="icon-btn" aria-label="Запитання вгору" onClick={() => set({ questions: swap(qs, i, -1) } as never)}><ArrowUp size={15} /></button>
            <button type="button" className="icon-btn" aria-label="Запитання вниз" onClick={() => set({ questions: swap(qs, i, 1) } as never)}><ArrowDown size={15} /></button>
            <button type="button" className="btn btn--ghost btn--sm" disabled={qs.length <= 1} onClick={() => set({ questions: qs.filter((_, k) => k !== i) } as never)}><Trash2 size={14} /> Запитання</button>
          </div>
        </fieldset>))}
      <button type="button" className="btn btn--plum btn--sm" onClick={() => set({ questions: [...qs, { q: '', options: [{ text: '' }, { text: '' }], correct: 0, media: game.type === 'audioQuiz' ? { kind: 'note', note: 'C4' } : undefined }] } as never)}><Plus size={14} /> Додати запитання</button>
    </div>
  );
}

export function MatchingEditor({ game, set }: P<Extract<Game, { type: 'matching' }>>) {
  const up = (i: number, k: 'left' | 'right', v: string) => set({ pairs: game.pairs.map((p, z) => (z === i ? { ...p, [k]: v } : p)) });
  return (
    <div className="stack">
      {game.pairs.map((p, i) => (
        <Row key={i}><input aria-label={`Пара ${i + 1}, ліво`} value={p.left} onChange={(e) => up(i, 'left', e.target.value)} placeholder="Елемент" /><span aria-hidden="true">↔</span>
          <input aria-label={`Пара ${i + 1}, право`} value={p.right} onChange={(e) => up(i, 'right', e.target.value)} placeholder="Пара" />
          <button type="button" className="icon-btn" aria-label="Видалити пару" disabled={game.pairs.length <= 2} onClick={() => set({ pairs: game.pairs.filter((_, z) => z !== i) })}><Trash2 size={15} /></button></Row>))}
      <button type="button" className="btn btn--plum btn--sm" disabled={game.pairs.length >= 8} onClick={() => set({ pairs: [...game.pairs, { left: '', right: '' }] })}><Plus size={14} /> Додати пару</button>
    </div>
  );
}

export function MemoryEditor({ game, set }: P<Extract<Game, { type: 'memory' }>>) {
  const toggle = (k: string) => set({ notes: game.notes.includes(k) ? game.notes.filter((x) => x !== k) : [...game.notes, k] });
  return (
    <div className="stack"><p className="muted">Оберіть від 2 до 8 нот: для кожної буде пара карток. Обрано: {game.notes.length}.</p>
      <div className="ed-notes">{Object.entries(NOTES).map(([k, n]) => <label key={k} className="check"><input type="checkbox" checked={game.notes.includes(k)} onChange={() => toggle(k)} /> {n.name}</label>)}</div></div>
  );
}

export function SequenceEditor({ game, set }: P<Extract<Game, { type: 'sequence' }>>) {
  return (
    <div className="stack">
      <label className="field"><span>Формулювання завдання</span><input value={game.prompt} onChange={(e) => set({ prompt: e.target.value })} /></label>
      <label className="field"><span>Підказка (необов’язково)</span><input value={game.hint ?? ''} onChange={(e) => set({ hint: e.target.value || undefined })} /></label>
      <p className="muted ed-h">Правильний порядок (зверху вниз)</p>
      {game.items.map((t, i) => (
        <Row key={i}><span className="ed-n">{i + 1}</span><input aria-label={`Елемент ${i + 1}`} value={t} onChange={(e) => set({ items: game.items.map((x, k) => (k === i ? e.target.value : x)) })} />
          <button type="button" className="icon-btn" aria-label="Вгору" onClick={() => set({ items: swap(game.items, i, -1) })}><ArrowUp size={15} /></button>
          <button type="button" className="icon-btn" aria-label="Вниз" onClick={() => set({ items: swap(game.items, i, 1) })}><ArrowDown size={15} /></button>
          <button type="button" className="icon-btn" aria-label="Видалити" disabled={game.items.length <= 3} onClick={() => set({ items: game.items.filter((_, k) => k !== i) })}><Trash2 size={15} /></button></Row>))}
      <button type="button" className="btn btn--plum btn--sm" disabled={game.items.length >= 10} onClick={() => set({ items: [...game.items, ''] })}><Plus size={14} /> Додати елемент</button>
    </div>
  );
}

export function RhythmEditor({ game, set }: P<Extract<Game, { type: 'rhythm' }>>) {
  return (
    <div className="stack">
      <label className="field"><span>Формулювання завдання</span><input value={game.prompt} onChange={(e) => set({ prompt: e.target.value })} /></label>
      <div className="grid2">
        <label className="field"><span>Темп, уд/хв (40–180)</span><input type="number" min={40} max={180} value={game.bpm} onChange={(e) => set({ bpm: Number(e.target.value) })} /></label>
        <label className="field"><span>Кількість клітинок</span><select value={game.pattern.length} onChange={(e) => { const n = Number(e.target.value); set({ pattern: Array.from({ length: n }, (_, i) => game.pattern[i] ?? false) }); }}>{[4, 8, 12, 16].map((n) => <option key={n}>{n}</option>)}</select></label>
      </div>
      <p className="muted ed-h">Ритмічний малюнок (натисніть клітинки з ударами)</p>
      <div className="lab-grid" role="group" aria-label="Малюнок">{game.pattern.map((on, i) => <button key={i} type="button" aria-pressed={on} aria-label={`Клітинка ${i + 1}`} className={`lab-cell${on ? ' is-on' : ''}`} onClick={() => set({ pattern: game.pattern.map((x, k) => (k === i ? !x : x)) })}>{i + 1}</button>)}</div>
    </div>
  );
}

export function QuestEditor({ game, set }: P<Extract<Game, { type: 'quest' }>>) {
  const up = (i: number, p: Partial<(typeof game.steps)[number]>) => set({ steps: game.steps.map((s, k) => (k === i ? { ...s, ...p } : s)) });
  return (
    <div className="stack">
      {game.steps.map((s, i) => (
        <fieldset key={i} className="ed-card"><legend>Крок {i + 1}</legend>
          <label className="field"><span>Назва</span><input value={s.title} onChange={(e) => up(i, { title: e.target.value })} /></label>
          <label className="field"><span>Інструкція</span><textarea rows={2} value={s.text} onChange={(e) => up(i, { text: e.target.value })} /></label>
          <label className="check"><input type="checkbox" checked={!!s.needAnswer} onChange={(e) => up(i, { needAnswer: e.target.checked })} /> Потрібна письмова відповідь учня</label>
          <div className="qitem__btns"><button type="button" className="icon-btn" aria-label="Вгору" onClick={() => set({ steps: swap(game.steps, i, -1) })}><ArrowUp size={15} /></button>
            <button type="button" className="icon-btn" aria-label="Вниз" onClick={() => set({ steps: swap(game.steps, i, 1) })}><ArrowDown size={15} /></button>
            <button type="button" className="btn btn--ghost btn--sm" disabled={game.steps.length <= 1} onClick={() => set({ steps: game.steps.filter((_, k) => k !== i) })}><Trash2 size={14} /> Крок</button></div></fieldset>))}
      <button type="button" className="btn btn--plum btn--sm" onClick={() => set({ steps: [...game.steps, { title: '', text: '', needAnswer: false }] })}><Plus size={14} /> Додати крок</button>
    </div>
  );
}

export function ModuleEditor({ game, set }: P<Extract<Game, { type: 'module' }>>) {
  return (
    <div className="stack">
      <p className="notice" role="note"><span><b>Ізольований модуль.</b> HTML-гра (наприклад, створена в Claude) запускається в sandbox-вікні без доступу до сайту, мережі й даних. Результат передається лише повідомленням <code>parent.postMessage({'{'}type:'art-lab:result', correct, total{'}'}, '*')</code>. Перед публікацією модуль перевіряє адміністрація. Зовнішні адреси та вкладені iframe заборонені.</span></p>
      <label className="field"><span>Версія модуля</span><input value={game.moduleVersion} onChange={(e) => set({ moduleVersion: e.target.value })} /></label>
      <label className="field"><span>Код модуля (один HTML-файл)</span><textarea className="ed-code" rows={12} spellCheck={false} value={game.html} onChange={(e) => set({ html: e.target.value })} /></label>
    </div>
  );
}

export function PuzzleEditor({ game, set }: P<Extract<Game, { type: 'puzzle' }>>) {
  const p = getPainting(game.paintingId);
  return (
    <div className="stack">
      <div className="grid2">
        <label className="field"><span>Картина</span><select value={game.paintingId} onChange={(e) => set({ paintingId: e.target.value })}>{paintings.map((x) => <option key={x.id} value={x.id}>{x.title} — {x.artist}</option>)}</select></label>
        <label className="field"><span>Розмір пазла</span><select value={game.grid} onChange={(e) => set({ grid: Number(e.target.value) as 5 | 10 })}><option value={5}>5×5 (25 деталей)</option><option value={10}>10×10 (100 деталей)</option></select></label>
      </div>
      {p && <img className="lab-media" src={p.src} alt={p.alt} style={{ maxWidth: 320 }} />}
      <p className="muted">Після пазла учень обирає назву картини й автора серед варіантів. Ілюстрації — спрощені «за мотивами» відомих творів, не репродукції.</p>
    </div>
  );
}
