import { useState } from 'react';
import { FileAudio, FileImage, FileVideo, Trash2, Upload } from 'lucide-react';
import type { Game, MediaItem } from '../../data/games/types';
import { DIFFICULTY_LABEL, GRADES, STATUS_LABEL, SUBJECTS, TYPE_LABEL } from '../../data/games/types';
import { ACTION_LABEL, can, computeScore, MEDIA_RULES, validateGame, validateMedia, type Action } from '../../data/games/logic';
import { pearls } from '../../data/pearls';
import { PearlOrb } from '../../components/PearlOrb';
import { useGames } from '../GamesContext';
import { GamePlayer } from '../GamePlayer';
import { MatchingEditor, MemoryEditor, ModuleEditor, PuzzleEditor, QuestEditor, QuestionsEditor, RhythmEditor, SequenceEditor } from './TypeEditors';

type Tab = 'basic' | 'content' | 'score' | 'media' | 'preview' | 'publish';
const TABS: [Tab, string][] = [['basic', 'Основне'], ['content', 'Завдання'], ['score', 'Бали та перлини'], ['media', 'Медіа'], ['preview', 'Попередній перегляд'], ['publish', 'Публікація']];

function Basic({ g, set, ro }: { g: Game; set: (p: Partial<Game>) => void; ro: boolean }) {
  return (
    <fieldset disabled={ro} className="stack">
      <label className="field"><span>Назва гри *</span><input value={g.title} onChange={(e) => set({ title: e.target.value })} /></label>
      <label className="field"><span>Короткий опис</span><textarea rows={2} value={g.description} onChange={(e) => set({ description: e.target.value })} /></label>
      <div className="grid2">
        <label className="field"><span>Клас *</span><select value={g.grade} onChange={(e) => set({ grade: e.target.value })}>{GRADES.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="field"><span>Предмет *</span><select value={g.subject} onChange={(e) => set({ subject: e.target.value })}>{SUBJECTS.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="field"><span>Тема *</span><input value={g.topic} onChange={(e) => set({ topic: e.target.value })} placeholder="Напр.: Назви нот" /></label>
        <label className="field"><span>Рівень складності</span><select value={g.difficulty} onChange={(e) => set({ difficulty: Number(e.target.value) as 1 | 2 | 3 })}>{([1, 2, 3] as const).map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}</select></label>
      </div>
      <p className="muted">Шаблон: <b>{TYPE_LABEL[g.type]}</b> (змінити не можна — створіть нову гру). Автор: {g.author}.</p>
    </fieldset>
  );
}

function Content({ g, set, ro }: { g: Game; set: (p: Partial<Game>) => void; ro: boolean }) {
  const s = set as never;
  return (
    <fieldset disabled={ro} className="stack">
      {(g.type === 'quiz' || g.type === 'audioQuiz' || g.type === 'color') && <QuestionsEditor game={g} set={s} />}
      {g.type === 'matching' && <MatchingEditor game={g} set={s} />}
      {g.type === 'memory' && <MemoryEditor game={g} set={s} />}
      {g.type === 'sequence' && <SequenceEditor game={g} set={s} />}
      {g.type === 'rhythm' && <RhythmEditor game={g} set={s} />}
      {g.type === 'quest' && <QuestEditor game={g} set={s} />}
      {g.type === 'puzzle' && <PuzzleEditor game={g} set={s} />}
      {g.type === 'module' && <ModuleEditor game={g} set={s} />}
    </fieldset>
  );
}

function Score({ g, set, ro }: { g: Game; set: (p: Partial<Game>) => void; ro: boolean }) {
  const sc = g.scoring; const ex = computeScore(sc, { correct: 3, total: 4, hints: 1 });
  const pearl = pearls.find((p) => p.id === g.reward?.pearlId);
  return (
    <fieldset disabled={ro} className="stack">
      <div className="grid2">
        <label className="field"><span>Балів за правильну відповідь</span><input type="number" min={1} value={sc.perCorrect} onChange={(e) => set({ scoring: { ...sc, perCorrect: Number(e.target.value) } })} /></label>
        <label className="field"><span>Штраф за підказку (балів)</span><input type="number" min={0} value={sc.hintPenalty} onChange={(e) => set({ scoring: { ...sc, hintPenalty: Number(e.target.value) } })} /></label>
        <label className="field"><span>Прохідний відсоток</span><input type="number" min={0} max={100} value={sc.passPercent} onChange={(e) => set({ scoring: { ...sc, passPercent: Number(e.target.value) } })} /></label>
      </div>
      <p className="notice" role="note"><span>Приклад: 3 правильні з 4 і 1 підказка → <b>{ex.points}</b> з {ex.max} балів ({ex.percent}%), {ex.passed ? 'зараховано' : 'не зараховано'}.</span></p>
      <h4>Нагорода «Перлина мистецтва»</h4>
      <div className="grid2">
        <label className="field"><span>Перлина</span><select value={g.reward?.pearlId ?? ''} onChange={(e) => set({ reward: e.target.value ? { pearlId: e.target.value, minPercent: g.reward?.minPercent ?? 80 } : undefined })}><option value="">Без нагороди</option>{pearls.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <label className="field"><span>Мінімальний результат, %</span><input type="number" min={0} max={100} disabled={!g.reward} value={g.reward?.minPercent ?? 80} onChange={(e) => g.reward && set({ reward: { ...g.reward, minPercent: Number(e.target.value) } })} /></label>
      </div>
      {pearl && <div className="lab-pearl"><PearlOrb pearl={pearl} size={64} /><p>{pearl.name}: {pearl.meaning}<br /><small className="muted">Перлина — символічна творча відзнака, а не оцінка здібностей.</small></p></div>}
    </fieldset>
  );
}

function Media({ g, ro }: { g: Game; ro: boolean }) {
  const { addMedia, removeMedia } = useGames(); const [err, setErr] = useState('');
  const upload = (kind: MediaItem['kind'], f?: File) => {
    if (!f) return; const e = validateMedia(kind, { name: f.name, type: f.type, size: f.size }); if (e) { setErr(e); return; } setErr('');
    addMedia(g.id, { id: `m-${Date.now().toString(36)}`, kind, name: f.name, url: URL.createObjectURL(f), size: f.size });
  };
  const used = (id: string) => 'questions' in g && g.questions.some((q) => q.media && q.media.kind !== 'note' && q.media.mediaId === id);
  const Icon = { image: FileImage, audio: FileAudio, video: FileVideo };
  return (
    <div className="stack">
      <div className="grid2">{(['image', 'audio', 'video'] as const).map((k) => (
        <label key={k} className={`ed-up${ro ? ' is-off' : ''}`}><Upload size={18} aria-hidden="true" /> <span><b>{{ image: 'Зображення', audio: 'Аудіо', video: 'Відео' }[k]}</b><br /><small>{MEDIA_RULES[k].label}</small></span>
          <input type="file" disabled={ro} accept={MEDIA_RULES[k].types.join(',')} onChange={(e) => { upload(k, e.target.files?.[0]); e.target.value = ''; }} /></label>))}</div>
      {err && <p className="field__err" role="alert">{err}</p>}
      <ul className="plain">{g.media.map((m) => { const I = Icon[m.kind]; return (
        <li key={m.id} className="ed-media"><I size={16} aria-hidden="true" /> <span>{m.name} <small className="muted">({Math.round(m.size / 1024)} КБ)</small>{used(m.id) && <small className="chip chip--ok"> використано</small>}</span>
          {m.kind === 'image' && <img src={m.url} alt="" />}{m.kind === 'audio' && <audio controls src={m.url} />}{m.kind === 'video' && <video controls src={m.url} />}
          <button type="button" className="icon-btn" aria-label={`Видалити ${m.name}`} disabled={ro} onClick={() => removeMedia(g.id, m.id)}><Trash2 size={15} /></button></li>); })}
        {g.media.length === 0 && <li className="muted">Медіатека гри порожня. Додайте файл і прикріпіть його до запитання у вкладці «Завдання».</li>}</ul>
      <p className="notice" role="note"><span>У демо файли існують лише в пам’яті сторінки й зникнуть після оновлення. У продакшні файли йдуть у закрите сховище з перевіркою типу, розміру та вірусів, а в гру потрапляють через підписані посилання.</span></p>
    </div>
  );
}

function Publish({ g }: { g: Game }) {
  const { role, user, act, audit } = useGames(); const [note, setNote] = useState(''); const [msg, setMsg] = useState('');
  const errs = validateGame(g);
  const acts: Action[] = ['submit', 'approve', 'reject', 'publish', 'hide', 'unhide', 'archive', 'restore'];
  const run = (a: Action) => { const m = act(g.id, a as never, note); setMsg(m ?? `Виконано: ${ACTION_LABEL[a]}.`); if (!m) setNote(''); };
  return (
    <div className="stack">
      <p>Статус: <span className="chip chip--info">{STATUS_LABEL[g.status]}</span> {g.reviewNote && <span className="notice"><span>Коментар адміністрації: {g.reviewNote}</span></span>}</p>
      <h4>Перевірка перед погодженням</h4>
      {errs.length ? <ul className="plain lab-errs">{errs.map((e) => <li key={e}>⚠ {e}</li>)}</ul> : <p className="lab-good">Усе заповнено правильно.</p>}
      <ol className="lab-flow"><li className={g.status === 'draft' ? 'on' : ''}>Чернетка</li><li className={g.status === 'review' ? 'on' : ''}>Погодження адміністрацією</li><li className={g.status === 'approved' ? 'on' : ''}>Погоджено</li><li className={g.status === 'published' ? 'on' : ''}>Опубліковано</li></ol>
      <label className="field"><span>Коментар (обов’язковий для повернення на доопрацювання)</span><input value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <div className="qitem__btns">{acts.filter((a) => can(role, a, g, user)).map((a) => <button key={a} type="button" className={`btn btn--sm ${a === 'publish' || a === 'approve' ? 'btn--lime' : 'btn--ghost'}`} disabled={a === 'reject' && !note.trim()} onClick={() => run(a)}>{ACTION_LABEL[a]}</button>)}
        {acts.every((a) => !can(role, a, g, user)) && <span className="muted">Для вашої ролі в цьому статусі дій немає.</span>}</div>
      {msg && <p role="status" className="notice"><span>{msg}</span></p>}
      <details className="faq"><summary>Журнал дій (демо)</summary><ul className="plain audit" style={{ padding: 10 }}>{audit.filter((a) => a.includes(g.title)).slice(0, 12).map((a) => <li key={a}>{a}</li>)}</ul></details>
    </div>
  );
}

export function Editor({ id, onClose }: { id: string; onClose: () => void }) {
  const { games, role, user, update } = useGames(); const [tab, setTab] = useState<Tab>('basic');
  const g = games.find((x) => x.id === id);
  if (!g) return null;
  const ro = !can(role, 'edit', g, user);
  const set = (p: Partial<Game>) => update(g.id, p);
  return (
    <section className="tile tile--pearl scard" aria-label={`Редактор гри ${g.title}`}>
      <div className="scard__h"><div><span className="eyebrow">Конструктор · {TYPE_LABEL[g.type]}</span><h3>{g.title || 'Без назви'}</h3></div><button className="btn btn--ghost btn--sm" onClick={onClose}>Закрити редактор</button></div>
      {ro && <p className="notice" role="note"><span>Режим перегляду: {role === 'teacher' ? 'викладач редагує лише власні чернетки' : 'редагування недоступне в цьому статусі або для вашої ролі'}. {role === 'teacher' && 'Створіть копію, щоб змінювати.'}</span></p>}
      {!ro && role !== 'director' && g.status !== 'draft' && <p className="notice" role="note"><span>Зміни в погодженій чи опублікованій грі поверне її на повторне погодження.</span></p>}
      <div className="tabs" role="tablist" aria-label="Розділи редактора">{TABS.map(([t, l]) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{l}</button>)}</div>
      {tab === 'basic' && <Basic g={g} set={set} ro={ro} />}
      {tab === 'content' && <Content g={g} set={set} ro={ro} />}
      {tab === 'score' && <Score g={g} set={set} ro={ro} />}
      {tab === 'media' && <Media g={g} ro={ro} />}
      {tab === 'preview' && <GamePlayer key={JSON.stringify(g).length + g.updatedAt} game={g} preview />}
      {tab === 'publish' && <Publish g={g} />}
    </section>
  );
}
