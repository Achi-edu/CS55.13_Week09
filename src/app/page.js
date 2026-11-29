import VenueListings from "@/src/components/VenueListings.jsx";
import { getVenues } from "@/src/lib/firebase/firestore.js";
import { getAuthenticatedAppForUser } from "@/src/lib/firebase/serverApp.js";
import { getFirestore } from "firebase/firestore";

// Force next.js to treat this route as server-side rendered
// Without this line, during the build process, next.js will treat this route as static and build a static HTML file for it

export const dynamic = "force-dynamic";

// This line also forces this route to be server-side rendered
// export const revalidate = 0;

export default async function Home(props) {
  const searchParams = await props.searchParams;
  // Using searchParams which Next.js provides, allows the filtering to happen on the server-side, for example:
  // ?city=Oakland&type=Club&state=CA&status=open&sort=Review
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const venues = await getVenues(
    getFirestore(firebaseServerApp),
    searchParams
  );
  return (
    <main className="main__home">
      <VenueListings initialVenues={venues} searchParams={searchParams} />
    </main>
  );
}
