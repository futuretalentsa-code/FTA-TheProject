"use client";

import { useState } from "react";
import { Img } from "./parts";
import { usePublicData } from "./public-data";
import { venues, type VenueLocation } from "./content";

/* The Venues section: all three grounds listed at once, each one expanding in
   place to a live map.

   This replaces the earlier one-at-a-time tab switcher. Tabs showed a single
   location and hid the other two behind a control that read as decoration, and
   because the client has not delivered venue photos yet the chosen panel was
   dominated by an empty black plate - so the section looked bare no matter which
   tab was active. Listing all three fixes the discovery problem (the nav says
   "Venues", plural, and now the section agrees), and the map supplies the visual
   the missing photos were meant to carry.

   No ScrollTrigger, no Lenis involvement, no pinning: opening a row animates its
   own height and nothing else, so this cannot fight the smooth-scroll loop. */

// One row open at a time. Bounds the page to a single map iframe and keeps the
// section a predictable height instead of growing to three stacked maps.
const FIRST_OPEN = 0;

/* Half-width of the map window, in degrees. Longitude is widened against
   latitude by 1/cos(25 deg) so the view is square on the ground rather than
   squashed - Dubai sits far enough north for the difference to show. */
const MAP_SPAN_LAT = 0.0038;
const MAP_SPAN_LNG = MAP_SPAN_LAT / Math.cos((25 * Math.PI) / 180);

/* OpenStreetMap's own embed endpoint. Chosen over a Google Maps iframe on two
   counts: it is a documented, supported URL that needs no API key (Google's
   keyless `output=embed` is neither), and it sets no advertising cookies on a
   page aimed at parents of minors. The Directions button still hands off to the
   client's own Google link, so the Google experience is one tap away. */
function embedUrl({ lat, lng }: { lat: number; lng: number }) {
  const bbox = [lng - MAP_SPAN_LNG, lat - MAP_SPAN_LAT, lng + MAP_SPAN_LNG, lat + MAP_SPAN_LAT];
  const params = new URLSearchParams({
    bbox: bbox.map((n) => n.toFixed(5)).join(","),
    layer: "mapnik",
    marker: `${lat},${lng}`,
  });
  return `https://www.openstreetmap.org/export/embed.html?${params}`;
}

export function VenuesSection() {
  const { contact } = usePublicData();
  const [open, setOpen] = useState(FIRST_OPEN);

  /* Which rows have ever been opened, so a row's map survives being collapsed.
     Tracked here rather than inside the row because it is only ever written
     from the click handler - a row deriving it from its own `open` prop needs
     either a ref read during render or an effect, and eslint's react-hooks
     rules reject both forms. */
  const [mapped, setMapped] = useState<ReadonlySet<number>>(() => new Set([FIRST_OPEN]));

  const toggle = (index: number) => {
    // Re-clicking the open row closes it, so a reader can collapse the map back
    // down and see all three grounds side by side again.
    setOpen((current) => (current === index ? -1 : index));
    setMapped((current) => (current.has(index) ? current : new Set(current).add(index)));
  };

  return (
    <section
      id="venue"
      style={{ background: "var(--p-ink-raised)", paddingBlock: "var(--p-bay)", scrollMarginTop: 90 }}
    >
      <div
        className="mx-auto flex flex-col gap-10"
        style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}
      >
        <div className="flex flex-col gap-6">
          <div className="p-rule" />
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <div className="flex items-baseline gap-5">
              <span className="p-numeral" style={{ fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)", color: "var(--p-gold)" }}>
                03
              </span>
              <div className="flex flex-col gap-3">
                <span className="p-meta">The Venues</span>
                <h2 className="p-h2" style={{ maxWidth: "18ch" }}>
                  Where we train
                </h2>
              </div>
            </div>
            <p className="p-body" style={{ maxWidth: "40ch" }}>
              Three grounds across Dubai. Open one for the map, the address and
              the number to call &mdash; or head straight to directions.
            </p>
          </div>
        </div>

        <ul className="p-loc-list">
          {venues.map((venue, index) => (
            <VenueRow
              key={venue.name}
              venue={venue}
              index={index}
              open={index === open}
              mapWanted={mapped.has(index)}
              onToggle={() => toggle(index)}
              fallbackPhone={contact.phonePrimary}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function VenueRow({
  venue,
  index,
  open,
  mapWanted,
  onToggle,
  fallbackPhone,
}: {
  venue: VenueLocation;
  index: number;
  open: boolean;
  /** True once this row has been opened at least once - see `mapped` above. */
  mapWanted: boolean;
  onToggle: () => void;
  fallbackPhone: string;
}) {
  const phone = venue.phone ?? fallbackPhone;
  const panelId = `venue-panel-${index}`;
  const headingId = `venue-heading-${index}`;

  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <li className="p-loc" data-open={open ? "true" : undefined}>
      <div className="p-loc-head">
        <button
          type="button"
          className="p-loc-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="p-numeral p-loc-index">{venue.step}</span>
          <span className="p-loc-titles">
            <span className="p-loc-name" id={headingId}>
              {venue.name}
            </span>
            <span className="p-loc-address">{venue.address}</span>
          </span>
          {/* Two bars, one of which collapses into the other: a plus that turns
              into a minus without swapping glyphs or reflowing the row. */}
          <span className="p-loc-sign" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>

        {/* Deliberately a sibling of the button, not inside it - an anchor nested
            in a button is invalid and unreachable by keyboard. Sitting here it
            also means directions are one click from the collapsed state, which
            is the whole point of the section. */}
        <a
          className="p-loc-go"
          href={venue.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby={headingId}
        >
          Directions
          <span className="p-arrow" aria-hidden="true">&#8599;</span>
        </a>
      </div>

      <div className="p-loc-panel" id={panelId} role="region" aria-labelledby={headingId}>
        <div className="p-loc-panel-in">
          <div className="p-loc-body">
            <div className="p-loc-visual">
              {venue.photo && (
                <figure className="p-media p-media-hover relative" style={{ minHeight: 200 }}>
                  <div className="p-media-tone absolute inset-0">
                    <Img photo={venue.photo} sizes="(max-width: 1024px) 100vw, 52vw" className="h-full w-full object-cover" />
                  </div>
                  <div className="p-scrim p-scrim-card" />
                </figure>
              )}

              {/* The iframe is mounted on first open and then kept, never up
                  front: three OpenStreetMap frames loading behind collapsed rows
                  would cost three map downloads on every homepage visit for
                  content most readers never open, while keeping it afterwards
                  makes re-opening a row instant instead of blank-then-load. */}
              {venue.coords ? (
                <div className="p-loc-map" data-loaded={mapLoaded ? "true" : undefined}>
                  <span className="p-loc-map-wait p-meta" aria-hidden="true">
                    Loading map
                  </span>
                  {mapWanted && (
                    <iframe
                      className="p-loc-map-frame"
                      src={embedUrl(venue.coords)}
                      title={`Map showing ${venue.name}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      onLoad={() => setMapLoaded(true)}
                    />
                  )}
                </div>
              ) : (
                // Same box a map would fill, so a ground without a pin still
                // holds the layout instead of collapsing the row.
                <div className="p-loc-map p-loc-plate" />
              )}
            </div>

            <div className="p-loc-detail">
              {venue.summary && (
                <p className="p-body" style={{ fontSize: "1.05rem", color: "var(--p-cream)", lineHeight: 1.65, margin: 0 }}>
                  {venue.summary}
                </p>
              )}

              <dl className="p-loc-facts">
                <div>
                  <dt className="p-meta">Address</dt>
                  <dd className="p-loc-fact-value">{venue.address}</dd>
                </div>
                <div>
                  <dt className="p-meta">Call</dt>
                  <dd className="p-loc-fact-value">
                    <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
                  </dd>
                </div>
              </dl>

              <div className="p-loc-actions">
                <a className="p-btn p-btn-primary" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps
                </a>
                <a className="p-btn" href={`tel:${phone.replace(/\s+/g, "")}`}>
                  Call this ground
                </a>
              </div>

              {venue.badges && venue.badges.length > 0 && (
                <ul className="flex list-none flex-wrap gap-2.5 p-0">
                  {venue.badges.map((badge) => (
                    <li key={badge} className="p-badge">
                      {badge}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
