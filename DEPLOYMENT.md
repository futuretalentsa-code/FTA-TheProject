# Deploying for online testing (Vercel / Render)

This is for **test deployments only**. The client's production home is still Hostinger's
Node.js App Manager (see `CLAUDE.md` → Deployment). Vercel and Render are staging URLs you
can hand to the client and your teammate before that.

## The admin dashboard needs no separate hosting

It is not a second app. `/admin/*` is part of the same Next.js application as the public
site — same `frontend/` folder, same build, same server process, same database. Deploying
the app deploys the dashboard with it, reachable at `https://<your-domain>/admin`.

The only two things it needs beyond the public site:

1. `JWT_SECRET` set on the host (the session cookie is signed with it).
2. The two admin accounts existing in the database — created by `npm run seed`, which you
   run **once, from your own machine**, against the same Atlas cluster the deployment uses.
   There is no need to run it on the host.

Because `src/proxy.ts` gates `/admin/*` at the edge, an unseeded or misconfigured
deployment fails closed — you get bounced to `/admin/login` rather than exposing anything.

---

## Before either host

### 1. Open Atlas to the host's IPs

Neither Vercel nor Render gives you fixed outbound IPs on their free plans, so an
IP-restricted cluster will refuse every connection from them. In Atlas →
**Network Access** → **Add IP Address** → **Allow access from anywhere** (`0.0.0.0/0`).

This is safe enough for a test cluster because the connection string still carries a
username and password — but it *is* a real loosening. Do not carry it into production
without revisiting it.

If you skip this, the symptom is not a build failure. The build succeeds and every page
that touches the DB 500s at runtime with a `MongooseServerSelectionError` timeout.

### 2. Generate a production `JWT_SECRET`

Do not reuse your local one.

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

### 3. Push the branch you want deployed

Both hosts build from GitHub (`AUmohamed/FTA-TheProject`). Work is currently on `motions`;
deploy from whichever branch you want live and set that as the host's production branch.

---

## Vercel

### The two errors you are almost certainly hitting

**Error 1 — the root directory.** The repository root has no `package.json`; the app is in
`frontend/`. Vercel's default is the repo root, so it fails before it starts, usually with
`No Next.js version detected` or `Couldn't find any pages or app directory`.

> Project → **Settings** → **Build & Deployment** → **Root Directory** → set to `frontend`
> → Save, then redeploy.

Set this when you first import the project and it never comes up again.

**Error 2 — missing environment variables at build time.** This one is easy to misread as
a code bug. Reproduced locally:

```
Collecting page data ...
Error: MONGODB_URI is not configured
> Build error occurred
Error: Failed to collect page data for /api/auth/change-password
```

`src/lib/mongodb.ts` throws **at module import**, not on first query. Next imports every
route module during the "Collecting page data" step of the build, so a missing
`MONGODB_URI` kills the build outright rather than degrading at runtime. That is
deliberate — it surfaces a misconfigured deploy immediately instead of at 2am — but it
means the variables must exist *before your first deploy*, not after it.

> Project → **Settings** → **Environment Variables** → add all three, ticked for
> **Production**, **Preview** and **Development**:
>
> | Key | Value |
> |---|---|
> | `MONGODB_URI` | your Atlas connection string, including the DB name |
> | `JWT_SECRET` | the value generated above |
> | `SEED_ADMIN_PASSWORD` | any placeholder — only `npm run seed` reads it, and that runs locally |
>
> Then **Deployments** → ⋯ on the latest → **Redeploy**. Adding a variable does not
> rebuild on its own.

Keys must not be prefixed `NEXT_PUBLIC_` — that would ship your database credentials to
the browser.

`frontend/.env.example` lists the same three keys with placeholder values, as the record
of what a new environment needs.

### Import checklist

1. **Add New → Project** → import `AUmohamed/FTA-TheProject`.
2. Framework preset: **Next.js** (auto-detected once the root directory is right).
3. **Root Directory: `frontend`.**
4. Add the three environment variables.
5. Deploy.

Leave Build and Install Command on their defaults — `next build` and `npm install` are
correct here. `next.config.ts` pins the Turbopack root to `frontend/`, which is consistent
with the root-directory setting.

### What to know about Vercel specifically

- It runs the app **serverless**, not as `next start`. Each function instance opens its own
  Mongoose connection. `src/lib/mongodb.ts` caches on `globalThis`, so warm invocations
  reuse it, but cold starts will churn connections. On Atlas M0 (500-connection cap) this
  is fine for testing; it is one of the reasons production is going to a single persistent
  Node process on Hostinger instead.
- Vercel's Hobby plan prohibits commercial use. A staging URL you and the client look at is
  fine; running the academy's live site on it is not.
- Preview deployments get their own URL per branch and share the same database. Two people
  testing on two preview URLs are writing to the same registrations collection.

---

## Render

Render matches production more closely than Vercel does — a persistent Node process
running `npm run start`, which is exactly the Hostinger shape.

### Option A — the blueprint (recommended)

`render.yaml` is committed at the repo root with the root directory, build/start commands,
Node version and health check already set.

1. Render dashboard → **New** → **Blueprint**.
2. Connect the repo and pick the branch.
3. Render reads `render.yaml` and prompts for the three secrets (they are marked
   `sync: false`, so they are never stored in git).
4. **Apply**.

### Option B — manual web service

If you would rather click through it: **New** → **Web Service** → connect the repo, then

| Field | Value |
|---|---|
| Language / Runtime | Node |
| Root Directory | `frontend` |
| Build Command | `npm ci && npm run build` |
| Start Command | `npm run start` |
| Instance Type | Free |
| Health Check Path | `/api/health` |

and add `MONGODB_URI`, `JWT_SECRET`, `SEED_ADMIN_PASSWORD` plus `NODE_VERSION` = `22`
under **Environment**.

The same root-directory and env-var rules from the Vercel section apply verbatim — same
build, same failure modes, different panel.

### What to know about Render specifically

- **Free instances sleep after ~15 minutes idle.** The first request after that takes
  30–60 seconds while the process boots. Warn the client before sending them the link, or
  hit the URL yourself a minute beforehand.
- The health check at `/api/health` connects to the DB, so a deploy will **fail to go live**
  if Atlas is unreachable. That is the intended behaviour — a green deploy means the
  database is genuinely wired up — but if a deploy hangs on "in progress" and then rolls
  back, check Network Access before you check your code.
- `next start` reads Render's injected `PORT` and binds `0.0.0.0` automatically. Do not
  hardcode a port.
- Free instances have 512 MB RAM. If a build or boot gets OOM-killed, the fix is
  `output: "standalone"` in `next.config.ts` with the start command pointed at
  `.next/standalone/server.js`. Not needed at the app's current size.

---

## After the first successful deploy

### 1. Verify the stack, bottom-up

```bash
curl https://<your-deployment>/api/health
# {"status":"ok","database":"connected"}
```

If that is green, the DB is reachable and the rest is application-level.

### 2. Create the admin accounts (once per database)

From your own machine, with `frontend/.env.local` pointing at the **same** Atlas cluster
the deployment uses:

```bash
cd frontend
npm run seed
```

Re-running is safe — existing emails are skipped, not overwritten. If your local
`.env.local` points at a different cluster than the deployed one, you will seed the wrong
database and the deployed login will reject correct credentials.

### 3. Walk the app

- `/` and each public route render.
- `/book-trial` submits → row appears in `/admin/registrations`.
- `/contact` submits → row appears in `/admin/messages`.
- `/admin` redirects to `/admin/login` when signed out.
- Log in with a seeded account → forced password change → dashboard.
- Editing **Settings** or **Sponsors** changes the public site (Programs and Coaches are
  still hardcoded until the client's photos arrive).

### 4. Expect to log in again, often

`SESSION_IDLE` is 3 minutes, refreshed by a 50-second heartbeat while a dashboard tab is
open. Closing the tab logs you out within 3 minutes, by design. On Render's free tier a
sleeping instance means the heartbeat's `/api/auth/refresh` call fails, so you will be
logged out after a sleep too. Neither is a bug; both make the dashboard feel abrupt on a
test deployment. Do not "fix" it by lengthening the session — the behaviour is a locked
product decision (`CLAUDE.md` → Auth).

---

## Quick error → cause table

| What you see | Where | Cause |
|---|---|---|
| `No Next.js version detected` | build | Root Directory not set to `frontend` |
| `Failed to collect page data for /api/...` + `MONGODB_URI is not configured` | build | Env vars missing, or added after the build ran |
| `MongooseServerSelectionError` / timeouts on every page | runtime | Atlas Network Access does not allow `0.0.0.0/0` |
| Login rejects a correct password | runtime | `npm run seed` never ran, or ran against a different cluster |
| Logged out constantly | runtime | Expected — see above |
| Deploy rolls back, health check never passes | Render | `/api/health` cannot reach Atlas |
| `Can't resolve 'tls'` | build | A `"use client"` file imported `src/lib/*-data.ts`; pass server constants as props |
