import { useCallback, useEffect, useState } from 'react';

import './App.css';

const FALLBACK_ERROR = 'Could not reach the dad joke service.';

export default function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadJoke = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // BASE_URL comes from vite's `base` and always ends in a slash, so this
      // stays inside the project prefix instead of hitting the server root.
      const response = await fetch(`${import.meta.env.BASE_URL}api/joke`);
      // The body is not JSON if the API server is down and something else
      // answers, so treat an unparseable body the same as a failure.
      const body = await response.json().catch(() => null);

      if (!response.ok || !body?.joke) {
        throw new Error(body?.error ?? FALLBACK_ERROR);
      }

      setJoke(body.joke);
    } catch {
      setError(FALLBACK_ERROR);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJoke();
  }, [loadJoke]);

  return (
    <main className="app">
      <article className="card">
        <h1 className="title">Dad Joke</h1>

        <p className={`joke${error ? ' joke--error' : ''}`} aria-live="polite" aria-busy={loading}>
          {error ?? (loading ? 'Thinking of something groan-worthy…' : joke)}
        </p>

        <button className="refresh" type="button" onClick={loadJoke} disabled={loading}>
          {loading ? 'Loading…' : error ? 'Try again' : 'New joke'}
        </button>
      </article>
    </main>
  );
}
