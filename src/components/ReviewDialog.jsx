"use client";

import { useLayoutEffect, useRef, useState } from "react";
import RatingPicker from "@/src/components/RatingPicker.jsx";
import { handleReviewFormSubmission } from "@/src/app/actions.js";
import { uploadReviewImage } from "@/src/lib/firebase/storage.js";

const ReviewDialog = ({
  isOpen,
  handleClose,
  review,
  onChange,
  userId,
  id,
}) => {
  const dialog = useRef();
  const [photoFile, setPhotoFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useLayoutEffect(() => {
    if (isOpen) {
      setPhotoFile(null);
      setPreview(null);
      setError("");
      setSubmitting(false);
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [isOpen]);

  const handleClick = (e) => {
    if (e.target === dialog.current) {
      handleClose();
    }
  };

  const onPhotoChange = (event) => {
    const file = event.target.files?.[0] || null;
    setPhotoFile(file);
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      if (photoFile) {
        const photoURL = await uploadReviewImage(id, photoFile);
        formData.set("photo", photoURL);
      }

      await handleReviewFormSubmission(formData);
      handleClose();
    } catch (err) {
      console.error(err);
      setError(err?.message || "Could not submit review.");
      setSubmitting(false);
    }
  };

  return (
    <dialog ref={dialog} onMouseDown={handleClick}>
      <form onSubmit={onSubmit}>
        <header>
          <h3>Add your review</h3>
        </header>
        <article>
          <RatingPicker />

          <p>
            <input
              type="text"
              name="text"
              id="review"
              placeholder="Write your thoughts here"
              required
              value={review.text}
              onChange={(e) => onChange(e.target.value, "text")}
            />
          </p>

          <label className="review-photo-field">
            <span>Photo (optional)</span>
            <input type="file" accept="image/*" onChange={onPhotoChange} />
            {preview ? (
              <img src={preview} alt="Review preview" className="review-photo-preview" />
            ) : null}
          </label>

          <input type="hidden" name="venueId" value={id} />
          <input type="hidden" name="userId" value={userId} />
          {error ? <p className="form-error">{error}</p> : null}
        </article>
        <footer>
          <menu>
            <button
              autoFocus
              type="button"
              onClick={handleClose}
              className="button--cancel"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              value="confirm"
              className="button--confirm"
              disabled={submitting}
            >
              {submitting ? "Submitting…" : "Submit"}
            </button>
          </menu>
        </footer>
      </form>
    </dialog>
  );
};

export default ReviewDialog;
