import StudentCell from "./StudentCell";
import { formatDate } from "../../utils/formatDate";

const STAGES = [
  ["pretest", "Pre-test"],
  ["proposal", "Proposal"],
  ["data", "Data"],
  ["report", "Report"],
  ["review", "Review"],
  ["oralExam", "Oral Exam"],
];

// students = baris tabel; scores = nilai untuk SATU materi yang dipilih
function ScoreTable({ students, scores }) {
  return (
    <div className="results-card results-scroll" tabIndex={0} role="region" aria-label="Scores table">
      <table className="results-table">
        <thead>
          <tr>
            <th scope="col">Student</th>
            {STAGES.map(([key, label]) => (
              <th scope="col" key={key}>{label}</th>
            ))}
          </tr>
        </thead>
        {students.map((student) => {
          const stages = scores.find((row) => row.studentId === student.id)?.stages ?? {};
          return (
            <tbody key={student.id}>
              <tr>
                <th scope="row"><StudentCell student={student} /></th>
                {STAGES.map(([key]) => (
                  <td key={key}>
                    {stages[key] ? (
                      <>
                        <span className="score-value">{stages[key].value}</span>
                        <span className="score-date">{formatDate(stages[key].date)}</span>
                      </>
                    ) : (
                      <span className="score-date">–</span>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

export default ScoreTable;
