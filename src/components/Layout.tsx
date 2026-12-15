import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, Waves, X } from 'lucide-react';
import { contacts, footerExtra, navItems, site } from '../data/site';
import { useMotion } from '../hooks/useMotion';
import { ResonanceGraphic } from './ResonanceGraphic';

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { enabled, toggle } = useMotion();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  return (
    <header className="header">
      <div className="container header__in">
        <Link to="/" className="brand" aria-label="ART SPACE 16 — на головну">
          <img className="brand__logo" src={site.logo.src} alt="" />
          <span className="brand__t"><b>{site.brand}</b><span>Одеська школа мистецтв №16</span></span>
        </Link>
        <nav className="nav" aria-label="Головна навігація">
          {navItems.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'}>{n.label}</NavLink>)}
        </nav>
        <button className="icon-btn" onClick={toggle} aria-pressed={enabled} aria-label={enabled ? 'Вимкнути анімацію' : 'Увімкнути анімацію'} title="Анімація">
          <Waves size={20} />
        </button>
        <Link to="/admission" className="btn btn--lime btn--sm header__cta">Вступ до школи</Link>
        <button className="icon-btn menu-btn" aria-expanded={open} aria-controls="drawer" aria-label={open ? 'Закрити меню' : 'Відкрити меню'} onClick={() => setOpen((o) => !o)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="drawer" className="drawer" aria-label="Мобільна навігація">
          {navItems.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'}>{n.label}</NavLink>)}
          <Link to="/admission" className="btn btn--lime">Вступ до школи</Link>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const social = Object.entries(contacts.social).filter(([, v]) => v);
  return (
    <footer className="footer">
      <ResonanceGraphic className="footer__art" variant="symphony" />
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="brand__t" style={{ marginBottom: 12 }}><b style={{ fontSize: '2rem' }}>{site.brand}</b><span>{site.officialName}</span></p>
            <p>{site.slogan}.<br /><span style={{ opacity: .7 }}>{site.sloganEn}</span></p>
            <p style={{ opacity: .8 }}>{site.address}</p>
            {social.length > 0 && <ul>{social.map(([k, v]) => <li key={k}><a href={v!} rel="noopener noreferrer" target="_blank">{k}</a></li>)}</ul>}
          </div>
          <div><h3>Розділи</h3><ul>{navItems.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul></div>
          <div><h3>Ще</h3><ul>{footerExtra.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}<li><Link to="/admission">Вступ до школи</Link></li></ul></div>
        </div>
        <div className="footer__bottom"><span>© {new Date().getFullYear()} {site.officialName}</span><span>ART SPACE 16 · версія 1.1 · демонстраційна</span></div>
      </div>
    </footer>
  );
}

export function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) { setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 0); }
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <a href="#main" className="skip-link">Перейти до змісту</a>
      <Header />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  );
}
