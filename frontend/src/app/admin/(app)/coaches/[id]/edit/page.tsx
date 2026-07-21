import Link from "next/link";
import { notFound } from "next/navigation";
import { getCoach } from "@/lib/coaches-data";
import { updateCoach } from "../../actions";
import { CoachForm } from "../../coach-form";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function EditCoachPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const coach = await getCoach(id);
  if (!coach) notFound();

  return (
    <>
      <Link href="/admin/coaches" className="a-morelink" style={{ marginBottom: 4 }}>← All coaches</Link>
      <h1 className="a-headline">Edit coach</h1>
      <CoachForm coach={coach} action={updateCoach} />
    </>
  );
}
