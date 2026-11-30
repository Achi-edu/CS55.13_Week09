"use client";

import { useState } from "react";

const LABELS = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very good",
  5: "Excellent",
};

/** Accessible rating radio group for review forms. */
const RatingPicker = ({ name = "rating", required = true }) => {
  const [value, setValue] = useState("");
  const [hover, setHover] = useState(0);

  const preview = hover || Number(value) || 0;
  const feedback = value
    ? `${value} out of 5 stars · ${LABELS[Number(value)]}`
    : "Select a rating";

  return (
    <fieldset className="rating-input">
      <legend className="field-label">How was your experience?</legend>
      <div
        className="rating-input__stars"
        onMouseLeave={() => setHover(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className="rating-input__option">
            <input
              className="rating-input__radio"
              type="radio"
              id={`${name}-star${star}`}
              name={name}
              value={star}
              required={required && star === 1}
              checked={value === String(star)}
              onChange={() => setValue(String(star))}
            />
            <label
              className={`rating-input__label${preview >= star ? " is-active" : ""}`}
              htmlFor={`${name}-star${star}`}
              title={`${star} ${star === 1 ? "star" : "stars"}`}
              onMouseEnter={() => setHover(star)}
            >
              <span className="visually-hidden">
                {star} {star === 1 ? "star" : "stars"}
              </span>
              <i className="fa-solid fa-star" aria-hidden="true" />
            </label>
          </span>
        ))}
      </div>
      <p className="rating-input__feedback" aria-live="polite">
        {feedback}
      </p>
    </fieldset>
  );
};

export default RatingPicker;
