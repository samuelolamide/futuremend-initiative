import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useContent } from '../lib/content';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/gallery', label: 'Gallery' },
];

export default function Navbar() {
  const site = useContent('site');
  const [open, setOpen] = useState(false);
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

  return (
    <header className="site-header">
      <div className="container nav">
        <Link to="/" className="brand" aria-label={`${site.name} — Home`}>
          <img src="/images/logo-instagram-avatar.jpg" alt="" width="42" height="42" />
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
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/get-involved" className="btn btn--navy nav__cta">
            Get Involved
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
