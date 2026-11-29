// Random venue data that is added to Firestore
// After you've signed into VenueSoundboard, click the dropdown
// menu in the top right corner and select "Add sample venues"

export const randomData = {
  venueNames: [
    "The Fillmore West",
    "Echo Chamber Hall",
    "Blue Note Annex",
    "Harbor Stage",
    "Neon Alley Club",
    "Cathedral Sound",
    "The Velvet Room",
    "Pier 9 Live",
    "Warehouse 12",
    "Moonlight Amphitheater",
    "Redwood Room",
    "Signal House",
    "The Brass Rail",
    "Oak Street Ballroom",
    "Static Factory",
    "Riverfront Pavilion",
    "The Marquee Loft",
    "Copper & Smoke",
    "Nightshift Theater",
    "Golden Gate Club",
    "Bassline Basement",
    "Skyline Arena Annex",
    "The Listening Room",
    "Foghorn Tavern",
    "Canvas Concert Hall",
  ],
  venueLocations: [
    {
      neighborhood: "Mission",
      city: "San Francisco",
      county: "San Francisco",
      state: "CA",
    },
    {
      neighborhood: "Uptown",
      city: "Oakland",
      county: "Alameda",
      state: "CA",
    },
    {
      neighborhood: "Downtown",
      city: "Berkeley",
      county: "Alameda",
      state: "CA",
    },
    {
      neighborhood: "Arts District",
      city: "Los Angeles",
      county: "Los Angeles",
      state: "CA",
    },
    {
      neighborhood: "Pearl District",
      city: "Portland",
      county: "Multnomah",
      state: "OR",
    },
    {
      neighborhood: "Capitol Hill",
      city: "Seattle",
      county: "King",
      state: "WA",
    },
    {
      neighborhood: "Williamsburg",
      city: "Brooklyn",
      county: "Kings",
      state: "NY",
    },
    {
      neighborhood: "East Austin",
      city: "Austin",
      county: "Travis",
      state: "TX",
    },
    {
      neighborhood: "French Quarter",
      city: "New Orleans",
      county: "Orleans",
      state: "LA",
    },
    {
      neighborhood: "Wicker Park",
      city: "Chicago",
      county: "Cook",
      state: "IL",
    },
  ],
  venueTypes: ["Club", "Theater", "Arena", "Outdoor", "Bar"],
  agePolicies: ["all-ages", "18+", "21+"],
  foodOptions: [
    "venue kitchen",
    "food trucks",
    "bars nearby only",
    "full bar + snacks",
    "partner restaurants across the street",
  ],
  venueReviews: [
    {
      text: "Great sound and clear sightlines from the balcony.",
      rating: 5,
    },
    {
      text: "Parking was easy; bathrooms were clean between sets.",
      rating: 5,
    },
    {
      text: "Drinks were pricey but the acoustics were excellent.",
      rating: 5,
    },
    {
      text: "Best seats are center-left; staff kept the floor moving.",
      rating: 5,
    },
    {
      text: "Solid venue — good sound, decent bar, tight security.",
      rating: 4,
    },
    {
      text: "Loved the vibe; bathrooms got crowded at intermission.",
      rating: 4,
    },
    {
      text: "Street parking was rough; rideshare drop-off worked fine.",
      rating: 4,
    },
    {
      text: "Okay sightlines if you stand; seated rows feel cramped.",
      rating: 3,
    },
    {
      text: "Sound was muddy near the bar; better toward the stage.",
      rating: 3,
    },
    {
      text: "Average night — drinks fine, bathrooms need attention.",
      rating: 3,
    },
    {
      text: "Long entry line and limited food options nearby.",
      rating: 2,
    },
    {
      text: "Blocked views from the side and loud HVAC near seats.",
      rating: 2,
    },
    {
      text: "Nightmare parking and slow bar service all night.",
      rating: 1,
    },
    {
      text: "Would not return — poor sound and unclean bathrooms.",
      rating: 1,
    },
  ],
};
