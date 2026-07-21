import { getPublicContact, getPublicSponsors } from "@/lib/public-content";
import { HomeContent } from "./components/home-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function Home() {
  const [contact, sponsors] = await Promise.all([getPublicContact(), getPublicSponsors()]);
  return <HomeContent contact={contact} sponsors={sponsors} />;
}
