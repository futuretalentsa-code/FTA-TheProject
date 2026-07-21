import Link from "next/link";
import { createCoach } from "../actions";
import { CoachForm } from "../coach-form";

export const runtime = "nodejs";

export default function NewCoachPage() {
  return (
    <>
      <Link href="/admin/coaches" className="a-morelink" style={{ marginBottom: 4 }}>← All coaches</Link>
      <h1 className="a-headline">New coach</h1>
      <CoachForm action={createCoach} />
    </>
  );
}
