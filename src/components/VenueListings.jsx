"use client";

// Venue listings page — receives initial venues and URL search params from page.js

import Link from "next/link";
import { React, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import renderStars from "@/src/components/Stars.jsx";
import { getVenuesSnapshot } from "@/src/lib/firebase/firestore.js";
import Filters from "@/src/components/Filters.jsx";

const VenueItem = ({ venue }) => (
  <li key={venue.id}>
    <Link href={`/venue/${venue.id}`}>
      <ActiveVenue venue={venue} />
    </Link>
  </li>
);

const ActiveVenue = ({ venue }) => (
  <div>
    <ImageCover photo={venue.photo} name={venue.name} />
    <VenueCardDetails venue={venue} />
  </div>
);

const ImageCover = ({ photo, name }) => (
  <div className="image-cover">
    <img src={photo} alt={name} />
  </div>
);

const VenueCardDetails = ({ venue }) => (
  <div className="venue__details">
    <h2>{venue.name}</h2>
    <VenueRating venue={venue} />
    <VenueMetadata venue={venue} />
  </div>
);

const VenueRating = ({ venue }) => (
  <div className="venue__rating">
    <ul>{renderStars(venue.avgRating)}</ul>
    <span>({venue.numRatings})</span>
  </div>
);

const VenueMetadata = ({ venue }) => (
  <div className="venue__meta">
    <p>
      {venue.type} | {venue.city}, {venue.state}
      {venue.status === "closed" ? " · Closed" : ""}
    </p>
    <p>{"$".repeat(venue.price)}</p>
  </div>
);

export default function VenueListings({ initialVenues, searchParams }) {
  const router = useRouter();

  const initialFilters = {
    city: searchParams.city || "",
    type: searchParams.type || "",
    state: searchParams.state || "",
    status: searchParams.status || "",
    price: searchParams.price || "",
    sort: searchParams.sort || "",
  };

  const [venues, setVenues] = useState(initialVenues);
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => {
    routerWithFilters(router, filters);
  }, [router, filters]);

  useEffect(() => {
    return getVenuesSnapshot((data) => {
      setVenues(data);
    }, filters);
  }, [filters]);

  return (
    <article>
      <Filters filters={filters} setFilters={setFilters} />
      <ul className="venues">
        {venues.map((venue) => (
          <VenueItem key={venue.id} venue={venue} />
        ))}
      </ul>
    </article>
  );
}

function routerWithFilters(router, filters) {
  const queryParams = new URLSearchParams();

  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== "") {
      queryParams.append(key, value);
    }
  }

  const queryString = queryParams.toString();
  router.push(`?${queryString}`);
}
