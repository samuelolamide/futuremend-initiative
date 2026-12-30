import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Placeholder from '../components/Placeholder';
import { useContent } from '../lib/content';

function ContentCard({ item }) {
  return (
    <article className="card">
      <img className="card__img" src={item.image} alt={item.imageAlt} loading="lazy" />
      <div className="card__body">
        <div className="card__meta">{item.category || 'Event'}</div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        {item.date && <p className="note">Date: {item.date}</p>}
        {item.location && <p className="note">Location: {item.location}</p>}
        {item.cadence && <p className="note">Cadence: {item.cadence}</p>}
      </div>
    </article>
  );
}

export default function Programmes() {
  const programmes = useContent('programmes');

  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Programmes & Events"
        lead="Our initiatives and community events — official details will appear here once confirmed."
      />

      <section className="section" aria-labelledby="initiatives-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Initiatives</span>
            <h2 id="initiatives-heading">Ongoing Programmes</h2>
            <p className="lead">
              Programme names and descriptions are <Placeholder />. Images below are from verified Instagram posts.
            </p>
          </Reveal>
          <div className="grid grid--3">
            {programmes.initiatives.map((item) => (
              <Reveal key={item.id}>
                <ContentCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="events-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Events</span>
            <h2 id="events-heading">Upcoming &amp; Past Events</h2>
            <p className="lead">Event titles, dates and venues are <Placeholder />.</p>
          </Reveal>
          <div className="grid grid--2">
            {programmes.events.map((item) => (
              <Reveal key={item.id}>
                <ContentCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="activity-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Verified Record</span>
            <h2 id="activity-heading">Recent Instagram Activity</h2>
            <p className="lead">
              {programmes.note} Post captions are <Placeholder />.
            </p>
          </Reveal>
          <Reveal>
            <ul className="activity">
              {programmes.verifiedInstagramActivity.map((item, i) => (
                <li key={`${item.postUrl}-${i}`}>
                  <time>{item.date}</time>
                  <span>{item.description}</span>
                  <a href={item.postUrl} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 'auto', fontSize: '0.86rem' }}>
                    View post ↗
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <p className="note" style={{ marginTop: '1.5rem' }}>
            Edit <code>server/content/programmes.json</code> to update initiatives, events and activity.
          </p>
        </div>
      </section>
    </>
  );
}
