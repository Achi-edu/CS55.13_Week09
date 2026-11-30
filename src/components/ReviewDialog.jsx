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
  venueName = "",
}) => {
  const dialog = useRef();
  const closeBtn = useRef();
  const fileInput = useRef();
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
      closeBtn.current?.focus();
    } else {
      dialog.current.close();
    }
  }, [isOpen]);

  const handleClick = (e) => {
    if (e.target === dialog.current) {
      // Prefer explicit Cancel/Close for unsaved edits
      return;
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

  const clearPhoto = () => {
    setPhotoFile(null);
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setPreview(null);
    if (fileInput.current) {
      fileInput.current.value = "";
    }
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
      setError(err?.message || "Could not post review.");
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialog}
      onMouseDown={handleClick}
      className="app-dialog app-dialog--review"
      aria-labelledby="review-dialog-title"
    >
      <form onSubmit={onSubmit} className="app-dialog__form">
        <header className="app-dialog__header">
          <div>
            <h2 id="review-dialog-title">Write a review</h2>
            {venueName ? (
              <p className="app-dialog__subtitle">{venueName}</p>
            ) : null}
          </div>
          <button
            ref={closeBtn}
            type="button"
            className="icon-btn"
            aria-label="Close dialog"
            onClick={handleClose}
            disabled={submitting}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </header>

        <div className="app-dialog__body">
          <RatingPicker />

          <label className="field" htmlFor="review">
            <span className="field-label">Your review</span>
            <textarea
              name="text"
              id="review"
              rows={5}
              placeholder="Tell others about the sound, atmosphere, sightlines, or your overall experience."
              required
              value={review.text}
              onChange={(e) => onChange(e.target.value, "text")}
            />
          </label>

          <div className="field file-field">
            <span className="field-label">Photo (optional)</span>
            <div className="file-field__row">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => fileInput.current?.click()}
              >
                Choose photo
              </button>
              <span className="file-name">
                {photoFile ? photoFile.name : "No photo selected"}
              </span>
              {photoFile ? (
                <button
                  type="button"
                  className="btn-link"
                  onClick={clearPhoto}
                >
                  Remove selected photo
                </button>
              ) : null}
            </div>
            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              onChange={onPhotoChange}
              hidden
            />
            {preview ? (
              <img
                src={preview}
                alt="Selected review preview"
                className="file-preview"
              />
            ) : null}
          </div>

          <input type="hidden" name="venueId" value={id} />
          <input type="hidden" name="userId" value={userId} />
          {error ? (
            <p className="form-error" role="alert">
              {error}
            </p>
          ) : null}
        </div>

        <footer className="app-dialog__footer">
          <button
            type="button"
            onClick={handleClose}
            className="btn btn--secondary"
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn--primary"
            disabled={submitting}
          >
            {submitting ? "Posting…" : "Post review"}
          </button>
        </footer>
      </form>
    </dialog>
  );
};

export default ReviewDialog;
