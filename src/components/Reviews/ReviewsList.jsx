// List of reviews for a given venue

import React from "react";
import { getReviewsByVenueId } from "@/src/lib/firebase/firestore.js";
import ReviewsListClient from "@/src/components/Reviews/ReviewsListClient";
import { ReviewSkeleton } from "@/src/components/Reviews/Review";
import { getFirestore } from "firebase/firestore";
import { getAuthenticatedAppForUser } from "@/src/lib/firebase/serverApp";

export default async function ReviewsList({ venueId, userId }) {
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const reviews = await getReviewsByVenueId(
    getFirestore(firebaseServerApp),
    venueId
  );

  return (
    <div className="page-container">
      <ReviewsListClient
        initialReviews={reviews}
        venueId={venueId}
        userId={userId}
      />
    </div>
  );
}

export function ReviewsListSkeleton({ numReviews }) {
  const count = Math.max(Number(numReviews) || 2, 1);
  return (
    <div className="page-container">
      <section className="reviews-section" aria-busy="true">
        <h2>Community reviews</h2>
        <ul className="reviews">
          {Array(count)
            .fill(0)
            .map((_, index) => (
              <ReviewSkeleton key={`loading-review-${index}`} />
            ))}
        </ul>
      </section>
    </div>
  );
}
