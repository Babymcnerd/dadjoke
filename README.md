# Dad Joke

A random dad joke, with a button to get another one.

The React front end never calls the joke service directly. A small Node/Express
server proxies it, which keeps CORS out of the picture and puts the headers
[icanhazdadjoke](https://icanhazdadjoke.com/api) asks for (`Accept: application/json`
and a descriptive `User-Agent`) in one place.

## Running it

```sh
npm install
npm run dev
```

Then open http://localhost:5173. That starts two processes:

| Process | Port | What it does                                        |
| ------- | ---- | --------------------------------------------------- |
| server  | 3001 | `GET /api/joke` → fetches from icanhazdadjoke.com   |
| client  | 5173 | Vite dev server; proxies `/api` through to the above |

## Running the built app on one port

```sh
npm run build   # vite build -> client/dist
npm start       # Express serves client/dist and /api/joke together
```

`BASE_PATH` sets the prefix the app is served under, at build time and at run
time both (it defaults to `/`). `PORT` sets the port, defaulting to 3001.

## Tests

```sh
npm test
```

Covers the upstream call in `server/joke.js` — success, non-200, missing joke,
and unparseable body. `fetchJoke` takes its `fetch` as an argument, so the tests
use a fake and never hit the network.

## Layout

```
server/
  joke.js       the upstream call, isolated and testable
  joke.test.js
  index.js      Express wiring
client/
  src/App.jsx   joke display, refresh button, loading and error states
```
