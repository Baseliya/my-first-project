import { useEffect } from 'react';

const set = (sel: string, attr: string, val: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(sel);
  if (!el) {
    el = document.createElement('meta');
    const m = sel.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, val);
};

/** Українськомовні метадані та Open Graph для кожної сторінки. */
export function useSeo(title: string, description?: string, image?: string) {
  useEffect(() => {
    const full = title.includes('ART SPACE 16') ? title : `${title} — ART SPACE 16`;
    document.title = full;
    set('meta[property="og:title"]', 'content', full);
    if (description) {
      set('meta[name="description"]', 'content', description);
      set('meta[property="og:description"]', 'content', description);
    }
    if (image) set('meta[property="og:image"]', 'content', image);
  }, [title, description, image]);
}
