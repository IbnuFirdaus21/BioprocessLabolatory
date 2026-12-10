import StatusBadge from "../StatusBadge";
import { aiTypeLabel } from "../../../data/aiQuizOptions";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const excerpt = (text) => (text.length > 70 ? `${text.slice(0, 70)}…` : text);

function AiItemTable({ items, onSelect }) {
  return (
    <div className="cms-table-wrap">
      <table className="cms-table">
        <thead>
          <tr>
            {["Material", "Type", "Status", "Updated"].map((label) => (
              <th key={label} scope="col">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} onClick={() => onSelect(item.id)}>
              <td>
                <button type="button" className="cms-file">
                  <span className={`cms-icon${item.type === "quiz" ? " is-video" : ""}`}>{item.type === "quiz" ? "QUIZ" : "SUM"}</span>
                  <span>
                    <strong>{item.materialName}</strong>
                    <span className="cms-muted">
                      {item.type === "quiz" ? `${item.questions.length} questions` : excerpt(item.text)}
                    </span>
                  </span>
                </button>
              </td>
              <td>{aiTypeLabel(item.type)}</td>
              <td><StatusBadge status={item.status} /></td>
              <td className="cms-date">{dateFormat.format(new Date(item.updatedAt))}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {items.length === 0 && <p className="cms-empty">Nothing generated yet. Choose + Generate to start.</p>}
    </div>
  );
}

export default AiItemTable;
