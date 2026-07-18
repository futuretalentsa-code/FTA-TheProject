# Product

## Register

product

## Users

Exactly two named users, both with identical, complete access: the academy owner and the head coach of Future Talents Academy (Damac Hills, Dubai). Their "position" is shown for identification only — it never changes permissions or the interface they see. Both are non-technical, time-pressed operators (not admins by trade); they dip into the dashboard between coaching sessions and other work, not as their primary job. There is no third-party staff access and no parent/player-facing surface in this version.

## Product Purpose

The academy's private operational workspace: manage public website content (Programs, Coaches, Sponsors), review and process registrations, track payment status and references, maintain academy contact/settings info, and see who changed what. It replaces manually searching through messages and spreadsheets for registration/payment status. Success looks like: either administrator can see what needs attention in seconds, process a registration end-to-end without leaving the flow, and trust that every important change is attributable.

This is explicitly **not** a second marketing surface — it is a quiet, efficient, work-focused tool that sits behind the public site (which is bold, gold-and-charcoal, editorial). The dashboard borrows the public site's identity (color, type) but not its register.

## Brand Personality

Quiet, precise, trustworthy. Should feel closer to Linear/Vercel in density and restraint (sharp, monochrome-first, one accent color used deliberately) than to Notion (too airy/minimal for a daily operations tool) or a generic free admin template (boxy cards, default blue links, dated icons).

Must strictly derive its palette and type from the existing FTA public site, not invent a new admin brand:
- Dark charcoal base (#0e0d0c / #141210 / #171512), warm cream text (#f7f5f0), gold accent (#CDA45A) — reserved for focus states, active navigation, and primary actions only, never decoration.
- Oswald (uppercase, tracked) for headings/labels, Manrope for body and data — same pairing as the public site.
- Light neutral workspace surface with a dark sidebar, per the content spec's own shell guidance — this is the one place the dashboard diverges from the public site's all-dark canvas, because tables/forms need a readable light working surface.

## Anti-references

- Generic free admin dashboard templates (AdminLTE/Bootstrap-admin look): boxy cards everywhere, default blue links, dated stock icon sets.
- Gold used pervasively instead of reserved for accent — the public site's boldness must not leak into the operational surface as decoration.
- Busy enterprise ERP/back-office density: cramped rows, too many competing colors, unreadable small text.

## Design Principles

1. **Work first, brand second.** Gold marks focus, active nav, and primary actions only — everywhere else is neutral. The dashboard is recognizably FTA without being loud.
2. **Strict parity between the two administrators.** No permission-gated UI, no visual hierarchy implying one role outranks the other — position is a label, not a permission tier.
3. **Status is never color-only.** Every registration/payment/content status pairs a color with readable text, per the content spec's own status system.
4. **Dense but breathable.** Tables are the primary list format; cards are reserved for metrics, repeated items, and modals — not used as a default container for everything.
5. **Design the unhappy paths too.** Loading, empty, error, and confirmation states are part of every screen's spec, not an afterthought bolted on later.

## Accessibility & Inclusion

Standard WCAG AA baseline: ≥4.5:1 body text contrast, ≥3:1 large text, visible focus states, full keyboard reachability for menus/tables/dialogs, no color-only status communication, respects `prefers-reduced-motion`. No additional accommodations specified by the two named users.
