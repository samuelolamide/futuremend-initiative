# FutureMend Initiative Website

Responsive website for **FutureMend Initiative** (`@futuremend_initiative`), built with React + Vite on the frontend and Node.js + Express on the backend.

## What's included

- **Home** — hero, verified mission, Instagram highlights and recent activity, "Get Involved" CTA
- **About** — story, mission, vision, team
- **Programmes** — initiatives, events, and a verified record of recent Instagram activity
- **Gallery** — 12 photos from the public Instagram feed with accessible image descriptions, captions, and a keyboard-friendly lightbox
- **Get Involved / Contact** — volunteer & partnership form with server-side validation and spam protection, plus social links

Content lives in JSON files under `server/content/` so it can be updated without touching code.

> **Content accuracy:** Nothing has been invented. Facts come from the public Instagram profile `@futuremend_initiative` (bio, highlight titles, post dates, and Instagram's own image descriptions). Official programme details, story, vision, team, testimonials, statistics, partners, contact details, and post captions are marked `[TO BE CONFIRMED]`. See "Completing the content" below.

## Requirements

- Node.js 18+ (tested on Node 22)
- npm

## Run locally

```bash
npm install
cp .env.example .env   # optional for local development
npm run dev
```

- Frontend: http://localhost:5173 (Vite proxies `/api` to the Express server)
- API: http://localhost:3001

To build and run as a single production-style server:

```bash
npm run build
npm start
```

Then open http://localhost:3001 — Express serves `dist/` and the API from the same origin.

## Tests

```bash
npm test            # API validation, spam protection, rate limiting, content endpoints
npm run test:browser # Real Chrome checks at 1440x900 and 390x844 (requires local Chrome)
```

`test:browser` uses `playwright-core` with your installed Chrome (`CHROME_PATH` overrides the default path). It checks every route for horizontal overflow, mobile navigation, gallery lightbox keyboard controls, form validation and submission, and console errors.

## Environment variables (`.env`)

Copy `.env.example` to `.env` and fill in real values. `.env` is gitignored — never commit secrets.

| Variable | Purpose |
|---|---|
| `PORT` | Express port (default `3001`) |
| `CONTACT_EMAIL` | Destination for contact form submissions |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | SMTP transport (e.g. Resend, Postmark, Gmail) |
| `TURNSTILE_SECRET_KEY` | Enables Cloudflare Turnstile verification on the API |
| `VITE_TURNSTILE_SITE_KEY` | Enables the Turnstile widget in the React form (must be set alongside the secret) |
| `TRUST_PROXY` | Set to `1` when deployed behind a reverse proxy so rate limiting uses the real client IP |

**Development fallback:** If `SMTP_HOST` is not set and `NODE_ENV` is not `production`, submissions are logged to the server console (`[contact:dev-log]`) and the API returns `200 { ok: true, deliveryMode: "development-log" }`. In production, missing SMTP configuration returns `503` with a clear message.

## Contact form protection

- Server-side validation: name (2–100), email format, interest (`volunteer` | `partnership` | `general`), message (10–2000)
- Hidden honeypot field (`website`)
- Minimum 2-second and maximum 2-hour form session window (`startedAt`)
- Link-stuffing check in the message
- IP rate limit: 5 submissions / 15 minutes (`express-rate-limit`)
- Optional Cloudflare Turnstile verification when keys are configured

## Updating content

Edit the JSON files in `server/content/`:

| File | Controls |
|---|---|
| `site.json` | Name, mission, vision, story, social links, Instagram highlight titles, contact placeholders |
| `team.json` | Team member entries (currently empty with a `[TO BE CONFIRMED]` marker) |
| `programmes.json` | Initiatives, events, and verified Instagram activity |
| `gallery.json` | Photo paths, alt text, captions, dates, Instagram post links |

When running via Express (`npm start`), JSON edits take effect on refresh — no rebuild needed. For a purely static deployment, Vite bundles these files at build time, so rebuild after editing.

### Images

Photos currently in `client/public/images/` are local copies of public posts from `@futuremend_initiative` (downloaded once so the site does not rely on expiring Instagram CDN links). To replace them with official brand assets:

1. Put your images in `client/public/images/`.
2. Update the `src`, `alt`, and `caption` fields in `server/content/gallery.json`.
3. Replace `logo-instagram-avatar.jpg` with the official logo and update `client/index.html`, `Navbar.jsx`, and `Footer.jsx` if the filename changes.

### Completing the content

To remove the `[TO BE CONFIRMED]` markers, provide:

- Official logo, brand guide, and event photos with captions
- Founding story, written mission and vision statements
- Team names, roles, and photos
- Programme and event names, descriptions, dates, and locations
- Contact email, phone, location, and the second link in the Instagram bio
- Any statistics, testimonials, or partners you want displayed

## Deploying

### Vercel (live deployment)

`vercel.json` builds the Vite frontend into `dist/` and routes `/api/*` to the Express app through the serverless function in `api/index.js`. The GitHub repository is connected for automatic deploys on push to `main`.

To deploy your own copy:

```bash
npm i -g vercel
vercel --prod
```

In the Vercel dashboard (Project → Settings → Environment Variables), set `CONTACT_EMAIL` and the `SMTP_*` variables to enable email delivery, plus `TURNSTILE_SECRET_KEY` and `VITE_TURNSTILE_SITE_KEY` if using Cloudflare Turnstile. `TRUST_PROXY=1` is set in `vercel.json`.

> **Serverless caveat:** `express-rate-limit` uses in-memory state, which resets per serverless instance. Enable Turnstile (or a distributed store such as Upstash) for strong spam protection on Vercel. Without SMTP configuration, `POST /api/contact` returns `503` with a clear configuration message.

### Single Node server (Render / Railway / Fly.io)

1. Build command: `npm install && npm run build`
2. Start command: `npm start`
3. Set `PORT` (the host provides it) and all `.env` variables in the platform dashboard.
4. Set `TRUST_PROXY=1` behind the platform's reverse proxy.
5. Set `NODE_ENV=production` and configure `SMTP_*` + `CONTACT_EMAIL` so the contact form can deliver mail.

## Project layout

```
├── client/              # React + Vite app
│   ├── index.html
│   ├── public/images/   # Logo and gallery photos
│   └── src/
│       ├── components/  # Navbar, Footer, Reveal, PageHeader, Placeholder, Lightbox
│       ├── pages/       # Home, About, Programmes, Gallery, GetInvolved
│       ├── lib/         # Content loader + contact API client
│       └── styles/      # Design tokens + global styles
├── server/
│   ├── content/         # Editable JSON content
│   ├── middleware/      # Contact validation
│   ├── services/        # Email delivery + Turnstile verification
│   ├── routes/          # Contact API
│   ├── app.js           # Express app factory
│   └── index.js         # Server entry
├── tests/               # API tests
├── scripts/             # Browser smoke test
└── dist/                # Production build (generated)
```

## Design notes

Colours were sampled programmatically from the `@futuremend_initiative` profile image and recent post graphics: navy `#144161`, warm gold `#E0A230`, soft sand `#EBD3A9`, warm cream `#F7F4ED`, ink `#1E2B33`, muted slate `#5C6B73`, and burgundy `#622928`. All text/background combinations used meet WCAG AA contrast. Animations respect `prefers-reduced-motion`.
