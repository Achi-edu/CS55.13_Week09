// Read-only rating display for cards, hero, and review list

function formatAverage(avgRating) {
  if (!Number.isFinite(avgRating) || avgRating <= 0) {
    return null;
  }
  return (Math.round(avgRating * 10) / 10).toFixed(1);
}

function StarIcon({ filled, fraction = 1, clipId = "star-clip" }) {
  if (fraction < 1 && fraction > 0) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="rating-star"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={24 * fraction} height="24" />
          </clipPath>
        </defs>
        <path
          className="rating-star__empty"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
        />
        <path
          className="rating-star__fill"
          fill="currentColor"
          clipPath={`url(#${clipId})`}
          d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
        />
      </svg>
    );
  }

  if (filled) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="rating-star rating-star--filled"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          stroke="#b8892a"
          strokeWidth="1"
          paintOrder="stroke fill"
          d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="rating-star rating-star--empty"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
      />
    </svg>
  );
}

export default function RatingDisplay({
  avgRating = 0,
  numRatings = 0,
  showCount = true,
  size = "md",
}) {
  const average = Number(avgRating) || 0;
  const count = Number(numRatings) || 0;
  const formatted = formatAverage(average);
  const hasRating = formatted !== null && count > 0;

  const stars = [];
  for (let i = 0; i < 5; i++) {
    const remainder = average - i;
    if (remainder >= 1) {
      stars.push(<StarIcon key={i} filled />);
    } else if (remainder > 0) {
      stars.push(
        <StarIcon
          key={i}
          filled={false}
          fraction={remainder}
          clipId={`star-clip-${i}-${formatted}`}
        />
      );
    } else {
      stars.push(<StarIcon key={i} filled={false} />);
    }
  }

  if (!hasRating) {
    return (
      <div className={`venue-rating venue-rating--${size}`}>
        <span className="venue-rating__empty">Not yet rated</span>
      </div>
    );
  }

  const reviewLabel = count === 1 ? "1 review" : `${count} reviews`;

  return (
    <div className={`venue-rating venue-rating--${size}`}>
      <span className="rating-stars" aria-hidden="true">
        {stars}
      </span>
      <span className="venue-rating__value" aria-hidden="true">
        {formatted}
      </span>
      <span className="visually-hidden">
        Rated {formatted} out of 5 stars
        {showCount ? ` from ${reviewLabel}` : ""}
      </span>
      {showCount ? (
        <span className="review-count" aria-hidden="true">
          · ({reviewLabel})
        </span>
      ) : null}
    </div>
  );
}

/** Individual review score (no aggregate count). */
export function ReviewRating({ rating }) {
  const value = Number(rating) || 0;
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(<StarIcon key={i} filled={i < value} />);
  }

  return (
    <div className="venue-rating venue-rating--sm">
      <span className="rating-stars" aria-hidden="true">
        {stars}
      </span>
      <span className="venue-rating__value" aria-hidden="true">
        {value.toFixed(1)}
      </span>
      <span className="visually-hidden">Rated {value} out of 5 stars</span>
    </div>
  );
}
