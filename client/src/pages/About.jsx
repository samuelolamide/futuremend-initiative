import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { useContent } from '../lib/content';

export default function About() {
  const site = useContent('site');
  const team = useContent('team');
  const founder = team.founder;

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title={site.tagline}
        lead={site.intro}
      />

      <section className="section" aria-labelledby="who-heading">
        <div className="container grid grid--2" style={{ alignItems: 'start' }}>
          <Reveal>
            <span className="eyebrow">Who We Are</span>
            <h2 id="who-heading">Purpose over shortcuts</h2>
            <p className="lead">{site.whoWeAre}</p>
            <p className="signoff" style={{ color: 'var(--burgundy)', fontSize: '1.3rem' }}>{site.signOff}</p>
          </Reveal>
          <Reveal className="card card--plain card--accent">
            <span className="eyebrow">Our Mission</span>
            <p style={{ fontSize: '1.05rem' }}>{site.mission}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="vision-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Our Vision</span>
            <h2 id="vision-heading">Beyond limitations</h2>
            <p className="lead">{site.vision}</p>
          </Reveal>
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

      <section className="section" aria-labelledby="founder-heading">
        <div className="container founder__grid">
          <Reveal className="person">
            <img src={founder.image} alt={founder.imageAlt} loading="lazy" />
          </Reveal>
          <Reveal>
            <span className="eyebrow">Founder</span>
            <h2 id="founder-heading">{founder.name}</h2>
            <p className="person__role" style={{ textAlign: 'left' }}>{founder.role}</p>
            <p className="person__titles" style={{ textAlign: 'left' }}>{founder.titles}</p>
            <p className="lead" style={{ marginTop: '1rem' }}>{founder.shortBio}</p>
            <p>{founder.readMore}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="team-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">People</span>
            <h2 id="team-heading">Our Team</h2>
            <p className="lead">{team.note}</p>
          </Reveal>
          <div className="grid grid--2">
            {team.members.map((member) => (
              <Reveal key={member.id} className="card card--plain person">
                <img src={member.image} alt={member.imageAlt} loading="lazy" />
                {member.name && <h3>{member.name}</h3>}
                {member.role && <div className="person__role">{member.role}</div>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
