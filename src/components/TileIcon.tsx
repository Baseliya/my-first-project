import { CalendarDays, Camera, Compass, FlaskConical, Landmark, MapPin, Music, Palette, Trophy, Users, Sparkles, Image as ImageIcon, type LucideIcon } from 'lucide-react';

const map = { music: Music, visual: Palette, lab: FlaskConical, success: Trophy, parents: Users, contacts: MapPin, discovery: Compass, gallery: Camera, events: CalendarDays, tour: Landmark, arty: Sparkles, image: ImageIcon } satisfies Record<string, LucideIcon>;
export type IconName = keyof typeof map;

/** Єдиний стиль тематичних іконок: тонкий лінійний штрих у заокругленому модулі. */
export function TileIcon({ name }: { name: IconName }) {
  const I = map[name];
  return <span className="ico" aria-hidden="true"><I size={22} strokeWidth={1.5} /></span>;
}
