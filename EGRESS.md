# Egress report — vibebox_test

Written by the `vibebox-prep` skill by reading the project's files. Nothing was
executed. Use it to fill in the egress requests on the project's VibeBox page.

## 1 destination to declare

| Host | Port | Why it is needed | Appears in |
| --- | --- | --- | --- |
| `icanhazdadjoke.com` | 443 | **fill this in** | `server/joke.js:4`<br>`server/joke.test.js:28` |

The "why" column is deliberately blank. An approver needs the reason from the
person who wrote the code, not a guess made by reading it.

## What this report cannot tell you

**1 outbound call build their address at runtime.**
The destination is not written in the file, so it cannot be read out of it.
Check each one by hand and add whatever it reaches to the table above:

- `client/src/App.jsx:19` — `const response = await fetch(`${import.meta.env.BASE_URL}api/joke`);`

Anything reached by a dependency at runtime, anything behind a redirect, and
anything a user can make the app request are all outside what reading the source
can establish. Treat this as a strong starting list, not a complete one.

_Scanned 9 files._
