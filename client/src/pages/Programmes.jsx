import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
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

export default function Programmes() {
  const site = useContent('site');
  const programmes = useContent('programmes');
  const campaign = programmes.campaign;

  return (
    <>
      <PageHeader
        eyebrow="Programmes & Events"
        title={campaign.name}
        lead={campaign.summary}
      />

      <section className="section" aria-labelledby="campaign-heading">
        <div className="container grid grid--2" style={{ alignItems: 'center' }}>
          <Reveal>
            <img
              src={campaign.image}
              alt={campaign.imageAlt}
              style={{ width: '100%', borderRadius: 'var(--radius-md)', aspectRatio: '4 / 3', objectFit: 'cover' }}
              loading="lazy"
            />
          </Reveal>
          <Reveal>
            <span className="eyebrow">{campaign.label}</span>
            <h2 id="campaign-heading">Minds Beyond Limits timeline</h2>
            <p className="lead">{campaign.summary}</p>
            <ol className="timeline">
              {campaign.timeline.map((entry) => (
                <li key={entry.title}>
                  <time>{entry.date}</time>
                  <h3 style={{ margin: '0.25rem 0' }}>{entry.title}</h3>
                  <p className="note" style={{ margin: 0 }}>{entry.location}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="focus-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Initiatives</span>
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

      <section className="section" aria-labelledby="events-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Events</span>
            <h2 id="events-heading">Outreaches</h2>
          </Reveal>
          <div className="grid grid--2">
            {programmes.events.map((item) => (
              <Reveal key={item.id}>
                <EventCard item={item} />
              </Reveal>
            ))}
          </div>
          <p className="note" style={{ marginTop: '1.25rem' }}>{programmes.note}</p>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="milestones-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Milestones</span>
            <h2 id="milestones-heading">How far we have come</h2>
          </Reveal>
          <Reveal>
            <ul className="milestones">
              {programmes.milestones.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
