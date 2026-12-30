import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { useContent } from '../lib/content';

export default function Home() {
  const site = useContent('site');
  const programmes = useContent('programmes');

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <Reveal>
            <span className="eyebrow">{site.tagline}</span>
            <h1>{site.heroLine}</h1>
            <p className="lead">{site.intro}</p>
            <div className="hero__actions">
              <Link to="/get-involved" className="btn btn--primary">Get Involved →</Link>
              <Link to="/programmes" className="btn btn--outline">Explore Programmes</Link>
            </div>
          </Reveal>

          <Reveal className="hero__mosaic" as="div">
            <figure>
              <img src="/images/event.png" alt="FutureMend Initiative event photograph" loading="eager" />
            </figure>
            <figure>
              <img src="/images/student.png" alt="Students at a FutureMend Initiative outreach" loading="eager" />
            </figure>
            <figure>
              <img src="/images/gallery-02.png" alt="FutureMend Initiative photograph" loading="eager" />
            </figure>
          </Reveal>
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
                <div className="stat__value">{stat.value}</div>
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
          <Link to="/get-involved" className="btn btn--primary">Get Involved →</Link>
        </div>
      </section>
    </>
  );
}
