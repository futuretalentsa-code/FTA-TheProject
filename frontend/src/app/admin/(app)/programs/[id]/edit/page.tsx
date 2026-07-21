import Link from "next/link";
import { notFound } from "next/navigation";
import { getProgram } from "@/lib/programs-data";
import { updateProgram } from "../../actions";
import { ProgramForm } from "../../program-form";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function EditProgramPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const program = await getProgram(id);
  if (!program) notFound();

  return (
    <>
      <Link href="/admin/programs" className="a-morelink" style={{ marginBottom: 4 }}>
        ← All programs
      </Link>
      <h1 className="a-headline">Edit program</h1>
      <ProgramForm program={program} action={updateProgram} />
    </>
  );
}
