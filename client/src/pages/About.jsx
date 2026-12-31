import PageHero from '../components/PageHero';
import MotionReveal from '../components/MotionReveal';
import CountUpStat from '../components/CountUpStat';
import { useContent } from '../lib/content';

function AboutVisual() {
  return (
    <div className="phero-visual phero-visual--about">
      <div className="phero-visual__glow" aria-hidden="true" />
      <div className="phero-about__frame phero-about__frame--main">
        <img src="/images/gallery-12.png" alt="FutureMend Initiative outreach with students" className="phero-about__img phero-about__img--main" loading="eager" fetchPriority="high" />
      </div>
      <div className="phero-about__frame phero-about__frame--inset">
        <img src="/images/gallery-09.png" alt="Students during a FutureMend outreach session" className="phero-about__img" loading="eager" />
      </div>
      <div className="phero-float" aria-label="300 plus students reached">
        <div className="phero-float__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M16 21v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><circle cx="9" cy="7" r="3.2" stroke="currentColor" strokeWidth="1.7"/><path d="M22 21v-1a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
        </div>
        <div>
          <p className="phero-float__value"><CountUpStat value="300+" /></p>
          <p className="phero-float__label">students reached</p>
        </div>
      </div>
      <span className="phero-dot phero-dot--a" aria-hidden="true" />
    </div>
  );
}

export default function About() {
  const site = useContent('site');
  const team = useContent('team');
  const founder = team.founder;

  return (
    <>
      <PageHero
        id="about"
        eyebrow="About Us"
        title="Raising Minds."
        titleAccent="Mending Futures."
        lead={site.intro}
        buttonLabel="Meet the Team"
        buttonHref="#team"
        onButtonClick={(e) => { e.preventDefault(); document.getElementById('team')?.scrollIntoView({ behavior: 'smooth' }); }}
        visual={<AboutVisual />}
      />

      <section className="section" aria-labelledby="who-heading">
        <div className="container grid grid--2" style={{ alignItems: 'start' }}>
          <MotionReveal>
            <span className="eyebrow">Who We Are</span>
            <h2 id="who-heading">Purpose over shortcuts</h2>
            <p className="lead">{site.whoWeAre}</p>
            <p className="signoff" style={{ color: 'var(--burgundy)', fontSize: '1.3rem' }}>{site.signOff}</p>
          </MotionReveal>
          <MotionReveal className="card card--plain card--accent" delay={0.12} x={24} y={0}>
            <span className="eyebrow">Our Mission</span>
            <p style={{ fontSize: '1.05rem' }}>{site.mission}</p>
          </MotionReveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="vision-heading">
        <div className="container">
          <MotionReveal className="section-head">
            <span className="eyebrow">Our Vision</span>
            <h2 id="vision-heading">Beyond limitations</h2>
            <p className="lead">{site.vision}</p>
          </MotionReveal>
          <div className="stats">
            {site.stats.map((stat, i) => (
              <MotionReveal key={stat.label} className="stat" delay={i * 0.1} y={24}>
                <div className="stat__value"><CountUpStat value={stat.value} /></div>
                <div className="stat__label">{stat.label}</div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="founder-heading">
        <div className="container founder__grid">
          <MotionReveal className="person" x={-30} y={0}>
            <img src={founder.image} alt={founder.imageAlt} loading="lazy" />
          </MotionReveal>
          <MotionReveal delay={0.12} x={30} y={0}>
            <span className="eyebrow">Founder</span>
            <h2 id="founder-heading">{founder.name}</h2>
            <p className="person__role" style={{ textAlign: 'left' }}>{founder.role}</p>
            <p className="person__titles" style={{ textAlign: 'left' }}>{founder.titles}</p>
            <p className="lead" style={{ marginTop: '1rem' }}>{founder.shortBio}</p>
            <p>{founder.readMore}</p>
            <p style={{ marginTop: '0.75rem' }}>
              Founder: <a href="tel:+2348165022507">+234 816 502 2507</a>
            </p>
          </MotionReveal>
        </div>
      </section>

      <section className="section section--tint" id="team" aria-labelledby="team-heading">
        <div className="container">
          <MotionReveal className="section-head">
            <span className="eyebrow">People</span>
            <h2 id="team-heading">Our Team</h2>
            <p className="lead">{team.note}</p>
          </MotionReveal>
          <div className="grid grid--2">
            {team.members.map((member, i) => (
              <MotionReveal key={member.id} className="card card--plain person" delay={i * 0.1} y={28}>
                <img src={member.image} alt={member.imageAlt} loading="lazy" />
                {member.name && <h3>{member.name}</h3>}
                {member.role && <div className="person__role">{member.role}</div>}
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
