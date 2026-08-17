import express from 'express';

import { fetchJoke } from './joke.js';

const PORT = process.env.PORT ?? 3001;

const app = express();

app.get('/api/joke', async (_req, res) => {
  try {
    res.json(await fetchJoke());
  } catch (error) {
    console.error(`GET /api/joke failed: ${error.message}`);
    res.status(502).json({ error: 'Could not reach the dad joke service.' });
  }
});

app.listen(PORT, () => {
  console.log(`Joke API listening on http://localhost:${PORT}`);
});
