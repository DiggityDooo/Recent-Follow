# Recentr

> See any public Instagram account's most recent followers and recently-followed accounts — instantly, anonymously, no login.

Recentr is an independent, design-forward reimagining of tools like
[justfollowed.com](https://www.justfollowed.com/). Type a public Instagram handle and it
surfaces the account's latest followers and the accounts they just started following,
newest-first — wrapped in a modern glassmorphism UI with a Spline 3D hero and Framer Motion
animations.

<p align="center"><em>Vite + React + Tailwind &nbsp;·&nbsp; Express + TypeScript &nbsp;·&nbsp; Spline 3D &nbsp;·&nbsp; Framer Motion</em></p>

---

## ✨ Features

- **Single-input lookup** — drop in any public username, get results in seconds.
- **Recent followers & following** — both sides of the relationship, sorted newest-first.
- **Freemium-style preview** — first five results free, the rest behind a blurred "unlock" teaser.
- **Anonymous by design** — no Instagram login, the searched account is never notified.
- **Rich UI** — Spline 3D hero (with a graceful animated fallback), aurora gradients,
  glassmorphism, staggered motion, skeleton loaders, animated FAQ.
- **Honest data labeling** — every result is tagged `Live` or `Demo` so you always know the source.

## 🧱 Project structure

```
.
├── client/   # Vite + React + TypeScript + Tailwind + Framer Motion + Spline
└── server/   # Express + TypeScript API (Instagram service + demo fallback + cache)
```

## 🚀 Getting started

```bash
npm install        # installs both workspaces
npm run dev        # client on http://localhost:5173, API on http://localhost:3001
```

The Vite dev server proxies `/api/*` to the Express server, so just open
**http://localhost:5173** and search.

Production build:

```bash
npm run build      # builds the client, typechecks the server
npm start          # runs the API, which also serves the built client
```

## 🔌 How the data works (important)

Recentr tries real Instagram data first, then falls back to realistic generated data:

1. **Public profile** (name, avatar, follower counts, public/private flag) is fetched from
   Instagram's public `web_profile_info` endpoint — no authentication required.
2. **Follower / following lists** are *not* available anonymously. Those endpoints require a
   logged-in Instagram **session cookie**. Provide one to enable live lists:

   ```bash
   IG_SESSIONID=your_session_cookie npm run dev
   ```

3. **Without a session** — or when Instagram rate-limits/blocks the request (common from
   datacenter IPs) — the server returns **deterministic demo data** seeded by the username, so
   the experience is always complete. Demo results are clearly labeled in the UI.

> ⚠️ **Terms of Service:** programmatically accessing Instagram follower lists can violate
> Instagram's Terms of Service. Recentr is a demonstration project. Supplying a session cookie
> and scraping real data is done **at your own risk**. Recentr is not affiliated with Instagram
> or Meta.

## 🎨 Customization

- **Spline scene** — swap the scene URL in `client/src/components/SplineScene.tsx`
  (`SCENE_URL`). If the scene can't load, an animated glass-orb fallback renders automatically.
- **Theme tokens** — colors, gradients, and animations live in `client/tailwind.config.js`
  and `client/src/index.css`.
- **Demo data** — name pools and generation logic live in `server/src/services/mock.ts`.

## 🧩 Tech

| Layer    | Stack |
|----------|-------|
| Frontend | React 18, Vite 6, Tailwind CSS 3, Framer Motion, `@splinetool/react-spline`, lucide-react |
| Backend  | Node 22, Express, TypeScript, in-memory TTL cache |

## 📦 API

`GET /api/lookup?username=<handle>` → `{ profile, followers[], following[], source: "live" | "demo", private? }`
