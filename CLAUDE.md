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

Current shape: App Router with `src/`, `@/*` aliased to `./src/*`, Tailwind CSS v4 (via `@import "tailwindcss"` in `src/app/globals.css` and `postcss.config.mjs`; a `tailwind.config.ts` defines the custom `fta-*` color tokens the public site's utility classes use). `next.config.ts` pins the Turbopack root to `frontend/`.

Planned per `source.md`: MongoDB Atlas (free M0) + Mongoose, JWT + bcrypt with roles, Cloudinary for media uploads.

## Current state — built and working

A working full-stack product on `main`: the public site and the admin dashboard are both built and wired to MongoDB. (Two devs: Mohamed on backend/full-stack, Abdelbasset on the public frontend.)

**Public site** — redesigned dark/gold "broadcast" identity (Oswald + Manrope), now multi-route, not one page: `/` (home), `/about`, `/staff`, `/schedule`, `/partners`, `/book-trial`. Shared shell + section components live under `src/app/components/` (`shell.tsx`, `header.tsx`, `hero.tsx`, `footer.tsx`, `content.ts`, …); all public styling is scoped under `[data-proto]` (`components/prototype.css`). Client pages that need DB data use a thin server `page.tsx` wrapper that fetches and passes it down. (The old single-page `src/app/page.tsx` and `src/components/academy-header.tsx` are gone.)

**Admin dashboard** (`/admin/*`) — built, on the `DESIGN.md` workspace theme, scoped under `[data-admin]` (`admin/admin.css`). Route group `admin/(app)/` = the shell (sidebar + topbar) + pages: Overview, Registrations (list → detail with status changes + notes), and content management for **Programs, Coaches, Sponsors, Settings** (each list/create/edit/delete). Login + forced first-login password change sit outside the group. Mutations use **Next server actions** (auth-checked); reads query Mongoose directly in server components.

**Auth** — `src/proxy.ts` (Next 16's renamed `middleware`) gates `/admin/*`. Session = a `jose` JWT in an httpOnly cookie (`src/lib/session.ts`); `getSession()` in `src/lib/auth.ts`; bcrypt via `User`. Two admins are created by `npm run seed` (`scripts/seed-admins.ts`), identical full access.

**Registrations** — the public trial form POSTs to `/api/registrations` (validated) → `Registration` (status `new`) → dashboard triage.

**Public content ← DB** — `src/lib/public-content.ts` reads Settings/Sponsors (with a hardcoded fallback); `components/public-data.tsx` supplies them via context from the shell. Editing **Settings** (contact info; footer + site-wide) and **Sponsors** (partners page) in the dashboard updates the public site. **Programs and Coaches stay hardcoded** on the public site until the client delivers real photos.

## Product decisions (locked)

- **Exactly two admins** (owner + head coach), identical full access; "position" is a display label, never a permission tier. No third-party/parent accounts, no parent-facing surface.
- Registration form fields are **client-approved and final** — the `Registration` model mirrors the form exactly.
- Shared gold/charcoal/cream + Oswald+Manrope identity; the dashboard uses it in a quiet, work-first register (light canvas, dark sidebar, gold for focus/active/primary only).

## Database

MongoDB Atlas (free M0) + Mongoose, live. Helper `src/lib/mongodb.ts` caches the connection + in-flight promise on `globalThis`. Anything touching the DB declares `export const runtime = "nodejs"` (Mongoose isn't Edge-safe). Health check at `src/app/api/health/route.ts`.

`frontend/.env.local` (gitignored, never `NEXT_PUBLIC_`): `MONGODB_URI`, `JWT_SECRET`, `SEED_ADMIN_PASSWORD`. A new teammate needs their own copy **and** their IP added to Atlas → Network Access.

Models: `User`, `Registration`, `Counter` (sequential `REG-####` refs), `Program`, `Coach`, `Sponsor`, `Settings`. (`Payment` and `ActivityLog` were dropped as out-of-scope for now.)

## Still open / not built

- **Payments** — the client's "bank link" provider is still unknown (webhook vs static link). Not built.
- **Email notification** on new registrations — wanted, not built.
- **Deployment** — not deployed yet (see Deployment below).
- **Real client assets** (coach/sponsor photos, sponsor logos) — not delivered; public site uses stock/placeholders.

## Deployment

The client owns a domain on Hostinger. **Confirmed 2026-07-20: Hostinger's plan supports Node.js app hosting**, via hPanel's Node.js App Manager — a persistent Node process (not serverless), similar in shape to Render. The whole application deploys there directly: `npm run build` then `npm run start`, env vars set in the panel, domain pointed at the app. No separate Vercel/Render host is needed. Full deploy walkthrough: `../FTA-Docs/backend-plan/source/backend-plan.md`, Section 14. Some panel-specific details (exact build/start command fields, HTTPS provisioning) still need confirming once actually inside hPanel — that section flags what to double-check.

## Repository state

One git repository, rooted at `FTA-TheProject/`, tracking the whole project — `frontend/` and the root docs (`CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, `.impeccable/`). The earlier nested repo inside `frontend/` has been resolved; there is no `frontend/.git`. The root `.gitignore` covers `.DS_Store`, `node_modules/`, build output, `.env*`, logs, and key material. Work happens directly on `main` now — the earlier `feature/admin-dashboard` and `feature/public-redesign` branches were consolidated into it and deleted.
