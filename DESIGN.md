---
name: Future Talents Academy — Admin Dashboard
description: The academy's quiet back-office, built from the same crest, gold, and type as the public site — never as loud as it.
colors:
  gold: "#CDA45A"
  gold-tint: "rgba(205,164,90,0.14)"
  workspace-canvas: "#f7f4ee"
  surface-card: "#ffffff"
  surface-sunken: "#f4efe4"
  ink: "#181511"
  ink-muted: "#6b6252"
  border-light: "#e7e0d0"
  sidebar-bg: "#141210"
  sidebar-bg-raised: "#1c1a17"
  sidebar-ink: "#f7f5f0"
  sidebar-ink-muted: "rgba(247,245,240,0.55)"
  sidebar-border: "rgba(247,245,240,0.08)"
  status-new: "#3E6C9E"
  status-new-tint: "#E8F0F7"
  status-reviewing: "#A66A1A"
  status-reviewing-tint: "#F4E8D2"
  status-approved: "#3F7D4F"
  status-approved-tint: "#E5F1E7"
  status-rejected: "#B23B3B"
  status-rejected-tint: "#F5E4E4"
  status-neutral: "#6B6252"
  status-neutral-tint: "#EFEDE7"
typography:
  headline:
    fontFamily: "Oswald, sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.2px"
  title:
    fontFamily: "Oswald, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.3px"
  label:
    fontFamily: "Oswald, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.8px"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  data:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "6px"
  md: "8px"
  lg: "14px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.sidebar-bg}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
  button-primary-hover:
    backgroundColor: "{colors.gold}"
  button-secondary:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
  status-badge:
    rounded: "{rounded.pill}"
    padding: "3px 10px"
    typography: "{typography.label}"
  nav-item-active:
    backgroundColor: "{colors.sidebar-bg-raised}"
    textColor: "{colors.gold}"
    rounded: "{rounded.sm}"
---

# Design System: Future Talents Academy — Admin Dashboard

## 1. Overview

**Creative North Star: "The Coach's Clipboard"**

The public site is a floodlit pitch at night — dark, dramatic, gold under stadium light. The dashboard is the clipboard the same coach carries into the office the next morning: same crest, same gold, same two typefaces, but daylight instead of stage light, and built to be read fast at a glance rather than admired. It borrows the academy's identity wholesale — it does not invent a second brand — but it drops the site's register-defining moves (the marquee ticker, the uppercase eyebrow-over-every-section rhythm, the hero-scale display type, the all-dark canvas) because none of them serve a screen someone checks between coaching sessions.

This system explicitly rejects: the free-template admin look (boxy cards everywhere, default blue links, stock icon packs), gold used as wall-to-wall decoration instead of a reserved signal, and the dense, competing-color clutter of a legacy back-office/ERP screen. It also rejects Notion's airy, low-density minimalism — this tool has real daily work to do (registrations, payments, publishing) and should read closer to Linear or the Stripe dashboard: sharp, dense enough to scan, one accent used with intent.

**Key Characteristics:**
- Warm-neutral workspace (the exact cream already used on the public site's About/Testimonials sections) instead of a generic gray SaaS canvas — the "light mode" is still recognizably FTA.
- Dark sidebar in the exact charcoal already used for the public site's Coaches section — the app's chrome and the brand's chrome are the same color, not a new one invented for this surface.
- Gold appears only at decision points: the active nav item, the one primary button per screen, focus rings. Nowhere else.
- Status color (blue/amber/green/red/gray) is a second, independent system from gold — status colors never borrow gold, and gold never carries status meaning.
- Tables and forms are the default; cards are reserved for metrics, repeated items (coach/program/sponsor tiles), and modals — never the default wrapper for arbitrary content.

## 2. Colors

The palette is two registers sharing one accent: a warm-cream workspace lifted directly from the public site's daylight sections, a charcoal sidebar lifted directly from its night sections, and the same academy gold bridging both.

### Primary
- **Academy Gold** (#CDA45A): The one accent. Used only for the active sidebar item, the single primary action per screen, links-as-actions ("Learn more →" style CTAs), and focus outlines. **The One Signal Rule.** If gold appears more than once per component in a non-active, non-primary, non-focus role, it's wrong — swap it for ink or a neutral.
- **Gold Tint** (rgba(205,164,90,0.14)): The exact translucent gold already used for the public site's program-age pill. Reserved for the "featured/primary" content badge (e.g. a Featured Program flag) — never for status.

### Neutral — Workspace (light)
- **Workspace Canvas** (#f7f4ee): Page background for every screen except login. A half-step lighter than the public site's own cream (#f4efe4) so cards can sit one shade darker and still read as "on the brand's paper," not on generic white.
- **Surface Card** (#ffffff): Tables, cards, modals, the top bar — pure white reserved for content that needs to pop off the canvas (row hover states, dialogs).
- **Surface Sunken** (#f4efe4): The exact cream from the public site's About/Testimonials sections. Used for recessed elements: table header rows, input backgrounds, the selected-tab underline track.
- **Ink** (#181511): Primary text — the exact dark used for the public site's About-section headline text. Body copy, table data, headings on the light workspace.
- **Ink Muted** (#6b6252): Secondary text, timestamps, helper copy, placeholder text — the exact muted tone from the public site's pillar descriptions. Verified ≥4.5:1 against both Workspace Canvas and Surface Card.
- **Border Light** (#e7e0d0): Table dividers, card borders, input strokes on the light workspace — the exact warm border already used in the public site's gallery grid gaps.

### Neutral — Sidebar (dark)
- **Sidebar Background** (#141210): The exact charcoal used for the public site's Coaches section. Persistent desktop sidebar, mobile top bar, mobile nav drawer.
- **Sidebar Raised** (#1c1a17): Hover and active-item background inside the sidebar — one of the exact tones from the site's own repeating-card texture.
- **Sidebar Ink** (#f7f5f0): Text and icons on the sidebar — the public site's cream.
- **Sidebar Ink Muted** (rgba(247,245,240,0.55)): Secondary sidebar text (position label, collapsed hints) — the exact opacity the public site uses for its own secondary copy.
- **Sidebar Border** (rgba(247,245,240,0.08)): Dividers inside the sidebar and top bar — the exact hairline opacity from the public site's own header border.

### Status (functional, independent of brand color)
- **New** — blue (#3E6C9E on tint #E8F0F7): submitted, not yet reviewed.
- **Reviewing / Pending** — amber (#A66A1A on tint #F4E8D2): in progress or awaiting confirmation. Deliberately a *different* amber from Academy Gold so a "Reviewing" badge is never mistaken for a brand accent.
- **Approved / Paid / Published** — green (#3F7D4F on tint #E5F1E7): confirmed, successful, live.
- **Rejected / Failed** — red (#B23B3B on tint #F5E4E4): stopped, declined, needs attention.
- **Archived / Refunded / Not required / Draft** — neutral gray-brown (#6B6252 on tint #EFEDE7): inactive or informational, no action implied.

**The Named Status Rule.** Every status badge carries its label in text, in the badge itself — color alone never carries meaning (this is a hard requirement from the content spec, not a preference).

## 3. Typography

**Display/Headline Font:** Oswald (with system sans-serif fallback)
**Body/Data Font:** Manrope (with system sans-serif fallback)

**Character:** The exact pairing from the public site, carried straight into the dashboard — Oswald's condensed, uppercase-friendly geometry for anything that identifies (page titles, nav labels, buttons, status text), Manrope's humanist warmth and even x-height for anything that's read at length or scanned in a table. Nothing new is introduced; the dashboard's restraint comes from *how much smaller and less uppercase* Oswald is used here versus the site's 104px hero, not from a different typeface.

### Hierarchy
- **Headline** (700, clamp(1.375rem, 2vw, 1.75rem), 1.15 line-height): Page titles ("Registrations", "Program Editor"). Sentence case, not uppercase — the marketing site's uppercase drama is reserved for the site, not repeated on every dashboard screen.
- **Title** (600, 1rem, 1.3 line-height, 0.3px tracking): Card headers, modal titles, table section headers.
- **Label** (600, 0.6875rem, 1.2 line-height, 0.8px tracking, uppercase): Sidebar nav items, status badges, form field labels, table column headers. This is the one place uppercase Oswald survives from the site, deliberately shrunk down from the site's 13-15px eyebrow scale to 11px so it reads as a functional label, not a marketing kicker.
- **Body** (400, 0.9375rem Manrope, 1.55 line-height): Descriptions, helper text, form inputs, modal copy. Capped at 65-75ch wherever it appears in longer form (registration notes, coach bios).
- **Data** (500 Manrope, 0.875rem, 1.4 line-height): Table cells, metric values, list rows — medium weight instead of regular so dense tables stay legible at small size without needing a larger type scale.

### Named Rules
**The Sentence-Case Rule.** Everywhere the public site would go uppercase-and-tracked for drama, the dashboard uses sentence case at Title or Headline weight instead. Uppercase Oswald is reserved for Label-scale functional text only (nav, badges, column headers) — never for a page title or card heading.

## 4. Elevation

The public site is flat — depth comes from color blocks and borders, never shadows. The dashboard keeps that instinct at rest (cards and table rows are flat, bordered, not shadowed) but a working tool has real overlapping surfaces the marketing site never needed — dropdowns, the account menu, modals, toasts — and those get a single soft ambient shadow to separate them from the page behind. This is a deliberate, scoped departure from the site's flatness, not an inconsistency: flat is default, shadow is reserved for anything that visually floats above the page.

### Shadow Vocabulary
- **Raised** (`box-shadow: 0 1px 3px rgba(24,21,17,0.08), 0 1px 2px rgba(24,21,17,0.06)`): Dropdown menus, the account menu, popovers.
- **Overlay** (`box-shadow: 0 12px 32px rgba(24,21,17,0.18)`): Modal dialogs, confirmation prompts, the mobile nav drawer's leading edge.
- **Toast** (`box-shadow: 0 4px 16px rgba(24,21,17,0.14)`): Success/error toasts.

### Named Rules
**The Flat-at-Rest Rule.** Table rows, list cards, and metric cards never carry a shadow — separation comes from Border Light (#e7e0d0) or Surface Card vs. Workspace Canvas contrast. Shadow appears only on elements that overlay page content and must be dismissed to return to it.

## 5. Components

### Buttons
- **Shape:** Rounded-rectangle (8px / `{rounded.md}`), not the public site's full pill — pills are reserved on this surface for status badges and the account avatar, so a button never reads as a status chip.
- **Primary:** Academy Gold background (#CDA45A), Sidebar Background text color (#141210) for contrast, 10px/18px padding, Oswald Label typography. Exactly one per screen (the header's primary action).
- **Secondary:** Surface Card background, Ink text, 1px Border Light stroke. Used for every other visible action ("Save draft", "Cancel", "Export").
- **Destructive:** Surface Card background, status-rejected red text and border — never filled red at rest, only on hover/confirm, so destructive actions read as *available but guarded*, not alarmed by default.
- **Hover/Focus:** Primary brightens 6%; Secondary gains a Surface Sunken background; every button gets a 2px Academy Gold focus ring with 2px offset on keyboard focus, regardless of variant.

### Status Badges
- **Shape:** Full pill (999px), the one place pill shape survives off the button — because these are the exact tokens defined in the content spec's status system, and their pill shape visually separates "this is a state" from "this is an action."
- **Style:** Status color at 10% tint as background, full-strength status color as text, Label typography, 3px/10px padding. Label text always present — see The Named Status Rule.

### Cards
- **Use:** Metric cards (Overview), repeated-item tiles (coach/program/sponsor grid views), modal containers. Never a generic wrapper for arbitrary page content — default to a table or a plain section instead.
- **Corner Style:** 14px (`{rounded.lg}`) — the exact radius already used for the public site's program/facility image cards.
- **Background:** Surface Card (#ffffff) on the light workspace.
- **Border:** 1px Border Light, no shadow at rest (see Elevation).
- **Internal Padding:** 24px (`{spacing.lg}`).

### Tables
- **Style:** Surface Card row background, Surface Sunken header row, 1px Border Light row dividers, Data typography for cells, Label typography (uppercase, muted) for column headers.
- **Row height:** Comfortable but dense — roughly 52px, enough for a status badge plus one line of text without feeling like a spreadsheet.
- **Row hover:** Surface Sunken background; the row's row-actions menu becomes visible only on hover/focus (kept out of the resting row so tables stay quiet).

### Inputs / Fields
- **Style:** Surface Card background, 1px Border Light stroke, 8px radius (`{rounded.md}`), Label typography above as the field label (never placeholder-as-label).
- **Focus:** Border shifts to Academy Gold, 2px gold focus ring at 2px offset — same focus treatment as buttons, so focus is one consistent signal across the whole system.
- **Error:** Border and helper text switch to status-rejected red; the error message names the field and the fix, never a generic "invalid input."

### Navigation (Sidebar)
- **Style:** Sidebar Background persistent rail. Each nav item: icon + Label typography in Sidebar Ink Muted at rest.
- **Active/hover state:** Sidebar Raised (#1c1a17) background, text switches from muted to full Sidebar Ink, and the icon/label switches to Academy Gold — this is the only place in the entire system where gold marks *location* rather than *action*, and it's earned specifically because "where am I" is the sidebar's one job.
- **Pending count:** A small pill badge in status-new blue beside "Registrations" when unreviewed items exist — never gold, so it never competes with the active-item gold for attention.
- **Mobile:** Same tokens, rendered as a full-height drawer over Sidebar Background; the Overlay shadow (§4) marks its leading edge while open.

## 6. Do's and Don'ts

### Do:
- **Do** reuse the public site's exact hex values for every shared token (gold #CDA45A, cream #f4efe4, charcoal #141210, ink #181511) — the dashboard's brand continuity depends on these being identical, not "close."
- **Do** keep gold to one active-nav-item and one primary-button per screen. If a screen has two gold elements doing two different jobs, pick one.
- **Do** put every status label in text, not color alone, per the content spec's own status system.
- **Do** default to tables and plain sectioned layouts; reserve cards for metrics, repeated tiles, and modals.
- **Do** use sentence case at Headline/Title scale for page titles and card headers — save uppercase Oswald for Label-scale functional text only.

### Don't:
- **Don't** use a generic free-admin-template look — no default Bootstrap blue links, no boxy card-for-everything layout, no stock icon-font glyphs.
- **Don't** let gold become decorative. It marks focus, the active nav item, and the single primary action — nowhere else, ever, per the user's explicit direction against "overly branded / too much gold."
- **Don't** build a busy, cluttered enterprise-ERP screen — no more than one status-color badge type per row, no competing accent colors, no font size below Label (11px) even in dense tables.
- **Don't** carry the public site's full pill-shaped buttons onto the dashboard's action buttons — pills here mean "status," rectangles mean "action." Mixing the two shapes' meanings breaks the one visual grammar this system depends on.
- **Don't** add drop shadows to resting cards or table rows — shadow is reserved for anything that overlays page content (§4's Flat-at-Rest Rule).
