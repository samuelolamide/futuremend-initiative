import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import MotionReveal from '../components/MotionReveal';
import Timeline from '../components/Timeline';
import Icon from '../components/Icon';
import { useContent } from '../lib/content';

function EventCard({ item }) {
  return (
    <article className="card">
      {item.image && <img className="card__img" src={item.image} alt={item.imageAlt || item.title} loading="lazy" />}
      <div className="card__body">
        <div className="card__meta">{item.category}</div>
        <h3>{item.title}</h3>
        <p className="note" style={{ marginBottom: '0.25rem' }}>{item.date}</p>
        <p className="note">{item.location}</p>
        {item.summary && <p style={{ marginTop: '0.85rem' }}>{item.summary}</p>}
      </div>
    </article>
  );
}

function ProgrammesVisual() {
  return (
    <div className="phero-visual phero-visual--programmes">
      <div className="phero-visual__glow" aria-hidden="true" />
      <div className="phero-programmes__frame">
        <img src="/images/event.png" alt="FutureMend Initiative Minds Beyond Limits outreach" className="phero-programmes__img" loading="eager" fetchPriority="high" />
        <div className="phero-programmes__badge">
          <span className="phero-programmes__badge-label">Flagship campaign</span>
          <span className="phero-programmes__badge-value">Minds Beyond Limits</span>
        </div>
      </div>
      <span className="phero-dot phero-dot--a" aria-hidden="true" />
      <span className="phero-dot phero-dot--b" aria-hidden="true" />
    </div>
  );
}

export default function Programmes() {
  const site = useContent('site');
  const programmes = useContent('programmes');
  const campaign = programmes.campaign;

  return (
    <>
      <PageHero
        id="programmes"
        eyebrow="Programmes & Events"
        title="Minds Beyond"
        titleAccent="Limits."
        lead={campaign.summary}
        buttonLabel="See the Timeline"
        buttonHref="#timeline"
        onButtonClick={(e) => { e.preventDefault(); document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' }); }}
        visual={<ProgrammesVisual />}
      />

      <section className="section" id="timeline" aria-labelledby="campaign-heading">
        <div className="container grid grid--2" style={{ alignItems: 'center' }}>
          <MotionReveal x={-30} y={0}>
            <img
              src={campaign.image}
              alt={campaign.imageAlt}
              style={{ width: '100%', borderRadius: 'var(--radius-md)', aspectRatio: '4 / 3', objectFit: 'cover' }}
              loading="lazy"
            />
          </MotionReveal>
          <MotionReveal delay={0.12} x={30} y={0}>
            <span className="eyebrow">{campaign.label}</span>
            <h2 id="campaign-heading">Minds Beyond Limits timeline</h2>
            <p className="lead">{campaign.summary}</p>
            <Timeline items={campaign.timeline} />
          </MotionReveal>
        </div>
      </section>

      <section className="section section--tint focus-section" aria-labelledby="focus-heading">
        <div className="container">
          <div className="focus-head">
            <MotionReveal className="focus-head__left">
              <span className="eyebrow eyebrow--icon">
                <svg className="eyebrow__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M12 8v4l2.5 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                Initiatives
              </span>
              <h2 id="focus-heading" className="focus-head__title">
                Our Focus <span className="focus-head__title-accent">Areas</span>
              </h2>
            </MotionReveal>
            <MotionReveal className="focus-head__right" delay={0.12}>
              <p className="focus-head__lead">{site.mission}</p>
            </MotionReveal>
          </div>

          <div className="focus-grid">
            {site.focusAreas.map((area, index) => {
              const tones = ['white', 'gold', 'navy', 'cream'];
              const tone = tones[index % tones.length];
              return (
                <MotionReveal
                  key={area.title}
                  className={`focus-card focus-card--${tone} focus-card--no-action`}
                  delay={index * 0.1}
                  y={30}
                >
                  <div className="focus-card__inner">
                    <div className="focus-card__top">
                      <span className="focus-card__icon" aria-hidden="true">
                        <Icon name={area.icon} />
                      </span>
                    </div>
                    <div className="focus-card__content">
                      <h3 className="focus-card__title">{area.title}</h3>
                      <p className="focus-card__desc">{area.description}</p>
                    </div>
                    {tone === 'gold' && <span className="focus-card__deco" aria-hidden="true" />}
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="events-heading">
        <div className="container">
          <MotionReveal className="section-head">
            <span className="eyebrow">Events</span>
            <h2 id="events-heading">Outreaches</h2>
          </MotionReveal>
          <div className="grid grid--2">
            {programmes.events.map((item, i) => (
              <MotionReveal key={item.id} delay={i * 0.1} y={28}>
                <EventCard item={item} />
              </MotionReveal>
            ))}
          </div>
          <p className="note" style={{ marginTop: '1.25rem' }}>{programmes.note}</p>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="milestones-heading">
        <div className="container">
          <MotionReveal className="section-head">
            <span className="eyebrow">Milestones</span>
            <h2 id="milestones-heading">How far we have come</h2>
          </MotionReveal>
          <MotionReveal>
            <ul className="milestones">
              {programmes.milestones.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
