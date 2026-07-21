"use client";

import { createContext, useContext, type ReactNode } from "react";
import { contact as defaultContact, sponsors as defaultSponsors } from "./content";

export type ContactInfo = {
  phonePrimary: string;
  phoneSecondary: string;
  site: string;
  instagram: string;
  location: string;
};

export type SponsorItem = { name: string; mark: string; detail: string; logoUrl?: string };

export type PublicData = { contact: ContactInfo; sponsors: SponsorItem[] };

// Fallback = the hardcoded content, so any component reading this context works
// even if a page provides nothing (and the site never shows blank contact info).
const FALLBACK: PublicData = {
  contact: { ...defaultContact },
  sponsors: defaultSponsors.map((s) => ({ name: s.name, mark: s.mark, detail: s.detail })),
};

const Ctx = createContext<PublicData>(FALLBACK);

export function usePublicData(): PublicData {
  return useContext(Ctx);
}

export function PublicDataProvider({
  contact,
  sponsors,
  children,
}: {
  contact?: ContactInfo;
  sponsors?: SponsorItem[];
  children: ReactNode;
}) {
  return (
    <Ctx.Provider value={{ contact: contact ?? FALLBACK.contact, sponsors: sponsors ?? FALLBACK.sponsors }}>
      {children}
    </Ctx.Provider>
  );
}
