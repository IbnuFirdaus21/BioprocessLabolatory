import { useCallback, useEffect, useMemo, useState } from "react";
import CmsLayout from "../../components/admin/CmsLayout";
import Field from "../../components/admin/Field";
import Toggle from "../../components/admin/Toggle";
import ScoreGrid from "../../components/admin/scores/ScoreGrid";
import BatchFillBar from "../../components/admin/scores/BatchFillBar";
import { useCmsMaterials } from "../../hooks/useCmsMaterials";
import { daftarNilai, daftarPraktikan } from "../../services/resultService";
import { nilaiValid, terapkanNilai } from "../../services/scoreAdminService";
import { downloadText } from "../../utils/csv";
import { matchName } from "../../utils/matchName";
import { buildScoreSheet, readScoreSheet } from "../../utils/scoreSheet";
import "../../components/admin/CmsPages.css";

function CmsScores() {
  const { materials } = useCmsMaterials();
  const [roster, setRoster] = useState({ batches: [], students: [] });
  const [materialId, setMaterialId] = useState("");
  const [batchId, setBatchId] = useState("");
  const [query, setQuery] = useState("");
  const [scores, setScores] = useState([]);
  const [fill, setFill] = useState(true);
  const [selected, setSelected] = useState(() => new Set());
  const [stage, setStage] = useState("pretest");
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState({ text: "", error: false });

  const material = materials?.find((m) => m.id === (materialId || materials[0]?.id));

  useEffect(() => {
    daftarPraktikan().then(setRoster);
  }, []);

  const reload = useCallback(() => {
    if (material) daftarNilai(material.id).then(setScores);
  }, [material]);

  useEffect(() => {
    reload();
  }, [reload]);

  const shown = useMemo(
    () => roster.students.filter((s) => (!batchId || s.batchId === batchId) && matchName(s.name, query)),
    [roster, batchId, query]
  );
  const chosen = roster.students.filter((s) => selected.has(s.id));

  function toggle(id) {
    setSelected((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  async function apply() {
    if (!nilaiValid(value)) return setError("Enter a score from 0 to 100.");
    setError("");
    await terapkanNilai({ material, students: chosen, stage, value: Number(value) });
    await reload();
    setMessage({ text: `Score applied to ${chosen.length} student(s).`, error: false });
    setSelected(new Set());
    setValue("");
  }

  async function editCell(student, key, input) {
    const text = input.value.trim();
    if (text !== "" && !nilaiValid(text)) {
      input.value = "";
      return setMessage({ text: "Scores range from 0 to 100.", error: true });
    }
    await terapkanNilai({ material, students: [student], stage: key, value: text === "" ? null : Number(text) });
    await reload();
    setMessage({ text: "", error: false });
  }

  async function importSheet(file) {
    const { updates, skipped, error: problem } = readScoreSheet(await file.text(), roster.students);
    if (problem) return setMessage({ text: problem, error: true });
    for (const { student, stage: key, value: score } of updates) {
      await terapkanNilai({ material, students: [student], stage: key, value: score });
    }
    await reload();
    setMessage({ text: `Imported ${updates.length} score(s). Skipped ${skipped} row(s) or cell(s).`, error: false });
  }

  return (
    <CmsLayout>
      <div>
        <h1>Scores and Points</h1>
        <p className="cms-muted">Enter and manage scores for each practicum stage. Scores range from 0 to 100.</p>
      </div>

      <div className="cms-card cms-toolbar">
        <Field id="score-material" label="Material">
          <select id="score-material" className="cms-input" value={material?.id ?? ""} onChange={(e) => { setMaterialId(e.target.value); setSelected(new Set()); }}>
            {materials?.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </Field>
        <Field id="score-batch" label="Batch">
          <select id="score-batch" className="cms-input" value={batchId} onChange={(e) => setBatchId(e.target.value)}>
            <option value="">All batches</option>
            {roster.batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </Field>
        <Field id="score-search" label="Search">
          <input id="score-search" type="search" className="cms-input" placeholder="Search by name…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </Field>
        <div className="cms-toolbar-actions">
          <Toggle checked={fill} onChange={(on) => { setFill(on); setSelected(new Set()); }} label="Fill batch" />
          <label className="cms-button">
            Import spreadsheet
            <input
              className="cms-sr"
              type="file"
              accept=".csv,text/csv"
              onChange={(e) => {
                const file = e.target.files[0];
                e.target.value = "";
                if (file) importSheet(file);
              }}
            />
          </label>
          <button type="button" className="cms-button" onClick={() => downloadText(`scores-${material.id}.csv`, buildScoreSheet(shown, scores))} disabled={!material}>
            Export spreadsheet
          </button>
        </div>
      </div>

      {message.text && <p className={`cms-notice${message.error ? " is-error" : ""}`} role={message.error ? "alert" : "status"}>{message.text}</p>}

      {fill && chosen.length > 0 && (
        <BatchFillBar count={chosen.length} stage={stage} value={value} error={error} onStage={setStage} onValue={setValue} onApply={apply} />
      )}
      {fill && chosen.length === 0 && <p className="cms-muted">Check names in the table to fill one score for many students at once.</p>}

      <ScoreGrid
        students={shown}
        scores={scores}
        fill={fill}
        selected={selected}
        onToggle={toggle}
        onToggleAll={(on) => setSelected(on ? new Set(shown.map((s) => s.id)) : new Set())}
        previewStage={stage}
        previewValue={nilaiValid(value) ? value : ""}
        onEdit={editCell}
      />
      <p className="cms-muted">Dashed cells are a preview of the batch score. Nothing is saved until “Apply” is pressed. Import expects a CSV with a “nim” column and stage columns.</p>
    </CmsLayout>
  );
}

export default CmsScores;
