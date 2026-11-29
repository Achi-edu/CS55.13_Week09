// The filters shown on the venue listings page

import Tag from "@/src/components/Tag.jsx";

function FilterSelect({ label, options, value, onChange, name, icon }) {
  return (
    <div>
      <img src={icon} alt={label} />
      <label>
        {label}
        <select value={value} onChange={onChange} name={name}>
          {options.map((option, index) => (
            <option value={option} key={index}>
              {option === "" ? "All" : option}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default function Filters({ filters, setFilters }) {
  const handleSelectionChange = (event, name) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: event.target.value,
    }));
  };

  const updateField = (type, value) => {
    setFilters({ ...filters, [type]: value });
  };

  return (
    <section className="filter">
      <details className="filter-menu">
        <summary>
          <div className="filter-menu__heading">
            <p>Venues</p>
            <p>Sorted by {filters.sort || "Rating"}</p>
          </div>
          <span className="filter-trigger" title="filter" aria-label="filter">
            <img src="/filter.svg" alt="" />
          </span>
        </summary>

        <form
          method="GET"
          onSubmit={(event) => {
            event.preventDefault();
            event.target.parentNode.removeAttribute("open");
          }}
        >
          <FilterSelect
            label="Type"
            options={["", "Club", "Theater", "Arena", "Outdoor", "Bar"]}
            value={filters.type}
            onChange={(event) => handleSelectionChange(event, "type")}
            name="type"
            icon="/food.svg"
          />

          <FilterSelect
            label="City"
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
            icon="/location.svg"
          />

          <FilterSelect
            label="State"
            options={["", "CA", "OR", "WA", "NY", "TX", "LA", "IL"]}
            value={filters.state}
            onChange={(event) => handleSelectionChange(event, "state")}
            name="state"
            icon="/location.svg"
          />

          <FilterSelect
            label="Status"
            options={["", "open", "closed"]}
            value={filters.status}
            onChange={(event) => handleSelectionChange(event, "status")}
            name="status"
            icon="/filter.svg"
          />

          <FilterSelect
            label="Price"
            options={["", "$", "$$", "$$$"]}
            value={filters.price}
            onChange={(event) => handleSelectionChange(event, "price")}
            name="price"
            icon="/price.svg"
          />

          <FilterSelect
            label="Sort"
            options={["Rating", "Review"]}
            value={filters.sort}
            onChange={(event) => handleSelectionChange(event, "sort")}
            name="sort"
            icon="/sortBy.svg"
          />

          <footer>
            <menu>
              <button
                className="button--cancel"
                type="reset"
                onClick={() => {
                  setFilters({
                    city: "",
                    type: "",
                    state: "",
                    status: "",
                    price: "",
                    sort: "",
                  });
                }}
              >
                Reset
              </button>
              <button type="submit" className="button--confirm">
                Submit
              </button>
            </menu>
          </footer>
        </form>
      </details>

      <div className="tags">
        {Object.entries(filters).map(([type, value]) => {
          // The main filter bar already specifies what
          // sorting is being used. So skip showing the
          // sorting as a 'tag'
          if (type == "sort" || value == "") {
            return null;
          }
          return (
            <Tag
              key={value}
              type={type}
              value={value}
              updateField={updateField}
            />
          );
        })}
      </div>
    </section>
  );
}
