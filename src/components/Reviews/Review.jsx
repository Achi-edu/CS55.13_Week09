import renderStars from "@/src/components/Stars.jsx";

export function Review({ rating, text, timestamp, photo }) {
  return (
    <li className="review__item">
      <ul className="venue__rating">{renderStars(rating)}</ul>
      <p>{text}</p>
      {photo ? (
        <img src={photo} alt="Review photo" className="review__photo" />
      ) : null}

      <time>
        {new Intl.DateTimeFormat("en-GB", {
          dateStyle: "medium",
        }).format(timestamp)}
      </time>
    </li>
  );
}

export function ReviewSkeleton() {
  return (
    <li className="review__item">
      <div className="venue__rating">
        <div
          style={{
            height: "2rem",
            backgroundColor: "rgb(156 163 175)",
            width: "10rem",
          }}
        ></div>
      </div>
      <div
        style={{
          height: "19px",
          backgroundColor: "rgb(156 163 175)",
          width: "12rem",
        }}
      ></div>
      <p>{"   "}</p>
    </li>
  );
}
