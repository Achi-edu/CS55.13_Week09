"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { randomData } from "@/src/lib/randomData.js";
import { updateVenueDetails } from "@/src/lib/firebase/firestore.js";
import { updateVenueImage } from "@/src/lib/firebase/storage.js";

const EditVenueDialog = ({ isOpen, handleClose, venue, venueId }) => {
  const dialog = useRef();
  const fileInput = useRef();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [fileLabel, setFileLabel] = useState("No file chosen");

  useLayoutEffect(() => {
    if (isOpen) {
      setError("");
      setPreview(null);
      setPhotoFile(null);
      setFileLabel("No file chosen");
      setSaving(false);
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
    setFileLabel(file ? file.name : "No file chosen");
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setPreview(file ? URL.createObjectURL(file) : null);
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
      className="edit-venue-dialog"
    >
      <form onSubmit={onSubmit}>
        <header>
          <h3>Edit venue</h3>
          <p className="edit-venue-subtitle">{venue.name}</p>
        </header>

        <article className="edit-venue-fields">
          <div className="edit-venue-photo">
            <span className="field-label">Photo</span>
            <div className="edit-venue-photo__frame">
              <img
                src={preview || venue.photo}
                alt={`${venue.name} preview`}
              />
            </div>
            <div className="edit-venue-photo__picker">
              <button
                type="button"
                className="button--file"
                onClick={() => fileInput.current?.click()}
              >
                Choose photo
              </button>
              <span className="file-name">{fileLabel}</span>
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
                placeholder="if closed"
              />
            </label>
          </div>

          {error ? <p className="form-error">{error}</p> : null}
        </article>

        <footer>
          <menu>
            <button
              type="button"
              onClick={handleClose}
              className="button--cancel"
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="button--confirm"
              disabled={saving}
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </menu>
        </footer>
      </form>
    </dialog>
  );
};

export default EditVenueDialog;
