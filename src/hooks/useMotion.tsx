import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface MotionCtx { enabled: boolean; toggle: () => void }
const Ctx = createContext<MotionCtx>({ enabled: true, toggle: () => {} });
const KEY = 'artspace16.motion';

export function MotionProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* сховище недоступне */ }
    if (saved) return saved === 'on';
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  useEffect(() => {
    document.documentElement.dataset.motion = enabled ? 'on' : 'off';
    try { localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch { /* ігноруємо */ } // лише налаштування анімації
  }, [enabled]);
  return <Ctx.Provider value={{ enabled, toggle: () => setEnabled((v) => !v) }}>{children}</Ctx.Provider>;
}
export const useMotion = () => useContext(Ctx);
