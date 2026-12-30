import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import Placeholder from '../components/Placeholder';
import { useContent } from '../lib/content';

export default function Home() {
  const site = useContent('site');
  const programmes = useContent('programmes');
  const gallery = useContent('gallery');

  const heroImages = [
    gallery.photos.find((p) => p.id === 'ig-2026-12-16'),
    gallery.photos.find((p) => p.id === 'ig-2026-10-11'),
    gallery.photos.find((p) => p.id === 'ig-2026-10-03'),
  ].filter(Boolean);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <Reveal>
            <span className="eyebrow">Community Initiative · {site.handle}</span>
            <h1>Mend today and build a better future.</h1>
            <p className="lead">
              {site.mission}
            </p>
            <p className="hero__note">— {site.missionSource}</p>
            <div className="hero__actions">
              <Link to="/get-involved" className="btn btn--primary">Get Involved →</Link>
              <Link to="/programmes" className="btn btn--outline">Explore Programmes</Link>
            </div>
          </Reveal>

          <Reveal className="hero__mosaic" as="div">
            {heroImages.map((photo) => (
              <figure key={photo.id}>
                <img src={photo.src} alt={photo.alt} loading="eager" />
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="mission-heading">
        <div className="container grid grid--2" style={{ alignItems: 'start' }}>
          <Reveal>
            <span className="eyebrow">Our Mission</span>
            <h2 id="mission-heading">Purpose, values, and clarity for young minds</h2>
            <p className="lead">{site.mission}</p>
            <p className="note">Source: {site.missionSource}. A fuller mission statement is <Placeholder />.</p>
          </Reveal>
          <Reveal className="card card--plain card--accent">
            <span className="eyebrow">Our Vision</span>
            <h3>{site.vision}</h3>
            <p className="note">Our founding story and vision statement are <Placeholder />.</p>
            <Link to="/about" className="btn btn--navy" style={{ marginTop: '1rem' }}>Read More About Us</Link>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="highlights-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Highlights</span>
            <h2 id="highlights-heading">A glimpse into FutureMend</h2>
            <p className="lead">
              Verified highlights and recent posts from Instagram. Official programme descriptions are <Placeholder />.
            </p>
          </Reveal>

          <div className="grid grid--3">
            <Reveal className="card card--plain">
              <div className="card__meta">Story Highlights</div>
              <h3>From @futuremend_initiative</h3>
              <p className="note">Highlight titles verified on the public profile:</p>
              <ul style={{ paddingLeft: '1.2rem', margin: '0.75rem 0', fontSize: '0.92rem' }}>
                {site.instagramHighlights.slice(0, 5).map((title) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
              <a href="https://www.instagram.com/futuremend_initiative/" target="_blank" rel="noopener noreferrer">
                See all highlights on Instagram ↗
              </a>
            </Reveal>

            <Reveal className="card card--plain">
              <div className="card__meta">Recent Activity</div>
              <h3>Latest verified posts</h3>
              <ul className="activity" style={{ marginTop: '0.75rem' }}>
                {programmes.verifiedInstagramActivity.slice(0, 3).map((item, i) => (
                  <li key={`${item.date}-${i}`}>
                    <time>{item.date}</time>
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="card card--plain card--accent">
              <div className="card__meta">Join Us</div>
              <h3>Make a difference with us</h3>
              <p>
                Volunteer your time or explore a partnership with FutureMend Initiative.
              </p>
              <Link to="/get-involved" className="btn btn--navy" style={{ marginTop: '0.75rem' }}>
                Get Involved →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="cta-heading">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <Reveal style={{ maxWidth: '58ch' }}>
            <span className="eyebrow">Get Involved</span>
            <h2 id="cta-heading">Mend today, together</h2>
            <p className="lead">
              Tell us how you would like to take part — as a volunteer, a partner, or a friend of the initiative.
            </p>
          </Reveal>
          <Link to="/get-involved" className="btn btn--primary">Get Involved →</Link>
        </div>
      </section>
    </>
  );
}
