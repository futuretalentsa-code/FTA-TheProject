import Link from "next/link";
import { notFound } from "next/navigation";
import { getSponsor } from "@/lib/sponsors-data";
import { updateSponsor } from "../../actions";
import { SponsorForm } from "../../sponsor-form";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function EditSponsorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sponsor = await getSponsor(id);
  if (!sponsor) notFound();

  return (
    <>
      <Link href="/admin/sponsors" className="a-morelink" style={{ marginBottom: 4 }}>← All sponsors</Link>
      <h1 className="a-headline">Edit sponsor</h1>
      <SponsorForm sponsor={sponsor} action={updateSponsor} />
    </>
  );
}
