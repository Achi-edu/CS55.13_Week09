"use client";

// Individual venue detail — data from app/venue/[id]/page.jsx

import { React, useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { getVenueSnapshotById } from "@/src/lib/firebase/firestore.js";
import { useUser } from "@/src/lib/getUser";
import VenueDetails from "@/src/components/VenueDetails.jsx";
import { updateVenueImage } from "@/src/lib/firebase/storage.js";

const ReviewDialog = dynamic(() => import("@/src/components/ReviewDialog.jsx"));

export default function Venue({
  id,
  initialVenue,
  initialUserId,
  children,
}) {
  const [venueDetails, setVenueDetails] = useState(initialVenue);
  const [isOpen, setIsOpen] = useState(false);

  const userId = useUser()?.uid || initialUserId;
  const [review, setReview] = useState({
    rating: 0,
    text: "",
  });

  const onChange = (value, name) => {
    setReview({ ...review, [name]: value });
  };

  async function handleVenueImage(target) {
    const image = target.files ? target.files[0] : null;
    if (!image) {
      return;
    }

    const imageURL = await updateVenueImage(id, image);
    setVenueDetails({ ...venueDetails, photo: imageURL });
  }

  const handleClose = () => {
    setIsOpen(false);
    setReview({ rating: 0, text: "" });
  };

  useEffect(() => {
    return getVenueSnapshotById(id, (data) => {
      setVenueDetails(data);
    });
  }, [id]);

  return (
    <>
      <VenueDetails
        venue={venueDetails}
        userId={userId}
        handleVenueImage={handleVenueImage}
        setIsOpen={setIsOpen}
        isOpen={isOpen}
      >
        {children}
      </VenueDetails>
      {userId && (
        <Suspense fallback={<p>Loading...</p>}>
          <ReviewDialog
            isOpen={isOpen}
            handleClose={handleClose}
            review={review}
            onChange={onChange}
            userId={userId}
            id={id}
          />
        </Suspense>
      )}
    </>
  );
}
