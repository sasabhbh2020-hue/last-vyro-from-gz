# VYRO Development — Premium Digital Studio Website

## Project Overview
- **Name**: VYRO Development
- **Goal**: A premium, dark, futuristic one-page website for VYRO's digital studio — showcasing a 3D rotating brand logo, selected work with scannable QR codes, services, process, and social/contact channels.
- **Style**: Dark charcoal + warm orange glow, glassmorphism cards, scroll-reveal micro-interactions, cursor glow, fully responsive.

## URLs
- **Local preview**: http://localhost:3000 (sandbox)
- **Production**: _to be added after Cloudflare Pages deploy_

## Currently Completed Features
- **Hero** — full-bleed uploaded background image, animated glow, large uppercase headline "WE BUILD DIGITAL EXPERIENCES.", sub-copy, two CTAs (`VIEW OUR WORK`, `START A PROJECT`).
- **3D Rotating Logo** — uploaded VYRO logo spins continuously on the Y-axis inside a glowing ring (pure CSS `@keyframes`, GPU-friendly, respects `prefers-reduced-motion`).
- **Selected Work** — 4 project cards, each showing the exact uploaded QR image, project name, category and a "SCAN TO VISIT" label. Clicking anywhere on the card (or the QR image) opens the project's real URL in a new tab:
  - GlobeVisa Online → https://globevisa-egy.lovable.app
  - Shawarma Hot → https://shawarma-hot.lovable.app
  - Fashion Bag Studio → https://fashion-bag-studio.lovable.app
  - Mazaq Hot → https://mazaq-hotttt.lovable.app/
- **Why VYRO?** — 3 highlight cards: Creative / Functional / Business-Focused.
- **Services** — 4 cards: Web Development, E-Commerce, UI/UX Design, Digital Systems.
- **Process** — DISCOVER → DESIGN → BUILD → LAUNCH horizontal track.
- **About** — single statement section about VYRO Development.
- **Connect (Let's Connect)** — 3 large social cards linking to TikTok, Instagram and WhatsApp (opens chat directly).
- **Contact CTA** — large closing section "HAVE A PROJECT IN MIND? LET'S BUILD IT." with WhatsApp + Email buttons.
- **Responsive** navigation with mobile hamburger menu, smooth scrolling, scroll-triggered reveal animations, sticky/blurred header on scroll.
- Basic **SEO** (title, meta description/keywords, Open Graph tags, favicon) and lightweight static-only architecture for fast edge performance.

## Functional Entry URIs
- `GET /` — renders the entire single-page site (all sections are anchor-linked: `#work`, `#services`, `#process`, `#why`, `#about`, `#connect`, `#contact`).
- `GET /static/*` — static assets (logo, hero background, QR codes, CSS, JS) served via `serveStatic` from `public/static`.

No backend APIs, forms, or databases are used — this is a fully static Hono/Cloudflare Pages site.

## Data Architecture
- **Data Models**: none (static content only; project list is a small in-code array in `src/index.tsx`).
- **Storage Services**: none — all assets are static files under `public/static/images/`.
- **Data Flow**: Hono serves a single server-rendered HTML page + static assets. No client-server data exchange beyond navigation.

## Assets
- `public/static/images/logo.png` — VYRO Development logo (used in header, hero 3D stage, footer, favicon).
- `public/static/images/hero-bg.jpg` — uploaded hero background image.
- `public/static/images/qr-globevisa-egy.png`
- `public/static/images/qr-shawarma-hot.png`
- `public/static/images/qr-fashion-bag-studio.png`
- `public/static/images/qr-mazaq-hotttt.png`

## User Guide
1. Land on the hero — the 3D VYRO logo rotates continuously.
2. Scroll or use the nav to jump to **Work**, **Services**, **Process**, **Why Vyro**, **About**, **Connect**, or **Contact**.
3. In **Selected Work**, click any QR image or project card to open the live project in a new tab.
4. In **Let's Connect**, click TikTok / Instagram / WhatsApp cards to open the respective profile or chat.
5. Use the final **Contact** section's WhatsApp/Email buttons to start a conversation.

## Features Not Yet Implemented
- No contact form (by design — only WhatsApp/Email direct links, per requirements).
- No CMS/backend — project list is static in code (easy to extend by adding to the `PROJECTS` array in `src/index.tsx`).

## Recommended Next Steps
- Deploy to Cloudflare Pages (see Deployment section).
- Optionally add a custom domain.
- If the project list grows, consider moving `PROJECTS` to a D1 table (not required for current scope).

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ Running locally in sandbox via PM2 + Wrangler — production deploy pending user request.
- **Tech Stack**: Hono + TypeScript + vanilla CSS/JS (no build-heavy frontend framework), CDN Font Awesome for icons.
- **Last Updated**: 2026-08-30
