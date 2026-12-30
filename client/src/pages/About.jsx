import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Placeholder from '../components/Placeholder';
import { useContent } from '../lib/content';

export default function About() {
  const site = useContent('site');
  const team = useContent('team');

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="About FutureMend Initiative"
        lead="A community initiative empowering young minds with purpose, values, and clarity."
      />

      <section className="section" aria-labelledby="story-heading">
        <div className="container grid grid--2" style={{ alignItems: 'start' }}>
          <Reveal>
            <span className="eyebrow">Our Story</span>
            <h2 id="story-heading">How FutureMend began</h2>
            <p className="lead">{site.story}</p>
            <p className="note">
              The founding story has not been published in text yet — watch the “Meet D&apos; Founder” highlight on{' '}
              <a href="https://www.instagram.com/futuremend_initiative/" target="_blank" rel="noopener noreferrer">
                Instagram ↗
              </a>
              .
            </p>
          </Reveal>

          <Reveal className="card card--plain">
            <img
              src="/images/post-2026-12-16.jpg"
              alt="Instagram image description: one or more people smiling, poster, card, magazine and text."
              style={{ borderRadius: '10px', marginBottom: '1rem' }}
              loading="lazy"
            />
            <div className="card__meta">Founder</div>
            <h3>{site.founder}</h3>
            <p className="note">Founder name and bio: <Placeholder />.</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="mission-vision-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Purpose</span>
            <h2 id="mission-vision-heading">Mission &amp; Vision</h2>
          </Reveal>
          <div className="grid grid--2">
            <Reveal className="card card--plain">
              <div className="card__meta">Mission · Verified</div>
              <h3>What we do</h3>
              <p>{site.mission}</p>
              <p className="note">{site.missionSource}.</p>
            </Reveal>
            <Reveal className="card card--plain card--accent">
              <div className="card__meta">Vision</div>
              <h3>Where we are going</h3>
              <p className="lead">{site.vision}</p>
              <p className="note">The “Our Vision” highlight exists on Instagram; the written vision statement is <Placeholder />.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="team-heading">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">People</span>
            <h2 id="team-heading">Our Team</h2>
            <p className="lead">{team.note}</p>
          </Reveal>
          <Reveal className="card card--plain">
            <h3>Team members</h3>
            <p>{team.placeholder}</p>
            <p className="note">
              To add team members, edit <code>server/content/team.json</code>. No names or roles have been assumed.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
