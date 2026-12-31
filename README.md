# FutureMend Initiative Website

Responsive website for **FutureMend Initiative** — *Raising Minds. Restoring Hope. Mending Futures.* Built with React + Vite on the frontend and Node.js + Express on the backend.

## What's included

- **Home** — hero line, intro, impact stats, four focus areas (icon cards), Minds Beyond Limits campaign, milestones, "Get Involved" CTA, sign-off
- **About** — who we are, mission, vision, founder profile (Olatunbosun S. Olanrewaju), and the team photo grid
- **Programmes** — Minds Beyond Limits flagship campaign and timeline (MBL 3.0 and MBL 4.0), focus areas, outreach events, milestones
- **Gallery** — 17 official photographs in a responsive grid with a keyboard-friendly lightbox
- **Get Involved / Contact** — volunteer / partner / contact form with server-side validation and spam protection, official email and social links

Content lives in JSON files under `server/content/` so it can be updated without touching code.

> **Content accuracy:** Brand copy, stats, founder details, campaign timeline and milestones come from the official content supplied by FutureMend Initiative. No names, roles, captions, contact details or other facts have been invented; details not yet supplied (team roles, photo captions, phone, location) are simply omitted. See "Completing the content" below.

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
npm test             # API validation, spam protection, rate limiting, content endpoints
npm run test:browser # Real Chrome checks at 1366x900, 768x1024, and 390x844 (requires local Chrome)
```

`test:browser` uses `playwright-core` with your installed Chrome (`CHROME_PATH` overrides the default path). It checks every route for broken images, horizontal overflow, hero layout and count-up stats, sticky/responsive navigation, gallery lightbox keyboard controls, form validation and submission, and console errors.

## Environment variables (`.env`)

Copy `.env.example` to `.env` and fill in real values. `.env` is gitignored — never commit secrets.

| Variable | Purpose |
|---|---|
| `PORT` | Express port (default `3001`) |
| `CONTACT_EMAIL` | Destination for contact form submissions (use `futuremendinitiative@gmail.com` or another inbox) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | SMTP transport (e.g. Resend, Postmark, Gmail). `SMTP_SECURE` defaults to `true` on port 465, `false` otherwise. |
| `TURNSTILE_SECRET_KEY` | Enables Cloudflare Turnstile verification on the API |
| `VITE_TURNSTILE_SITE_KEY` | Enables the Turnstile widget in the React form (must be set alongside the secret) |
| `TRUST_PROXY` | Set to `1` when deployed behind a reverse proxy so rate limiting uses the real client IP |

**Gmail App Password setup:** Turn on 2-Step Verification in your Google Account, then go to Google Account → Security → 2-Step Verification → App passwords and create a 16-character password for Mail. Use it as `SMTP_PASS` (never your normal Google password). Example settings:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=youraddress@gmail.com
SMTP_PASS=your16characterapppassword
SMTP_FROM=youraddress@gmail.com
CONTACT_EMAIL=youraddress@gmail.com
```

Test with your own address as `CONTACT_EMAIL` first, then change it to `futuremendinitiative@gmail.com` once approved. Never commit `.env`, share the app password, or paste it into screenshots/chat. `.env` is gitignored; only `.env.example` is tracked.

**Development fallback:** If `SMTP_HOST` is not set and `NODE_ENV` is not `production`, submissions are logged to the server console (`[contact:dev-log]`) and the API returns `200 { ok: true, deliveryMode: "development-log" }`. In production, missing SMTP configuration returns `503` with a clear message.

## Contact form protection

- Server-side validation: name (2–100), email format, interest (`volunteer` | `partnership` | `contact` | `general`), message (10–2000)
- Hidden honeypot field (`website`)
- Minimum 2-second and maximum 2-hour form session window (`startedAt`)
- Link-stuffing check in the message
- IP rate limit: 5 submissions / 15 minutes (`express-rate-limit`)
- Optional Cloudflare Turnstile verification when keys are configured

## Updating content

Edit the JSON files in `server/content/`:

| File | Controls |
|---|---|
| `site.json` | Tagline, hero line, intro, mission, vision, who we are, stats, focus areas, milestones, email, social links |
| `team.json` | Founder profile and the four team member entries |
| `programmes.json` | Minds Beyond Limits campaign, timeline, outreach events, milestones |
| `gallery.json` | Photo paths, alt text, captions, categories |

When running via Express (`npm start`), JSON edits take effect on refresh — no rebuild needed. On Vercel or a purely static deployment, edits are bundled at build time, so push to `main` (or rebuild) to publish them.

### Images

Official images live in `client/public/images/`:

| Files | Usage |
|---|---|
| `logo-instagram-avatar.jpg` | Temporary logo/favicon (replace with official logo when ready) |
| `founder.png` | Founder portrait (from `CEO Pic.png`) |
| `team-1.png` – `team-4.png` | Team member photographs (from `Team.png`, `team2.png`, `team3.png`, `team4.png`) |
| `event.png`, `student.png` | Campaign and outreach photographs (from `event.png`, `student.png`) |
| `gallery-02.png` – `gallery-16.jpeg` | Gallery photographs (from `image1.png`, `image2.png`, `image3.png`, `image5.png`, `st.png` – `st9.png`, and the WhatsApp photo) |
| `hero-pattern.svg` | Original decorative dot/diamond pattern used on the shared page hero background |

To add or replace photos:

1. Put your images in `client/public/images/`.
2. Update `src`, `alt`, and `caption` in `server/content/gallery.json` (and `image`/`imageAlt` in `programmes.json` or `team.json` if relevant).
3. Replace `logo-instagram-avatar.jpg` with the official logo and update `client/index.html`, `Navbar.jsx`, and `Footer.jsx` if the filename changes.

### Adding more content later

Optional details can be added whenever they are ready:

- Names and roles of the four team members shown in `team.json`
- Official logo and brand guide
- Phone number and physical location
- Event descriptions for MBL 3.0 and MBL 4.0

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
├── api/                 # Vercel serverless entry for the Express app
├── client/              # React + Vite app
│   ├── index.html
│   ├── public/images/   # Official logo, founder, team, event and gallery photos
│   └── src/
│       ├── components/  # Navbar, Footer, Reveal, CountUp, PageHeader, Lightbox, Icon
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

Colours were originally sampled from the `@futuremend_initiative` profile image and post graphics: navy `#144161`, warm gold `#E0A230`, soft sand `#EBD3A9`, warm cream `#F7F4ED`, ink `#1E2B33`, muted slate `#5C6B73`, and burgundy `#622928`. All text/background combinations used meet WCAG AA contrast. Animations respect `prefers-reduced-motion`.

### External assets and licences

All photographs on the site are official FutureMend Initiative images stored locally in `client/public/images/`; no stock photography is used. `hero-pattern.svg` is an original locally created decorative pattern. The only external resources are two fonts loaded from Google Fonts (`client/index.html`), both free for commercial use under the **SIL Open Font License 1.1**:

| Asset | Source | Licence |
|---|---|---|
| DM Serif Display | https://fonts.google.com/specimen/DM+Serif+Display | SIL Open Font License 1.1 (https://openfontlicense.org/) |
| DM Sans | https://fonts.google.com/specimen/DM+Sans | SIL Open Font License 1.1 (https://openfontlicense.org/) |

The "Watch Our Story" hero button is intentionally hidden until an official video is available.
