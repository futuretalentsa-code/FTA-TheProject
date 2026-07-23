import type { Metadata } from "next";
import { MarketingShell } from "../components/shell";
import { ContactSection } from "../components/contact-section";
import { getPublicContact } from "@/lib/public-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us | Future Talents Academy",
  description:
    "Get in touch with Future Talents Academy in Damac Hills, Dubai — send us a message or reach us by phone, Instagram, or in person.",
};

export default async function ContactPage() {
  const contact = await getPublicContact();
  return (
    <MarketingShell contact={contact}>
      <main>
        <ContactSection />
      </main>
    </MarketingShell>
  );
}
