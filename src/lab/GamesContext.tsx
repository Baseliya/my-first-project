import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Game, GameType, LabRole, MediaItem } from '../data/games/types';
import { seedGames } from '../data/games/seed';
import { site } from '../data/site';
import { createGame } from '../data/games/templates';
import { can, nextOrder, validateGame, type Action } from '../data/games/logic';
import { STATUS_LABEL } from '../data/games/types';

export const USER_NAME: Record<Exclude<LabRole, 'student'>, string> = { director: 'Директор (демо)', editor: 'Редактор (демо)', teacher: 'Викладач (демо)' };
interface Ctx {
  role: LabRole | null; setRole: (r: LabRole | null) => void; user: string;
  games: Game[]; audit: string[]; earned: Record<string, string>; // pearlId -> gameId
  create: (t: GameType) => string;
  update: (id: string, patch: Partial<Game>) => void;
  duplicate: (id: string) => string | null;
  act: (id: string, a: 'submit' | 'approve' | 'reject' | 'publish' | 'hide' | 'unhide' | 'archive' | 'restore' | 'delete', note?: string) => string | null;
  move: (id: string, dir: -1 | 1) => void;
  addMedia: (id: string, m: MediaItem) => void; removeMedia: (id: string, mediaId: string) => void;
  earn: (pearlId: string, gameId: string) => void;
}
const C = createContext<Ctx | null>(null);
const stamp = () => new Date().toISOString().slice(0, 16).replace('T', ' ');

/**
 * ДЕМО-стан у пам'яті сторінки. Усі зміни зникають після оновлення.
 * Кожна дія ПЕРЕВІРЯЄТЬСЯ правами (can) — так само це робитиме сервер у продакшні.
 */
export function GamesProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<LabRole | null>(null);
  const [games, setGames] = useState<Game[]>(site.demoGamesEnabled ? seedGames : []);
  const [audit, setAudit] = useState<string[]>([]);
  const [earned, setEarned] = useState<Record<string, string>>({});
  const user = role && role !== 'student' ? USER_NAME[role] : 'Учень (демо)';
  const log = (t: string) => setAudit((a) => [`${stamp()} · ${role ?? '—'} · ${t}`, ...a].slice(0, 80));

  const value = useMemo<Ctx>(() => {
    const find = (id: string) => games.find((g) => g.id === id);
    const set = (id: string, fn: (g: Game) => Game) => setGames((x) => x.map((g) => (g.id === id ? fn(g) : g)));
    const guard = (a: Action, g?: Game) => can(role, a, g, user);
    return {
      role, setRole, user, games, audit, earned,
      create: (t) => { const g = createGame(t, user, role === 'student' || !role ? 'teacher' : role, nextOrder(games)); if (!guard('create')) return ''; setGames((x) => [...x, g]); log(`Створено гру «${g.title}»`); return g.id; },
      update: (id, patch) => { const g = find(id); if (!g || !guard('edit', g)) return;
        // Редагування вже погодженої/опублікованої гри не директором повертає її на погодження.
        const back = role !== 'director' && (g.status === 'approved' || g.status === 'published' || g.status === 'hidden');
        set(id, (x) => ({ ...x, ...patch, status: back ? 'review' : x.status, updatedAt: stamp() }) as Game);
        if (back) log(`«${g.title}» змінено — гру повернуто на погодження`); },
      duplicate: (id) => { const g = find(id); if (!g || !guard('duplicate', g)) return null; const copy = { ...g, id: createGame(g.type, user, 'teacher', 1).id, title: `${g.title} (копія)`, status: 'draft' as const, order: nextOrder(games), author: user, authorRole: (role === 'student' || !role ? 'teacher' : role) as LabRole, updatedAt: stamp(), reviewNote: undefined } as Game;
        setGames((x) => [...x, copy]); log(`Дубльовано «${g.title}»`); return copy.id; },
      act: (id, a, note) => { const g = find(id); if (!g) return 'Гру не знайдено.'; if (!guard(a, g)) return 'Недостатньо прав для цієї дії (сервер відхилив би запит: 403).';
        if ((a === 'submit' || a === 'publish') && validateGame(g).length) return 'Гра не проходить перевірку: виправте помилки у вкладці «Публікація».';
        if (a === 'delete') { setGames((x) => x.filter((y) => y.id !== id)); log(`Видалено «${g.title}»`); return null; }
        const next = { submit: 'review', approve: 'approved', reject: 'draft', publish: 'published', hide: 'hidden', unhide: 'published', archive: 'archived', restore: 'draft' } as const;
        set(id, (x) => ({ ...x, status: next[a], reviewNote: a === 'reject' ? note : a === 'approve' || a === 'submit' ? undefined : x.reviewNote, updatedAt: stamp() }) as Game);
        log(`«${g.title}»: ${STATUS_LABEL[g.status]} → ${STATUS_LABEL[next[a]]}`); return null; },
      move: (id, dir) => { if (!guard('reorder')) return; const s = [...games].sort((a, b) => a.order - b.order); const i = s.findIndex((g) => g.id === id); const j = i + dir; if (i < 0 || j < 0 || j >= s.length) return;
        const oa = s[i].order; const ob = s[j].order; setGames((x) => x.map((g) => (g.id === s[i].id ? { ...g, order: ob } : g.id === s[j].id ? { ...g, order: oa } : g))); log('Змінено порядок відображення'); },
      addMedia: (id, m) => { const g = find(id); if (!g || !guard('edit', g)) return; set(id, (x) => ({ ...x, media: [...x.media, m] })); log(`Додано файл ${m.name}`); },
      removeMedia: (id, mediaId) => { const g = find(id); if (!g || !guard('edit', g)) return; set(id, (x) => ({ ...x, media: x.media.filter((m) => m.id !== mediaId) })); },
      earn: (pearlId, gameId) => setEarned((e) => ({ ...e, [pearlId]: gameId })),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, games, audit, earned, user]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useGames = () => { const c = useContext(C); if (!c) throw new Error('GamesProvider'); return c; };
