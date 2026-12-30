import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT_FILES, getContent } from './contentStore.js';
import { createContactRouter } from './routes/contact.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function createApp({ env = process.env, limiter } = {}) {
  const app = express();
  if (env.TRUST_PROXY) app.set('trust proxy', Number(env.TRUST_PROXY) || 1);

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.set('X-Frame-Options', 'SAMEORIGIN');
    next();
  });
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  app.get('/api/content/:name', (req, res) => {
    const content = getContent(req.params.name);
    if (!content) {
      return res.status(404).json({ ok: false, error: 'Unknown content.', available: CONTENT_FILES });
    }
    res.json(content);
  });

  app.use('/api/contact', createContactRouter({ env, limiter }));

  app.use('/api', (_req, res) => res.status(404).json({ ok: false, error: 'Not found.' }));

  const distDir = path.join(ROOT, 'dist');
  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => res.sendFile(path.join(distDir, 'index.html')));
  }

  return app;
}
