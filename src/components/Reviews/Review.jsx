import { ReviewRating } from "@/src/components/RatingDisplay.jsx";

export function Review({ rating, text, timestamp, photo }) {
  const date =
    timestamp instanceof Date ? timestamp : new Date(timestamp);

  return (
    <li className="review-card">
      <div className="review-card__header">
        <ReviewRating rating={rating} />
        <time dateTime={date.toISOString()}>
          {new Intl.DateTimeFormat("en-GB", {
            dateStyle: "medium",
          }).format(date)}
        </time>
      </div>
      <p className="review-card__text">{text}</p>
      {photo ? (
        <img src={photo} alt="" className="review-card__photo" />
      ) : null}
    </li>
  );
}

export function ReviewSkeleton() {
  return (
    <li className="review-card review-card--skeleton" aria-hidden="true">
      <div className="skeleton-line skeleton-line--md" />
      <div className="skeleton-line skeleton-line--lg" />
    </li>
  );
}
