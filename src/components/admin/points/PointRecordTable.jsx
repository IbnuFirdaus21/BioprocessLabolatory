import { POINT_CATEGORIES } from "../../../data/pointCategories";
import { materialItems } from "../../../data/materialItems";
import { formatDate } from "../../../utils/formatDate";
import { groupName } from "../../../utils/studentGroup";

function PointRecordTable({ records, students, category, onCategory, onSelect }) {
  const studentOf = (id) => students.find((s) => s.id === id);
  const materialName = (id) => materialItems.find((m) => m.id === id)?.name;

  return (
    <section className="cms-card" aria-labelledby="point-records">
      <div className="cms-card-head">
        <h2 id="point-records">Violation records</h2>
        <select className="cms-input" style={{ width: "auto" }} aria-label="Filter by category" value={category} onChange={(e) => onCategory(e.target.value)}>
          <option value="">All categories</option>
          {POINT_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.id}</option>)}
        </select>
      </div>
      <div className="cms-table-wrap">
        <table className="cms-table">
          <thead>
            <tr>{["Date", "Student", "Category", "Points", "Note"].map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {records.map((r) => {
              const s = studentOf(r.studentId);
              return (
                <tr key={r.id} onClick={() => onSelect(r.id)}>
                  <td className="cms-date">{formatDate(r.date)}</td>
                  <td>
                    <button type="button" className="cms-file">
                      <span><strong>{s?.name ?? "Unknown"}</strong><span className="cms-muted">{s && groupName(s)}</span></span>
                    </button>
                  </td>
                  <td>{r.materialId ? `${r.category}: ${materialName(r.materialId)}` : r.category}</td>
                  <td>{r.points}</td>
                  <td style={{ whiteSpace: "normal" }}>{r.note || "–"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {records.length === 0 && <p className="cms-empty">No violation records.</p>}
      </div>
    </section>
  );
}

export default PointRecordTable;
