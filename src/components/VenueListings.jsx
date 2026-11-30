"use client";

// Venue listings page — receives initial venues and URL search params from page.js

import Link from "next/link";
import { React, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import RatingDisplay from "@/src/components/RatingDisplay.jsx";
import { getVenuesSnapshot } from "@/src/lib/firebase/firestore.js";
import Filters from "@/src/components/Filters.jsx";

const VenueItem = ({ venue }) => (
  <li className="venue-card">
    <Link href={`/venue/${venue.id}`} className="venue-card__link">
      <div className="venue-card__image-wrap">
        <img
          className="venue-card__image"
          src={venue.photo || "/venuesoundboard.svg"}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/venuesoundboard.svg";
          }}
        />
      </div>
      <div className="venue-card__content">
        <h2 className="venue-card__title">{venue.name}</h2>
        <RatingDisplay
          avgRating={venue.avgRating}
          numRatings={venue.numRatings}
          size="sm"
        />
        <p className="venue-card__location">
          {venue.city}, {venue.state}
        </p>
        <div className="venue-card__meta">
          <span>{venue.type}</span>
          <span>{"$".repeat(venue.price || 1)}</span>
          {venue.status === "closed" ? (
            <span className="venue-card__status">Closed</span>
          ) : null}
        </div>
      </div>
    </Link>
  </li>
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
    <div className="page-container directory">
      <Filters
        filters={filters}
        setFilters={setFilters}
        resultCount={venues.length}
      />

      {venues.length === 0 ? (
        <div className="empty-state" role="status">
          <p>No venues match these filters.</p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() =>
              setFilters((prev) => ({
                ...prev,
                city: "",
                type: "",
                state: "",
                status: "",
                price: "",
              }))
            }
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <ul className="venue-grid">
          {venues.map((venue) => (
            <VenueItem key={venue.id} venue={venue} />
          ))}
        </ul>
      )}
    </div>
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
