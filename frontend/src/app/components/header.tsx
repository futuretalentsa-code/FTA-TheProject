"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";
import { navLinks } from "./content";

/* Prototype header — dark, minimal, with a hide-on-scroll-down / show-on-up
   behaviour and a full-screen mobile overlay. Uses the real FTA crest. */
export function ProtoHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sticky header that gets out of the way on scroll-down, returns on scroll-up.
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 320);
        last = y;
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0"
      style={{
        zIndex: "var(--z-sticky)",
        transform: hidden && !open ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 520ms var(--p-ease), background-color 400ms ease, border-color 400ms ease",
        backgroundColor: scrolled || open ? "rgb(10 9 8 / 78%)" : "transparent",
        borderBottom: `1px solid ${scrolled ? "var(--p-hairline)" : "transparent"}`,
        backdropFilter: scrolled || open ? "blur(14px) saturate(1.4)" : "none",
      }}
    >
      <div
        className="mx-auto flex items-center justify-between"
        style={{
          maxWidth: "var(--p-max)",
          paddingInline: "var(--p-gutter)",
          height: 76,
        }}
      >
        <Link href="/#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span
            className="grid place-items-center overflow-hidden rounded-full"
            style={{ width: 44, height: 44, border: "1px solid var(--p-hairline)" }}
          >
            <Image src={ftaLogo} alt="Future Talents Academy crest" width={44} height={44} className="object-cover" />
          </span>
          <span className="p-h3 leading-none" style={{ fontSize: 15 }}>
            Future Talents
            <span className="block p-meta" style={{ color: "var(--p-gold)", marginTop: 3 }}>
              Academy
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {navLinks.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="p-meta transition-colors"
              style={{ color: "var(--p-cream-70)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--p-cream)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--p-cream-70)")}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Toggle on a plain wrapper, not the anchor: the scoped `.p-btn`
            display rule outranks Tailwind's `hidden`, so hiding the button
            directly wouldn't take. */}
        <div className="hidden lg:block">
          <Link href="/book-trial" className="p-btn p-btn-primary" style={{ minHeight: 46, padding: "0 1.4rem" }}>
            Book a Trial
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex flex-col items-end justify-center gap-[6px] lg:hidden"
          style={{ width: 44, height: 44 }}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            style={{
              width: 26,
              height: 2,
              background: "var(--p-cream)",
              transition: "transform 400ms var(--p-ease), opacity 300ms",
              transform: open ? "translateY(8px) rotate(45deg)" : "none",
            }}
          />
          <span
            style={{
              width: 18,
              height: 2,
              background: "var(--p-cream)",
              transition: "opacity 200ms",
              opacity: open ? 0 : 1,
            }}
          />
          <span
            style={{
              width: 26,
              height: 2,
              background: "var(--p-cream)",
              transition: "transform 400ms var(--p-ease)",
              transform: open ? "translateY(-8px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile overlay */}
      <div
        className="lg:hidden"
        style={{
          position: "fixed",
          inset: 0,
          top: 76,
          zIndex: "var(--z-nav-panel)",
          background: "var(--p-ink)",
          padding: "var(--p-gutter)",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          transform: open ? "translateY(0)" : "translateY(-8px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 360ms var(--p-ease), transform 360ms var(--p-ease)",
        }}
      >
        {navLinks.map(([label, href], i) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="p-h2 flex items-baseline gap-4"
            style={{
              paddingBlock: "0.55rem",
              borderBottom: "1px solid var(--p-hairline)",
            }}
          >
            <span className="p-meta" style={{ color: "var(--p-gold)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {label}
          </Link>
        ))}
        <Link href="/book-trial" onClick={() => setOpen(false)} className="p-btn p-btn-primary" style={{ marginTop: "1.5rem" }}>
          Book a Trial
        </Link>
      </div>
    </header>
  );
}
