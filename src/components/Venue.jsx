"use client";

// Individual venue detail — data from app/venue/[id]/page.jsx

import { React, useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import {
  getVenueSnapshotById,
  recomputeVenueAggregates,
} from "@/src/lib/firebase/firestore.js";
import { useUser } from "@/src/lib/getUser";
import VenueDetails from "@/src/components/VenueDetails.jsx";

const ReviewDialog = dynamic(() => import("@/src/components/ReviewDialog.jsx"));
const EditVenueDialog = dynamic(
  () => import("@/src/components/EditVenueDialog.jsx")
);

export default function Venue({
  id,
  initialVenue,
  initialUserId,
  children,
}) {
  const [venueDetails, setVenueDetails] = useState(initialVenue);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const userId = useUser()?.uid || initialUserId;
  const [review, setReview] = useState({
    rating: 0,
    text: "",
  });

  const onChange = (value, name) => {
    setReview({ ...review, [name]: value });
  };

  const handleReviewClose = () => {
    setIsReviewOpen(false);
    setReview({ rating: 0, text: "" });
  };

  const handleEditClose = () => {
    setIsEditOpen(false);
  };

  useEffect(() => {
    return getVenueSnapshotById(id, (data) => {
      setVenueDetails(data);
    });
  }, [id]);

  // Keep venue.avgRating aligned with the ratings subcollection
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await recomputeVenueAggregates(undefined, id);
      } catch (error) {
        if (!cancelled) {
          console.error("Could not sync venue rating aggregates", error);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <>
      <VenueDetails
        venue={venueDetails}
        userId={userId}
        setIsReviewOpen={setIsReviewOpen}
        setIsEditOpen={setIsEditOpen}
      >
        {children}
      </VenueDetails>
      {userId && (
        <Suspense fallback={<p>Loading...</p>}>
          <ReviewDialog
            isOpen={isReviewOpen}
            handleClose={handleReviewClose}
            review={review}
            onChange={onChange}
            userId={userId}
            id={id}
            venueName={venueDetails?.name || ""}
          />
          <EditVenueDialog
            isOpen={isEditOpen}
            handleClose={handleEditClose}
            venue={venueDetails}
            venueId={id}
          />
        </Suspense>
      )}
    </>
  );
}
