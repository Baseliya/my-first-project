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
  const half = Math.ceil(navItems.length / 2);
  return (
    <footer className="footer">
      <ResonanceGraphic className="footer__art" variant="symphony" />
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <b className="footer__name">{site.brand}</b>
            <p style={{ opacity: .8 }}>{site.officialName}</p>
            <p>{site.slogan}. <span style={{ opacity: .65 }}>{site.sloganEn}</span></p>
          </div>
          <div><h3>Навігація</h3><ul>{navItems.slice(0, half).map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul></div>
          <div><h3>&nbsp;</h3><ul>{navItems.slice(half).map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}<li><Link to="/admission">Вступ до школи</Link></li></ul></div>
          <div>
            <h3>Контакти</h3>
            <p>{site.address}</p>
            {contacts.phone && <p>{contacts.phone}</p>}
            {contacts.email && <p>{contacts.email}</p>}
            {social.length > 0 && <ul>{social.map(([k, v]) => <li key={k}><a href={v!} rel="noopener noreferrer" target="_blank">{k}</a></li>)}</ul>}
            <ul style={{ marginTop: 6 }}>{footerExtra.filter((n) => n.to !== '/transparency').map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
          </div>
        </div>
        <Link to="/transparency" className="footer__open">Прозорість та інформаційна відкритість</Link>
        <div className="footer__bottom"><span>© {new Date().getFullYear()} {site.officialName}</span><span>ART SPACE 16 · версія 1.2 · демонстраційна</span></div>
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
