import { Link, useParams } from "react-router-dom";
import Reveal from "../../components/Reveal";
import QuizQuestion from "../../components/quiz/QuizQuestion";
import QuizResult from "../../components/quiz/QuizResult";
import { detailMateri, ambilSoal } from "../../services/materialService";
import { useAsyncData } from "../../hooks/useAsyncData";
import { useQuiz } from "../../hooks/useQuiz";
import "../../components/material/Material.css";
import "../../components/quiz/Quiz.css";

function QuizSession({ material, questions }) {
  const quiz = useQuiz(material.id, questions);

  if (quiz.totalMs !== null) {
    return (
      <QuizResult
        material={material}
        answers={quiz.answers}
        totalMs={quiz.totalMs}
        onRestart={quiz.restart}
      />
    );
  }

  return (
    <>
      <Reveal>
        <h1>Practice quiz</h1>
        <p className="study-muted">Not graded. Pick an answer, then submit to see the correct one.</p>
      </Reveal>
      <QuizQuestion
        question={questions[quiz.index]}
        index={quiz.index}
        total={questions.length}
        selectedId={quiz.selectedId}
        feedback={quiz.feedback}
        onSelect={quiz.setSelectedId}
        onSubmit={quiz.submit}
        onNext={quiz.next}
      />
    </>
  );
}

function PracticeQuizContent({ materialId }) {
  const material = useAsyncData(detailMateri, materialId);
  const questions = useAsyncData(ambilSoal, materialId);
  const ready = material.data && questions.data;

  return (
    <section className="study">
      <div className="study-wrap">
        <Link className="study-back" to={`/material/${materialId}`}>
          &lt; Back to {material.data?.name ?? "material"}
        </Link>

        {(material.failed || questions.failed) && <p>Could not load the quiz.</p>}
        {material.data === null && <p>Material not found.</p>}
        {ready && questions.data.length === 0 && <p>The quiz has not been published yet.</p>}
        {ready && questions.data.length > 0 && (
          <QuizSession material={material.data} questions={questions.data} />
        )}
      </div>
    </section>
  );
}

function PracticeQuiz() {
  const { materialId } = useParams();
  return <PracticeQuizContent key={materialId} materialId={materialId} />;
}

export default PracticeQuiz;
