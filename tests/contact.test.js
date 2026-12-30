import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import rateLimit from 'express-rate-limit';
import { createApp } from '../server/app.js';

const validBody = (overrides = {}) => ({
  name: 'Ada Okafor',
  email: 'ada@example.com',
  interest: 'volunteer',
  message: 'I would love to volunteer at your next community event.',
  website: '',
  startedAt: Date.now() - 5000,
  ...overrides,
});

const noLimit = () =>
  rateLimit({ windowMs: 60_000, limit: 1000, standardHeaders: false, legacyHeaders: false });

test('health and content endpoints', async () => {
  const app = createApp({ env: {}, limiter: noLimit() });

  const health = await request(app).get('/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.body.status, 'ok');

  const site = await request(app).get('/api/content/site');
  assert.equal(site.status, 200);
  assert.equal(site.body.name, 'FutureMend Initiative');
  assert.equal(site.body.email, 'futuremendinitiative@gmail.com');
  assert.equal(site.body.tagline, 'Raising Minds. Restoring Hope. Mending Futures.');

  const team = await request(app).get('/api/content/team');
  assert.equal(team.status, 200);
  assert.equal(team.body.founder.name, 'Olatunbosun S. Olanrewaju');

  const gallery = await request(app).get('/api/content/gallery');
  assert.equal(gallery.status, 200);
  assert.ok(Array.isArray(gallery.body.photos));
  assert.ok(gallery.body.photos.every((p) => typeof p.caption === 'string'));

  const missing = await request(app).get('/api/content/unknown');
  assert.equal(missing.status, 404);
});

test('valid contact submission succeeds in development mode', async () => {
  const logs = [];
  const original = console.info;
  console.info = (...args) => logs.push(args);
  try {
    const app = createApp({ env: { NODE_ENV: 'development' }, limiter: noLimit() });
    const res = await request(app).post('/api/contact').send(validBody());
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { ok: true, deliveryMode: 'development-log' });
    assert.equal(logs.length, 1);
  } finally {
    console.info = original;
  }
});

test('Contact us interest option is accepted', async () => {
  const app = createApp({ env: { NODE_ENV: 'development' }, limiter: noLimit() });
  const res = await request(app).post('/api/contact').send(validBody({ interest: 'contact' }));
  assert.equal(res.status, 200);
});

test('validation rejects invalid fields', async () => {
  const app = createApp({ env: {}, limiter: noLimit() });
  const res = await request(app)
    .post('/api/contact')
    .send(validBody({ name: 'A', email: 'not-an-email', interest: 'spam', message: 'hi' }));
  assert.equal(res.status, 400);
  assert.deepEqual(Object.keys(res.body.errors).sort(), ['email', 'interest', 'message', 'name']);
});

test('spam protection rejects honeypot, too-fast, expired and link-stuffed submissions', async () => {
  const app = createApp({ env: {}, limiter: noLimit() });
  const cases = [
    validBody({ website: 'http://spam.example' }),
    validBody({ startedAt: Date.now() - 100 }),
    validBody({ startedAt: Date.now() - 3 * 60 * 60 * 1000 }),
    validBody({ message: 'Check https://a.test https://b.test https://c.test https://d.test please' }),
  ];
  for (const body of cases) {
    const res = await request(app).post('/api/contact').send(body);
    assert.equal(res.status, 422);
    assert.equal(res.body.ok, false);
  }
});

test('Turnstile verification is enforced when secret is configured', async () => {
  const fetchImpl = async () => ({ ok: true, json: async () => ({ success: false }) });
  const app = createApp({ env: { TURNSTILE_SECRET_KEY: 'secret' }, limiter: noLimit() });

  // Inject fetch by temporarily patching globalThis.fetch for this test.
  const originalFetch = globalThis.fetch;
  globalThis.fetch = fetchImpl;
  try {
    const fail = await request(app).post('/api/contact').send(validBody({ turnstileToken: 'bad' }));
    assert.equal(fail.status, 422);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('rate limiting returns 429 after repeated attempts', async () => {
  const app = createApp({
    env: {},
    limiter: rateLimit({ windowMs: 60_000, limit: 2, standardHeaders: false, legacyHeaders: false }),
  });
  const body = validBody();
  assert.equal((await request(app).post('/api/contact').send(body)).status, 200);
  assert.equal((await request(app).post('/api/contact').send(body)).status, 200);
  assert.equal((await request(app).post('/api/contact').send(body)).status, 429);
});

test('production without SMTP returns a clear configuration error', async () => {
  const app = createApp({ env: { NODE_ENV: 'production' }, limiter: noLimit() });
  const res = await request(app).post('/api/contact').send(validBody());
  assert.equal(res.status, 503);
  assert.match(res.body.error, /SMTP/);
});

test('missing SMTP_PASS returns a clear configuration error', async () => {
  const app = createApp({
    env: {
      NODE_ENV: 'production',
      SMTP_HOST: 'smtp.gmail.com',
      SMTP_PORT: '465',
      SMTP_SECURE: 'true',
      SMTP_USER: 'sender@gmail.com',
      CONTACT_EMAIL: 'recipient@gmail.com',
    },
    limiter: noLimit(),
  });
  const res = await request(app).post('/api/contact').send(validBody());
  assert.equal(res.status, 503);
  assert.match(res.body.error, /SMTP_PASS/);
});
