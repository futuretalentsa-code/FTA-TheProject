"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";

const navItems = [
  ["Home", "/#home"],
  ["About", "/#about"],
  ["Programs", "/#programs"],
  ["Coaches", "/#coaches"],
  ["Facilities", "/#facilities"],
  ["Gallery", "/#gallery"],
  ["Partners", "/partners"],
] as const;

export function AcademyHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0e0d0c]/90 backdrop-blur-[10px]">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-6 py-3.5">
        <Link className="flex items-center gap-3" href="/" onClick={closeMenu}>
          <Image
            alt="Future Talents Academy logo"
            className="size-[46px] shrink-0 rounded-full object-cover"
            priority
            src={ftaLogo}
          />
          <span className="font-display text-[15px] font-semibold uppercase leading-[1.15]">
            Future Talents
            <br />
            <span className="text-[11px] text-gold">Academy</span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-[30px] min-[880px]:flex"
        >
          {navItems.map(([label, href]) => (
            <a
              className="relative py-2 text-[13px] font-semibold uppercase text-white/80 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-200 hover:text-gold hover:after:scale-x-100"
              href={href}
              key={label}
            >
              {label}
            </a>
          ))}
        </nav>

        <Link
          className="button button-gold hidden min-[880px]:inline-flex"
          href="/book-trial"
        >
          Book a Trial
        </Link>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="flex size-11 flex-col items-center justify-center gap-[5px] rounded-[10px] border border-white/25 min-[880px]:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span
            className={`block h-0.5 w-5 bg-[#f7f5f0] transition-transform ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-[#f7f5f0] transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-[#f7f5f0] transition-transform ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-[60] flex h-[calc(100dvh-75px)] flex-col gap-1 overflow-y-auto bg-[#0e0d0c] px-7 pb-10 pt-5 min-[880px]:hidden"
          id="mobile-navigation"
        >
          {navItems.map(([label, href]) => (
            <a
              className="border-b border-white/[0.08] px-1 py-4 font-display text-[26px] font-semibold uppercase transition-[color,background-color,transform,padding] duration-200 hover:translate-x-1 hover:bg-gold/[0.06] hover:pl-3 hover:text-gold"
              href={href}
              key={label}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <Link
            className="button button-gold button-mobile mt-5 justify-center"
            href="/book-trial"
            onClick={closeMenu}
          >
            Book a Trial
          </Link>
          <div className="mt-auto pt-6 text-[13px] text-white/55">
            Damac Hills, Dubai, UAE · +971 55 141 6261
          </div>
        </nav>
      )}
    </header>
  );
}
