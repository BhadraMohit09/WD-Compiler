# WD Compiler

A mobile-first browser code studio prototype with a live HTML/CSS/JS sandbox, local projects, workspace UI, sharing surfaces, and Cloudflare/Vercel deployment configuration.

## Run locally

```bash
npm install
npm run dev
```

## Production foundations

The current experience deliberately stores projects in browser local storage so it works as a static deployment. Before public launch, connect:

- **Authentication:** Supabase Auth, Clerk, or Auth.js.
- **Projects, teams, and share permissions:** a database with row-level access controls (e.g. Supabase Postgres).
- **Live multiplayer editing:** Yjs + a WebSocket provider, Liveblocks, or Supabase Realtime.
- **User-generated preview security:** retain the sandboxed iframe and apply a restrictive Content Security Policy at the host.

Build with `npm run build`, then deploy `dist` to Cloudflare Pages or Vercel. `vercel.json` and `wrangler.jsonc` are included for each option.
