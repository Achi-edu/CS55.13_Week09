"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { randomData } from "@/src/lib/randomData.js";
import { updateVenueDetails } from "@/src/lib/firebase/firestore.js";
import { updateVenueImage } from "@/src/lib/firebase/storage.js";

const EditVenueDialog = ({ isOpen, handleClose, venue, venueId }) => {
  const dialog = useRef();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);

  useLayoutEffect(() => {
    if (isOpen) {
      setError("");
      setPreview(null);
      setPhotoFile(null);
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
    <dialog ref={dialog} onMouseDown={handleClick} className="edit-venue-dialog">
      <form onSubmit={onSubmit}>
        <header>
          <h3>Edit venue</h3>
        </header>
        <article className="edit-venue-fields">
          <label className="edit-venue-photo">
            <span>Photo</span>
            <img
              src={preview || venue.photo}
              alt={`${venue.name} preview`}
            />
            <input
              type="file"
              accept="image/*"
              onChange={onPhotoChange}
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              rows={3}
              defaultValue={venue.description || ""}
            />
          </label>

          <div className="edit-venue-row">
            <label>
              Type
              <select name="type" defaultValue={venue.type} required>
                {randomData.venueTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Price
              <select name="price" defaultValue={String(venue.price || 1)} required>
                <option value="1">$</option>
                <option value="2">$$</option>
                <option value="3">$$$</option>
              </select>
            </label>
          </div>

          <div className="edit-venue-row">
            <label>
              City
              <input
                type="text"
                name="city"
                defaultValue={venue.city || ""}
                required
              />
            </label>
            <label>
              State
              <input
                type="text"
                name="state"
                defaultValue={venue.state || "CA"}
                required
              />
            </label>
          </div>

          <label>
            Neighborhood
            <input
              type="text"
              name="neighborhood"
              defaultValue={venue.neighborhood || ""}
            />
          </label>

          <div className="edit-venue-row">
            <label>
              Age policy
              <select name="agePolicy" defaultValue={venue.agePolicy} required>
                {randomData.agePolicies.map((policy) => (
                  <option key={policy} value={policy}>
                    {policy}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Food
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
            <label>
              Status
              <select name="status" defaultValue={venue.status || "open"} required>
                <option value="open">open</option>
                <option value="closed">closed</option>
              </select>
            </label>
            <label>
              Closed year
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
