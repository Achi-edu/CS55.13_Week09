import {
  generateFakeVenuesAndReviews,
  removedVenueNames,
} from "@/src/lib/fakeVenues.js";

import {
  collection,
  onSnapshot,
  query,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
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

/** Recompute venue avgRating / numRatings / sumRating from the ratings subcollection. */
export async function recomputeVenueAggregates(firestoreDb = db, venueId) {
  if (!venueId) {
    throw new Error("No venue ID has been provided.");
  }

  const ratingsSnap = await getDocs(
    collection(firestoreDb, "venues", venueId, "ratings")
  );
  let sumRating = 0;
  ratingsSnap.forEach((ratingDoc) => {
    sumRating += Number(ratingDoc.data().rating) || 0;
  });
  const numRatings = ratingsSnap.size;
  const avgRating = numRatings ? sumRating / numRatings : 0;

  await updateDoc(doc(firestoreDb, "venues", venueId), {
    sumRating,
    numRatings,
    avgRating,
  });

  return { sumRating, numRatings, avgRating };
}

export async function updateVenueDetails(venueId, updates) {
  if (!venueId) {
    throw new Error("No venue ID has been provided.");
  }

  const {
    name: _name,
    avgRating: _avg,
    numRatings: _num,
    sumRating: _sum,
    timestamp: _ts,
    id: _id,
    ...allowed
  } = updates;

  await updateDoc(doc(db, "venues", venueId), allowed);
}

const updateWithRating = async (
  transaction,
  docRef,
  newRatingDocument,
  review
) => {
  const venue = await transaction.get(docRef);
  const data = venue.data();
  const ratingValue = Number(review.rating);
  if (!Number.isFinite(ratingValue) || ratingValue < 1 || ratingValue > 5) {
    throw new Error("A valid star rating (1–5) is required.");
  }

  const newNumRatings = data?.numRatings ? data.numRatings + 1 : 1;
  const newSumRating = (data?.sumRating || 0) + ratingValue;
  const newAverage = newSumRating / newNumRatings;

  transaction.update(docRef, {
    numRatings: newNumRatings,
    sumRating: newSumRating,
    avgRating: newAverage,
  });

  const { photo, ...rest } = review;
  transaction.set(newRatingDocument, {
    ...rest,
    rating: ratingValue,
    ...(photo ? { photo } : {}),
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
  const curatedNames = new Set(data.map(({ venueData }) => venueData.name));
  const removeNames = new Set(removedVenueNames);

  const existingSnap = await getDocs(collection(db, "venues"));
  const existingByName = new Map();

  const deleteVenueTree = async (venueId) => {
    const ratingsSnap = await getDocs(
      collection(db, "venues", venueId, "ratings")
    );
    await Promise.all(ratingsSnap.docs.map((r) => deleteDoc(r.ref)));
    await deleteDoc(doc(db, "venues", venueId));
  };

  for (const docSnap of existingSnap.docs) {
    const name = docSnap.data().name;

    // Drop legacy / unwanted venues (e.g. Riverfront Pavilion)
    if (removeNames.has(name) || !curatedNames.has(name)) {
      try {
        await deleteVenueTree(docSnap.id);
        existingByName.delete(name);
      } catch (e) {
        console.error("Error removing venue", name, e);
      }
      continue;
    }

    // Keep one doc per curated name; delete duplicates (e.g. Berkeley Square x2)
    if (existingByName.has(name)) {
      try {
        await deleteVenueTree(docSnap.id);
      } catch (e) {
        console.error("Error removing duplicate venue", name, e);
      }
      continue;
    }

    existingByName.set(name, docSnap.id);
  }

  for (const { venueData, ratingsData } of data) {
    try {
      const existingId = existingByName.get(venueData.name);

      if (existingId) {
        // Keep name unchanged (required by security rules); refresh photo + metadata.
        // Do not overwrite aggregates from seed — recompute from real ratings docs.
        const {
          name: _name,
          timestamp: _ts,
          avgRating: _avg,
          numRatings: _num,
          sumRating: _sum,
          ...updatable
        } = venueData;
        await updateDoc(doc(db, "venues", existingId), updatable);
        await recomputeVenueAggregates(db, existingId);
        continue;
      }

      const docRef = await addDoc(collection(db, "venues"), venueData);

      for (const ratingData of ratingsData) {
        await addDoc(
          collection(db, "venues", docRef.id, "ratings"),
          ratingData
        );
      }
    } catch (e) {
      console.log("There was an error adding/updating the document");
      console.error("Error adding document: ", e);
    }
  }
}
