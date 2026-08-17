import path from 'node:path';

import express from 'express';

import { fetchJoke } from './joke.js';

const PORT = process.env.PORT ?? 3001;
// VibeBox serves each project under /{projectname}/ and passes the prefix in.
const BASE_PATH = process.env.BASE_PATH || '/';
const CLIENT_DIST = path.join(import.meta.dirname, '..', 'client', 'dist');

const app = express();
const router = express.Router();

router.get('/api/joke', async (_req, res) => {
  try {
    res.json(await fetchJoke());
  } catch (error) {
    console.error(`GET /api/joke failed: ${error.message}`);
    res.status(502).json({ error: 'Could not reach the dad joke service.' });
  }
});

// The built client, when there is one. Under `npm run dev` the Vite dev server
// serves the front end instead and only proxies /api through to here.
router.use(express.static(CLIENT_DIST));

router.get('*', (_req, res) => {
  res.sendFile(path.join(CLIENT_DIST, 'index.html'), (error) => {
    if (error) {
      res.status(404).type('text/plain').send('No client build found. Run `npm run build`.');
    }
  });
});

app.use(BASE_PATH, router);
// Also answer at the root, so this works whether or not the prefix is stripped
// before the request reaches the container.
if (BASE_PATH !== '/') {
  app.use('/', router);
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Listening on http://0.0.0.0:${PORT}${BASE_PATH}`);
});
