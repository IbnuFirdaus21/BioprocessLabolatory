import { useNavigate } from "react-router-dom";
import Drawer from "../Drawer";
import { formatLogTime } from "../../../utils/logTime";

function LogDetailDrawer({ entry, onClose }) {
  const navigate = useNavigate();
  const detail = entry.detail;
  const rows = [
    ["Assistant", entry.assistant],
    ["Via", "Website"],
    ["Mode", entry.mode],
    ["Time", formatLogTime(entry.at)],
    ["Target", detail.target],
    ["Field changed", detail.field],
    ["Before", detail.before],
    ["After", detail.after],
  ];

  return (
    <Drawer
      title="Log details"
      subtitle={`${entry.mode} · ${entry.assistant} · ${formatLogTime(entry.at)}`}
      onClose={onClose}
      footer={
        <>
          <span className="cms-spacer" />
          {detail.openPath && (
            <button type="button" className="cms-button" onClick={() => navigate(detail.openPath)}>Open {detail.target.split(" › ")[0].toLowerCase()}</button>
          )}
          <button type="button" className="cms-button is-primary" onClick={onClose}>Close</button>
        </>
      }
    >
      <dl className="cms-details">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Drawer>
  );
}

export default LogDetailDrawer;
