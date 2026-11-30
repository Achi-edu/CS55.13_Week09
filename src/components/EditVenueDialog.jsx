"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { randomData } from "@/src/lib/randomData.js";
import { updateVenueDetails } from "@/src/lib/firebase/firestore.js";
import { updateVenueImage } from "@/src/lib/firebase/storage.js";

const EditVenueDialog = ({ isOpen, handleClose, venue, venueId }) => {
  const dialog = useRef();
  const closeBtn = useRef();
  const fileInput = useRef();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [fileLabel, setFileLabel] = useState("Current photo retained");

  useLayoutEffect(() => {
    if (isOpen) {
      setError("");
      setPreview(null);
      setPhotoFile(null);
      setFileLabel("Current photo retained");
      setSaving(false);
      dialog.current.showModal();
      closeBtn.current?.focus();
    } else {
      dialog.current.close();
    }
  }, [isOpen]);

  const handleClick = (e) => {
    if (e.target === dialog.current) {
      return;
    }
  };

  const onPhotoChange = (event) => {
    const file = event.target.files?.[0] || null;
    setPhotoFile(file);
    setFileLabel(file ? file.name : "Current photo retained");
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const clearReplacement = () => {
    setPhotoFile(null);
    setFileLabel("Current photo retained");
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
    setSaving(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      if (photoFile) {
        await updateVenueImage(venueId, photoFile);
      }

      await updateVenueDetails(venueId, {
        description: String(formData.get("description") || "").trim(),
        type: formData.get("type"),
        city: formData.get("city"),
        state: formData.get("state"),
        neighborhood: String(formData.get("neighborhood") || "").trim(),
        price: Number(formData.get("price")),
        agePolicy: formData.get("agePolicy"),
        foodOptions: formData.get("foodOptions"),
        status: formData.get("status"),
        closedYear:
          formData.get("status") === "closed" && formData.get("closedYear")
            ? Number(formData.get("closedYear"))
            : null,
      });

      handleClose();
    } catch (err) {
      console.error(err);
      setError(err?.message || "Could not save venue changes.");
      setSaving(false);
    }
  };

  return (
    <dialog
      ref={dialog}
      onMouseDown={handleClick}
      className="app-dialog app-dialog--edit"
      aria-labelledby="edit-dialog-title"
    >
      <form onSubmit={onSubmit} className="app-dialog__form">
        <header className="app-dialog__header">
          <div>
            <h2 id="edit-dialog-title">Edit venue</h2>
            <p className="app-dialog__subtitle">{venue.name}</p>
          </div>
          <button
            ref={closeBtn}
            type="button"
            className="icon-btn"
            aria-label="Close dialog"
            onClick={handleClose}
            disabled={saving}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </header>

        <div className="app-dialog__body edit-venue-fields">
          <div className="edit-venue-photo">
            <span className="field-label">Photo</span>
            <div className="edit-venue-photo__frame">
              <img
                src={preview || venue.photo}
                alt={`${venue.name} preview`}
              />
            </div>
            <div className="file-field__row">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => fileInput.current?.click()}
              >
                Replace photo
              </button>
              <span className="file-name">{fileLabel}</span>
              {photoFile ? (
                <button
                  type="button"
                  className="btn-link"
                  onClick={clearReplacement}
                >
                  Cancel replacement
                </button>
              ) : null}
              <input
                ref={fileInput}
                type="file"
                accept="image/*"
                onChange={onPhotoChange}
                hidden
              />
            </div>
          </div>

          <label className="field">
            <span className="field-label">Description</span>
            <textarea
              name="description"
              rows={3}
              defaultValue={venue.description || ""}
            />
          </label>

          <div className="edit-venue-row">
            <label className="field">
              <span className="field-label">Type</span>
              <select name="type" defaultValue={venue.type} required>
                {randomData.venueTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span className="field-label">Price</span>
              <select
                name="price"
                defaultValue={String(venue.price || 1)}
                required
              >
                <option value="1">$</option>
                <option value="2">$$</option>
                <option value="3">$$$</option>
              </select>
            </label>
          </div>

          <div className="edit-venue-row edit-venue-row--location">
            <label className="field">
              <span className="field-label">City</span>
              <input
                type="text"
                name="city"
                defaultValue={venue.city || ""}
                required
              />
            </label>
            <label className="field">
              <span className="field-label">State</span>
              <input
                type="text"
                name="state"
                defaultValue={venue.state || "CA"}
                required
              />
            </label>
          </div>

          <label className="field">
            <span className="field-label">Neighborhood</span>
            <input
              type="text"
              name="neighborhood"
              defaultValue={venue.neighborhood || ""}
            />
          </label>

          <div className="edit-venue-row">
            <label className="field">
              <span className="field-label">Age policy</span>
              <select name="agePolicy" defaultValue={venue.agePolicy} required>
                {randomData.agePolicies.map((policy) => (
                  <option key={policy} value={policy}>
                    {policy}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span className="field-label">Food</span>
              <select
                name="foodOptions"
                defaultValue={venue.foodOptions}
                required
              >
                {randomData.foodOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="edit-venue-row">
            <label className="field">
              <span className="field-label">Status</span>
              <select
                name="status"
                defaultValue={venue.status || "open"}
                required
              >
                <option value="open">open</option>
                <option value="closed">closed</option>
              </select>
            </label>
            <label className="field">
              <span className="field-label">Closed year</span>
              <input
                type="number"
                name="closedYear"
                min="1900"
                max="2100"
                defaultValue={venue.closedYear || ""}
                placeholder="If closed"
              />
            </label>
          </div>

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
            disabled={saving}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? "Saving…" : "Save changes"}
          </button>
        </footer>
      </form>
    </dialog>
  );
};

export default EditVenueDialog;
