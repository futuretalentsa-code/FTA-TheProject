import { connectDatabase } from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
  await connectDatabase();

  return Response.json({
    status: "ok",
    database: "connected",
  });
}
