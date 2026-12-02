import { batches, batchLabel, practicalCategories } from "../../data/practicalCategories";

function FileFilters({ filters, onChange }) {
  const set = (key) => (value) => onChange({ ...filters, [key]: value });
  const tabs = [{ id: "", label: "All files" }, ...practicalCategories];

  return (
    <>
      <div className="cms-tabs" role="group" aria-label="Category">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="cms-tab"
            aria-pressed={filters.category === tab.id}
            onClick={() => set("category")(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="cms-filters">
        <input
          type="search"
          className="cms-input"
          placeholder="Search file name…"
          aria-label="Search file name"
          value={filters.query}
          onChange={(e) => set("query")(e.target.value)}
        />
        <select className="cms-input" aria-label="Batch" value={filters.batch} onChange={(e) => set("batch")(e.target.value)}>
          <option value="">All batches</option>
          {batches.map((b) => (
            <option key={b} value={b}>{batchLabel(b)}</option>
          ))}
        </select>
        <select className="cms-input" aria-label="Status" value={filters.status} onChange={(e) => set("status")(e.target.value)}>
          <option value="">All status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>
    </>
  );
}

export default FileFilters;
