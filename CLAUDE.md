# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A website for **Future Talents Academy** — a real football academy in Damac Hills, Dubai, coaching players aged 4–18 — built by two developers against a hard deadline of **2026-08-04** (kickoff 2026-07-16). Mohamed leads backend/full-stack; a teammate leads frontend/design. A static HTML/CSS prototype existed and the client approved its direction; this project turns it into a working application. The client has real content ready (logo, coach photos and bios, program info, sponsor logos), so avoid building around placeholder assumptions — the placeholders currently in the code are stand-ins for assets the client is delivering.

This repo (`FTA-TheProject/`) is the **execution room** — all code and build output lives here. Broad planning and reference material live in a **sibling folder, `../FTA-Docs/`**, which is not part of this repo. Do not write code into `../FTA-Docs/`.

Scope: public pages (Home, About, Contact, Programs, Coaches, Sponsors), a registration/enrollment form, an admin dashboard for managing Programs/Coaches/Sponsors/Registrations, and online payments. English only — no i18n or RTL.

## Planning & design docs — read before building

Three levels of authority, most-specific-wins:

- **`../FTA-Docs/source.md`** — the overall brief: full scope, stack rationale, team split, risks, deployment. Read it before planning any work. It is *broader but older* than the two docs below, and some of its "open questions" are now answered here — trust the code and the in-repo docs over it, and update it there when decisions change.
- **`PRODUCT.md`** (in this repo) — the product spec for the **admin dashboard**: who the users are, what it's for, its brand register. Authoritative for dashboard product decisions.
- **`DESIGN.md`** (in this repo) — the design system for the **admin dashboard**: palette, type, elevation, and per-component rules, all derived from the public site's tokens. Its YAML frontmatter holds the canonical tokens. Follow it when building any dashboard UI.

`.impeccable/` holds machine-generated design-system artifacts (`design.json` is the token/component export behind `DESIGN.md`; `live/config.json` points the tooling at `frontend/src/app/layout.tsx`). Treat these as generated — don't hand-edit them.

## Commands

All work happens in `frontend/`; there is no root-level package.json.

```bash
cd frontend
npm run dev     # dev server on http://localhost:3000 (Next 16 uses Turbopack by default)
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint (flat config: eslint-config-next core-web-vitals + typescript)
```

No test framework is installed, so there is no test suite or single-test command. Typechecking runs through `npm run build` — `tsconfig.json` sets `noEmit`, so there is no separate `tsc` step.

## Next.js 16 — read the bundled docs first

`frontend/CLAUDE.md` imports `frontend/AGENTS.md`, whose rule matters more than it looks: this is Next.js 16.2, which has breaking changes against the APIs and conventions in training data. Read the relevant guide under `frontend/node_modules/next/dist/docs/` (`01-app/` covers the App Router) before writing Next.js code, and honor deprecation notices there over remembered patterns.

## Architecture

**Full-stack Next.js — one app, no separate Express server.** This was decided on 2026-07-16 and supersedes an earlier MERN (React+Vite + Express) recommendation. UI and API live together in `frontend/`: Route Handlers under `src/app/api/`, Mongoose called directly from server-side code.

Two consequences of that history are easy to trip over:

- **There is no `backend/` folder.** The abandoned Vite+Express plan left an empty one; it has been removed. Do not recreate it or add an Express API without the user explicitly reopening the stack decision — the backend lives in `frontend/` (Route Handlers under `src/app/api/`, Mongoose models in `src/models/`, `src/lib/mongodb.ts`).
- **The setup guides in `../FTA-Docs/docs/setup-guides/` are mostly historical.** Only `source/nextjs-stack-installation.txt` matches the live stack. The rest describe the abandoned MERN path and will actively contradict this file. The `pdf/` copies are generated from `source/*.txt` — edit the text sources, never the PDFs.

Current shape: App Router with `src/`, `@/*` aliased to `./src/*`, Tailwind CSS v4 (via `@import "tailwindcss"` in `src/app/globals.css` and `postcss.config.mjs` — there is no `tailwind.config`). `next.config.ts` pins the Turbopack root to `frontend/`.

Planned per `source.md`: MongoDB Atlas (free M0) + Mongoose, JWT + bcrypt with roles, Cloudinary for media uploads.

## Current state of the code

**The public marketing homepage is built; nothing server-side exists yet.** No API routes, no Mongoose, no auth — the app is presentation-only so far.

- **`src/app/page.tsx`** — the whole public site as one long single-page layout: hero, marquee ticker, About, Programs, Coaches, Facilities, Gallery, testimonials, contact CTA, footer. Navigation is in-page anchors (`#home`, `#about`, …), not separate routes. Real academy content is inline (programs, contact details, Dubai venue); coach names, gallery images, testimonials, and section photos are placeholders (`MediaPlaceholder`, bracketed `[ … ]` copy) awaiting client assets.
- **`src/components/academy-header.tsx`** — the sticky header, a `"use client"` component (mobile menu state, Escape-to-close, scroll lock). Shared components live under `src/components/`.
- **Fonts:** local **Manrope** (body/data) and **Oswald** (display, via the `.font-display` class) woff2 files in `src/app/fonts/`, wired as CSS variables in `src/app/layout.tsx`. **Not Geist.**
- **`src/app/globals.css`** — Tailwind v4 plus the site's design tokens: charcoal background `#0e0d0c`, cream foreground `#f7f5f0`, gold accent `#cda45a`, exposed to Tailwind via `@theme inline`. Also holds hand-written utility/component classes (`.button*`, `.hero-*`, `.placeholder-*`, `.social-link`, the marquee `.ticker-track`, grid helpers). The dashboard's design tokens in `DESIGN.md` are derived from these exact hex values — keep them in sync.

## Admin dashboard — the current work

The active branch is `feature/admin-dashboard`. The dashboard is **fully spec'd but not yet built in code** — see `PRODUCT.md` and `DESIGN.md`. Key product decisions already locked (these supersede the matching "open questions" in `source.md`):

- **Exactly two users**, both with identical complete access: the academy owner and the head coach. "Position" is a label for identification only — never a permission tier. No third-party staff access.
- **No parent/player-facing surface and no parent accounts in this version** — the dashboard is a private operational workspace, not a second marketing site.
- It borrows the public site's identity (gold/charcoal/cream, Oswald+Manrope) but in a quiet, dense, work-first register: light workspace canvas, dark sidebar, gold reserved for focus/active-nav/primary-action only, status communicated by color **and** text.

## Database (planned, not yet installed)

Mongoose is not in `package.json` yet. When adding it, `../FTA-Docs/docs/setup-guides/source/nextjs-stack-installation.txt` specifies the intended shape:

- Connection helper at `src/lib/mongodb.ts`, caching the connection *and* the in-flight promise on `globalThis` so dev-mode hot reload doesn't open a connection per request.
- `MONGODB_URI` in `frontend/.env.local`, never prefixed `NEXT_PUBLIC_` — that prefix ships the value to the browser.
- **Mongoose does not run on the Edge runtime.** Any Route Handler or Server Component touching the database must declare `export const runtime = "nodejs"`.
- Health check at `src/app/api/health/route.ts` is the smoke test for database wiring.

Draft models: `Program`, `Coach`, `Sponsor`, `Registration`, `Payment`, `User`. Treat them as provisional — several depend on unanswered client questions (see below).

## Open client questions that still block real work

Two of `source.md`'s original six are resolved (above: no parent accounts, two equal admins). These remain open and change the data model or auth scope, so flag them rather than guessing an answer into the schema:

- The client's "bank link" for payments — provider unknown, and whether it supports webhooks/API confirmation or is a static link needing manual admin reconciliation. **Treat payment integration as provisional.**
- Registration form fields (DOB, medical info, emergency contact, consent).
- Whether Hostinger's plan supports Node.js — see Deployment.
- Rough counts of programs/coaches/sponsors at launch (affects whether lists need pagination/search).

## Deployment

The client owns a domain on Hostinger. **Confirmed 2026-07-20: Hostinger's plan supports Node.js app hosting**, via hPanel's Node.js App Manager — a persistent Node process (not serverless), similar in shape to Render. The whole application deploys there directly: `npm run build` then `npm run start`, env vars set in the panel, domain pointed at the app. No separate Vercel/Render host is needed. Full deploy walkthrough: `../FTA-Docs/backend-plan/source/backend-plan.md`, Section 14. Some panel-specific details (exact build/start command fields, HTTPS provisioning) still need confirming once actually inside hPanel — that section flags what to double-check.

## Repository state

One git repository, rooted at `FTA-TheProject/`, tracking the whole project — `frontend/` and the root docs (`CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, `.impeccable/`). The earlier nested repo inside `frontend/` has been resolved; there is no `frontend/.git`. The root `.gitignore` covers `.DS_Store`, `node_modules/`, build output, `.env*`, logs, and key material. Work happens directly on `main` now — the earlier `feature/admin-dashboard` and `feature/public-redesign` branches were consolidated into it and deleted.
