import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';
import Icon from '../components/Icon';
import { useContent } from '../lib/content';

const heroPhotos = [
  { src: '/images/gallery-07.png', alt: 'FutureMend Initiative outreach photograph' },
  { src: '/images/gallery-08.png', alt: 'FutureMend Initiative outreach photograph' },
  { src: '/images/gallery-06.png', alt: 'FutureMend Initiative outreach photograph' },
];

export default function Home() {
  const site = useContent('site');
  const programmes = useContent('programmes');
  const hasStoryVideo = false;

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__ambient hero__ambient--a" aria-hidden="true" />
        <div className="hero__ambient hero__ambient--b" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__label hero-anim" style={{ '--delay': '0ms' }}>
              <span className="hero__label-line" aria-hidden="true" />
              RAISING MINDS. RESTORING HOPE.
            </p>

            <h1 id="hero-heading" className="hero__title hero-anim" style={{ '--delay': '120ms' }}>
              <span className="hero__title-navy">Minds Beyond Limits.</span>
              <span className="hero__title-gold">Brighter Futures.</span>
            </h1>

            <p className="hero__lead hero-anim" style={{ '--delay': '240ms' }}>
              {site.heroLine}
            </p>

            <div className="hero__actions hero-anim" style={{ '--delay': '360ms' }}>
              <Link to="/get-involved" className="btn btn--primary btn--lg">
                Get Involved
                <svg className="btn__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              {hasStoryVideo && (
                <button type="button" className="btn btn--outline btn--lg hero__watch">
                  <span className="hero__play" aria-hidden="true">
                    <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
                      <path d="M1 1.5l11 6.5L1 14.5v-13Z" />
                    </svg>
                  </span>
                  Watch Our Story
                </button>
              )}
            </div>

            <div className="hero__proof hero-anim" style={{ '--delay': '480ms' }}>
              <div className="hero__avatars" aria-label="FutureMend outreach photos">
                {heroPhotos.map((photo, index) => (
                  <img
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    className="hero__avatar"
                    style={{ zIndex: heroPhotos.length - index }}
                    loading="eager"
                  />
                ))}
                <span className="hero__avatar hero__avatar--mark" aria-hidden="true">
                  <img src="/images/logo-instagram-avatar.jpg" alt="" />
                </span>
              </div>
              <div className="hero__proof-copy">
                <p className="hero__proof-number">
                  <CountUp value="300+" />
                </p>
                <p className="hero__proof-label">students reached</p>
              </div>
            </div>
          </div>

          <div className="hero__visual hero-anim hero-anim--visual" style={{ '--delay': '220ms' }}>
            <div className="hero__photo-wrap">
              <div className="hero__photo-halo" aria-hidden="true" />
              <div className="hero__photo-frame">
                <img
                  src="/images/student.png"
                  alt="A student at a FutureMend Initiative outreach"
                  className="hero__photo"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="hero__photo-fade" aria-hidden="true" />
                <div className="hero__photo-fade hero__photo-fade--left" aria-hidden="true" />
              </div>

              <div className="hero-float-card" aria-label="2 states: Ekiti and Osun">
                <div className="hero-float-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                    <path d="M12 21s-6.5-5.33-6.5-10.2A6.5 6.5 0 0 1 12 4.3a6.5 6.5 0 0 1 6.5 6.5C18.5 15.67 12 21 12 21Z" stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="12" cy="10.8" r="2.7" stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                </div>
                <div>
                  <p className="hero-float-card__value">
                    <CountUp value="2" /> States
                  </p>
                  <p className="hero-float-card__label">Ekiti and Osun</p>
                </div>
              </div>

              <div className="hero__spark hero__spark--a" aria-hidden="true" />
              <div className="hero__spark hero__spark--b" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="about-heading">
        <div className="container grid grid--2" style={{ alignItems: 'start' }}>
          <Reveal>
            <span className="eyebrow">Who We Are</span>
            <h2 id="about-heading">Raising minds, restoring hope</h2>
            <p className="lead">{site.whoWeAre}</p>
            <Link to="/about" className="btn btn--navy" style={{ marginTop: '1rem' }}>More About Us</Link>
          </Reveal>
          <Reveal className="card card--plain card--accent">
            <span className="eyebrow">Our Vision</span>
            <p style={{ fontSize: '1.05rem' }}>{site.vision}</p>
          </Reveal>
        </div>
        <div className="container">
          <Reveal className="stats">
            {site.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <div className="stat__value"><CountUp value={stat.value} /></div>
                <div className="stat__label">{stat.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="focus-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What We Do</span>
            <h2 id="focus-heading">Our Focus Areas</h2>
            <p className="lead">{site.mission}</p>
          </Reveal>
          <div className="grid grid--2">
            {site.focusAreas.map((area) => (
              <Reveal key={area.title} className="card card--plain icon-card">
                <Icon name={area.icon} />
                <div>
                  <h3 style={{ marginBottom: '0.35rem' }}>{area.title}</h3>
                  <p className="note" style={{ margin: 0 }}>{area.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="highlights-heading">
        <div className="container grid grid--2" style={{ alignItems: 'start' }}>
          <Reveal className="card">
            <img className="card__img" src={programmes.campaign.image} alt={programmes.campaign.imageAlt} loading="lazy" />
            <div className="card__body">
              <div className="card__meta">{programmes.campaign.label}</div>
              <h2 id="highlights-heading">{programmes.campaign.name}</h2>
              <p>{programmes.campaign.summary}</p>
              <Link to="/programmes" className="btn btn--navy" style={{ marginTop: '0.75rem' }}>
                See Timeline &amp; Events →
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <span className="eyebrow">Milestones</span>
            <h2>What we have built together</h2>
            <ul className="milestones" style={{ marginTop: '1.5rem' }}>
              {site.milestones.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link to="/programmes" className="btn btn--outline" style={{ marginTop: '1.25rem' }}>
              All Milestones →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="cta-heading">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <Reveal style={{ maxWidth: '58ch' }}>
            <span className="eyebrow">Get Involved</span>
            <h2 id="cta-heading">Volunteer, partner, or reach out</h2>
            <p className="lead">
              Meaningful change starts with sincere commitment — one person and one community at a time.
            </p>
            <p className="signoff">{site.signOff}</p>
          </Reveal>
          <Link to="/get-involved" className="btn btn--primary">Become a Volunteer →</Link>
        </div>
      </section>
    </>
  );
}
