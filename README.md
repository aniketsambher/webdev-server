# webdev-server

Express HTTP server for the Kambaz Next.js client (Chapter 5).

## Run locally

```bash
npm install
npm run dev
```

The server listens on port 4000 (or `PORT` when a host sets it). The data lives in memory, seeded from `Kambaz/Database/*.json`, so a restart resets it.

## Environment

Create a `.env` file (it is git-ignored):

```
SERVER_ENV=development
CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:4000
SESSION_SECRET=any phrase
```

On Render, set `SERVER_ENV=production`, `CLIENT_URL` to the Vercel origin (several origins can be separated by commas), `SERVER_URL` to the Render hostname without `https://`, and a private `SESSION_SECRET`. Build command: `npm install`. Start command: `npm start`.
