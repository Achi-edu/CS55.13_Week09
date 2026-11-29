// Venue metadata, image upload, and open-review actions

import React from "react";
import renderStars from "@/src/components/Stars.jsx";

const VenueDetails = ({
  venue,
  userId,
  handleVenueImage,
  setIsOpen,
  isOpen,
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
                setIsOpen(!isOpen);
              }}
            >
              <i className="fa-solid fa-pen-to-square" aria-hidden="true" />
            </button>

            <label
              htmlFor="upload-image"
              className="action-btn add"
              title="Upload a new venue photo"
              aria-label="Upload a new venue photo"
            >
              <input
                type="file"
                id="upload-image"
                accept="image/*"
                className="file-input"
                onChange={(event) => handleVenueImage(event.target)}
              />
              <i className="fa-solid fa-camera" aria-hidden="true" />
            </label>
          </>
        )}
      </div>

      <div className="details__container">
        <div className="details">
          <h2>{venue.name}</h2>

          <div className="venue__rating">
            <ul>{renderStars(venue.avgRating)}</ul>

            <span>({venue.numRatings})</span>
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
          <p>{"$".repeat(venue.price)}</p>
          {children}
        </div>
      </div>
    </section>
  );
};

export default VenueDetails;
