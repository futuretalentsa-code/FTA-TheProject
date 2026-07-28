"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import type Lenis from "lenis";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";
import { navLinks } from "./content";
import { onLenisReady } from "./parts";

const headerNavLinks = navLinks.filter(([label]) => label !== "Academy");

/* Shared public header — fixed on every marketing page, with a translucent
   background after scrolling and a full-screen mobile overlay. */
export function ProtoHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    // Release the mobile menu's scroll lock before navigating. Otherwise a
    // same-page hash jump can run while the page is still non-scrollable.
    document.body.style.removeProperty("overflow");
    setOpen(false);

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !href.startsWith("/#") ||
      window.location.pathname !== "/"
    ) {
      return;
    }

    const hash = href.slice(1);
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    event.stopPropagation();

    if (window.location.hash !== hash) {
      window.history.pushState(null, "", hash);
    }

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  // Keep the navbar visible while updating its background once content scrolls.
  useEffect(() => {
    let raf = 0;
    const update = () => setScrolled(window.scrollY > 24);
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Holding the page still behind the open menu takes TWO locks. `overflow:
  // hidden` only stops native scrolling — Lenis drives the page by calling
  // scrollTo itself and scrolls straight through it (measured: the page ran
  // 2475px → 3411px under an open menu). lenis.stop() is what actually holds
  // it; the instance arrives asynchronously, hence onLenisReady.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    let lenis: Lenis | null = null;
    const offLenis = onLenisReady((instance) => {
      lenis = instance;
      instance.stop();
    });

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      offLenis();
      lenis?.start();
    };
  }, [open]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0"
        style={{
          zIndex: "var(--z-sticky)",
          transition: "background-color 400ms ease, border-color 400ms ease, backdrop-filter 400ms ease",
          // Solid, never translucent, while the menu is open — at 78% the page
          // slid visibly behind the logo row. The blur belongs to the
          // scrolled-and-closed look only; see the containing-block note on the
          // panel below for why it must be off whenever the menu is showing.
          backgroundColor: open ? "var(--p-ink)" : scrolled ? "rgb(10 9 8 / 78%)" : "transparent",
          borderBottom: `1px solid ${scrolled || open ? "var(--p-hairline)" : "transparent"}`,
          backdropFilter: scrolled && !open ? "blur(14px) saturate(1.4)" : "none",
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

          <nav className="hidden items-center gap-6 lg:flex xl:gap-9" aria-label="Primary">
            {headerNavLinks.map(([label, href]) => {
              const NavigationLink = href.startsWith("/#") ? "a" : Link;

              return (
                <NavigationLink
                  key={href}
                  href={href}
                  onClick={(event) => handleNavigation(event, href)}
                  className="p-meta transition-colors"
                  style={{ color: "var(--p-cream-70)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--p-cream)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--p-cream-70)")}
                >
                  {label}
                </NavigationLink>
              );
            })}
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
      </header>

      {/* Mobile overlay — a SIBLING of <header>, deliberately, not a child.

          A non-`none` backdrop-filter makes an element the containing block for
          its position:fixed descendants. While this panel lived inside <header>,
          opening the menu switched that blur on, so `top: 76 / bottom: 0` began
          resolving against the header's own 77px box instead of the viewport:
          the opaque panel collapsed to 40px tall and every menu link spilled out
          over the page copy underneath. Outside the header, no ancestor filter
          can trap it again.

          `flex-col` is a class rather than an inline style for the same reason
          the CTA above sits in a plain wrapper: an inline `display` outranks any
          class, so `lg:hidden` could never actually hide this. */}
      <div
        className="flex flex-col lg:hidden"
        style={{
          position: "fixed",
          inset: 0,
          top: 76,
          zIndex: "var(--z-nav-panel)",
          background: "var(--p-ink)",
          padding: "var(--p-gutter)",
          gap: "0.5rem",
          // Short phones: the link stack can outgrow the panel, so let it scroll
          // instead of running off the bottom edge, and keep that overscroll
          // from reaching the locked page behind it.
          overflowY: "auto",
          overscrollBehavior: "contain",
          transform: open ? "translateY(0)" : "translateY(-8px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          // Closed, it must leave the a11y tree and the tab order too, not just
          // fade out. Delayed to the end of the transition so the exit still plays.
          visibility: open ? "visible" : "hidden",
          transition:
            "opacity 360ms var(--p-ease), transform 360ms var(--p-ease), visibility 0s linear " +
            (open ? "0s" : "360ms"),
        }}
      >
        {headerNavLinks.map(([label, href], i) => {
          const NavigationLink = href.startsWith("/#") ? "a" : Link;

          return (
            <NavigationLink
              key={href}
              href={href}
              onClick={(event) => handleNavigation(event, href)}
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
            </NavigationLink>
          );
        })}
        <Link href="/book-trial" onClick={() => setOpen(false)} className="p-btn p-btn-primary" style={{ marginTop: "1.5rem" }}>
          Book a Trial
        </Link>
      </div>
    </>
  );
}
