// Daftar praktikan dengan kotak centang dan total poin masing-masing
import { useEffect, useRef } from "react";
import { hitungTotalPoinIndividu } from "../../../services/resultService";
import { groupName } from "../../../utils/studentGroup";

function PointStudentGrid({ students, violations, selected, onToggle, onToggleAll }) {
  const master = useRef(null);
  const everyChecked = students.length > 0 && students.every((s) => selected.has(s.id));
  const someChecked = students.some((s) => selected.has(s.id));

  useEffect(() => {
    if (master.current) master.current.indeterminate = someChecked && !everyChecked;
  }, [someChecked, everyChecked]);

  return (
    <div className="cms-table-wrap" tabIndex={0} role="region" aria-label="Students">
      <table className="cms-table cms-score-table">
        <thead>
          <tr>
            <th scope="col"><input ref={master} type="checkbox" aria-label="Select all shown students" checked={everyChecked} onChange={(e) => onToggleAll(e.target.checked)} /></th>
            <th scope="col">Name</th>
            <th scope="col">Group</th>
            <th scope="col">Total points</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id} className={selected.has(s.id) ? "is-selected" : ""}>
              <td><input type="checkbox" aria-label={`Select ${s.name}`} checked={selected.has(s.id)} onChange={() => onToggle(s.id)} /></td>
              <th scope="row">{s.name}</th>
              <td>{groupName(s)}</td>
              <td>{hitungTotalPoinIndividu(violations, s.id)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {students.length === 0 && <p className="cms-empty">No students match the search.</p>}
    </div>
  );
}

export default PointStudentGrid;
