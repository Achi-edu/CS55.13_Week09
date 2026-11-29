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

    const publicImageUrl = await uploadImage(venueId, image);
    await updateVenueImageReference(venueId, publicImageUrl);

    return publicImageUrl;
  } catch (error) {
    console.error("Error processing request:", error);
  }
}

async function uploadImage(venueId, image) {
  const filePath = `images/${venueId}/${image.name}`;
  const newImageRef = ref(storage, filePath);
  await uploadBytesResumable(newImageRef, image);

  return await getDownloadURL(newImageRef);
}
