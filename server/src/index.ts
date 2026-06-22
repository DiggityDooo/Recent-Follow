import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lookupRouter } from './routes/lookup.js';

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

// Security headers
app.use(helmet());

// CORS — restrict origins in production, allow localhost in dev
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',')
  : ['http://localhost:5173', 'http://localhost:3001'];
app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no origin (server-to-server, curl, mobile apps)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      callback(new Error('Not allowed by CORS'));
    },
  }),
);

app.use(express.json());

// Rate limiting on the lookup endpoint to prevent abuse
const lookupLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  limit: 30, // 30 requests per minute per IP
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again in a minute.' },
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api', lookupLimiter, lookupRouter);

// In production, serve the built client.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, '../../client/dist');
app.use(express.static(clientDist));
app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) res.status(404).end();
  });
});

app.listen(PORT, () => {
  console.log(`✨ Recentr API listening on http://localhost:${PORT}`);
  if (!process.env.IG_SESSIONID) {
    console.log('   (no IG_SESSIONID set — follower lists use demo data)');
  }
});
