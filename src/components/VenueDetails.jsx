import RatingDisplay from "@/src/components/RatingDisplay.jsx";
import BackToExplore from "@/src/components/BackToExplore.jsx";

const VenueDetails = ({
  venue,
  userId,
  setIsReviewOpen,
  setIsEditOpen,
  children,
}) => {
  const closedLabel =
    venue.status === "closed"
      ? `Closed${venue.closedYear ? ` (${venue.closedYear})` : ""}`
      : null;

  return (
    <section className="venue-detail">
      <div className="page-container venue-detail__nav">
        <BackToExplore />
      </div>

      <div className="venue-hero">
        <img
          className="venue-hero__media"
          src={venue.photo || "/venuesoundboard.svg"}
          alt=""
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/venuesoundboard.svg";
          }}
        />
        <div className="venue-hero__scrim" aria-hidden="true" />
        <div className="page-container venue-hero__content">
          <p className="venue-hero__eyebrow">
            {[venue.type, `${venue.city}, ${venue.state}`, closedLabel]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <h1 className="venue-hero__title">{venue.name}</h1>
          <RatingDisplay
            avgRating={venue.avgRating}
            numRatings={venue.numRatings}
            size="lg"
          />
          <ul className="venue-hero__facts">
            {venue.price ? <li>{"$".repeat(venue.price)}</li> : null}
            {venue.agePolicy ? <li>{venue.agePolicy}</li> : null}
            {venue.foodOptions ? <li>{venue.foodOptions}</li> : null}
          </ul>
          {venue.description ? (
            <p className="venue-hero__description">{venue.description}</p>
          ) : null}
        </div>
      </div>

      <div className="page-container venue-detail__body">
        <div className="venue-actions">
          {userId ? (
            <>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setIsReviewOpen(true)}
              >
                <i className="fa-solid fa-pen-to-square" aria-hidden="true" />
                Write a review
              </button>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setIsEditOpen(true)}
              >
                Edit venue
              </button>
            </>
          ) : (
            <p className="venue-actions__hint">
              Sign in to write a review or edit this venue.
            </p>
          )}
        </div>

        {children}
      </div>
    </section>
  );
};

export default VenueDetails;
