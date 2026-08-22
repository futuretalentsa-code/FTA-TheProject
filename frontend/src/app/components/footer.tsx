"use client";

import Image from "next/image";
import Link from "next/link";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";
import instagramLogo from "@/assets/icons/instagram.png";
import twitterLogo from "@/assets/icons/twitter.png";
import { navLinks } from "./content";
import { usePublicData } from "./public-data";

/* Shared public-site footer. Used by every marketing page via MarketingShell. */
export function Footer() {
  const { contact } = usePublicData();
  return (
    <footer style={{ background: "var(--p-ink)", paddingTop: "var(--p-bay-tight)", paddingBottom: "2.5rem" }}>
      <div className="mx-auto" style={{ maxWidth: "var(--p-max)", paddingInline: "var(--p-gutter)" }}>
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center overflow-hidden rounded-full" style={{ width: 46, height: 46, border: "1px solid var(--p-hairline)" }}>
                <Image src={ftaLogo} alt="Future Talents Academy crest" width={46} height={46} className="object-cover" />
              </span>
              <span className="p-h3" style={{ fontSize: 15 }}>
                Future Talents
                <span className="block p-meta" style={{ color: "var(--p-gold)", marginTop: 3 }}>
                  Academy
                </span>
              </span>
            </div>
            <p className="p-body" style={{ fontSize: "0.9rem", maxWidth: "34ch" }}>
              Developing skillful, confident footballers in Dubai, one session at a time.
            </p>
            <div className="mt-1 flex gap-2.5">
              {[
                [instagramLogo, `https://instagram.com/${contact.instagram}`, "Instagram"],
                [twitterLogo, "https://www.tiktok.com/@futuretalents.academy", "Tiktok"],
              ].map(([src, href, label], i) => (
                <a
                  key={i}
                  href={href as string}
                  aria-label={`Future Talents Academy on ${label}`}
                  target={typeof href === "string" && href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="grid place-items-center rounded-full transition-colors"
                  style={{ width: 40, height: 40, border: "1px solid var(--p-hairline)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--p-gold)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--p-hairline)")}
                >
                  <Image src={src as typeof instagramLogo} alt="" width={18} height={18} className="object-contain" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol heading="Explore" links={navLinks.map(([l, h]) => [l, h] as const)} />

          <div className="flex flex-col gap-4">
            <h3 className="p-meta" style={{ color: "var(--p-cream-50)" }}>
              Contact
            </h3>
            <address className="p-body not-italic" style={{ fontSize: "0.9rem", lineHeight: 1.9 }}>
              {contact.location}
              <br />
              <a href={`tel:${contact.phonePrimary.replace(/\s/g, "")}`} className="hover:text-[color:var(--p-gold)]">
                {contact.phonePrimary}
              </a>
              <br />
              <a href={`tel:${contact.phoneSecondary.replace(/\s/g, "")}`} className="hover:text-[color:var(--p-gold)]">
                {contact.phoneSecondary}
              </a>
              <br />
              <a href={`https://${contact.site}`} className="hover:text-[color:var(--p-gold)]">
                {contact.site}
              </a>
            </address>
          </div>
        </div>

        <div
          className="mt-16 flex flex-wrap items-center justify-between gap-3 pt-6"
          style={{ borderTop: "1px solid var(--p-hairline)" }}
        >
          <span className="p-meta" style={{ color: "var(--p-cream-50)" }}>
            © 2026 Future Talents Academy
          </span>
          <span className="p-meta" style={{ color: "var(--p-cream-50)" }}>
            Damac Hills, Dubai
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  heading,
  links,
}: {
  heading: string;
  links: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <nav className="flex flex-col gap-4" aria-label={heading}>
      <h3 className="p-meta" style={{ color: "var(--p-cream-50)" }}>
        {heading}
      </h3>
      <div className="flex flex-col gap-3">
        {links.map(([label, href]) => (
          <Link
            key={label}
            href={href}
            className="p-body transition-colors"
            style={{ fontSize: "0.9rem", margin: 0 }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--p-gold)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "")}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
