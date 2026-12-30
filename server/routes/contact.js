import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { validateContact } from '../middleware/validateContact.js';
import { deliverContact, verifyTurnstile } from '../services/deliverContact.js';

export function createContactRouter({ env = process.env, limiter } = {}) {
  const router = Router();

  router.use(
    limiter ||
      rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 5,
        standardHeaders: true,
        legacyHeaders: false,
        message: { ok: false, error: 'Too many submissions. Please try again later.' },
      })
  );

  router.post('/', async (req, res) => {
    const { errors, spam, value } = validateContact(req.body || {});
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ ok: false, errors });
    }
    if (spam) {
      return res.status(422).json({ ok: false, error: 'Submission rejected by spam protection.' });
    }

    if (env.TURNSTILE_SECRET_KEY) {
      const human = await verifyTurnstile(req.body.turnstileToken, env.TURNSTILE_SECRET_KEY);
      if (!human) {
        return res.status(422).json({ ok: false, error: 'Verification failed. Please try again.' });
      }
    }

    try {
      const result = await deliverContact(value, env);
      return res.status(200).json({ ok: true, deliveryMode: result.deliveryMode });
    } catch (err) {
      if (err.code === 'DELIVERY_NOT_CONFIGURED') {
        return res.status(503).json({ ok: false, error: err.message });
      }
      console.error('[contact] Delivery failed:', err.message);
      return res.status(500).json({ ok: false, error: 'Could not send your message. Please try again later.' });
    }
  });

  return router;
}
