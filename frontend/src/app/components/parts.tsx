"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Photo } from "./content";

/* --------------------------------------------------------------------------
   Unsplash image.
   Kept as a plain <img> with srcset rather than next/image so the prototype
   needs no next.config remote-pattern changes to the live app. Client assets
   would drop straight into the same component.
   -------------------------------------------------------------------------- */

const SIZES = [640, 960, 1280, 1600, 2000];

function unsplash(id: string, w: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
}

export function Img({
  photo,
  sizes = "100vw",
  priority = false,
  className = "",
}: {
  photo: Photo;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    // Plain <img> on purpose: keeps the prototype free of next.config remote-image
    // patterns. Client assets would swap in behind the same component.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={unsplash(photo.id, 1280)}
      srcSet={SIZES.map((w) => `${unsplash(photo.id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={photo.alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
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
    return () => io.disconnect();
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
   -------------------------------------------------------------------------- */

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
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
      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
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
