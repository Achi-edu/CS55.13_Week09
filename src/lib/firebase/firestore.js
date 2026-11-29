import { generateFakeVenuesAndReviews } from "@/src/lib/fakeVenues.js";

import {
  collection,
  onSnapshot,
  query,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  orderBy,
  Timestamp,
  runTransaction,
  where,
  addDoc,
} from "firebase/firestore";

import { db } from "@/src/lib/firebase/clientApp";

export async function updateVenueImageReference(venueId, publicImageUrl) {
  const venueRef = doc(collection(db, "venues"), venueId);
  if (venueRef) {
    await updateDoc(venueRef, { photo: publicImageUrl });
  }
}

const updateWithRating = async (
  transaction,
  docRef,
  newRatingDocument,
  review
) => {
  const venue = await transaction.get(docRef);
  const data = venue.data();
  const newNumRatings = data?.numRatings ? data.numRatings + 1 : 1;
  const newSumRating = (data?.sumRating || 0) + Number(review.rating);
  const newAverage = newSumRating / newNumRatings;

  transaction.update(docRef, {
    numRatings: newNumRatings,
    sumRating: newSumRating,
    avgRating: newAverage,
  });

  transaction.set(newRatingDocument, {
    ...review,
    timestamp: Timestamp.fromDate(new Date()),
  });
};

export async function addReviewToVenue(firestoreDb, venueId, review) {
  if (!venueId) {
    throw new Error("No venue ID has been provided.");
  }

  if (!review) {
    throw new Error("A valid review has not been provided.");
  }

  try {
    const docRef = doc(collection(firestoreDb, "venues"), venueId);
    const newRatingDocument = doc(
      collection(firestoreDb, `venues/${venueId}/ratings`)
    );

    await runTransaction(firestoreDb, (transaction) =>
      updateWithRating(transaction, docRef, newRatingDocument, review)
    );
  } catch (error) {
    console.error("There was an error adding the rating to the venue", error);
    throw error;
  }
}

function applyQueryFilters(q, { type, city, state, status, price, sort }) {
  if (type) {
    q = query(q, where("type", "==", type));
  }
  if (city) {
    q = query(q, where("city", "==", city));
  }
  if (state) {
    q = query(q, where("state", "==", state));
  }
  if (status) {
    q = query(q, where("status", "==", status));
  }
  if (price) {
    q = query(q, where("price", "==", price.length));
  }
  if (sort === "Rating" || !sort) {
    q = query(q, orderBy("avgRating", "desc"));
  } else if (sort === "Review") {
    q = query(q, orderBy("numRatings", "desc"));
  }
  return q;
}

export async function getVenues(firestoreDb = db, filters = {}) {
  let q = query(collection(firestoreDb, "venues"));

  q = applyQueryFilters(q, filters);
  const results = await getDocs(q);
  return results.docs.map((docSnap) => {
    return {
      id: docSnap.id,
      ...docSnap.data(),
      timestamp: docSnap.data().timestamp.toDate(),
    };
  });
}

export function getVenuesSnapshot(cb, filters = {}) {
  if (typeof cb !== "function") {
    console.log("Error: The callback parameter is not a function");
    return;
  }

  let q = query(collection(db, "venues"));
  q = applyQueryFilters(q, filters);

  return onSnapshot(q, (querySnapshot) => {
    const results = querySnapshot.docs.map((docSnap) => {
      return {
        id: docSnap.id,
        ...docSnap.data(),
        timestamp: docSnap.data().timestamp.toDate(),
      };
    });

    cb(results);
  });
}

export async function getVenueById(firestoreDb, venueId) {
  if (!venueId) {
    console.log("Error: Invalid ID received: ", venueId);
    return;
  }
  const docRef = doc(firestoreDb, "venues", venueId);
  const docSnap = await getDoc(docRef);
  return {
    ...docSnap.data(),
    timestamp: docSnap.data().timestamp.toDate(),
  };
}

export function getVenueSnapshotById(venueId, cb) {
  if (!venueId) {
    console.log("Error: Invalid ID received: ", venueId);
    return;
  }

  if (typeof cb !== "function") {
    console.log("Error: The callback parameter is not a function");
    return;
  }

  const docRef = doc(db, "venues", venueId);
  return onSnapshot(docRef, (docSnap) => {
    cb({
      ...docSnap.data(),
      timestamp: docSnap.data().timestamp.toDate(),
    });
  });
}

export async function getReviewsByVenueId(firestoreDb, venueId) {
  if (!venueId) {
    console.log("Error: Invalid venueId received: ", venueId);
    return;
  }

  const q = query(
    collection(firestoreDb, "venues", venueId, "ratings"),
    orderBy("timestamp", "desc")
  );

  const results = await getDocs(q);
  return results.docs.map((docSnap) => {
    return {
      id: docSnap.id,
      ...docSnap.data(),
      timestamp: docSnap.data().timestamp.toDate(),
    };
  });
}

export function getReviewsSnapshotByVenueId(venueId, cb) {
  if (!venueId) {
    console.log("Error: Invalid venueId received: ", venueId);
    return;
  }

  const q = query(
    collection(db, "venues", venueId, "ratings"),
    orderBy("timestamp", "desc")
  );
  return onSnapshot(q, (querySnapshot) => {
    const results = querySnapshot.docs.map((docSnap) => {
      return {
        id: docSnap.id,
        ...docSnap.data(),
        timestamp: docSnap.data().timestamp.toDate(),
      };
    });
    cb(results);
  });
}

export async function addFakeVenuesAndReviews() {
  const data = await generateFakeVenuesAndReviews();
  for (const { venueData, ratingsData } of data) {
    try {
      const docRef = await addDoc(collection(db, "venues"), venueData);

      for (const ratingData of ratingsData) {
        await addDoc(
          collection(db, "venues", docRef.id, "ratings"),
          ratingData
        );
      }
    } catch (e) {
      console.log("There was an error adding the document");
      console.error("Error adding document: ", e);
    }
  }
}
