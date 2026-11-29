"use server";

import { addReviewToVenue } from "@/src/lib/firebase/firestore.js";
import { getAuthenticatedAppForUser } from "@/src/lib/firebase/serverApp.js";
import { getFirestore } from "firebase/firestore";

// This is a Server Action
// https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions
export async function handleReviewFormSubmission(data) {
  const { firebaseServerApp } = await getAuthenticatedAppForUser();
  const db = getFirestore(firebaseServerApp);
  const photo = data.get("photo");

  await addReviewToVenue(db, data.get("venueId"), {
    text: data.get("text"),
    rating: data.get("rating"),
    userId: data.get("userId"),
    ...(photo ? { photo } : {}),
  });
}