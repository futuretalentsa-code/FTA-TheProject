import { getPublicContact } from "@/lib/public-content";
import { HomeContent } from "./components/home-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function Home() {
  const contact = await getPublicContact();
  return <HomeContent contact={contact} />;
}
