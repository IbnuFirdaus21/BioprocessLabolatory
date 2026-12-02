import StatusBadge from "./StatusBadge";
import { batchLabel, findCategory } from "../../data/practicalCategories";
import { itemInfo, itemName } from "../../utils/describeItem";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" });

function FileTable({ items, onSelect }) {
  return (
    <div className="cms-table-wrap">
      <table className="cms-table">
        <thead>
          <tr>
            {["File", "Category", "Batch", "Status", "Updated"].map((label) => (
              <th key={label} scope="col">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const isVideo = findCategory(item.category).isVideo;
            return (
              <tr key={item.id} onClick={() => onSelect(item.id)}>
                <td>
                  <button type="button" className="cms-file">
                    <span className={`cms-icon${isVideo ? " is-video" : ""}`}>{isVideo ? "VID" : "PDF"}</span>
                    <span>
                      <strong>{itemName(item)}</strong>
                      <span className="cms-muted">{itemInfo(item)}</span>
                    </span>
                  </button>
                </td>
                <td>{findCategory(item.category).label}</td>
                <td>{batchLabel(item.batch)}</td>
                <td><StatusBadge status={item.status} /></td>
                <td className="cms-date">{item.updatedAt ? dateFormat.format(new Date(item.updatedAt)) : "–"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {items.length === 0 && <p className="cms-empty">No file matches these filters.</p>}
    </div>
  );
}

export default FileTable;
