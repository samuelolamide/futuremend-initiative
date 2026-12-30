const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INTERESTS = new Set(['volunteer', 'partnership', 'contact', 'general']);
const MIN_SUBMIT_MS = 2000;
const MAX_FORM_AGE_MS = 2 * 60 * 60 * 1000;

export function validateContact(body = {}, now = Date.now()) {
  const errors = {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const interest = typeof body.interest === 'string' ? body.interest.trim() : 'volunteer';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your name (2–100 characters).';
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!INTERESTS.has(interest)) {
    errors.interest = 'Please choose how you would like to get involved.';
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Please write a message between 10 and 2000 characters.';
  }

  const spam = checkSpamSignals(body, now);
  return { errors, spam, value: { name, email, interest, message } };
}

function checkSpamSignals(body, now) {
  // Honeypot: field is hidden from real users via CSS and aria-hidden.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return 'Honeypot field was filled.';
  }

  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || startedAt <= 0) {
    return 'Missing form start timestamp.';
  }
  const elapsed = now - startedAt;
  if (elapsed < MIN_SUBMIT_MS) {
    return 'Form submitted too quickly.';
  }
  if (elapsed > MAX_FORM_AGE_MS) {
    return 'Form session expired. Please reload the page and try again.';
  }

  // Obvious link-stuffing in free-text fields.
  const links = (String(body.message ?? '').match(/https?:\/\//gi) || []).length;
  if (links > 3) {
    return 'Too many links in message.';
  }

  return null;
}
