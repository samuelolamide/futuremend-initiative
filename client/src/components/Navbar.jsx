import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useContent } from '../lib/content';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/programmes', label: 'Minds Beyond Limits' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/get-involved', label: 'Get Involved' },
];

export default function Navbar() {
  const site = useContent('site');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav">
        <Link to="/" className="brand" aria-label={`${site.name} — Home`}>
          <img src="/images/logo-instagram-avatar.jpg" alt="" width="44" height="44" />
          <span className="brand__text">
            <span className="brand__name">FutureMend</span>
            <span className="brand__sub">Initiative</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>

        <nav id="primary-navigation" className={`nav__links${open ? ' is-open' : ''}`} aria-label="Primary">
          <div className="nav__menu">
            {links.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}>
                {label}
              </NavLink>
            ))}
          </div>
          <Link to="/get-involved" className="btn btn--primary nav__cta">
            Become a Volunteer
          </Link>
        </nav>
      </div>
    </header>
  );
}
