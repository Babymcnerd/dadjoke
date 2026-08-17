import { test } from 'node:test';
import assert from 'node:assert/strict';

import { fetchJoke } from './joke.js';

// A stand-in for fetch that always resolves to the given response shape,
// so these tests never touch the network.
const respondWith = (response) => async () => response;

const ok = (body) => ({ ok: true, status: 200, json: async () => body });

test('returns the joke text and id on success', async () => {
  const joke = await fetchJoke(
    respondWith(ok({ id: 'R7UfaahVfFd', joke: 'Why do bees have sticky hair? Honeycombs.', status: 200 })),
  );

  assert.deepEqual(joke, { id: 'R7UfaahVfFd', joke: 'Why do bees have sticky hair? Honeycombs.' });
});

test('asks icanhazdadjoke for JSON and identifies itself', async () => {
  let seen;

  await fetchJoke(async (url, options) => {
    seen = { url, options };
    return ok({ id: '1', joke: 'A joke.' });
  });

  assert.equal(seen.url, 'https://icanhazdadjoke.com/');
  assert.equal(seen.options.headers.Accept, 'application/json');
  assert.match(seen.options.headers['User-Agent'], /dadjoke/);
});

test('throws when upstream returns a non-200', async () => {
  await assert.rejects(
    () => fetchJoke(respondWith({ ok: false, status: 503, json: async () => ({}) })),
    /responded 503/,
  );
});

test('throws when the body carries no joke', async () => {
  await assert.rejects(() => fetchJoke(respondWith(ok({ status: 200 }))), /no joke/);
});

test('throws when the body is not valid JSON', async () => {
  const notJson = {
    ok: true,
    status: 200,
    json: async () => {
      throw new SyntaxError('Unexpected token < in JSON');
    },
  };

  await assert.rejects(() => fetchJoke(respondWith(notJson)), SyntaxError);
});
