"use client";

import { useId, useRef } from "react";
import Tag from "@/src/components/Tag.jsx";

function FilterSelect({ label, options, value, onChange, name, emptyLabel }) {
  return (
    <label className="field filter-field">
      <span className="field-label">{label}</span>
      <select value={value} onChange={onChange} name={name}>
        {options.map((option, index) => (
          <option value={option} key={`${name}-${index}`}>
            {option === "" ? emptyLabel : option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Filters({
  filters,
  setFilters,
  resultCount = 0,
}) {
  const panelId = useId();
  const detailsRef = useRef(null);

  const activeFilterCount = Object.entries(filters).filter(
    ([key, value]) => key !== "sort" && value !== ""
  ).length;

  const handleSelectionChange = (event, name) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: event.target.value,
    }));
  };

  const updateField = (type, value) => {
    setFilters({ ...filters, [type]: value });
  };

  const clearFilters = () => {
    setFilters((prev) => ({
      ...prev,
      city: "",
      type: "",
      state: "",
      status: "",
      price: "",
      // Preserve independent sort order
    }));
  };

  const resultLabel =
    resultCount === 1 ? "1 venue" : `${resultCount} venues`;

  return (
    <section className="filter" aria-label="Venue filters and sorting">
      <div className="directory-toolbar">
        <div className="directory-toolbar__title">
          <h1>Explore venues</h1>
          <p className="directory-subtitle">
            Bay Area music rooms, halls, and stages
          </p>
        </div>

        <div className="directory-toolbar__controls">
          <button
            type="button"
            className="btn btn--secondary filter-toggle"
            aria-expanded={false}
            aria-controls={panelId}
            onClick={(event) => {
              const details = detailsRef.current;
              if (!details) return;
              details.open = !details.open;
              event.currentTarget.setAttribute(
                "aria-expanded",
                String(details.open)
              );
            }}
          >
            <i className="fa-solid fa-sliders" aria-hidden="true" />
            Filters
            {activeFilterCount > 0 ? (
              <span className="filter-count">({activeFilterCount})</span>
            ) : null}
          </button>

          <div className="directory-toolbar__meta">
            <p className="result-count" aria-live="polite">
              {resultLabel}
            </p>
            <label className="field sort-field">
              <span className="field-label">Sort</span>
              <select
                name="sort"
                value={filters.sort || "Rating"}
                onChange={(event) =>
                  handleSelectionChange(event, "sort")
                }
              >
                <option value="Rating">Highest rated</option>
                <option value="Review">Most reviewed</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      <details
        className="filter-menu"
        id={panelId}
        ref={detailsRef}
        onToggle={(event) => {
          const toggle = event.currentTarget
            .closest(".filter")
            ?.querySelector(".filter-toggle");
          if (toggle) {
            toggle.setAttribute(
              "aria-expanded",
              String(event.currentTarget.open)
            );
          }
        }}
      >
        <summary className="visually-hidden">Filter options</summary>
        <form
          method="GET"
          className="filter-panel"
          onSubmit={(event) => {
            event.preventDefault();
            if (detailsRef.current) {
              detailsRef.current.open = false;
            }
            const toggle = event.currentTarget
              .closest(".filter")
              ?.querySelector(".filter-toggle");
            toggle?.focus();
          }}
        >
          <div className="filter-grid">
            <FilterSelect
              label="Venue type"
              emptyLabel="All types"
              options={["", "Club", "Theater", "Arena", "Outdoor", "Bar"]}
              value={filters.type}
              onChange={(event) => handleSelectionChange(event, "type")}
              name="type"
            />

            <FilterSelect
              label="City"
              emptyLabel="All cities"
              options={[
                "",
                "San Francisco",
                "Oakland",
                "Berkeley",
                "Petaluma",
                "Santa Cruz",
                "Los Angeles",
                "Portland",
                "Seattle",
                "Brooklyn",
                "Austin",
                "New Orleans",
                "Chicago",
              ]}
              value={filters.city}
              onChange={(event) => handleSelectionChange(event, "city")}
              name="city"
            />

            <FilterSelect
              label="State"
              emptyLabel="All states"
              options={["", "CA", "OR", "WA", "NY", "TX", "LA", "IL"]}
              value={filters.state}
              onChange={(event) => handleSelectionChange(event, "state")}
              name="state"
            />

            <FilterSelect
              label="Status"
              emptyLabel="All venues"
              options={["", "open", "closed"]}
              value={filters.status}
              onChange={(event) => handleSelectionChange(event, "status")}
              name="status"
            />

            <FilterSelect
              label="Price"
              emptyLabel="Any price"
              options={["", "$", "$$", "$$$"]}
              value={filters.price}
              onChange={(event) => handleSelectionChange(event, "price")}
              name="price"
            />
          </div>

          <div className="filter-panel__footer">
            <button
              className="btn btn--secondary"
              type="button"
              onClick={clearFilters}
            >
              Clear all
            </button>
            <button type="submit" className="btn btn--primary">
              Apply filters
            </button>
          </div>
        </form>
      </details>

      {activeFilterCount > 0 ? (
        <div className="tags" aria-label="Applied filters">
          {Object.entries(filters).map(([type, value]) => {
            if (type === "sort" || value === "") {
              return null;
            }
            return (
              <Tag
                key={`${type}-${value}`}
                type={type}
                value={value}
                updateField={updateField}
              />
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
