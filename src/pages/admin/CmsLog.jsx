import { useEffect, useMemo, useState } from "react";
import CmsLayout from "../../components/admin/CmsLayout";
import DateRangeMenu from "../../components/admin/log/DateRangeMenu";
import LogTable from "../../components/admin/log/LogTable";
import LogDetailDrawer from "../../components/admin/log/LogDetailDrawer";
import { daftarLog } from "../../services/logService";
import { downloadText, toCsv } from "../../utils/csv";
import { presetRange } from "../../utils/dateRange";
import { formatLogTime } from "../../utils/logTime";
import "../../components/admin/CmsPages.css";

const MODES = ["login", "logout", "create", "update", "publish", "delete"];

function CmsLog() {
  const [logs, setLogs] = useState([]);
  const [range, setRange] = useState(() => presetRange("last30"));
  const [assistant, setAssistant] = useState("");
  const [mode, setMode] = useState("");
  const [query, setQuery] = useState("");
  const [viewing, setViewing] = useState(null);
  const [reportOpen, setReportOpen] = useState(false);

  useEffect(() => {
    daftarLog().then(setLogs);
  }, []);

  const assistants = [...new Set(logs.map((l) => l.assistant))];
  const shown = useMemo(
    () =>
      logs.filter((l) => {
        const at = new Date(l.at);
        return (
          at >= range.from && at <= range.to &&
          (!assistant || l.assistant === assistant) &&
          (!mode || l.mode === mode) &&
          l.description.toLowerCase().includes(query.trim().toLowerCase())
        );
      }),
    [logs, range, assistant, mode, query]
  );

  function download() {
    const rows = shown.map((l) => [formatLogTime(l.at), l.assistant, "Website", l.mode, l.description]);
    downloadText("activity-log.csv", toCsv([["Time", "Assistant", "Via", "Mode", "Description"], ...rows]));
    setReportOpen(false);
  }

  return (
    <CmsLayout>
      <div>
        <h1>Log</h1>
        <p className="cms-muted">Activity of assistants in the CMS. Filter by date, assistant, or mode.</p>
      </div>

      <div className="cms-log-filters">
        <DateRangeMenu range={range} onChange={setRange} />
        <div className="cms-menu-pop">
          <button type="button" className="cms-button is-primary" aria-expanded={reportOpen} onClick={() => setReportOpen(!reportOpen)}>
            Download report
          </button>
          {reportOpen && (
            <div className="cms-pop" role="menu">
              <button type="button" role="menuitem" onClick={download}>Download as CSV ({shown.length} rows)</button>
              <button type="button" role="menuitem" onClick={() => { setReportOpen(false); window.print(); }}>Print / save as PDF</button>
            </div>
          )}
        </div>
        <span className="cms-spacer" />
        <input type="search" className="cms-input" placeholder="Search log…" aria-label="Search log" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="cms-input" aria-label="Assistant" value={assistant} onChange={(e) => setAssistant(e.target.value)}>
          <option value="">All assistants</option>
          {assistants.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <select className="cms-input" aria-label="Mode" value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="">All modes</option>
          {MODES.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <LogTable entries={shown} onView={setViewing} />
      {viewing && <LogDetailDrawer key={viewing.id} entry={viewing} onClose={() => setViewing(null)} />}
    </CmsLayout>
  );
}

export default CmsLog;
