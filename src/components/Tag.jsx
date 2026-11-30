// Removable chip for an applied filter

export default function Tag({ type, value, updateField }) {
  return (
    <span className="filter-chip">
      {value}
      <button
        type="button"
        className="filter-chip__remove"
        aria-label={`Remove ${value} filter`}
        onClick={() => updateField(type, "")}
      >
        <span aria-hidden="true">×</span>
      </button>
    </span>
  );
}
