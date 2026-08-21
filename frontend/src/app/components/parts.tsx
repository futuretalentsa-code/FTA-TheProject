"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type Lenis from "lenis";
import type { Photo } from "./content";

/* --------------------------------------------------------------------------
   Photo.

   Served through next/image, which re-encodes to AVIF/WebP and resizes per
   device from our own origin, so a phone downloads a fraction of the bytes a
   hotlinked Unsplash original costs. Client assets drop in behind this same
   component; only the resolver changes.

   Two loading modes, and the difference matters:
     priority — an LCP image. Eager AND high fetchPriority. The hero only.
     eager    — load now, but do not compete with the hero for bandwidth. For
                photos the browser cannot see coming: anything parked outside
                the viewport by a transform (a horizontal rail card, a stacked
                panel waiting below the fold). Native lazy loading keys off
                viewport intersection, so those never start downloading until
                they are animated in — which is exactly what an empty panel
                sliding into frame looks like.
   -------------------------------------------------------------------------- */

// One canonical source per photo; next/image derives the responsive set from
// it. Must stay in sync with `images.remotePatterns[0].search` in next.config.
const SOURCE_QUERY = "?auto=format&fit=crop&w=2000&q=80";

function unsplash(id: string) {
  return `https://images.unsplash.com/photo-${id}${SOURCE_QUERY}`;
}

export function Img({
  photo,
  sizes = "100vw",
  priority = false,
  eager = false,
  className = "",
}: {
  photo: Photo;
  sizes?: string;
  priority?: boolean;
  eager?: boolean;
  className?: string;
}) {
  // Next 16 deprecates `priority`; eager + high fetchPriority is the
  // documented replacement for an LCP image.
  const loading = priority || eager ? "eager" : "lazy";
  const fetchPriority = priority ? "high" : "auto";

  // A delivered client asset. next/image reads the intrinsic size off the
  // import, so no width/height hint is needed — and the optimizer calls
  // sharp's .rotate(), which auto-orients EXIF-rotated camera files. That
  // last part is why these belong here and not in a bare <img>.
  if (photo.src) {
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        sizes={sizes}
        className={className}
        loading={loading}
        fetchPriority={fetchPriority}
        draggable={false}
      />
    );
  }

  return (
    <Image
      src={unsplash(photo.id)}
      alt={photo.alt}
      // Intrinsic hint only — every call site sizes the box with
      // `h-full w-full object-cover`, so these set the pre-load aspect ratio
      // and nothing else.
      width={2000}
      height={1333}
      sizes={sizes}
      className={className}
      loading={loading}
      fetchPriority={fetchPriority}
      draggable={false}
    />
  );
}

/* --------------------------------------------------------------------------
   Reveal — adds data-inview="true" when the element scrolls into view.
   The finished (visible) state is the CSS default; the hidden start state only
   exists while <html data-proto-motion="on">, so anything that can't animate
   simply renders complete. See prototype.css and layout.tsx.
   -------------------------------------------------------------------------- */

export function Reveal({
  children,
  as: Tag = "div",
  variant,
  delay = 0,
  className = "",
  style,
  id,
}: {
  children: ReactNode;
  as?: "div" | "section" | "article" | "figure" | "h1" | "h2" | "p" | "span" | "li";
  variant?: "mask";
  delay?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  // Must match on server and client to avoid a hydration mismatch, so it starts
  // false everywhere. This is safe because the hidden start state only exists
  // under [data-proto-motion="on"], which is set client-side after JS confirms
  // motion — until then the CSS default is fully visible regardless of inView.
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      // No observer (very old client): reveal immediately so nothing stays hidden.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInView(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);

    /**
     * The observer alone is not trustworthy for content that is already on
     * screen. The mask variant clips itself to zero height, and Chrome will not
     * report a self-clipped element as intersecting — below the fold that is
     * harmless (the first scroll re-evaluates every observer), but an element
     * visible at load gets no such second chance and stays invisible until you
     * refresh or switch tabs.
     *
     * So measure the box ourselves: getBoundingClientRect() reports layout
     * geometry, which clip-path does not affect. This only ever reveals things
     * that are genuinely in the viewport, so scroll-reveal still works for
     * everything below the fold.
     *
     * A single check at mount is not enough — two separate races beat it:
     *   1. Before fonts and images settle the box can measure zero height, so
     *      the element reads as off-screen.
     *   2. On a client-side navigation the new page mounts BEFORE Next resets
     *      the scroll position, so the element is measured against wherever the
     *      previous page was scrolled to. (This is what left the /partners
     *      heading blank on arrival but fine after navigating away and back.)
     *
     * So it keeps watching — next frame, shortly after, and on any scroll or
     * resize — until the element is genuinely in the viewport, then stops.
     */
    let settle = 0;
    let raf = 0;

    const stopWatching = () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
      window.removeEventListener("scroll", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
    };

    const revealIfOnScreen = () => {
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight) {
        setInView(true);
        io.disconnect();
        stopWatching();
        return true;
      }
      return false;
    };

    function onViewportChange() {
      revealIfOnScreen();
    }

    raf = requestAnimationFrame(() => {
      if (!revealIfOnScreen()) settle = window.setTimeout(revealIfOnScreen, 250);
    });
    // Passive: these only read geometry. Both are removed the moment the element
    // resolves, so a settled page carries no idle listeners.
    window.addEventListener("scroll", onViewportChange, { passive: true });
    window.addEventListener("resize", onViewportChange, { passive: true });

    return () => {
      stopWatching();
      io.disconnect();
    };
  }, []);

  const Comp = Tag as "div";
  return (
    <Comp
      id={id}
      // @ts-expect-error — ref typing across the polymorphic tag union
      ref={ref}
      data-reveal={variant ?? ""}
      data-inview={inView ? "true" : "false"}
      className={className}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Comp>
  );
}

/* --------------------------------------------------------------------------
useParallax — translates an element by a fraction of scroll progress while
it is on screen. Transform only; rAF-throttled; disabled for reduced motion.
   -------------------------------------------------------------------------- */

export function useParallax(strength = 0.12) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let visible = false;

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) tick();
      },
      { threshold: 0 },
    );
    io.observe(el);

    const tick = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 (entering bottom) → 1 (leaving top)
      const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
      el.style.transform = `translate3d(0, ${(-progress * strength * 100).toFixed(2)}px, 0)`;
      if (visible) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!visible) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [strength]);

  return ref;
}

/* --------------------------------------------------------------------------
   SmoothScroll — Lenis, mounted once. Off for reduced motion.

   Lenis is created asynchronously (dynamic import) and lives behind reduced
   motion, so anything that needs the live instance cannot simply read a getter
   at mount — it has to wait. onLenisReady() is that wait: it fires now if the
   instance already exists, otherwise as soon as SmoothScroll creates one, and
   never fires at all when smooth scroll is off. GSAP's ScrollTrigger uses it to
   stay in step with Lenis; nothing else here depends on GSAP.
   -------------------------------------------------------------------------- */

let lenisInstance: Lenis | null = null;
const lenisWaiters = new Set<(lenis: Lenis) => void>();

export function onLenisReady(fn: (lenis: Lenis) => void) {
  if (lenisInstance) fn(lenisInstance);
  lenisWaiters.add(fn);
  return () => {
    lenisWaiters.delete(fn);
  };
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: Lenis | null = null;
    let raf = 0;
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({
        anchors: true,
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        stopInertiaOnNavigate: true,
        wheelMultiplier: 0.9,
      });
      lenisInstance = lenis;
      for (const fn of lenisWaiters) fn(lenis);

      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (lenisInstance === lenis) lenisInstance = null;
      lenis?.destroy();
    };
  }, []);

  return null;
}

/* --------------------------------------------------------------------------
   ScrollProgress — a thin gold bar tracking read position. position:fixed.
   -------------------------------------------------------------------------- */

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      el.style.transform = `scaleX(${p.toFixed(4)})`;
    };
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

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        zIndex: 40,
        transformOrigin: "left center",
        transform: "scaleX(0)",
        background: "var(--p-gold)",
      }}
      ref={ref}
    />
  );
}
