import { formatLogTime } from "../../../utils/logTime";
import Icon from "../Icon";

function LogTable({ entries, onView }) {
  return (
    <div className="cms-table-wrap" tabIndex={0} role="region" aria-label="Activity log">
      <table className="cms-table cms-log-table">
        <thead>
          <tr>
            <th scope="col">Time <Icon name="chevron-down" /></th>
            <th scope="col">Assistant</th>
            <th scope="col">Via</th>
            <th scope="col">Mode</th>
            <th scope="col">Description</th>
            <th scope="col">Detail</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id} style={{ cursor: "default" }}>
              <td>{formatLogTime(entry.at)}</td>
              <td>{entry.assistant}</td>
              <td>Website</td>
              <td><span className={`cms-mode cms-mode-${entry.mode}`}>{entry.mode}</span></td>
              <td style={{ whiteSpace: "normal" }}>{entry.description}</td>
              <td>
                {entry.detail ? (
                  <button type="button" className="cms-link-button" onClick={() => onView(entry)}>View</button>
                ) : "–"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {entries.length === 0 && <p className="cms-empty">No activity matches these filters.</p>}
    </div>
  );
}

export default LogTable;
