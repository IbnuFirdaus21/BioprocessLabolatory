import FilterSelect from "./FilterSelect";

// children = filter tambahan milik halaman (mis. Material di Scores)
function StudentFilters({ filter, children }) {
  return (
    <div className="results-filters">
      <FilterSelect label="Batch" value={filter.batchId} onChange={filter.setBatchId}>
        {filter.batches.map((batch) => (
          <option key={batch.id} value={batch.id}>{batch.name}</option>
        ))}
      </FilterSelect>
      <FilterSelect label="Day" value={filter.day} onChange={filter.setDay}>
        <option value="">All days</option>
        {filter.days.map((day) => (
          <option key={day} value={day}>{day}</option>
        ))}
      </FilterSelect>
      <FilterSelect label="Group" value={filter.group} onChange={filter.setGroup}>
        <option value="">All groups</option>
        {filter.groups.map((number) => (
          <option key={number} value={number}>Group {number}</option>
        ))}
      </FilterSelect>
      {children}
    </div>
  );
}

export default StudentFilters;
