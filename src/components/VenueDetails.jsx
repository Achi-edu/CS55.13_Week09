// Venue metadata and action buttons (review + edit venue)

import React from "react";
import renderStars from "@/src/components/Stars.jsx";

const VenueDetails = ({
  venue,
  userId,
  setIsReviewOpen,
  isReviewOpen,
  setIsEditOpen,
  children,
}) => {
  return (
    <section className="img__section">
      <img src={venue.photo} alt={venue.name} />

      <div className="actions">
        {userId && (
          <>
            <button
              type="button"
              className="action-btn review"
              title="Write a review"
              aria-label="Write a review"
              onClick={() => {
                setIsReviewOpen(!isReviewOpen);
              }}
            >
              <i className="fa-solid fa-pen-to-square" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="action-btn edit"
              title="Edit venue details"
              aria-label="Edit venue details"
              onClick={() => setIsEditOpen(true)}
            >
              <i className="fa-solid fa-pen" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="details__container">
        <div className="details">
          <h2>{venue.name}</h2>

          <div className="venue__rating">
            <ul>{renderStars(venue.avgRating || 0)}</ul>

            <span>({venue.numRatings || 0})</span>
          </div>

          <p>
            {venue.type} | {venue.city}, {venue.state}
            {venue.status === "closed"
              ? ` · Closed${venue.closedYear ? ` (${venue.closedYear})` : ""}`
              : ""}
          </p>
          <p>
            {venue.agePolicy} · {venue.foodOptions}
          </p>
          <p>{"$".repeat(venue.price || 1)}</p>
          {children}
        </div>
      </div>
    </section>
  );
};

export default VenueDetails;
