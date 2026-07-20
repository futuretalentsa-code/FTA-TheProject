import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ftaLogo from "@/assets/icons/FTAlogo.jpg";
import { TrialRegistrationForm } from "@/components/trial-registration-form";

export const metadata: Metadata = {
  title: "Book a Trial | Future Talents Academy",
  description:
    "Register for a football trial with Future Talents Academy in Dubai.",
};

export default function BookTrialPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#1a1a1a] text-[#f7f5f0]">
      <div className="pointer-events-none fixed inset-0 opacity-35 [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_18px,rgba(255,255,255,0.018)_18px,rgba(255,255,255,0.018)_36px)]" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#141414]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-5 px-6 py-4">
          <Link className="flex items-center gap-3" href="/">
            <Image
              alt="Future Talents Academy logo"
              className="size-12 rounded-full object-cover"
              priority
              src={ftaLogo}
            />
            <span className="font-display text-[15px] font-semibold uppercase leading-[1.1]">
              Future Talents
              <br />
              <span className="text-[11px] text-gold">Academy</span>
            </span>
          </Link>
          <Link
            className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-white/55 transition hover:text-gold"
            href="/"
          >
            Back to home →
          </Link>
        </div>
      </header>

      <div className="relative mx-auto max-w-[1050px] px-5 py-16 sm:px-6 sm:py-24">
        <div className="mb-12 text-center">
          <span className="font-display text-[12px] font-semibold uppercase tracking-[0.22em] text-gold">
            Future Talents Academy · Dubai
          </span>
          <h1 className="mt-4 font-display text-[clamp(48px,9vw,92px)] font-bold uppercase leading-[0.9] tracking-[-0.025em] text-white">
            Book a Trial
          </h1>
          <p className="mx-auto mt-6 max-w-[55ch] text-[15px] leading-[1.7] text-white/55 sm:text-base">
            Take the first step in your player&apos;s football journey. Complete
            the form below and our academy team will help arrange the right
            trial session.
          </p>
        </div>

        <TrialRegistrationForm />
      </div>
    </main>
  );
}
