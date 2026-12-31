import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import MotionReveal from '../components/MotionReveal';
import CountUpStat from '../components/CountUpStat';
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
  const heroRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const ambientY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 50]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 28]);

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading" ref={heroRef}>
        <motion.div className="hero__ambient hero__ambient--a" style={{ y: ambientY }} aria-hidden="true" />
        <div className="hero__ambient hero__ambient--b" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <MotionReveal as="p" className="hero__label" y={16} duration={0.7}>
              <span className="hero__label-line" aria-hidden="true" />
              RAISING MINDS. RESTORING HOPE.
            </MotionReveal>

            <MotionReveal as="h1" id="hero-heading" className="hero__title" y={28} delay={0.12} duration={0.8}>
              <span className="hero__title-navy">Minds Beyond Limits.</span>
              <span className="hero__title-gold">Brighter Futures.</span>
            </MotionReveal>

            <MotionReveal as="p" className="hero__lead" y={22} delay={0.24} duration={0.75}>
              {site.heroLine}
            </MotionReveal>

            <MotionReveal className="hero__actions" y={20} delay={0.36} duration={0.7}>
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
            </MotionReveal>

            <MotionReveal className="hero__proof" y={20} delay={0.48} duration={0.7}>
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
                  <CountUpStat value="300+" />
                </p>
                <p className="hero__proof-label">students reached</p>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal className="hero__visual" y={22} x={28} delay={0.22} duration={0.9} amount={0.05}>
            <motion.div className="hero__photo-wrap" style={{ y: photoY }}>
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
                    <CountUpStat value="2" /> States
                  </p>
                  <p className="hero-float-card__label">Ekiti and Osun</p>
                </div>
              </div>

              <div className="hero__spark hero__spark--a" aria-hidden="true" />
              <div className="hero__spark hero__spark--b" aria-hidden="true" />
            </motion.div>
          </MotionReveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="about-heading">
        <div className="container grid grid--2" style={{ alignItems: 'start' }}>
          <MotionReveal>
            <span className="eyebrow">Who We Are</span>
            <h2 id="about-heading">Raising minds, restoring hope</h2>
            <p className="lead">{site.whoWeAre}</p>
            <Link to="/about" className="btn btn--navy" style={{ marginTop: '1rem' }}>More About Us</Link>
          </MotionReveal>
          <MotionReveal className="card card--plain card--accent" delay={0.12} x={26} y={0}>
            <span className="eyebrow">Our Vision</span>
            <p style={{ fontSize: '1.05rem' }}>{site.vision}</p>
          </MotionReveal>
        </div>
        <div className="container">
          <div className="stats">
            {site.stats.map((stat, i) => (
              <MotionReveal className="stat" key={stat.label} delay={i * 0.1} y={24}>
                <div className="stat__value"><CountUpStat value={stat.value} /></div>
                <div className="stat__label">{stat.label}</div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section focus-section" aria-labelledby="focus-heading">
        <div className="container">
          <div className="focus-head">
            <MotionReveal className="focus-head__left">
              <span className="eyebrow eyebrow--icon">
                <svg className="eyebrow__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M12 8v4l2.5 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                Our Focus Areas
              </span>
              <h2 id="focus-heading" className="focus-head__title">
                How we help young minds <span className="focus-head__title-accent">rise beyond limits</span>
              </h2>
            </MotionReveal>
            <MotionReveal className="focus-head__right" delay={0.12} y={20}>
              <p className="focus-head__lead">Practical support that helps young people choose purpose over shortcuts.</p>
            </MotionReveal>
          </div>

          <div className="focus-grid">
            {site.focusAreas.map((area, index) => {
              const tones = ['white', 'gold', 'navy', 'cream'];
              const tone = tones[index % tones.length];
              return (
                <MotionReveal
                  key={area.title}
                  className={`focus-card focus-card--${tone}`}
                  delay={index * 0.12}
                  y={32}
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
                  <div className="focus-card__notch">
                    <Link to="/programmes" className="focus-card__btn">
                      <span>Explore More</span>
                      <svg className="focus-card__btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="highlights-heading">
        <div className="container grid grid--2" style={{ alignItems: 'start' }}>
          <MotionReveal className="card" x={-26} y={0}>
            <img className="card__img" src={programmes.campaign.image} alt={programmes.campaign.imageAlt} loading="lazy" />
            <div className="card__body">
              <div className="card__meta">{programmes.campaign.label}</div>
              <h2 id="highlights-heading">{programmes.campaign.name}</h2>
              <p>{programmes.campaign.summary}</p>
              <Link to="/programmes" className="btn btn--navy" style={{ marginTop: '0.75rem' }}>
                See Timeline &amp; Events →
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12} x={26} y={0}>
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
          </MotionReveal>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="cta-heading">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <MotionReveal style={{ maxWidth: '58ch' }}>
            <span className="eyebrow">Get Involved</span>
            <h2 id="cta-heading">Volunteer, partner, or reach out</h2>
            <p className="lead">
              Meaningful change starts with sincere commitment — one person and one community at a time.
            </p>
            <p className="signoff">{site.signOff}</p>
          </MotionReveal>
          <Link to="/get-involved" className="btn btn--primary">Become a Volunteer →</Link>
        </div>
      </section>
    </>
  );
}
