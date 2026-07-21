import Link from "next/link";
import { createSponsor } from "../actions";
import { SponsorForm } from "../sponsor-form";

export const runtime = "nodejs";

export default function NewSponsorPage() {
  return (
    <>
      <Link href="/admin/sponsors" className="a-morelink" style={{ marginBottom: 4 }}>← All sponsors</Link>
      <h1 className="a-headline">New sponsor</h1>
      <SponsorForm action={createSponsor} />
    </>
  );
}
