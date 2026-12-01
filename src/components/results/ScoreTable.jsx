const STAGES = [
  ["pretest", "Pre-test"],
  ["proposal", "Proposal"],
  ["data", "Data"],
  ["report", "Report"],
  ["review", "Review"],
  ["oralExam", "Oral Exam"],
];

function ScoreTable({ rows }) {
  return (
    <div className="results-card results-scroll" tabIndex={0} role="region" aria-label="Scores table">
      <table className="results-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            {STAGES.map(([key, label]) => (
              <th scope="col" key={key}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ student, materialId, stages }) => (
            <tr key={`${student.id}-${materialId}`}>
              <th scope="row">{student.name}</th>
              {STAGES.map(([key]) => (
                <td key={key}>{stages[key] ?? <span className="results-muted">–</span>}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ScoreTable;
