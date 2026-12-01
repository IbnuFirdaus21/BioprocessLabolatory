import { useId } from "react";

function FilterSelect({ label, value, onChange, children }) {
  const id = useId();

  return (
    <div className="results-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </div>
  );
}

export default FilterSelect;
