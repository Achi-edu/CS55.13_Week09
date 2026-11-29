import {
  randomNumberBetween,
  getRandomDateAfter,
  getRandomDateBefore,
} from "@/src/lib/utils.js";
import { randomData } from "@/src/lib/randomData.js";

import { Timestamp } from "firebase/firestore";

export async function generateFakeVenuesAndReviews() {
  const venuesToAdd = 5;
  const data = [];

  for (let i = 0; i < venuesToAdd; i++) {
    const venueTimestamp = Timestamp.fromDate(getRandomDateBefore());

    const ratingsData = [];

    for (let j = 0; j < randomNumberBetween(0, 5); j++) {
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

    const avgRating = ratingsData.length
      ? ratingsData.reduce(
          (accumulator, currentValue) => accumulator + currentValue.rating,
          0
        ) / ratingsData.length
      : 0;

    const location =
      randomData.venueLocations[
        randomNumberBetween(0, randomData.venueLocations.length - 1)
      ];
    const status = randomNumberBetween(1, 10) <= 8 ? "open" : "closed";

    const venueData = {
      name: randomData.venueNames[
        randomNumberBetween(0, randomData.venueNames.length - 1)
      ],
      description: "Live music venue reviewed by attendees.",
      type: randomData.venueTypes[
        randomNumberBetween(0, randomData.venueTypes.length - 1)
      ],
      neighborhood: location.neighborhood,
      city: location.city,
      county: location.county,
      state: location.state,
      price: randomNumberBetween(1, 3),
      agePolicy:
        randomData.agePolicies[
          randomNumberBetween(0, randomData.agePolicies.length - 1)
        ],
      foodOptions:
        randomData.foodOptions[
          randomNumberBetween(0, randomData.foodOptions.length - 1)
        ],
      status,
      closedYear: status === "closed" ? randomNumberBetween(2015, 2024) : null,
      avgRating,
      numRatings: ratingsData.length,
      sumRating: ratingsData.reduce(
        (accumulator, currentValue) => accumulator + currentValue.rating,
        0
      ),
      photo: `https://picsum.photos/seed/venuesoundboard-${randomNumberBetween(
        1,
        200
      )}/800/600`,
      timestamp: venueTimestamp,
    };

    data.push({
      venueData,
      ratingsData,
    });
  }
  return data;
}
