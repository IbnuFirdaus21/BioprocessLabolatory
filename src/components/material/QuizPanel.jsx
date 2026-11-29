import { Link } from "react-router-dom";
import { ambilSoal } from "../../services/materialService";
import { useAsyncData } from "../../hooks/useAsyncData";

function QuizPanel({ materialId }) {
  const { data, failed } = useAsyncData(ambilSoal, materialId);
  const count = data?.length ?? 0;

  let info = "Loading…";
  if (failed) info = "Could not load the quiz.";
  else if (data) info = count ? `${count} questions from the video.` : "The quiz has not been published yet.";

  return (
    <div className="study-panel study-panel-row">
      <div>
        <h2>2. Practice quiz</h2>
        <p className="study-muted">{info}</p>
      </div>
      {count > 0 && (
        <Link className="btn-study" to={`/material/${materialId}/quiz`}>
          Open quiz
        </Link>
      )}
    </div>
  );
}

export default QuizPanel;
