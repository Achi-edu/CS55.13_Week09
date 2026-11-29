import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

import { storage } from "@/src/lib/firebase/clientApp";

import { updateVenueImageReference } from "@/src/lib/firebase/firestore";

export async function updateVenueImage(venueId, image) {
  try {
    if (!venueId) {
      throw new Error("No venue ID has been provided.");
    }

    if (!image || !image.name) {
      throw new Error("A valid image has not been provided.");
    }

    const publicImageUrl = await uploadImage(
      `images/${venueId}/${image.name}`,
      image
    );
    await updateVenueImageReference(venueId, publicImageUrl);

    return publicImageUrl;
  } catch (error) {
    console.error("Error processing request:", error);
    throw error;
  }
}

/** Upload a review photo; returns the public download URL (does not write Firestore). */
export async function uploadReviewImage(venueId, image) {
  if (!venueId) {
    throw new Error("No venue ID has been provided.");
  }

  if (!image || !image.name) {
    throw new Error("A valid image has not been provided.");
  }

  const safeName = image.name.replace(/[^\w.\-]+/g, "_");
  const filePath = `images/${venueId}/reviews/${Date.now()}_${safeName}`;
  return uploadImage(filePath, image);
}

async function uploadImage(filePath, image) {
  const newImageRef = ref(storage, filePath);
  await uploadBytesResumable(newImageRef, image);
  return await getDownloadURL(newImageRef);
}
