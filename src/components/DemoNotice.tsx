import { Info } from 'lucide-react';
import type { ReactNode } from 'react';
export function DemoNotice({ children }: { children: ReactNode }) {
  return <p className="notice" role="note"><Info size={18} aria-hidden="true" /> <span>{children}</span></p>;
}
export function SoonBadge() { return <span className="badge badge--soon">Майбутня можливість</span>; }
