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
          <img
            alt="review"
            className="review"
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            src="/review.svg"
          />
        )}
        <label
          onChange={(event) => handleVenueImage(event.target)}
          htmlFor="upload-image"
          className="add"
        >
          <input
            name=""
            type="file"
            id="upload-image"
            className="file-input hidden w-full h-full"
          />

          <img className="add-image" src="/add.svg" alt="Add image" />
        </label>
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
