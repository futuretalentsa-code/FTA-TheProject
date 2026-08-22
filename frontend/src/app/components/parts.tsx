"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type Lenis from "lenis";
import type { Photo } from "./content";

/* Photo, served through next/image so a phone downloads a fraction of what a
   hotlinked original costs. Two loading modes, and the difference matters:
     priority - an LCP image (eager + high fetchPriority). The hero only.
     eager    - load now without competing with the hero. For photos a transform
                has parked outside the viewport: native lazy loading keys off
                intersection, so those never start downloading until they
                animate in, which looks exactly like an empty panel. */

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

  // A delivered client asset: next/image reads the intrinsic size off the
  // import, and the optimizer's sharp .rotate() auto-orients EXIF camera files.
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
      // Intrinsic hint only; every call site sizes the box in CSS.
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

/* Reveal - sets data-inview="true" when scrolled into view. The visible state is
   the CSS default; the hidden start state exists only under
   [data-proto-motion="on"], so anything that cannot animate renders complete. */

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
  // Starts false on server and client alike to avoid a hydration mismatch. Safe
  // because the hidden start state only exists under [data-proto-motion="on"].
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
     * The observer alone is not trustworthy for content already on screen: the
     * mask variant clips itself to zero height, and Chrome will not report a
     * self-clipped element as intersecting. Below the fold the first scroll
     * re-evaluates it; at load it would stay invisible for good.
     *
     * So measure the box instead - getBoundingClientRect() reads layout
     * geometry, which clip-path does not affect. Re-checked until it resolves,
     * because unsettled fonts and images measure zero height, and a client-side
     * navigation mounts the page before Next resets the scroll position.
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
      // @ts-expect-error ref typing across the polymorphic tag union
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

/* Translates an element by a fraction of scroll progress while it is on screen.
   Transform only, rAF-throttled, off for reduced motion. */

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

/* Lenis, mounted once, off for reduced motion. It is created asynchronously by
   dynamic import, so a consumer cannot just read a getter at mount: onLenisReady
   fires now if the instance exists, when SmoothScroll creates one, or never if
   smooth scroll is off. ScrollTrigger uses it to stay in step with Lenis. */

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
