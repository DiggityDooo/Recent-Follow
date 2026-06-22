import { Router } from 'express';
import { sanitizeUsername, USERNAME_RE } from 'recentr-shared';
import type { LookupResult } from 'recentr-shared';
import { lookup } from '../services/instagram.js';
import { TtlCache } from '../cache.js';

const cache = new TtlCache<LookupResult>(10 * 60 * 1000);

export const lookupRouter = Router();

lookupRouter.get('/lookup', async (req, res) => {
  const raw = sanitizeUsername(String(req.query.username ?? ''));
  if (!raw) {
    return res.status(400).json({ error: 'A username is required.' });
  }
  if (!USERNAME_RE.test(raw)) {
    return res.status(400).json({ error: 'That doesn’t look like a valid Instagram username.' });
  }
  const key = raw.toLowerCase();

  const cached = cache.get(key);
  if (cached) {
    return res.json({ ...cached, cached: true });
  }

  try {
    const result = await lookup(key);
    cache.set(key, result);
    return res.json(result);
  } catch (err) {
    console.error('lookup failed', err);
    return res.status(502).json({ error: 'Could not complete the lookup. Please try again.' });
  }
});
