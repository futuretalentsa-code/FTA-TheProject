import Link from "next/link";
import { createProgram } from "../actions";
import { ProgramForm } from "../program-form";

export const runtime = "nodejs";

export default function NewProgramPage() {
  return (
    <>
      <Link href="/admin/programs" className="a-morelink" style={{ marginBottom: 4 }}>
        ← All programs
      </Link>
      <h1 className="a-headline">New program</h1>
      <ProgramForm action={createProgram} />
    </>
  );
}
