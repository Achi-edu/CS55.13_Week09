import Venue from "@/src/components/Venue.jsx";
import { Suspense } from "react";
import { getVenueById } from "@/src/lib/firebase/firestore.js";
import {
  getAuthenticatedAppForUser,
  getAuthenticatedAppForUser as getUser,
} from "@/src/lib/firebase/serverApp.js";
import ReviewsList, {
  ReviewsListSkeleton,
} from "@/src/components/Reviews/ReviewsList";
import {
  GeminiSummary,
  GeminiSummarySkeleton,
} from "@/src/components/Reviews/ReviewSummary";
import { getFirestore } from "firebase/firestore";

export default async function VenuePage(props) {
  const params = await props.params;
  const { currentUser } = await getUser();
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const venue = await getVenueById(
    getFirestore(firebaseServerApp),
    params.id
  );

  return (
    <main className="main__venue">
      <Venue
        id={params.id}
        initialVenue={venue}
        initialUserId={currentUser?.uid || ""}
      >
        <Suspense fallback={<GeminiSummarySkeleton />}>
          <GeminiSummary venueId={params.id} />
        </Suspense>
      </Venue>
      <Suspense
        fallback={<ReviewsListSkeleton numReviews={venue.numRatings} />}
      >
        <ReviewsList venueId={params.id} userId={currentUser?.uid || ""} />
      </Suspense>
    </main>
  );
}
