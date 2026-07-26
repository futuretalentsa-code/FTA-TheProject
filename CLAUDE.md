# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A website for **Future Talents Academy** — a real football academy in Damac Hills, Dubai, coaching players aged 4–18 — built by two developers against a hard deadline of **2026-08-04** (kickoff 2026-07-16). Mohamed leads backend/full-stack; a teammate leads frontend/design. A static HTML/CSS prototype existed and the client approved its direction; this project turns it into a working application. The client has real content ready (logo, coach photos and bios, program info, sponsor logos), so avoid building around placeholder assumptions — the placeholders currently in the code are stand-ins for assets the client is delivering.

This repo (`FTA-TheProject/`) is the **execution room** — all code and build output lives here. Broad planning and reference material live in a **sibling folder, `../FTA-Docs/`**, which is not part of this repo. Do not write code into `../FTA-Docs/`.

Scope: public pages (Home, About, Contact, Programs, Coaches, Sponsors), a registration/enrollment form, an admin dashboard for managing Programs/Coaches/Sponsors/Registrations/Messages, and online payments. English only — no i18n or RTL.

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

**Testing on a real phone goes through an ngrok tunnel, and that needs `allowedDevOrigins`.** Next 16 blocks cross-origin requests to `/_next/` dev resources by default, so from an ngrok host the client bundle is refused: the server-rendered HTML paints perfectly and then *nothing hydrates*, leaving every React-driven control dead while the page looks completely fine. This presented as "the hamburger button isn't working" on 2026-07-26 and is invisible from `localhost`, where the same build is flawless — the only evidence is a `⚠ Blocked cross-origin request to Next.js dev resource` line in the dev server's own output, so **read the dev log before debugging the component**. `next.config.ts` now allows `*.ngrok-free.dev`, `*.ngrok-free.app` and `*.ngrok.io`, wildcarded because a free ngrok URL changes on every restart. It is a development-only option — `next build`/`next start` ignore it, so it has no bearing on the Hostinger deploy.

Dev-mode timings over that tunnel are not a performance signal: routes compile in 25–30s on first hit (`GET / 200 in 25.7s`). Judge anything that looks slow against `npm run build && npm run start`, never against `npm run dev`.

## Next.js 16 — read the bundled docs first

`frontend/CLAUDE.md` imports `frontend/AGENTS.md`, whose rule matters more than it looks: this is Next.js 16.2, which has breaking changes against the APIs and conventions in training data. Read the relevant guide under `frontend/node_modules/next/dist/docs/` (`01-app/` covers the App Router) before writing Next.js code, and honor deprecation notices there over remembered patterns.

## Architecture

**Full-stack Next.js — one app, no separate Express server.** This was decided on 2026-07-16 and supersedes an earlier MERN (React+Vite + Express) recommendation. UI and API live together in `frontend/`: Route Handlers under `src/app/api/`, Mongoose called directly from server-side code.

Two consequences of that history are easy to trip over:

- **There is no `backend/` folder.** The abandoned Vite+Express plan left an empty one; it has been removed. Do not recreate it or add an Express API without the user explicitly reopening the stack decision — the backend lives in `frontend/` (Route Handlers under `src/app/api/`, Mongoose models in `src/models/`, `src/lib/mongodb.ts`).
- **The setup guides in `../FTA-Docs/docs/setup-guides/` are mostly historical.** Only `source/nextjs-stack-installation.txt` matches the live stack. The rest describe the abandoned MERN path and will actively contradict this file. The `pdf/` copies are generated from `source/*.txt` — edit the text sources, never the PDFs.

Current shape: App Router with `src/`, `@/*` aliased to `./src/*`, Tailwind CSS v4 (via `@import "tailwindcss"` in `src/app/globals.css` and `postcss.config.mjs`; a `tailwind.config.ts` defines the custom `fta-*` color tokens the public site's utility classes use). `next.config.ts` pins the Turbopack root to `frontend/` and declares one `images.remotePatterns` entry for `images.unsplash.com` (see Photos below).

Motion libraries on the public site: **Lenis** (smooth scroll), **GSAP + `@gsap/react`** (scroll-driven sections), and `motion` (Framer Motion), which predates the others and is used sparingly. Adding a fourth is not the answer to anything.

Planned per `source.md`: MongoDB Atlas (free M0) + Mongoose, JWT + bcrypt with roles, Cloudinary for media uploads.

## Current state — built and working

A working full-stack product on `main`: the public site and the admin dashboard are both built and wired to MongoDB. (Two devs: Mohamed on backend/full-stack, Abdelbasset on the public frontend.)

**Public site** — redesigned dark/gold "broadcast" identity (Oswald + Manrope), now multi-route, not one page: `/` (home), `/about`, `/staff`, `/schedule`, `/partners`, `/how-it-works`, `/book-trial`, `/contact`. Shared shell + section components live under `src/app/components/` (`shell.tsx`, `header.tsx`, `hero.tsx`, `footer.tsx`, `content.ts`, …); all public styling is scoped under `[data-proto]` (`components/prototype.css`). Client pages that need DB data use a thin server `page.tsx` wrapper that fetches and passes it down. (The old single-page `src/app/page.tsx` and `src/components/academy-header.tsx` are gone.)

The nav is driven by one array — `navLinks` in `content.ts` — which feeds **both** the header and the footer's "Explore" column, so a page is added to the site's navigation in one line. The header filters out `Academy` and shows the rest.

**`/how-it-works` is deliberately not in `navLinks`.** Added 2026-07-26 because the homepage's "Ask about trials" button (the `EliteBand` CTA in `home-content.tsx`) went straight to the registration form, which the label does not promise. It now explains the process — register → the academy reads it → they call you to book a session → the coaches either offer a place or say what to develop first — and ends with a link to `/book-trial`. It was kept out of the nav because the header already carries seven links plus the CTA and an eighth crowds the 1024px breakpoint; the mobile panel is tighter still (see below). Adding it is one line if that changes.

**The mobile nav panel must stay a SIBLING of `<header>`, never a child.** A non-`none` `backdrop-filter` makes an element the containing block for its `position: fixed` descendants. The panel lived inside `<header>`, and opening the menu switched the header's blur on — so the panel's `top: 76 / bottom: 0` began resolving against the header's own 77px box instead of the viewport. Measured: 768px tall closed, **40px tall open**, with every menu link spilling out over the page copy underneath and no background behind it. Fixed 2026-07-26 by moving the panel out of `<header>` into a fragment, so no ancestor filter can capture it; the header bar also goes fully opaque while open (at 78% the page was visibly sliding behind the logo row). Same family as the `pinType: "transform"` note below — treat any `filter`/`backdrop-filter`/`transform` on an ancestor of a fixed element as a layout change, not a paint one.

Three smaller things fixed in the same pass, each worth not re-breaking: (1) **`body { overflow: hidden }` does not lock the page** — Lenis scrolls by calling `scrollTo` itself and ran straight through it, 2475px → 3411px under an open menu; the effect now also calls `lenis.stop()`/`start()` via `onLenisReady`. (2) An **inline `display` outranks any class**, so `display: "flex"` in the style object meant `lg:hidden` never hid the panel on desktop — it is `flex flex-col lg:hidden` as classes now. (3) The panel gets `visibility: hidden` when closed (delayed past the transition) so it leaves the tab order, plus `overflow-y: auto` — at 320×568 the link stack ends **two pixels** clear of the panel's bottom, so one more nav link would overflow.

**Scroll reveals — never let visibility depend on the observer.** `Reveal` (`components/parts.tsx`) hides its content until it is in view, and the `variant="mask"` wipe does it with `clip-path` **on the element the IntersectionObserver watches** — which Chrome then refuses to report as intersecting. Content below the fold survives (a scroll re-evaluates everything); content already on screen gets one failed evaluation and stays invisible. This blanked the `<h1>` on nearly every page and read as random, because once you had scrolled it looked fine — only a cold load at scroll-0 showed it. Fixed 2026-07-23 by having `Reveal` measure its own box (`getBoundingClientRect()` — layout geometry, unaffected by `clip-path`) and reveal itself when genuinely in the viewport, re-checking on rAF, at 250ms, and on scroll/resize until it resolves. Three separate races made a single check insufficient: unsettled fonts/images measuring height 0; a client-side navigation mounting the page *before* Next resets scroll (this is what left `/partners` blank on arrival but fine after navigating away and back); and the observer simply not firing. **If you add motion here, keep a path to visible that does not require a callback** — and test with motion ON in a real browser, cold-loading and click-navigating from a scrolled position.

**The motion gate has to cover for React being late, too.** The pre-paint script in `layout.tsx` sets `data-proto-motion="on"`, which hides every `[data-reveal]` by CSS immediately — but only React can reveal them again. Between first paint and hydration the page is therefore *deliberately blank*, which is invisible at 80ms on a desktop and reads as "the headings never loaded" on a phone over a slow link. Reproduced 3/3 in dev throttled to fast-3G: the whole hero at `opacity: 0` after six seconds. (A production build on the same throttling was clean, so the acute symptom is dev-bundle-sized — but the architecture was one slow bundle away from it in production.) Fixed 2026-07-23: until `MarketingShell` sets `data-proto-ready`, the same inline script polls every 300ms and marks anything genuinely in the viewport with `data-shown`, which `prototype.css` treats identically to `data-inview`. Two reasons it is shaped this way rather than just dropping the gate — content still *animates* in (`data-shown` triggers the same transition), and reveals below the fold still work normally once React arrives instead of being switched off for the rest of the page load. `data-shown` is never written by React, so hydration has nothing to disagree with. **Do not "simplify" this to `removeAttribute('data-proto-motion')`** — that was the first attempt, and it silently disabled every reveal on any connection slow enough to trip it.

**Scroll-driven sections (GSAP ScrollTrigger).** Two on the homepage: `horizontal-programs.tsx` (the pathway as a pinned rail that travels sideways, replacing the old four-row vertical `Pathway` section — it reads the same `pathway` data from `content.ts`, and keeps `id="pathway"` because `navLinks` points at `/#pathway`) and `stacked-facilities.tsx` (four facility photos sliding up over each other, from the `facilities` array). Shared setup lives in `gsap-scroll.ts`.

Four things about them that are not obvious and will bite:

- **The pinned layout is opt-in, applied by GSAP, never by CSS.** Both components render a working layout by default — a horizontal swipe strip, a plain column of photos — and GSAP writes `data-pinned="true"` on the viewport only once its animation is actually live; the full-height/`overflow: hidden` rules key off that attribute. This is the `Reveal` lesson applied to layout: a pinned box whose contents are only reachable if a script ran is the same bug wearing a different hat. Hidden start states (`gsap.set(panels, { yPercent: 100, opacity: 0 })`) are set inside the effect for the same reason — a CSS `opacity: 0` outlives a script that failed to load.
- **Desktop only, and the reason is iOS.** Both are gated on `(min-width: 768px) and (prefers-reduced-motion: no-preference)`. A pin is a transform written from JS on each scroll event; iOS runs momentum scrolling on the compositor and delivers those events too late, so the "pinned" section just slides past and the scrub never advances — it looks like the animation simply is not there. Lenis `syncTouch: true` does fix it (it puts the touch gesture back under rAF), but it changes scroll feel for every touch user, so it was tried and reverted. **Enabling mobile pinning means re-opening that trade-off, not just widening the media query.**
- **Lenis and ScrollTrigger must share a frame.** Lenis animates the real window scroll, so ScrollTrigger would update a frame late off the native scroll event — pinned sections shiver. `useScrollTriggerSync()` calls `ScrollTrigger.update()` synchronously from Lenis's own scroll callback. Because `SmoothScroll` creates Lenis asynchronously (dynamic import) and skips it entirely under reduced motion, a getter read at mount returns `null` — hence `onLenisReady()` in `parts.tsx`, a subscribe that fires now or when the instance appears, and never if smooth scroll is off. The same hook refreshes ScrollTrigger on window `load`, because pin distances are measured from layout and a late photo invalidates them.
- **`pinType: "transform"`, not the default.** `[data-proto]` sets `overflow-x: clip`, which clips `position: fixed` descendants — and fixed is what ScrollTrigger pins with by default.

**Testing anything scroll-related: Lenis fights programmatic scrolling.** `window.scrollTo`/`scrollBy` get partially reverted each frame by Lenis's rAF loop. A headless sweep using `scrollBy` reached 4702px of a 12295px page and reported ten "stuck" reveals that had simply never been scrolled to. Drive real wheel events (Playwright `page.mouse.wheel`) or you will chase ghosts.

**Photos** — every public photo goes through `Img` (`parts.tsx`), which wraps `next/image` against one pinned Unsplash source URL; `SOURCE_QUERY` there and `images.remotePatterns[0].search` in `next.config.ts` **must stay in sync**, and the query is pinned rather than left to the implied `**` wildcard so the optimizer can only ever proxy the one variant. Photos were previously hotlinked `<img srcset>` at full size, which on a phone reads as "the images don't load" — they were still in flight. Swapping to real client assets is still a one-line change in `content.ts`.

`Img` has two loading modes and the difference is load-bearing. `priority` (eager + `fetchPriority="high"`) is the hero's alone. **`eager` means "load now, but don't compete with the hero" — use it for any photo a transform has parked outside the viewport.** Native lazy-loading keys off viewport intersection, so a rail card sitting off-screen *horizontally* never starts downloading during a vertical scroll: cards 3 and 4 of the pathway rail were permanently blank on a phone until this was added. The stacked facility panels need it for the same reason (parked 100% below the fold).

**Admin dashboard** (`/admin/*`) — built, on the `DESIGN.md` workspace theme, scoped under `[data-admin]` (`admin/admin.css`). Route group `admin/(app)/` = the shell (sidebar + topbar) + pages: Overview, Registrations (list → detail with status changes + notes), Messages (the contact-form inbox), and content management for **Programs, Coaches, Sponsors, Settings** (each list/create/edit/delete). Adding a dashboard section means touching **two** files, not one: `sidebar.tsx` for the nav link and `topbar.tsx` for the breadcrumb — `sectionFromPath()` is a fall-through chain defaulting to `"Overview"`, so a missing entry doesn't fail loudly, it just mislabels the page. Login + forced first-login password change sit outside the group. Mutations use **Next server actions** (auth-checked); reads query Mongoose directly in server components.

The registrations list filters by status tab **and** free-text search, both held in the URL (`?status=`&`?q=`) so the server component stays the source of truth — `search-bar.tsx` is the only client island, debounced, and takes the current values as props rather than calling `useSearchParams`. Each row has Review + Delete; delete is permanent and meant for clearing test rows, so **archive is the correct move for a real registration**. Reuse `admin/(app)/delete-button.tsx` for any new delete control rather than writing a second confirm pattern.

**Bulk actions** (`registrations/bulk.tsx`) — row checkboxes feed a selection `Set` held in React context; the table rows stay server-rendered and are passed through as `children`, only the checkboxes are client islands. A bar appears while any row is selected, to set status (`updateMany`) or delete (`deleteMany`) the batch via `bulkUpdateStatusAction`/`bulkDeleteRegistrationsAction`. Notes on the design that will bite if forgotten: (1) **no `<form>`** wraps the table — the per-row delete is already a form and nesting forms is invalid HTML, so the bar builds `FormData` by hand and calls the actions directly; (2) untrusted ids are filtered through `isValidObjectId` before the `$in` query, or one malformed id throws `CastError` and drops the whole batch; (3) the selection resets **during render** by comparing a `pageKey` string, not in a `useEffect` — eslint's `set-state-in-effect` rejects the effect form.

**Client/server boundary trap:** anything a `"use client"` file imports from `src/lib/*-data.ts` drags Mongoose — and the whole MongoDB driver — into the browser bundle, and the build fails with `Can't resolve 'tls'`. `bulk.tsx` hit this importing `REGISTRATION_STATUSES`; the fix is to pass such server constants down as props.

**Live dashboard:** `AutoRefresh` (mounted once in `admin/(app)/layout.tsx`) polls `router.refresh()` every 20s, which re-runs the route's server components and merges fresh data without a navigation or losing client state (scroll, bulk selection). It pauses on a hidden tab and fires on re-focus. This is polling, not push — a deliberate choice over SSE/change-streams for a two-admin dashboard on a single Hostinger Node process.

**Login** (`login/login-form.tsx`) — fetch-based, not a server action. Enter-to-submit is wired explicitly via `onKeyDown` → `requestSubmit()` because implicit submission was being swallowed (password managers capturing Enter in the password field); a synchronous `submitting` **ref** guards against the resulting double-fire (state updates too late for a same-tick second submit). User-facing verb is **"Log in" / "Log out"**, not "Sign in".

**Auth** — `src/proxy.ts` (Next 16's renamed `middleware`) gates `/admin/*`. Session = a `jose` JWT in an httpOnly cookie (`src/lib/session.ts`); `getSession()` in `src/lib/auth.ts`; bcrypt via `User`. Two admins are created by `npm run seed` (`scripts/seed-admins.ts`), identical full access.

**The seeded owner's email was changed in the database, not in the script.** As of 2026-07-26 the account used for testing logs in as `mohamed@gmail.com`; `seed-admins.ts` still lists the client-facing `rashid@futuretalents.ae` (the second admin, `youssef@futuretalents.ae`, is untouched). The script's re-run guard matches **by email**, so it no longer recognises that record: `npm run seed` would not skip it, it would **create a third admin** — which breaks the locked "exactly two admins" rule. Either change the email back before seeding, or reconcile the script first. Left deliberately out of sync because the placeholder address is test-only and the real client account is still expected to be `rashid@futuretalents.ae`.

**Session lifetime — "logged out when the window closes":** built as two layers, both in `session.ts` / `sessionCookieOptions()`. (1) The cookie has **no `maxAge`/`expires`** → a *session cookie* the browser drops on close (immediate logout on non-restore browsers). (2) The token itself lives only `SESSION_IDLE` (3 min); a client heartbeat (`session-heartbeat.tsx`, mounted in `admin/(app)/layout.tsx`) POSTs `/api/auth/refresh` every 50s to re-issue it while a tab is open. Close the window → pings stop → the token lapses within 3 min → the middleware bounces the next request to login. This is what catches *session-restore* browsers, which layer 1 can't. The heartbeat pings **regardless of tab visibility** (switching tabs must not log you out — only closing); `SESSION_MAX_AGE` (8h, anchored to the token's `sst` claim) is an absolute ceiling a refresh never extends past. **Do not** try to move the token to `sessionStorage`: server auth (proxy, `getSession`, server actions) reads the cookie on the server, which can't see `sessionStorage` — and it's restored on reopen anyway, so it wouldn't even solve the problem.

**Registrations** — the public trial form POSTs to `/api/registrations` (validated) → `Registration` (status `new`) → dashboard triage. Every rule the form enforces is enforced again in the route handler; the client filtering is only UX, the route is what protects the data. The `REG-####` **reference is admin-only**: still generated and stored, but deliberately not shown in the form's success box nor returned in the API response (the sequence would leak the registration count). Keep it that way unless a real parent-facing use appears (e.g. a status-lookup or confirmation email).

Two fields carry more logic than their single stored string suggests:

- **Phone** — a country `<select>` (`components/country-codes.ts`, keyed by ISO because `+1` and `+7` each cover two countries) plus a digits-only national number, rejoined at submit into one `"+971 501234567"` string. A leading trunk `0` is stripped. The select is laid transparent over a face showing flag + code, so its dropdown can carry full country names while the closed control stays narrow.
- **Relationship** — `mom` / `dad` / `other`; picking "other" reveals a free-text box and **stores the word itself** (`"uncle"`), never the literal `"other"`. So the dashboard renders `guardian.relationship` as-is, and no schema change or migration was needed.

The `.p-choice` radio pills (relationship *and* "played before") must be **controlled** (`checked={state === option}`), not just `onChange`. Left uncontrolled, the DOM owns the checked state while React owns the pill + reveal styling; when they disagree, the re-render that opens a reveal can swallow the first click (symptom: "other" won't select until you pick another option first). The submitted relationship comes from React state, not the form field, so binding `checked` is safe.

Registrations created before 2026-07-22 hold phone numbers in older shapes (`0561278040`, `+213561278040`) and one junk value; validation only gates new writes, so any normalization is a separate job.

**Contact messages** — the second public write path, built 2026-07-23 and deliberately shaped like registrations. The `/contact` page's form POSTs to `/api/contact` (validated) → `ContactMessage` (status `new`) → the dashboard's **Messages** inbox (`admin/(app)/messages/`, list → detail, status tabs + free-text search held in the URL, delete via the shared `delete-button.tsx`). Reads go through `src/lib/messages-data.ts`. Its own collection, not a `type` field on `registrations`: different shape, different lifecycle (read/reply vs approve/reject), no `REG-` reference.

Its phone field uses the **same country-select pattern as the trial form** (`country-codes.ts`, flag + dial code over a transparent native select, digits-only number, trunk `0` stripped, rejoined to `"+971 501234567"`), so both collections store phones identically — and `/api/contact` enforces the same `/^\+\d{1,4} \d{4,14}$/`, only optionally, since the field isn't required. Two consequences worth remembering: the phone pair is React state, so `form.reset()` does **not** clear it (reset it explicitly on success), and a submit handler must capture `event.currentTarget` **before** its first `await` — React nulls it out afterwards.

Replying is a `mailto:` link from the detail page; nothing sends mail from the dashboard, and the UI says so. Marking a message "Replied" is a manual step.

**Public content ← DB** — `src/lib/public-content.ts` reads Settings/Sponsors (with a hardcoded fallback); `components/public-data.tsx` supplies them via context from the shell. Editing **Settings** (contact info; footer + site-wide) and **Sponsors** (partners page) in the dashboard updates the public site. **Programs and Coaches stay hardcoded** on the public site until the client delivers real photos.

## Product decisions (locked)

- **Exactly two admins** (owner + head coach), identical full access; "position" is a display label, never a permission tier. No third-party/parent accounts, no parent-facing surface.
- Registration form fields are **client-approved and final** — the `Registration` model mirrors the form exactly. This locks *which fields exist*, not how they are captured: the input control for a field may change (phone became a country select + number; relationship gained an "other" branch) as long as it still stores one value in the same field.
- Shared gold/charcoal/cream + Oswald+Manrope identity; the dashboard uses it in a quiet, work-first register (light canvas, dark sidebar, gold for focus/active/primary only).

## Database

MongoDB Atlas (free M0) + Mongoose, live. Helper `src/lib/mongodb.ts` caches the connection + in-flight promise on `globalThis`. Anything touching the DB declares `export const runtime = "nodejs"` (Mongoose isn't Edge-safe). Health check at `src/app/api/health/route.ts`.

`frontend/.env.local` (gitignored, never `NEXT_PUBLIC_`): `MONGODB_URI`, `JWT_SECRET`, `SEED_ADMIN_PASSWORD`. A new teammate needs their own copy **and** their IP added to Atlas → Network Access.

Models: `User`, `Registration`, `Counter` (sequential `REG-####` refs), `ContactMessage`, `Program`, `Coach`, `Sponsor`, `Settings`. (`Payment` and `ActivityLog` were dropped as out-of-scope for now.)

**No collection is ever created by hand in Atlas.** MongoDB creates one lazily on first write, and `mongoose.connect()` is called without options so `autoIndex` stays `true` — a new model's indexes build themselves on first use. Adding a model is a code change only: no Atlas dashboard step, no new env var, no Network Access change.

**`populate()` needs the referenced model imported.** Mongoose resolves `ref: "User"` by name against a registry a model only joins when its module is imported. `User` is otherwise imported only by the auth routes, which don't run while browsing the dashboard (the session is a JWT cookie, no user lookup) — so `Registration.notes.author` populate threw `MissingSchemaError` in a fresh server process. Pass the model explicitly (`.populate({ path, select, model: User })`) rather than relying on a side-effect import a bundler or a tidy-up can drop. Related: never `catch { return null }` around a query — that laundered this fault into a bogus 404. Catch `CastError` (malformed ObjectId) and rethrow the rest.

## Still open / not built

- **Payments** — the client's "bank link" provider is still unknown (webhook vs static link). Not built.
- **Email** — nothing sends mail, in either direction. No notification on a new registration or contact message (both are pull-only: an admin has to open the dashboard), and replying to a message is a `mailto:` link that hands off to the admin's own mail client.
- **Bulk actions on the Messages inbox** — Registrations has them (checkboxes → batch status/delete); Messages is single-row only.
- **Deployment** — not deployed yet (see Deployment below).
- **Real client assets** (coach/sponsor photos, sponsor logos) — not delivered; public site uses stock/placeholders. One DB-driven sponsor logo on `/partners` (`sponsors-strip.tsx`, a plain `<img src={sponsor.logoUrl}>`) came back blank at phone width in testing — worth checking that record's `logoUrl` when real logos land.
- **Scroll-driven sections on mobile** — deliberately off, not missing. See the iOS momentum-scroll note above; turning them on is a trade-off decision, not a media-query edit.
- **Real-device testing** — mostly still headless Chromium at phone and desktop viewports. Real-phone testing over ngrok started 2026-07-26 (the mobile nav fix was confirmed there), so the pipeline works — see `allowedDevOrigins` under Commands. Chromium still cannot reproduce iOS momentum scrolling, so anything motion-related needs a pass on an actual iPhone before it ships.

## Deployment

The client owns a domain on Hostinger. **Confirmed 2026-07-20: Hostinger's plan supports Node.js app hosting**, via hPanel's Node.js App Manager — a persistent Node process (not serverless), similar in shape to Render. The whole application deploys there directly: `npm run build` then `npm run start`, env vars set in the panel, domain pointed at the app. No separate Vercel/Render host is needed. Full deploy walkthrough: `../FTA-Docs/backend-plan/source/backend-plan.md`, Section 14. Some panel-specific details (exact build/start command fields, HTTPS provisioning) still need confirming once actually inside hPanel — that section flags what to double-check.

## Repository state

One git repository, rooted at `FTA-TheProject/`, tracking the whole project — `frontend/` and the root docs (`CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, `.impeccable/`). The earlier nested repo inside `frontend/` has been resolved; there is no `frontend/.git`. The root `.gitignore` covers `.DS_Store`, `node_modules/`, build output, `.env*`, logs, and key material. The earlier `feature/admin-dashboard` and `feature/public-redesign` branches were consolidated into `main` and deleted; `form-changes` (the trial-form + registrations work described above) has since merged into `main` too. Work is either directly on `main` or on a short-lived topic branch merged back into it — **check the branch before starting, it moves often and mid-session.**

As of 2026-07-26 the scroll-driven homepage work **has** landed on `main` (`mobile-fix`), and the `/how-it-works` page plus the mobile nav fix landed on top of it (`MobileNav-fix`, via a short-lived `FTA-V2` branch). `origin/motions` still holds the older GSAP-only line. `experimental-mobile` is a stale earlier attempt at a phone-only "SectionDeck" — branched from an older commit, it deletes work that has since landed, so do not merge or diff against it expecting a clean result. Its one genuinely useful contribution, the `next/image` change, has already been ported.
