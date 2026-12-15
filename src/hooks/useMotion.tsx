import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface MotionCtx { enabled: boolean; toggle: () => void }
const Ctx = createContext<MotionCtx>({ enabled: true, toggle: () => {} });
const KEY = 'artspace16.motion';

export function MotionProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved === 'on';
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  useEffect(() => {
    document.documentElement.dataset.motion = enabled ? 'on' : 'off';
    localStorage.setItem(KEY, enabled ? 'on' : 'off'); // зберігається лише налаштування анімації
  }, [enabled]);
  return <Ctx.Provider value={{ enabled, toggle: () => setEnabled((v) => !v) }}>{children}</Ctx.Provider>;
}
export const useMotion = () => useContext(Ctx);
