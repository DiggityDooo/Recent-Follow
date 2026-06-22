import { Router } from 'express';
import { lookup } from '../services/instagram.js';
import { TtlCache } from '../cache.js';
import type { LookupResult } from '../types.js';

const cache = new TtlCache<LookupResult>(10 * 60 * 1000);
const USERNAME_RE = /^[A-Za-z0-9._]{1,30}$/;

export const lookupRouter = Router();

lookupRouter.get('/lookup', async (req, res) => {
  const raw = String(req.query.username ?? '').trim().replace(/^@/, '');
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
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Could not complete the lookup.';
    const isRateLimit =
      err instanceof Error && 'statusCode' in err && (err as { statusCode: number }).statusCode === 429;

    console.error(`[lookup] Failed for "${key}":`, err);

    if (isRateLimit) {
      return res
        .status(429)
        .json({ error: 'Instagram rate limit reached. Please wait a moment and try again.' });
    }
    return res.status(502).json({ error: message });
  }
});
