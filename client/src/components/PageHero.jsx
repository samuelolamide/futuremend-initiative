import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const ease = [0.16, 1, 0.3, 1];

export default function PageHero({
  eyebrow,
  title,
  titleAccent,
  lead,
  buttonLabel,
  buttonTo,
  buttonHref,
  onButtonClick,
  visual,
  id,
  align = 'center',
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.78]);

  const initial = reduce ? false : { opacity: 0, y: 28 };
  const animate = { opacity: 1, y: 0 };

  const ButtonTag = buttonTo ? Link : 'a';
  const buttonProps = buttonTo
    ? { to: buttonTo }
    : { href: buttonHref || '#', onClick: onButtonClick };

  return (
    <section className={`page-hero page-hero--${align}`} id={id} ref={ref} aria-labelledby={`${id || 'page'}-hero-title`}>
      <motion.div className="page-hero__bg" style={{ y }} aria-hidden="true">
        <div className="page-hero__gradient" />
        <div className="page-hero__pattern" />
        <div className="page-hero__orb page-hero__orb--a" />
        <div className="page-hero__orb page-hero__orb--b" />
        <div className="page-hero__ring page-hero__ring--a" />
        <div className="page-hero__ring page-hero__ring--b" />
      </motion.div>

      <motion.div className="container page-hero__grid" style={{ opacity: fade }}>
        <div className="page-hero__copy">
          {eyebrow && (
            <motion.p className="page-hero__eyebrow" initial={initial} animate={animate} transition={{ duration: 0.7, ease, delay: 0.05 }}>
              <span className="page-hero__eyebrow-line" aria-hidden="true" />
              {eyebrow}
            </motion.p>
          )}
          <motion.h1 id={`${id || 'page'}-hero-title`} className="page-hero__title" initial={initial} animate={animate} transition={{ duration: 0.8, ease, delay: 0.14 }}>
            {title}{' '}
            {titleAccent && <span className="page-hero__title-accent">{titleAccent}</span>}
          </motion.h1>
          {lead && (
            <motion.p className="page-hero__lead" initial={initial} animate={animate} transition={{ duration: 0.8, ease, delay: 0.24 }}>
              {lead}
            </motion.p>
          )}
          {buttonLabel && (
            <motion.div className="page-hero__actions" initial={initial} animate={animate} transition={{ duration: 0.8, ease, delay: 0.34 }}>
              <ButtonTag className="btn btn--primary btn--lg" {...buttonProps}>
                {buttonLabel}
                <svg className="btn__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </ButtonTag>
            </motion.div>
          )}
        </div>

        <motion.div className="page-hero__visual" style={{ y: imageY }} initial={reduce ? false : { opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease, delay: 0.2 }}>
          {visual}
        </motion.div>
      </motion.div>

      <div className="page-hero__curve" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 C240,90 480,90 720,70 C960,50 1200,10 1440,40 L1440,90 L0,90 Z" fill="var(--cream)" />
        </svg>
      </div>
    </section>
  );
}
