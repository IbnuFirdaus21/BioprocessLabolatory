import { useCallback, useEffect, useMemo, useState } from "react";
import PointEditDrawer from "./PointEditDrawer";
import PointRecordDrawer from "./PointRecordDrawer";
import PointRecordTable from "./PointRecordTable";
import PointStudentGrid from "./PointStudentGrid";
import { useCmsMaterials } from "../../../hooks/useCmsMaterials";
import { daftarPoin, daftarPraktikan } from "../../../services/resultService";
import { matchName } from "../../../utils/matchName";

function PointsTab() {
  const { materials } = useCmsMaterials();
  const [students, setStudents] = useState([]);
  const [violations, setViolations] = useState([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(() => new Set());
  const [recording, setRecording] = useState(false);
  const [recordCategory, setRecordCategory] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    daftarPraktikan().then((data) => setStudents(data.students));
  }, []);

  const reload = useCallback(() => daftarPoin().then((rows) => setViolations([...rows])), []);
  useEffect(() => {
    reload();
  }, [reload]);

  const shown = useMemo(() => students.filter((s) => matchName(s.name, query)), [students, query]);
  const chosen = students.filter((s) => selected.has(s.id));
  const records = violations
    .filter((r) => !recordCategory || r.category === recordCategory)
    .sort((a, b) => b.date.localeCompare(a.date));
  const editing = violations.find((r) => r.id === editingId);

  function toggle(id) {
    setSelected((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  async function recorded(points) {
    await reload();
    setMessage(`Recorded ${points} points for ${chosen.length} student(s).`);
    setSelected(new Set());
    setRecording(false);
  }

  return (
    <>
      <div className="cms-card cms-toolbar">
        <div className="cms-field" style={{ flex: "1 1 240px" }}>
          <label className="cms-label" htmlFor="point-search">Search</label>
          <input id="point-search" type="search" className="cms-input" placeholder="Search by name…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {message && <p className="cms-notice" role="status">{message}</p>}

      <div className="cms-selection-bar">
        <span>{chosen.length > 0 ? <strong>{chosen.length} selected</strong> : "Check the students who broke a rule."}</span>
        <button type="button" className="cms-button is-primary" disabled={chosen.length === 0} onClick={() => setRecording(true)}>
          Record violation points
        </button>
      </div>

      <PointStudentGrid
        students={shown}
        violations={violations}
        selected={selected}
        onToggle={toggle}
        onToggleAll={(on) => setSelected(on ? new Set(shown.map((s) => s.id)) : new Set())}
      />

      <PointRecordTable records={records} students={students} category={recordCategory} onCategory={setRecordCategory} onSelect={setEditingId} />

      {recording && (
        <PointRecordDrawer students={chosen} materials={materials} onRecorded={recorded} onClose={() => setRecording(false)} />
      )}
      {editing && (
        <PointEditDrawer
          key={editing.id}
          record={editing}
          student={students.find((s) => s.id === editing.studentId) ?? { name: "Unknown" }}
          materials={materials}
          onSaved={reload}
          onClose={() => setEditingId(null)}
        />
      )}
    </>
  );
}

export default PointsTab;
