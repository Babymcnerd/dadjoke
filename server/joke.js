// https://icanhazdadjoke.com/api documents this endpoint: the root URL returns
// a random joke as JSON when asked for it, and the docs request a descriptive
// User-Agent so they can see who is calling.
const JOKE_URL = 'https://icanhazdadjoke.com/';
const USER_AGENT = 'dadjoke (local demo app)';
const TIMEOUT_MS = 5000;

/**
 * Fetch one random dad joke.
 *
 * Takes its fetch implementation as an argument so it can be tested without
 * network access.
 *
 * @param {typeof fetch} fetchImpl
 * @returns {Promise<{ id: string, joke: string }>}
 */
export async function fetchJoke(fetchImpl = fetch) {
  const response = await fetchImpl(JOKE_URL, {
    headers: {
      Accept: 'application/json',
      'User-Agent': USER_AGENT,
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`icanhazdadjoke responded ${response.status}`);
  }

  const body = await response.json();

  if (typeof body?.joke !== 'string' || body.joke.length === 0) {
    throw new Error('icanhazdadjoke returned no joke');
  }

  return { id: body.id, joke: body.joke };
}
