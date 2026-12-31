import { useEffect, useRef, useState } from 'react';
import PageHero from '../components/PageHero';
import MotionReveal from '../components/MotionReveal';
import { submitContact } from '../lib/api';
import { useContent } from '../lib/content';

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

function Turnstile({ onToken }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!SITE_KEY || !ref.current) return;
    let cancelled = false;

    const render = () => {
      if (cancelled || !window.turnstile || !ref.current) return;
      window.turnstile.render(ref.current, {
        sitekey: SITE_KEY,
        callback: (token) => onToken(token),
        'expired-callback': () => onToken(''),
        'error-callback': () => onToken(''),
      });
    };

    if (window.turnstile) {
      render();
    } else {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = render;
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
    };
  }, [onToken]);

  if (!SITE_KEY) return null;
  return <div ref={ref} aria-label="Bot verification" />;
}

const initial = { name: '', email: '', interest: 'volunteer', message: '', website: '' };

function InvolvedVisual() {
  return (
    <div className="phero-visual phero-visual--involved">
      <div className="phero-visual__glow" aria-hidden="true" />
      <div className="phero-involved__frame">
        <img src="/images/gallery-06.png" alt="FutureMend Initiative community outreach" className="phero-involved__img" loading="eager" fetchPriority="high" />
      </div>
      <div className="phero-float phero-float--involved" aria-label="Volunteer and partner with FutureMend">
        <div className="phero-float__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M12 20.5s-7-4.35-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5c0 5.15-7 10-7 10Z" stroke="currentColor" strokeWidth="1.7"/></svg>
        </div>
        <div>
          <p className="phero-float__value">Get Involved</p>
          <p className="phero-float__label">Volunteer · Partner · Say hello</p>
        </div>
      </div>
      <span className="phero-dot phero-dot--a" aria-hidden="true" />
    </div>
  );
}

export default function GetInvolved() {
  const site = useContent('site');
  const startedAtRef = useRef(Date.now());
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [token, setToken] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2 || form.name.trim().length > 100) {
      next.name = 'Please enter your name (2–100 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10 || form.message.trim().length > 2000) {
      next.message = 'Please write a message between 10 and 2000 characters.';
    }
    return next;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const next = validate();
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setSending(true);
    try {
      const result = await submitContact({
        ...form,
        startedAt: startedAtRef.current,
        turnstileToken: token,
      });
      setForm(initial);
      setErrors({});
      setStatus({
        type: 'success',
        text:
          result.deliveryMode === 'development-log'
            ? 'Thank you! Your message was received and logged to the server console (development mode — email delivery is not configured yet).'
            : 'Thank you! Your message has been sent. We will be in touch.',
      });
    } catch (err) {
      setErrors(err.errors || {});
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageHero
        id="get-involved"
        eyebrow="Get Involved"
        title="Volunteer &amp;"
        titleAccent="Partner With Us"
        lead="Whether you want to give your time, collaborate on a programme, or simply say hello, we would love to hear from you."
        buttonLabel="Send a Message"
        buttonHref="#contact-form"
        onButtonClick={(e) => { e.preventDefault(); document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' }); }}
        visual={<InvolvedVisual />}
      />

      <section className="section" id="contact-form" aria-labelledby="form-heading">
        <div className="container grid grid--2" style={{ alignItems: 'start' }}>
          <MotionReveal>
            <span className="eyebrow">Send a Message</span>
            <h2 id="form-heading">Get in touch</h2>
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="name">Your name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <span id="name-error" className="field__error">{errors.name}</span>}
              </div>

              <div className="field">
                <label htmlFor="email">Email address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <span id="email-error" className="field__error">{errors.email}</span>}
              </div>

              <div className="field">
                <label htmlFor="interest">I am interested in *</label>
                <select id="interest" name="interest" value={form.interest} onChange={onChange}>
                  <option value="volunteer">Volunteer</option>
                  <option value="partnership">Partner with us</option>
                  <option value="contact">Contact us</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="message">Your message *</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={form.message}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <span id="message-error" className="field__error">{errors.message}</span>}
              </div>

              <div className="hp-field" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
              </div>

              <Turnstile onToken={setToken} />

              {status && (
                <div className={`status status--${status.type}`} role="status" aria-live="polite">
                  {status.text}
                </div>
              )}

              <div>
                <button type="submit" className="btn btn--primary" disabled={sending}>
                  {sending ? 'Sending…' : 'Send Message →'}
                </button>
              </div>
            </form>
          </MotionReveal>

          <MotionReveal className="grid" style={{ gap: '1.25rem' }}>
            <div className="card card--plain card--accent">
              <div className="card__meta">Volunteer</div>
              <h3>Give your time</h3>
              <p>
                Use the form to tell us about your skills, availability and how you would like to support young minds.
              </p>
            </div>
            <div className="card card--plain">
              <div className="card__meta">Partner</div>
              <h3>Collaborate with us</h3>
              <p>
                Interested in partnering on a programme or event? Share your organisation and ideas in the form.
              </p>
            </div>
            <div className="card card--plain">
              <div className="card__meta">Contact Details</div>
              <h3>Find us online</h3>
              <ul className="site-footer__links" style={{ color: 'var(--ink)' }}>
                <li>
                  Founder: <a href="tel:+2348165022507">+234 816 502 2507</a>
                </li>
                {site.social.map((s) => (
                  <li key={s.platform}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.platform}: {s.handle} ↗
                    </a>
                  </li>
                ))}
              </ul>
              <p className="note" style={{ marginTop: '0.85rem' }}>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
