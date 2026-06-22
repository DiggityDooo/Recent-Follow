import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lookupRouter } from './routes/lookup.js';

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api', lookupRouter);

// In production, serve the built client.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, '../../client/dist');
app.use(express.static(clientDist));
app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) {
      console.error('[server] Failed to serve index.html:', err);
      if (!res.headersSent) res.status(404).end();
    }
  });
});

// Global error handler — catches unhandled errors from async route handlers.
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[server] Unhandled error:', err);
  if (!res.headersSent) {
    res.status(500).json({ error: 'Internal server error.' });
  }
});

const server = app.listen(PORT, () => {
  console.log(`✨ Recentr API listening on http://localhost:${PORT}`);
  if (!process.env.IG_SESSIONID) {
    console.log('   (no IG_SESSIONID set — follower lists use demo data)');
  }
});

server.on('error', (err: NodeJS.ErrnoException) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`[server] Port ${PORT} is already in use.`);
  } else {
    console.error('[server] Failed to start:', err);
  }
  process.exit(1);
});
