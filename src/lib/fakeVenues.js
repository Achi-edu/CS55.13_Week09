import {
  randomNumberBetween,
  getRandomDateAfter,
  getRandomDateBefore,
} from "@/src/lib/utils.js";
import { randomData } from "@/src/lib/randomData.js";

import { Timestamp } from "firebase/firestore";

// Curated Bay Area seed set — photos from Wikimedia Commons (see public/venues/ATTRIBUTION.md)
const bayAreaVenues = [
  {
    name: "Bottom of the Hill",
    description:
      "Intimate Potrero Hill club known for indie, punk, and local bills.",
    type: "Club",
    neighborhood: "Potrero Hill",
    city: "San Francisco",
    county: "San Francisco",
    state: "CA",
    price: 2,
    agePolicy: "21+",
    foodOptions: "full bar + snacks",
    status: "open",
    closedYear: null,
    photo: "/venues/bottom-of-the-hill.jpg",
  },
  {
    name: "The Phoenix Theater",
    description:
      "All-ages Petaluma landmark for touring and North Bay shows.",
    type: "Theater",
    neighborhood: "Downtown",
    city: "Petaluma",
    county: "Sonoma",
    state: "CA",
    price: 1,
    agePolicy: "all-ages",
    foodOptions: "bars nearby only",
    status: "open",
    closedYear: null,
    photo: "/venues/phoenix-theater.jpg",
  },
  {
    name: "The Fillmore",
    description: "Historic Geary Boulevard hall with classic SF concert energy.",
    type: "Theater",
    neighborhood: "Western Addition",
    city: "San Francisco",
    county: "San Francisco",
    state: "CA",
    price: 3,
    agePolicy: "all-ages",
    foodOptions: "venue kitchen",
    status: "open",
    closedYear: null,
    photo: "/venues/the-fillmore.jpg",
  },
  {
    name: "The Independent",
    description: "Divisadero mid-size room with strong sightlines and sound.",
    type: "Club",
    neighborhood: "Divisadero",
    city: "San Francisco",
    county: "San Francisco",
    state: "CA",
    price: 2,
    agePolicy: "18+",
    foodOptions: "full bar + snacks",
    status: "open",
    closedYear: null,
    photo: "/venues/the-independent.jpg?v=2",
  },
  {
    name: "Great American Music Hall",
    description: "Ornate Tenderloin theater for seated and standing shows.",
    type: "Theater",
    neighborhood: "Tenderloin",
    city: "San Francisco",
    county: "San Francisco",
    state: "CA",
    price: 2,
    agePolicy: "all-ages",
    foodOptions: "venue kitchen",
    status: "open",
    closedYear: null,
    photo: "/venues/great-american-music-hall.jpg",
  },
  {
    name: "Fox Theater",
    description: "Restored Oakland palace for larger touring productions.",
    type: "Theater",
    neighborhood: "Uptown",
    city: "Oakland",
    county: "Alameda",
    state: "CA",
    price: 3,
    agePolicy: "all-ages",
    foodOptions: "full bar + snacks",
    status: "open",
    closedYear: null,
    photo: "/venues/fox-oakland.jpg",
  },
  {
    name: "The New Parish",
    description: "Downtown Oakland club with a tight floor and late sets.",
    type: "Club",
    neighborhood: "Downtown",
    city: "Oakland",
    county: "Alameda",
    state: "CA",
    price: 2,
    agePolicy: "21+",
    foodOptions: "partner restaurants across the street",
    status: "open",
    closedYear: null,
    photo: "/venues/new-parish.jpg",
  },
  {
    name: "UC Theatre",
    description: "Berkeley’s big-room stage for campus-adjacent concerts.",
    type: "Theater",
    neighborhood: "Downtown",
    city: "Berkeley",
    county: "Alameda",
    state: "CA",
    price: 2,
    agePolicy: "all-ages",
    foodOptions: "bars nearby only",
    status: "open",
    closedYear: null,
    photo: "/venues/uc-theatre.jpg",
  },
  {
    name: "The Catalyst",
    description: "Santa Cruz mainstay for campus tours and westside bills.",
    type: "Club",
    neighborhood: "Downtown",
    city: "Santa Cruz",
    county: "Santa Cruz",
    state: "CA",
    price: 2,
    agePolicy: "18+",
    foodOptions: "full bar + snacks",
    status: "open",
    closedYear: null,
    photo: "/venues/the-catalyst.jpg",
  },
  {
    name: "The Chapel",
    description: "Mission District former church with warm acoustics.",
    type: "Club",
    neighborhood: "Mission",
    city: "San Francisco",
    county: "San Francisco",
    state: "CA",
    price: 2,
    agePolicy: "21+",
    foodOptions: "full bar + snacks",
    status: "open",
    closedYear: null,
    photo: "/venues/the-chapel.jpg?v=2",
  },
  {
    name: "Greek Theatre",
    description: "Open-air Berkeley amphitheater with hillside views.",
    type: "Outdoor",
    neighborhood: "UC Berkeley",
    city: "Berkeley",
    county: "Alameda",
    state: "CA",
    price: 3,
    agePolicy: "all-ages",
    foodOptions: "food trucks",
    status: "open",
    closedYear: null,
    photo: "/venues/greek-theatre.jpg",
  },
  {
    name: "Slim's",
    description: "Beloved SF rock room (closed) still talked about by locals.",
    type: "Club",
    neighborhood: "SOMA",
    city: "San Francisco",
    county: "San Francisco",
    state: "CA",
    price: 2,
    agePolicy: "21+",
    foodOptions: "full bar + snacks",
    status: "closed",
    closedYear: 2020,
    photo: "/venues/slims.jpg",
  },
  {
    name: "Berkeley Square",
    description:
      "Legendary University Ave club (closed) that hosted punk, alt, and indie bills through the ’80s and ’90s.",
    type: "Club",
    neighborhood: "Downtown",
    city: "Berkeley",
    county: "Alameda",
    state: "CA",
    price: 1,
    agePolicy: "18+",
    foodOptions: "venue kitchen",
    status: "closed",
    closedYear: 1996,
    photo: "/venues/berkeley-square.png",
  },
];

/** Names that should never appear in the seeded list (legacy random data). */
export const removedVenueNames = [
  "Riverfront Pavilion",
  "Redwood Room",
  "Skyline Arena Annex",
];

function buildRatings(venueTimestamp) {
  const ratingsData = [];
  for (let j = 0; j < randomNumberBetween(1, 5); j++) {
    const ratingTimestamp = Timestamp.fromDate(
      getRandomDateAfter(venueTimestamp.toDate())
    );
    const review =
      randomData.venueReviews[
        randomNumberBetween(0, randomData.venueReviews.length - 1)
      ];
    ratingsData.push({
      rating: review.rating,
      text: review.text,
      userId: `User #${randomNumberBetween()}`,
      timestamp: ratingTimestamp,
    });
  }
  return ratingsData;
}

export async function generateFakeVenuesAndReviews() {
  const data = [];

  for (const venue of bayAreaVenues) {
    const venueTimestamp = Timestamp.fromDate(getRandomDateBefore());
    const ratingsData = buildRatings(venueTimestamp);
    const sumRating = ratingsData.reduce(
      (accumulator, currentValue) => accumulator + currentValue.rating,
      0
    );
    const avgRating = ratingsData.length ? sumRating / ratingsData.length : 0;

    data.push({
      venueData: {
        ...venue,
        avgRating,
        numRatings: ratingsData.length,
        sumRating,
        timestamp: venueTimestamp,
      },
      ratingsData,
    });
  }

  return data;
}
