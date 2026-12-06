// Tabel nilai dengan kotak centang. Mode isi massal: sel pratinjau putus-putus.
import { useEffect, useRef } from "react";
import { SCORE_STAGES } from "../../../data/scoreStages";
import { groupName } from "../../../utils/studentGroup";

function ScoreGrid({ students, scores, fill, selected, onToggle, onToggleAll, previewStage, previewValue, onEdit }) {
  const master = useRef(null);
  const everyChecked = students.length > 0 && students.every((s) => selected.has(s.id));
  const someChecked = students.some((s) => selected.has(s.id));

  useEffect(() => {
    if (master.current) master.current.indeterminate = someChecked && !everyChecked;
  }, [someChecked, everyChecked]);

  const stagesOf = (studentId) => scores.find((row) => row.studentId === studentId)?.stages ?? {};

  return (
    <div className="cms-table-wrap" tabIndex={0} role="region" aria-label="Scores table">
      <table className="cms-table cms-score-table">
        <thead>
          <tr>
            <th scope="col">
              <input ref={master} type="checkbox" aria-label="Select all shown students" checked={everyChecked} onChange={(e) => onToggleAll(e.target.checked)} />
            </th>
            <th scope="col">Name</th>
            {SCORE_STAGES.map(([key, label]) => <th key={key} scope="col">{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {students.map((student) => {
            const stages = stagesOf(student.id);
            const isSelected = selected.has(student.id);
            return (
              <tr key={student.id} className={isSelected ? "is-selected" : ""}>
                <td>
                  <input type="checkbox" aria-label={`Select ${student.name}`} checked={isSelected} onChange={() => onToggle(student.id)} />
                </td>
                <th scope="row">
                  {student.name}
                  <span className="cms-muted">{groupName(student)}</span>
                </th>
                {SCORE_STAGES.map(([key, label]) => {
                  const current = stages[key]?.value;
                  const preview = fill && isSelected && key === previewStage && previewValue !== "";
                  return (
                    <td key={key}>
                      {fill ? (
                        preview ? <span className="cms-preview-cell">{previewValue}</span> : (current ?? "–")
                      ) : (
                        <input
                          key={`${student.id}-${key}-${current ?? ""}`}
                          className="cms-input cms-score-input"
                          inputMode="numeric"
                          aria-label={`${label} score for ${student.name}`}
                          defaultValue={current ?? ""}
                          onBlur={(e) => e.target.value.trim() !== String(current ?? "") && onEdit(student, key, e.target)}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      {students.length === 0 && <p className="cms-empty">No students match the filters.</p>}
    </div>
  );
}

export default ScoreGrid;
