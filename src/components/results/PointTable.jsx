import StudentCell from "./StudentCell";
import { hitungTotalPoinIndividu } from "../../services/resultService";
import { materialItems } from "../../data/materialItems";
import { formatDate } from "../../utils/formatDate";

function categoryLabel({ category, materialId }) {
  const material = materialItems.find((m) => m.id === materialId);
  return material ? `${category}: ${material.name}` : category;
}

// Satu blok per praktikan. Nama dan total ditulis sekali (rowSpan).
function PointTable({ students, violations }) {
  return (
    <div className="results-card results-scroll" tabIndex={0} role="region" aria-label="Points table">
      <table className="results-table">
        <thead>
          <tr>
            {["Student", "Total", "Category", "Date", "Points", "Note"].map((label) => (
              <th scope="col" key={label}>{label}</th>
            ))}
          </tr>
        </thead>
        {students.map((student) => {
          const rows = violations.filter((row) => row.studentId === student.id);
          return (
            <tbody key={student.id}>
              {rows.map((row, i) => (
                <tr key={row.id}>
                  {i === 0 && (
                    <>
                      <th scope="rowgroup" rowSpan={rows.length}>
                        <StudentCell student={student} />
                      </th>
                      <td rowSpan={rows.length} className="point-total">
                        {hitungTotalPoinIndividu(violations, student.id)}
                      </td>
                    </>
                  )}
                  <td>{categoryLabel(row)}</td>
                  <td>{formatDate(row.date)}</td>
                  <td>{row.points}</td>
                  <td className="results-note">{row.note}</td>
                </tr>
              ))}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

export default PointTable;
