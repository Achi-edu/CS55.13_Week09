"use client";

import React, { useState, useEffect } from "react";
import { getReviewsSnapshotByVenueId } from "@/src/lib/firebase/firestore.js";
import { Review } from "@/src/components/Reviews/Review";

export default function ReviewsListClient({
  initialReviews,
  venueId,
  userId,
}) {
  const [reviews, setReviews] = useState(initialReviews);

  useEffect(() => {
    return getReviewsSnapshotByVenueId(venueId, (data) => {
      setReviews(data);
    });
  }, [venueId]);

  const count = reviews.length;
  const heading =
    count === 1 ? "Community reviews (1)" : `Community reviews (${count})`;

  return (
    <section className="reviews-section" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading">{heading}</h2>
      {count > 0 ? (
        <ul className="reviews">
          {reviews.map((review) => (
            <Review
              key={review.id}
              rating={review.rating}
              text={review.text}
              timestamp={review.timestamp}
              photo={review.photo}
            />
          ))}
        </ul>
      ) : (
        <div className="empty-state empty-state--compact">
          <p>
            This venue has not been reviewed yet
            {!userId ? " — sign in to add the first one" : ""}.
          </p>
        </div>
      )}
    </section>
  );
}
