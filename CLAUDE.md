# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A website for a real football academy client, built by two developers against a hard deadline of **2026-08-04** (kickoff 2026-07-16). Mohamed leads backend/full-stack; a teammate leads frontend/design. A static HTML/CSS prototype exists and the client approved its direction — this project turns it into a working application. The client has real content ready (logo, coach photos and bios, program info, sponsor logos), so avoid building around placeholder assumptions.

This repo (`FTA-TheProject/`) is the **execution room** — all code and build output lives here. Planning and reference material live in a **sibling folder, `../FTA-Docs/`**, which is not part of this repo. Do not write code into `../FTA-Docs/`.

**`../FTA-Docs/source.md` is the authoritative brief** — scope, client decisions, open questions, team split, risks. Read it before planning any work, and update it there when decisions change. This file covers how to work in the code; `source.md` covers what is being built and why.

Scope: public pages (Home, About, Contact, Programs, Coaches, Sponsors), a registration/enrollment form, an admin dashboard for managing Programs/Coaches/Sponsors/Registrations, and online payments. English only — no i18n or RTL.

## Commands

All work happens in `frontend/`; there is no root-level package.json.

```bash
cd frontend
npm run dev     # Turbopack dev server on http://localhost:3000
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

- **`backend/` is an empty leftover** from the abandoned Vite+Express plan. Do not populate it. Do not add an Express API without the user explicitly reopening the stack decision.
- **The setup guides in `../FTA-Docs/docs/setup-guides/` are mostly historical.** Only `source/nextjs-stack-installation.txt` matches the live stack. The rest (`00-start-here.txt`, `03-express-backend.txt`, `04-react-vite-frontend.txt`, their PDFs, and that folder's `README.md`) describe the abandoned MERN path and will actively contradict this file. The `pdf/` copies are generated from `source/*.txt` — edit the text sources, never the PDFs.

Current shape: App Router with `src/`, `@/*` aliased to `./src/*`, Tailwind CSS v4 (via `@import "tailwindcss"` in `src/app/globals.css` and `postcss.config.mjs` — there is no `tailwind.config`), Geist fonts as CSS variables in `src/app/layout.tsx`. Everything under `src/app/` is still stock create-next-app output.

Planned per `source.md`: MongoDB Atlas (free M0) + Mongoose, JWT + bcrypt with roles (admin / parent), Cloudinary for media uploads.

## Database (planned, not yet installed)

Mongoose is not in `package.json` yet. When adding it, `../FTA-Docs/docs/setup-guides/source/nextjs-stack-installation.txt` specifies the intended shape:

- Connection helper at `src/lib/mongodb.ts`, caching the connection *and* the in-flight promise on `globalThis` so dev-mode hot reload doesn't open a connection per request.
- `MONGODB_URI` in `frontend/.env.local`, never prefixed `NEXT_PUBLIC_` — that prefix ships the value to the browser.
- **Mongoose does not run on the Edge runtime.** Any Route Handler or Server Component touching the database must declare `export const runtime = "nodejs"`.
- Health check at `src/app/api/health/route.ts` is the smoke test for database wiring.

Draft models: `Program`, `Coach`, `Sponsor`, `Registration`, `Payment`, `User`. Treat them as provisional — several depend on unanswered client questions (see below).

## Open client questions that block real work

`source.md` tracks six unresolved questions. These are not polish; they change the data model and auth scope, so flag them rather than guessing an answer into the schema:

- The client's "bank link" for payments — provider unknown, and whether it supports webhooks/API confirmation or is a static link needing manual admin reconciliation. **Treat payment integration as provisional.**
- Whether parents need real accounts (login + dashboard) or a one-time enrollment form suffices — this decides whether the `User` parent role and auth exist at all.
- Registration form fields (DOB, medical info, emergency contact, consent).
- Whether admin access is client-only or staff too, and whether roles are restricted.
- Whether Hostinger's plan supports Node.js — see Deployment.

## Deployment

The client owns a domain on Hostinger. Because the app is full-stack Next.js, it **cannot** be split into "static frontend on Hostinger + API elsewhere" the way a Vite+Express build could — Server Components and Route Handlers need a Node host. Expect to deploy to Vercel or Render and point the Hostinger domain there via DNS.

## Repository state

Git is initialized inside `frontend/` only (one commit, `Initial commit from Create Next App`); the project root is not a repository, so `source.md`, `CLAUDE.md`, and `docs/` are untracked. The installation guide expects `git init` at the root with a root `.gitignore` covering `.DS_Store`, `node_modules/`, `.next/`, `.env*.local`, and `*.log`. Resolving this needs the user's call — it means dealing with the nested repo in `frontend/`.
