import { Link } from 'react-router-dom';
import { useContent } from '../lib/content';

export default function Footer() {
  const site = useContent('site');

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <Link to="/" className="brand" aria-label={`${site.name} — Home`}>
              <img src="/images/logo-instagram-avatar.jpg" alt="" width="42" height="42" />
              <span className="brand__text">
                <span className="brand__name">FutureMend</span>
                <span className="brand__sub">Initiative</span>
              </span>
            </Link>
            <p className="lead" style={{ color: '#dbe5ea', marginTop: '1rem', fontSize: '0.98rem' }}>
              {site.tagline}
            </p>
            <p className="signoff">{site.signOff}</p>
          </div>

          <div>
            <h3>Explore</h3>
            <ul className="site-footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/programmes">Programmes</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/get-involved">Get Involved</Link></li>
            </ul>
          </div>

          <div>
            <h3>Connect</h3>
            <ul className="site-footer__links">
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href="tel:+2348165022507">Founder: +234 816 502 2507</a>
              </li>
              {site.social.map((s) => (
                <li key={s.platform}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.platform} ({s.handle})
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
        </div>
        <p className="site-footer__credit">
          Website by{' '}
          <a href="https://samuelolamide.vercel.app/" target="_blank" rel="noopener nofollow">
            Samuel Olamide
          </a>
        </p>
      </div>
    </footer>
  );
}
